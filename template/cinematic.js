// Stickman Amar — cinematic kit (STYLE.md §6b): ONE person against ONE big force.
// Classic script, load after index.html's inline script (uses g, C, W, H, clamp, lerp, mix, mulberry).
// World for cinematic shots: X right, Y down (eye at 0, floor at Y = 1), Z away from the camera.
// A camera is { z, f, VX, VY }: dolly = change z (real parallax, pillars rush past), VY = eye line on screen.
const CINE = { f: 760, VX: 540, VY: 980 };
const NEAR = .12;
// ey = eye drop toward the floor (0 = eye 1 unit above the floor; .7 = low angle, 0.3 above it)
function cam3(z, o = {}) { return { z, f: o.f ?? CINE.f, VX: o.VX ?? CINE.VX, VY: o.VY ?? CINE.VY, ey: o.ey ?? 0 }; }
// world → screen [x, y, px per world unit]; null behind the camera
function proj(c, X, Y, Z) { const d = Z - c.z; if (d < NEAR) return null; const k = c.f / d; return [c.VX + X * k, c.VY + (Y - (c.ey || 0)) * k, k]; }

// ---------- the room: 1-point perspective ----------
// floor lines converge to the vanishing point; thin rays fill the air (burst 0–1 pushes them at an impact)
function hall(c, o = {}) {
  const a = o.a ?? 1, burst = o.burst ?? 0, far = c.z + 80;
  g.save(); g.strokeStyle = C.ink; g.lineCap = 'round';
  g.globalAlpha = a * .6; g.lineWidth = 2;
  g.beginPath();
  for (let X = -14; X <= 14.01; X += .55) { const A = proj(c, X, 1, c.z + .14), B = proj(c, X, 1, far); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); }
  g.stroke();
  // cross lines on the floor every 1.5 units: they slide toward the camera on a dolly (the sense of travel)
  g.lineWidth = 1.6;
  for (let Z = Math.ceil(c.z / 1.5) * 1.5; Z < c.z + 16; Z += 1.5) { const A = proj(c, -14, 1, Z), B = proj(c, 14, 1, Z); if (!A) continue;
    g.globalAlpha = a * .22 * clamp(1 - (Z - c.z) / 16); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); }
  // rays in the air above the floor
  const r = mulberry(7), R = Math.hypot(W, H);
  g.lineWidth = 1.8 + burst * 2;
  for (let i = 0; i < 46; i++) {
    const ang = Math.PI + r() * Math.PI, r0 = 120 + r() * 260 - burst * 80, r1 = r0 + 500 + r() * R;
    g.globalAlpha = a * (.13 + r() * .12 + burst * .45);
    g.beginPath(); g.moveTo(c.VX + Math.cos(ang) * r0, c.VY + Math.sin(ang) * r0); g.lineTo(c.VX + Math.cos(ang) * r1, c.VY + Math.sin(ang) * r1); g.stroke();
  }
  g.restore();
}

