#!/bin/sh
# Replace the links into the old library with real copies, so deleting ~/lemo-opuscar breaks nothing (~750 MB).
set -e; SR=$(cd "$(dirname "$0")/.." && pwd)
for p in "$SR/.venv" "$SR/engine/node_modules" "$SR/engine/tts/kokoro-v1.0.onnx" "$SR/engine/tts/voices-v1.0.bin"; do
  [ -L "$p" ] || continue; t=$(readlink "$p"); rm "$p"; cp -R "$t" "$p"; echo "copied $p"; done
# a copied venv keeps absolute paths in its scripts; python itself still works through .venv/bin/python
echo "standalone: $SR"
