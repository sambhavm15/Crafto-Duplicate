import {
  Poppins,
  Noto_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
  Noto_Sans_Bengali,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Noto_Sans_Kannada,
  Noto_Sans_Malayalam,
  Noto_Sans_Gurmukhi,
  Yatra_One,
  Playfair_Display,
  Dancing_Script,
} from "next/font/google";

// UI font
export const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Poster fonts. Not preloaded: they are fetched on demand when a poster is drawn.
export const notoSans = Noto_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-noto", preload: false });
export const notoDeva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "700"], variable: "--font-deva", preload: false });
export const notoGuj = Noto_Sans_Gujarati({ subsets: ["gujarati"], weight: ["400", "700"], variable: "--font-guj", preload: false });
export const notoBeng = Noto_Sans_Bengali({ subsets: ["bengali"], weight: ["400", "700"], variable: "--font-beng", preload: false });
export const notoTaml = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "700"], variable: "--font-taml", preload: false });
export const notoTelu = Noto_Sans_Telugu({ subsets: ["telugu"], weight: ["400", "700"], variable: "--font-telu", preload: false });
export const notoKnda = Noto_Sans_Kannada({ subsets: ["kannada"], weight: ["400", "700"], variable: "--font-knda", preload: false });
export const notoMlym = Noto_Sans_Malayalam({ subsets: ["malayalam"], weight: ["400", "700"], variable: "--font-mlym", preload: false });
export const notoGuru = Noto_Sans_Gurmukhi({ subsets: ["gurmukhi"], weight: ["400", "700"], variable: "--font-guru", preload: false });
export const yatra = Yatra_One({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-yatra", preload: false });
export const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700"], variable: "--font-playfair", preload: false });
export const dancing = Dancing_Script({ subsets: ["latin"], weight: ["700"], variable: "--font-dancing", preload: false });

export const fontVariables = [
  poppins, notoSans, notoDeva, notoGuj, notoBeng, notoTaml, notoTelu, notoKnda, notoMlym, notoGuru, yatra, playfair, dancing,
]
  .map((f) => f.variable)
  .join(" ");

/** Font stacks for the canvas renderer. Script fonts are listed so the browser can fall back per glyph. */
const scripts = [notoDeva, notoGuj, notoBeng, notoTaml, notoTelu, notoKnda, notoMlym, notoGuru]
  .map((f) => f.style.fontFamily)
  .join(", ");

export const posterFonts = {
  sans: `${notoSans.style.fontFamily}, ${scripts}, sans-serif`,
  display: `${yatra.style.fontFamily}, ${poppins.style.fontFamily}, ${scripts}, sans-serif`,
  serif: `${playfair.style.fontFamily}, ${scripts}, serif`,
  script: `${dancing.style.fontFamily}, ${scripts}, cursive`,
  ui: `${poppins.style.fontFamily}, ${scripts}, sans-serif`,
} as const;