// ---------- solid mass: a pillar ----------
// pillar at (X, Z) on the floor: solid ink shaft + inner side face + stepped base + capital, engraved with paper lines.
// o.brk = { y: crack height (world Y), ang: topple angle (rad, >0 = falls outward), drop: px it slides down, seed }
function pillar(c, X, Z, o = {}) {
  const hw = o.hw ?? .15, th = o.th ?? .3, top = o.top ?? -1.9, a = o.a ?? 1;
  const d = Z - c.z; if (d < NEAR + .04 || a <= 0) return;
  const k = c.f / d, k2 = c.f / (d + th), sx = v => c.VX + v * k, sy = v => c.VY + v * k;
  const side = X < 0 ? 1 : -1, xi = X + side * hw, edge = Math.max(1, k * .007);
  const shape = () => {
    // inner side face (gives the volume)
    g.fillStyle = mix(C.ink, C.paper, .12); g.beginPath();
    g.moveTo(c.VX + xi * k, sy(top)); g.lineTo(c.VX + xi * k2, c.VY + top * k2); g.lineTo(c.VX + xi * k2, c.VY + k2); g.lineTo(c.VX + xi * k, sy(1)); g.closePath(); g.fill();
    g.fillStyle = C.ink; g.strokeStyle = C.paper; g.lineWidth = edge;
    const block = (w, y0, y1) => { g.fillRect(sx(X - w), sy(y0), (2 * w) * k, (y1 - y0) * k); g.strokeRect(sx(X - w), sy(y0), (2 * w) * k, (y1 - y0) * k); };
    g.fillRect(sx(X - hw), sy(top), 2 * hw * k, (1 - top) * k);
    block(hw * 1.45, .9, 1); block(hw * 1.22, .82, .9);           // base steps
    block(hw * 1.45, top, top + .09); block(hw * 1.2, top + .09, top + .16);   // capital
    g.globalAlpha *= .22; g.beginPath();                           // fluting
    for (const f of [-.45, 0, .45]) { g.moveTo(sx(X + hw * f), sy(top + .2)); g.lineTo(sx(X + hw * f), sy(.8)); }
    g.stroke();
  };
  g.save(); g.globalAlpha *= a;
  const bl = clamp((1.4 - d) * 12, 0, 14); if (bl > .5) g.filter = `blur(${bl.toFixed(1)}px)`;   // passing the lens: out of focus
  const b = o.brk;
  if (!b) { shape(); g.restore(); return; }
  // broken: a jagged crack across the shaft; the part above topples outward about its outer edge
  const r = mulberry(b.seed ?? 3), yc = sy(b.y), x0 = sx(X - hw * 1.6) - 4, x1 = sx(X + hw * 1.6) + 4, J = [];
  for (let i = 0; i <= 6; i++) J.push([lerp(x0, x1, i / 6), yc + (r() - .5) * k * .16]);
  const clipBelow = () => { g.beginPath(); g.moveTo(-4000, yc); J.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(4000, yc); g.lineTo(4000, 4000); g.lineTo(-4000, 4000); g.closePath(); g.clip(); };
  const clipAbove = () => { g.beginPath(); g.moveTo(-4000, yc); J.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(4000, yc); g.lineTo(4000, -4000); g.lineTo(-4000, -4000); g.closePath(); g.clip(); };
  g.save(); clipBelow(); shape(); g.restore();
  const px = side > 0 ? sx(X - hw) : sx(X + hw);                  // outer edge = pivot
  g.save(); g.translate(px, yc + (b.drop || 0)); g.rotate(-side * (b.ang || 0)); g.translate(-px, -yc); clipAbove(); shape(); g.restore();
  g.restore();
}

