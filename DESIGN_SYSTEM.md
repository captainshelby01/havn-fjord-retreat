# HAVN Design System

The single source of truth for all phases after the hero. Phase 2 sections must use
these tokens and patterns rather than introducing new one-off values.

## 1. Principles

- **Editorial before decorative.** Space, type, and photography carry the luxury.
- **One idea per section.** Each block has a single headline, one supporting thought, and a clear next action.
- **Calm pacing.** Generous vertical rhythm; no bouncing, spinning, or decorative motion.
- **Cold outside, warm inside.** Cool navy/slate for landscape sections, walnut/oak/amber for interiors.
- **Real content.** All text is HTML; imagery is illustrative and always has meaningful alt text.

## 2. Colour tokens

Existing hero tokens are retained and extended.

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#0E1A24` | Page base, dark sections, footer |
| `--slate` | `#33465A` | Secondary surfaces, cool imagery tint |
| `--snow` | `#F7F8F6` | Primary text on dark, light surfaces |
| `--charcoal` | `#1B1D1E` | Deep neutral, text on light |
| `--walnut` | `#5A3B2A` | Warm dark surfaces, kitchen/bath sections |
| `--oak` | `#B08D64` | Warm accent, rules, hover states |
| `--grey` | `#9AA3A8` | Muted labels and secondary copy |
| `--brass` | `#B69A6B` | Index numbers, small accents, focus ring |
| `--brass-warm` | `#D9BE90` | Brass accents on walnut/slate where small text must meet AA |
| `--amber` | `#E8A45C` | Fire/lamp glow, warm section wash only |

Derived utilities:

- `--surface-1: rgba(247, 248, 246, 0.04)` — card fill on dark.
- `--surface-2: rgba(11, 21, 29, 0.50)` — glass panel on imagery (existing `--glass`).
- `--hairline: rgba(255, 255, 255, 0.24)` — borders on dark.
- `--hairline-strong: rgba(255, 255, 255, 0.40)` — hover/focus borders.
- `--text-muted: rgba(247, 248, 246, 0.72)` — secondary copy on dark.
- `--text-faint: rgba(247, 248, 246, 0.65)` — utility labels on dark.

Colour rules:

- Body text never falls below 4.5:1 contrast; utility labels meet 4.5:1 as normal-size text, and 3:1 only where text is large (18pt/24px, or 14pt/18.66px bold).
- Warm tokens are used only on interior/lifestyle sections; cool tokens on landscape/arrival sections.
- No gradients larger than a soft scrim behind text. No neon, no pure white surfaces against snow text.

## 3. Typography

Families:

- Display: `Outfit` — geometric sans, uppercase, heavy.
- Accent: `Cormorant Garamond` italic — editorial counterpoint.
- Body/UI: `Inter`.

Scale (desktop → mobile clamp where noted):

| Role | Font | Size | Weight | Tracking | Line height | Case |
| --- | --- | --- | --- | --- | --- | --- |
| Hero display | Outfit | `clamp(64px, 12.6vw, 180px)` | 800 | `-0.055em` | `0.82` | Upper |
| Section display | Outfit | `clamp(40px, 6vw, 84px)` | 700 | `-0.04em` | `0.92` | Upper |
| Accent word | Cormorant italic | `0.88em` of paired display | 400 | `-0.02em` | `0.9` | Lower |
| Subhead | Outfit | `clamp(22px, 2.6vw, 34px)` | 600 | `-0.02em` | `1.1` | Sentence |
| Body | Inter | `15–17px` | 400 | `0` | `1.7` | Sentence |
| Lead paragraph | Inter | `18–20px` | 400 | `0` | `1.6` | Sentence |
| Utility label | Inter | `10–11px` | 500–600 | `0.18–0.3em` | `1.2` | Upper |
| Meta value | Inter | `11–13px` | 400–500 | `0` | `1.4` | Sentence |

Rules:

