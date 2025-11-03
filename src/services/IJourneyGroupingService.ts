import { Journey } from "@/types";

export interface IJourneyGroupingService {
  groupByDay(journeys: Journey[]): Record<string, Journey[]>;
  getUserWeekKey(date: Date, weekStart: Date): string;
}
