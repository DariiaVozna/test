'use strict';
/* ===== Частина 44 «Пустеля пірамід»: теми й фони, зибучий пісок, піщана буря, «Скільки монет?», Сфінкс Загадко ===== */
Object.assign(THEMES, {
  dunes: Object.assign({}, THEMES.desert),
  oasis: Object.assign({}, THEMES.desert, { sky: ['#9ad8ff', '#d4f0ff', '#fff2d0'] }),
  sandstorm: Object.assign({}, THEMES.desert, { sky: ['#e8b870', '#f2d098', '#f8e4c0'] }),
  pyramidin: Object.assign({}, THEMES.temple, { sky: ['#2a1a0e', '#3e2814', '#54381c'] }),
  sphinxgate: Object.assign({}, THEMES.desert, { sky: ['#ff9a6a', '#ffc98a', '#ffe8b8'], block: 'sandbrick' }),
});

/* ===== Фони пустелі ===== */
function pyr44(c, x, base, w, h, col, sh) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w, base); c.lineTo(x, base - h); c.lineTo(x + w, base); c.closePath(); c.fill();
  c.fillStyle = sh; c.beginPath(); c.moveTo(x, base - h); c.lineTo(x + w, base); c.lineTo(x + w * 0.22, base); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,70,20,.18)'; c.lineWidth = 1; for (let k = 1; k < 6; k++) { const y = base - h * k / 6, hw = w * (1 - k / 6); c.beginPath(); c.moveTo(x - hw, y); c.lineTo(x + hw, y); c.stroke(); }
}
function palm44(c, x, base, h, t) {
  c.save(); c.strokeStyle = '#a8743f'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x + 8, base - h * 0.5, x + 4, base - h); c.stroke();
  c.strokeStyle = 'rgba(80,50,20,.35)'; c.lineWidth = 1; for (let k = 1; k < 7; k++) { const y = base - h * k / 7; c.beginPath(); c.moveTo(x - 2 + k * 0.8, y); c.lineTo(x + 4 + k * 0.8, y - 2); c.stroke(); }
  c.strokeStyle = '#3fa860'; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(t * 1.2 + i) * 0.05, L = h * 0.42; c.beginPath(); c.moveTo(x + 4, base - h); c.quadraticCurveTo(x + 4 + Math.cos(a) * L * 0.6, base - h + Math.sin(a) * L * 0.6 - 6, x + 4 + Math.cos(a) * L, base - h + Math.sin(a) * L + 10); c.stroke(); }
  c.fillStyle = '#8a5a30'; circ(c, x + 2, base - h + 4, 3); c.fill(); circ(c, x + 7, base - h + 5, 3); c.fill();
  c.restore();
}
function sun44(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(0.35, col); g.addColorStop(1, 'rgba(255,240,180,0)');
  c.fillStyle = g; circ(c, x, y, r); c.fill();
}
function bgDunes(c, viewW, camX, t) {
  sun44(c, viewW * 0.72, 56, 76, 'rgba(255,240,180,.85)');
  const span = 420;
  for (let i = -1; i < viewW / span + 2; i++) { const wx = i * span + wrapX(-camX * 0.08, span); pyr44(c, wx, 196, 96, 118, '#f0c27a', '#d9a35e'); pyr44(c, wx + 150, 196, 64, 78, '#f3ca86', '#dcaa66'); pyr44(c, wx + 240, 196, 40, 48, '#f5d090', '#e0b070'); }
  hill(c, viewW, 194, 14, 0.012, 0.4, camX * 0.2, '#f5cf8a');
  for (let i = 0; i < 3; i++) { const x = wrapX(i * 330 + 120 - camX * 0.25 + t * 6, viewW + 200) - 100; camelSil44(c, x, 186, 0.8); }
  hill(c, viewW, 214, 9, 0.02, 2.2, camX * 0.45, '#eebd73');
}
function camelSil44(c, x, base, s) {
  c.save(); c.translate(x, base); c.scale(s, s); c.fillStyle = 'rgba(160,100,50,.55)';
  c.beginPath(); c.ellipse(0, -18, 16, 8, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(-4, -24, 6, Math.PI, TAU); c.fill(); c.beginPath(); c.arc(7, -24, 5, Math.PI, TAU); c.fill();
  c.fillRect(-12, -14, 3, 14); c.fillRect(-5, -14, 3, 14); c.fillRect(6, -14, 3, 14); c.fillRect(12, -14, 3, 14);
  c.beginPath(); c.moveTo(14, -20); c.quadraticCurveTo(24, -26, 22, -36); c.lineTo(28, -36); c.lineTo(26, -32); c.quadraticCurveTo(28, -24, 16, -15); c.closePath(); c.fill();
  c.restore();
}
function bgOasis(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 260 - camX * 0.06 + t * 4, viewW + 300) - 150; puffCloud(c, x, 30 + (i % 2) * 20, 0.85, 'rgba(255,255,255,.95)'); }
  const span = 520;
  for (let i = -1; i < viewW / span + 2; i++) { const wx = i * span + wrapX(-camX * 0.08, span); pyr44(c, wx + 60, 190, 70, 84, '#f0c890', '#dcae70'); }
  hill(c, viewW, 190, 10, 0.012, 0.9, camX * 0.18, '#f2d494');
  const off = camX * 0.3;
  for (let i = 0; i < 3; i++) {
    const x = wrapX(i * 360 + 80 - off, viewW + 380) - 190;
    c.fillStyle = '#5ac0e8'; ell(c, x + 70, 204, 80, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; ell(c, x + 50, 202, 26, 2); c.fill();
    palm44(c, x, 206, 70, t); palm44(c, x + 30, 206, 54, t + 1); palm44(c, x + 140, 206, 62, t + 2);
  }
  hill(c, viewW, 216, 8, 0.02, 1.7, camX * 0.45, '#eebd73');
}
function bgSandstorm(c, viewW, camX, t) {
  sun44(c, viewW * 0.3, 60, 60, 'rgba(255,230,170,.6)');
  const span = 400;
  for (let i = -1; i < viewW / span + 2; i++) { const wx = i * span + wrapX(-camX * 0.08, span); pyr44(c, wx + 100, 194, 80, 96, 'rgba(220,160,90,.55)', 'rgba(190,130,70,.5)'); }
  hill(c, viewW, 196, 14, 0.012, 1.4, camX * 0.2, '#e8be7c');
  // хмари пилу пливуть справа наліво
  for (let i = 0; i < 7; i++) { const x = wrapX(i * 160 - camX * 0.3 - t * 60, viewW + 260) - 130; puffCloud(c, x, 90 + (i % 3) * 36, 1.2, 'rgba(230,180,110,.35)'); }
  hill(c, viewW, 216, 9, 0.02, 0.3, camX * 0.45, '#e6b468');
}
function bgPyramidIn(c, viewW, camX, t) {
  const off = camX * 0.35;
  c.fillStyle = '#5a3c1e'; c.fillRect(0, 0, viewW + 1, 240);
  for (let y = 0; y < 240; y += 18) { const sh = (y / 18) % 2 ? 22 : 0; c.strokeStyle = 'rgba(30,18,8,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, y); c.lineTo(viewW, y); c.stroke(); for (let x = -((off + sh) % 44); x < viewW; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 18); c.stroke(); } }
  // ієрогліфи на стінах
  for (let i = 0; i < 8; i++) {
    const x = wrapX(i * 140 + 50 - off, viewW + 160) - 80;
    c.save(); c.strokeStyle = 'rgba(255,210,130,.35)'; c.fillStyle = 'rgba(255,210,130,.35)'; c.lineWidth = 2; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const y = 70 + k * 34, kind = (i + k) % 4;
      if (kind === 0) { circ(c, x, y, 6); c.stroke(); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y + 16); c.moveTo(x - 6, y + 10); c.lineTo(x + 6, y + 10); c.stroke(); }
      else if (kind === 1) { ell(c, x, y + 6, 9, 5); c.stroke(); circ(c, x, y + 6, 2.4); c.fill(); }
      else if (kind === 2) { c.beginPath(); c.moveTo(x - 8, y + 14); c.quadraticCurveTo(x - 2, y - 4, x + 8, y + 4); c.stroke(); circ(c, x + 7, y + 2, 2.4); c.fill(); }
      else { c.beginPath(); c.moveTo(x - 7, y + 14); c.lineTo(x, y); c.lineTo(x + 7, y + 14); c.closePath(); c.stroke(); }
    }
    c.restore();
  }
}
function bgSphinxGate(c, viewW, camX, t) {
  sun44(c, viewW * 0.66, 92, 90, 'rgba(255,200,120,.8)');
  const span = 520;
  for (let i = -1; i < viewW / span + 2; i++) { const wx = i * span + wrapX(-camX * 0.08, span); pyr44(c, wx + 40, 198, 120, 140, '#e8a870', '#c88850'); pyr44(c, wx + 230, 198, 80, 96, '#eeb47c', '#d0925a'); }
  hill(c, viewW, 200, 10, 0.012, 2, camX * 0.2, '#f0c080');
  const off = camX * 0.4;
  for (let i = 0; i < 6; i++) {
    const x = wrapX(i * 170 + 30 - off, viewW + 200) - 100;
    c.fillStyle = '#e8c890'; c.fillRect(x - 9, 120, 18, 96); c.fillStyle = '#d0ac70'; c.fillRect(x + 3, 120, 6, 96);
    c.fillStyle = '#f0d4a0'; c.fillRect(x - 13, 112, 26, 9); c.fillRect(x - 13, 212, 26, 6);
    c.strokeStyle = 'rgba(140,90,40,.4)'; c.lineWidth = 1; for (let y = 134; y < 210; y += 16) { c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.stroke(); }
  }
}
Object.assign(BG2, { dunes: bgDunes, oasis: bgOasis, sandstorm: bgSandstorm, pyramidin: bgPyramidIn, sphinxgate: bgSphinxGate });

