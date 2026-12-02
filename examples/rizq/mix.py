"""Score (kalimba / vibraphone-like synthesis), foley and Kokoro voice, all placed from events.json (exported from the page)."""
import json, os, sys
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB', '/Users/p-rama.msugiyanto/lemo-opuscar')
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, add, bp, lp, hp, noise, norm, env_exp, t_, pop, whoosh, thump, compress, limit

HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = E['dur'], E['ev']
N = int(DUR * SR)
at = lambda typ: [e for e in EV if e['type'] == typ]
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def kalimba(m, v=1., d=1.8):
    tt = t_(d); f = hz(m)
    x = np.sin(2*np.pi*f*tt) + .28*np.sin(2*np.pi*f*5.4*tt)*np.exp(-tt*14) + .1*np.sin(2*np.pi*f*2*tt)*np.exp(-tt*4)
    return (x * env_exp(d, .45) * v).astype(np.float32)

def vib(m, v=1., d=3.):
    tt = t_(d); f = hz(m); trem = 1 + .18*np.sin(2*np.pi*4.6*tt)
    x = (np.sin(2*np.pi*f*tt) + .2*np.sin(2*np.pi*f*4*tt)*np.exp(-tt*6)) * trem
    a = np.minimum(1, tt/.008)
    return (x * a * env_exp(d, d*.42) * v).astype(np.float32)

def pad(m, d, v=1.):
    tt = t_(d); f = hz(m)
    x = sum(np.sin(2*np.pi*f*k*tt + k) / k**1.6 for k in (1, 2, 3))
    a = np.minimum(1, tt/1.2) * np.minimum(1, (d - tt)/1.5)
    return (lp(x, 1800) * a * v).astype(np.float32)

music = np.zeros((N, 2), np.float32)
# 0–8: 2 AM, a low soft pad (A minor) and sparse low kalimba
for m in (45, 52, 57): add(music, pad(m, 9.0, .06), 0.0, 1, (m - 52) / 12)
for k, (t, m) in enumerate([(0.3, 57), (2.6, 60), (5.2, 55)]): add(music, kalimba(m, .3, 2.4), t, 1, -.2 if k % 2 else .2)
# 8–17: descending, thinning; then the near-silence before the turn
for k, (t, m) in enumerate([(8.2, 64), (10.4, 62), (12.6, 60), (14.8, 57)]): add(music, kalimba(m, .3 - k * .04, 2.4), t, 1, -.25 if k % 2 else .25)
# 18.0: the first sound after the silence, on the light
add(music, vib(74, .55, 4.5), 18.0, 1, 0)
for e in at('clause'): add(music, vib([69, 71, 74][e['k']], .3, 3.5), e['t'], 1, (e['k'] - 1) * .3)
for e in at('fill'): add(music, vib(78, .35, 4.), e['t'], 1, .15)
for m in (62, 66, 69): add(music, pad(m, 9.0, .05), 23.4, 1, (m - 66) / 8)
for e in at('tap'): add(music, vib(69, .26, 2.), e['t'], 1, e['pan']); add(music, vib(74, .2, 2.), e['t'] + .3, 1, e['pan'])
# 38–44: slow kalimba, calm
for k, (t, m) in enumerate([(38.2, 66), (39.8, 69), (41.4, 74)]): add(music, kalimba(m, .22, 2.4), t, 1, -.2 + k * .2)
# 44: verdict, held vibraphone + pad chord to the end
for e in at('verdict'):
    for m in (62, 69, 74, 78):
        add(music, vib(m, .28, 6.), e['t'], 1, (m - 70) / 12); add(music, pad(m - 12 if m < 70 else m, DUR - e['t'] - .2, .05), e['t'], 1, 0)

fx = np.zeros((N, 2), np.float32)
for e in at('tick'):       # a wall clock: racing at night, slow when calm
    for k in range(int(e['d'] / e['every'])): add(fx, norm(hp(noise(.012), 3000)) * env_exp(.012, .003) * e['v'], e['t'] + k * e['every'], 1, .55)
for e in at('ipop'): add(fx, pop(.11), e['t'], 1, e.get('pan', 0))
for e in at('clasp'):      # a thread pulls tight
    tap = lp(noise(.06), 1400) * env_exp(.06, .012); add(fx, norm(tap) * .2, e['t'], 1, e.get('pan', 0))