- Maximum two type families visibly competing in one viewport.
- Italic serif is an accent only — never body copy.
- Utility labels use letter-spacing, never bold, to read as "quiet".
- Headlines are left-aligned; card interiors may centre only short labels.

## 4. Spacing scale

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192` px.

- Section vertical padding: `128px` desktop, `96px` tablet, `64px` mobile.
- Container: `max-width: 1320px`, side gutters `42px` desktop → `20px` mobile.
- Gap between card columns: `24px` desktop, `16px` tablet, `12px` mobile.
- Space between eyebrow and headline: `18px`; headline and body: `24px`.
- Never use arbitrary spacing values; compose from the scale.

## 5. Layout

- 12-column conceptual grid; most sections use 6/6 or 7/5 splits.
- Media blocks reserve aspect-ratio to prevent CLS.
- Full-bleed imagery spans viewport width; text blocks stay inside the container.
- No element may extend past `document.documentElement.scrollWidth`.

Breakpoints: `1200`, `1024`, `760`, `480` px (plus reduced-height mobile at `620px`).

## 6. Components

Naming follows the plan's component list. Shared primitives:

- `Eyebrow` — utility label, brass or muted, uppercase, trailed by a short rule.
- `SectionHeading` — display word + optional italic accent + intro paragraph.
- `TextLink` — underlined or arrow-suffixed, 10–11px uppercase, brass on hover.
- `Button` — variants: `filled` (snow/navy), `outline` (hairline), `ghost` (text only). Radius `4px` for rectangular actions, `999px` for pills. Height `42–48px`.
- `InfoCard` — glass surface, `1px` hairline, radius `6px`, padding `24px`, shadow `--shadow`. Reuses hero `.info-panel` language.
- `MetaList` — definition list, label/value pairs separated by `1px` low-opacity rules.
- `ImageTile` — `<picture>` with AVIF/WebP/JPEG, `loading="lazy"`, reserved `aspect-ratio`, meaningful `alt`.
- `Rule` — `1px` hairline divider, `32px` vertical margin.

Section-level components to build: `AmenitiesGrid`, `RoomGallery`, `LocationSection`, `ReviewsSection`, `FaqAccordion`, `BookingWidget`, `SiteFooter`.

## 7. Motion

- Standard transition: `200ms` for hover/focus, `500–800ms` for entrances/pushes, `--ease: cubic-bezier(.22,1,.36,1)`.
- Entrance: opacity 0→1 with `translateY(18–26px)`; no bounce or scale overshoot.
- Scroll reveals (if used): IntersectionObserver with `rootMargin: 0px 0px -10% 0px`, fired once.
- `prefers-reduced-motion: reduce` → all movement becomes a 200ms opacity fade; no parallax, zoom, or translate.
- Motion communicates hierarchy or spatial movement only.

## 8. Imagery

- Source set generated by `scripts/fetch-images.mjs`: AVIF + WebP + JPEG at 960/1440/1920.
- Landscape imagery: cool wash, subject kept out of text zones.
- Interior imagery: warm wash, amber highlights preserved.
- All secondary images lazy-loaded; first hero image preloaded only.
- Decorative backgrounds use `alt=""` and `aria-hidden`; meaningful photos get descriptive alt text.

## 9. Accessibility

- One `H1` (hero), sections use `H2`, sub-blocks `H3` in order.
- Skip link, semantic landmarks, labelled controls, visible focus ring (`2px` brass, `3px` offset).
- Keyboard: all buttons/links reachable; lightbox and menu close on Escape; no focus traps unless modal.
- Reduced-motion honoured everywhere.
- Contrast checked against both light and dark surfaces.

## 10. Phase 2 build order

One section at a time, verified in-browser after each:

1. Introduction
2. The House
3. Rooms and Spaces
4. The Experience
5. Gallery grid
6. Location
7. Reviews
8. Final CTA + Footer

Gallery lightbox, booking enquiry, and FAQ accordion remain in Phase 3. SEO/structured data/performance polish in Phase 4.
