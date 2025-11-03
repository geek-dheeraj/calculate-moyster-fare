import { assertEquals } from "@std/assert";
import { fareCappingArray, getZoneCappingFareConfig } from "@/config";

const testCases = [
  { from: 1, to: 1, expected: fareCappingArray["1"] },
  { from: 1, to: 2, expected: fareCappingArray["2"] },
  { from: 2, to: 1, expected: fareCappingArray["2"] },
  { from: 2, to: 2, expected: fareCappingArray["3"] },
];

for (const { from, to, expected } of testCases) {
  Deno.test(
    `[fareConfig:getZoneCappingFareConfig] user fare cap from zone ${from} to ${to} should return daily:${expected.daily}/weekly:${expected.weekly}`,
    () => {
      const fare = getZoneCappingFareConfig(from, to);
      assertEquals(fare, expected);
    },
  );
}
