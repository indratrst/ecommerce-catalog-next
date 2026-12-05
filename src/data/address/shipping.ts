import roProvincesData from "./tmp_ro_provinces.json";
import roCitiesData from "./tmp_ro_cities.json";
import roDistrictsData from "./tmp_ro_districts.json";
import provincesData from "./tmp_provinces.json";
import regenciesData from "./tmp_regencies.json";

export type WilayahOption = { code: string; name: string };
export type ROProvince = { id: number; name: string };
export type ROCity = { id: number; name: string };
export type RODistrict = { id: number; name: string };

export const ORIGIN = {
  label: "Wellborn Store, Bandung",
  provinceId: 5,
  provinceName: "JAWA BARAT",
  cityId: 55,
  cityName: "BANDUNG",
  districtId: 449,
  districtName: "SUMUR BANDUNG",
} as const;

export const wilayahProvinces: WilayahOption[] = (
  provincesData.data as { code: string; name: string }[]
).map(({ code, name }) => ({ code, name }));

export const wilayahRegencies: WilayahOption[] = (
  regenciesData.data as { code: string; name: string }[]
).map(({ code, name }) => ({ code, name }));

export const roProvinces: ROProvince[] = roProvincesData.data as ROProvince[];
export const roCities: ROCity[] = roCitiesData.data as ROCity[];

const realBandungDistricts: RODistrict[] = roDistrictsData.data as RODistrict[];

const REGENCY_TO_RO_CITY: Record<string, number> = {
  "32.73": 55, // Kota Bandung
  "32.77": 56, // Kota Cimahi
  "32.11": 57, // Kabupaten Sumedang
  "32.05": 59, // Kabupaten Garut
  "32.17": 60, // Kabupaten Bandung Barat
  "32.03": 62, // Kabupaten Cianjur
  "32.16": 63, // Kabupaten Bekasi
  "32.75": 63, // Kota Bekasi -> Bekasi
  "32.01": 77, // Kabupaten Bogor
  "32.71": 77, // Kota Bogor -> Bogor
  "32.09": 129, // Kabupaten Cirebon
  "32.74": 129, // Kota Cirebon -> Cirebon
  "32.12": 131, // Kabupaten Indramayu
  "32.08": 132, // Kabupaten Kuningan
  "32.10": 133, // Kabupaten Majalengka
  "32.76": 199, // Kota Depok
  "32.15": 329, // Kabupaten Karawang
  "32.14": 532, // Kabupaten Purwakarta
  "32.13": 533, // Kabupaten Subang
  "32.02": 538, // Kabupaten Sukabumi
  "32.72": 538, // Kota Sukabumi -> Sukabumi
  "32.06": 632, // Kabupaten Tasikmalaya
  "32.78": 632, // Kota Tasikmalaya -> Tasikmalaya
  "32.79": 633, // Kota Banjar
  "32.07": 634, // Kabupaten Ciamis
  "32.18": 635, // Kabupaten Pangandaran
  "32.04": 55, // Kabupaten Bandung -> nearest RO city Bandung coverage in mock
};

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

