// Cinematic test scene (STYLE.md §6b): one person vs one force. "The verdict" — 13.5 s, no voice yet.
// S1 framed (medium) → S2 pull back through the hall (alone) → S3 the gavel → impact → S4 aftermath: still standing.
(function () {
  const DUR = 13.5, T_HIT = 7.3;
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); }, fade = (t, a, b) => ease(seg(t, a, b));
  Object.assign(C, MOOD.empty);
  const FZ = 8, FIG_H = 1.3;   // the person stands at Z = 8, inside the frame
  const PILLARS = [];
  for (const z of [8.9, 13, 18]) for (const s of [-1, 1]) PILLARS.push({ X: s * 1.05, Z: z, hw: .14, top: -2.4 });
  for (const z of [-.5, 4, 9.5, 15.5]) for (const s of [-1, 1]) PILLARS.push({ X: s * 2.0, Z: z, hw: .2, top: -3.2 });
  // the two pillars next to the frame break at the impact
  const BREAK = { '-1.05,8.9': { y: -.9, seed: 3 }, '1.05,8.9': { y: -.5, seed: 4 } };
  const SHARDS = makeShards({ n: 45, at: [0, .1, FZ + .1], spread: [.7, .9, .06], speed: 2.4, zk: .15, size: [.03, .1], long: .9, seed: 5 })
    .concat(makeShards({ n: 16, at: [-1.05, -.9, 8.9], spread: [.15, .1, .1], speed: 1.2, up: .5, size: [.05, .14], seed: 6 }))
    .concat(makeShards({ n: 16, at: [1.05, -.5, 8.9], spread: [.15, .1, .1], speed: 1.2, up: .5, size: [.05, .14], seed: 7 }));
  const CRACKS = makeCracks(0, FZ, 9, 9);

  // camera: z dolly + eye line per shot; [t, z, VY]
  function camera(t) {
    if (t < 2.4) return cam3(6.2, { VY: 1000 });                                     // S1 medium, locked
    if (t < 9.2) {                                                                   // S2 pull back (3.4 s) → S3 slow push while the gavel rises
      const z = t < 6 ? lerp(6.2, 0, ease(seg(t, 2.4, 6))) : lerp(0, 2.8, ease(seg(t, 6, T_HIT)));
      return cam3(z, { VY: lerp(1000, 1060, ease(seg(t, 2.4, 6))) });
    }
    return cam3(lerp(5.5, 4.9, ease(seg(t, 10.6, 13.4))), { VY: 900 });            // S4 aftermath, slow pull back
  }
  // the person: idle → braces (crouch, arms over the head) just before the hit → stands up again, slowly
  function pose(t) {
    const p = rest(), ph = 1.3;
    p.hx = .004 * Math.sin(t * 1.15 + ph); p.lean = .012 * Math.sin(t * 1.02 + ph); p.head = .1;   // head a little bowed: framed
    const brace = t < T_HIT ? fade(t, T_HIT - .5, T_HIT - .15) : 1 - fade(t, 9.8, 11.2);
    const lift = fade(t, 11.2, 12.4);                                                // looks up at the end
    p.hy = .1 * brace; p.lean += .06 * brace; p.head = lerp(.1, .28, brace) - .18 * lift;
    p.la = lerp(p.la, -2.55, brace); p.lb = lerp(p.lb, 1.6, brace);
    p.ra = lerp(p.ra, 2.55, brace); p.rb = lerp(p.rb, -1.6, brace);
    p.lfx = -.05 * brace; p.rfx = .05 * brace;
    return p;
  }
  function person(c, t) {
    const P = proj(c, 0, 1, FZ); if (!P) return;
    figure({ x: P[0], gy: P[1], S: FIG_H * P[2], col: C.ink, fill: C.paper }, pose(t));
  }
  // the frame: drops in at .5 s, shatters at the hit
  function frame(c, t) {
    if (t >= T_HIT) return;
    const u = seg(t, .45, .85), drop = u < 1 ? -3.2 * (1 - u * u) : -.06 * Math.exp(-(t - .85) * 7) * Math.abs(Math.sin((t - .85) * 18));
    ornateFrame3(c, 0, FZ, .62, -.78 + drop, 1 + drop, .1, fade(t, .4, .5));
  }
  function world(c, t) {
    const hit = t >= T_HIT, u = t - T_HIT;
    hall(c, { burst: hit ? Math.exp(-u * 4) : 0 });
    const order = PILLARS.map(p => ({ ...p })).sort((a, b) => b.Z - a.Z), back = order.filter(p => p.Z > FZ), front = order.filter(p => p.Z <= FZ);
    const pil = p => { const b = BREAK[p.X + ',' + p.Z]; const k = hit && b ? ease(seg(u, .12, 1.3)) : 0;
      pillar(c, p.X, p.Z, { hw: p.hw, top: p.top, brk: b && hit ? { ...b, ang: .42 * k + .06 * Math.min(1, u * 8), drop: 30 * k * proj(c, 0, 0, p.Z)?.[2] / 100 } : null }); };
    back.forEach(pil);
    drawCracks(c, CRACKS, hit ? ease(seg(u, 0, .3)) : 0);
    if (hit) SHARDS.forEach(s => { if (shardZ(s, u) > FZ) drawShard(c, s, u); });
    frame(c, t);
    person(c, t);
    if (hit) { SHARDS.forEach(s => { if (shardZ(s, u) <= FZ) drawShard(c, s, u); }); dust(c, 0, FZ, u); }
    front.forEach(pil);
  }
  // the gavel: enters raised from the top right, lifts a little more (anticipation), swings down, bounces off and leaves
  function theGavel(c, t) {
    if (t < 5.6 || t > 9.2) return;
    const I = proj(c, 0, -.78, FZ), L = 2.3 * I[2];
    let phi;
    if (t < T_HIT - .22) phi = lerp(1.6, 1.05, ease(seg(t, 5.6, 6.6))) + .25 * ease(seg(t, 6.6, T_HIT - .22));   // in, then wind up
    else if (t < T_HIT) phi = 1.3 * (1 - Math.pow(seg(t, T_HIT - .22, T_HIT), 2));                                  // accelerating swing
    else phi = .55 * Math.sin(Math.PI * clamp((t - T_HIT) / 1.6)) * Math.exp(-(t - T_HIT) * .4) + 1.2 * ease(seg(t, T_HIT + .7, 9.2));
    gavelSwing(I[0], I[1], L, phi, -.45, 1 - fade(t, 8.6, 9.2));
  }
  // ---- screen-space type: one living title + subtitles (voice lines to be recorded) ----
  const SUBS = [[.3, 2.3, "They already framed you."], [2.6, 5.6, "One mistake, and that's who you are now."],
    [5.9, 7.2, "Then comes the verdict."], [9.6, 13.4, "But people's verdict was never the final one."]];
  function sub(t) {
    const s = SUBS.find(x => t >= x[0] && t <= x[1]); if (!s) return;
    const a = Math.min(fade(t, s[0], s[0] + .25), 1 - fade(t, s[1] - .25, s[1]));
    g.save(); g.globalAlpha = a; g.fillStyle = C.sig; g.fillRect(80, 1432, 5, 46); g.restore();
    text(s[2], 104, 1470, { size: 38, w: 500, col: C.ink, a });
  }
  function hand(x0, x1, y, k, lw) {
    if (k <= 0) return; g.save(); g.strokeStyle = C.ink; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
    for (let i = 0; i <= Math.round(28 * k); i++) { const v = i / 28, x = lerp(x0, x1, v), y1 = y - 6 * v + 2.6 * Math.sin(v * 9) * Math.sin(Math.PI * v); i ? g.lineTo(x, y1) : g.moveTo(x, y1); }
    g.stroke(); g.restore();
  }
  function title(t) {
    const L = (s, y, t0, col = C.ink) => cineText(s, 80, y + 16 * (1 - fade(t, t0, t0 + .4)), 96, fade(t, t0, t0 + .4), col);
    if (t > .5 && t < 2.4) { const o = 1 - fade(t, 2.0, 2.4); g.save(); g.globalAlpha = o; L('Framed.', 440, .85); g.restore(); }
    if (t > 9.8) {
      const st = ease(seg(t, 11.0, 11.45)); L('Their verdict.', 440, 9.9, mix(C.ink, C.mute, st));
      g.save(); g.font = '600 96px Jost'; g.letterSpacing = '-2px'; const w1 = g.measureText('Their verdict.').width, w2 = g.measureText('Not the final one.').width; g.restore();
      hand(72, 90 + w1, 412, st, 7);
      if (t > 11.5) { L('Not the final one.', 548, 11.5); hand(76, 86 + w2, 568, ease(seg(t, 12.2, 12.7)), 7); }
    }
  }
  const WM = new Image(); WM.src = 'brand/hi-amar-green.png';
  function render(t) {
    paper();
    const tt = hitStop(t, T_HIT, .08), c = camera(tt), [sx, sy] = shakeAt(t, T_HIT, 30);
    g.save(); g.translate(sx, sy);
    world(c, tt); theGavel(c, tt);
    if (t < 9.2) { const I = proj(c, 0, -.78, FZ); burst(t, T_HIT, I[0], I[1]); }
    g.restore();
    // a breath of near-white on the cut to the aftermath
    if (t >= 9.2 && t < 9.6) { g.save(); g.globalAlpha = .5 * (1 - seg(t, 9.2, 9.6)); g.fillStyle = C.paper; g.fillRect(0, 0, W, H); g.restore(); }
    title(t); sub(t);
    if (WM.complete && WM.naturalWidth) { g.save(); g.globalAlpha = .9; g.drawImage(WM, W - 70 - 150, 250, 150, 150 * WM.naturalHeight / WM.naturalWidth); g.restore(); }
  }
  window.DUR = DUR; window.render = render;
  window.EV = [{ t: .85, type: 'drop' }, { t: 2.4, type: 'whoosh' }, { t: 5.6, type: 'whoosh' }, { t: T_HIT, type: 'impact' }, { t: 9.2, type: 'silence', d: .8 }, { t: 11.0, type: 'pen' }, { t: 12.2, type: 'pen' }];
  Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('500 40px Jost'), WM.decode().catch(() => 0)]).then(() => { render(0); window.READY = true; });
})();
