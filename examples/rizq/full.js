// Rizq — "Every door looks closed": money worry at 2 AM, Qur'an 65:2–3. Stickman Amar (rig in index.html, icons in icons.js).
// Green = only the heart connected to Allah. Red = the anxious heart and the worries pulling it.
(function () {
  const DUR = 60;
  // [id, start s, text]; durations are the real Kokoro lengths (voice/dur.json)
  const VO = [
    ['v01', 0.4, "It's two in the morning, and you're still doing the math."],
    ['v02', 4.8, "Rent. Bills. What if the job doesn't last?"],
    ['v03', 9.0, 'You’ve counted every way the money could come, and every door looks closed.'],
    ['v04', 14.4, 'But your provision was never limited to the doors you can see.'],
    ['v05', 19.8, 'The Quran says: whoever fears Allah, He will make for him a way out,'],
    ['v06', 24.6, 'and will provide for him from where he does not expect.'],
    ['v07', 28.8, 'And whoever relies upon Allah, He is sufficient for him.'],
    ['v08', 33.7, 'So do your part. Work. Plan. Ask. Then let go of the outcome.'],
    ['v09', 38.9, 'Your provision was written long before your worry began.'],
    ['v10', 43.7, 'You are not the provider. You are provided for.'],
    ['v11', 49.7, 'If money stress keeps you awake, talk to someone you trust. Asking is taking means too.']
  ];
  const DURATIONS = [2.628, 2.873, 4.261, 3.794, 4.227, 3.105, 3.359, 4.075, 3.531, 2.803, 5.679];
  const SUBS = VO.map((v, i) => ({ t0: v[1] - .12, t1: v[1] - .12 + Math.max(DURATIONS[i] + .72, 1.8, v[2].replace(/\s/g, '').length / 15 + 1.8), text: v[2] }));
  SUBS.forEach((c, i) => { if (SUBS[i + 1]) c.t1 = Math.min(c.t1, SUBS[i + 1].t0 - .05); });
  window.DUR = DUR;
  const SH = 1.0, SH2 = .3;   // SH2: the last two scenes wait .3 s more so the card's last line can be read
  const SH_ = 0;   // scenes run on their own clock u = t - SH: a breath after the hook line so its subtitle can be read
  window.VO = VO.map((v, i) => ({ id: v[0], t: v[1], d: DURATIONS[i] }));

  const accent = C.sig, TAU = Math.PI * 2;
  const CARD_INK = '#24242C', CARD_MUTE = '#9C978C';
  // colour script: night (2 AM) → heavy (on "But…") → calm (on "sufficient")
  const SCRIPT = [[0, 'night', 0], [13.4, 'heavy', 2.0], [30.0, 'calm', 2.2]];
  function mood(t, K = SCRIPT) {
    let cur = { ...MOOD[K[0][1]] }, night = K[0][1] === 'night' ? 1 : 0;
    for (const [t0, name, d] of K.slice(1)) {
      const u = ease(seg(t, t0, t0 + d)); if (u <= 0) break;
      for (const k in cur) cur[k] = mix(cur[k], MOOD[name][k], u);
      night = lerp(night, name === 'night' ? 1 : 0, u);
    }
    Object.assign(C, cur); return night;
  }
  const tremble = (t, amp) => amp * (Math.sin(t * 37) * .6 + Math.sin(t * 23 + 1) * .4);
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
  const fade = (t, a, b) => ease(seg(t, a, b));
  const fadeOut = (t, a, b) => 1 - ease(seg(t, a, b));
  const pop = (t, a) => { const u = seg(t, a, a + .45); return u >= 1 ? 1 : 1 + 1.2 * Math.sin(u * Math.PI) * (1 - u) * .2 + (easeOut(u) - 1); };
  const idle = (i, t) => {
    const p = rest(), ph = i * 1.77 + .4;
    p.hx = .004 * Math.sin(t * 1.15 + ph); p.lean = .012 * Math.sin(t * 1.02 + ph);
    p.hy = .004 * (.5 + .5 * Math.sin(t * 2.1 + ph));
    p.la -= .025 * Math.sin(t * 1.5 + ph); p.ra += .025 * Math.sin(t * 1.5 + ph + .7);
    p.head = .04 * Math.sin(t * .7 + ph * 2.1);
    return p;
  };
  function hText(s, x, y, o, a = 1) { text(s, x, y + 16 * (1 - a), { ...o, a }); }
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
  // e: {x, gy, S, prof?, face?}; prof = seen from the side (used for sitting)
  function drawFig(e, p, alpha = 1) {
    if (alpha <= 0) return;
    g.save(); g.globalAlpha = alpha; figure({ ...e, col: C.ink, fill: C.paper }, p); g.restore();
  }
  const jointsAt = (e, p) => joints(e, p);
  function quadPart(p0, c, p1, u) {
    const c1 = [lerp(p0[0], c[0], u), lerp(p0[1], c[1], u)], m = [lerp(c[0], p1[0], u), lerp(c[1], p1[1], u)];
    const e = [lerp(c1[0], m[0], u), lerp(c1[1], m[1], u)];
    g.moveTo(p0[0], p0[1]); g.quadraticCurveTo(c1[0], c1[1], e[0], e[1]);
  }
  function ground(x0, x1, y, a = 1) {
    g.save(); g.globalAlpha = a; g.strokeStyle = C.tint; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore();
  }
  const M = 80, SUB_Y = 1470, WM_Y = 250, WM_W = 150;
  function wrap(str, size, maxW, w = 500) {
    g.save(); g.font = `${w} ${size}px Jost`; const out = []; let line = '';
    for (const word of str.split(' ')) { const tst = line ? line + ' ' + word : word;
      if (g.measureText(tst).width > maxW && line) { out.push(line); line = word; } else line = tst; }
    out.push(line); g.restore(); return out;
  }
  function hLines(lines, x, y, lh, o, a) { lines.forEach((l, i) => hText(l, x, y + i * lh, o, a)); }
  const WM = new Image(); WM.src = 'brand/hi-amar-green.png';
  const WMC = new Image(); WMC.src = 'brand/hi-amar-cream.png';
  function watermark(night = 0) {
    for (const [img, a] of [[WM, 1 - night], [WMC, night]]) { if (a <= 0 || !img.complete || !img.naturalWidth) continue;
      const w = WM_W, h = w * img.naturalHeight / img.naturalWidth; g.save(); g.globalAlpha = .9 * a; g.drawImage(img, W - M + 10 - w, WM_Y, w, h); g.restore(); }
  }
  function subtitle(t) {
    const s = SUBS.find(x => t >= x.t0 && t <= x.t1); if (!s) return;
    const a = Math.min(fade(t, s.t0, s.t0 + .25), fadeOut(t, s.t1 - .25, s.t1));
    const L = wrap(s.text, 38, 860), y0 = SUB_Y - (L.length - 1) * 50;
    g.save(); g.globalAlpha = a; g.fillStyle = accent; g.fillRect(M, y0 - 38, 5, 50 * L.length - 4); g.restore();
    L.forEach((l, i) => text(l, M + 24, y0 + i * 50, { size: 38, w: 500, col: C.ink, a }));
  }
  // the heart at (x, cy): hollow, or filled with a state colour (red anxious, green connected: the only glow)
  function heart(x, cy, S, a, fill = 0, k = 1, col = accent, glow = 1) {
    if (a <= 0 || k <= 0) return;
    const sz = .16 * S, lw = Math.max(3, .014 * S);
    icon('heart', x, cy, sz, { a, k, mode: 'hollow', lw });
    if (fill <= 0) return;
    if (fill > .5 && glow > 0) { g.save(); g.globalAlpha = clamp(a) * (fill - .5) * 2 * glow; g.shadowColor = `rgba(${hex(col).join(',')},.55)`; g.shadowBlur = .12 * S;
      g.translate(x, cy); g.beginPath(); heartPath(sz); g.fillStyle = col; g.fill(); g.restore(); }
    icon('heart', x, cy, sz, { a, k: k * fill, mode: 'fill', lw, accent: col });
  }
  const chestY = (gy, S) => gy - .55 * S;
  // heart on a posed body (sitting too): a little above the middle of the spine
  const heartAt = J => [lerp(J.Hp[0], J.N[0], .58), lerp(J.Hp[1], J.N[1], .58)];
  // the anxious → calm heart: red trembling, trembling eases under the light, green at `turn`
  function stateHeart(t, x, cy, S, a, calmFrom, turnAt) {
    const turn = turnAt == null ? 0 : easeOut(seg(t, turnAt, turnAt + .7));
    const amp = 2.6 * (calmFrom == null ? 1 : fadeOut(t, calmFrom, calmFrom + 2.6));
    heart(x + tremble(t, amp * S / 400), cy, S, a, 1, 1, mix(C.red, accent, turn), turn);
  }
  function dua(p, k) {
    p.la = lerp(p.la, -.9, k); p.lb = lerp(p.lb, -2.52, k);
    p.ra = lerp(p.ra, .9, k); p.rb = lerp(p.rb, 2.52, k);
    p.head = lerp(p.head, 0, k); return p;
  }
  // sitting on a bed edge, seen from the side (face right): hip lowered, feet forward, knees up
  function seat(p) { p.hy = .22; p.lfx = .17; p.rfx = .23; return p; }
  // du'a while sitting in profile: upper arms forward-down, forearms up, open hands in front of the chest
  function duaSide(p, k) {
    p.la = lerp(p.la, .6, k); p.lb = lerp(p.lb, 1.95, k);
    p.ra = lerp(p.ra, .72, k); p.rb = lerp(p.rb, 1.85, k);
    p.head = lerp(p.head, -.08, k); return p;
  }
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
      const f = u % 1, n = Math.floor(u); if (n > 2) continue;
      const xi = x + (((i * 53) % 11) / 11 - .5) * wt * .8 * (1 - f), yi = lerp(topY + 40, cy, f * f);
      sparkle(xi, yi, (.018 * S + 3) * (1 - .4 * f), k * Math.sin(Math.PI * Math.min(1, f * 1.15)) * .9);
    }
  }
  function sparkle(x, y, r, a, col = accent) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = clamp(a); g.fillStyle = col; g.beginPath(); g.moveTo(x, y - r);
    g.quadraticCurveTo(x, y, x + r * .9, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r * .9, y); g.quadraticCurveTo(x, y, x, y - r);
    g.fill(); g.restore();
  }
  function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // a thread from a worry to the hands; the glint runs u of the way in col
  function thread(ix, iy, hx, hy, a, u = 0, col = C.red) {
    if (a <= 0) return;
    const c = [(ix + hx) / 2, (iy + hy) / 2 + 50];
    g.save(); g.globalAlpha = clamp(a); g.lineCap = 'round'; g.strokeStyle = C.ink; g.lineWidth = 3;
    g.beginPath(); g.moveTo(ix, iy); g.quadraticCurveTo(c[0], c[1], hx, hy); g.stroke();
    if (u > 0) { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); quadPart([ix, iy], c, [hx, hy], clamp(u)); g.stroke(); }
    g.restore();
  }

  // ---------- the ayah card: Qur'an 65:2 (end) – 65:3; Arabic from the Tanzil Uthmani text, English: Sahih International ----------
  // each clause arrives with the voice that reads it
  const AYAH = [
    ['وَمَن يَتَّقِ ٱللَّهَ يَجْعَل لَّهُۥ مَخْرَجًۭا', 'And whoever fears Allah – He will make for him a way out', 19.95],
    ['وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ', 'and will provide for him from where he does not expect.', 23.55],
    ['وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥٓ', 'And whoever relies upon Allah – then He is sufficient for him.', 27.75]
  ];
  function fitSize(s, size, maxW, w = 500, font = 'Jost') {
    g.save(); g.font = `${w} ${size}px ${font}`; const m = g.measureText(s).width; g.restore();
    return m > maxW ? Math.floor(size * maxW / m) : size;
  }
  const CARD = { x: M, y: 370, w: W - 2 * M, h: 600 };
  function ayahCard(t, t0, a0 = 1) {
    const { x, y, w, h } = CARD, k = easeOut(seg(t, t0, t0 + .6)), a = a0 * k; if (a <= 0) return;
    const cx = x + w / 2;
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
    text('QUR’AN · SURAH AT-TALAQ · 65:2–3', cx, y + 74, { size: 22, w: 500, col: CARD_MUTE, track: 4, align: 'center', a: a * fade(t, t0 + .3, t0 + .7) });
    AYAH.forEach(([ar, en, at], i) => {
      const yy = y + 162 + i * 160, aa = a * fade(t, at, at + .6);
      if (aa <= 0) return;
      const fs = fitSize(ar, 58, w - 120, 400, 'AmiriQuran');
      g.save(); g.globalAlpha = aa; g.font = `${fs}px AmiriQuran`; g.direction = 'rtl'; g.textAlign = 'center'; g.fillStyle = CARD_INK; g.fillText(ar, cx, yy); g.restore();
      text(en, cx, yy + 56, { size: fitSize(en, 30, w - 110), w: 500, col: CARD_INK, align: 'center', a: a * fade(t, at + .35, at + .9) });
      if (i < 2) icon('star8', cx, yy + 106, 18, { col: accent, solid: true, a: aa * .8 });
    });
    g.save(); g.globalAlpha = a; rrect(x, y, w, h, 22); g.clip();
    for (const [s0, s1, pk] of [[t0 + 1.0, t0 + 2.3, .75], [AYAH[2][2] + 2.4, AYAH[2][2] + 3.6, .5]]) {
      const u = seg(t, s0, s1); if (u <= 0 || u >= 1) continue;
      const sx = lerp(x - 260, x + w + 260, ease(u)), gr = g.createLinearGradient(sx - 140, y, sx + 60, y + h);
      gr.addColorStop(0, 'rgba(255,252,246,0)'); gr.addColorStop(.5, `rgba(255,250,240,${pk})`); gr.addColorStop(1, 'rgba(255,252,246,0)');
      g.fillStyle = gr; g.fillRect(x, y, w, h);
    }
    g.restore();
    [[x - 18, y + 40, 16, 0], [x + w + 14, y + 70, 20, 1.3], [x + w - 60, y - 22, 13, 2.1], [x + 90, y + h + 18, 14, 3.4], [x + w + 22, y + h - 40, 12, 4.4], [x - 26, y + h - 90, 11, 5.2]]
      .forEach(([sx, sy, r, ph]) => sparkle(sx, sy, r * (.6 + .4 * Math.sin((t - t0) * 3 + ph)), a * fade(t, t0 + 1.0, t0 + 1.5) * (.5 + .5 * Math.sin((t - t0) * 3 + ph))));
  }

  // ---------- the bedroom: 2 AM (n = 1) or dawn (n = 0). Window + curtains, bed, nightstand with lamp and cup, wall clock ----------
  const BED = { x0: 170, x1: 610, gy: 1330 }, CLOCK = [875, 800], SEAT = { x: 560, gy: 1330, S: 420, prof: true, face: 1 };
  const NS = { x0: 790, x1: 960, top: 1190 }, LAMP = [845, 1128], CUP = [920, 1166];
  const MTOP = BED.gy - .2 * SEAT.S - 4;
  function bedroom(t, clockRot, n, a = 1) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = C.ink; g.lineWidth = 5;
    // lamp glow (night only): warm light, a gradient because it is light
    if (n > 0) { const lg = g.createRadialGradient(LAMP[0], LAMP[1] + 10, 0, LAMP[0], LAMP[1] + 10, 300);
      lg.addColorStop(0, `rgba(255,232,186,${.2 * n})`); lg.addColorStop(1, 'rgba(255,232,186,0)'); g.fillStyle = lg; g.fillRect(LAMP[0] - 300, LAMP[1] - 290, 600, 600); }
    // window: night sky (crescent, stars) or dawn (half sun, rays)
    const wx = 205, wy = 735, ww = 170, wh = 210;
    if (n < 1) { g.save(); g.globalAlpha = a * (1 - n); g.beginPath(); g.arc(wx + ww / 2, wy + wh - 6, 40, Math.PI, 0); g.stroke();
      for (let i = 0; i < 5; i++) { const q = Math.PI * (1.1 + i * .2); g.beginPath(); g.moveTo(wx + ww / 2 + Math.cos(q) * 54, wy + wh - 6 + Math.sin(q) * 54); g.lineTo(wx + ww / 2 + Math.cos(q) * 72, wy + wh - 6 + Math.sin(q) * 72); g.stroke(); }
      g.restore(); }
    if (n > 0) { g.save(); g.globalAlpha = a * n; g.beginPath(); g.arc(wx + 50, wy + 52, 24, 0, TAU); g.arc(wx + 60, wy + 44, 21, 0, TAU, true); g.fillStyle = C.ink; g.fill('evenodd');
      [[wx + 128, wy + 40, 7], [wx + 112, wy + 150, 5], [wx + 40, wy + 168, 6]].forEach(([x, y, r]) => sparkle(x, y, r, a * n, C.ink)); g.restore(); }
    rrect(wx, wy, ww, wh, 6); g.stroke();
    g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh * .5); g.lineTo(wx + ww, wy + wh * .5); g.stroke();
    // curtains: closed in at night, pulled open at dawn
    const cOpen = lerp(52, 16, n);
    for (const side of [-1, 1]) { const x0 = side < 0 ? wx - 18 : wx + ww + 18, x1 = x0 - side * cOpen;
      g.beginPath(); g.moveTo(x0, wy - 26); g.lineTo(x0, wy + wh + 40); g.quadraticCurveTo(x1, wy + wh + 50, x1, wy + wh + 30);
      g.bezierCurveTo(x1 + side * 10, wy + 120, x1 - side * 8, wy + 40, x1, wy - 26); g.closePath(); g.fillStyle = C.paper; g.fill(); g.stroke();
      g.beginPath(); g.moveTo(lerp(x0, x1, .5), wy - 20); g.lineTo(lerp(x0, x1, .5) - side * 4, wy + wh + 30); g.save(); g.lineWidth = 2.5; g.stroke(); g.restore(); }
    g.beginPath(); g.moveTo(wx - 50, wy - 26); g.lineTo(wx + ww + 50, wy - 26); g.stroke();
    // bed: headboard, mattress with a blanket fold, pillow, legs
    g.lineWidth = 5; rrect(BED.x0, MTOP - 170, 26, 170 + (BED.gy - MTOP), 6); g.fillStyle = C.paper; g.fill(); g.stroke();
    rrect(BED.x0 + 20, MTOP, BED.x1 - BED.x0 - 20, 52, 14); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(BED.x0 + 220, MTOP + 2); g.quadraticCurveTo(BED.x0 + 250, MTOP + 30, BED.x0 + 236, MTOP + 52); g.save(); g.lineWidth = 3; g.stroke(); g.restore();
    rrect(BED.x0 + 42, MTOP - 42, 130, 46, 20); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(BED.x0 + 50, MTOP + 52); g.lineTo(BED.x0 + 50, BED.gy); g.moveTo(BED.x1 - 26, MTOP + 52); g.lineTo(BED.x1 - 26, BED.gy); g.stroke();
    // nightstand with a drawer
    rrect(NS.x0, NS.top, NS.x1 - NS.x0, BED.gy - NS.top, 6); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(NS.x0, NS.top + 50); g.lineTo(NS.x1, NS.top + 50); g.moveTo((NS.x0 + NS.x1) / 2 - 16, NS.top + 28); g.lineTo((NS.x0 + NS.x1) / 2 + 16, NS.top + 28); g.stroke();
    g.restore();
    ground(110, 990, BED.gy + 2, a);
    icon('lamp', LAMP[0], LAMP[1], 124, { a, lw: 5 });
    if (n > 0) { g.save(); g.globalAlpha = a * n; g.fillStyle = 'rgba(255,236,190,.9)'; g.beginPath(); g.moveTo(LAMP[0] - 30, LAMP[1] - 8); g.lineTo(LAMP[0] + 30, LAMP[1] - 8); g.lineTo(LAMP[0] + 24, LAMP[1] - 40); g.lineTo(LAMP[0] - 24, LAMP[1] - 40); g.fill(); g.restore(); }
    icon('cup', CUP[0], CUP[1], 62, { a, lw: 4, mode: n < .5 ? 'hot' : '', rot: t });
    icon('clock2', CLOCK[0], CLOCK[1], 110, { a, lw: 5, rot: clockRot });
  }
  // seated pose: f = how bowed (1 = head down over the phone, 0 = upright)
  function seatedPose(t, f) {
    const p = seat(idle(3, t));
    p.lean = lerp(.02, .12, f); p.head = lerp(-.04, .34, f);
    p.la = .55; p.lb = lerp(.9, 1.0, f); p.ra = .7; p.rb = lerp(.85, .95, f);
    return p;
  }
  const handsOf = J => [(J.aL[1][0] + J.aR[1][0]) / 2, (J.aL[1][1] + J.aR[1][1]) / 2];

  // ---------- 0–7.9: 2 AM. On the bed edge, phone in the lap; an empty wallet on the blanket, a bill on the floor;
  // rent, bills, the job pop up and pull on red threads ----------
  const WORRY = [['house', 700, 880, 3.8], ['bills', 880, 930, 4.12], ['briefcase', 960, 1050, 5.4]];
  function sNight(t, ft) {
    const cam = camAt(t, [[3.7, 540, 960, 1], [5.1, 850, 1040, 1.3], [6.3, 850, 1040, 1.3], [7.9, 540, 960, 1]]);
    const p = seatedPose(t, 1), J = jointsAt(SEAT, p), h = handsOf(J), ph = [h[0] + 6, h[1] - 18];
    shot(cam, () => {
      bedroom(t, t * 4.2, 1);
      icon('wallet', 395, MTOP - 30, 110, { lw: 5, mode: 'empty', rot0: -.08 });
      icon('bill', 440, BED.gy - 12, 64, { lw: 4, mode: 'due', rot0: 1.45 });
      // the phone lights the face a little (light: a gradient)
      const pg = g.createRadialGradient(ph[0], ph[1] - 30, 0, ph[0], ph[1] - 30, 150);
      pg.addColorStop(0, 'rgba(225,235,255,.22)'); pg.addColorStop(1, 'rgba(225,235,255,0)'); g.fillStyle = pg; g.fillRect(ph[0] - 150, ph[1] - 180, 300, 300);
      drawFig(SEAT, p);
      icon('phone', ph[0], ph[1], 64, { lw: 4.5, rot0: -.5 });
      WORRY.forEach(([n, x, y, at]) => {
        thread(x - 10, y + 40, ph[0] + 10, ph[1], fade(t, at + .25, at + .5), ease(seg(t, at + .5, at + 1.4)));
        const k = pop(t, at), jit = n === 'briefcase' ? tremble(t, 2.5) : 0;
        if (n === 'bills') { icon('bill', x - 26, y + 8, 84, { k, lw: 5, mode: 'due', rot0: -.18 }); icon('bill', x + 22, y, 84, { k, lw: 5, mode: 'due', rot0: .14 }); }
        else icon(n, x + jit, y, 90, { k, lw: 5 });
        if (n === 'house') icon('bill', x + 44, y + 22, 46, { k: pop(t, at + .2), lw: 3.5, mode: 'due', rot0: .2 });
      });
    });
  }

  // ---------- the way out: an arch of light that opens where there was no door (65:2 "makhraj"), from above ----------
  function wayOut(t, x, yb, w, h, t0, a = 1) {
    const k = ease(seg(t, t0, t0 + 1.4)); if (a <= 0 || k <= 0) return;
    const r = w / 2, P = () => { g.beginPath(); g.moveTo(x - r, yb); g.lineTo(x - r, yb - h + r); g.arc(x, yb - h + r, r, Math.PI, 0); g.lineTo(x + r, yb); };
    g.save(); g.globalAlpha = a * k;
    const gr = g.createLinearGradient(0, yb - h, 0, yb);
    gr.addColorStop(0, `rgba(${C.light0},.95)`); gr.addColorStop(1, `rgba(${C.light1},.55)`);
    g.shadowColor = `rgba(${C.glow},.45)`; g.shadowBlur = 60 + 14 * Math.sin((t - t0) * 2.2);
    P(); g.closePath(); g.fillStyle = gr; g.fill(); g.restore();
    g.save(); g.globalAlpha = a; g.strokeStyle = accent; g.lineWidth = 5; g.lineCap = 'round';
    g.setLineDash([2 * h + Math.PI * r, 1e4]); g.lineDashOffset = (2 * h + Math.PI * r) * (1 - k); P(); g.stroke(); g.restore();
    for (let i = 0; i < 6; i++) { const q = (t - t0) * 1.3 + i * 1.05; sparkle(x + Math.cos(q) * (r + 34), yb - h * .55 + Math.sin(q * 1.3) * h * .45, 9 + 4 * Math.sin(q * 2), a * k * .8); }
  }

  // ---------- 7.9–33.1: standing, holding the empty wallet; every way the money could come ends at a door, and every door locks.
  // "Not limited to the doors you can see": the wallet slips, the doors fade, an arch of light opens above; du'a; the verse ----------
  const DOORS = [['briefcase', 185, 790, 8.6], ['laptop', 895, 790, 8.85], ['people', 185, 1120, 9.1], ['coins', 895, 1120, 9.35]];
  const LOCKS = [10.75, 11.0, 11.25, 11.5];
  const FE = { x: 540, gy: 1330, S: 400 };
  function door(x, y, s, col, a, k) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.translate(x, y); g.scale(k, k);
    rrect(-.36 * s, -.58 * s, .72 * s, 1.1 * s, 5); g.fillStyle = C.paper; g.fill(); g.stroke();   // frame
    g.beginPath(); g.moveTo(-.46 * s, .52 * s); g.lineTo(.46 * s, .52 * s); g.stroke();                // step
    g.restore();
    icon('door', x, y, s, { a, k, lw: 5, col });
  }
  function sDoors(t) {
    const cam = camAt(t, [[14.6, 540, 960, 1], [17.4, 540, 823, .75]]);
    const gone = fadeOut(t, 15.6, 16.9), cy = chestY(FE.gy, FE.S);
    const p = dua(idle(3, t), ease(seg(t, 17.3, 18.1)));
    const hold = ease(seg(t, 8.0, 8.5)) * (1 - ease(seg(t, 15.2, 15.6)));
    p.ra = lerp(p.ra, .9, hold); p.rb = lerp(p.rb, -.9, hold);                     // right hand holds the empty wallet up, then lowers
    p.head += .18 * Math.sin((t - 8.6) * 1.6) * fade(t, 8.4, 8.9) * fadeOut(t, 12.2, 13.2) - .26 * fade(t, 13.9, 14.8) * fadeOut(t, 17.3, 18.0);
    const J = jointsAt(FE, p), hn = J.aR[1], hs = handsOf(J);
    // the wallet: in the hand, slips at 15.4 and lands on the floor beside the feet; it stays there (things stay, they just stop ruling)
    const d = t - 15.4, fall = clamp(d / .5), wx = d < 0 ? hn[0] + 30 : lerp(hn[0] + 30, 720, fall), wy = d < 0 ? hn[1] + 10 : lerp(hn[1] + 10, FE.gy - 22, fall * fall);
    const suff = ease(seg(t, 30.0, 31.2));
    shot(cam, () => {
      wayOut(t, 540, 760, 230, 360, 15.8, 1);
      lightFall(t, FE.x, 760, FE.gy, FE.S * (1 + .35 * suff), 18.0, 1, hs[1]);
      DOORS.forEach(([n, x, y, at], i) => {
        const shut = ease(seg(t, LOCKS[i] + .2, LOCKS[i] + .8)), ex = x < 540 ? x + 70 : x - 70;
        const k = ease(seg(t, at, at + .55));
        g.save(); g.globalAlpha = gone * fade(t, at - .1, at + .1); g.strokeStyle = mix(C.ink, C.tint, .25 + .6 * shut); g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash([2, 14]);
        g.beginPath(); g.moveTo(FE.x, cy); g.lineTo(lerp(FE.x, ex, k), lerp(cy, y + 20, k)); g.stroke(); g.restore();
        const col = mix(C.ink, C.mute, shut);
        door(x, y, 170, col, gone, pop(t, at - .45));
        icon(n, x, y - 140, 62, { a: gone * fade(t, at, at + .3), k: pop(t, at), lw: 4.5, col });
        icon('lock', x, y + 22, 74, { a: gone, k: pop(t, LOCKS[i]), lw: 5, col: C.ink });
        // a chain across the door
        if (shut > 0) { g.save(); g.globalAlpha = gone * shut; g.strokeStyle = C.ink; g.lineWidth = 3.5;
          for (let c = -3; c <= 3; c++) { if (c === 0) continue; g.beginPath(); g.ellipse(x + c * 17, y + 22 - Math.abs(c) * 2, 9, 6, 0, 0, TAU); g.stroke(); } g.restore(); }
      });
      ground(300, 780, FE.gy + 2);
      drawFig(FE, p);
      icon('wallet', wx, wy, 88, { lw: 4.5, mode: 'empty', rot0: d < 0 ? -.3 : lerp(-.3, .05, fall), col: d > .6 ? mix(C.ink, C.mute, clamp((d - .6) / .6)) : C.ink });
      // "He is sufficient": a burst of motes into the open hands
      for (let i = 0; i < 10; i++) { const q = i / 10 * TAU, u = seg(t, 30.0 + i * .03, 31.0 + i * .03);
        sparkle(hs[0] + Math.cos(q) * 90 * (1 - u), hs[1] - 30 + Math.sin(q) * 70 * (1 - u), 9 * (1 - u * .5), Math.sin(Math.PI * u)); }
    });
    ayahCard(t, 18.6, fadeOut(t, 32.65, 33.1));
  }

  // ---------- 33.1–37.6: do your part: work (laptop on the table), plan (notebook), ask (du'a); then the outcome is let go into the light ----------
  const TABLE = { x0: 200, x1: 420, top: 1150 };
  function sPart(t) {
    const a = fade(t, 32.8, 33.1);
    const cam = camAt(t, [[32.8, 540, 960, 1], [33.9, 500, 1060, 1.3], [35.0, 500, 1060, 1.3], [36.8, 540, 960, 1]]);
    const work = ease(seg(t, 33.3, 33.7)) * (1 - ease(seg(t, 33.85, 34.2))), plan = ease(seg(t, 33.85, 34.2)), pray = ease(seg(t, 34.35, 35.0));
    const p = idle(3, t);
    p.la = lerp(p.la, -1.15, work); p.lb = lerp(p.lb, -.35, work); p.lean = lerp(p.lean, -.05, work);    // reaching to the laptop
    p.ra = lerp(p.ra, .7, plan * (1 - pray)); p.rb = lerp(p.rb, -.6, plan * (1 - pray));                 // the notebook held up
    dua(p, pray);
    const J = jointsAt(FE, p), hands = handsOf(J), hr = J.aR[1];
    const nbd = t - 34.35, nf = clamp(nbd / .55);
    const nb = nbd < 0 ? [hr[0] + 26, hr[1] - 6] : [lerp(hr[0] + 26, 372, nf), lerp(hr[1] - 6, TABLE.top - 18, nf * nf)];
    const g0 = [FE.x + 175, chestY(FE.gy, FE.S) - 40];
    const gift = (() => { const u = ease(seg(t, 35.9, 37.5)); return [lerp(g0[0], FE.x, u), lerp(g0[1], 760, u), 1 - ease(seg(t, 36.7, 37.5))]; })();
    shot(cam, () => {
      lightFall(t, FE.x, 470, FE.gy, FE.S, 34.6, a, hands[1]);
      g.save(); g.globalAlpha = a; g.strokeStyle = C.ink; g.lineWidth = 5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(TABLE.x0, TABLE.top); g.lineTo(TABLE.x1, TABLE.top); g.moveTo(TABLE.x0 + 20, TABLE.top); g.lineTo(TABLE.x0 + 20, FE.gy); g.moveTo(TABLE.x1 - 20, TABLE.top); g.lineTo(TABLE.x1 - 20, FE.gy); g.stroke(); g.restore();
      ground(150, 860, FE.gy + 2, a);
      icon('laptop', 280, TABLE.top - 22, 120, { a, k: pop(t, 33.3), lw: 5 });
      icon('cup', 395, TABLE.top - 16, 44, { a, lw: 3.5, mode: 'hot', rot: t });
      icon('wallet', 720, FE.gy - 22, 88, { a, lw: 4.5, mode: 'empty', rot0: .05, col: C.mute });
      drawFig(FE, p, a);
      icon('notebook', nb[0], nb[1], 70, { a, k: pop(t, 33.85), lw: 4.5, rot0: nbd < 0 ? .1 : lerp(.1, 1.57, nf) });
      const r = ease(seg(t, 35.9, 36.25));
      thread(gift[0] - 10, gift[1] + 30, lerp(hands[0], gift[0] - 10, r * .5), lerp(hands[1], gift[1] + 120, r * .5), a * fade(t, 34.55, 34.85) * (1 - r), 0);
      icon('gift', gift[0], gift[1], 70, { a: a * gift[2], k: pop(t, 34.5), lw: 5 });
    });
  }

  // ---------- 37.6–60: the same room at dawn: curtains open, sun at the window, lamp off, fresh tea steaming, bills stacked
  // under the notebook (the part done), the clock slow; du'a under the light; verdict; care note ----------
  function sCalm(t) {
    const a = fade(t, 37.6, 37.95), pray = ease(seg(t, 42.3, 43.1));
    const p = duaSide(seatedPose(t, 0), pray), J = jointsAt(SEAT, p), h = handsOf(J);
    const rot = 2.2 + (t - 37.6) * .22;
    bedroom(t, rot, 0, a);
    lightFall(t, 585, 700, SEAT.gy, SEAT.S, 37.9, a, h[1]);
    icon('phone', 470, MTOP - 10, 56, { a, lw: 4.5, rot0: Math.PI / 2, col: C.mute });
    icon('bill', 330, MTOP - 14, 58, { a, lw: 4, rot0: 1.5 }); icon('bill', 336, MTOP - 22, 58, { a, lw: 4, rot0: 1.62 });
    icon('notebook', 334, MTOP - 32, 54, { a, lw: 4, rot0: 1.57 });
    drawFig(SEAT, p, a);
    icon('talk', M + 38, 440, 76, { a: fade(t, 48.3, 48.7), k: pop(t, 48.3), lw: 4.5 });
    hLines(['If money stress keeps you awake,', 'talk to someone you trust.', 'Asking is taking means too.'],
      M + 100, 432, 46, { size: 34, w: 500, col: C.ink }, fade(t, 48.4, 49.0));
    hText('SOURCE · QUR’AN 65:2–3 · SAHIH INTERNATIONAL', M + 4, 630, { size: 22, w: 500, col: C.mute, track: 3 }, fade(t, 54.6, 55.1));
  }

  // ---------- thumbnail (?scene=thumb): own hook line; the empty wallet held out, bills on the floor, locked doors; night ----------
  const THUMB_LINES = ['Can’t sleep', 'over money?'];
  const THUMB_KICKER = 'WHEN EVERY DOOR IS LOCKED';
  function thumbnail() {
    Object.assign(C, MOOD.night); paper();
    const e = { x: 540, gy: 1640, S: 640 };
    const hg = g.createRadialGradient(e.x, 1260, 0, e.x, 1260, 360);
    hg.addColorStop(0, 'rgba(237,233,226,.14)'); hg.addColorStop(1, 'rgba(237,233,226,0)');
    g.fillStyle = hg; g.fillRect(0, 900, W, 720);
    [[160, 1000], [920, 1000], [160, 1340], [920, 1340]].forEach(([x, y]) => {
      door(x, y, 200, C.mute, 1, 1); icon('lock', x, y + 26, 88, { lw: 6 });
    });
    const p = rest(); p.head = .24; p.lean = -.02; p.la = -.55; p.lb = -.95; p.ra = .55; p.rb = .95;   // both hands hold the wallet out
    const J = joints(e, p), h = handsOf(J);
    figure({ ...e, col: C.ink, fill: C.paper }, p);
    icon('wallet', h[0], h[1] + 8, 150, { lw: 6.5, mode: 'empty' });
    icon('bill', 330, 1610, 100, { lw: 5.5, mode: 'due', rot0: 1.35 }); icon('bill', 760, 1600, 100, { lw: 5.5, mode: 'due', rot0: -1.25 });
    THUMB_LINES.forEach((l, i) => text(l, M, 520 + i * 128, { size: 124, w: 600, col: C.ink, track: -3 }));
    text(THUMB_KICKER, M + 4, 520 + THUMB_LINES.length * 128 - 40, { size: 30, w: 500, col: C.mute, track: 3 });
    watermark(1);
  }


  // ---------- living titles (film time): key words top left, each written on the word the voice says,
  // then struck (ink), underlined (ink; green only for what comes from Allah) or answered by a new line ----------
  // line: { y, size?, w: [[word, t], ...], strike?: t, under?: [t, col] }
  const TITLES = [
    { out: 4.4, L: [{ y: 440, w: [['2 AM.', .55]] }, { y: 548, w: [['Still', 1.8], ['counting.', 2.0]], under: [2.9] }] },
    { out: 8.7, L: [{ y: 440, w: [['Rent.', 4.8]] }, { y: 548, w: [['Bills.', 5.05]] }, { y: 656, w: [['The', 6.3], ['job?', 6.44]], under: [7.2] }] },
    { out: 14.9, L: [{ y: 440, w: [['Every', 9.42], ['way', 9.84], ['in…', 10.3]], strike: 12.5 }, { y: 548, w: [['Locked.', 12.75]] }] },
    { out: 19.4, L: [{ y: 440, w: [['Not', 15.78], ['limited', 16.08]], under: [17.2, 'sig'] }, { y: 548, w: [['to', 16.6], ['the', 16.88], ['doors.', 16.98]] }] },
    { out: 39.0, L: [{ y: 440, w: [['Do', 34.1], ['your', 34.2], ['part.', 34.3]] }, { y: 530, size: 64, w: [['Work ·', 34.94], ['Plan ·', 35.2], ['Ask', 35.72]] },
                     { y: 640, w: [['Let', 36.5], ['go.', 36.68]], under: [37.6] }] },
    { out: 43.6, L: [{ y: 440, w: [['Written', 39.98]], under: [42.0, 'sig'] }, { y: 538, size: 80, w: [['before', 40.8], ['the', 41.28], ['worry.', 41.44]] }] },
    { out: 49.4, L: [{ y: 440, w: [['You', 43.7], ['are', 43.9]] }, { y: 548, w: [['the', 44.2], ['provider.', 44.34]], strike: 44.95 },
                     { y: 656, w: [['provided', 45.52], ['for.', 45.82]], under: [46.4, 'sig'] }] }
  ];
  // a hand-drawn line from (x0, y) to (x1, y), drawn left to right as k goes 0 → 1, with a slight wobble and rise
  function handLine(x0, x1, y, k, col, lw, a, rise = 0) {
    if (k <= 0 || a <= 0) return;
    g.save(); g.globalAlpha = clamp(a); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
    const n = 28, m = Math.max(1, Math.round(n * k));
    for (let i = 0; i <= m; i++) { const u = i / n, x = lerp(x0, x1, u), yy = y - rise * u + 2.6 * Math.sin(u * 9 + x0 * .01) * Math.sin(Math.PI * u);
      i ? g.lineTo(x, yy) : g.moveTo(x, yy); }
    g.stroke(); g.restore();
  }
  function living(t) {
    const T = TITLES.find((b, i) => t < b.out && t >= b.L[0].w[0][1] - .1 && (i === 0 || t >= TITLES[i - 1].out)); if (!T) return;
    const out = fadeOut(t, T.out - .4, T.out);
    for (const l of T.L) {
      const size = l.size || 96; let x = M;
      g.save(); g.font = `600 ${size}px Jost`; g.letterSpacing = '-2px'; const sp = g.measureText(' ').width;
      const X = l.w.map(([w]) => { const x0 = x, ww = g.measureText(w).width; x += ww + sp; return [x0, ww]; }); g.restore();
      const struck = l.strike != null ? ease(seg(t, l.strike, l.strike + .45)) : 0;
      const col = mix(C.ink, C.mute, struck);
      l.w.forEach(([w, at], i) => hText(w, X[i][0], l.y, { size, w: 600, col, track: -2 }, fade(t, at, at + .3) * out));
      const xe = X[X.length - 1][0] + X[X.length - 1][1];
      if (struck > 0) handLine(M - 8, xe + 10, l.y - size * .3, struck, C.ink, Math.max(5, size * .07), out, size * .06);
      if (l.under) { const [u0, c] = l.under, k = ease(seg(t, u0, u0 + .5));
        handLine(M - 4, xe + 6, l.y + size * .2, k, c === 'sig' ? accent : C.ink, Math.max(5, size * .075), out); }
    }
  }

  function render(t) {
    const u = t - SH, night = mood(u);
    paper();
    if (u < 7.9) sNight(u, t);
    else if (u < 33.1) sDoors(u);
    else if (u - SH2 < 37.6) sPart(u - SH2);
    else sCalm(u - SH2);
    living(t);
    subtitle(t);
    watermark(night);
  }
  window.render = SCENE === 'thumb' ? thumbnail : render;
  if (SCENE === 'thumb') window.DUR = 1;
  window.EV = [
    ...window.VO.map(v => ({ t: v.t, type: 'vo', id: v.id, d: v.d })),
    ...SUBS.map(c => ({ t: c.t0, type: 'sub', t1: c.t1, text: c.text })),
    { t: 0, type: 'tick', d: 7.9 + SH, every: .16, v: .05 },
    ...[
    ...WORRY.map(([, x, , at]) => ({ t: at, type: 'ipop', pan: (x - 540) / 540 })),
    ...WORRY.map(([, x, , at]) => ({ t: at + .5, type: 'clasp', pan: (x - 540) / 540 })),
    { t: 3.7, type: 'whoosh' },
    ...DOORS.map(([, x, , at]) => ({ t: at - .45, type: 'door', pan: (x - 540) / 600 })),
    ...LOCKS.map((t, i) => ({ t, type: 'lock', pan: (DOORS[i][1] - 540) / 600 })),
    { t: 15.6, type: 'fade' }, { t: 15.85, type: 'drop', pan: .3 }, { t: 15.8, type: 'light', d: 1.6 },
    { t: 17.35, type: 'raise' }, { t: 18.0, type: 'light', d: 2.6 }, { t: 18.6, type: 'card' }, { t: 19.6, type: 'shine' },
    ...AYAH.map(([, , at], i) => ({ t: at, type: 'clause', k: i })), { t: AYAH[2][2] + 2.4, type: 'shine' },
    { t: 30.0, type: 'fill' },
    { t: 33.6, type: 'tap', pan: -.3 }, { t: 33.9, type: 'tap', pan: .3 }, { t: 34.4, type: 'raise' }, { t: 34.85, type: 'thump', pan: -.3 }, { t: 34.85, type: 'thump', pan: .3 },
    { t: 34.6, type: 'light', d: 2 }, { t: 34.5, type: 'tap', pan: .2 }, { t: 35.9, type: 'release' }, { t: 36.0, type: 'light', d: 1.6 },
    { t: 37.9, type: 'light', d: 2 }, { t: 37.6, type: 'tick', d: 10, every: 1.0, v: .03 }, { t: 38.7, type: 'tap', pan: -.4 },
    { t: 42.3, type: 'raise' }, { t: 42.4, type: 'verdict' }, { t: 48.3, type: 'ipop', pan: -.7 }
    ].map(e => ({ ...e, t: e.t + SH + (e.t >= 32.2 ? SH2 : 0) }))
  ];
  window.EV.push(...TITLES.flatMap(b => b.L.flatMap(l => [l.strike, l.under && l.under[0]].filter(x => x != null).map(t => ({ t, type: 'pen' })))));
  Promise.all([...['600 40px Jost', '500 40px Jost', '58px AmiriQuran'].map(f => document.fonts.load(f, f.includes('Amiri') ? AYAH.map(x => x[0]).join(' ') : 'A')),
    WM.decode().catch(() => 0), WMC.decode().catch(() => 0)])
    .then(() => { render(0); window.READY = true; });
})();
