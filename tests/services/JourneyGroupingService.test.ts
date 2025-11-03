import { assertEquals } from "@std/assert";
import { JourneyGroupingService } from "@/services";
import { Journey } from "@/types";

const groupingService = new JourneyGroupingService();

Deno.test("[JourneyGroupingService] groupByDay groups journeys correctly", () => {
  const journeys: Journey[] = [
    { datetime: new Date("2025-10-27T10:20:00"), fromZone: 1, toZone: 2 },
    { datetime: new Date("2025-10-27T15:30:00"), fromZone: 2, toZone: 1 },
    { datetime: new Date("2025-10-28T09:00:00"), fromZone: 1, toZone: 1 },
  ];

  const grouped = groupingService.groupByDay(journeys);

  assertEquals(Object.keys(grouped).length, 2);
  assertEquals(grouped["2025-10-27"].length, 2);
  assertEquals(grouped["2025-10-28"].length, 1);
});

Deno.test("[JourneyGroupingService] getUserWeekKey generates correct week keys", () => {
  const weekStart = new Date("2025-10-27T00:00:00");

  const sameWeek = groupingService.getUserWeekKey(
    new Date("2025-10-29T12:00:00"),
    weekStart,
  );
  assertEquals(sameWeek, "Mon Oct 27 2025-W1");

  const nextWeek = groupingService.getUserWeekKey(
    new Date("2025-11-03T12:00:00"),
    weekStart,
  );
  assertEquals(nextWeek, "Mon Oct 27 2025-W2");

  const twoWeeksLater = groupingService.getUserWeekKey(
    new Date("2025-11-10T12:00:00"),
    weekStart,
  );
  assertEquals(twoWeeksLater, "Mon Oct 27 2025-W3");
});

Deno.test("[JourneyGroupingService] getUserWeekKey handles same day", () => {
  const date = new Date("2025-10-27T12:00:00");
  const weekKey = groupingService.getUserWeekKey(date, date);
  assertEquals(weekKey, "Mon Oct 27 2025-W1");
});