for e in at('whoosh'): add(fx, whoosh(.6, .1), e['t'], 1, 0)
for e in at('door'): add(fx, pop(.1), e['t'], 1, e['pan']); add(music, kalimba(57, .12, 1.0), e['t'], 1, e['pan'])
for e in at('lock'): add(fx, thump(.18, 120), e['t'], 1, e['pan']); add(fx, norm(hp(noise(.02), 2500)) * env_exp(.02, .005) * .1, e['t'] + .04, 1, e['pan'])
for e in at('fade'): add(fx, whoosh(1.2, .06), e['t'], 1, 0)
for e in at('raise'): add(fx, whoosh(.45, .06), e['t'], 1, 0)
for e in at('light'):
    d = e['d']; tt = t_(d); x = norm(bp(noise(d), 3500, 8000)) * np.sin(np.pi*tt/d) ** 2 * .03
    add(fx, x, e['t'], 1, 0)
    for k, m_ in enumerate((93, 90, 86, 81)): add(music, kalimba(m_, .09, 1.1), e['t'] + .3 + k * .22, 1, 0)
for e in at('card'): add(music, vib(81, .3, 3.5), e['t'] + .5, 1, -.3)
for e in at('shine'):
    d = 1.2; x = norm(bp(noise(d), 5000, 9000)) * np.sin(np.pi * t_(d) / d) ** 2 * .035
    for k in range(6): add(fx, x[k*len(x)//6:(k+1)*len(x)//6], e['t'] + k*d/6, 1, -.6 + k*.24)
for e in at('fill'): add(fx, norm(lp(noise(.5), 300)) * env_exp(.5, .15) * .12, e['t'], 1, 0)
for e in at('tap'): add(fx, norm(lp(noise(.05), 1600)) * env_exp(.05, .01) * .18, e['t'], 1, e['pan'])
for e in at('pen'):       # a marker stroke: short soft filtered scratch
    d = .42; add(fx, norm(bp(noise(d), 1800, 5200)) * np.sin(np.pi * t_(d) / d) ** 2 * .06, e['t'], 1, -.4)
for e in at('drop'): add(fx, thump(.16, 95), e['t'], 1, e.get('pan', 0))
for e in at('thump'): add(fx, thump(.14, 100), e['t'], 1, e['pan'])
for e in at('release'): add(music, kalimba(76, .12, .9), e['t'], 1, 0)
room = norm(lp(noise(DUR), 400)) * .006
for a, b in [(17.2, 18.0)]:
    i, j = int(a*SR), int(b*SR); room[i:j] *= .45
fx[:, 0] += room[:N]; fx[:, 1] += np.roll(room, 997)[:N]

voice = np.zeros((N, 2), np.float32)
mask = np.zeros(N, np.float32)
for e in at('vo'):
    x, sr = sf.read(os.path.join(HERE, 'voice', e['id'] + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr).astype(np.float32)
    x = hp(x, 80); x = compress(norm(x, .7), .2, 3.)
    add(voice, x, e['t'], .707, 0)
    a, b = int((e['t'] - .15) * SR), int((e['t'] + e['d'] + .3) * SR); mask[max(0, a):min(N, b)] = 1
# music ducks under speech (smoothed), and gives way in the voice band
from scipy.ndimage import uniform_filter1d
duck = 1 - .45 * uniform_filter1d(mask, int(.25 * SR))
mid = np.stack([bp(music[:, c], 300, 4000) for c in (0, 1)], 1)
music = (music - mid * .35 * (1 - duck)[:, None] / .45) * duck[:, None]

rms = lambda x: np.sqrt(np.mean(x[np.abs(x).sum(1) > 1e-4] ** 2) + 1e-12)
music *= (rms(voice) / rms(music)) / 10 ** (10 / 20)      # voice ≈ 10 dB above the music
FX_GAIN = .45   # sound effects ≈ 7 dB down: felt, never louder than a whisper under the voice (creator: SFX were too loud)
mixed = voice + music + fx * FX_GAIN
mixed = np.stack([limit(mixed[:, c], .9) for c in (0, 1)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mixed.astype(np.float32), SR)
print('mix', mixed.shape, 'peak', round(float(np.abs(mixed).max()), 3),
      'voice/music dB', round(float(20*np.log10(rms(voice)/rms(music))), 1))
