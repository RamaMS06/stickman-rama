#!/bin/sh
# New film project from the template: sh new-film.sh <slug> [parent dir, default ~/Documents/video]
set -e
SR=$(cd "$(dirname "$0")/.." && pwd); S=$1; P=${2:-$HOME/Documents/video}
[ -n "$S" ] || { echo "usage: sh new-film.sh <slug> [parent]"; exit 2; }
D="$P/$S"; [ -e "$D" ] && { echo "exists: $D"; exit 1; }
mkdir -p "$D/voice"; cp -R "$SR/template/." "$D/"
sed -i '' "s/<FILM>/$S/g" "$D/sc.js" "$D/full.js" "$D/mix.py" "$D/build.sh"
printf '[\n {"id":"v01","text":"First line.","voice":"af_heart","speed":0.88,"lang":"en-us"}\n]\n' > "$D/voice/lines.json"
echo "$D"
