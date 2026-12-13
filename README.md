# Postr

Make Good Morning wishes, festival greetings, motivational quotes and daily suvichar with **your own name and photo** on them, in 10 Indian languages, and share them to WhatsApp in one tap.

Postr is a web app (Next.js 16, installable as a PWA). Posters are drawn on a canvas in the browser, and all user data stays on the device.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run check` | typecheck + lint + unit tests |
| `npm run build && npm run e2e` | production build, then Playwright tests (desktop + mobile) |
| `npm run screens -- --base http://localhost:3000` | screenshots of key routes into `research/screens/` |
| `scripts/loop.sh 5` | run up to 5 iterations of the build loop (see below) |

## Layout

- `src/app/(site)/`: marketing pages (landing, about, support, legal)
- `src/app/app/`: the app (feed, festivals, editor, create, premium, login, profile)
- `src/lib/render/`: canvas poster renderer and procedural background painters
- `src/lib/content/entries.ts`: poster text (original or public domain)
- `src/lib/templates.ts`: turns entries into templates (styles, palettes, premium flags)
- `src/lib/store.ts`: localStorage-backed app state
- `src/lib/site.ts`: brand name, contact details and plans. Edit this to rebrand.

## What's mocked

- **Sign-in:** the OTP is shown on screen; no SMS is sent.
- **Premium:** checkout takes no payment and flips a flag in the browser.
- **Contact details** in `src/lib/site.ts` are placeholders.
- **Legal pages** are template text and need a lawyer's review before launch.

## Loop engineering

The build is driven by files, so any agent session can pick it up:

1. `TASKS.md` lists ordered tasks, each with a definition of done.
2. `LOOP_PROMPT.md` is the fixed per-iteration instruction: take the first unchecked task, implement it, test it, screenshot it, tick it, log it, commit it.
3. `LOOP_LOG.md` records one line per iteration.
4. To run it:
   - **Claude Code, interactive:** `/loop` with the contents of `LOOP_PROMPT.md`. It self-paces one task per wakeup.
   - **Headless:** `scripts/loop.sh 10` starts a fresh `claude -p` session per task until `TASKS.md` is done.

Each iteration must leave `npm run check` and `npm run e2e` green before it ticks a task.
