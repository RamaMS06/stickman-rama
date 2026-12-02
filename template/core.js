// Stickman Amar — shared helpers (classic script: top-level names are shared with sc.js, full.js).
// Timeline is built from the real voice lengths (voice/words.js): VT[i] = start of line i.
const IDS = Object.keys(VOICE.dur).sort();
// pause before each line (s): long ones are chapter turns / near-silences / card reading time
const GAPS = window.GAPS || IDS.map((_, i) => i ? 1.4 : .3);   // pause before each line (s); set window.GAPS in sc.js before core.js loads, or edit here
const VT = []; { let t = 0; IDS.forEach((id, i) => { t += GAPS[i]; VT.push(+t.toFixed(3)); t += VOICE.dur[id]; }); }
const VEND = i => VT[i] + VOICE.dur[IDS[i]];
const DUR = +(VEND(IDS.length - 1) + 4.0).toFixed(2);
const cut = i => VT[i] - .45;                       // scene boundary just before line i
// start time of word k of line i (film time); k < 0 counts from the end
const WT = (i, k) => { const w = VOICE.words[IDS[i]]; const x = w[k < 0 ? w.length + k : k]; return VT[i] + Math.max(0, x[1]); };

const TAU = Math.PI * 2, accent = C.sig;
const CARD_INK = '#24242C', CARD_MUTE = '#9C978C';
const M = 80, SUB_Y = 1470, WM_Y = 250, WM_W = 150;
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const fade = (t, a, b) => ease(seg(t, a, b));
const fadeOut = (t, a, b) => 1 - ease(seg(t, a, b));
const pop = (t, a) => { const u = seg(t, a, a + .45); return u >= 1 ? 1 : 1 + 1.2 * Math.sin(u * Math.PI) * (1 - u) * .2 + (easeOut(u) - 1); };
const tremble = (t, amp) => amp * (Math.sin(t * 37) * .6 + Math.sin(t * 23 + 1) * .4);
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function idle(i, t) {
  const p = rest(), ph = i * 1.77 + .4;
  p.hx = .004 * Math.sin(t * 1.15 + ph); p.lean = .012 * Math.sin(t * 1.02 + ph);
  p.hy = .004 * (.5 + .5 * Math.sin(t * 2.1 + ph));
  p.la -= .025 * Math.sin(t * 1.5 + ph); p.ra += .025 * Math.sin(t * 1.5 + ph + .7);
  p.head = .04 * Math.sin(t * .7 + ph * 2.1);
  return p;
}
const blendPose = (a, b, k) => { const p = {}; for (const key of KEYS) p[key] = lerp(a[key], b[key], k); return p; };

// ---------- mood (colour script): [t, name, crossfade s] ----------
const DARK = new Set(['night', 'press', 'fire']);
function mood(t, K) {
  let cur = { ...MOOD[K[0][1]] }, night = DARK.has(K[0][1]) ? 1 : 0;
  for (const [t0, name, d] of K.slice(1)) {
    const u = ease(seg(t, t0, t0 + d)); if (u <= 0) break;
    for (const k in cur) cur[k] = mix(cur[k], MOOD[name][k], u);
    night = lerp(night, DARK.has(name) ? 1 : 0, u);
  }
  Object.assign(C, cur); return night;
}

// ---------- camera ----------
function worldCam(cx, cy, z, fn) { g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); }
function camAt(t, K) {
  if (t <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) {
    const A = K[i - 1], B = K[i], u = ease(seg(t, A[0], B[0]));
    return [lerp(A[1], B[1], u), lerp(A[2], B[2], u), A[3] * Math.pow(B[3] / A[3], u)];
  }
  return K[K.length - 1].slice(1);
}
const shot = (cam, fn) => worldCam(cam[0], cam[1], cam[2], fn);
const toScreen = (cam, x, y) => [W / 2 + (x - cam[0]) * cam[2], H / 2 + (y - cam[1]) * cam[2]];

