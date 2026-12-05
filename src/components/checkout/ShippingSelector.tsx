"use client";

import { useEffect, useState } from "react";
import { getRajaOngkirProvinces, getRajaOngkirCities, getRajaOngkirDistricts, calculateRates, findMatch } from "@/services/rajaongkir";
import { ShippingRate, BillingAddress } from "@/types/checkout";
import { Truck, Loader2 } from "lucide-react";
import { ORIGIN } from "@/data/address/shipping";

interface ShippingSelectorProps {
  billingData: Partial<BillingAddress>;
  items: { quantity: number }[];
  onSelect: (rate: ShippingRate) => void;
}

type RateResult = {
  name: string;
  code: string;
  service: string;
  cost: number;
  etd: string;
};

const COURIERS = "jne:sicepat:pos:tiki:jnt";

export function ShippingSelector({ billingData, items, onSelect }: ShippingSelectorProps) {
  const [rates, setRates] = useState<RateResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRateCode, setSelectedRateCode] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const destinationKey = `${billingData.province_name || ""}|${billingData.city_name || ""}|${billingData.district_name || ""}`;

  useEffect(() => {
    if (!billingData.province_name || !billingData.city_name || !billingData.district_name) {
      return;
    }
    let cancelled = false;
    const fetchROData = async () => {
      setLoading(true);
      setNote("");
      setSelectedRateCode("");
      try {
        const totalWeight = Math.max(
          1000,
          items.reduce((acc, item) => acc + (item.quantity || 1) * 500, 0)
        );

        const roProvinces = (await getRajaOngkirProvinces()) as Array<Record<string, unknown>>;
        const roProvince = findMatch(roProvinces, billingData.province_name!, "name") as { id: number } | null;

        let results: RateResult[] = [];
        if (roProvince) {
          const roCities = (await getRajaOngkirCities(roProvince.id)) as Array<Record<string, unknown>>;
          const roCity = findMatch(roCities, billingData.city_name!, "name") as { id: number } | null;

          if (roCity) {
            const roDistricts = (await getRajaOngkirDistricts(roCity.id)) as Array<Record<string, unknown>>;
            const roDistrict = findMatch(roDistricts, billingData.district_name!, "name") as { id: number } | null;

            if (roDistrict) {
              results = (await calculateRates(
                ORIGIN.districtId,
                roDistrict.id,
                totalWeight,
                COURIERS,
                true,
                {
                  destinationProvinceName: billingData.province_name,
                  destinationCityName: billingData.city_name,
                }
              )) as RateResult[];
            } else {
              results = (await calculateRates(
                ORIGIN.cityId,
                roCity.id,
                totalWeight,
                COURIERS,
                false,
                {
                  destinationProvinceName: billingData.province_name,
                  destinationCityName: billingData.city_name,
                }
              )) as RateResult[];
              if (!cancelled) setNote("Ongkir dummy dihitung berdasarkan kota (kecamatan tidak ditemukan di data mock).");
            }
          } else {
            results = (await calculateRates(
              ORIGIN.cityId,
              0,
              totalWeight,
              COURIERS,
              false,
              {
                destinationProvinceName: billingData.province_name,
                destinationCityName: billingData.city_name,
              }
            )) as RateResult[];
            if (!cancelled) setNote("Ongkir dummy dihitung berdasarkan zona (kota di luar data mock).");
          }
        } else {
          results = (await calculateRates(
            ORIGIN.cityId,
            0,
            totalWeight,
            COURIERS,
            false,
            {
              destinationProvinceName: billingData.province_name,
              destinationCityName: billingData.city_name,
            }
          )) as RateResult[];
          if (!cancelled) setNote("Ongkir dummy dihitung berdasarkan zona (luar data mock).");
        }

        if (!cancelled) setRates(results || []);
      } catch (error) {
        console.error("Raja Ongkir Error:", error);
        if (!cancelled) setRates([]);
      }
      if (!cancelled) setLoading(false);
    };
    void fetchROData();
    return () => {
      cancelled = true;
    };
  }, [destinationKey, items, billingData.province_name, billingData.city_name, billingData.district_name]);

  const handleSelect = (rate: RateResult) => {
    const formattedRate: ShippingRate = {
      courier_name: rate.name,
      courier_code: rate.code,
      courier_service_name: rate.service,
      courier_service_code: rate.service,
      price: rate.cost,
      duration: rate.etd
    };
    setSelectedRateCode(`${rate.code}-${rate.service}`);
    onSelect(formattedRate);
  };

  if (!billingData.district_name) {
    return (
      <div className="p-6 border-2 border-dashed rounded-lg opacity-50 flex flex-col items-center justify-center text-center space-y-2" style={{ borderColor: "var(--surface-border)" }}>
        <Truck className="h-8 w-8 opacity-40" />
        <p className="text-sm">Pilih kecamatan dulu untuk melihat opsi ongkir.</p>
      </div>
    );
  }

  const visibleRates = destinationKey ? rates : [];
  const visibleNote = destinationKey ? note : "";

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
          <Truck className="h-4 w-4" /> Shipping Method
        </h3>
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
          Dikirim dari {ORIGIN.label}
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin opacity-20" />
          <p className="text-xs mt-2 text-muted-foreground uppercase">Menghitung ongkir dummy...</p>
        </div>
      ) : visibleRates.length > 0 ? (
        <div className="space-y-3">
          {visibleNote && <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{visibleNote}</p>}
          {visibleRates.map((rate, index) => {
            const isSelected = selectedRateCode === `${rate.code}-${rate.service}`;
            return (
              <label
                key={`${rate.code}-${rate.service}-${index}`}
                className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                  isSelected ? "bg-black text-white border-black" : "bg-surface border-transparent hover:border-gray-300"
                }`}
                onClick={() => handleSelect(rate)}
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-white rounded p-1 flex items-center justify-center overflow-hidden">
                     <span className="text-[10px] font-bold text-black uppercase">{rate.code}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase">{rate.service}</p>
                    <p className={`text-xs ${isSelected ? "text-gray-300" : "text-muted-foreground"}`}>
                      Estimasi: {rate.etd}
                    </p>
                  </div>
                </div>
                <div className="text-sm font-bold">
                  Rp {Number(rate.cost).toLocaleString("id-ID")}
                </div>
              </label>
            );
          })}
        </div>
      ) : (
        <div className="p-4 border text-center text-sm text-red-500 bg-red-50">
          Tidak ada opsi pengiriman untuk lokasi ini.
        </div>
      )}
    </div>
  );
}
