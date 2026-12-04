# HAVN — Fjord Retreat

Phase 1: cinematic, scene-based hero section.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Rebuild imagery

`scripts/fetch-images.mjs` downloads the licensed source photographs and generates
AVIF, WebP and JPEG variants at 960 / 1440 / 1920 px into `public/images`.

```bash
npm run images
```

## Notes

- Scene content lives in `src/data/scenes.ts`. Add a scene there and wire
  `previousScene` / `nextScene` to extend the experience without touching the
  controller.
- Motion is CSS + a small typed controller. `prefers-reduced-motion` swaps all
  push/zoom/parallax motion for simple fades.
- The header stays fixed over the imagery; mobile uses a full-screen menu and a
  persistent booking button.