/* ===== Зибучий пісок ===== */
function drawQsand44(c, z, t) {
  const x0 = z.x0 * T, x1 = z.x1 * T, y = 10 * T + 2;
  c.save();
  const g = c.createLinearGradient(0, y, 0, VIEW_H); g.addColorStop(0, '#e9bd72'); g.addColorStop(1, '#c8924a');
  c.fillStyle = g; c.fillRect(x0, y, x1 - x0, VIEW_H - y + 30);
  // хвилясті кола, що повільно затягують
  c.strokeStyle = 'rgba(150,95,40,.45)'; c.lineWidth = 1.4;
  for (let x = x0 + 18; x < x1 - 10; x += 34) { const k = (t * 0.6 + x * 0.01) % 1; c.globalAlpha = 1 - k; ell(c, x, y + 10, 4 + k * 12, 1.5 + k * 3); c.stroke(); }
  c.globalAlpha = 1;
  c.fillStyle = '#f6d698'; c.beginPath(); c.moveTo(x0, y); for (let x = x0; x <= x1; x += 6) c.lineTo(x, y - 1.5 + Math.sin(x * 0.2 + t * 2) * 1.5); c.lineTo(x1, y + 3); c.lineTo(x0, y + 3); c.closePath(); c.fill();
  c.restore();
}
function drawSandFront44(c, P, t) {
  if (!P.inSand) return;
  const y = 10 * T + 2, x0 = Math.max(P.inSand.x0 * T, P.x - 8), x1 = Math.min(P.inSand.x1 * T, P.x + P.w + 8);
  const g = c.createLinearGradient(0, y, 0, VIEW_H); g.addColorStop(0, '#e9bd72'); g.addColorStop(1, '#c8924a');
  c.save(); c.fillStyle = g; c.fillRect(x0, y + 2, x1 - x0, VIEW_H - y + 30);
  c.fillStyle = '#f6d698'; c.beginPath(); c.moveTo(x0, y + 3); for (let x = x0; x <= x1; x += 4) c.lineTo(x, y + 1 - Math.sin((x - x0) / (x1 - x0) * Math.PI) * 4); c.lineTo(x1, y + 3); c.closePath(); c.fill();
  c.restore();
}