// ---------- text ----------
function hText(s, x, y, o, a = 1) { text(s, x, y + 16 * (1 - a), { ...o, a }); }
function wrap(str, size, maxW, w = 500) {
  g.save(); g.font = `${w} ${size}px Jost`; const out = []; let line = '';
  for (const word of str.split(' ')) { const tst = line ? line + ' ' + word : word;
    if (g.measureText(tst).width > maxW && line) { out.push(line); line = word; } else line = tst; }
  out.push(line); g.restore(); return out;
}
function hLines(lines, x, y, lh, o, a) { lines.forEach((l, i) => hText(l, x, y + i * lh, o, a)); }
function fitSize(s, size, maxW, w = 500, font = 'Jost') {
  g.save(); g.font = `${w} ${size}px ${font}`; const m = g.measureText(s).width; g.restore();
  return m > maxW ? Math.floor(size * maxW / m) : size;
}
function callout(t, t0, ax, ay, lx, ly, label, o = {}) {
  const a = o.a ?? 1, k = ease(seg(t, t0, t0 + .55)); if (a <= 0 || k <= 0) return;
  const side = lx >= ax ? 1 : -1, P = [[ax, ay], [lerp(ax, lx, .35), ly], [lx - side * 14, ly]];
  const L = [Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), Math.abs(P[2][0] - P[1][0])];
  let left = (L[0] + L[1]) * k;
  g.save(); g.globalAlpha = a; g.strokeStyle = C.mute; g.lineWidth = 2.5; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(ax, ay);
  for (let i = 0; i < 2 && left > 0; i++) { const u = Math.min(1, left / L[i]); left -= L[i];
    g.lineTo(lerp(P[i][0], P[i + 1][0], u), lerp(P[i][1], P[i + 1][1], u)); }
  g.stroke();
  g.fillStyle = C.ink; g.beginPath(); g.arc(ax, ay, 6 * Math.min(1, pop(t, t0)), 0, TAU); g.fill(); g.restore();
  const ta = a * fade(t, t0 + .4, t0 + .8), al = side > 0 ? 'left' : 'right';
  hText(label, lx, ly + 8, { size: 24, w: 500, col: C.ink, track: 3, align: al }, ta);
  if (o.note) hText(o.note, lx, ly + 42, { size: 22, w: 500, col: C.mute, align: al }, ta * fade(t, t0 + .6, t0 + 1.0));
}
// close-up disc at screen (sx, sy), radius r, showing world point (wx, wy) of camera `cam` at zoom z
function inset(t, t0, cam, wx, wy, z, sx, sy, r, draw, a0 = 1) {
  const k = easeOut(seg(t, t0, t0 + .5)), a = a0 * k; if (a <= 0) return;
  const [px, py] = toScreen(cam, wx, wy), pr = r / z * cam[2];
  const d = Math.hypot(sx - px, sy - py) || 1, ux = (sx - px) / d, uy = (sy - py) / d;
  g.save(); g.globalAlpha = a; g.strokeStyle = C.mute; g.lineWidth = 2.5; g.setLineDash([6, 9]);
  g.beginPath(); g.arc(px, py, pr, 0, TAU); g.stroke();
  g.beginPath(); g.moveTo(px + ux * pr, py + uy * pr); g.lineTo(sx - ux * r, sy - uy * r); g.stroke(); g.setLineDash([]);
  g.translate(sx, sy); g.scale(.86 + .14 * k, .86 + .14 * k);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = C.paper; g.fill();
  g.save(); g.clip(); g.scale(z, z); g.translate(-wx, -wy); draw(a); g.restore();
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke();
  g.restore();
}
const WMI = new Image(); WMI.src = 'brand/hi-amar-green.png';
const WMC = new Image(); WMC.src = 'brand/hi-amar-cream.png';
function watermark(night = 0) {
  for (const [img, a] of [[WMI, 1 - night], [WMC, night]]) { if (a <= 0 || !img.complete || !img.naturalWidth) continue;
    const w = WM_W, h = w * img.naturalHeight / img.naturalWidth; g.save(); g.globalAlpha = .9 * a; g.drawImage(img, W - M + 10 - w, WM_Y, w, h); g.restore(); }
}
const SUBS = IDS.map((id, i) => ({ t0: VT[i] - .12, t1: VT[i] - .12 + Math.max(VOICE.dur[id] + .72, 1.8, VOICE.text[id].replace(/\s/g, '').length / 15 + 1.8), text: VOICE.text[id] }));
SUBS.forEach((c, i) => { if (SUBS[i + 1]) c.t1 = Math.min(c.t1, SUBS[i + 1].t0 - .05); });
function subtitle(t) {
  const s = SUBS.find(x => t >= x.t0 && t <= x.t1); if (!s) return;
  const a = Math.min(fade(t, s.t0, s.t0 + .25), fadeOut(t, s.t1 - .25, s.t1));
  const L = wrap(s.text, 38, 860), y0 = SUB_Y - (L.length - 1) * 50;
  g.save(); g.globalAlpha = a; g.fillStyle = accent; g.fillRect(M, y0 - 38, 5, 50 * L.length - 4); g.restore();
  L.forEach((l, i) => text(l, M + 24, y0 + i * 50, { size: 38, w: 500, col: C.ink, a }));
}

