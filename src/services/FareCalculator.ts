import { DailyFare, Journey, WeeklyFare } from "@/types";
import { IFareConfigurationService } from "./IFareConfigurationService.ts";
import { IJourneyGroupingService } from "./IJourneyGroupingService.ts";
import { debug } from "@/utils/Helper.ts";

export class FareCalculator {
  private readonly fareConfigService: IFareConfigurationService;
  private readonly groupingService: IJourneyGroupingService;

  constructor(
    fareConfigService: IFareConfigurationService,
    groupingService: IJourneyGroupingService,
  ) {
    this.fareConfigService = fareConfigService;
    this.groupingService = groupingService;
  }

  calculateTotal(journeys: Journey[]): number {
    if (journeys.length === 0) {
      return 0;
    }

    const journeysByWeek = this.groupJourneysByWeek(journeys);
    const weeklyResults: WeeklyFare[] = [];

    for (const weekKey of Object.keys(journeysByWeek)) {
      weeklyResults.push(this.calculateWeeklyFare(journeysByWeek[weekKey]));
    }

    debug(["Weekly Results:", weeklyResults]);

    return weeklyResults.reduce((total, week) => total + week.totalFare, 0);
  }

  calculateDailyFare(journeys: Journey[]): DailyFare {
    const journeyDailyCapArray = journeys.map(
      (j) =>
        this.fareConfigService.getZoneCappingFareConfig(j.fromZone, j.toZone)
          ?.daily ?? 0,
    );

    const journeyDailyCapHighest = Math.max(...journeyDailyCapArray, 0);

    const dayTotal = journeys.reduce((sum, journey) => {
      const fareConfig = this.fareConfigService.getFareConfig(
        journey.fromZone,
        journey.toZone,
      );
      if (!fareConfig) return sum;

      const fare = this.fareConfigService.isPeakTime(journey.datetime)
        ? fareConfig.peak
        : fareConfig.offPeak;

      return sum + fare;
    }, 0);

    const cappedFare = Math.min(dayTotal, journeyDailyCapHighest);

    return {
      date: journeys[0].datetime.toDateString(),
      fare: cappedFare,
      capped: dayTotal > journeyDailyCapHighest,
    };
  }

  private calculateWeeklyFare(journeys: Journey[]): WeeklyFare {
    const journeysByDay = this.groupingService.groupByDay(journeys);
    const dayBreakdown = Object.values(journeysByDay).map((dayJourneys) =>
      this.calculateDailyFare(dayJourneys)
    );

    let weeklyTotal = dayBreakdown.reduce((total, day) => total + day.fare, 0);

    const weeklyCapping = Math.max(
      ...journeys.map((j) => {
        const capping = this.fareConfigService.getZoneCappingFareConfig(
          j.fromZone,
          j.toZone,
        );
        return capping?.weekly || 0;
      }),
      0,
    );

    weeklyTotal = Math.min(weeklyTotal, weeklyCapping);

    return {
      week: `Starting ${dayBreakdown[0].date}`,
      totalFare: weeklyTotal,
      dayBreakdown,
    };
  }

  private groupJourneysByWeek(journeys: Journey[]): Record<string, Journey[]> {
    const journeysByWeek: Record<string, Journey[]> = {};
    const weekStart = journeys[0].datetime;

    journeys.forEach((journey) => {
      const weekKey = this.groupingService.getUserWeekKey(
        journey.datetime,
        weekStart,
      );
      if (!journeysByWeek[weekKey]) {
        journeysByWeek[weekKey] = [];
      }
      journeysByWeek[weekKey].push(journey);
    });

    return journeysByWeek;
  }
}
