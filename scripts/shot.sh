#!/usr/bin/env bash
# Screenshot a page of the running dev server (start it first: npm run dev).
# Usage: bash scripts/shot.sh <path> <out.png> [width=1280] [height=2200]
set -e
URL="http://localhost:3000${1:-/}"
OUT="${2:?output png path required}"
W="${3:-1280}"
H="${4:-2200}"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
PROFILE="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$(cygpath -w "$PROFILE")" \
  --virtual-time-budget=6000 --window-size="$W,$H" --screenshot="$(cygpath -w "$OUT")" "$URL" >/dev/null 2>&1 || true
rm -rf "$PROFILE"
[ -f "$OUT" ] && echo "saved $OUT" || { echo "screenshot failed"; exit 1; }
