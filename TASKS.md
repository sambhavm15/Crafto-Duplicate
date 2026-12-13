# TASKS

The loop works through this file top to bottom. One unchecked task per iteration.
Each task names its spec and what "done" means. Tick it only when `npm run check` and `npm run e2e` pass.

## Done (initial build)
- [x] Scaffold Next.js 16 + TS + Tailwind 4, fonts for 10 scripts (specs/FEATURES.md)
- [x] Template content: 180+ posters, 10 categories, 22 festivals, 10 languages
- [x] Canvas renderer: 20 procedural painters, 6 frames, watermark, PNG export
- [x] Local store, onboarding, feed, categories, festivals
- [x] Editor, create-your-own, save/reopen posts, favourites
- [x] Mock OTP login, premium plans, paywall, demo checkout
- [x] Profile page
- [x] Landing + 8 secondary pages, PWA manifest, sitemap, robots, 404
- [x] Unit tests (vitest) + e2e (Playwright, desktop + mobile)

## Next
- [ ] Status format: add a 1080×1920 "Status" size toggle in the editor (renderer takes size; export both). Done = e2e downloads a 1080×1920 PNG.
- [ ] Hindi UI: translate app chrome (tabs, buttons, onboarding) with a UI-language toggle in Profile. Done = switching shows Hindi labels; e2e covers it.
- [ ] Photo background removal (in-browser, optional toggle in Name & Photo). Done = toggle works offline after first load; unit test for mask application.
- [ ] Add 40 more templates: Good Night and Birthday in every language, more Devotional (weekday deities). Done = templates test asserts every category has ≥1 poster per language.
- [ ] "Today" section on Home: pin one poster per category for the date (seeded by date). Done = same poster all day, changes next day (unit test).
- [ ] Share counts and recently shared list in Profile (local). Done = sharing a poster adds it to "Recently shared".
- [ ] Accessibility pass: keyboard focus styles, dialog focus trap, colour contrast on chips. Done = axe check in e2e has no serious violations.
- [ ] Real backend (needs owner decision): auth + Postgres + Razorpay. Blocked until keys and provider choice are given; write a design doc in specs/BACKEND.md first.
