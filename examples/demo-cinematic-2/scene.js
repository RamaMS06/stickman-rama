// Cinematic test 2 (STYLE.md §6b): Pharaoh alone between the walls of the sea (26:63–66, 10:90–92). ~12.8 s.
// S1 low angle, crowned, proud → S2 pull back + rise: tiny, walking on between the walls → S3 near-silence, walls tremble, curl, close
// → S4 under the water: sinking, the crown slips away, "I believe" rises as bubbles → S5 the ayah card 10:91 "Now?".
// Never drawn: Musa, the Children of Israel, angels. The force is the sea; green only on what comes from Allah (card, caption key).
(function () {
  Object.assign(C, MOOD.heavy);
  const FZ0 = 8, FIG = 1.3, SEA = '#1F3350', FOAM = '#EDF2F7', CREAM = '#EDE9E2';
  const T_SHAKE = VT[2] + .2, T_CURL = WT(2, 2) - .1, T_HIT = VT[2] + 1.6, T_UNDER = T_HIT + .32;
  const DUR_ALL = +(VEND(4) + 1.6).toFixed(2);
  const figZ = t => FZ0 + 3.2 * ease(seg(t, VT[1] - .1, T_HIT));                 // he keeps walking from line 2 on
  // ---- camera: low angle close → pull back and rise (wide, high) → small push while the sea closes
  function camera(t) {
    const u = ease(seg(t, VT[1] - .2, VT[1] + 3.0)), v = ease(seg(t, T_SHAKE, T_HIT));
    const z = lerp(FZ0 - 3.0, FZ0 - 7.5, u) + 1.4 * v, ey = lerp(.72, -1.3, u) + .3 * v, VY = lerp(1130, 820, u);
    return cam3(z, { ey, VY });
  }
  // ---- poses
  function pose(t) {
    const p = rest(), ph = 1.1, walk = t >= VT[1] - .1 ? 1 : 0, w = t * 6.2;
    p.hx = .004 * Math.sin(t * 1.15 + ph); p.hy = .004 * (.5 + .5 * Math.sin(t * 2.1 + ph));
    const proud = 1 - ease(seg(t, VT[1] - .3, VT[1] + .2));                      // hands on hips, chest out
    p.la = lerp(p.la, -1.15, proud); p.lb = lerp(p.lb, 2.15, proud); p.ra = lerp(p.ra, 1.15, proud); p.rb = lerp(p.rb, -2.15, proud);
    if (walk) { p.lfy = .045 * Math.max(0, Math.sin(w)); p.rfy = .045 * Math.max(0, -Math.sin(w)); p.hy += .012 * Math.abs(Math.cos(w));
      p.la -= .14 * Math.sin(w); p.ra -= .14 * Math.sin(w); }
    const look = ease(seg(t, T_SHAKE, T_SHAKE + .5));                           // stops, looks up at the walls
    p.head = lerp(p.head, -.08 * Math.sin(t * 2.4), look);
    const brace = ease(seg(t, T_CURL + .3, T_HIT - .1)); p.la = lerp(p.la, -2.5, brace); p.lb = lerp(p.lb, 1.4, brace); p.ra = lerp(p.ra, 2.5, brace); p.rb = lerp(p.rb, -1.4, brace); p.hy += .06 * brace;
    return p;
  }
  // ---- the seabed path between the walls: wet sand, stones, ripples
  const STONES = (() => { const r = mulberry(31), o = []; for (let i = 0; i < 70; i++) o.push([(r() - .5) * 2.8, 1 + r() * 45, .03 + r() * .09, r()]); return o; })();
  function seabed(c) {
    const hz = proj(c, 0, 1, c.z + 400)[1];
    g.save(); const sg = g.createLinearGradient(0, hz, 0, H); sg.addColorStop(0, mix(C.paper, '#C8B68E', .3)); sg.addColorStop(1, mix(C.paper, '#B49F74', .6)); g.fillStyle = sg; g.fillRect(0, hz, W, H - hz); g.restore();
    hall(c, { a: .55 });
    g.save(); g.strokeStyle = C.ink; g.fillStyle = mix(C.paper, C.ink, .55); g.lineWidth = 1.5;
    for (const [X, Z, s, k] of STONES) { const P = proj(c, X, 1, Z); if (!P || Z < c.z + .3) continue; const r = s * P[2];
      if (r < .8) continue; g.globalAlpha = clamp(1.2 - (Z - c.z) / 40); g.beginPath(); g.ellipse(P[0], P[1] - r * .3, r, r * .45, 0, 0, TAU); k > .5 ? g.fill() : g.stroke(); }
    g.restore();
  }
  function crownOn(J, S, a, grey = 0) { crown(J.Hd[0], J.Hd[1] - GEO.headR * S * .78, GEO.headR * S * 1.5, 0, a, grey); }
  // ---- the world (S1–S3)
  const SPRAY = makeShards({ n: 60, at: [0, -.7, FZ0 + 3.2], spread: [.4, .5, .5], speed: 3.2, up: 1.4, size: [.03, .1], seed: 41 });
  function world(t) {
    const tt = hitStop(t, T_HIT, .08), c = camera(tt), shake = t > T_SHAKE ? .25 * ease(seg(t, T_SHAKE, T_CURL)) : 0, lean = Math.pow(ease(seg(tt, T_CURL, T_HIT)), 1.6);
    const [sx, sy] = t < T_HIT ? [tremble(t, 4 * shake), tremble(t + 3, 3 * shake)] : shakeAt(t, T_HIT, 34);
    g.save(); g.translate(sx, sy);
    seabed(c);
    const P = proj(c, 0, 1, figZ(tt)), S = FIG * P[2], f = { x: P[0], gy: P[1], S, col: C.ink, fill: C.paper }, p = pose(tt);
    figure(f, p); crownOn(joints(f, p), S, 1);
    for (const s of [-1, 1]) waterWall(c, s, tt, { x: 1.5, lean, wob: shake * 4, top: -5 });
    if (t >= T_HIT) { const u = t - T_HIT; SPRAY.forEach(sh => drawShard(c, sh, u, 1, FOAM, SEA)); }
    g.restore();
    if (t >= T_HIT) { const I = proj(c, 0, -.5, figZ(tt)); burst(t, T_HIT, I[0], I[1], 1, FOAM);
      g.save(); g.globalAlpha = ease(seg(t, T_HIT + .05, T_UNDER)); g.fillStyle = SEA; g.fillRect(0, 0, W, H); g.restore(); }
  }
  // ---- under the water (S4–S5): screen space, cream ink
  const BUB = (() => { const r = mulberry(51), o = []; for (let i = 0; i < 40; i++) o.push([r() * W, r() * 6, 4 + r() * 12, r()]); return o; })();
  function bubble(x, y, r, a) { g.save(); g.globalAlpha = a; g.strokeStyle = CREAM; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .25, Math.PI, Math.PI * 1.5); g.stroke(); g.restore(); }
  function under(t) {
    const u = t - T_UNDER, gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#34537A'); gr.addColorStop(.5, SEA); gr.addColorStop(1, '#0E1726');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); for (let i = 0; i < 6; i++) { const x = 140 + i * 170 + 60 * Math.sin(t * .6 + i * 1.7), w = 40 + 30 * Math.sin(t * .9 + i);   // light from the surface, far away
      const lg = g.createLinearGradient(0, 0, 0, 1100); lg.addColorStop(0, 'rgba(237,233,226,.10)'); lg.addColorStop(1, 'rgba(237,233,226,0)'); g.fillStyle = lg;
      g.beginPath(); g.moveTo(x - w * .3, 0); g.lineTo(x + w * .3, 0); g.lineTo(x + w * 1.6 - 120, 1100); g.lineTo(x - w * 1.6 - 120, 1100); g.closePath(); g.fill(); } g.restore();
    for (const [x, ph, r, k] of BUB) { const y = H + 40 - ((u * (90 + 120 * k) + ph * 400) % (H + 80)); bubble(x + 14 * Math.sin(u * 2 + ph * 5), y, r, .25 + .25 * k); }
    // the person sinks, reaching up
    const S = 430, gy = lerp(1180, 1330, ease(seg(t, T_UNDER, DUR_ALL))), x = 520 + 16 * Math.sin(t * .8);
    const p = rest(); p.la = -2.65 + .25 * Math.sin(t * 2.6); p.lb = -.35; p.ra = 2.65 - .25 * Math.sin(t * 2.6 + 1); p.rb = .35;
    p.lfx = -.02 + .03 * Math.sin(t * 2); p.rfx = .03 - .03 * Math.sin(t * 2 + 1); p.head = .12 * Math.sin(t * .9);
    const tilt = .12 * Math.sin(t * .7) - .1 * ease(seg(t, T_UNDER, T_UNDER + 2));
    g.save(); g.translate(x, gy - S * .5); g.rotate(tilt); g.translate(-x, -(gy - S * .5));
    const f = { x, gy, S, col: CREAM, fill: SEA }, J = figure(f, p);
    g.restore();
    // the crown slips off and sinks away, losing its colour (what he held can't hold him)
    const k = ease(seg(t, T_UNDER + .4, DUR_ALL)), hx = J.Hd[0], hy = J.Hd[1] - GEO.headR * S * .78;
    crown(lerp(hx, 820, k), lerp(hy, 1380, k), GEO.headR * S * 1.5 * (1 - .35 * k), 2.4 * k, 1 - ease(seg(t, DUR_ALL - 1.4, DUR_ALL - .3)), .7 * ease(seg(t, T_UNDER + .6, VT[4])));
    // "I believe": a burst of bubbles from his mouth, rising and gone
    const tb = WT(3, 4); for (let i = 0; i < 9; i++) { const v = t - tb - i * .06; if (v < 0 || v > 2.2) continue;
      bubble(J.Hd[0] + 26 * Math.sin(i * 2.3 + v * 3), J.Hd[1] - 40 - v * (260 + 40 * (i % 3)), 6 + (i % 4) * 4, .8 * (1 - v / 2.2)); }
    // S5: the verse answers
    ayahCard(t, VT[4] + .05, 1, { cite: 'YUNUS · 10:91', y: 380, rows: [{ ar: ['ءَآلْـَٰٔنَ وَقَدْ عَصَيْتَ قَبْلُ وَكُنتَ مِنَ ٱلْمُفْسِدِينَ'],
      en: ['“Now? And you had disobeyed before', 'and were of the corrupters?”'], at: VT[4] + .3 }] });
  }
  // ---- title (one reading point beside the caption): "Called himself / god." → god. struck as the sea closes
  function title(t) {
    if (t > T_HIT) return; const o = 1 - ease(seg(t, T_HIT - .35, T_HIT)), st = ease(seg(t, WT(2, 2), WT(2, 2) + .45));
    g.save(); g.globalAlpha = o;
    const L = (s, y, t0, col = C.ink) => cineText(s, 80, y + 16 * (1 - fade(t, t0, t0 + .4)), 96, fade(t, t0, t0 + .4), col);
    L('Called himself', 440, WT(0, 1)); const w = L('god.', 548, WT(0, 3), mix(C.ink, C.mute, st)) || 0;
    if (st > 0) handLine(72, 92 + w, 520, st, C.ink, 7, 1, 6);
    g.restore();
  }
  const CAPS = makeCaptions(IDS.map((id, i) => ({ t: VT[i], text: VOICE.text[id], words: VOICE.words[id],
    key: [{ god: 'amber' }, { walking: 'amber' }, { allah: 'sig' }, { believe: 'amber' }, { now: 'red' }][i] })));
  function render(t) {
    paper();
    if (t < T_UNDER) world(t); else under(t);
    title(t); caption(t, CAPS); watermark(t >= T_UNDER ? 1 : 0);
  }
  window.DUR = DUR_ALL; window.render = render;
  window.VO = IDS.map((id, i) => ({ id, t: VT[i], d: VOICE.dur[id] }));
  window.EV = [...window.VO.map(v => ({ t: v.t, type: 'vo', id: v.id, d: v.d })),
    { t: VT[1] - .2, type: 'whoosh' }, { t: T_SHAKE, type: 'rumble', d: T_HIT - T_SHAKE }, { t: WT(2, 2), type: 'pen' }, { t: T_HIT, type: 'impact' },
    { t: T_UNDER, type: 'under', d: DUR_ALL - T_UNDER }, { t: WT(3, 4), type: 'bubbles' }, { t: VT[4] + .05, type: 'card' }, { t: VT[4] + 1.1, type: 'shine' }].sort((a, b) => a.t - b.t);
  Promise.all(['600 40px Jost', '500 40px Jost', '56px AmiriQuran'].map(f => document.fonts.load(f, f.includes('Amiri') ? 'وَأَمَّا' : 'A')).concat([WMI.decode().catch(() => 0), WMC.decode().catch(() => 0)]))
    .then(() => { render(0); window.READY = true; });
})();
