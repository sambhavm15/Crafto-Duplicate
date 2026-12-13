import type { Lang } from "./types";

export const LANGUAGES: { id: Lang; native: string; english: string }[] = [
  { id: "hi", native: "हिन्दी", english: "Hindi" },
  { id: "en", native: "English", english: "English" },
  { id: "mr", native: "मराठी", english: "Marathi" },
  { id: "gu", native: "ગુજરાતી", english: "Gujarati" },
  { id: "bn", native: "বাংলা", english: "Bengali" },
  { id: "ta", native: "தமிழ்", english: "Tamil" },
  { id: "te", native: "తెలుగు", english: "Telugu" },
  { id: "kn", native: "ಕನ್ನಡ", english: "Kannada" },
  { id: "ml", native: "മലയാളം", english: "Malayalam" },
  { id: "pa", native: "ਪੰਜਾਬੀ", english: "Punjabi" },
];

export const languageName = (id: Lang) => LANGUAGES.find((l) => l.id === id)?.native ?? id;
