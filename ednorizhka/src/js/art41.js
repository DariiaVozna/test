'use strict';
/* ===== Частина 42 «Космічна подорож»: теми й космічні фони, ракета, астероїди, невагомість, «Яке число пропущено?», Комета Хвостатка ===== */
Object.assign(THEMES, {
  rocketpad: Object.assign({}, THEMES.moon, { sky: ['#0e0a30', '#24205e', '#3e3a8a'] }),
  asteroidbelt: Object.assign({}, THEMES.space, { sky: ['#0a0824', '#1e1650', '#3a2a74'] }),
  moontown: Object.assign({}, THEMES.moon, { sky: ['#14103a', '#2a2468', '#4a3e8e'] }),
  spacestation2: Object.assign({}, THEMES.station, { sky: ['#0c0c2c', '#20205a', '#383a80'] }),
  cometsky: Object.assign({}, THEMES.space, { sky: ['#160a3a', '#341a6a', '#5a2e8e'] }),
});

/* ===== Космічні фони ===== */
function spaceStars42(c, viewW, camX, t, n, seed) {
  const R = rng(seed || 4242);
  for (let i = 0; i < n; i++) {
    const depth = 0.02 + R() * 0.08, x = wrapX(R() * 1800 - camX * depth, viewW + 20) - 10, y = R() * VIEW_H * 0.85, tw = 0.5 + 0.5 * Math.sin(t * (1 + R() * 2) + i);
    c.fillStyle = `rgba(255,255,255,${0.3 + tw * 0.7})`; circ(c, x, y, 0.5 + R() * 1.3); c.fill();
    if (i % 11 === 0) sparkle(c, x, y, 1.4 + tw, ['#ffe9a8', '#bfe4ff', '#ffc4ec'][i % 3]);
  }
}
function planet42(c, x, y, r, col, col2, ring) {
  c.save();
  if (ring) { c.strokeStyle = 'rgba(255,220,170,.55)'; c.lineWidth = 4; ell(c, x, y, r * 1.8, r * 0.45, -0.25); c.save(); c.beginPath(); c.rect(x - r * 2, y - r * 2, r * 4, r * 2 - 2); c.clip(); c.stroke(); c.restore(); }
  const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, col2); g.addColorStop(1, col);
  c.fillStyle = g; circ(c, x, y, r); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; ell(c, x, y - r * 0.3, r * 0.8, r * 0.16); c.fill(); ell(c, x, y + r * 0.25, r * 0.7, r * 0.12); c.fill();
  if (ring) { c.strokeStyle = 'rgba(255,220,170,.75)'; c.lineWidth = 4; c.save(); c.beginPath(); c.rect(x - r * 2, y - 2, r * 4, r * 2); c.clip(); ell(c, x, y, r * 1.8, r * 0.45, -0.25); c.stroke(); c.restore(); }
  c.restore();
}
function earth42(c, x, y, r) {
  c.save(); c.fillStyle = '#3f8fff'; circ(c, x, y, r); c.fill(); c.clip();
  c.fillStyle = '#4cc35a'; ell(c, x - r * 0.3, y - r * 0.2, r * 0.45, r * 0.3, 0.4); c.fill(); ell(c, x + r * 0.4, y + r * 0.3, r * 0.35, r * 0.25, -0.3); c.fill();
  c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, x + r * 0.1, y - r * 0.55, r * 0.5, r * 0.1); c.fill();
  c.restore(); c.strokeStyle = 'rgba(150,200,255,.5)'; c.lineWidth = 3; circ(c, x, y, r + 2); c.stroke();
}
function bgRocketpad(c, viewW, camX, t) {
  spaceStars42(c, viewW, camX, t, 90, 11);
  earth42(c, wrapX(viewW * 0.78 - camX * 0.03, viewW + 200) - 100, 60, 30);
  hill(c, viewW, 190, 12, 0.01, 0.5, camX * 0.15, '#6a6290');
  // далекі ракети на стартових вежах
  for (let i = 0; i < 3; i++) {
    const x = wrapX(i * 330 + 120 - camX * 0.25, viewW + 360) - 180;
    c.fillStyle = '#4a4470'; c.fillRect(x - 14, 120, 6, 90); for (let k = 0; k < 6; k++) c.fillRect(x - 14, 125 + k * 15, 18, 2);
    c.fillStyle = '#f4f0ff'; c.beginPath(); c.moveTo(x + 8, 120); c.quadraticCurveTo(x + 18, 130, x + 18, 150); c.lineTo(x + 18, 196); c.lineTo(x - 2, 196); c.lineTo(x - 2, 150); c.quadraticCurveTo(x - 2, 130, x + 8, 120); c.fill();
    c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(x + 8, 120); c.quadraticCurveTo(x + 14, 126, x + 16, 136); c.lineTo(x, 136); c.quadraticCurveTo(x + 2, 126, x + 8, 120); c.fill();
    c.fillStyle = '#4cb6ff'; circ(c, x + 8, 156, 4); c.fill();
  }
  hill(c, viewW, 208, 8, 0.02, 1.7, camX * 0.4, '#8a82b0');
}
function bgAsteroids(c, viewW, camX, t) {
  spaceStars42(c, viewW, camX, t, 110, 22);
  planet42(c, wrapX(viewW * 0.3 - camX * 0.04, viewW + 260) - 130, 70, 34, '#d07a3a', '#ffc890', true);
  planet42(c, wrapX(viewW * 0.85 - camX * 0.06, viewW + 160) - 80, 150, 14, '#6a5ad8', '#b8a8ff', false);
  for (let i = 0; i < 14; i++) {
    const R = rng(900 + i), x = wrapX(R() * 1400 - camX * (0.12 + R() * 0.1), viewW + 60) - 30, y = 40 + R() * 180, r = 3 + R() * 7;
    c.fillStyle = `rgba(150,130,180,${0.35 + R() * 0.3})`; c.beginPath(); for (let k = 0; k < 7; k++) { const a = k * TAU / 7 + t * 0.2 + i, rr2 = r * (0.75 + 0.25 * Math.sin(k * 2.3 + i)); c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); c.fill();
  }
}
function bgMoontown(c, viewW, camX, t) {
  spaceStars42(c, viewW, camX, t, 80, 33);
  earth42(c, wrapX(viewW * 0.2 - camX * 0.03, viewW + 200) - 100, 56, 26);
  hill(c, viewW, 186, 16, 0.008, 0.9, camX * 0.12, '#5e5888');
  // купола місячного містечка
  for (let i = 0; i < 5; i++) {
    const x = wrapX(i * 190 + 40 - camX * 0.3, viewW + 240) - 120, r = 22 + (i % 2) * 10;
    c.fillStyle = 'rgba(190,230,255,.35)'; c.beginPath(); c.arc(x, 204, r, Math.PI, TAU); c.fill(); c.strokeStyle = 'rgba(220,245,255,.7)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = 'rgba(255,230,150,.8)'; c.fillRect(x - 4, 204 - r * 0.5, 3, 4); c.fillRect(x + 4, 204 - r * 0.5, 3, 4);
    c.strokeStyle = '#9aa0c0'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + r * 0.6, 204 - r * 0.8); c.lineTo(x + r * 0.6 + 6, 204 - r - 10); c.stroke(); c.fillStyle = '#ff5c7a'; circ(c, x + r * 0.6 + 6, 204 - r - 10, 2 + Math.sin(t * 5 + i)); c.fill();
  }
  hill(c, viewW, 210, 6, 0.02, 0.2, camX * 0.45, '#7a74a8');
}
function bgStation2(c, viewW, camX, t) {
  spaceStars42(c, viewW, camX, t, 70, 44);
  planet42(c, wrapX(viewW * 0.7 - camX * 0.04, viewW + 260) - 130, 210, 70, '#2a5ad8', '#7ab8ff', false);
  // модулі станції на задньому плані
  for (let i = 0; i < 4; i++) {
    const x = wrapX(i * 260 - camX * 0.2, viewW + 300) - 150, y = 60 + (i % 2) * 40;
    c.fillStyle = '#5a6090'; rr(c, x, y, 80, 22, 10); c.fill(); c.fillStyle = '#3a4070'; c.fillRect(x + 80, y + 8, 30, 6);
    c.fillStyle = '#4a78d0'; c.fillRect(x + 110, y - 16, 34, 38); c.strokeStyle = '#8ab0ff'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + 110 + k * 9, y - 16); c.lineTo(x + 110 + k * 9, y + 22); c.stroke(); }
    c.fillStyle = 'rgba(255,230,150,.8)'; for (let k = 0; k < 4; k++) circ(c, x + 14 + k * 18, y + 11, 3); c.fill();
  }
}
function bgCometSky(c, viewW, camX, t) {
  spaceStars42(c, viewW, camX, t, 120, 55);
  planet42(c, wrapX(viewW * 0.15 - camX * 0.03, viewW + 200) - 100, 50, 22, '#ff7ab8', '#ffd0e8', true);
  // туманність
  c.save(); for (let i = 0; i < 3; i++) { const x = wrapX(i * 400 + 200 - camX * 0.05, viewW + 400) - 200; const g = c.createRadialGradient(x, 90, 4, x, 90, 120); g.addColorStop(0, ['rgba(255,120,200,.22)', 'rgba(120,180,255,.2)', 'rgba(180,120,255,.22)'][i]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; circ(c, x, 90, 120); c.fill(); } c.restore();
  hill(c, viewW, 200, 10, 0.012, 0.4, camX * 0.2, '#4a3a7a');
}
Object.assign(BG2, { rocketpad: bgRocketpad, asteroidbelt: bgAsteroids, moontown: bgMoontown, spacestation2: bgStation2, cometsky: bgCometSky });

/* ===== Ракета й астероїди ===== */
function drawShip42(c, m, t, noPad) {
  const x = m.x, y = m.y, fly = m.state === 'fly' || m.state === 'land';
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  if (!noPad) {
    // стартовий майданчик
    c.fillStyle = '#7a7aa0'; rr(c, m.bx - 6, m.by + 16, m.w + 12, 6, 2); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; for (let k = 0; k < 4; k++) c.fillRect(m.bx - 2 + k * 12, m.by + 17, 6, 4);
  }
  if (m.x === m.bx && m.y === m.by || fly || m.state === 'landed') {
    c.save(); c.translate(x + m.w / 2, y + 9); if (fly) c.rotate(clamp(m.vy / 900, -0.25, 0.25));
    // полум'я
    if (fly) { const f = 8 + Math.sin(t * 40) * 3; c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-22, -5); c.lineTo(-22 - f - 6, 0); c.lineTo(-22, 5); c.closePath(); c.fill(); c.fillStyle = '#ff7a3d'; c.beginPath(); c.moveTo(-22, -3); c.lineTo(-22 - f, 0); c.lineTo(-22, 3); c.closePath(); c.fill(); }
    c.fillStyle = '#f4f0ff'; c.beginPath(); c.moveTo(-22, -8); c.lineTo(10, -8); c.quadraticCurveTo(24, -6, 26, 0); c.quadraticCurveTo(24, 6, 10, 8); c.lineTo(-22, 8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(-22, -8); c.lineTo(-28, -15); c.lineTo(-14, -8); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-22, 8); c.lineTo(-28, 15); c.lineTo(-14, 8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(14, -7); c.quadraticCurveTo(24, -5, 26, 0); c.quadraticCurveTo(24, 5, 14, 7); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#4cb6ff'; circ(c, 2, 0, 4); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; circ(c, 1, -1.5, 1.4); c.fill();
    c.restore();
  }
  c.restore();
}
function drawAsteroid42(c, a, t) {
  c.save(); c.translate(a.x, a.y); c.rotate(a.rot); c.lineJoin = 'round';
  c.fillStyle = a.flash > 0 ? '#ffffff' : '#9a8aac'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.beginPath(); for (let k = 0; k < 9; k++) { const an = k * TAU / 9, r = a.r * (0.82 + 0.18 * Math.sin(k * 2.7 + a.x)); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#7a6a8c'; circ(c, -a.r * 0.3, -a.r * 0.2, a.r * 0.22); c.fill(); circ(c, a.r * 0.35, a.r * 0.25, a.r * 0.16); c.fill();
  c.restore();
  if (Math.floor(t * 3 + a.x) % 4 === 0) sparkle(c, a.x + a.r * 0.5, a.y - a.r * 0.6, 1.6, '#ffe14d');
}

/* ===== Невагомість ===== */
function drawZeroG42(c, z, t) {
  const x0 = z.x0 * T, x1 = z.x1 * T, y0 = z.top * T;
  c.save();
  const g = c.createLinearGradient(0, y0, 0, VIEW_H); g.addColorStop(0, 'rgba(180,140,255,.10)'); g.addColorStop(1, 'rgba(120,180,255,.16)');
  c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, VIEW_H - y0);
  c.strokeStyle = 'rgba(200,170,255,.55)'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, VIEW_H); c.moveTo(x1, y0); c.lineTo(x1, VIEW_H); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < (x1 - x0) / 30; i++) { const R = rng(i * 7 + z.x0), x = x0 + R() * (x1 - x0), y = y0 + ((R() * VIEW_H - t * (8 + R() * 10)) % (VIEW_H - y0) + (VIEW_H - y0)) % (VIEW_H - y0); c.fillStyle = `rgba(230,210,255,${0.4 + 0.4 * Math.sin(t * 3 + i)})`; circ(c, x, y, 1.4); c.fill(); }
  // табличка «0g»
  c.fillStyle = 'rgba(255,255,255,.9)'; rr(c, x0 + 6, y0 + 8, 30, 16, 8); c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
  txt24(c, '0g', x0 + 21, y0 + 16, 10, '#6a3ad8', '#ffffff', 0.1);
  c.restore();
}
function drawHelmet42(c, P, t) {
  if (!P.zeroG && !P.ship) return;
  const x = P.x + P.w / 2 + P.dir * 6, y = P.y + 2;
  c.save(); c.strokeStyle = 'rgba(200,235,255,.85)'; c.lineWidth = 1.6; c.fillStyle = 'rgba(190,230,255,.18)';
  circ(c, x, y, 15); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, x - 6, y - 7, 4, 2.2, -0.6); c.fill();
  c.restore();
}

