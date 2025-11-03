import { isPeakTime } from "@/config";
import { assertEquals } from "@std/assert";
import { simplifyDate } from "@/utils/Helper.ts";

const testCases = [
  { date: new Date("2025-10-27T07:00"), expected: true },
  { date: new Date("2025-10-28T10:31"), expected: false },
  { date: new Date("2025-10-28T06:59"), expected: false },
  { date: new Date("2025-10-29T16:59"), expected: false },
  { date: new Date("2025-10-29T17:00"), expected: true },
  { date: new Date("2025-10-30T20:00"), expected: true },
  { date: new Date("2025-11-01T08:59"), expected: false },
  { date: new Date("2025-11-01T09:30"), expected: true },
  { date: new Date("2025-11-02T11:00"), expected: true },
];

for (const { date, expected } of testCases) {
  Deno.test(
    `[fareConfig:isPeakTime] user enters on a ${
      simplifyDate(date)
    } should return ${expected}`,
    () => {
      const isPeak = isPeakTime(date);
      assertEquals(isPeak, expected);
    },
  );
}