// ---------- the ornate frame (a label someone hangs on you) ----------
// screen rect, bar thickness t; inside stays open. blur px for a frame passing the lens.
function ornateFrame(x0, y0, x1, y1, t, a = 1, blur = 0) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; if (blur > .3) g.filter = `blur(${blur.toFixed(1)}px)`;
  g.fillStyle = C.ink; g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.rect(x0 + t, y0 + t, x1 - x0 - 2 * t, y1 - y0 - 2 * t); g.fill('evenodd');
  g.strokeStyle = C.paper; g.lineCap = 'round';
  for (const [f, lw, al] of [[.18, Math.max(1, t * .05), .8], [.5, Math.max(1, t * .1), .45], [.82, Math.max(1, t * .05), .8]]) {
    g.globalAlpha = a * al; g.lineWidth = lw; const i = t * f; g.strokeRect(x0 + i, y0 + i, x1 - x0 - 2 * i, y1 - y0 - 2 * i);
  }
  // beads along the middle of the bars
  g.globalAlpha = a * .55; g.fillStyle = C.paper; const step = Math.max(8, t * 1.1), rb = Math.max(1, t * .1);
  const bead = (x, y) => { g.beginPath(); g.arc(x, y, rb, 0, Math.PI * 2); g.fill(); };
  for (let x = x0 + t; x < x1 - t; x += step) { bead(x, y0 + t / 2); bead(x, y1 - t / 2); }
  for (let y = y0 + t; y < y1 - t; y += step) { bead(x0 + t / 2, y); bead(x1 - t / 2, y); }
  // corner rosettes
  g.globalAlpha = a; g.lineWidth = Math.max(1, t * .07);
  for (const [cx, cy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) {
    g.fillStyle = C.ink; g.beginPath(); g.arc(cx, cy, t * .95, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx, cy, t * .6, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(cx, cy, t * .25, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
}
// the same frame standing in the world: X ± hw, Y from yTop to yBot, at depth Z; bar thickness tw (world)
function ornateFrame3(c, X, Z, hw, yTop, yBot, tw, a = 1, blurFrom = 0) {
  const A = proj(c, X - hw, yTop, Z), B = proj(c, X + hw, yBot, Z); if (!A) return;
  const d = Z - c.z, blur = blurFrom > 0 ? clamp((blurFrom - d) * 30, 0, 16) : 0;
  ornateFrame(A[0], A[1], B[0], B[1], tw * A[2], a, blur);
}

// ---------- the big force: a gavel (red = people's judgement, the worry) ----------
// (hx, hy) = head centre, ang = rotation (0 = handle to the right), L = head length (px)
function gavelLocal(L) { return { D: L * .56, rim: L * .12, hl: L * 2.9, hw: L * .12 }; }
function gavel(hx, hy, ang, L, a = 1, col = C.red) {
  if (a <= 0) return;
  const { D, rim, hl, hw } = gavelLocal(L), dk = mix(col, C.ink, .32);
  g.save(); g.globalAlpha *= a; g.translate(hx, hy); g.rotate(ang); g.lineJoin = 'round';
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.stroke(); };
  g.fillStyle = col; g.strokeStyle = dk; g.lineWidth = Math.max(2, L * .018);
  rr(D * .45, -hw / 2, hl, hw, hw / 2);                                   // handle
  rr(D * .45 + hl - hw * .6, -hw * .75, hw * 1.4, hw * 1.5, hw * .5);     // end cap
  rr(D * .38, -hw * .85, hw * 1.1, hw * 1.7, hw * .3);                    // collar
  rr(-D / 2, -L / 2 + rim * .6, D, L - rim * 1.2, D * .12);               // head barrel
  for (const s of [-1, 1]) {                                              // striking faces + rims
    rr(-D * .56, s > 0 ? L / 2 - rim : -L / 2, D * 1.12, rim, rim * .35);
    rr(-D * .5, s > 0 ? L / 2 - rim * 1.9 : -L / 2 + rim, D, rim * .9, rim * .2);
  }
  g.beginPath(); for (const f of [-.12, 0, .12]) { g.moveTo(-D / 2, f * L); g.lineTo(D / 2, f * L); } g.stroke();   // bands
  g.restore();
}
// a gavel that swings about its handle end and lands its face on (ix, iy):
// phi = swing angle (0 = landed, >0 = raised); angHit = tilt at the hit (handle up-right ≈ -.45)
function gavelSwing(ix, iy, L, phi, angHit = -.45, a = 1) {
  const { hl, rim } = gavelLocal(L), D = gavelLocal(L).D, rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)];
  const off = rot([0, L / 2], angHit), H = [ix - off[0], iy - off[1]];
  const e = rot([D * .45 + hl, 0], angHit), P = [H[0] + e[0], H[1] + e[1]];
  const v = rot([H[0] - P[0], H[1] - P[1]], phi);
  gavel(P[0] + v[0], P[1] + v[1], angHit + phi, L, a);
}

