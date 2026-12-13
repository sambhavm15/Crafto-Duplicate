import { describe, expect, it } from "vitest";
import { wrapText } from "@/lib/render/poster";
import { luminance, rng } from "@/lib/render/painters";

// 10px per character
const ctx = { measureText: (s: string) => ({ width: Array.from(s).length * 10 }) as TextMetrics };

describe("wrapText", () => {
  it("wraps on spaces within the width", () => {
    expect(wrapText(ctx, "aaa bbb ccc ddd", 75)).toEqual(["aaa bbb", "ccc ddd"]);
  });
  it("keeps explicit newlines", () => {
    expect(wrapText(ctx, "one\ntwo", 1000)).toEqual(["one", "two"]);
  });
  it("hard-breaks a single long word", () => {
    expect(wrapText(ctx, "abcdefghij", 40)).toEqual(["abcd", "efgh", "ij"]);
  });
  it("handles Devanagari text", () => {
    const lines = wrapText(ctx, "हर सुबह एक नया मौका है", 100);
    expect(lines.join(" ")).toBe("हर सुबह एक नया मौका है");
  });
});

describe("painters helpers", () => {
  it("rng is deterministic", () => {
    const a = rng(42);
    const b = rng(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it("computes luminance", () => {
    expect(luminance("#ffffff")).toBeCloseTo(1);
    expect(luminance("#000000")).toBeCloseTo(0);
  });
});