// ---------- figures ----------
function drawFig(e, p, alpha = 1, col) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; figure({ ...e, col: col || C.ink, fill: C.paper }, p); g.restore();
}
const handsOf = J => [(J.aL[1][0] + J.aR[1][0]) / 2, (J.aL[1][1] + J.aR[1][1]) / 2];
function dua(p, k) {
  p.la = lerp(p.la, -.9, k); p.lb = lerp(p.lb, -2.52, k);
  p.ra = lerp(p.ra, .9, k); p.rb = lerp(p.rb, 2.52, k);
  p.head = lerp(p.head, 0, k); return p;
}
function seat(p) { p.hy = .22; p.lfx = .17; p.rfx = .23; return p; }
function lyingPose(t) { const p = idle(3, t); p.lfx = .09; p.rfx = -.09; p.la = -.12; p.lb = 0; p.ra = .12; p.rb = 0; p.head = 0; p.lean = 0; p.hx = 0; return p; }
// a figure turning from lying (k = 0, head to the left) to sitting up (k = 1), pivoting about the hip.
// floorY = the ground it lies / sits on; hipX = where the hip is
function lieSit(hipX, floorY, S, pSit, k, t, alpha = 1) {
  const p = blendPose(lyingPose(t), pSit, k);
  const py = floorY - lerp(.11, .2, k) * S, ang = -Math.PI / 2 * (1 - k);
  g.save(); g.translate(hipX, py); g.rotate(ang); g.translate(-hipX, -py);
  drawFig({ x: hipX, gy: py + (GEO.hipH - p.hy) * S, S, prof: true, face: 1 }, p, alpha);
  g.restore();
}
// a chain of people holding hands (only when the line names them); xs, S per person, poses fn(i)
function chain(list, a = 1) {
  const J = list.map(e => joints(e, e.p));
  g.save(); g.globalAlpha *= a; g.strokeStyle = C.ink; g.lineCap = 'round';
  for (let i = 0; i < J.length - 1; i++) {
    const A = J[i].aR[1], B = J[i + 1].aL[1]; g.lineWidth = 6 * Math.sqrt(Math.min(list[i].S, list[i + 1].S) / 380);
    g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 10, B[0], B[1]); g.stroke();
  }
  g.restore();
  list.forEach(e => drawFig(e, e.p, a));
}
const chainPose = (i, t, walk = 0) => { const p = walk ? walkPose(t * 7 + i * 1.3, walk) : idle(i + 5, t); p.la = -.75; p.lb = .1; p.ra = .75; p.rb = -.1; return p; };

