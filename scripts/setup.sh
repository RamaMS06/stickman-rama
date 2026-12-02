#!/bin/sh
# One-time setup of the Stickman Rama engine (idempotent). Needs: node ≥ 20, python 3.11–3.13, ffmpeg.
# Reuses an existing install when found (LEMO=<old library> links its venv / node_modules / voice model instead of downloading again).
set -e
SR=$(cd "$(dirname "$0")/.." && pwd); E="$SR/engine"; cd "$E"
command -v ffmpeg >/dev/null || { echo "need ffmpeg: brew install ffmpeg"; exit 1; }
LEMO=${LEMO:-$HOME/lemo-opuscar}
link() { [ -e "$2" ] || { [ -e "$1" ] && ln -sfn "$1" "$2" && echo "linked $2 → $1"; }; }
# node: playwright-core + its headless chromium
link "$LEMO/node_modules" node_modules
[ -d node_modules/playwright-core ] || npm install --omit=dev
node node_modules/playwright-core/cli.js install chromium-headless-shell
# python venv: numpy scipy soundfile kokoro-onnx faster-whisper
link "$LEMO/.venv" "$SR/.venv"
if [ ! -x "$SR/.venv/bin/python" ]; then
  PY=$(for p in python3.13 python3.12 python3.11; do command -v $p && break; done | head -1); [ -n "$PY" ] || { echo "need python 3.11–3.13"; exit 1; }
  "$PY" -m venv "$SR/.venv"; "$SR/.venv/bin/pip" install -q numpy scipy soundfile soxr kokoro-onnx faster-whisper 'av<19'
fi
# voice model (Kokoro v1.0, Apache-2.0, ~340 MB)
link "$LEMO/core/tts/kokoro-v1.0.onnx" tts/kokoro-v1.0.onnx; link "$LEMO/core/tts/voices-v1.0.bin" tts/voices-v1.0.bin
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -e tts/kokoro-v1.0.onnx ] || curl -L --fail -o tts/kokoro-v1.0.onnx "$U/kokoro-v1.0.onnx"
[ -e tts/voices-v1.0.bin ] || curl -L --fail -o tts/voices-v1.0.bin "$U/voices-v1.0.bin"
echo "ready: $SR"
