export type Lang = "en" | "hi" | "mr" | "gu" | "bn" | "ta" | "te" | "kn" | "ml" | "pa";

export type CategoryId =
  | "good-morning"
  | "good-night"
  | "suvichar"
  | "motivation"
  | "devotional"
  | "festivals"
  | "birthday"
  | "love"
  | "friendship"
  | "anniversary"
  | "custom";

export type PainterId =
  | "sunrise"
  | "night"
  | "mandala"
  | "diya"
  | "rangoli"
  | "floral"
  | "gradient"
  | "confetti"
  | "hearts"
  | "lotus"
  | "om"
  | "tricolor"
  | "clouds"
  | "waves"
  | "bokeh"
  | "colors"
  | "kite"
  | "stars"
  | "paper"
  | "image";

export type FontKey = "sans" | "display" | "serif" | "script";

export interface Palette {
  /** two or three background colors, top to bottom */
  bg: string[];
  /** decorative accent */
  accent: string;
  /** main text color */
  text: string;
}

export interface Template {
  id: string;
  category: Exclude<CategoryId, "custom"> | "custom";
  festival?: string;
  lang: Lang;
  title: string;
  quote?: string;
  author?: string;
  painter: PainterId;
  palette: Palette;
  font: FontKey;
  premium?: boolean;
  /** seed for procedural artwork */
  seed: number;
}

export type FrameStyle = "classic" | "minimal" | "badge" | "gold" | "ribbon" | "none";
export type PhotoShape = "circle" | "rounded";

export interface PosterOptions {
  title: string;
  quote: string;
  author: string;
  painter: PainterId;
  palette: Palette;
  font: FontKey;
  textScale: number; // 0.7..1.4
  textColor: string;
  frame: FrameStyle;
  photoShape: PhotoShape;
  photoSide: "left" | "right";
  showPhoto: boolean;
  name: string;
  subtitle: string;
  /** user photo crop: zoom (1..3) and offsets (-1..1) */
  photoZoom: number;
  photoX: number;
  photoY: number;
  /** data URL for "image" painter backgrounds */
  bgImage?: string;
}

export interface Profile {
  name: string;
  subtitle: string;
  photo: string | null; // data URL
  languages: Lang[];
  phone: string | null;
  loggedIn: boolean;
  onboarded: boolean;
  defaultFrame: FrameStyle;
}

export interface Premium {
  plan: "weekly" | "monthly" | "yearly";
  since: number;
  until: number;
}

export interface SavedPost {
  id: string;
  templateId: string;
  options: PosterOptions;
  createdAt: number;
}

export interface AppState {
  profile: Profile;
  premium: Premium | null;
  posts: SavedPost[];
  favorites: string[];
}
