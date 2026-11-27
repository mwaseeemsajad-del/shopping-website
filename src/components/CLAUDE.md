# src/components — UI pieces

## layout/ (on every page, mounted in `src/app/layout.tsx`)
- `Header.tsx` — orange top bar (Seller Centre…, Notifications, Help, language `<details>`, Sign Up/Login) + logo + `SearchBar` + trending keywords (`trendingKeywords` from `data/home.ts`) + `CartButton`.
- `SearchBar.tsx` — `next/form` GET to `/search?keyword=`; focus ring drawn on the white box via `has-[:focus-visible]`.
- `CartButton.tsx` — cart icon + count badge (`useCartCount`); also exports `CartHydrator` (loads saved cart after first render).
- `Logo.tsx` — Anais wordmark; `compact` prop for mobile.
- `Footer.tsx` — category directory (`categoryDirectory`), 5 columns (service, about, payment/logistics chips, follow, app), copyright.

## home/ (sections of `src/app/page.tsx`, top to bottom)
- `HeroCarousel.tsx` (client) — embla slider of `heroSlides`; autoplay 4.5s, pauses on hover/focus, pause button, no autoplay with reduced motion. Imports data itself (lucide icons can't be passed server→client as props).
- `PromoBanner.tsx` — drawn banner from a `Promo` (gradient, title, subtitle, CTA, big icon); `size="sm"` for the 2 side banners.
- `QuickLinks.tsx` — 8 shortcut icons (`quickLinks`), scrolls sideways on mobile.
- `SectionCard.tsx` — white panel with uppercase title + optional "See All"; wrap every home section in it.
- `CategoryGrid.tsx` — 2-row category tiles; `ordered` re-sorts so row 1 = first 10 (grid-flow-col fills columns first).

## ui/
- `SocialIcons.tsx` — `FacebookIcon` (`inner` = colour of the "f"), `InstagramIcon`. lucide v1 has no brand icons.

## Traps
- Links to pages not built yet use `href="#"`.
