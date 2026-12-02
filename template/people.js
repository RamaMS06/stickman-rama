// About You — the two people and their things. He: short hair. She: shoulder-length hair + A-line skirt.
// Classic script: shares top-level names with core.js / sc.js / full.js.
const LWS = S => Math.max(4, 7 * clamp(Math.sqrt(S / 380), .6, 1.05));
// mirror a pose left↔right (a profile figure facing left walks with mirrored angles)
function mirrorPose(p) { for (const k of ['la', 'lb', 'ra', 'rb', 'lean', 'head', 'hx', 'lfx', 'rfx', 'bend']) p[k] = -p[k]; return p; }
// hands together in front of the chest, holding a phone (front view)
function phonePose(p, k = 1) { p.la = lerp(p.la, -.75, k); p.lb = lerp(p.lb, 2.0, k); p.ra = lerp(p.ra, .75, k); p.rb = lerp(p.rb, -2.0, k); p.head = lerp(p.head, .22, k); return p; }
// one arm up, phone held high (posting a story / a selfie)
function raisePose(p, k = 1) { p.ra = lerp(p.ra, 2.3, k); p.rb = lerp(p.rb, .25, k); p.head = lerp(p.head, -.12, k); return p; }
// sitting in profile facing right, phone in the lap (bow = how far the head hangs)
function seatedPhone(t, bow = .3, i = 3) { const p = seat(idle(i, t)); p.lean = .1; p.head = bow; p.la = .55; p.lb = .95; p.ra = .7; p.rb = .9; return p; }