/* ===== «Яке число пропущено?» ===== */
function drawNumBoard42(c, q, t) {
  const o = q.opts[1], cx = o.tx * T + 12, y = 2 * T - 8, n = q.seq.length, w = n * 24 + 14, h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#8a8aa8'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 34, y); c.lineTo(cx - 26, y - 22); c.moveTo(cx + 34, y); c.lineTo(cx + 26, y - 22); c.stroke();
  c.fillStyle = '#2a2a6a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.solved ? '#e8ffe0' : '#eef0ff'); g.addColorStop(1, q.solved ? '#c8f4c0' : '#cfd4ff');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  txt24(c, 'Яке число', cx, y + 11, 11, '#2a2a6a', '#ffffff', 3);
  txt24(c, 'пропущено?', cx, y + 24, 11, '#2a2a6a', '#ffffff', 3);
  const x0 = cx - (n - 1) * 24 / 2;
  for (let i = 0; i < n; i++) {
    const v = q.seq[i], x = x0 + i * 24, yy = y + 46;
    c.fillStyle = v == null ? '#ffffff' : ['#ffd23f', '#9fe0ff', '#ffb0d8', '#b8f0a0', '#e0c8ff'][i % 5]; c.strokeStyle = v == null ? '#ff4fa3' : INK; c.lineWidth = 1.2;
    if (v == null) c.setLineDash([3, 2]);
    circ(c, x, yy, 10); c.fill(); c.stroke(); c.setLineDash([]);
    if (v == null) { if (q.solved) txt24(c, String(q.ans), x, yy + 1, 11, '#2a7a2a', '#ffffff', 0.1); else { c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); txt24(c, '?', x, yy + 1, 13, '#ff4fa3', '#ffffff', 0.1); c.globalAlpha = 1; } }
    else txt24(c, String(v), x, yy + 1, 11, INK, '#ffffff', 0.1);
  }
  c.restore();
}
function drawNumCard42(c, q, o, t) {
  const good = q.solved && o.n === q.ans, bad = q.wrongT > 0 && q.wrongTx === o.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#f0f2ff';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  txt24(c, String(o.n), x, y + T / 2 - 3, 15, INK, '#ffffff', 3);
  if (!q.solved) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}
