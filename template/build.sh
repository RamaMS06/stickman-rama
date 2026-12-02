#!/bin/sh
# <FILM> — Stickman Amar (1080×1920, 60 fps). Run from anywhere: sh build.sh   (VOICE_ONLY=1 stops after the voice)
set -e
SR=${SR:-$HOME/.claude/skills/stickman-amar}; export SR
F=$(cd "$(dirname "$0")" && pwd); N=$(basename "$F"); PY="$SR/.venv/bin/python"; R="$SR/engine/render"; SIZE=1080x1920; WORKERS=${WORKERS:-4}
mkdir -p "$F/out"
MISSING=$("$PY" -c "import json,sys,os;print(' '.join(l['id'] for l in json.load(open(sys.argv[1])) if not os.path.exists(os.path.join(sys.argv[2],l['id']+'.wav'))))" "$F/voice/lines.json" "$F/voice")
[ -z "$MISSING" ] || "$PY" "$SR/engine/tts/tts.py" "$F/voice/lines.json" "$F/voice"   # any line without a wav → voice all (delete a wav to redo that line)
SAY=$("$PY" -c "import json,sys;print(' '.join(l['id'] for l in json.load(open(sys.argv[1])) if 'say' in l))" "$F/voice/lines.json")
[ -n "$SAY" ] && [ -z "$KEEP_SAY" ] && "$PY" -I "$F/tts_say.py" "$F/voice/lines.json" "$F/voice" $SAY
"$PY" "$SR/engine/tts/asr_check.py" "$F/voice/lines.json" "$F/voice" --lang en --model small.en || echo "ASR: check the DIFF lines above by ear"
"$PY" -c "import json,sys;h=sys.argv[1];L={l['id']:l['text'] for l in json.load(open(h+'/voice/lines.json'))}
open(h+'/voice/words.js','w').write('window.VOICE='+json.dumps({'text':L,'dur':json.load(open(h+'/voice/dur.json')),'words':json.load(open(h+'/voice/words.json'))})+';\n')" "$F"
[ -n "$VOICE_ONLY" ] && exit 0
node "$R/events.mjs" "$F" --size $SIZE
"$PY" -c "import json,sys;h=sys.argv[1];ev=json.load(open(h+'/events.json'))['ev']
json.dump([{'t0':e['t'],'t1':e.get('t1',e['t']+e.get('d',2)),'text':e['text']} for e in ev if e['type']=='sub'],open(h+'/out/cues.json','w'))" "$F"
node "$R/video.mjs" "$F" --fps 60 --workers "$WORKERS" --size $SIZE --out "$F/out/video.mp4"
"$PY" "$F/mix.py"
sh "$R/mux.sh" "$F/out/video.mp4" "$F/out/mix.wav" "$F/$N.mp4" 60 1
for v in 1 2; do node "$R/still.mjs" "$F" 0 --q "scene=thumb&v=$v" --size $SIZE --out "$F/out/thumb$v" > /dev/null
  ffmpeg -v error -y -i "$F/out/thumb$v/t_0.jpg" -q:v 2 "$F/thumbnail-$v.jpg"; done
ffmpeg -v error -y -ss 1.0 -i "$F/$N.mp4" -frames:v 1 -q:v 2 "$F/poster.jpg"
echo "done: $F/$N.mp4"
