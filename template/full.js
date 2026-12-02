// <FILM> — Stickman Rama. Timeline, titles, captions, thumbnails, events.
const END = { next: '', handle: 'NEW EVERY WEEK' };              // series: add choice: { q, A, B }
const T_END = DUR, DUR_ALL = +(DUR + endingLength(END)).toFixed(2); window.DUR = DUR_ALL;
window.VO = IDS.map((id, i) => ({ id, t: VT[i], d: VOICE.dur[id] }));
// colour script: [t, mood, crossfade s], ≤ 4 changes, never end dark
const SCRIPT = [[0, 'empty', 0]];
// [start, scene fn]: one per scene, in order
const SCENES_ = [[0, s01]];
// living titles (STYLE.md §4): one block per scene; w(i, k, word) = word k of line i, timed to the voice
const w = (i, k, s) => [s, WT(i, k)];
const TITLES = [
  // { out: cut(1), L: [{ y: 440, w: [w(0, 0, 'Key'), w(0, 1, 'words.')], under: [VEND(0)] }] },
];
// captions (subtitle.js): one key word per line at most: 'amber' | 'red' (worry) | 'sig' (from Allah)
const CAP_KEYS = {};   // { v01: { word: 'amber' } }
const CAPS = makeCaptions(IDS.map((id, i) => ({ t: VT[i], text: VOICE.text[id], words: VOICE.words[id], key: CAP_KEYS[id] })));

const THV = +(new URLSearchParams(location.search).get('v') || 1);
function thumbnail() {   // two thumbnails, own scene, never a film frame (STYLE.md §8b)
  if (THV === 1) { thumbBackdrop('light'); thumbTitle([['Hook line', false], ['second line.', true]], 430, 118, 'KICKER'); watermark(0); }
  else { thumbBackdrop('dark'); thumbTitle([['Hook line', false], ['second line.', true]], 430, 118, 'KICKER'); watermark(1); }
}
function render(t) {
  const night = mood(t, SCRIPT); paper();
  let k = 0; for (let i = 0; i < SCENES_.length; i++) if (t >= SCENES_[i][0]) k = i;
  SCENES_[k][1](t); living(t, TITLES); caption(t, CAPS);
  if (ending(t, T_END, END)) return;
  watermark(t >= T_END ? night * (1 - fade(t, T_END, T_END + .4)) : night);
}
window.render = SCENE === 'thumb' ? thumbnail : render; if (SCENE === 'thumb') window.DUR = 1;
window.EV = [...window.VO.map(v => ({ t: v.t, type: 'vo', id: v.id, d: v.d })),
  ...SCENES_.slice(1).map(x => ({ t: x[0], type: 'whoosh' })),
  { t: T_END, type: 'banner' },
  ...TITLES.flatMap(b => b.L.flatMap(l => [l.strike, l.under && l.under[0]].filter(x => x != null).map(t => ({ t, type: 'pen' }))))
  // add: ipop, raise, light, card, shine, drop, silence { d }, rumble { d }, impact, under { d }, bubbles
].sort((a, b) => a.t - b.t);
Promise.all(['600 40px Jost', '500 40px Jost', '56px AmiriQuran'].map(f => document.fonts.load(f, f.includes('Amiri') ? 'وَأَمَّا' : 'A')).concat([WMI.decode().catch(() => 0), WMC.decode().catch(() => 0)]))
  .then(() => { render(0); window.READY = true; });