/* ===== Піщана буря ===== */
function drawStormOver44(c, P, t) {
  if (!G.sstorms || !G.sstorms.length) return;
  const z = stormAt(P) || G.sstorms.find(q => P.x + P.w / 2 > q.x0 * T - 6 * T && P.x + P.w / 2 < q.x0 * T); if (!z) return;
  const ph = stormPhase(z), inZ = stormAt(P) === z;
  if (ph === 'gust' && inZ) { c.save(); c.fillStyle = 'rgba(220,160,80,.22)'; c.fillRect(G.cam - 10, 0, viewW + 20, VIEW_H); c.restore(); }
  if (ph !== 'calm') {
    const x = G.cam + viewW / 2, y = 50, a = ph === 'warn' ? 0.6 + 0.4 * Math.sin(t * 12) : 1;
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,245,225,.92)'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, x - 50, y - 13, 100, 26, 13); c.fill(); c.stroke();
    c.strokeStyle = '#c8924a'; c.lineWidth = 2; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const yy = y - 6 + k * 6, s = Math.sin(t * 8 + k) * 2; c.beginPath(); c.moveTo(x - 40 + s, yy); c.quadraticCurveTo(x - 30, yy - 4, x - 22 + s, yy); c.stroke(); }
    txt24(c, ph === 'warn' ? 'Буря!' : 'Ховайся!', x + 10, y, 12, '#8a4a1a', '#ffffff', 3);
    c.restore();
    if (inZ && ph === 'gust' && sheltered(P)) { c.save(); c.globalAlpha = 0.8; txt24(c, '✓', P.x + P.w / 2, P.y - 26, 14, '#4cc35a', '#ffffff', 3); c.restore(); }
  }
}