const drawQuizBoardBase42 = drawQuizBoard;
drawQuizBoard = function (c, q, t) { if (q.kind === 'numseq') return drawNumBoard42(c, q, t); return drawQuizBoardBase42(c, q, t); };
const drawAnswerCardBase42 = drawAnswerCard;
drawAnswerCard = function (c, q, o, t) { if (q.kind === 'numseq') return drawNumCard42(c, q, o, t); return drawAnswerCardBase42(c, q, o, t); };

/* ===== Світ і поверх єдиноріжки ===== */
function drawWorld41(c, t, vis) {
  if (G.zerogs) for (const z of G.zerogs) if (z.x1 * T > G.cam - 20 && z.x0 * T < G.cam + viewW + 20) drawZeroG42(c, z, t);
  if (G.asteroids) for (const a of G.asteroids) if (!a.dead && vis(a.x)) drawAsteroid42(c, a, t);
}
const drawWorld40base42 = drawWorld40;
drawWorld40 = function (c, t, vis) { drawWorld40base42(c, t, vis); drawWorld41(c, t, vis); };
const drawMover21base42 = drawMover21;
drawMover21 = function (c, m) { if (m.ship) { drawShip42(c, m, G.t); return true; } return drawMover21base42(c, m); };
const drawOver37base42 = drawOver37;
drawOver37 = function (c, P, t) { drawOver37base42(c, P, t); drawHelmet42(c, P, t); };

