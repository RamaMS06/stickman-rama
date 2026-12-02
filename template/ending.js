// Stickman Amar — shared ending + thumbnail pieces (classic script; load after core.js, before full.js).
// Every film ends with: [series films] a choice card "What would you do?" (A / B), then the Hi Amar follow banner.
// Thumbnails: two per film (?scene=thumb&v=1 light, ?scene=thumb&v=2 lit-dark), each with a light source as the hook.
// Needs from core.js: g, W, H, M, C, MOOD, text, hText, rrect, fade, fadeOut, easeOut, seg, pop, clamp, lerp, mix, TAU, WMI.

const END_CHOICE = 4.2, END_BANNER = 3.8;   // seconds the choice card / the banner hold (added after the last line)

// a SUBTLE pool of light from a real source at (x, y): screen, lamp, window. Keep r ≈ 1–1.5× the source's size.
// rays only for the sun through a window. Never a bloom bigger than the figure (creator, 2026-12-01: "terlalu lebay").
function glowSpot(x, y, r, a = 1, rgb = '255,214,150', rays = 0) {
  if (a <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${.28 * a})`); gr.addColorStop(.4, `rgba(${rgb},${.08 * a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < rays; i++) {
    const q = -Math.PI / 2 + (i - (rays - 1) / 2) * .32;
    g.save(); g.translate(x, y); g.rotate(q); g.filter = 'blur(14px)';
    const rg = g.createLinearGradient(0, 0, r * 1.4, 0); rg.addColorStop(0, `rgba(${rgb},${.08 * a})`); rg.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = rg; g.beginPath(); g.moveTo(0, -8); g.lineTo(r * 1.4, -46); g.lineTo(r * 1.4, 46); g.lineTo(0, 8); g.closePath(); g.fill(); g.restore();
  }
  g.restore();
}
// a light thumbnail background: warm paper with a sunrise wash from one corner (never just flat dark)
function thumbBackdrop(kind = 'light') {
  if (kind === 'light') {
    Object.assign(C, MOOD.attached); paper();
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,226,180,.25)'); gr.addColorStop(.5, 'rgba(255,240,220,0)'); gr.addColorStop(1, 'rgba(250,200,170,.15)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  } else { Object.assign(C, MOOD.night); paper(); }
}
// a highlighter swipe behind a word (thumbnail text): the one coloured stroke that says "read this"
function highlight(x, y, w, h, rgb = '255,200,120', a = .85) {
  g.save(); g.globalAlpha = a; g.fillStyle = `rgb(${rgb})`; g.beginPath();
  g.moveTo(x - 10, y + h * .15); g.quadraticCurveTo(x + w / 2, y - 6, x + w + 12, y + h * .1);
  g.lineTo(x + w + 6, y + h * .95); g.quadraticCurveTo(x + w / 2, y + h + 8, x - 4, y + h * .9); g.closePath(); g.fill(); g.restore();
}
// big thumbnail headline: lines = [[text, highlight?], ...]
function thumbTitle(lines, y0 = 470, size = 124, kicker) {
  lines.forEach(([s, hl], i) => {
    const y = y0 + i * (size + 4);
    if (hl) { g.save(); g.font = `600 ${size}px Jost`; g.letterSpacing = '-3px'; const w = g.measureText(s).width; g.restore(); highlight(M - 6, y - size * .78, w + 12, size * .9); }
    text(s, M, y, { size, w: 600, col: hl && C.ink !== '#24242C' ? '#24242C' : C.ink, track: -3 });
  });
  if (kicker) text(kicker, M + 4, y0 + lines.length * (size + 4) - 44, { size: 30, w: 500, col: C.mute, track: 3 });
}