/* ===== «Скільки монет?» ===== */
function coin44(c, x, y, n, s) {
  const r = (n >= 5 ? 11 : n === 2 ? 10 : 9) * (s || 1);
  c.save(); c.strokeStyle = INK; c.lineWidth = 1.2;
  c.fillStyle = n >= 5 ? '#e0e4ea' : '#ffd23f'; circ(c, x, y, r); c.fill(); c.stroke();
  c.strokeStyle = n >= 5 ? '#a8b0bc' : '#d9a020'; c.lineWidth = 1; circ(c, x, y, r - 2.6); c.stroke();
  txt24(c, String(n), x, y + 0.5, 10 * (s || 1), n >= 5 ? '#4a5260' : '#8a5a00', '#ffffff', 0.1);
  c.restore();
}
function drawCoinBoard44(c, q, t) {
  const o = q.opts[1], cx = o.tx * T + 12, y = 2 * T - 8, n = q.coins.length, w = Math.max(96, n * 30 + 20), h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#a8743f'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 34, y); c.lineTo(cx - 26, y - 22); c.moveTo(cx + 34, y); c.lineTo(cx + 26, y - 22); c.stroke();
  c.fillStyle = '#8a5a2a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.solved ? '#e8ffe0' : '#fff6e0'); g.addColorStop(1, q.solved ? '#c8f4c0' : '#f4dcaa');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  txt24(c, 'Скільки гривень?', cx, y + 11, 11, '#6a3a10', '#ffffff', 3);
  const x0 = cx - (n - 1) * 30 / 2;
  for (let i = 0; i < n; i++) { const x = x0 + i * 30; coin44(c, x, y + 36 + Math.sin(t * 3 + i) * 1.2, q.coins[i], 1); if (i < n - 1) txt24(c, '+', x + 15, y + 36, 11, '#6a3a10', '#ffffff', 0.1); }
  txt24(c, q.solved ? '= ' + q.ans : '= ?', cx, y + 54, 11, q.solved ? '#2a7a2a' : '#ff4fa3', '#ffffff', 2);
  c.restore();
}
function drawCoinCard44(c, q, o, t) {
  const good = q.solved && o.n === q.ans, bad = q.wrongT > 0 && q.wrongTx === o.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#fff4dc';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  txt24(c, String(o.n), x, y + T / 2 - 3, 15, INK, '#ffffff', 3);
  if (!q.solved) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}
