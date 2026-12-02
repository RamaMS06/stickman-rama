// Stickman Amar — captions (STYLE.md §4). Replaces the flat subtitle line.
// Short word-synced chunks (≤ 4 words) on a soft light card that lifts off the art, so it never fights the drawing:
// spoken words ink, the word being said pops, upcoming words faint, key words get a highlighter swipe.
// The card is light paper with dark type in every mood (like the ayah card). Classic script: needs g, C, W, clamp, lerp, mix, text.
//
// LINES: [{ t: start (film s), text, words: [[w, s, e], ...] relative to t (voice/words.json), key?: { word: 'red'|'amber'|'sig' } }]
// opts:  { y: card centre (default 1450), max: words per chunk (4), size: 46, at?: t => y (move the card for one shot) }
const CAP = { ink: '#24242C', mute: '#A8A397', card: '#FBFAF7', y: 1450, max: 4, size: 46,
  key: { red: 'rgba(224,82,74,.32)', amber: 'rgba(232,162,58,.38)' } };

// display tokens from the script text, times from ASR: same count → by index; otherwise by character position
function capWords(L) {
  const tok = L.text.split(/\s+/).filter(Boolean), W_ = L.words || [];
  if (W_.length === tok.length) return tok.map((w, i) => [w, L.t + Math.max(0, W_[i][1]), L.t + W_[i][2]]);
  const total = tok.join(' ').length, d = W_.length ? W_[W_.length - 1][2] : tok.length * .38; let c = 0;
  return tok.map(w => { const s = c / total; c += w.length + 1; return [w, L.t + s * d, L.t + c / total * d]; });
}
function capChunks(words, max) {
  const out = []; let cur = [];
  words.forEach((w, i) => { cur.push(i); if (cur.length >= max || /[.,!?;:…—]$/.test(w[0])) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  // no orphan word: merge into the previous chunk if it has room, else borrow its last word (unless that ends a clause)
  for (let i = out.length - 1; i > 0; i--) { if (out[i].length !== 1) continue; const P = out[i - 1];
    if (/[.!?…]$/.test(words[P.at(-1)][0])) continue;
    if (P.length < max) out[i - 1].push(...out.splice(i, 1)[0]); else if (P.length > 2 && !/[,;:—]$/.test(words[P.at(-1)][0])) out[i].unshift(P.pop()); }
  return out;
}
// precompute: one entry per chunk with its on/off times
function makeCaptions(LINES, opts = {}) {
  const max = opts.max ?? CAP.max, out = [];
  LINES.forEach((L, li) => {
    const words = capWords(L), next = LINES[li + 1] ? LINES[li + 1].t - .1 : Infinity, ch = capChunks(words, max);
    ch.forEach((idx, k) => {
      const t0 = words[idx[0]][1] - .14, end = k + 1 < ch.length ? words[ch[k + 1][0]][1] - .14 : Math.min(next, words.at(-1)[2] + .7);
      out.push({ t0, t1: Math.max(end, t0 + .5), w: idx.map(i => words[i]), key: L.key || {} });
    });
  });
  return { list: out, y: opts.y ?? CAP.y, size: opts.size ?? CAP.size, at: opts.at };
}
const capKey = (key, w) => key[w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '')];
function caption(t, CAPS) {
  const c = CAPS.list.find(x => t >= x.t0 && t < x.t1); if (!c) return;
  let size = CAPS.size; const y = CAPS.at ? CAPS.at(t) : CAPS.y, sp = size * .28, padX = 30, padY = 20;
  g.save(); g.font = `600 ${size}px Jost`; g.letterSpacing = '-1px';
  let ws = c.w.map(w => g.measureText(w[0]).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  if (tw > 820) { const k = 820 / tw; size *= k; ws = ws.map(v => v * k); tw = 820; }
  g.restore();
  // arrive: rise 18 px + scale .94 → 1 with a small overshoot; leave: quick fade
  const u = clamp((t - c.t0) / .28), pop = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) + Math.sin(u * Math.PI) * .06;
  const a = Math.min(clamp(u * 2.2), clamp((c.t1 - t) / .14));
  const cx = 80 + 430, bw = tw + padX * 2 + 14, bh = size + padY * 2, x0 = cx - bw / 2, y0 = y - bh / 2;
  g.save(); g.globalAlpha = a; g.translate(cx, y + 18 * (1 - u)); g.scale(.94 + .06 * pop, .94 + .06 * pop); g.translate(-cx, -y);
  // card: soft shadow (lifts it off any drawing), light paper, a short brand bar on the left
  g.shadowColor = 'rgba(20,20,30,.22)'; g.shadowBlur = 28; g.shadowOffsetY = 10;
  g.fillStyle = CAP.card; g.beginPath(); g.roundRect(x0, y0, bw, bh, 22); g.fill();
  g.shadowColor = 'transparent'; g.fillStyle = C.sig; g.beginPath(); g.roundRect(x0 + 14, y0 + bh * .28, 5, bh * .44, 3); g.fill();
  // words
  let x = x0 + padX + 14; const base = y + size * .34;
  c.w.forEach(([w, s, e], i) => {
    const on = clamp((t - s + .05) / .12), now = t >= s - .05 && t < e + .08, k = capKey(c.key, w);
    if (k && k !== 'sig' && on > 0) {   // highlighter swipe behind the key word, drawn left → right as it is said
      const sw = clamp((t - s) / .3); g.fillStyle = CAP.key[k] || CAP.key.amber;
      g.beginPath(); g.roundRect(x - 6, base - size * .78, (ws[i] + 12) * sw, size * .98, 8); g.fill();
    }
    const lift = now ? Math.sin(clamp((t - s + .05) / .22) * Math.PI) * 4 : 0, sc = now ? 1 + .06 * Math.sin(clamp((t - s + .05) / .22) * Math.PI) : 1;
    g.save(); g.translate(x + ws[i] / 2, base - lift); g.scale(sc, sc); g.translate(-(x + ws[i] / 2), -base);
    text(w, x, base, { size, w: 600, col: mix(CAP.mute, CAP.ink, on), track: -1 });
    g.restore();
    if (k === 'sig' && on > 0) { g.strokeStyle = C.sig; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, base + 10); g.lineTo(x + ws[i] * clamp((t - s) / .3), base + 10); g.stroke(); }
    x += ws[i] + sp;
  });
  g.restore();
}
