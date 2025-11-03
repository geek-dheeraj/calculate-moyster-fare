import { FareCapping, ZoneFareConfig } from "@/types";

export interface IFareConfigurationService {
  getFareConfig(fromZone: number, toZone: number): ZoneFareConfig | null;
  getZoneCappingFareConfig(
    fromZone: number,
    toZone: number,
  ): FareCapping | null;
  isPeakTime(date: Date): boolean;
}
