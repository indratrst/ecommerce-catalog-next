import {
  getWilayahProvinces,
  getWilayahRegencies,
  getWilayahDistricts,
} from "@/data/address/shipping";

export interface WilayahOption {
  code: string;
  name: string;
}

export function getProvinces() {
  return getWilayahProvinces();
}

export function getRegencies(provinceCode: string) {
  return getWilayahRegencies(provinceCode);
}

export function getDistricts(regencyCode: string) {
  return getWilayahDistricts(regencyCode);
}
