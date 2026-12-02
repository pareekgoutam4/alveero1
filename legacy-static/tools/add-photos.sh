#!/usr/bin/env bash
# Makes web copies of the named Alveero photos: <SRC>/<name>.(png|jpg|jpeg|webp) -> assets/img/<name>.jpg (max 2400px).
# Usage: tools/add-photos.sh [/workspace/alveero-photos]
set -e
SRC="${1:-/workspace/alveero-photos}"
DST="$(cd "$(dirname "$0")/.." && pwd)/assets/img"; mkdir -p "$DST"
for n in kitchen study darkshower officedoor archdoor lilac wardrobe beige conference travertine whitewc founder; do
  f=$(ls "$SRC"/$n.png "$SRC"/$n.jpg "$SRC"/$n.jpeg "$SRC"/$n.webp 2>/dev/null | head -1 || true)
  if [ -n "$f" ]; then
    python3 - "$f" "$DST/$n.jpg" <<'PY'
import sys; from PIL import Image
im=Image.open(sys.argv[1]).convert("RGB"); im.thumbnail((2400,2400)); im.save(sys.argv[2],"JPEG",quality=84,optimize=True,progressive=True)
PY
    echo "ok   $n <- $f"
  else echo "skip $n (not found in $SRC)"; fi
done
