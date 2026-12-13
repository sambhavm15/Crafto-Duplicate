export interface Festival {
  id: string;
  name: string;
  hindi: string;
  emoji: string;
  /** fixed Gregorian date (MM-DD) when the festival has one */
  fixedDate?: string;
}

export const FESTIVALS: Festival[] = [
  { id: "diwali", name: "Diwali", hindi: "दीपावली", emoji: "🪔" },
  { id: "holi", name: "Holi", hindi: "होली", emoji: "🎨" },
  { id: "navratri", name: "Navratri", hindi: "नवरात्रि", emoji: "🔱" },
  { id: "durga-puja", name: "Durga Puja", hindi: "दुर्गा पूजा", emoji: "🌺" },
  { id: "dussehra", name: "Dussehra", hindi: "दशहरा", emoji: "🏹" },
  { id: "ganesh-chaturthi", name: "Ganesh Chaturthi", hindi: "गणेश चतुर्थी", emoji: "🐘" },
  { id: "raksha-bandhan", name: "Raksha Bandhan", hindi: "रक्षाबंधन", emoji: "🧿" },
  { id: "janmashtami", name: "Janmashtami", hindi: "जन्माष्टमी", emoji: "🪈" },
  { id: "makar-sankranti", name: "Makar Sankranti", hindi: "मकर संक्रांति", emoji: "🪁" },
  { id: "pongal", name: "Pongal", hindi: "पोंगल", emoji: "🌾" },
  { id: "onam", name: "Onam", hindi: "ओणम", emoji: "🌼" },
  { id: "baisakhi", name: "Baisakhi", hindi: "बैसाखी", emoji: "🌾" },
  { id: "maha-shivratri", name: "Maha Shivratri", hindi: "महाशिवरात्रि", emoji: "🔱" },
  { id: "ram-navami", name: "Ram Navami", hindi: "राम नवमी", emoji: "🏹" },
  { id: "gudi-padwa", name: "Gudi Padwa", hindi: "गुड़ी पड़वा", emoji: "🚩" },
  { id: "eid", name: "Eid", hindi: "ईद", emoji: "🌙" },
  { id: "guru-nanak-jayanti", name: "Guru Nanak Jayanti", hindi: "गुरु नानक जयंती", emoji: "🙏" },
  { id: "christmas", name: "Christmas", hindi: "क्रिसमस", emoji: "🎄", fixedDate: "12-25" },
  { id: "new-year", name: "New Year", hindi: "नया साल", emoji: "🎆", fixedDate: "01-01" },
  { id: "republic-day", name: "Republic Day", hindi: "गणतंत्र दिवस", emoji: "🇮🇳", fixedDate: "01-26" },
  { id: "independence-day", name: "Independence Day", hindi: "स्वतंत्रता दिवस", emoji: "🇮🇳", fixedDate: "08-15" },
  { id: "gandhi-jayanti", name: "Gandhi Jayanti", hindi: "गांधी जयंती", emoji: "🕊️", fixedDate: "10-02" },
];

export const getFestival = (id: string) => FESTIVALS.find((f) => f.id === id);

/** Fixed-date festivals in the next `days` days, soonest first. */
export function upcomingFixedFestivals(now: Date, days = 60): (Festival & { date: Date })[] {
  const out: (Festival & { date: Date })[] = [];
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (const f of FESTIVALS) {
    if (!f.fixedDate) continue;
    const [m, d] = f.fixedDate.split("-").map(Number);
    let date = new Date(start.getFullYear(), m - 1, d);
    if (date < start) date = new Date(start.getFullYear() + 1, m - 1, d);
    if ((date.getTime() - start.getTime()) / 86400000 <= days) out.push({ ...f, date });
  }
  return out.sort((a, b) => a.date.getTime() - b.date.getTime());
}
