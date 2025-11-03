import { Journey } from "@/types";
import {
  FareCalculator,
  FareConfigurationService,
  JourneyGroupingService,
} from "@/services";

const fareConfigService = new FareConfigurationService();
const groupingService = new JourneyGroupingService();
const fareCalculator = new FareCalculator(fareConfigService, groupingService);

export function calculateTotalFare(journeys: Journey[]): number {
  return fareCalculator.calculateTotal(journeys);
}