/* ===== Наліпки ===== */
const drawSticker36base42 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'rocket42') { c.save(); c.rotate(-0.6); drawShip42(c, { x: -22, y: -9, w: 44, bx: -22, by: -9, state: 'fly', vy: 0 }, 0, true); c.restore(); }
  else if (k === 'planet42') planet42(c, 0, 0, 9, '#d07a3a', '#ffc890', true);
  else if (k === 'moon42') { c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(0, 0, 12, 0.4, TAU - 0.4); c.arc(5, -2, 9, TAU - 0.6, 0.6, true); c.closePath(); c.fill(); c.stroke(); sparkle(c, 9, -9, 2.4, '#ffd23f'); }
  else if (k === 'astro42') {
    c.fillStyle = '#ffffff'; rr(c, -9, -2, 18, 16, 5); c.fill(); c.stroke();
    c.fillStyle = 'rgba(190,230,255,.9)'; circ(c, 0, -7, 9); c.fill(); c.stroke(); c.fillStyle = '#3a4070'; ell(c, 1, -7, 6, 4.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, -1.5, -8.5, 2, 1.2, -0.5); c.fill();
    c.fillStyle = '#ff5c7a'; c.fillRect(-4, 3, 8, 4);
  } else if (k === 'comet42') { c.save(); c.scale(0.8, 0.8); drawCometBody42(c, 0, 'happy', -1, 0); c.restore(); }
  else drawSticker36base42(c, k);
};