const drawQuizBoardBase44 = drawQuizBoard;
drawQuizBoard = function (c, q, t) { if (q.kind === 'coins') return drawCoinBoard44(c, q, t); return drawQuizBoardBase44(c, q, t); };
const drawAnswerCardBase44 = drawAnswerCard;
drawAnswerCard = function (c, q, o, t) { if (q.kind === 'coins') return drawCoinCard44(c, q, o, t); return drawAnswerCardBase44(c, q, o, t); };

/* ===== Світ і поверх єдиноріжки ===== */
function drawWorld43(c, t, vis) {
  if (G.qsands) for (const z of G.qsands) if (vis(z.x0 * T, (z.x1 - z.x0) * T + 40)) drawQsand44(c, z, t);
  const B = G.boss;
  if (B && B.kind === 'sphinx' && B.blocks) for (const o of B.blocks) drawRiddleBlock44(c, B, o, t);
}
const drawWorld42base44 = drawWorld42;
drawWorld42 = function (c, t, vis) { drawWorld42base44(c, t, vis); drawWorld43(c, t, vis); };
const drawOver37base44 = drawOver37;
drawOver37 = function (c, P, t) { drawOver37base44(c, P, t); drawSandFront44(c, P, t); drawStormOver44(c, P, t); };

/* ===== Наліпки ===== */
const drawSticker36base44 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'camel44') {
    c.fillStyle = '#e0a860';
    c.beginPath(); c.ellipse(-2, 2, 11, 6, 0, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.arc(-5, -2, 5, Math.PI, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(4, -2, 4, Math.PI, TAU); c.fill(); c.stroke();
    for (const x of [-10, -4, 3, 8]) { c.fillRect(x, 6, 2.6, 8); c.strokeRect(x, 6, 2.6, 8); }
    c.beginPath(); c.moveTo(8, 0); c.quadraticCurveTo(15, -4, 13, -11); c.lineTo(18, -11); c.lineTo(17, -7); c.quadraticCurveTo(17, 0, 10, 5); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = INK; circ(c, 15, -9, 0.9); c.fill();
  } else if (k === 'palm44') {
    c.fillStyle = '#5ac0e8'; ell(c, 0, 12, 14, 3); c.fill(); c.stroke();
    c.strokeStyle = '#a8743f'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-2, 11); c.quadraticCurveTo(3, 0, 0, -8); c.stroke();
    c.strokeStyle = '#3fa860'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.7; c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(Math.cos(a) * 7, -8 + Math.sin(a) * 7 - 3, Math.cos(a) * 12, -8 + Math.sin(a) * 12 + 5); c.stroke(); }
  } else if (k === 'scarab44') {
    c.fillStyle = '#2ab0a0'; ell(c, 0, 2, 9, 11); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 13); c.stroke();
    c.fillStyle = '#1a7a70'; ell(c, 0, -10, 6, 4); c.fill(); c.stroke();
    for (const s of [-1, 1]) for (const y of [-3, 3, 9]) { c.beginPath(); c.moveTo(s * 8, y); c.lineTo(s * 13, y + 2); c.stroke(); }
    c.fillStyle = '#ffd23f'; circ(c, 0, -15, 3.4); c.fill(); c.stroke();
  } else if (k === 'pyramid44') { pyr44(c, 0, 12, 15, 24, '#f0c27a', '#d9a35e'); c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-15, 12); c.lineTo(0, -12); c.lineTo(15, 12); c.closePath(); c.stroke(); }
  else if (k === 'sphinx44') { c.save(); c.scale(0.32, 0.32); c.translate(20, 30); drawSphinxBody44(c, 0, 'happy'); c.restore(); }
  else drawSticker36base44(c, k);
};

