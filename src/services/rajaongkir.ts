export async function getRajaOngkirProvinces() {
  const res = await fetch("/api/rajaongkir?type=destination/province");
  const data = await res.json();
  return data.data || [];
}

export async function getRajaOngkirCities(provinceId: string | number) {
  const res = await fetch(`/api/rajaongkir?type=destination/city/${provinceId}`);
  const data = await res.json();
  return data.data || [];
}

export async function getRajaOngkirDistricts(cityId: string | number) {
  const res = await fetch(`/api/rajaongkir?type=destination/district/${cityId}`);
  const data = await res.json();
  return data.data || [];
}

export async function calculateRates(
  originId: string | number,
  destinationId: string | number,
  weight: number,
  courier: string,
  isDistrict = false,
  extra?: { destinationProvinceName?: string; destinationCityName?: string }
) {
  const res = await fetch("/api/rajaongkir", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: isDistrict ? "district" : "city",
      origin: originId,
      destination: destinationId,
      weight,
      courier,
      destinationProvinceName: extra?.destinationProvinceName,
      destinationCityName: extra?.destinationCityName,
    }),
  });
  const data = await res.json();
  return data.data || [];
}

export function findMatch<T extends Record<string, unknown>>(
  list: T[],
  name: string,
  keyName: keyof T
): T | null {
  if (!name || !list || !Array.isArray(list)) return null;
  const normalized = name.toLowerCase().replace(/^(kabupaten|kota|kab\.?)\s+/i, "").trim();
  return (
    list.find((item) => String(item[keyName] ?? "").toLowerCase() === normalized) ||
    list.find((item) => String(item[keyName] ?? "").toLowerCase().includes(normalized)) ||
    list.find((item) => normalized.includes(String(item[keyName] ?? "").toLowerCase())) ||
    null
  );
}
