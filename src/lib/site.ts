/** Edit these to rebrand the app. Contact details are placeholders until you have real ones. */
export const SITE = {
  name: "Postr",
  tagline: "Quotes & wishes with your photo",
  description:
    "Create and share Good Morning wishes, festival greetings, motivational quotes and daily suvichar with your own name and photo — in 10 Indian languages.",
  company: "Postr (demo project)",
  email: "support@postr.example",
  grievanceEmail: "grievance@postr.example",
  phone: "+91 00000 00000",
  hours: "10 AM – 7 PM IST, Mon–Sat",
  address: "Bengaluru, Karnataka, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://postr.vercel.app",
} as const;

export const PLANS = [
  { id: "weekly", label: "Weekly", price: 19, per: "week", days: 7, blurb: "Try everything for a week" },
  { id: "monthly", label: "Monthly", price: 79, per: "month", days: 30, blurb: "Most popular", popular: true },
  { id: "yearly", label: "Yearly", price: 499, per: "year", days: 365, blurb: "Save 47% vs monthly" },
] as const;

export const PREMIUM_PERKS = [
  "No watermark on your posters",
  "Premium Gold and Ribbon name frames",
  "All premium templates unlocked",
  "Upload your own background in Create",
  "Priority support",
];
