import { DailyFare } from "@/types";

export interface WeeklyFare {
  week: string;
  totalFare: number;
  dayBreakdown: DailyFare[];
}
