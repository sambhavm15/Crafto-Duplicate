# Data model

All user data lives in `localStorage["postr:v1"]` (see `src/lib/store.ts`). Templates are static (`src/lib/templates.ts`, `src/lib/content/entries.ts`).

```ts
AppState {
  profile: { name, subtitle, photo (JPEG data URL ≤640px), languages: Lang[], phone, loggedIn, onboarded, defaultFrame }
  premium: { plan: weekly|monthly|yearly, since, until } | null
  posts: SavedPost[]      // { id, templateId, options: PosterOptions, createdAt }
  favorites: string[]     // template ids
}

Template { id, category, festival?, lang, title, quote?, author?, painter, palette, font, premium?, seed }
PosterOptions { title, quote, author, painter, palette, font, textScale, textColor,
                frame, photoShape, photoSide, showPhoto, name, subtitle, photoZoom, photoX, photoY, bgImage? }
```

Rendering: `renderPoster()` in `src/lib/render/poster.ts` draws a 1080×1350 canvas. The background comes from a procedural painter (`src/lib/render/painters.ts`, seeded), then text, then the name frame, then the watermark.

Moving to a backend: keep `AppState` as the API shape. Replace `setState`/`persist` with calls to server actions, and move `premium` to a server-verified entitlement.
