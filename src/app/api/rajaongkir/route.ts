import { NextRequest, NextResponse } from "next/server";
import {
  roProvinces,
  roCities,
  getRODistrictsByCityId,
  calculateDummyRates,
} from "@/data/address/shipping";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "";

  if (type === "destination/province") {
    return NextResponse.json({ data: roProvinces });
  }

  const cityMatch = type.match(/^destination\/city\/(\d+)$/);
  if (cityMatch) {
    // Mock data only covers Jawa Barat (RO province id 5); return Jabar cities.
    return NextResponse.json({ data: roCities });
  }

  const districtMatch = type.match(/^destination\/district\/(\d+)$/);
  if (districtMatch) {
    const cityId = Number(districtMatch[1]);
    const districts = getRODistrictsByCityId(cityId);
    return NextResponse.json({ data: districts });
  }

  return NextResponse.json({ data: [] });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      origin,
      destination,
      weight,
      courier,
      destinationProvinceName,
      destinationCityName,
    } = body || {};

    const weightNum = Number(weight) || 1000;
    const destinationCityId = Number(destination) || null;
    // When type is "city" we get city id as destination; when "district" we get district id.
    const isDistrict = body?.type === "district";
    const destinationDistrictId = isDistrict ? destinationCityId : null;
    // For city-level calls, destination is the city id.
    const cityId = isDistrict ? null : destinationCityId;

    const rates = calculateDummyRates({
      destinationCityId: cityId,
      destinationDistrictId,
      destinationProvinceName: destinationProvinceName || null,
      destinationCityName: destinationCityName || null,
      weight: weightNum,
      courier: typeof courier === "string" ? courier : "jne",
    });

    return NextResponse.json({
      data: rates,
      meta: { origin, destination, weight: weightNum, courier, mock: true },
    });
  } catch {
    return NextResponse.json({ data: [], error: "Invalid request" }, { status: 400 });
  }
}