// ---------- light, embers, heat ----------
function sparkle(x, y, r, a, col = accent) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = clamp(a); g.fillStyle = col; g.beginPath(); g.moveTo(x, y - r);
  g.quadraticCurveTo(x, y, x + r * .9, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r * .9, y); g.quadraticCurveTo(x, y, x, y - r);
  g.fill(); g.restore();
}
const chestY = (gy, S) => gy - .55 * S;
function lightFall(t, x, topY, gy, S, t0, a = 1, cy = chestY(gy, S)) {
  const k = ease(seg(t, t0, t0 + .9)) * a; if (k <= 0) return;
  const wb = .9 * S, wt = .36 * S, yb = gy + 10;
  g.save(); g.globalAlpha = k; g.filter = `blur(${Math.round(.07 * S)}px)`;
  const gr = g.createLinearGradient(0, topY, 0, yb);
  gr.addColorStop(0, `rgba(${C.light0},.95)`); gr.addColorStop(.6, `rgba(${C.light1},.75)`); gr.addColorStop(1, `rgba(${C.light1},0)`);
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - wt / 2, topY); g.lineTo(x + wt / 2, topY); g.lineTo(x + wb / 2, yb); g.lineTo(x - wb / 2, yb); g.closePath(); g.fill();
  g.restore();
  for (let i = 0; i < 9; i++) {
    const per = 1.6, st = t0 + .3 + i * .27, u = ((t - st) / per); if (u < 0) continue;
    const f = u % 1;
    const xi = x + (((i * 53) % 11) / 11 - .5) * wt * .8 * (1 - f), yi = lerp(topY + 40, cy, f * f);
    sparkle(xi, yi, (.018 * S + 3) * (1 - .4 * f), k * Math.sin(Math.PI * Math.min(1, f * 1.15)) * .9);
  }
}
// a soft column of pale light (the questioners are never drawn: only their light)
function lightColumn(t, x, y0, y1, w, a, col = '255,248,230') {
  if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.filter = 'blur(18px)';
  const gr = g.createLinearGradient(x - w, 0, x + w, 0);
  gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.5, `rgba(${col},${.55 + .1 * Math.sin(t * 2.3 + x)})`); gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr; g.fillRect(x - w, y0, 2 * w, y1 - y0); g.restore();
  g.save(); g.globalAlpha = a * .9; g.filter = 'blur(4px)'; g.fillStyle = `rgba(${col},.8)`; g.fillRect(x - w * .12, y0, w * .24, y1 - y0); g.restore();
  for (let i = 0; i < 6; i++) { const u = ((t * .35 + i / 6) % 1); sparkle(x + (hash(i + x) - .5) * w, lerp(y1, y0, u), 5 + 3 * hash(i), a * Math.sin(Math.PI * u) * .8, `rgb(${col})`); }
}
const FIRE = ['#FCE2A6', '#E8A23A', '#E0524A'];
function fireGlow(t, x0, y0, x1, y1, a, from = 'bottom') {
  if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  const gr = from === 'bottom' ? g.createLinearGradient(0, y0, 0, y1) : g.createLinearGradient(x1, 0, x0, 0);
  gr.addColorStop(0, 'rgba(120,30,20,0)'); gr.addColorStop(.6, `rgba(214,90,50,${.42 + .06 * Math.sin(t * 5)})`); gr.addColorStop(1, 'rgba(240,150,70,.85)');
  g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.restore();
}
// embers drifting from (x0..x1, y) upward (dir = -1) or sideways
function embers(t, x0, x1, yb, yt, n, a, seed = 0) {
  for (let i = 0; i < n; i++) {
    const per = 1.6 + hash(i + seed) * 1.4, u = ((t + hash(i * 3 + seed) * per) / per) % 1;
    const x = lerp(x0, x1, hash(i * 7 + seed)) + 30 * Math.sin(t * 2 + i), y = lerp(yb, yt, u);
    sparkle(x, y, 4 + 4 * hash(i + 9 + seed), a * Math.sin(Math.PI * u), i % 3 ? C.amber : '#F5C77A');
  }
}
// heat waves: wavy horizontal strokes flowing from x0 toward x1 (direction by sign)
function heatWaves(t, x0, x1, ys, a, col = C.amber) {
  if (a <= 0) return;
  g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = 4;
  ys.forEach((y, i) => {
    const u = ((t * .7 + i * .37) % 1), xa = lerp(x0, x1, u), len = 140;
    g.globalAlpha = a * Math.sin(Math.PI * u) * .85; g.beginPath();
    for (let k = 0; k <= 20; k++) { const x = xa + Math.sign(x1 - x0) * len * k / 20, yy = y + 9 * Math.sin(k * .9 + t * 6 + i); k ? g.lineTo(x, yy) : g.moveTo(x, yy); }
    g.stroke();
  });
  g.restore();
}
function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function ground(x0, x1, y, a = 1, col = C.tint) {
  g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore();
}
function inkStroke(fn, lw = 5, col = C.ink, a = 1) { g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); fn(); g.stroke(); g.restore(); }

