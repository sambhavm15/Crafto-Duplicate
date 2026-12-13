@AGENTS.md

# Project rules

- Work through TASKS.md using LOOP_PROMPT.md. One task per iteration, tests green before ticking.
- Branding is original ("Postr", `src/lib/site.ts`). Never copy another product's name, logo, artwork or copy.
- All poster art is procedural (`src/lib/render/painters.ts`). Don't add third-party images.
- Don't read the clock or call Math.random during render in components (Cache Components prerender). Do it in effects or handlers.
- `useAppState` selectors must return stored references or primitives, never new objects.
