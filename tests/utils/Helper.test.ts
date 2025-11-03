import { assertEquals } from "@std/assert";
import { debug, simplifyDate } from "@/utils/Helper.ts";

Deno.test("[helper:simplifyDate] simplifies date correctly", () => {
  const date = new Date("2025-10-27T10:20:00");
  const simplified = "Mon Oct 27 2025 10:20";
  assertEquals(simplifyDate(date), simplified);
});

Deno.test("[helper:debug] returns false when DEBUG=0", () => {
  assertEquals(debug(["sample console log from unit test"], "0"), false);
});

Deno.test("[helper:debug] returns true when DEBUG=1", () => {
  assertEquals(debug(["sample console log from unit test"], "1"), true);
});

Deno.test("[helper:debug] returns false when DEBUG is not set", () => {
  try {
    Deno.env.delete("DEBUG");
  } catch {
    // if deno test is run without --allow-env flag, Deno.env will throw an error, so ignore it
  }
  assertEquals(debug(["sample console log from unit test"]), false);
});
