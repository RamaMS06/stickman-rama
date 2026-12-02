// <FILM> — scenes. One function per scene: sNN(t). Built from the real voice timing in core.js:
//   VT[i] = start of line i, VEND(i) = its end, WT(i, k) = start of word k, cut(i) = scene boundary before line i.
// Detailed scenes: place + 3–6 story details (STYLE.md §1). Cinematic scenes (person alone vs one force): cinematic.js (§6b).
const GY = 1330;   // ground line of the default stage
const SA = (t, i0, i1) => fade(t, i0 ? cut(i0) : 0, (i0 ? cut(i0) : 0) + .4) * (i1 == null ? 1 : fadeOut(t, cut(i1) - .3, cut(i1)));

function s01(t) {
  const a = SA(t, 0, 1);
  ground(80, 1000, GY, a);
  person({ x: 540, gy: GY, S: 400 }, idle(1, t), 'n', a);
}
