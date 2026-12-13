# Research index

Reference product: a quote/greeting poster app whose website is a single landing page
plus legal and support pages. The product itself lives in its Android/iOS apps.

## What was captured

| URL | Allowed by robots.txt | Captured | Notes |
| --- | --- | --- | --- |
| `/` (home) | yes (`Allow: /$`) | desktop + mobile screenshots, computed styles | Landing page: hero, 6 feature cards, press quotes, CTA band, footer |
| `/robots.txt` | n/a | yes | `Disallow: /` except the home page |
| `/about-us`, `/support`, `/customer-care`, `/tos`, `/privacy-policy`, `/pricing-and-refunds`, `/copyright-policy`, `/grievance-redressal-policy` | **no** | no | Not crawled. Our versions were written from scratch |
| App screens (feed, editor, profile, premium) | n/a | no | Not on the web. Behaviour inferred from the landing page copy |

Reference captures are in `research/reference/`. They're gitignored, so they stay on the
machine that made them. To refresh them, run the reference crawler again (home page only).

## Landing page structure (observed)

1. Sticky header: logo, "About Us", "Support", primary "Download App" button
2. Hero: pill badge, two-line H1 (second line in brand colour), paragraph, store badges; phone-framed screenshot carousel on the right
3. "Everything You Need, One App": 6 feature cards (Good Morning, Festivals, Motivational, Devotional, Create Your Own, Personalize with Photo)
4. "Featured In": press quote cards
5. Gradient CTA band
6. Dark footer: company blurb, Legal / Company / Contact columns, copyright

Observed type: Poppins; H1 44px/700, H2 34px/700, H3 18px/600, body 17px; footer `#1a1a1a`.

## How our build differs on purpose

- Own name, logo, colour (marigold orange), copy and artwork. No third-party assets.
- No "Featured In" press section (we have no press). Replaced with "How it works".
- No store badges (no store app). The CTA opens the web app, which is installable as a PWA.
- Usage claims ("100M+ users") are not copied.
