// Line-art icon set for the Stick-figure Explainer: same ink, round caps and even weight as the figures.
// icon(name, x, y, size, {col, a, fill, accent, k}) draws centred at (x, y); size ≈ box width in px; k = pop scale.
// Copy this file into any later film in this style and add icons as the script needs them.
(function () {
  const TAU = Math.PI * 2;
  const rr = (x, y, w, h, r) => { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const P = {};
  // heart: o.mode = 'hollow' (dashed, paper inside) | 'fill' (accent) | 'line'
  function heartPath(s) {
    g.moveTo(0, .38 * s);
    g.bezierCurveTo(-.55 * s, 0, -.5 * s, -.42 * s, -.24 * s, -.42 * s);
    g.bezierCurveTo(-.08 * s, -.42 * s, 0, -.3 * s, 0, -.22 * s);
    g.bezierCurveTo(0, -.3 * s, .08 * s, -.42 * s, .24 * s, -.42 * s);
    g.bezierCurveTo(.5 * s, -.42 * s, .55 * s, 0, 0, .38 * s); g.closePath();
  }
  P.heart = (s, o) => {
    g.beginPath(); heartPath(s);
    if (o.mode === 'fill') { g.fillStyle = o.accent; g.fill(); g.strokeStyle = o.accent; g.stroke(); return; }
    g.fillStyle = C.paper; g.fill();
    if (o.mode === 'hollow') { g.strokeStyle = C.mute; g.setLineDash([s * .1, s * .09]); }
    g.stroke(); g.setLineDash([]);
  };
  P.briefcase = s => {
    g.beginPath(); rr(-.45 * s, -.22 * s, .9 * s, .6 * s, .07 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); rr(-.16 * s, -.36 * s, .32 * s, .14 * s, .05 * s); g.stroke();
    g.beginPath(); g.moveTo(-.45 * s, .02 * s); g.lineTo(.45 * s, .02 * s); g.stroke();
    g.beginPath(); rr(-.06 * s, -.03 * s, .12 * s, .1 * s, .02 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
  };
  P.sofa = s => {
    g.beginPath(); rr(-.36 * s, -.3 * s, .72 * s, .34 * s, .08 * s); g.stroke();              // back
    g.beginPath(); rr(-.5 * s, -.08 * s, .18 * s, .36 * s, .07 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); rr(.32 * s, -.08 * s, .18 * s, .36 * s, .07 * s); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.32 * s, .1 * s); g.lineTo(.32 * s, .1 * s); g.moveTo(0, -.3 * s); g.lineTo(0, .1 * s);
    g.moveTo(-.4 * s, .28 * s); g.lineTo(-.4 * s, .38 * s); g.moveTo(.4 * s, .28 * s); g.lineTo(.4 * s, .38 * s); g.stroke();
  };
  P.people = s => {
    const one = (x, sc) => { g.beginPath(); g.arc(x, -.16 * s * sc, .13 * s * sc, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke();
      g.beginPath(); g.arc(x, .36 * s * sc, .26 * s * sc, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); };
    one(.18 * s, .85); one(-.12 * s, 1);
  };
  P.calendar = s => {
    g.beginPath(); rr(-.4 * s, -.32 * s, .8 * s, .72 * s, .06 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.4 * s, -.12 * s); g.lineTo(.4 * s, -.12 * s);
    g.moveTo(-.2 * s, -.42 * s); g.lineTo(-.2 * s, -.24 * s); g.moveTo(.2 * s, -.42 * s); g.lineTo(.2 * s, -.24 * s);
    g.moveTo(-.16 * s, .12 * s); g.lineTo(-.04 * s, .24 * s); g.lineTo(.18 * s, .0 * s); g.stroke();
  };
  P.health = s => {
    const a = .13 * s, b = .38 * s; g.beginPath();
    g.moveTo(-a, -b); g.lineTo(a, -b); g.lineTo(a, -a); g.lineTo(b, -a); g.lineTo(b, a); g.lineTo(a, a); g.lineTo(a, b);
    g.lineTo(-a, b); g.lineTo(-a, a); g.lineTo(-b, a); g.lineTo(-b, -a); g.lineTo(-a, -a); g.closePath(); g.stroke();
  };
  P.coins = s => {
    for (let i = 0; i < 4; i++) { const y = .28 * s - i * .13 * s;
      g.beginPath(); g.ellipse(-.1 * s, y, .26 * s, .08 * s, 0, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke(); }
    g.beginPath(); g.arc(.22 * s, .12 * s, .2 * s, 0, TAU); g.fill(); g.stroke();
    g.beginPath(); g.arc(.22 * s, .12 * s, .1 * s, 0, TAU); g.stroke();
  };
  P.house = s => {
    g.beginPath(); g.moveTo(-.4 * s, -.02 * s); g.lineTo(0, -.4 * s); g.lineTo(.4 * s, -.02 * s);
    g.moveTo(-.3 * s, -.1 * s); g.lineTo(-.3 * s, .36 * s); g.lineTo(.3 * s, .36 * s); g.lineTo(.3 * s, -.1 * s); g.stroke();
    g.beginPath(); rr(-.08 * s, .1 * s, .16 * s, .26 * s, .03 * s); g.stroke();
  };
  P.phone = s => {
    g.beginPath(); rr(-.22 * s, -.4 * s, .44 * s, .8 * s, .08 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.06 * s, -.32 * s); g.lineTo(.06 * s, -.32 * s); g.moveTo(-.12 * s, -.12 * s); g.lineTo(.12 * s, -.12 * s);
    g.moveTo(-.12 * s, .0 * s); g.lineTo(.06 * s, .0 * s); g.stroke();
    g.beginPath(); g.arc(.22 * s, -.38 * s, .09 * s, 0, TAU); g.fillStyle = g.strokeStyle; g.fill();
  };
  P.bag = s => {
    g.beginPath(); g.moveTo(-.32 * s, -.16 * s); g.lineTo(.32 * s, -.16 * s); g.lineTo(.38 * s, .4 * s); g.lineTo(-.38 * s, .4 * s); g.closePath();
    g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.arc(0, -.16 * s, .14 * s, Math.PI, 0); g.stroke();
  };
  P.arrow = s => { g.beginPath(); g.moveTo(-.42 * s, 0); g.lineTo(.4 * s, 0); g.moveTo(.2 * s, -.2 * s); g.lineTo(.42 * s, 0); g.lineTo(.2 * s, .2 * s); g.stroke(); };
  P.trophy = s => {
    g.beginPath(); g.moveTo(-.24 * s, -.38 * s); g.lineTo(.24 * s, -.38 * s); g.quadraticCurveTo(.24 * s, .04 * s, 0, .08 * s);
    g.quadraticCurveTo(-.24 * s, .04 * s, -.24 * s, -.38 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.arc(-.26 * s, -.24 * s, .1 * s, Math.PI * .5, Math.PI * 1.5); g.moveTo(.26 * s, -.34 * s); g.arc(.26 * s, -.24 * s, .1 * s, -Math.PI * .5, Math.PI * .5);
    g.moveTo(0, .08 * s); g.lineTo(0, .26 * s); g.moveTo(-.18 * s, .38 * s); g.lineTo(.18 * s, .38 * s); g.moveTo(-.12 * s, .26 * s); g.lineTo(.12 * s, .26 * s); g.stroke();
  };
  P.clock = s => {
    g.beginPath(); g.arc(0, 0, .38 * s, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -.24 * s); g.moveTo(0, 0); g.lineTo(.16 * s, .08 * s); g.stroke();
  };
  P.gift = s => {
    g.beginPath(); rr(-.36 * s, -.1 * s, .72 * s, .48 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); rr(-.42 * s, -.24 * s, .84 * s, .14 * s, .03 * s); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, -.24 * s); g.lineTo(0, .38 * s);
    g.moveTo(0, -.24 * s); g.quadraticCurveTo(-.26 * s, -.5 * s, -.06 * s, -.24 * s); g.moveTo(0, -.24 * s); g.quadraticCurveTo(.26 * s, -.5 * s, .06 * s, -.24 * s); g.stroke();
  };
  P.hourglass = s => {
    g.beginPath(); g.moveTo(-.26 * s, -.4 * s); g.lineTo(.26 * s, -.4 * s); g.moveTo(-.26 * s, .4 * s); g.lineTo(.26 * s, .4 * s);
    g.moveTo(-.2 * s, -.4 * s); g.quadraticCurveTo(-.2 * s, -.08 * s, 0, 0); g.quadraticCurveTo(-.2 * s, .08 * s, -.2 * s, .4 * s);
    g.moveTo(.2 * s, -.4 * s); g.quadraticCurveTo(.2 * s, -.08 * s, 0, 0); g.quadraticCurveTo(.2 * s, .08 * s, .2 * s, .4 * s); g.stroke();
    g.beginPath(); g.moveTo(-.12 * s, .34 * s); g.quadraticCurveTo(0, .2 * s, .12 * s, .34 * s); g.closePath(); g.fillStyle = g.strokeStyle; g.fill();
  };
  // prayer mat: a long rug with a mihrab arch and fringe
  P.mat = s => {
    g.beginPath(); rr(-.24 * s, -.42 * s, .48 * s, .84 * s, .03 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.15 * s, .3 * s); g.lineTo(-.15 * s, -.14 * s); g.quadraticCurveTo(-.15 * s, -.32 * s, 0, -.34 * s);
    g.quadraticCurveTo(.15 * s, -.32 * s, .15 * s, -.14 * s); g.lineTo(.15 * s, .3 * s); g.stroke();
    g.beginPath(); for (let i = -2; i <= 2; i++) { g.moveTo(i * .09 * s, .42 * s); g.lineTo(i * .09 * s, .5 * s); g.moveTo(i * .09 * s, -.42 * s); g.lineTo(i * .09 * s, -.5 * s); } g.stroke();
  };
  // return: a loop arrow coming back to its start
  P.ret = s => {
    g.beginPath(); g.arc(0, 0, .32 * s, -Math.PI * .35, Math.PI * 1.35); g.stroke();
    const a = -Math.PI * .35, x = Math.cos(a) * .32 * s, y = Math.sin(a) * .32 * s;
    g.beginPath(); g.moveTo(x - .26 * s, y - .04 * s); g.lineTo(x + .02 * s, y + .02 * s); g.lineTo(x - .02 * s, y + .28 * s); g.closePath(); g.fillStyle = g.strokeStyle; g.fill(); g.stroke();
  };
  // compass: o.accent colours the north needle (the one accent: direction)
  P.compass = (s, o) => {
    g.beginPath(); g.arc(0, 0, .4 * s, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2; g.moveTo(Math.sin(q) * .32 * s, -Math.cos(q) * .32 * s); g.lineTo(Math.sin(q) * .4 * s, -Math.cos(q) * .4 * s); } g.stroke();
    const r = o.rot || 0; g.save(); g.rotate(r);
    g.beginPath(); g.moveTo(0, -.3 * s); g.lineTo(.08 * s, 0); g.lineTo(-.08 * s, 0); g.closePath(); g.fillStyle = o.accent || g.strokeStyle; g.fill();
    g.beginPath(); g.moveTo(0, .3 * s); g.lineTo(.08 * s, 0); g.lineTo(-.08 * s, 0); g.closePath(); g.stroke();
    g.restore();
  };
  P.talk = s => {
    g.beginPath(); rr(-.42 * s, -.34 * s, .5 * s, .32 * s, .1 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.3 * s, -.02 * s); g.lineTo(-.34 * s, .1 * s); g.lineTo(-.2 * s, -.02 * s); g.stroke();
    g.beginPath(); rr(-.06 * s, -.06 * s, .48 * s, .32 * s, .1 * s); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(.3 * s, .26 * s); g.lineTo(.34 * s, .38 * s); g.lineTo(.2 * s, .26 * s); g.stroke();
  };
  // eight-point star (two squares), for ornaments
  P.star8 = (s, o) => {
    for (const q of [0, Math.PI / 4]) { g.save(); g.rotate(q); g.beginPath(); g.rect(-.3 * s, -.3 * s, .6 * s, .6 * s);
      if (o.solid) { g.fillStyle = g.strokeStyle; g.fill(); } else { g.stroke(); } g.restore(); }
  };
  // --- rizq film ---
  P.door = s => {
    g.beginPath(); rr(-.28 * s, -.48 * s, .56 * s, .96 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); rr(-.18 * s, -.38 * s, .36 * s, .3 * s, .03 * s); g.stroke();
    g.beginPath(); g.arc(.17 * s, .06 * s, .04 * s, 0, TAU); g.fillStyle = g.strokeStyle; g.fill();
  };
  P.lock = s => {
    g.beginPath(); g.moveTo(-.2 * s, -.04 * s); g.lineTo(-.2 * s, -.16 * s); g.arc(0, -.16 * s, .2 * s, Math.PI, 0); g.lineTo(.2 * s, -.04 * s); g.stroke();
    g.beginPath(); rr(-.32 * s, -.06 * s, .64 * s, .5 * s, .07 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.arc(0, .14 * s, .06 * s, 0, TAU); g.moveTo(0, .18 * s); g.lineTo(0, .3 * s); g.stroke();
  };
  // a bill / receipt: torn zigzag bottom, a few lines, a heavier total
  P.bill = (s, o) => {
    g.beginPath(); g.moveTo(-.3 * s, -.42 * s); g.lineTo(.3 * s, -.42 * s); g.lineTo(.3 * s, .4 * s);
    for (let i = 0; i < 6; i++) g.lineTo(.3 * s - (i + .5) * .1 * s, (i % 2 ? .4 : .32) * s);
    g.lineTo(-.3 * s, .4 * s); g.closePath(); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); for (const y of [-.26, -.14, -.02]) { g.moveTo(-.18 * s, y * s); g.lineTo(.18 * s, y * s); } g.stroke();
    g.save(); g.lineWidth *= 1.6; if (o.mode === 'due') g.strokeStyle = C.red; g.beginPath(); g.moveTo(.0, .16 * s); g.lineTo(.18 * s, .16 * s); g.stroke(); g.restore();
  };
  // wallet lying open; o.mode 'empty' = both pockets pulled inside out, hanging
  P.wallet = (s, o) => {
    if (o.mode === 'empty') for (const px of [-.26, .14]) {
      g.beginPath(); g.moveTo(px * s - .1 * s, .2 * s); g.lineTo(px * s - .09 * s, .44 * s); g.quadraticCurveTo(px * s + .02 * s, .56 * s, px * s + .12 * s, .44 * s); g.lineTo(px * s + .12 * s, .2 * s);
      g.fillStyle = C.paper; g.fill(); g.stroke();
      g.beginPath(); g.moveTo(px * s - .03 * s, .3 * s); g.lineTo(px * s + .05 * s, .34 * s); g.stroke();
    }
    g.beginPath(); rr(-.46 * s, -.28 * s, .92 * s, .52 * s, .07 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, -.28 * s); g.lineTo(0, .24 * s); g.stroke();
    g.save(); g.lineWidth *= .45; g.setLineDash([s * .03, s * .03]); g.beginPath(); rr(-.4 * s, -.22 * s, .8 * s, .4 * s, .05 * s); g.stroke(); g.restore();
    g.beginPath(); for (const y of [-.12, -.02, .08]) { g.moveTo(.08 * s, y * s); g.lineTo(.36 * s, y * s); } g.stroke();
    if (o.mode !== 'empty') { g.beginPath(); rr(-.38 * s, -.2 * s, .3 * s, .16 * s, .02 * s); g.stroke(); }
  };
  P.banknote = s => {
    g.beginPath(); rr(-.46 * s, -.25 * s, .92 * s, .5 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.save(); g.lineWidth *= .5; g.beginPath(); rr(-.38 * s, -.17 * s, .76 * s, .34 * s, .03 * s); g.stroke(); g.restore();
    g.beginPath(); g.arc(0, 0, .11 * s, 0, TAU); g.stroke();
    g.beginPath(); g.arc(-.29 * s, -.09 * s, .03 * s, 0, TAU); g.arc(.29 * s, .09 * s, .03 * s, 0, TAU); g.fillStyle = g.strokeStyle; g.fill();
  };
  // bedside lamp: base, stem, shade
  P.lamp = s => {
    g.beginPath(); g.ellipse(0, .44 * s, .2 * s, .05 * s, 0, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, .4 * s); g.lineTo(0, -.05 * s); g.stroke();
    g.beginPath(); g.moveTo(-.16 * s, -.42 * s); g.lineTo(.16 * s, -.42 * s); g.lineTo(.3 * s, -.05 * s); g.lineTo(-.3 * s, -.05 * s); g.closePath(); g.fill(); g.stroke();
  };
  // a cup on a saucer; o.mode 'hot' adds steam, o.rot = time (the steam drifts)
  P.cup = (s, o) => {
    g.beginPath(); g.moveTo(-.26 * s, -.16 * s); g.lineTo(.22 * s, -.16 * s); g.quadraticCurveTo(.2 * s, .22 * s, -.02 * s, .24 * s); g.quadraticCurveTo(-.24 * s, .22 * s, -.26 * s, -.16 * s);
    g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.arc(.27 * s, .0, .09 * s, -Math.PI / 2, Math.PI / 2); g.stroke();
    g.beginPath(); g.moveTo(-.38 * s, .3 * s); g.lineTo(.34 * s, .3 * s); g.stroke();
    if (o.mode === 'hot') { const ph = o.rot || 0; g.save(); g.lineWidth *= .7; g.beginPath();
      for (const dx of [-.1, .06]) { const x0 = dx * s; g.moveTo(x0, -.22 * s);
        for (let k = 1; k <= 8; k++) g.lineTo(x0 + Math.sin(ph * 2 + k * .9 + dx * 9) * .04 * s, -.22 * s - k * .05 * s); }
      g.stroke(); g.restore(); }
  };
  P.laptop = s => {
    g.beginPath(); rr(-.34 * s, -.36 * s, .68 * s, .46 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-.46 * s, .18 * s); g.lineTo(.46 * s, .18 * s); g.lineTo(.4 * s, .1 * s); g.lineTo(-.4 * s, .1 * s); g.closePath(); g.fill(); g.stroke();
    g.save(); g.lineWidth *= .6; g.beginPath(); for (const [y, w] of [[-.24, .4], [-.14, .3], [-.04, .36]]) { g.moveTo(-.24 * s, y * s); g.lineTo((-.24 + w) * s, y * s); } g.stroke(); g.restore();
  };
  // notebook with a checklist (planning)
  P.notebook = s => {
    g.beginPath(); rr(-.3 * s, -.4 * s, .6 * s, .8 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++) { const y = -.24 * s + i * .16 * s; g.moveTo(-.18 * s, y); g.lineTo(-.12 * s, y + .05 * s); g.lineTo(-.04 * s, y - .05 * s); g.moveTo(.02 * s, y); g.lineTo(.2 * s, y); } g.stroke();
    g.beginPath(); for (let i = 0; i < 5; i++) g.arc(-.3 * s, -.3 * s + i * .15 * s, .03 * s, 0, TAU); g.stroke();
  };
  // a wall clock whose hands move: o.rot = minute-hand angle (radians), the hour hand follows at 1/12
  P.clock2 = (s, o) => {
    g.beginPath(); g.arc(0, 0, .38 * s, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2; g.moveTo(Math.sin(q) * .3 * s, -Math.cos(q) * .3 * s); g.lineTo(Math.sin(q) * .35 * s, -Math.cos(q) * .35 * s); }
    const m = o.rot || 0, h = m / 12 + 1.1;
    g.moveTo(0, 0); g.lineTo(Math.sin(m) * .27 * s, -Math.cos(m) * .27 * s); g.moveTo(0, 0); g.lineTo(Math.sin(h) * .17 * s, -Math.cos(h) * .17 * s); g.stroke();
  };
  // --- akhirat film ---
  // grave: a cast shadow, an uneven dirt mound with clod texture, a weathered arched headstone (cracked, no text/name), a bare twig beside it
  P.grave = s => {
    g.save(); g.globalAlpha *= .4; g.beginPath(); g.ellipse(0, .2 * s, .52 * s, .07 * s, 0, 0, TAU); g.fillStyle = C.ink; g.fill(); g.restore();
    g.beginPath();
    g.moveTo(-.48 * s, .18 * s);
    g.quadraticCurveTo(-.3 * s, -.07 * s, -.1 * s, -.1 * s);
    g.quadraticCurveTo(.05 * s, -.13 * s, .18 * s, -.04 * s);
    g.quadraticCurveTo(.34 * s, .02 * s, .48 * s, .18 * s);
    g.stroke();
    g.beginPath(); g.moveTo(-.48 * s, .18 * s); g.lineTo(.48 * s, .18 * s); g.stroke();
    g.save(); g.lineWidth *= .65; g.beginPath();
    [[-.28, .06], [-.05, -.02], [.2, .04], [.36, .1]].forEach(([x, y]) => { g.moveTo((x - .05) * s, y * s); g.lineTo((x + .05) * s, (y - .03) * s); });
    g.stroke(); g.restore();
    g.beginPath();
    g.moveTo(-.13 * s, .1 * s); g.lineTo(-.13 * s, -.28 * s);
    g.quadraticCurveTo(-.13 * s, -.48 * s, 0, -.48 * s);
    g.quadraticCurveTo(.13 * s, -.48 * s, .13 * s, -.28 * s);
    g.lineTo(.13 * s, .1 * s); g.closePath();
    g.fillStyle = C.paper; g.fill(); g.stroke();
    g.save(); g.lineWidth *= .55; g.beginPath(); g.moveTo(-.04 * s, -.4 * s); g.lineTo(.02 * s, -.24 * s); g.lineTo(-.02 * s, -.1 * s); g.stroke(); g.restore();
    g.save(); g.lineWidth *= .6; g.beginPath();
    g.moveTo(.32 * s, .18 * s); g.lineTo(.3 * s, -.1 * s); g.moveTo(.3 * s, -.02 * s); g.lineTo(.4 * s, -.12 * s); g.moveTo(.3 * s, -.06 * s); g.lineTo(.22 * s, -.16 * s);
    g.stroke(); g.restore();
  };
  // mizan: a simple balance, two pans; o.rot (-1..1) tips the beam, pans follow
  P.scale = (s, o) => {
    const tilt = o.rot || 0;
    g.beginPath(); g.moveTo(0, -.4 * s); g.lineTo(0, .34 * s); g.stroke();
    g.beginPath(); g.moveTo(0, .3 * s); g.lineTo(-.22 * s, .4 * s); g.lineTo(.22 * s, .4 * s); g.closePath(); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.save(); g.translate(0, -.32 * s); g.rotate(tilt * .35);
    g.beginPath(); g.moveTo(-.4 * s, 0); g.lineTo(.4 * s, 0); g.stroke();
    for (const side of [-1, 1]) {
      const px = side * .4 * s, py = .18 * s + (side === 1 ? tilt : -tilt) * .05 * s;
      g.beginPath(); g.moveTo(px, 0); g.lineTo(px, py); g.stroke();
      g.beginPath(); g.moveTo(px - .14 * s, py); g.quadraticCurveTo(px, py + .16 * s, px + .14 * s, py); g.stroke();
    }
    g.restore();
  };
  // shirat: a thin bridge over a dark gap; draws the span only (the gap/dark is the scene's background)
  P.bridge = s => {
    g.beginPath(); g.moveTo(-.5 * s, .06 * s); g.quadraticCurveTo(0, -.1 * s, .5 * s, .06 * s); g.stroke();
    g.beginPath(); for (let i = -4; i <= 4; i++) { const u = i / 4, x = u * .46 * s, y = .06 * s - (1 - u * u) * .14 * s;
      g.moveTo(x, y); g.lineTo(x, y + .07 * s); } g.stroke();
  };
  // a closed book with a ribbon marker (catatan amal); o.accent colours the ribbon
  P.book2 = (s, o) => {
    g.beginPath(); rr(-.3 * s, -.38 * s, .6 * s, .76 * s, .04 * s); g.fillStyle = C.paper; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, -.38 * s); g.lineTo(0, .38 * s); g.stroke();
    g.save(); g.lineWidth *= .5; g.strokeStyle = o.accent || g.strokeStyle; g.beginPath(); rr(-.24 * s, -.3 * s, .18 * s, .6 * s, .02 * s); g.stroke(); g.restore();
  };
  // gate filled with light (pintu surga): an arch, soft glow inside, no figure/face drawn in it
  P.gateLight = (s, o) => {
    const k = o.k ?? 1;
    g.save(); g.beginPath(); g.moveTo(-.34 * s, .4 * s); g.lineTo(-.34 * s, -.1 * s); g.quadraticCurveTo(-.34 * s, -.4 * s, 0, -.4 * s);
    g.quadraticCurveTo(.34 * s, -.4 * s, .34 * s, -.1 * s); g.lineTo(.34 * s, .4 * s); g.clip();
    const gr = g.createRadialGradient(0, -.05 * s, 0, 0, -.05 * s, .5 * s);
    gr.addColorStop(0, `rgba(${C.light0},${.9 * k})`); gr.addColorStop(1, `rgba(${C.light1},0)`);
    g.fillStyle = gr; g.fillRect(-.5 * s, -.5 * s, s, s); g.restore();
    g.beginPath(); g.moveTo(-.34 * s, .4 * s); g.lineTo(-.34 * s, -.1 * s); g.quadraticCurveTo(-.34 * s, -.4 * s, 0, -.4 * s);
    g.quadraticCurveTo(.34 * s, -.4 * s, .34 * s, -.1 * s); g.lineTo(.34 * s, .4 * s); g.stroke();
  };
  // a flame, used sparingly and never on the person; o.rot = time, drives the flicker; warm glow (the fire environment's one allowed colour, as in fireGlow)
  P.flame = (s, o) => {
    const ph = o.rot || 0;
    const tongue = (sc, ox, k) => {
      const w = .3 * s * sc, h = .42 * s * sc;
      const w1 = Math.sin(ph * 4.3 + k) * .06 * s * sc, w2 = Math.sin(ph * 3.1 + k + 1.7) * .05 * s * sc, tip = Math.sin(ph * 5.1 + k + .6) * .04 * s * sc;
      g.beginPath();
      g.moveTo(ox, h * .9);
      g.quadraticCurveTo(ox - w, h * .3, ox - w * .3 + w1, -h * .55);
      g.quadraticCurveTo(ox - w * .05, -h * .85, ox + tip, -h);
      g.quadraticCurveTo(ox + w * .08, -h * .8, ox + w * .32 + w2, -h * .5);
      g.quadraticCurveTo(ox + w, h * .26, ox, h * .9);
      g.closePath();
    };
    g.save();
    tongue(1, 0, 0);
    const gr = g.createRadialGradient(0, .1 * s, .02 * s, 0, -.05 * s, .5 * s);
    gr.addColorStop(0, '#FCE2A6'); gr.addColorStop(.45, C.amber); gr.addColorStop(1, 'rgba(224,82,74,.7)');
    g.fillStyle = gr; g.fill();
    g.restore();
    g.save(); g.globalAlpha *= .85; tongue(.52, Math.sin(ph * 3 + 1) * .04 * s, 2); g.fillStyle = '#FFF2D6'; g.fill(); g.restore();
    g.save(); g.lineWidth *= .8; tongue(1, 0, 0); g.stroke(); g.restore();
  };
  // a garden glimpse: two simple trees and a water line (surga)
  P.garden = s => {
    for (const x of [-.26, .26]) { g.beginPath(); g.moveTo(x * s, .4 * s); g.lineTo(x * s, .04 * s); g.stroke();
      g.beginPath(); g.arc(x * s, -.08 * s, .17 * s, 0, TAU); g.fillStyle = C.paper; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-.4 * s, .4 * s); g.quadraticCurveTo(0, .32 * s, .4 * s, .4 * s); g.stroke();
  };
  // two walls closing in (siksa kubur): o.rot (reused as squeeze 0..1) narrows the gap between them
  P.narrowWalls = (s, o) => {
    const sq = o.rot || 0, w = lerp(.46 * s, .12 * s, sq);
    g.beginPath(); g.moveTo(-w, -.42 * s); g.lineTo(-w, .42 * s); g.moveTo(w, -.42 * s); g.lineTo(w, .42 * s);
    g.moveTo(-w - .08 * s, -.42 * s); g.lineTo(w + .08 * s, -.42 * s);
    g.moveTo(-w - .08 * s, .42 * s); g.lineTo(w + .08 * s, .42 * s); g.stroke();
  };
  // a small arched window, lit, a glimpse of the garden beyond (nikmat kubur)
  P.windowGarden = s => {
    const path = () => { g.moveTo(-.22 * s, .3 * s); g.lineTo(-.22 * s, -.05 * s); g.quadraticCurveTo(-.22 * s, -.3 * s, 0, -.3 * s);
      g.quadraticCurveTo(.22 * s, -.3 * s, .22 * s, -.05 * s); g.lineTo(.22 * s, .3 * s); };
    g.save(); g.beginPath(); path(); g.closePath(); g.clip();
    const gr = g.createRadialGradient(0, -.05 * s, 0, 0, -.05 * s, .4 * s);
    gr.addColorStop(0, `rgba(${C.light0},.9)`); gr.addColorStop(1, `rgba(${C.light1},0)`);
    g.fillStyle = gr; g.fillRect(-.3 * s, -.4 * s, .6 * s, .8 * s); g.restore();
    g.beginPath(); path(); g.stroke();
    g.beginPath(); g.moveTo(0, -.3 * s); g.lineTo(0, .3 * s); g.moveTo(-.22 * s, .02 * s); g.lineTo(.22 * s, .02 * s); g.stroke();
  };
  // an angel: two simple wing shapes meeting at centre, a plain arc of light above — no face, no body
  P.angel = s => {
    for (const side of [-1, 1]) {
      g.beginPath(); g.moveTo(0, .06 * s);
      g.quadraticCurveTo(side * .3 * s, -.1 * s, side * .46 * s, -.4 * s);
      g.quadraticCurveTo(side * .3 * s, -.2 * s, side * .18 * s, .12 * s);
      g.quadraticCurveTo(side * .08 * s, .18 * s, 0, .14 * s); g.closePath();
      g.fillStyle = C.paper; g.fill(); g.stroke();
    }
    g.beginPath(); g.arc(0, -.44 * s, .1 * s, Math.PI * .15, Math.PI * .85); g.stroke();
  };
  // calm water: a soft depth gradient, layered ripple lines (nearer = bolder, wider swell), glints of light; o.rot (reused as phase) drifts it slowly
  P.river = (s, o) => {
    const ph = o.rot || 0;
    g.save(); const gr = g.createLinearGradient(0, -.32 * s, 0, .32 * s);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, `rgba(${C.light1},.4)`);
    g.fillStyle = gr; g.fillRect(-.5 * s, -.32 * s, s, .64 * s); g.restore();
    for (let i = 0; i < 5; i++) {
      const y = (-.28 + i * .15) * s, amp = (.016 + i * .007) * s, op = .3 + i * .14;
      g.save(); g.globalAlpha *= op; g.beginPath();
      for (let x = -.5; x <= .5; x += .04) { const yy = y + Math.sin(x * 7 + ph * 1.3 + i * 1.1) * amp; x === -.5 ? g.moveTo(x * s, yy) : g.lineTo(x * s, yy); }
      g.stroke(); g.restore();
    }
    for (let k = 0; k < 3; k++) {
      const x = (-.3 + k * .3) * s, y = (-.08 + .1 * Math.sin(ph * 1.5 + k * 2)) * s;
      g.save(); g.globalAlpha *= .35 + .35 * (.5 + .5 * Math.sin(ph * 2 + k * 3));
      g.beginPath(); g.ellipse(x, y, .05 * s, .012 * s, 0, 0, TAU); g.fillStyle = C.paper; g.fill(); g.restore();
    }
  };
  window.ICONS = P;
  window.heartPath = heartPath;
  window.icon = function (name, x, y, size, o = {}) {
    const a = o.a ?? 1, k = o.k ?? 1; if (a <= 0 || k <= 0) return;
    g.save(); g.globalAlpha = clamp(a); g.translate(x, y); g.scale(k, k); if (o.rot0) g.rotate(o.rot0);
    g.strokeStyle = o.col || C.ink; g.lineCap = 'round'; g.lineJoin = 'round';
    g.lineWidth = o.lw || Math.max(2.5, size * .07);
    P[name](size, { accent: o.accent || C.sig, mode: o.mode, rot: o.rot, solid: o.solid });
    g.restore();
  };
})();