function hair(J, S, sex) {
  const r = GEO.headR * S, [hx, hy] = J.Hd, ux = (hx - J.N[0]) / r, uy = (hy - J.N[1]) / r;   // unit "up" through the head
  const a0 = Math.atan2(uy, ux), P = (ang, rad, down = 0) => [hx + Math.cos(ang) * rad - ux * down, hy + Math.sin(ang) * rad - uy * down];
  const top = [hx + ux * r * .62, hy + uy * r * .62];
  g.save(); g.fillStyle = C.ink; g.beginPath();
  if (sex === 'm') {
    const s = 1.45, A = P(a0 + s, r * .9); g.arc(hx, hy, r * 1.1, a0 - s, a0 + s); g.lineTo(A[0], A[1]);
    const B = P(a0 - s, r * .9); g.quadraticCurveTo(top[0] + ux * r * .1, top[1] + uy * r * .1, B[0], B[1]);
  } else {
    const s = 2.35, L = r * 1.25;
    const o0 = P(a0 - s, r * 1.18, L), i0 = P(a0 - s, r * .86, L * .92), o1 = P(a0 + s, r * 1.18, L), i1 = P(a0 + s, r * .86, L * .92);
    const tL = P(a0 - 1.45, r * .95), tR = P(a0 + 1.45, r * .95);
    g.moveTo(o0[0], o0[1]); g.arc(hx, hy, r * 1.18, a0 - s, a0 + s); g.lineTo(o1[0], o1[1]);
    g.lineTo(i1[0], i1[1]); g.lineTo(tR[0], tR[1]); g.quadraticCurveTo(top[0], top[1], tL[0], tL[1]); g.lineTo(i0[0], i0[1]);
  }
  g.closePath(); g.fill(); g.restore();
}
// A-line skirt from the waist along the thighs (works standing, walking and sitting)
function skirt(J, S) {
  const H = J.Hp, K = [(J.lL[0][0] + J.lR[0][0]) / 2, (J.lL[0][1] + J.lR[0][1]) / 2];
  let mx = K[0] - H[0], my = K[1] - H[1]; const l = Math.hypot(mx, my) || 1; mx /= l; my /= l;
  const nx = -my, ny = mx, L = .2 * S, up = .04 * S, w0 = .05 * S, w1 = .14 * S;
  const a = [H[0] - mx * up + nx * w0, H[1] - my * up + ny * w0], b = [H[0] - mx * up - nx * w0, H[1] - my * up - ny * w0];
  const c = [H[0] + mx * L - nx * w1, H[1] + my * L - ny * w1], d = [H[0] + mx * L + nx * w1, H[1] + my * L + ny * w1];
  g.save(); g.lineWidth = LWS(S) * .8; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = C.ink; g.fillStyle = C.paper;
  g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(d[0], d[1]); g.quadraticCurveTo(H[0] + mx * L * 1.12, H[1] + my * L * 1.12, c[0], c[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fill(); g.stroke();
  g.lineWidth *= .5; g.beginPath(); for (const f of [-.4, .4]) { g.moveTo(H[0] + nx * w0 * f, H[1] + ny * w0 * f); g.lineTo(H[0] + mx * L * .95 + nx * w1 * f * 1.1, H[1] + my * L * .95 + ny * w1 * f * 1.1); } g.stroke();
  g.restore();
}
// draw a person: e = { x, gy, S, prof?, face? }, sex 'm' | 'f'; returns the joints
function person(e, p, sex, a = 1, o = {}) {
  const J = joints(e, p); if (a <= 0) return J;
  g.save(); g.globalAlpha *= a; if (o.dash) g.setLineDash(o.dash);
  figure({ ...e, col: o.col || C.ink, fill: C.paper }, p);
  if (sex === 'm' || sex === 'f') hair(J, e.S, sex); if (sex === 'f') skirt(J, e.S);   // 'n' = the plain stick figure (one-person films)
  g.restore(); return J;
}

// ---------- the heart (only in v10, the line that names the feeling) ----------
function heart(x, y, sz, a, fill, col = C.amber) {
  icon('heart', x, y, sz, { a, mode: 'hollow', lw: Math.max(3, sz * .09) });
  if (fill > 0) icon('heart', x, y, sz, { a, k: fill, mode: 'fill', lw: Math.max(3, sz * .09), accent: col });
}
// a thin thread; u = amber glint run (0–1); slack bends it down
function thread(x0, y0, x1, y1, a, u = 0, slack = 60) {
  if (a <= 0) return;
  const c = [(x0 + x1) / 2, (y0 + y1) / 2 + slack];
  g.save(); g.globalAlpha = clamp(a); g.lineCap = 'round'; g.strokeStyle = C.ink; g.lineWidth = 3;
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(c[0], c[1], x1, y1); g.stroke();
  if (u > 0) { g.strokeStyle = C.amber; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y0);
    for (let i = 1; i <= 24 * clamp(u); i++) { const s = i / 24, q = 1 - s; g.lineTo(q * q * x0 + 2 * q * s * c[0] + s * s * x1, q * q * y0 + 2 * q * s * c[1] + s * s * y1); } g.stroke(); }
  g.restore();
}

// ---------- the phone: small in the hand, big as a card (screen space) ----------
function phoneSmall(x, y, s, a, glow = 0, rot = 0) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot);
  if (glow > 0) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, s * 3); gr.addColorStop(0, `rgba(255,236,200,${.35 * glow})`); gr.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = gr; g.fillRect(-s * 3, -s * 3, s * 6, s * 6); }
  rrect(-s * .3, -s * .5, s * .6, s, s * .08); g.fillStyle = glow > 0 ? mix(C.paper, '#FFF4DE', glow) : C.paper; g.fill();
  g.strokeStyle = C.ink; g.lineWidth = Math.max(3, s * .09); g.stroke(); g.restore();
}
// big phone card: (x, y, w, h) screen space, leader from (fx, fy); draw(x0, y0, w0, h0) paints the screen
function phoneCard(t, t0, x, y, w, h, fx, fy, draw, a0 = 1) {
  const k = easeOut(seg(t, t0, t0 + .45)), a = a0 * k; if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.strokeStyle = C.mute; g.lineWidth = 2.5; g.setLineDash([6, 9]);
  const cx = clamp(fx, x, x + w), cy = clamp(fy, y, y + h); g.beginPath(); g.moveTo(fx, fy); g.lineTo(cx, cy); g.stroke(); g.setLineDash([]);
  g.translate(x + w / 2, y + h / 2); g.scale(.9 + .1 * k, .9 + .1 * k); g.translate(-x - w / 2, -y - h / 2);
  rrect(x, y, w, h, 34); g.fillStyle = C.paper; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 6; g.stroke();
  const sx = x + 18, sy = y + 40, sw = w - 36, sh = h - 70;
  rrect(sx, sy, sw, sh, 16); g.fillStyle = mix(C.paper, C.ink, .06); g.fill();
  g.save(); rrect(sx, sy, sw, sh, 16); g.clip(); draw(sx, sy, sw, sh, a); g.restore();
  g.fillStyle = C.ink; g.beginPath(); g.arc(x + w / 2, y + 22, 5, 0, TAU); g.fill();
  g.restore();
}
// chat bubbles inside a phone screen
function bubble(x, y, w, s, mine, a, o = {}) {
  if (a <= 0) return;
  const h = 64, bx = mine ? x + w - 20 - o.bw : x + 20;
  g.save(); g.globalAlpha *= a; rrect(bx, y, o.bw, h, 24); g.fillStyle = mine ? C.ink : C.tint; g.fill(); g.restore();
  if (s) text(s, bx + 24, y + 42, { size: 30, w: 500, col: mine ? C.paper : C.ink, a });
}
function typingDots(x, y, t, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; rrect(x, y, 120, 64, 24); g.fillStyle = C.tint; g.fill();
  for (let i = 0; i < 3; i++) { const b = .5 + .5 * Math.sin(t * 7 - i * .9); g.globalAlpha = a * (.35 + .65 * b);
    g.fillStyle = C.ink; g.beginPath(); g.arc(x + 32 + i * 28, y + 32 - 5 * b, 8, 0, TAU); g.fill(); }
  g.restore();
}
// the message field: text typed so far and a blinking caret
function inputField(x, y, w, s, t, a, sendOn = 0) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; rrect(x + 14, y, w - 110, 60, 30); g.strokeStyle = C.mute; g.lineWidth = 2.5; g.stroke();
  g.fillStyle = mix(C.tint, C.ink, sendOn); g.beginPath(); g.arc(x + w - 50, y + 30, 28, 0, TAU); g.fill();
  g.strokeStyle = C.paper; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + w - 50, y + 42); g.lineTo(x + w - 50, y + 18); g.moveTo(x + w - 60, y + 28); g.lineTo(x + w - 50, y + 18); g.lineTo(x + w - 40, y + 28); g.stroke();
  g.restore();
  text(s, x + 36, y + 40, { size: 28, w: 500, col: C.ink, a });
  g.save(); g.font = '500 28px Jost'; const cw = g.measureText(s).width; g.restore();
  if (Math.sin(t * 9) > 0) { g.save(); g.globalAlpha = a; g.fillStyle = C.ink; g.fillRect(x + 38 + cw, y + 16, 3, 32); g.restore(); }
}
// letters of "I miss you" typed from t0 to t1, erased (backspace) from e0 to e1
function typed(t, s, t0, t1, e0 = 1e9, e1 = 1e9) {
  const n = Math.round(s.length * seg(t, t0, t1)), m = Math.round(s.length * seg(t, e0, e1)); return s.slice(0, Math.max(0, n - m));
}