// ---------- the ayah card. spec = { cite, rows: [{ ar?, en?: [lines], at }], y } ----------
function ayahCard(t, t0, a0, spec) {
  const x = M, w = W - 2 * M, y = spec.y ?? 370, cx = x + w / 2;
  let h = 120; spec.rows.forEach(r => { h += (r.ar ? r.ar.length * 92 : 0) + (r.en ? r.en.length * 46 + 26 : 0) + 18; }); h += 30;
  const k = easeOut(seg(t, t0, t0 + .6)), a = a0 * k; if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.translate(cx, y + h / 2); g.scale(.94 + .06 * k, .94 + .06 * k); g.translate(-cx, -(y + h / 2));
  g.save(); g.shadowColor = `rgba(${C.glow},.32)`; g.shadowBlur = 46 + 16 * Math.sin((t - t0) * 2.4);
  rrect(x, y, w, h, 22); g.fillStyle = C.card; g.fill(); g.restore();
  rrect(x, y, w, h, 22); g.strokeStyle = accent; g.lineWidth = 3; g.stroke();
  rrect(x + 14, y + 14, w - 28, h - 28, 14); g.lineWidth = 1.5; g.stroke();
  [[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]].forEach(([px, py]) => {
    g.save(); g.fillStyle = C.card; g.beginPath(); g.arc(px, py, 16, 0, TAU); g.fill(); g.restore();
    icon('star8', px, py, 26, { col: accent, lw: 2, a: 1 });
  });
  g.restore();
  text(spec.cite, cx, y + 74, { size: 22, w: 500, col: CARD_MUTE, track: 4, align: 'center', a: a * fade(t, t0 + .3, t0 + .7) });
  let yy = y + 150;
  spec.rows.forEach((r, i) => {
    const at = r.at ?? t0 + .5;
    (r.ar || []).forEach(ar => { const aa = a * fade(t, at, at + .6);
      if (aa > 0) { const fs = fitSize(ar, 56, w - 170, 400, 'AmiriQuran');
        g.save(); g.globalAlpha = aa; g.font = `${fs}px AmiriQuran`; g.direction = 'rtl'; g.textAlign = 'center'; g.fillStyle = CARD_INK; g.fillText(ar, cx, yy + 20); g.restore(); }
      yy += 92; });
    if (r.en) { yy += 10; r.en.forEach(en => { text(en, cx, yy, { size: fitSize(en, 32, w - 100), w: 500, col: CARD_INK, align: 'center', a: a * fade(t, at + .4, at + .9) }); yy += 46; }); yy += 16; }
    if (i < spec.rows.length - 1) icon('star8', cx, yy - 6, 18, { col: accent, solid: true, a: a * fade(t, at + .4, at + .9) * .8 });
    yy += 18;
  });
  g.save(); g.globalAlpha = a; rrect(x, y, w, h, 22); g.clip();
  for (const [s0, s1, pk] of [[t0 + 1.0, t0 + 2.3, .75], [t0 + 4.2, t0 + 5.4, .45]]) {
    const u = seg(t, s0, s1); if (u <= 0 || u >= 1) continue;
    const sx = lerp(x - 260, x + w + 260, ease(u)), gr = g.createLinearGradient(sx - 140, y, sx + 60, y + h);
    gr.addColorStop(0, 'rgba(255,252,246,0)'); gr.addColorStop(.5, `rgba(255,250,240,${pk})`); gr.addColorStop(1, 'rgba(255,252,246,0)');
    g.fillStyle = gr; g.fillRect(x, y, w, h);
  }
  g.restore();
  [[x - 18, y + 40, 16, 0], [x + w + 14, y + 70, 20, 1.3], [x + w - 60, y - 22, 13, 2.1], [x + 90, y + h + 18, 14, 3.4], [x + w + 22, y + h - 40, 12, 4.4], [x - 26, y + h - 90, 11, 5.2]]
    .forEach(([sx, sy, r, ph]) => sparkle(sx, sy, r * (.6 + .4 * Math.sin((t - t0) * 3 + ph)), a * fade(t, t0 + 1.0, t0 + 1.5) * (.5 + .5 * Math.sin((t - t0) * 3 + ph))));
  return h;
}