// ---------- ending 1: the choice card. t0 = start; q = question, A / B = the two answers ----------
function choiceCard(t, t0, q, A, B, a0 = 1) {
  const a = a0 * fade(t, t0, t0 + .4); if (a <= 0) return;
  // always a light card (any mood): the scene fades behind warm paper, dark ink, so A / B read at a glance
  const INK = '#24242C', MUTE = '#9C978C';
  g.save(); g.globalAlpha = a * .94; g.fillStyle = '#F6F4F1'; g.fillRect(0, 0, W, H); g.restore();
  hText(q, M, 640, { size: 76, w: 600, col: INK, track: -2 }, a);
  hText('COMMENT A OR B', M + 4, 700, { size: 24, w: 600, col: MUTE, track: 4 }, a * fade(t, t0 + .3, t0 + .7));
  [[ 'A', A, 800 ], [ 'B', B, 1010 ]].forEach(([k, s, y], i) => {
    const at = t0 + .5 + i * .35, ka = a * fade(t, at, at + .35), sc = pop(t, at); if (ka <= 0) return;
    g.save(); g.globalAlpha = ka; g.translate(W / 2, y + 85); g.scale(sc, sc); g.translate(-W / 2, -(y + 85));
    rrect(M, y, W - 2 * M - 60, 170, 26); g.fillStyle = '#FFFFFF'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.beginPath(); g.arc(M + 70, y + 85, 42, 0, TAU); g.fillStyle = i ? INK : '#35CD89'; g.fill(); g.restore();
    text(k, M + 70, y + 102, { size: 48, w: 600, col: '#FFFFFF', align: 'center', a: ka });
    const lines = wrap(s, 40, W - 2 * M - 240, 500);
    lines.slice(0, 2).forEach((l, j) => text(l, M + 140, y + 85 + 14 + (j - (Math.min(2, lines.length) - 1) / 2) * 50, { size: 40, w: 500, col: INK, a: ka }));
  });
}
// ---------- ending 2: the Hi Amar banner — logo, follow + subscribe, the next-part line ----------
function followBanner(t, t0, o = {}) {
  const a = fade(t, t0, t0 + .45); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.fillStyle = '#F6F4F1'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.globalAlpha = a * .9; const gr = g.createRadialGradient(W / 2, 820, 0, W / 2, 820, 520); gr.addColorStop(0, 'rgba(53,205,137,.18)'); gr.addColorStop(1, 'rgba(53,205,137,0)'); g.fillStyle = gr; g.fillRect(0, 300, W, 1040); g.restore();
  if (WMI.complete && WMI.naturalWidth) { const w = 560 * (.92 + .08 * easeOut(seg(t, t0, t0 + .6))), h = w * WMI.naturalHeight / WMI.naturalWidth;
    g.save(); g.globalAlpha = a; g.drawImage(WMI, W / 2 - w / 2, 700 - h / 2, w, h); g.restore(); }
  const ba = fade(t, t0 + .4, t0 + .8);
  [['FOLLOW', 0], ['SUBSCRIBE', 1]].forEach(([s, i]) => {
    const bw = 330, x = W / 2 - bw - 15 + i * (bw + 30), y = 930, k = pop(t, t0 + .4 + i * .2);
    g.save(); g.globalAlpha = ba; g.translate(x + bw / 2, y + 45); g.scale(k, k); g.translate(-(x + bw / 2), -(y + 45));
    rrect(x, y, bw, 90, 45); g.fillStyle = i ? '#24242C' : '#35CD89'; g.fill(); g.restore();
    text(s, x + bw / 2, y + 58, { size: 34, w: 600, col: '#FFFFFF', align: 'center', track: 3, a: ba });
  });
  if (o.next) hText(o.next, W / 2, 1140, { size: 40, w: 500, col: '#24242C', align: 'center' }, fade(t, t0 + .9, t0 + 1.3));
  if (o.handle) text(o.handle, W / 2, 1200, { size: 26, w: 500, col: '#9C978C', align: 'center', track: 2, a: fade(t, t0 + 1.1, t0 + 1.5) });
}
// the ending in one call: choice (series only) then banner; returns true while the ending owns the frame
function ending(t, tEnd, o) {
  const tc = tEnd, tb = tEnd + (o.choice ? END_CHOICE : 0);
  if (o.choice && t >= tc) choiceCard(t, tc, o.choice.q, o.choice.A, o.choice.B, fadeOut(t, tb, tb + .4));
  if (t >= tb) { followBanner(t, tb, o); return true; }
  return false;
}
const endingLength = o => (o.choice ? END_CHOICE : 0) + END_BANNER;
