import { Journey } from "@/types";
import { IJourneyGroupingService } from "./IJourneyGroupingService.ts";

export class JourneyGroupingService implements IJourneyGroupingService {
  groupByDay(journeys: Journey[]): Record<string, Journey[]> {
    return journeys.reduce((acc, currentJourney) => {
      const dayKey = currentJourney.datetime.toISOString().slice(0, 10);
      acc[dayKey] = acc[dayKey] || [];
      acc[dayKey].push(currentJourney);
      return acc;
    }, {} as Record<string, Journey[]>);
  }

  getUserWeekKey(date: Date, weekStart: Date): string {
    const diffMin = Math.floor(
      (date.getTime() - weekStart.getTime()) / (1000 * 60),
    );
    const diffDays = Math.floor(diffMin / (60 * 24));
    const weekIndex = Math.floor(diffDays / 7);
    return `${weekStart.toDateString().slice(0, 15)}-W${weekIndex + 1}`;
  }
}
