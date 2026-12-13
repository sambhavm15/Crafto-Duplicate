import { ENTRIES, type Entry } from "./content/entries";
import type { CategoryId, FontKey, Lang, PainterId, Palette, PosterOptions, Profile, Template } from "./types";

export const PALETTES = {
  dawn: { bg: ["#ffb36b", "#ff7a59", "#c2416b"], accent: "#fff3c4", text: "#ffffff" },
  morning: { bg: ["#fde68a", "#fca5a5", "#f472b6"], accent: "#ffffff", text: "#4a1d3f" },
  sky: { bg: ["#7dd3fc", "#bae6fd", "#f0f9ff"], accent: "#ffffff", text: "#0c3b5e" },
  meadow: { bg: ["#bbf7d0", "#86efac", "#15803d"], accent: "#fef9c3", text: "#14532d" },
  night: { bg: ["#0b1026", "#1e1b4b", "#312e81"], accent: "#fde68a", text: "#f8fafc" },
  midnight: { bg: ["#020617", "#0f172a", "#1e3a8a"], accent: "#bfdbfe", text: "#f8fafc" },
  saffron: { bg: ["#ff9933", "#f97316", "#b45309"], accent: "#fff7ed", text: "#ffffff" },
  temple: { bg: ["#7c2d12", "#9a3412", "#ea580c"], accent: "#fcd34d", text: "#fff7ed" },
  maroon: { bg: ["#4a0e1f", "#7f1d1d", "#b91c1c"], accent: "#fbbf24", text: "#fff7ed" },
  royal: { bg: ["#3b0764", "#6b21a8", "#a855f7"], accent: "#fde68a", text: "#ffffff" },
  peacock: { bg: ["#064e3b", "#0f766e", "#0891b2"], accent: "#fde047", text: "#ecfeff" },
  rose: { bg: ["#fff1f2", "#fecdd3", "#fb7185"], accent: "#e11d48", text: "#881337" },
  blush: { bg: ["#fdf2f8", "#fbcfe8", "#f9a8d4"], accent: "#be185d", text: "#500724" },
  cream: { bg: ["#fffbeb", "#fef3c7", "#fde68a"], accent: "#b45309", text: "#422006" },
  paper: { bg: ["#faf7f0", "#f3ead7", "#e7d8b9"], accent: "#92400e", text: "#3f2a14" },
  ocean: { bg: ["#0ea5e9", "#2563eb", "#1e3a8a"], accent: "#e0f2fe", text: "#ffffff" },
  sunset: { bg: ["#f59e0b", "#ef4444", "#7c3aed"], accent: "#fef3c7", text: "#ffffff" },
  mint: { bg: ["#ecfdf5", "#a7f3d0", "#34d399"], accent: "#047857", text: "#064e3b" },
  festive: { bg: ["#1f0a3d", "#4c1d95", "#be185d"], accent: "#fbbf24", text: "#fff7ed" },
  tricolor: { bg: ["#ff9933", "#ffffff", "#138808"], accent: "#000080", text: "#0b1f4d" },
  gold: { bg: ["#1c1917", "#292524", "#44403c"], accent: "#f59e0b", text: "#fef3c7" },
  lavender: { bg: ["#f5f3ff", "#ddd6fe", "#a78bfa"], accent: "#6d28d9", text: "#2e1065" },
  holi: { bg: ["#fdf4ff", "#fae8ff", "#fff7ed"], accent: "#c026d3", text: "#701a75" },
  forest: { bg: ["#052e16", "#14532d", "#166534"], accent: "#bef264", text: "#f7fee7" },
} satisfies Record<string, Palette>;

type PaletteName = keyof typeof PALETTES;

interface Style {
  painter: PainterId;
  palette: PaletteName;
  font?: FontKey;
}

