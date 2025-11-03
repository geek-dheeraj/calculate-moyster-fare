import { assertEquals } from "@std/assert";
import {
  FareCalculator,
  FareConfigurationService,
  JourneyGroupingService,
} from "../../src/services/index.ts";
import { oneWeekJourney, sameDayJourney } from "../testData.ts";

Deno.test("[FareCalculator] calculateTotal returns 0 for empty journey", () => {
  const calculator = new FareCalculator(
    new FareConfigurationService(),
    new JourneyGroupingService(),
  );
  assertEquals(calculator.calculateTotal([]), 0);
});

Deno.test(
  "[FareCalculator] calculateTotal applies daily capping correctly",
  () => {
    const calculator = new FareCalculator(
      new FareConfigurationService(),
      new JourneyGroupingService(),
    );
    assertEquals(calculator.calculateTotal(sameDayJourney), 120);
  },
);

Deno.test(
  "[FareCalculator] calculateTotal applies weekly capping correctly",
  () => {
    const calculator = new FareCalculator(
      new FareConfigurationService(),
      new JourneyGroupingService(),
    );
    assertEquals(
      calculator.calculateTotal([...sameDayJourney, ...oneWeekJourney]),
      700,
    );
  },
);

Deno.test(
  "[FareCalculator] calculateDailyFare returns correct fare with capping",
  () => {
    const calculator = new FareCalculator(
      new FareConfigurationService(),
      new JourneyGroupingService(),
    );
    const result = calculator.calculateDailyFare(sameDayJourney);
    assertEquals(result.fare, 120);
    assertEquals(result.capped, true);
  },
);
