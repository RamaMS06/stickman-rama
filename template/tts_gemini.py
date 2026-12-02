"""Gemini TTS, same interface as lemo-opuscar's tts.py / tts_zh.py:
    python tts_gemini.py lines.json out_dir [--style "..."] [--model ...]
lines.json = [{"id": "v01", "text": "...", "voice": "Charon", "style": "softly, tired, 2 AM"}, ...]
  voice = a Gemini prebuilt voice (Charon, Kore, Aoede, Puck, Fenrir, Leda, Orus, Zephyr, ...).
  style (optional, per line) = how to say it; default --style. Only "text" is spoken: subtitles still use text.
Writes out_dir/<id>.wav (24 kHz mono, silence trimmed) and out_dir/dur.json. Cached in out_dir/.gcache/ by (model, voice, style, text).
Needs GEMINI_API_KEY (https://aistudio.google.com/apikey). The text is sent to Google. Check the ASR with asr_check.py after.
"""
import sys, os, json, time, hashlib, argparse
import numpy as np, soundfile as sf

SR = 24000
ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('lines'); ap.add_argument('out_dir')
ap.add_argument('--style', default='in a normal speaking voice, calm and warm, natural conversational pace, not whispering')
ap.add_argument('--tag', action='store_true', default=os.environ.get('GEMINI_TTS_TAG') == '1', help='style as a [bracket] audio tag (newer models read a "Say …:" prefix aloud)')
ap.add_argument('--model', default=os.environ.get('GEMINI_TTS_MODEL', 'gemini-2.5-flash-preview-tts'))
a = ap.parse_args()
key = os.environ.get('GEMINI_API_KEY') or os.environ.get('GOOGLE_API_KEY')
if not key: sys.exit('tts_gemini.py: set GEMINI_API_KEY first (https://aistudio.google.com/apikey)')
from google import genai
from google.genai import types
client = genai.Client(api_key=key, http_options=types.HttpOptions(api_version='v1beta'))   # speechConfig exists only on v1beta

def tts_models():
    try: return [m.name for m in client.models.list() if 'tts' in m.name]
    except Exception: return []

def speak(text, voice, style):
    cfg = types.GenerateContentConfig(response_modalities=['AUDIO'],
        speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voice))))
    for attempt in range(5):
        try:
            r = client.models.generate_content(model=a.model, contents=(f'[{style}] {text}' if a.tag else f'Say {style}: {text}'), config=cfg)
            c = r.candidates[0] if r.candidates else None
            if not (c and c.content and c.content.parts and c.content.parts[0].inline_data):   # empty answer (rare): try again
                raise RuntimeError(f'503 empty response (finish_reason={getattr(c, "finish_reason", None)})')
            pcm = c.content.parts[0].inline_data.data
            return np.frombuffer(pcm, dtype='<i2').astype(np.float32) / 32768
        except Exception as e:
            msg = str(e)
            if 'not found' in msg.lower() or '404' in msg:
                sys.exit(f"tts_gemini.py: model '{a.model}' not available. TTS models on this key: {', '.join(tts_models()) or '(none listed)'}  → --model NAME")
            if attempt < 4 and ('429' in msg or 'RESOURCE_EXHAUSTED' in msg or '503' in msg or '500' in msg):
                time.sleep(20 * (attempt + 1)); continue   # free tier: a few requests per minute
            sys.exit(f'tts_gemini.py: {type(e).__name__}: {msg[:300]}')

lines = json.load(open(a.lines, encoding='utf-8'))
cache = os.path.join(a.out_dir, '.gcache'); os.makedirs(cache, exist_ok=True)
dur_path = os.path.join(a.out_dir, 'dur.json')
dur = json.load(open(dur_path)) if os.path.exists(dur_path) else {}
for L in lines:
    voice, style = L.get('voice', 'Charon'), L.get('style', a.style)
    k = hashlib.sha1(json.dumps([a.model, voice, style, L['text'], a.tag]).encode()).hexdigest()[:16]
    cp = os.path.join(cache, k + '.wav')
    if os.path.exists(cp): y, _ = sf.read(cp, dtype='float32')
    else: y = speak(L['text'], voice, style); sf.write(cp, y, SR)
    nz = np.where(np.abs(y) > np.abs(y).max() * .02)[0]
    if len(nz): y = y[max(0, nz[0] - int(.03 * SR)): nz[-1] + int(.12 * SR)]
    sf.write(os.path.join(a.out_dir, f"{L['id']}.wav"), y, SR); dur[L['id']] = round(len(y) / SR, 3)
    print(L['id'], dur[L['id']], voice, '|', L['text'])
json.dump(dict(sorted(dur.items())), open(dur_path, 'w'), indent=1)