const CATEGORY_STYLES: Record<Exclude<CategoryId, "custom" | "festivals">, Style[]> = {
  "good-morning": [
    { painter: "sunrise", palette: "dawn", font: "display" },
    { painter: "floral", palette: "morning" },
    { painter: "clouds", palette: "sky" },
    { painter: "sunrise", palette: "morning", font: "display" },
    { painter: "bokeh", palette: "sunset" },
    { painter: "floral", palette: "meadow" },
    { painter: "paper", palette: "cream", font: "serif" },
  ],
  "good-night": [
    { painter: "night", palette: "night", font: "display" },
    { painter: "stars", palette: "midnight" },
    { painter: "night", palette: "royal" },
    { painter: "bokeh", palette: "midnight" },
  ],
  suvichar: [
    { painter: "paper", palette: "paper", font: "serif" },
    { painter: "mandala", palette: "cream" },
    { painter: "gradient", palette: "peacock" },
    { painter: "paper", palette: "cream", font: "serif" },
    { painter: "waves", palette: "ocean" },
    { painter: "mandala", palette: "lavender" },
  ],
  motivation: [
    { painter: "gradient", palette: "midnight", font: "display" },
    { painter: "waves", palette: "sunset" },
    { painter: "bokeh", palette: "ocean" },
    { painter: "gradient", palette: "gold", font: "serif" },
    { painter: "waves", palette: "forest" },
    { painter: "gradient", palette: "royal", font: "display" },
  ],
  devotional: [
    { painter: "om", palette: "saffron", font: "display" },
    { painter: "lotus", palette: "temple" },
    { painter: "mandala", palette: "maroon" },
    { painter: "diya", palette: "night" },
    { painter: "lotus", palette: "rose" },
    { painter: "om", palette: "temple", font: "display" },
  ],
  birthday: [
    { painter: "confetti", palette: "lavender", font: "script" },
    { painter: "confetti", palette: "blush" },
    { painter: "bokeh", palette: "festive" },
    { painter: "confetti", palette: "mint", font: "script" },
  ],
  love: [
    { painter: "hearts", palette: "rose", font: "script" },
    { painter: "hearts", palette: "blush" },
    { painter: "bokeh", palette: "maroon" },
  ],
  friendship: [
    { painter: "confetti", palette: "sky" },
    { painter: "floral", palette: "mint" },
    { painter: "waves", palette: "sunset" },
  ],
  anniversary: [
    { painter: "hearts", palette: "maroon", font: "serif" },
    { painter: "floral", palette: "blush", font: "script" },
  ],
};

const FESTIVAL_STYLES: Record<string, Style[]> = {
  diwali: [
    { painter: "diya", palette: "festive", font: "display" },
    { painter: "diya", palette: "night" },
    { painter: "rangoli", palette: "maroon" },
  ],
  holi: [{ painter: "colors", palette: "holi", font: "display" }],
  navratri: [{ painter: "mandala", palette: "maroon" }, { painter: "rangoli", palette: "festive" }],
  "durga-puja": [{ painter: "mandala", palette: "maroon" }],
  dussehra: [{ painter: "sunrise", palette: "saffron", font: "display" }],
  "ganesh-chaturthi": [{ painter: "rangoli", palette: "saffron" }, { painter: "lotus", palette: "temple" }],
  "raksha-bandhan": [{ painter: "floral", palette: "blush" }],
  janmashtami: [{ painter: "lotus", palette: "peacock" }],
  "makar-sankranti": [{ painter: "kite", palette: "sky" }],
  pongal: [{ painter: "sunrise", palette: "dawn" }],
  onam: [{ painter: "rangoli", palette: "meadow" }],
  baisakhi: [{ painter: "sunrise", palette: "saffron" }],
  "maha-shivratri": [{ painter: "om", palette: "midnight", font: "display" }],
  "ram-navami": [{ painter: "sunrise", palette: "saffron", font: "display" }],
  "gudi-padwa": [{ painter: "rangoli", palette: "saffron" }],
  eid: [{ painter: "night", palette: "peacock" }],
  "guru-nanak-jayanti": [{ painter: "diya", palette: "night" }],
  christmas: [{ painter: "stars", palette: "forest", font: "serif" }],
  "new-year": [{ painter: "confetti", palette: "gold", font: "display" }],
  "republic-day": [{ painter: "tricolor", palette: "tricolor" }],
  "independence-day": [{ painter: "tricolor", palette: "tricolor" }],
  "gandhi-jayanti": [{ painter: "paper", palette: "paper", font: "serif" }],
};

const PREFIX: Record<string, string> = {
  "good-morning": "gm",
  "good-night": "gn",
  suvichar: "sv",
  motivation: "mo",
  devotional: "dv",
  festivals: "fe",
  birthday: "bd",
  love: "lv",
  friendship: "fr",
  anniversary: "an",
};

const defaultFont = (lang: Lang): FontKey => (lang === "en" ? "serif" : "sans");

