# src/data + src/lib — sample data, cart, formatting

## src/data (stand-in for a database)
- `products.ts` — `products` (36, built from `rows` tuples; `id` = slug of name), `productById`, `discountPercent`, `variantsFor(category)` (Size / Color / none). `image` optional → placeholder drawn when missing.
- `categories.ts` — `categories` (20: slug, name, lucide `icon`, `tone`), `categoryBySlug`, `categoryDirectory` (footer sub-links).
- `home.ts` — `trendingKeywords`, `heroSlides`, `sideBanners` (`Promo` type), `quickLinks`, `flashDealIds`, `mallBrands` (fictional brands).

## src/lib
- `format.ts` — `CURRENCY` (one place to switch ₱), `formatPrice`, `formatCount` (308000 → "308K").
- `cart-store.ts` — Zustand `useCart` persisted to localStorage key `anais-cart`, `skipHydration: true` (rehydrated by `CartHydrator`). Item key = `productId` + `variant`. Actions `add/setQty/remove/toggle/toggleAll/removeSelected`; `MAX_QTY` 99; `useCartCount` = distinct items.