function titleCaseName(name: string): string {
  return name
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function syntheticDistrictsForRegency(regency: WilayahOption): RODistrict[] {
  const baseName = regency.name
    .replace(/^(Kota|Kabupaten)\s+/i, "")
    .trim();
  const baseId = 900000 + (hashString(regency.code) % 90000);
  const labels = [
    `${titleCaseName(baseName)} Kota`,
    `${titleCaseName(baseName)} Utara`,
    `${titleCaseName(baseName)} Selatan`,
    `${titleCaseName(baseName)} Timur`,
    `${titleCaseName(baseName)} Barat`,
  ];
  return labels.map((name, idx) => ({ id: baseId + idx, name: name.toUpperCase() }));
}

export function getWilayahProvinces() {
  return { data: wilayahProvinces };
}

export function getWilayahRegencies(provinceCode: string) {
  const real = wilayahRegencies.filter(({ code }) => code.startsWith(`${provinceCode}.`));
  if (real.length > 0) return { data: real };
  // Fallback dummy regency for provinces outside mock coverage.
  const province = wilayahProvinces.find((p) => p.code === provinceCode);
  if (!province) return { data: [] };
  return { data: [{ code: `${provinceCode}.99`, name: `Kota ${province.name}` }] };
}

export function getWilayahDistricts(regencyCode: string): { data: WilayahOption[] } {
  const regency = wilayahRegencies.find((r) => r.code === regencyCode);
  if (regencyCode === "32.73" || regencyCode === "32.04") {
    return { data: realBandungDistricts.map((d) => ({ code: String(d.id), name: d.name })) };
  }
  if (regency) {
    const districts = syntheticDistrictsForRegency(regency);
    return { data: districts.map((d) => ({ code: String(d.id), name: d.name })) };
  }
  // Fallback for synthetic regency codes (outside Jabar mock).
  const provinceCode = regencyCode.split(".")[0];
  const province = wilayahProvinces.find((p) => p.code === provinceCode);
  const name = province ? `Kota ${province.name}` : "Pusat Kota";
  const districts = syntheticDistrictsForRegency({ code: regencyCode, name });
  return { data: districts.map((d) => ({ code: String(d.id), name: d.name })) };
}

export function getRODistrictsByCityId(cityId: number): RODistrict[] {
  if (cityId === 55) return realBandungDistricts;
  const regencyEntry = Object.entries(REGENCY_TO_RO_CITY).find(([, id]) => id === cityId);
  if (regencyEntry) {
    const regency = wilayahRegencies.find((r) => r.code === regencyEntry[0]);
    if (regency) return syntheticDistrictsForRegency(regency);
  }
  const city = roCities.find((c) => c.id === cityId);
  if (city) {
    return syntheticDistrictsForRegency({ code: `city-${cityId}`, name: city.name });
  }
  return [];
}

export function findROCityIdByName(cityName: string): number | null {
  if (!cityName) return null;
  const normalized = cityName.toLowerCase().replace(/^(kabupaten|kota|kab\.?)\s+/i, "").trim();
  const match = roCities.find((c) => c.name.toLowerCase().includes(normalized) || normalized.includes(c.name.toLowerCase()));
  return match?.id ?? null;
}

export function findROProvinceIdByName(provinceName: string): number | null {
  if (!provinceName) return null;
  const normalized = provinceName.toLowerCase().trim();
  const match = roProvinces.find((p) => p.name.toLowerCase().includes(normalized) || normalized.includes(p.name.toLowerCase()));
  return match?.id ?? null;
}

export type RateZone = "SAME_CITY" | "SAME_PROVINCE" | "OUTER_PROVINCE";

export function resolveZone(opts: {
  destinationCityId?: number | null;
  destinationDistrictId?: number | null;
  destinationProvinceName?: string | null;
  destinationCityName?: string | null;
}): RateZone {
  const { destinationCityId, destinationDistrictId, destinationProvinceName, destinationCityName } = opts;
  if (destinationDistrictId && destinationDistrictId === ORIGIN.districtId) return "SAME_CITY";
  if (destinationCityId && destinationCityId === ORIGIN.cityId) return "SAME_CITY";
  if (destinationCityName) {
    const norm = destinationCityName.toLowerCase();
    if (norm.includes("bandung") && !norm.includes("barat")) return "SAME_CITY";
  }
  const provNorm = (destinationProvinceName || "").toLowerCase();
  if (destinationCityId && roCities.some((c) => c.id === destinationCityId)) return "SAME_PROVINCE";
  if (provNorm.includes("jawa barat") || provNorm.includes("jabar")) return "SAME_PROVINCE";
  if (destinationProvinceName) return "OUTER_PROVINCE";
  return "SAME_PROVINCE";
}

const COURIER_SERVICES: Record<string, { name: string; services: { service: string; multiplier: number; etd: Record<RateZone, string> }[] }> = {
  jne: {
    name: "JNE",
    services: [
      { service: "REG", multiplier: 1, etd: { SAME_CITY: "1-2 hari", SAME_PROVINCE: "2-3 hari", OUTER_PROVINCE: "3-6 hari" } },
      { service: "YES", multiplier: 1.8, etd: { SAME_CITY: "1 hari", SAME_PROVINCE: "1-2 hari", OUTER_PROVINCE: "2-3 hari" } },
    ],
  },
  jnt: {
    name: "J&T Express",
    services: [
      { service: "EZ", multiplier: 0.95, etd: { SAME_CITY: "1-2 hari", SAME_PROVINCE: "2-4 hari", OUTER_PROVINCE: "3-7 hari" } },
    ],
  },
  sicepat: {
    name: "SiCepat",
    services: [
      { service: "REG", multiplier: 0.98, etd: { SAME_CITY: "1-2 hari", SAME_PROVINCE: "2-3 hari", OUTER_PROVINCE: "3-6 hari" } },
      { service: "GOKIL", multiplier: 1.35, etd: { SAME_CITY: "1 hari", SAME_PROVINCE: "1-2 hari", OUTER_PROVINCE: "2-4 hari" } },
    ],
  },
  pos: {
    name: "POS Indonesia",
    services: [
      { service: "Reguler", multiplier: 0.9, etd: { SAME_CITY: "2-3 hari", SAME_PROVINCE: "3-5 hari", OUTER_PROVINCE: "4-8 hari" } },
    ],
  },
  tiki: {
    name: "TIKI",
    services: [
      { service: "REG", multiplier: 1.05, etd: { SAME_CITY: "1-2 hari", SAME_PROVINCE: "2-4 hari", OUTER_PROVINCE: "3-6 hari" } },
      { service: "ONS", multiplier: 1.75, etd: { SAME_CITY: "1 hari", SAME_PROVINCE: "1-2 hari", OUTER_PROVINCE: "2-3 hari" } },
    ],
  },
};

const BASE_BY_ZONE: Record<RateZone, number> = {
  SAME_CITY: 10000,
  SAME_PROVINCE: 18000,
  OUTER_PROVINCE: 38000,
};

function roundTo(value: number, step: number): number {
  return Math.max(step, Math.round(value / step) * step);
}

export interface DummyRate {
  name: string;
  code: string;
  service: string;
  cost: number;
  etd: string;
}

export function calculateDummyRates(opts: {
  destinationCityId?: number | null;
  destinationDistrictId?: number | null;
  destinationProvinceName?: string | null;
  destinationCityName?: string | null;
  weight: number;
  courier: string;
}): DummyRate[] {
  const zone = resolveZone(opts);
  const kg = Math.max(1, Math.ceil((opts.weight || 1000) / 1000));
  const base = BASE_BY_ZONE[zone];
  const requested = (opts.courier || "")
    .split(":")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);
  const codes = requested.length ? requested : Object.keys(COURIER_SERVICES);

  const rates: DummyRate[] = [];
  for (const code of codes) {
    const courier = COURIER_SERVICES[code];
    if (!courier) continue;
    for (const svc of courier.services) {
      const cost = roundTo(base * kg * svc.multiplier, 1000);
      rates.push({
        name: courier.name,
        code,
        service: svc.service,
        cost,
        etd: svc.etd[zone],
      });
    }
  }
  return rates;
}