/* ===== Комета Хвостатка ===== */
function drawCometBody42(c, t, mood, dir, speed) {
  c.save(); c.scale(dir || 1, 1); c.lineJoin = 'round'; c.lineCap = 'round';
  // веселковий хвіст
  const len = 20 + speed * 40;
  for (let i = 0; i < 6; i++) { c.strokeStyle = RAINBOW[i]; c.lineWidth = 3.2; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(-8, -7.5 + i * 3); c.quadraticCurveTo(-8 - len * 0.5, -10 + i * 3 + Math.sin(t * 8 + i) * 2, -8 - len, -12 + i * 4); c.stroke(); }
  c.globalAlpha = 1;
  c.strokeStyle = INK; c.lineWidth = 1.5;
  const g = c.createRadialGradient(-3, -4, 2, 0, 0, 15); g.addColorStop(0, '#fffbe0'); g.addColorStop(1, '#ffd23f');
  c.fillStyle = g; starPath(c, 0, 0, 16, 9, -0.2 + Math.sin(t * 3) * 0.05); c.fill(); c.stroke();
  if (mood === 'dizzy') { c.lineWidth = 1.1; for (const ex of [-4, 4]) { c.beginPath(); c.arc(ex, -2, 2, 0, TAU * 0.8); c.stroke(); } }
  else { c.fillStyle = INK; circ(c, -3.5, -2, 1.6); c.fill(); circ(c, 3.5, -2, 1.6); c.fill(); c.fillStyle = '#fff'; circ(c, -3, -2.6, 0.6); c.fill(); circ(c, 4, -2.6, 0.6); c.fill(); }
  c.lineWidth = 1.3; c.beginPath();
  if (mood === 'happy') c.arc(0, 2, 3, 0.2, Math.PI - 0.2); else if (mood === 'dizzy') { c.moveTo(-2, 4); c.quadraticCurveTo(0, 2, 2, 4); } else { c.moveTo(-3, 3.5); c.lineTo(3, 3); }
  c.stroke();
  c.fillStyle = 'rgba(255,120,170,.55)'; ell(c, -7, 2, 2, 1.2); c.fill(); ell(c, 7, 2, 2, 1.2); c.fill();
  c.restore();
}
function drawCometBoss(c, B, t) {
  const A = G.arena, st = B.state;
  if (st === 'warn') {
    // пунктир на висоті, де пролетить комета, і знак оклику з того боку, звідки вона з'явиться
    const y = COMET_LANES[B.lane], k = B.st / B.wdur;
    c.save(); c.strokeStyle = `rgba(255,220,90,${0.5 + 0.5 * Math.sin(t * 18)})`; c.lineWidth = 3; c.setLineDash([10, 8]); c.lineDashOffset = -t * 60 * B.side;
    c.beginPath(); c.moveTo(G.cam, y); c.lineTo(G.cam + viewW, y); c.stroke(); c.setLineDash([]);
    const sx = B.side > 0 ? G.cam + 26 : G.cam + viewW - 26;
    c.fillStyle = 'rgba(255,255,255,.92)'; circ(c, sx, y, 14 + k * 3); c.fill(); c.strokeStyle = '#ff4f7a'; c.lineWidth = 2; c.stroke();
    txt24(c, '!', sx, y + 1, 16, '#ff4f7a', '#ffffff', 0.1);
    const lab = { low: 'стрибай', mid: 'не стрибай', high: 'злазь' }[B.lane];
    c.font = '900 10px Nunito, system-ui, sans-serif'; const tw = c.measureText(lab).width + 12;
    const lx = sx + B.side * (tw / 2 + 20);
    c.fillStyle = 'rgba(255,255,255,.92)'; rr(c, lx - tw / 2, y - 22, tw, 14, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
    txt24(c, lab, lx, y - 15, 9, INK, '#ffffff', 0.1);
    c.restore();
    return;
  }
  if (st === 'wait' || st === 'intro' || st === 'rise' || st === 'happy' || B.dead || st === 'pass' || st === 'tired' || st === 'dizzy') {
    const mood = B.dead ? 'happy' : st === 'dizzy' ? 'dizzy' : 'grumpy';
    c.save(); c.translate(B.x, B.y); c.scale(1.25, 1.25); if (B.flash > 0) c.globalAlpha = 0.6;
    if (st === 'dizzy') c.rotate(Math.sin(t * 6) * 0.15);
    drawCometBody42(c, t, mood, st === 'pass' ? B.side : (B.dir || -1), st === 'pass' ? 1 : 0.2);
    c.restore();
    if (st === 'dizzy' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x + Math.cos(a) * 16, B.y - 26 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
    if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x + 10, B.y - 30 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.6); c.fill(); c.restore(); }
  }
}