/* ===== Сфінкс Загадко ===== */
function drawSphinxBody44(c, t, mood) {
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 2;
  // тулуб-лев, що лежить (дивиться ліворуч)
  // хвіст
  c.lineWidth = 3; c.beginPath(); c.moveTo(42, -8); c.quadraticCurveTo(64, -14, 60, -34); c.stroke(); c.lineWidth = 2; c.fillStyle = '#9a6a3a'; c.beginPath(); c.ellipse(60, -37, 4, 6, 0.3, 0, TAU); c.fill(); c.stroke();
  // тулуб-лев, що лежить (дивиться ліворуч): груди високо біля голови, спина нижче, задня лапа-стегно
  const bg = c.createLinearGradient(0, -46, 0, 0); bg.addColorStop(0, '#e0a458'); bg.addColorStop(1, '#c88a44');
  c.fillStyle = bg;
  c.beginPath(); c.moveTo(-44, 0); c.lineTo(-46, -30); c.quadraticCurveTo(-40, -48, -16, -42); c.quadraticCurveTo(14, -36, 34, -30); c.quadraticCurveTo(50, -24, 48, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#d29650'; c.beginPath(); c.ellipse(28, -12, 16, 12, -0.2, 0, TAU); c.fill(); c.stroke();
  c.fillStyle = '#c88a44'; rr(c, 14, -5, 26, 6, 3); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,70,20,.35)'; c.lineWidth = 1.2; for (const x of [-10, 0, 10]) { c.beginPath(); c.moveTo(x, -38); c.quadraticCurveTo(x + 3, -28, x, -20); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 2;
  // лапи попереду
  c.fillStyle = '#d8a050'; rr(c, -80, -12, 46, 12, 6); c.fill(); c.stroke(); rr(c, -72, -6, 42, 7, 3.5); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(59,31,79,.5)'; c.lineWidth = 1; for (const x of [-74, -70, -66]) { c.beginPath(); c.moveTo(x, -12); c.lineTo(x, -6); c.stroke(); }
  // хустка-немес
  c.strokeStyle = INK; c.lineWidth = 2;
  c.fillStyle = '#3a6ad0'; c.beginPath(); c.moveTo(-50, -36); c.lineTo(-62, -64); c.quadraticCurveTo(-46, -84, -30, -64); c.lineTo(-18, -34); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = '#ffd23f'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-58 + k * 1.4, -60 + k * 7); c.lineTo(-24 - k * 1.6, -58 + k * 7); c.stroke(); }
  // обличчя
  c.strokeStyle = INK; c.lineWidth = 2; c.fillStyle = '#f0c48a'; c.beginPath(); c.ellipse(-44, -52, 13, 15, 0, 0, TAU); c.fill(); c.stroke();
  c.fillStyle = '#3a6ad0'; c.beginPath(); c.moveTo(-58, -60); c.quadraticCurveTo(-45, -76, -31, -60); c.quadraticCurveTo(-44, -68, -58, -60); c.closePath(); c.fill(); c.stroke();
  if (mood === 'dizzy') { c.lineWidth = 1.4; for (const x of [-50, -40]) { c.beginPath(); c.arc(x, -54, 3, 0, TAU * 0.8); c.stroke(); } c.beginPath(); c.ellipse(-45, -44, 3, 2.4, 0, 0, TAU); c.stroke(); }
  else {
    c.fillStyle = INK; for (const x of [-50, -40]) { ell(c, x, -54, 2, 2.6); c.fill(); }
    c.fillStyle = '#ffffff'; for (const x of [-50, -40]) { circ(c, x + 0.7, -55, 0.7); c.fill(); }
    c.lineWidth = 1.6; c.beginPath(); if (mood === 'happy') c.arc(-45, -46, 4, 0.2, Math.PI - 0.2); else if (mood === 'laugh') { c.arc(-45, -46, 4, 0, Math.PI); c.closePath(); c.fillStyle = '#c0392b'; c.fill(); } else { c.moveTo(-49, -44); c.quadraticCurveTo(-45, -46, -41, -44); } c.stroke();
    if (mood === 'grumpy') { c.beginPath(); c.moveTo(-53, -59); c.lineTo(-47, -57); c.moveTo(-37, -59); c.lineTo(-43, -57); c.stroke(); }
  }
  // борідка
  c.fillStyle = '#3a6ad0'; rr(c, -48, -38, 7, 10, 2); c.fill(); c.stroke();
  c.restore();
}
function drawSphinxBoss(c, B, t) {
  const st = B.state, mood = B.dead ? 'happy' : st === 'dizzy' || st === 'stone' && B.st > 0.6 ? 'dizzy' : (st === 'riddle' && B.blocks && B.blocks.some(o => o.wrongT > 0)) ? 'laugh' : st === 'riddle' ? 'happy' : 'grumpy';
  c.save(); c.translate(B.x + 10, B.gy); if (B.flash > 0) c.globalAlpha = 0.6;
  if (st === 'roar' && B.ballT < 0.25) c.translate(Math.sin(t * 60) * 1.5, 0);
  drawSphinxBody44(c, t, mood);
  c.restore();
  // загадка на кам'яній табличці
  if ((st === 'riddle' || st === 'stone') && B.q) {
    const x = B.x - 34, y = B.gy - 128;
    c.save(); c.lineJoin = 'round'; c.fillStyle = '#d9b07a'; c.strokeStyle = INK; c.lineWidth = 1.6; rr(c, x - 44, y - 18, 88, 36, 6); c.fill(); c.stroke();
    c.fillStyle = '#f0d4a0'; rr(c, x - 40, y - 14, 80, 28, 4); c.fill();
    txt24(c, B.q.a + ' + ' + B.q.b + ' = ' + (st === 'stone' ? B.q.ans : '?'), x, y + 1, 15, st === 'stone' ? '#2a7a2a' : '#6a3a10', '#ffffff', 2);
    c.beginPath(); c.moveTo(x - 6, y + 18); c.lineTo(x + 6, y + 18); c.lineTo(x, y + 28); c.closePath(); c.fillStyle = '#d9b07a'; c.fill(); c.stroke();
    c.restore();
  }
  // камінь падає на голову
  if (st === 'stone') { const k = Math.min(1, B.st / 0.7), hx = B.x - 34, hy = -20 + (B.gy - 92 + 20) * k * k; c.save(); c.translate(hx, hy); c.rotate(B.st * 6); c.fillStyle = '#c8a070'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, -12, -10, 24, 20, 4); c.fill(); c.stroke(); c.restore(); }
  if (st === 'dizzy' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x - 34 + Math.cos(a) * 16, B.gy - 96 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
  if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x - 60, B.gy - 100 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.7); c.fill(); c.restore(); }
}
function drawRiddleBlock44(c, B, o, t) {
  const bad = o.wrongT > 0, wob = bad ? Math.sin(o.wrongT * 40) * 3 : 0, x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = bad ? '#ffb0b0' : '#f0d4a0'; rr(c, x - 15, y - 2, 30, T + 4, 5); c.fill(); c.stroke();
  txt24(c, String(o.n), x, y + T / 2, 15, '#6a3a10', '#ffffff', 3);
  c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 5); c.lineTo(x + 4, y + T + 5); c.lineTo(x, y + T + 10); c.closePath(); c.fill();
  c.restore();
}
function drawSBall44(c, b) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.x * 0.06);
  c.fillStyle = b.big ? '#b88a58' : '#c8a070'; c.strokeStyle = INK; c.lineWidth = 1.4; circ(c, 0, 0, b.r); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-b.r * 0.6, -b.r * 0.2); c.lineTo(b.r * 0.3, b.r * 0.5); c.moveTo(b.r * 0.1, -b.r * 0.7); c.lineTo(b.r * 0.5, -b.r * 0.1); c.stroke();
  c.restore();
  c.save(); c.fillStyle = 'rgba(230,190,120,.6)'; for (let i = 0; i < 3; i++) { circ(c, b.x + b.r + 4 + i * 6, b.y + b.r - 3 - i, 3 - i * 0.7); c.fill(); } c.restore();
}
