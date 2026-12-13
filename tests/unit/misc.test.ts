import { describe, expect, it } from "vitest";
import { upcomingFixedFestivals } from "@/lib/festivals";
import { isPremiumActive } from "@/lib/store";
import { isValidIndianMobile } from "@/lib/validate";

describe("festivals", () => {
  it("lists fixed-date festivals soonest first, wrapping the year", () => {
    const list = upcomingFixedFestivals(new Date(2026, 11, 13), 45);
    expect(list.map((f) => f.id)).toEqual(["christmas", "new-year", "republic-day"]);
    expect(list[1].date.getFullYear()).toBe(2027);
  });
});

describe("premium", () => {
  it("is active only before expiry", () => {
    const p = { plan: "monthly" as const, since: 0, until: 1000 };
    expect(isPremiumActive(null)).toBe(false);
    expect(isPremiumActive(p, 999)).toBe(true);
    expect(isPremiumActive(p, 1001)).toBe(false);
  });
});

describe("mobile validation", () => {
  it.each([
    ["9876543210", true],
    ["6000000000", true],
    ["5876543210", false],
    ["98765", false],
    ["98765432100", false],
  ])("%s → %s", (v, ok) => expect(isValidIndianMobile(v)).toBe(ok));
});
