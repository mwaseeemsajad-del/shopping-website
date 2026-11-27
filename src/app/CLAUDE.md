# src/app — routes + design tokens

## Files
- `globals.css` — all design tokens in `@theme`; utilities `page-container` (1200px), `bg-brand-gradient` (header), `no-scrollbar`; global `:focus-visible` ring; `.on-brand` = white focus ring on orange.
- `layout.tsx` — Roboto via `next/font` (`--font-roboto`), site metadata (title template `%s | Anais`), skip link, `Header` + `#main` + `Footer` + `CartHydrator`.
- `page.tsx` — home page.

## Tokens (Tailwind class names)
- Colors: `brand` #ee4d2d (decorative/large only), `brand-strong` #d63c1c (small text, buttons), `brand-deep` (hover), `brand-soft` (light orange bg), `mall` #d0011b, `page` #f5f5f5 bg, `ink`/`ink-2`/`ink-3` text, `line` borders.
- Text: `text-xs` 12, `text-sm` 13, `text-base` 14, `text-lg` 17 (overrides Tailwind defaults).
- Radius `rounded-xs` 2px; shadows `shadow-card`, `shadow-hover`.
