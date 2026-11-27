# src/components — UI pieces

## layout/ (on every page, mounted in `src/app/layout.tsx`)
- `Header.tsx` — orange top bar (Seller Centre…, Notifications, Help, language `<details>`, Sign Up/Login) + logo + `SearchBar` + trending keywords (`trendingKeywords` from `data/home.ts`) + `CartButton`.
- `SearchBar.tsx` — `next/form` GET to `/search?keyword=`; focus ring drawn on the white box via `has-[:focus-visible]`.
- `CartButton.tsx` — cart icon + count badge (`useCartCount`); also exports `CartHydrator` (loads saved cart after first render).
- `Logo.tsx` — Anais wordmark; `compact` prop for mobile.
- `Footer.tsx` — category directory (`categoryDirectory`), 5 columns (service, about, payment/logistics chips, follow, app), copyright.

## ui/
- `SocialIcons.tsx` — `FacebookIcon` (`inner` = colour of the "f"), `InstagramIcon`. lucide v1 has no brand icons.

## Traps
- Links to pages not built yet use `href="#"`.
