"""Re-voice chosen lines with Kokoro using a phonetic "say" spelling (subtitles keep "text").
python tts_say.py voice/lines.json voice v04 v11   (run with the library venv python)"""
import sys, os, json
import numpy as np, soundfile as sf
SKILL = os.environ.get('SR', os.path.expanduser('~/.claude/skills/stickman-amar'))
from kokoro_onnx import Kokoro
k = Kokoro(os.path.join(SKILL, 'engine/tts/kokoro-v1.0.onnx'), os.path.join(SKILL, 'engine/tts/voices-v1.0.bin'))
lines, out, ids = json.load(open(sys.argv[1])), sys.argv[2], set(sys.argv[3:])
dur = json.load(open(os.path.join(out, 'dur.json')))
for L in lines:
    if L['id'] not in ids: continue
    a, sr = k.create(L.get('say', L['text']), voice=L['voice'], speed=L.get('speed', .9), lang=L.get('lang', 'en-us'))
    nz = np.where(np.abs(a) > np.abs(a).max() * .02)[0]
    a = a[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.1 * sr)]
    sf.write(os.path.join(out, L['id'] + '.wav'), a, sr); dur[L['id']] = round(len(a) / sr, 3); print(L['id'], dur[L['id']], L.get('say'))
json.dump(dur, open(os.path.join(out, 'dur.json'), 'w'), indent=1)
