import { assertEquals } from "@std/assert";
import { calculateTotalFare } from "@/Calculate.ts";
import { noJourney, oneWeekJourney, sameDayJourney } from "./testData.ts";

// assertions

Deno.test("[calculateFare] check user journey with no journey", () => {
  assertEquals(calculateTotalFare(noJourney), 0);
});

Deno.test(
  "[calculateFare] check user journey for same day capping (Mon)",
  () => {
    assertEquals(calculateTotalFare(sameDayJourney), 120);
  },
);
Deno.test(
  "[calculateFare] check user journey for 1 week and 1 extra day (m,t,w,t,f,s,s,m)",
  () => {
    assertEquals(
      calculateTotalFare([...sameDayJourney, ...oneWeekJourney]),
      700,
    );
  },
);

Deno.test(
  "[calculateFare] invalid zone should return 0 (invalid data)",
  () => {
    assertEquals(
      calculateTotalFare([
        { datetime: new Date("2025-10-28T10:20:00"), fromZone: 5, toZone: 10 },
      ]),
      0,
    );
  },
);
