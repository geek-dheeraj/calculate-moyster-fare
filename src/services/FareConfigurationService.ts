import { getFareConfig, getZoneCappingFareConfig, isPeakTime } from "@/config";
import { IFareConfigurationService } from "./IFareConfigurationService.ts";

export class FareConfigurationService implements IFareConfigurationService {
  getFareConfig(fromZone: number, toZone: number) {
    return getFareConfig(fromZone, toZone) || null;
  }
  getZoneCappingFareConfig(fromZone: number, toZone: number) {
    return getZoneCappingFareConfig(fromZone, toZone) || null;
  }
  isPeakTime(date: Date): boolean {
    return isPeakTime(date);
  }
}
