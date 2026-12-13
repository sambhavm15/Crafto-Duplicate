You are continuing the Postr build in this repository. State lives in files, not in chat.

1. Read TASKS.md. Pick the FIRST unchecked task under "Next". If none remain, reply "ALL TASKS DONE" and stop.
2. Read the files it touches, plus specs/FEATURES.md and AGENTS.md (this Next.js version differs from older ones; check node_modules/next/dist/docs before using an API).
3. Implement the task in small, focused changes. Reuse existing helpers (src/lib/*, src/components/*). Keep branding original. Never copy third-party assets.
4. Add or extend tests for it (tests/unit for logic, e2e/ for user flows).
5. Run `npm run check`, then `npm run build && npm run e2e`. Fix failures. After 3 failed attempts, stop: add a "Blocked:" note under the task in TASKS.md and log it.
6. Run `npm run screens -- --base http://localhost:3200 <changed routes>` against a running `npm start -- -p 3200` and look at the screenshots for layout breakage at 390px and 1440px.
7. Tick the task in TASKS.md, update specs/FEATURES.md, and append one line to LOOP_LOG.md: `YYYY-MM-DD | task | result | notes`.
8. Commit with a message describing the change, and push to the current branch.

Do one task per run. Do not ask questions. If something needs a human decision (keys, money, legal), mark the task Blocked and move on.
