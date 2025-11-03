import { assertEquals } from "@std/assert";
import { fareArray, getFareConfig } from "@/config";

const testCases = [
  { from: 1, to: 1, expected: fareArray["1"] },
  { from: 1, to: 2, expected: fareArray["2"] },
  { from: 2, to: 1, expected: fareArray["2"] },
  { from: 2, to: 2, expected: fareArray["3"] },
];

for (const { from, to, expected } of testCases) {
  Deno.test(
    `[fareConfig:getFareConfig] User fare from zone ${from} to ${to} should return peak:${expected.peak}/offpeak:${expected.offPeak}`,
    () => {
      const fare = getFareConfig(from, to);
      assertEquals(fare, expected);
    },
  );
}
