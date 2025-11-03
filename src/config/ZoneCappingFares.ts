import { FareCapping } from "@/types";

export const fareCappingArray: Record<string, FareCapping> = {
  "1": { daily: 100, weekly: 500 },
  "2": { daily: 120, weekly: 600 },
  "3": { daily: 80, weekly: 400 },
};

export const zonesCappingFares: Record<string, FareCapping> = {
  "1-1": fareCappingArray["1"],
  "1-2": fareCappingArray["2"],
  "2-2": fareCappingArray["3"],
};

export function getZoneCappingFareConfig(
  fromZone: number,
  toZone: number,
): FareCapping {
  const key1 = `${fromZone}-${toZone}`;
  const key2 = `${toZone}-${fromZone}`;
  return zonesCappingFares[key1] || zonesCappingFares[key2];
}