// ---------- impact ----------
const hitStop = (t, tHit, d = .07) => (t >= tHit && t < tHit + d) ? tHit : t;   // freeze a few frames on contact
function shakeAt(t, tHit, amp = 26) { const u = t - tHit; if (u < 0 || u > 1.2) return [0, 0]; const e = amp * Math.exp(-u * 6); return [e * Math.sin(u * 71), e * Math.sin(u * 53 + 1)]; }
// radial speed lines + a paper flash from the impact point (screen space)
function burst(t, tHit, x, y, a = 1, col = C.ink) {
  const u = clamp((t - tHit) / .45); if (u <= 0 || u >= 1) return;
  const r = mulberry(21), e = 1 - Math.pow(1 - u, 3);
  g.save(); g.globalAlpha = a * .7 * (1 - u); const gr = g.createRadialGradient(x, y, 0, x, y, 420 * e + 1);
  gr.addColorStop(0, C.paper); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - 500, y - 500, 1000, 1000);
  g.globalAlpha = a * (1 - u); g.strokeStyle = col; g.lineCap = 'round';
  for (let i = 0; i < 28; i++) {
    const ang = r() * Math.PI * 2, r0 = 90 + 380 * e + r() * 60, r1 = r0 + 120 + r() * 380 * (1 - u * .5);
    g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0); g.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1); g.stroke();
  }
  g.restore();
}
// debris in the world: pieces fly from the impact, fall, land on the floor and stay (consistent across cuts)
// spec = { n, at: [X, Y, Z], spread: [sx, sy, sz], speed, size: [min, max], long: elongation, seed }
function makeShards(spec) {
  const r = mulberry(spec.seed ?? 5), out = [];
  for (let i = 0; i < spec.n; i++) {
    const p = spec.at.map((v, j) => v + (r() - .5) * 2 * (spec.spread?.[j] ?? .1));
    const ang = r() * Math.PI * 2, sp = (spec.speed ?? 2) * (.4 + r() * .8);
    const v = [Math.cos(ang) * sp, -(1.2 + r() * 2.6) * (spec.up ?? 1), Math.sin(ang) * sp * (spec.zk ?? .6)];
    const s = lerp(spec.size?.[0] ?? .03, spec.size?.[1] ?? .09, r() ** 1.6), el = 1 + r() * (spec.long ?? .6);
    const pts = []; const n = 4 + Math.floor(r() * 2); for (let j = 0; j < n; j++) { const q = j / n * Math.PI * 2 + (r() - .5) * .6, rad = .6 + r() * .5; pts.push([Math.cos(q) * rad * el, Math.sin(q) * rad]); }
    out.push({ p, v, s, pts, spin: (r() - .5) * 14, rot0: r() * 6.3 });
  }
  return out;
}
function shardPos(sh, u) {   // u = s since impact; gravity 9, floor at Y = 1, friction after landing
  const G = 9, yl = 1 - sh.s * .35, [px, py, pz] = sh.p, [vx, vy, vz] = sh.v;
  const tl = (-vy + Math.sqrt(vy * vy + 2 * G * Math.max(0, yl - py))) / G;
  if (u < tl) return [px + vx * u, py + vy * u + .5 * G * u * u, pz + vz * u, sh.rot0 + sh.spin * u];
  const k = 4, s = (1 - Math.exp(-k * (u - tl))) / k * .35;
  return [px + vx * (tl + s), yl, pz + vz * (tl + s), sh.rot0 + sh.spin * (tl + s * .5)];
}
function drawShard(c, sh, u, a = 1, col = C.ink, edge = C.paper) {
  if (u < 0) return; const [X, Y, Z, rt] = shardPos(sh, u), P = proj(c, X, Y, Z); if (!P) return;
  const s = sh.s * P[2];
  g.save(); g.globalAlpha *= a; g.translate(P[0], P[1]); g.rotate(rt); g.fillStyle = col; g.strokeStyle = edge; g.lineWidth = Math.max(.8, s * .06);
  g.beginPath(); sh.pts.forEach((q, i) => i ? g.lineTo(q[0] * s, q[1] * s) : g.moveTo(q[0] * s, q[1] * s)); g.closePath(); g.fill(); g.stroke(); g.restore();
}
const shardZ = (sh, u) => shardPos(sh, Math.max(0, u))[2];
// floor cracks from (X0, Z0): jagged lines that run out in .3 s
function makeCracks(X0, Z0, n = 8, seed = 9) {
  const r = mulberry(seed), out = [];
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2 + (r() - .5) * .5, L = .5 + r() * 1.2, P = [[X0, Z0]];
    for (let j = 1; j <= 7; j++) { const q = ang + (r() - .5) * .7, l = L * j / 7; P.push([X0 + Math.cos(q) * l, Z0 + Math.sin(q) * l * .7]); }
    out.push(P); }
  return out;
}
function drawCracks(c, cracks, k, a = 1) {
  if (k <= 0) return;
  g.save(); g.globalAlpha *= a; g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const P of cracks) { const n = Math.max(1, Math.round(P.length * k)); g.beginPath(); let started = false;
    for (let i = 0; i < n; i++) { const S = proj(c, P[i][0], 1, P[i][1]); if (!S) continue; g.lineWidth = Math.max(1.2, S[2] * .006); started ? g.lineTo(S[0], S[1]) : g.moveTo(S[0], S[1]); started = true; }
    g.stroke(); }
  g.restore();
}
// dust: soft puffs that rise and spread from the floor at the impact, then settle
function dust(c, X0, Z0, u, a = 1) {
  if (u < 0 || u > 2.2) return; const r = mulberry(13), e = 1 - Math.pow(1 - clamp(u / 2.2), 2);
  g.save();
  for (let i = 0; i < 12; i++) {
    const X = X0 + (r() - .5) * 1.6 * (.3 + e), Z = Z0 + (r() - .5) * .6, Y = 1 - .15 - r() * .35 * e, P = proj(c, X, Y, Z); if (!P) continue;
    const rad = (.12 + .4 * e) * P[2] * (.6 + r() * .6);
    g.globalAlpha = a * .32 * (1 - clamp(u / 2.2));
    const gr = g.createRadialGradient(P[0], P[1], 0, P[0], P[1], rad); gr.addColorStop(0, C.mute); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(P[0] - rad, P[1] - rad, rad * 2, rad * 2);
  }
  g.restore();
}