// ---------- living titles: TITLES set in full.js. line: { y, size?, w: [[word, t], ...], strike?, under?: [t, 'sig'?], col? } ----------
function handLine(x0, x1, y, k, col, lw, a, rise = 0) {
  if (k <= 0 || a <= 0) return;
  g.save(); g.globalAlpha = clamp(a); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  const n = 28, m = Math.max(1, Math.round(n * k));
  for (let i = 0; i <= m; i++) { const u = i / n, x = lerp(x0, x1, u), yy = y - rise * u + 2.6 * Math.sin(u * 9 + x0 * .01) * Math.sin(Math.PI * u);
    i ? g.lineTo(x, yy) : g.moveTo(x, yy); }
  g.stroke(); g.restore();
}
function living(t, TITLES) {
  const T = TITLES.find((b, i) => t < b.out && t >= b.L[0].w[0][1] - .1 && (i === 0 || t >= TITLES[i - 1].out)); if (!T) return;
  const out = fadeOut(t, T.out - .4, T.out);
  for (const l of T.L) {
    const size = l.size || 96; let x = M;
    g.save(); g.font = `${l.wt || 600} ${size}px Jost`; g.letterSpacing = l.track != null ? `${l.track}px` : '-2px'; const sp = g.measureText(' ').width;
    const X = l.w.map(([w]) => { const x0 = x, ww = g.measureText(w).width; x += ww + sp; return [x0, ww]; }); g.restore();
    const struck = l.strike != null ? ease(seg(t, l.strike, l.strike + .45)) : 0;
    const col = mix(l.col || C.ink, C.mute, Math.max(struck, l.dim != null ? ease(seg(t, l.dim, l.dim + 1.4)) : 0));
    l.w.forEach(([w, at], i) => hText(w, X[i][0], l.y, { size, w: l.wt || 600, col, track: l.track ?? -2 }, fade(t, at, at + .3) * out));
    const xe = X[X.length - 1][0] + X[X.length - 1][1];
    if (struck > 0) handLine(M - 8, xe + 10, l.y - size * .3, struck, C.ink, Math.max(5, size * .07), out, size * .06);
    if (l.under) { const [u0, c] = l.under, k = ease(seg(t, u0, u0 + .5));
      handLine(M - 4, xe + 6, l.y + size * .2, k, c === 'sig' ? accent : (c || C.ink), Math.max(5, size * .075), out); }
  }
}
