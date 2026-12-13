import { describe, expect, it } from "vitest";
import { TEMPLATES, getTemplate, templatesFor, categoriesForHour, optionsFromTemplate, BLANK_TEMPLATE } from "@/lib/templates";
import { CATEGORIES } from "@/lib/categories";
import { FESTIVALS } from "@/lib/festivals";
import { LANGUAGES } from "@/lib/languages";
import { PAINTERS } from "@/lib/render/painters";
import { DEFAULT_PROFILE } from "@/lib/store";

describe("templates", () => {
  it("has unique ids", () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("covers every category", () => {
    for (const c of CATEGORIES) expect(templatesFor({ category: c.id }).length, c.id).toBeGreaterThan(0);
  });

  it("covers every festival", () => {
    for (const f of FESTIVALS) expect(templatesFor({ festival: f.id }).length, f.id).toBeGreaterThan(0);
  });

  it("has a Good Morning poster in every language", () => {
    for (const l of LANGUAGES) expect(templatesFor({ category: "good-morning", langs: [l.id] }).length, l.id).toBeGreaterThan(0);
  });

  it("only uses painters that exist and valid colours", () => {
    for (const t of TEMPLATES) {
      expect(PAINTERS[t.painter], t.id).toBeTypeOf("function");
      for (const c of [...t.palette.bg, t.palette.accent, t.palette.text]) expect(c).toMatch(/^#[0-9a-f]{6}$/i);
      expect(t.title.trim().length).toBeGreaterThan(0);
    }
  });

  it("marks some, but not most, templates as premium", () => {
    const premium = TEMPLATES.filter((t) => t.premium).length;
    expect(premium).toBeGreaterThan(0);
    expect(premium).toBeLessThan(TEMPLATES.length / 3);
  });

  it("looks up templates, including the blank one", () => {
    expect(getTemplate("custom")).toBe(BLANK_TEMPLATE);
    expect(getTemplate(TEMPLATES[0].id)).toBe(TEMPLATES[0]);
    expect(getTemplate("nope")).toBeUndefined();
  });

  it("orders categories by time of day", () => {
    expect(categoriesForHour(7)[0]).toBe("good-morning");
    expect(categoriesForHour(23)[0]).toBe("good-night");
  });

  it("builds editor options from a template and profile", () => {
    const o = optionsFromTemplate(TEMPLATES[0], { ...DEFAULT_PROFILE, name: "Asha", subtitle: "Pune", defaultFrame: "badge" });
    expect(o).toMatchObject({ title: TEMPLATES[0].title, name: "Asha", subtitle: "Pune", frame: "badge", showPhoto: true });
  });
});
