# Feature spec

Status: ✅ built · 🟡 partial/mocked · ⬜ not built

## Marketing site
| Feature | Route | Status |
| --- | --- | --- |
| Landing: hero with live poster carousel, 6 feature cards, how-it-works, languages, CTA, footer | `/` | ✅ |
| About | `/about-us` | ✅ |
| Support: FAQ accordion + contact form (mailto) | `/support` | ✅ |
| Customer care | `/customer-care` | ✅ |
| Terms, Privacy, Pricing & Refunds, Copyright, Grievance | `/terms` … | ✅ (template legal text, needs legal review) |
| PWA manifest, icon, sitemap, robots, 404 | — | ✅ |

## App
| Feature | Route | Status |
| --- | --- | --- |
| Onboarding: choose languages → name, tagline, photo | `/app` (overlay) | ✅ |
| Home feed, time-of-day ordering, category chips, language filter | `/app` | ✅ |
| Upcoming fixed-date festival strip | `/app` | ✅ |
| Category pages | `/app/category/[slug]` | ✅ |
| Festivals index + per-festival feed | `/app/festivals`, `/app/festivals/[id]` | ✅ |
| Poster card: WhatsApp, share, download, edit, favourite, premium badge | feed | ✅ |
| Editor: text, font, size, colour; 21 backgrounds; photo show/shape/side/zoom/pan; name & tagline; 6 frames | `/app/edit/[id]` | ✅ |
| Save / update to My Posts, reopen saved posts | `/app/edit/[id]?post=` | ✅ |
| Create your own (blank editor) + upload own background (premium) | `/app/create` | ✅ |
| Export 1080×1350 PNG; Web Share with file; WhatsApp fallback | — | ✅ |
| Watermark on free posters | — | ✅ |
| Phone + OTP sign-in | `/app/login` | 🟡 mocked, code shown on screen |
| Premium plans, paywall, checkout | `/app/premium` | 🟡 mocked, no payment |
| Profile: photo, name, languages, default frame, account, premium, My Posts, Favourites, delete data | `/app/profile` | ✅ |

## Backlog (not built)
| Feature | Notes |
| --- | --- |
| Real SMS OTP | needs a provider (MSG91, Twilio) + server route + rate limiting |
| Real payments | Razorpay/Cashfree subscriptions + webhook + server-side entitlement |
| Cloud sync of profile/posts | needs auth + DB (Postgres via Vercel/Neon) |
| Background removal on profile photo | e.g. `@imgly/background-removal` in-browser |
| Daily push notifications ("Your Good Morning poster is ready") | Web Push + service worker |
| Status (9:16) format | second canvas size |
| More templates & languages, festival dates for lunar festivals | content work |
| Translated UI (Hindi etc.) | UI copy is English only |
