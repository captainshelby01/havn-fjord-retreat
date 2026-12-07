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

## Enquiries

`functions/api/enquire.ts` validates enquiries and sends them via Resend. Set these as
Cloudflare Pages environment variables (dashboard → project → Settings → Environment
variables):

- `RESEND_API_KEY` — required; without it the form falls back to the visitor's mail client.
- `ENQUIRY_FROM` — optional verified sender, e.g. `HAVN <stay@havn-retreat.no>`.

The client falls back to a prefilled `mailto:` if the endpoint is unavailable, so the form
still works before the function is configured.

## Notes

- Scene content lives in `src/data/scenes.ts`. Add a scene there and wire
  `previousScene` / `nextScene` to extend the experience without touching the
  controller.
- Motion is CSS + a small typed controller. `prefers-reduced-motion` swaps all
  push/zoom/parallax motion for simple fades.
- The header stays fixed over the imagery; mobile uses a full-screen menu and a
  persistent booking button.