// type over solid masses: a paper knockout stroke behind the ink fill (screen space)
function cineText(s, x, y, size, a = 1, col = C.ink) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = clamp(a); g.font = `600 ${size}px Jost`; g.letterSpacing = '-2px'; g.lineJoin = 'round';
  g.strokeStyle = C.paper; g.lineWidth = size * .2; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y);
  const w = g.measureText(s).width; g.restore(); return w;
}

// ---------- a wall of water (the sea split: 26:63) ----------
// inner face at X = s·x from the floor up to `top`; everything beyond it to the screen edge is water.
// lean 0–1 = the wall curls in over the path (1 = past the centre); wob = tremble before it falls
const WATER = () => '#1A2C47';   // deep sea navy, fixed in every mood
function waterWall(c, s, t, o = {}) {
  const Xin = o.x ?? 1.5, lean = o.lean ?? 0, wob = o.wob ?? 0, top0 = o.top ?? -4, a = o.a ?? 1, N = 34, z0 = c.z + .25, zf = c.z + 60;
  // lean: the crest moves over the path and drops; at 1 both walls meet on the floor
  const Xt = s * lerp(Xin, -.05, Math.pow(lean, .8)), topY = lerp(top0, 1.02, Math.pow(lean, 1.8));
  const wave = (z, k = 1) => (.08 * Math.sin(z * 1.7 + t * 2.2) + .04 * Math.sin(z * 4.3 - t * 3.1)) * k + wob * .06 * Math.sin(t * 31 + z);
  const T = [], B = [];
  for (let i = 0; i <= N; i++) { const z = z0 + (zf - z0) * (i / N) ** 2;
    T.push(proj(c, Xt + s * wave(z, .7), topY + wave(z + 1.7), z)); B.push(proj(c, s * Xin * (1 - lean * .2), 1, z)); }
  const ex = s < 0 ? -300 : W + 300;
  g.save(); g.globalAlpha *= a;
  // the mass beyond the face (deep); as it closes (lean) it also covers the sky above its half
  const cl = Math.pow(lean, 1.5), endX = lerp(ex, T[N][0], cl), endY = lerp(T[N][1], -300, cl);
  g.fillStyle = WATER(); g.beginPath(); g.moveTo(ex, -300); T.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(endX, endY); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(ex, -300); T.forEach(p => g.lineTo(p[0], p[1])); for (let i = N; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.lineTo(ex, H + 300); g.closePath(); g.fill();
  // the face (glassy): lit and misty far away (near the vanishing point), deep near the lens
  const vy = c.VY - (c.ey || 0) * 0, fg = g.createRadialGradient(c.VX, vy, 0, c.VX, vy, 1100);
  fg.addColorStop(0, '#7FA3C8'); fg.addColorStop(.35, '#3F6893'); fg.addColorStop(1, WATER());
  g.fillStyle = fg; g.beginPath(); T.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath(); g.fill();
  // currents on the face: wavy lines that converge to the far end
  g.strokeStyle = '#EDF2F7'; g.lineCap = 'round';
  for (const f of [.1, .22, .34, .46, .58, .7, .82]) {
    g.globalAlpha = a * (.12 + .2 * f); g.lineWidth = 1.5 + 2 * f; g.beginPath();
    for (let i = 0; i <= N; i++) { const z = z0 + (zf - z0) * (i / N) ** 2, X = lerp(s * Xin, Xt, f), Y = lerp(1, topY, f) + wave(z * 1.3 + f * 7) * .9, P = proj(c, X, Y, z); i ? g.lineTo(P[0], P[1]) : g.moveTo(P[0], P[1]); }
    g.stroke(); }
  // foam: a bright crest line + curls, spray dots
  g.globalAlpha = a * .9; g.lineWidth = 5; g.beginPath(); T.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
  g.lineWidth = 3; g.globalAlpha = a * .7;
  for (let i = 1; i < N - 6; i++) { const p = T[i], r = Math.max(3, p[2] * .07); g.beginPath(); g.arc(p[0] + s * r * .5, p[1] + r * .5, r, s < 0 ? Math.PI : -Math.PI * .1, s < 0 ? Math.PI * 2.1 : Math.PI); g.stroke(); }
  g.fillStyle = '#EDF2F7'; const r = mulberry(s < 0 ? 61 : 62);
  for (let i = 0; i < 40; i++) { const k = Math.floor(r() * (N - 6)), p = T[k], rr = Math.max(1.5, p[2] * .02 * (.5 + r())); g.globalAlpha = a * .6 * r();
    g.beginPath(); g.arc(p[0] + (r() - .5) * p[2] * .3, p[1] - r() * p[2] * .25 + Math.sin(t * 3 + i) * 3, rr, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
// the crown (what he held): zigzag band, amber, ink outline; rot rad; grey 0–1 = lets go of its pull
function crown(x, y, w, rot = 0, a = 1, grey = 0) {
  if (a <= 0) return; const h = w * .62, col = mix(C.amber, '#8D93A5', grey);
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
  g.fillStyle = col; g.strokeStyle = '#24242C'; g.lineWidth = Math.max(2, w * .07);
  g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(-w / 2, -h * .55); g.lineTo(-w * .27, -h * .25); g.lineTo(0, -h); g.lineTo(w * .27, -h * .25); g.lineTo(w / 2, -h * .55); g.lineTo(w / 2, 0); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.rect(-w / 2, -h * .02, w, h * .22); g.fill(); g.stroke();
  for (const [bx, by] of [[-w / 2, -h * .55], [0, -h], [w / 2, -h * .55]]) { g.beginPath(); g.arc(bx, by, w * .07, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.restore();
}
