import { ZoneFareConfig } from "@/types";

export const fareArray: Record<string, ZoneFareConfig> = {
  "1": { peak: 30, offPeak: 25 },
  "2": { peak: 35, offPeak: 30 },
  "3": { peak: 25, offPeak: 20 },
};

export const zonesFares: Record<string, ZoneFareConfig> = {
  "1-1": fareArray["1"],
  "1-2": fareArray["2"],
  "2-2": fareArray["3"],
};

export function getFareConfig(
  fromZone: number,
  toZone: number,
): ZoneFareConfig {
  const key1 = `${fromZone}-${toZone}`;
  const key2 = `${toZone}-${fromZone}`;
  return zonesFares[key1] || zonesFares[key2];
}