function build(): Template[] {
  const out: Template[] = [];
  for (const [cat, entries] of Object.entries(ENTRIES) as [Exclude<CategoryId, "custom">, Entry[]][]) {
    const counters: Record<string, number> = {};
    entries.forEach((e, i) => {
      const styles = cat === "festivals" ? FESTIVAL_STYLES[e.festival ?? ""] ?? [{ painter: "bokeh", palette: "festive" }] : CATEGORY_STYLES[cat];
      const key = e.festival ?? cat;
      const n = (counters[key] = (counters[key] ?? 0) + 1);
      const style = styles[(n - 1) % styles.length];
      // Devanagari display font only suits Devanagari/Latin text.
      const font = style.font === "display" && !["hi", "mr", "en"].includes(e.lang) ? "sans" : style.font ?? defaultFont(e.lang);
      const id = `${PREFIX[cat]}-${e.festival ? e.festival + "-" : ""}${e.lang}-${String(i + 1).padStart(2, "0")}`;
      out.push({
        id,
        category: cat,
        festival: e.festival,
        lang: e.lang,
        title: e.title,
        quote: e.quote,
        author: e.author,
        painter: style.painter,
        palette: PALETTES[style.palette],
        font,
        premium: i % 5 === 3,
        seed: (i + 1) * 7919 + cat.length * 104729,
      });
    });
  }
  return out;
}

export const TEMPLATES: Template[] = build();

export const BLANK_TEMPLATE: Template = {
  id: "custom",
  category: "custom",
  lang: "en",
  title: "Your words here",
  quote: "Tap Edit text to write your own quote, wish or suvichar.",
  painter: "gradient",
  palette: PALETTES.sunset,
  font: "display",
  seed: 42,
};

export const getTemplate = (id: string): Template | undefined =>
  id === "custom" ? BLANK_TEMPLATE : TEMPLATES.find((t) => t.id === id);

export function templatesFor(opts: { category?: string; festival?: string; langs?: Lang[] }): Template[] {
  return TEMPLATES.filter(
    (t) =>
      (!opts.category || t.category === opts.category) &&
      (!opts.festival || t.festival === opts.festival) &&
      (!opts.langs || opts.langs.length === 0 || opts.langs.includes(t.lang)),
  );
}

/** Categories to lead the feed with, by local hour. */
export function categoriesForHour(hour: number): string[] {
  if (hour >= 4 && hour < 12) return ["good-morning", "suvichar", "devotional"];
  if (hour >= 12 && hour < 18) return ["motivation", "suvichar", "festivals"];
  if (hour >= 18 && hour < 21) return ["devotional", "suvichar", "good-night"];
  return ["good-night", "love", "suvichar"];
}

export const BACKGROUND_CHOICES: { painter: PainterId; palette: Palette; label: string }[] = [
  { painter: "sunrise", palette: PALETTES.dawn, label: "Sunrise" },
  { painter: "gradient", palette: PALETTES.sunset, label: "Sunset" },
  { painter: "night", palette: PALETTES.night, label: "Night" },
  { painter: "floral", palette: PALETTES.morning, label: "Flowers" },
  { painter: "mandala", palette: PALETTES.cream, label: "Mandala" },
  { painter: "lotus", palette: PALETTES.temple, label: "Lotus" },
  { painter: "om", palette: PALETTES.saffron, label: "Om" },
  { painter: "diya", palette: PALETTES.festive, label: "Diya" },
  { painter: "rangoli", palette: PALETTES.maroon, label: "Rangoli" },
  { painter: "paper", palette: PALETTES.paper, label: "Paper" },
  { painter: "waves", palette: PALETTES.ocean, label: "Waves" },
  { painter: "bokeh", palette: PALETTES.royal, label: "Bokeh" },
  { painter: "confetti", palette: PALETTES.lavender, label: "Confetti" },
  { painter: "hearts", palette: PALETTES.rose, label: "Hearts" },
  { painter: "clouds", palette: PALETTES.sky, label: "Sky" },
  { painter: "stars", palette: PALETTES.midnight, label: "Stars" },
  { painter: "colors", palette: PALETTES.holi, label: "Colours" },
  { painter: "kite", palette: PALETTES.sky, label: "Kites" },
  { painter: "tricolor", palette: PALETTES.tricolor, label: "Tiranga" },
  { painter: "gradient", palette: PALETTES.peacock, label: "Peacock" },
  { painter: "gradient", palette: PALETTES.gold, label: "Noir" },
];

export const TEXT_COLORS = ["#ffffff", "#111827", "#fde68a", "#fef3c7", "#7f1d1d", "#1e3a8a", "#065f46", "#be185d"];

export function optionsFromTemplate(t: Template, profile: Pick<Profile, "name" | "subtitle" | "defaultFrame">): PosterOptions {
  return {
    title: t.title,
    quote: t.quote ?? "",
    author: t.author ?? "",
    painter: t.painter,
    palette: t.palette,
    font: t.font,
    textScale: 1,
    textColor: t.palette.text,
    frame: profile.defaultFrame,
    photoShape: "circle",
    photoSide: "right",
    showPhoto: true,
    name: profile.name,
    subtitle: profile.subtitle,
    photoZoom: 1,
    photoX: 0,
    photoY: 0,
  };
}
