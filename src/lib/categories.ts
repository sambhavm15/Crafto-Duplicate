import type { CategoryId } from "./types";

export interface Category {
  id: Exclude<CategoryId, "custom">;
  label: string;
  hindi: string;
  emoji: string;
  blurb: string;
}

export const CATEGORIES: Category[] = [
  { id: "good-morning", label: "Good Morning", hindi: "सुप्रभात", emoji: "🌅", blurb: "Start someone's day with a warm wish." },
  { id: "suvichar", label: "Suvichar", hindi: "सुविचार", emoji: "📜", blurb: "Timeless thoughts and sayings." },
  { id: "motivation", label: "Motivation", hindi: "प्रेरणा", emoji: "🚀", blurb: "Quotes that push you forward." },
  { id: "devotional", label: "Devotional", hindi: "भक्ति", emoji: "🪔", blurb: "Prayers, mantras and blessings." },
  { id: "festivals", label: "Festivals", hindi: "त्योहार", emoji: "🎉", blurb: "Wishes for every celebration." },
  { id: "good-night", label: "Good Night", hindi: "शुभ रात्रि", emoji: "🌙", blurb: "End the day on a gentle note." },
  { id: "birthday", label: "Birthday", hindi: "जन्मदिन", emoji: "🎂", blurb: "Make their day special." },
  { id: "love", label: "Love", hindi: "प्यार", emoji: "❤️", blurb: "Say what you feel." },
  { id: "friendship", label: "Friendship", hindi: "दोस्ती", emoji: "🤝", blurb: "For the friends who matter." },
  { id: "anniversary", label: "Anniversary", hindi: "सालगिरह", emoji: "💍", blurb: "Celebrate years together." },
];

export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id);
