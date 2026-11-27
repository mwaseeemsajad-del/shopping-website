# Anais (shopping-cart) — index
Read only the notes file the task names. Never explore the tree to find something listed here.

## Where to read
| Task about | Read |
|---|---|
| design tokens, colors, fonts | `src/app/CLAUDE.md` |
| pages / routes | `src/app/CLAUDE.md` |
| header, footer, any UI component | `src/components/CLAUDE.md` |
| products, categories, home banners, cart store, price format | `src/data/CLAUDE.md` |
| original design reference (Shopee PH look) | `planning/DESIGN.md` (PDF screenshot: do not re-read, tokens already in `globals.css`) |

## Stack
Next.js 16.4 (App Router, `cacheComponents: true`) · React 19 · TypeScript · Tailwind CSS v4 · Zustand · embla-carousel-react · lucide-react. Frontend only; no backend yet.

## Commands
- Dev `npm run dev` · Build `npm run build` · Types + lint `npm run check`
- Screenshot (dev server running) `bash scripts/shot.sh <path> <out.png> [width] [height]` — headless Chrome; widths under ~500px render wrong (Chrome minimum window), use 520 for "mobile".

## Rules that bite
- Next 16 differs from training data: check `node_modules/next/dist/docs/` before using an unfamiliar API (see `AGENTS.md`).
- `cacheComponents`: no `new Date()`/`Math.random()` in render; do it in `useEffect`. `useSearchParams` needs a `<Suspense>` above it.
- Never copy Shopee name, logo, banners or product photos; only layout + colors.
- Small orange text and buttons use `brand-strong`, never `brand` (AA contrast).
- Never `git push`; no Claude co-author lines in commits.

## Keeping notes (every finished task, same commit)
- A fact goes in its area's notes file, one line, exact names. Changed/removed → edit that line; never copy a fact into two files.
- New area → its own `CLAUDE.md` in its folder + one table row here.
