'use strict';
/* ===== Частина 41 «Лицарський замок»: теми й фони, катапульта-терези, підйомний міст, «Що зайве?», Лицар Бляшанко ===== */
const CASTLE_DAY = { sky: ['#8fd0ff', '#c8e8ff', '#fff4e0'], panel: '#2a3a5a', top: '#7ddc6e', topHi: '#aef09a', topLo: '#4fae4f', fill: '#a8a4c0', fillLo: '#928eae', dots: ['#c0bcd8', '#8a86a6'], block: 'stone', ice: false, topStyle: 'grass', fillStyle: 'bricks' };
Object.assign(THEMES, {
  castlemoat: Object.assign({}, THEMES.castle, CASTLE_DAY),
  knightyard: Object.assign({}, THEMES.castle, CASTLE_DAY, { top: '#e8c890', topHi: '#f6e0b0', topLo: '#c8a060', topStyle: 'stone' }),
  princesstower: Object.assign({}, THEMES.castle, CASTLE_DAY, { sky: ['#ffc0e0', '#ffe0f0', '#fff6e8'], fill: '#c8b4d8', fillLo: '#b4a0c8' }),
  kingshall: Object.assign({}, THEMES.castle, { sky: ['#5a3a6a', '#8a5a7a', '#c89a8a'], top: '#c83a4a', topHi: '#e86a6a', topLo: '#a02a3a', topStyle: 'stone' }),
  tiltyard: Object.assign({}, THEMES.castle, CASTLE_DAY, { top: '#e8d090', topHi: '#f8e8b0', topLo: '#c8a860', topStyle: 'stone', fill: '#c8a878', fillLo: '#b4946a', fillStyle: 'streaks' }),
});

/* ===== Фони ===== */
function banner41(c, x, y, h, col, t, i) {
  c.save(); c.translate(x, y); c.lineJoin = 'round';
  c.strokeStyle = '#6a4a2a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke();
  const w = Math.sin(t * 3 + i) * 3;
  c.fillStyle = col; c.beginPath(); c.moveTo(0, -h); c.quadraticCurveTo(10, -h + 2 + w, 20, -h + 3 + w); c.lineTo(20, -h + 10 + w); c.quadraticCurveTo(10, -h + 9 + w, 0, -h + 12); c.closePath(); c.fill();
  c.restore();
}
function tower41(c, x, base, w, h, col, roof, t, i) {
  c.fillStyle = col; c.fillRect(x - w / 2, base - h, w, VIEW_H - base + h);
  // зубці
  for (let k = 0; k < 4; k++) c.fillRect(x - w / 2 + k * w / 3.5, base - h - 6, w / 7, 6);
  c.fillStyle = roof; c.beginPath(); c.moveTo(x - w / 2 - 4, base - h - 4); c.lineTo(x, base - h - w * 0.9); c.lineTo(x + w / 2 + 4, base - h - 4); c.closePath(); c.fill();
  c.fillStyle = 'rgba(40,30,70,.45)'; rr(c, x - 3, base - h + 14, 6, 10, 3); c.fill();
  banner41(c, x, base - h - w * 0.9 + 2, 10, ['#ff4f7a', '#4cb6ff', '#ffd23f'][i % 3], t, i);
}
function bgCastleDay(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 260 - camX * 0.06 + t * 4, viewW + 300) - 150; puffCloud(c, x, 34 + (i % 2) * 22, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 182, 14, 0.008, 0.3, camX * 0.1, '#bfe6b0');
  // далекий замок
  const cx = wrapX(380 - camX * 0.15, viewW + 520) - 260;
  c.fillStyle = '#b8b4d4'; c.fillRect(cx - 70, 130, 140, 80);
  for (let k = 0; k < 9; k++) c.fillRect(cx - 70 + k * 16, 124, 9, 7);
  tower41(c, cx - 70, 130, 30, 40, '#aaa6c8', '#ff6a8a', t, 0); tower41(c, cx + 70, 130, 30, 40, '#aaa6c8', '#6a8aff', t, 1); tower41(c, cx, 130, 36, 62, '#b2aed0', '#ff8a4a', t, 2);
  c.fillStyle = '#7a6a8a'; c.beginPath(); c.arc(cx, 210, 16, Math.PI, TAU); c.lineTo(cx + 16, 210); c.closePath(); c.fill();
  hill(c, viewW, 204, 10, 0.016, 1.4, camX * 0.35, '#8fd67a');
}
function bgTowerPink(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 240 - camX * 0.06 + t * 5, viewW + 300) - 150; puffCloud(c, x, 40 + (i % 2) * 24, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 190, 12, 0.009, 1.1, camX * 0.1, '#f8d0e8');
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 210 + 60 - camX * 0.2, viewW + 260) - 130; tower41(c, x, 200, 34, 90 + (i % 2) * 30, '#d8c8e8', '#ff7ab8', t, i); }
  hill(c, viewW, 210, 8, 0.02, 0.4, camX * 0.4, '#9fe08a');
}
function bgKingsHall(c, viewW, camX, t) {
  // стіна зали з вікнами, гобеленами й факелами
  c.fillStyle = '#6a4a6a'; c.fillRect(0, 0, viewW + 1, VIEW_H);
  const span = 180;
  for (let i = -1; i < viewW / span + 2; i++) {
    const x = i * span - ((camX * 0.4) % span);
    c.fillStyle = '#5a3c5c'; c.fillRect(x + 4, 0, 10, VIEW_H);
    c.fillStyle = '#ffe8a8'; c.beginPath(); c.moveTo(x + 70, 150); c.lineTo(x + 70, 70); c.arc(x + 90, 70, 20, Math.PI, TAU); c.lineTo(x + 110, 150); c.closePath(); c.fill();
    c.strokeStyle = '#5a3c5c'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 90, 50); c.lineTo(x + 90, 150); c.moveTo(x + 70, 100); c.lineTo(x + 110, 100); c.stroke();
    c.fillStyle = ['#c83a4a', '#3a6ac8', '#3aa85a'][((i % 3) + 3) % 3]; c.beginPath(); c.moveTo(x + 135, 40); c.lineTo(x + 165, 40); c.lineTo(x + 165, 120); c.lineTo(x + 150, 110); c.lineTo(x + 135, 120); c.closePath(); c.fill();
    c.fillStyle = '#ffd23f'; starPath(c, x + 150, 70, 7, 3, 0); c.fill();
    const fl = 0.8 + 0.2 * Math.sin(t * 9 + i * 2);
    c.fillStyle = '#5a3a2a'; c.fillRect(x + 28, 140, 6, 14);
    c.fillStyle = `rgba(255,170,60,${fl})`; ell(c, x + 31, 134, 5, 9 * fl); c.fill(); c.fillStyle = 'rgba(255,240,160,.9)'; ell(c, x + 31, 137, 2.4, 4); c.fill();
  }
}
function bgTiltyard(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 250 - camX * 0.06 + t * 4, viewW + 300) - 150; puffCloud(c, x, 34 + (i % 2) * 22, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 176, 12, 0.008, 0.3, camX * 0.1, '#bfe6b0');
  // турнірні намети з прапорцями
  for (let i = 0; i < 5; i++) {
    const x = wrapX(i * 170 - camX * 0.25, viewW + 220) - 110, col = ['#ff5c7a', '#4c8cff', '#ffc23f', '#54c68c', '#b07aff'][i];
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 30, 200); c.lineTo(x, 156); c.lineTo(x + 30, 200); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (let k = -2; k <= 2; k += 2) { c.beginPath(); c.moveTo(x + k * 6 - 4, 200); c.lineTo(x, 156); c.lineTo(x + k * 6 + 4, 200); c.closePath(); c.globalAlpha = 0.35; c.fill(); c.globalAlpha = 1; }
    banner41(c, x, 156, 12, col, t, i);
  }
  // трибуни з прапорцями
  c.fillStyle = '#c9945a'; c.fillRect(0, 196, viewW + 1, 14);
  for (let i = 0; i < viewW / 16 + 2; i++) { const x = i * 16 - ((camX * 0.4) % 16); c.fillStyle = RAINBOW[((i + Math.floor(camX * 0.4 / 16)) % 6 + 6) % 6]; c.beginPath(); c.moveTo(x, 196); c.lineTo(x + 8, 196); c.lineTo(x + 4, 204); c.closePath(); c.fill(); }
}
Object.assign(BG2, { castlemoat: bgCastleDay, knightyard: bgCastleDay, princesstower: bgTowerPink, kingshall: bgKingsHall, tiltyard: bgTiltyard });

/* ===== Катапульта-терези ===== */
function drawSandbag41(c, x, y, a) {
  c.save(); c.globalAlpha = a; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.3;
  c.fillStyle = '#d9b88a'; c.beginPath(); c.moveTo(x - 10, y + 22); c.quadraticCurveTo(x - 13, y + 6, x - 5, y + 3); c.lineTo(x + 5, y + 3); c.quadraticCurveTo(x + 13, y + 6, x + 10, y + 22); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#b8945a'; c.beginPath(); c.moveTo(x - 5, y + 3); c.lineTo(x - 3, y - 1); c.lineTo(x + 3, y - 1); c.lineTo(x + 5, y + 3); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = 'rgba(90,60,30,.6)'; txt24(c, '10', x, y + 14, 8, '#7a5a3a', 'rgba(0,0,0,0)', 0.1);
  c.restore();
}
function drawSeesaw41(c, q, t) {
  const e = seesawEnds(q), beamY = q.gy - 6 * T, postX = (q.x + 6) * T + 4, ropeX = (q.x + 4.5) * T, tgY = q.gy - 22;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  // стовп і балка з блоком
  c.fillStyle = '#9a6a3a'; c.strokeStyle = INK; c.lineWidth = 1.3;
  rr(c, postX - 4, beamY - 4, 8, q.gy - beamY + 4, 2); c.fill(); c.stroke();
  rr(c, ropeX - 10, beamY - 6, postX - ropeX + 14, 8, 2); c.fill(); c.stroke();
  c.fillStyle = '#c9c4d8'; circ(c, ropeX, beamY + 2, 5); c.fill(); c.stroke();
  // мотузка: від мішка через блок до мішені
  if (q.state === 'ready' || q.state === 'reset') {
    c.strokeStyle = '#a8743f'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ropeX, q.bagY - 1); c.lineTo(ropeX, beamY + 6); c.moveTo(ropeX + 5, beamY + 2); c.lineTo(postX - 6, beamY + 2); c.lineTo(postX - 6, tgY - 8); c.stroke();
  } else { c.strokeStyle = '#a8743f'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ropeX, beamY + 6); c.lineTo(ropeX - 2, beamY + 20 + Math.sin(t * 8) * 3); c.stroke(); }
  // мішень на стовпі
  if (q.state === 'ready') {
    const pulse = 1 + Math.sin(t * 5) * 0.06;
    c.save(); c.translate(postX, tgY); c.scale(pulse, pulse);
    for (const [r, col] of [[10, '#ff4f5a'], [7, '#ffffff'], [4, '#ff4f5a']]) { c.fillStyle = col; circ(c, 0, 0, r); c.fill(); }
    c.strokeStyle = INK; c.lineWidth = 1.2; circ(c, 0, 0, 10); c.stroke(); c.restore();
  } else { c.fillStyle = '#c9c4d8'; circ(c, postX, tgY, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke(); }
  // опора й дошка
  c.fillStyle = '#7a7a9a'; c.strokeStyle = INK; c.lineWidth = 1.3;
  c.beginPath(); c.moveTo(e.px - 12, q.gy); c.lineTo(e.px, e.py); c.lineTo(e.px + 12, q.gy); c.closePath(); c.fill(); c.stroke();
  c.save(); c.translate(e.px, e.py); c.rotate(q.tilt * 0.26);
  c.fillStyle = '#c98a4a'; rr(c, -2.5 * T, -1, 5 * T, 9, 3); c.fill(); c.stroke();
  c.strokeStyle = '#a86a2a'; c.lineWidth = 1; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * T, 0); c.lineTo(k * T, 7); c.stroke(); }
  // сидіння ліворуч — рожева смужка «стань сюди»
  c.fillStyle = '#ff7ab8'; c.strokeStyle = INK; c.lineWidth = 1; rr(c, -2.5 * T + 3, -1, 2 * T - 6, 4, 2); c.fill(); c.stroke();
  c.restore();
  if (q.state === 'ready') { const ax = q.x * T + T, ay = q.gy - 34 + Math.sin(t * 5) * 3; c.globalAlpha = 0.75; c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(ax - 6, ay - 6); c.lineTo(ax + 6, ay - 6); c.lineTo(ax, ay + 2); c.closePath(); c.fill(); c.globalAlpha = 1; }
  c.restore();
  drawSandbag41(c, ropeX, q.bagY, q.bagA);
}

/* ===== Підйомний міст ===== */
function drawPlank41(c, len, t) {
  // дошки моста вздовж осі x від 0 до len, товщина — 14 px
  c.fillStyle = '#b07a3a'; c.strokeStyle = INK; c.lineWidth = 1.3; rr(c, 0, -14, len, 14, 2); c.fill(); c.stroke();
  c.strokeStyle = '#8a5a2a'; c.lineWidth = 1; for (let x = 12; x < len; x += 12) { c.beginPath(); c.moveTo(x, -13); c.lineTo(x, -1); c.stroke(); }
  c.fillStyle = '#6a6a7a'; for (const x of [10, len / 2, len - 10]) { c.fillRect(x - 3, -14, 6, 14); }
}
function drawGateTower41(c, q) {
  // фасад надбрамної вежі: каміння, зубці й темна арка воріт
  const x = q.x1 * T, w = 3 * T, top = 10 - q.n;
  c.save(); c.lineJoin = 'round';
  c.fillStyle = '#9c98b8'; c.strokeStyle = INK; c.lineWidth = 1.4; c.fillRect(x, -10, w, 10 * T + 10);
  c.strokeStyle = 'rgba(59,31,79,.25)'; c.lineWidth = 1;
  for (let r = 0; r < 10; r++) for (let k = 0; k < 3; k++) { const bx = x + k * 24 + (r % 2 ? 12 : 0); c.strokeRect(bx, r * T, 24, T); }
  c.fillStyle = '#3a2a4a'; c.beginPath(); c.moveTo(x + 4, 10 * T); c.lineTo(x + 4, top * T + 18); c.arc(x + w / 2, top * T + 18, w / 2 - 4, Math.PI, TAU); c.lineTo(x + w - 4, 10 * T); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,220,150,.25)'; c.fillRect(x + 10, (top + 2) * T, w - 20, (q.n - 2) * T);
  c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, -10); c.lineTo(x, 10 * T); c.moveTo(x + w, -10); c.lineTo(x + w, 10 * T); c.stroke();
  // прапорець над воротами
  c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(x + w / 2, top * T - 34); c.lineTo(x + w / 2 + 14, top * T - 30); c.lineTo(x + w / 2, top * T - 26); c.closePath(); c.fill(); c.stroke();
  c.restore();
}
function drawDBridge41(c, q, t) {
  const hx = q.x1 * T, hy = 10 * T, len = q.n * T;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  // ланцюги від краю моста до стіни замку
  const ex = hx - Math.cos(q.ang) * len, ey = hy - Math.sin(q.ang) * len;
  const top = (10 - q.n - 1) * T + 6;
  c.strokeStyle = '#6a6a7a'; c.lineWidth = 2; c.setLineDash([3, 2]); c.beginPath(); c.moveTo(ex + 2, ey + 4); c.lineTo(hx + 6, top); c.stroke(); c.setLineDash([]);
  c.translate(hx, hy); c.rotate(Math.PI + q.ang);
  drawPlank41(c, len, t);
  c.restore();
  if (q.state === 'up') {
    const tx = (q.x1 - 1) * T - 6, ty = q.ty * T + 12, pulse = 1 + Math.sin(t * 5) * 0.06;
    c.save(); c.translate(tx, ty); c.scale(pulse, pulse);
    for (const [r, col] of [[11, '#ff4f5a'], [7.5, '#ffffff'], [4, '#ff4f5a']]) { c.fillStyle = col; circ(c, 0, 0, r); c.fill(); }
    c.strokeStyle = INK; c.lineWidth = 1.2; circ(c, 0, 0, 11); c.stroke(); c.restore();
  }
}

/* ===== «Що зайве?» ===== */
function drawOddIcon41(c, k, x, y, s, t) {
  const g = ODD_GROUP[k];
  if (g === 'fruit' || g === 'veg' || g === 'food') drawItem26(c, k, x, y, s, t);
  else if (g === 'farm') drawAnimal27(c, k, x, y + 10 * s, 1, t, 0.62 * s);
  else if (g === 'sea') drawSeaIcon38(c, k, x, y, s, t);
  else drawSeasonIcon39(c, k, x, y, s, t);
}
function drawOddBoard41(c, q, t) {
  const o = q.opts[1], cx = o.tx * T + 12, y = 2 * T - 6, w = 100, h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 30, y); c.lineTo(cx - 24, y - 22); c.moveTo(cx + 30, y); c.lineTo(cx + 24, y - 22); c.stroke();
  // дошка-щит
  c.fillStyle = '#6a4a8a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.solved ? '#e8ffe0' : '#fff6e0'); g.addColorStop(1, q.solved ? '#c8f4c0' : '#f4dcb0');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  txt24(c, 'Що зайве?', cx, y + 15, 12, '#5a2a6a', '#ffffff', 3);
  if (q.solved) drawOddIcon41(c, q.ans, cx, y + 42, 1.1, t);
  else { c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); txt24(c, '?', cx, y + 42, 22, '#ff4fa3', '#ffffff', 3); c.globalAlpha = 1; }
  c.restore();
}
function drawOddCard41(c, q, o, t) {
  const good = q.solved && o.n === q.ans, bad = q.wrongT > 0 && q.wrongTx === o.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#fff8ec';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  if (q.solved && !good) c.globalAlpha = 0.5;
  drawOddIcon41(c, o.n, x, y + T / 2 - 4, 1, t);
  c.globalAlpha = 1;
  if (!q.solved) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}
const drawQuizBoardBase41 = drawQuizBoard;
drawQuizBoard = function (c, q, t) { if (q.kind === 'odd') return drawOddBoard41(c, q, t); return drawQuizBoardBase41(c, q, t); };
const drawAnswerCardBase41 = drawAnswerCard;
drawAnswerCard = function (c, q, o, t) { if (q.kind === 'odd') return drawOddCard41(c, q, o, t); return drawAnswerCardBase41(c, q, o, t); };

/* ===== Світ ===== */
function drawWorld40(c, t, vis) {
  if (G.dbridges) for (const q of G.dbridges) if (q.x1 * T > G.cam - 200 && q.x0 * T < G.cam + viewW + 60) { drawGateTower41(c, q); drawDBridge41(c, q, t); }
  if (G.seesaws) for (const q of G.seesaws) if (vis(q.x * T + 3 * T, 120)) drawSeesaw41(c, q, t);
}
const drawWorld39base41 = drawWorld39;
drawWorld39 = function (c, t, vis) { drawWorld39base41(c, t, vis); drawWorld40(c, t, vis); };
const drawMover21base41 = drawMover21;
drawMover21 = function (c, m) { if (m.seesaw != null) return true; return drawMover21base41(c, m); };

/* ===== Наліпки ===== */
const drawSticker36base41 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'bridge41') {
    c.fillStyle = '#a8a4c0'; c.fillRect(-14, -12, 10, 24); c.strokeRect(-14, -12, 10, 24);
    c.fillStyle = '#5a4a6a'; c.beginPath(); c.moveTo(-14, 12); c.lineTo(-14, 0); c.arc(-9, 0, 5, Math.PI, TAU); c.lineTo(-4, 12); c.fill();
    c.save(); c.translate(-4, 12); c.rotate(-0.5); c.fillStyle = '#b07a3a'; rr(c, 0, -6, 18, 6, 1.5); c.fill(); c.stroke(); c.restore();
    c.strokeStyle = '#6a6a7a'; c.setLineDash([2, 1.5]); c.beginPath(); c.moveTo(-6, -10); c.lineTo(12, 2); c.stroke(); c.setLineDash([]);
  } else if (k === 'seesaw41') {
    c.fillStyle = '#7a7a9a'; c.beginPath(); c.moveTo(-6, 12); c.lineTo(0, 2); c.lineTo(6, 12); c.closePath(); c.fill(); c.stroke();
    c.save(); c.translate(0, 2); c.rotate(-0.3); c.fillStyle = '#c98a4a'; rr(c, -15, -3, 30, 5, 2); c.fill(); c.stroke(); c.restore();
    drawSandbag41(c, 9, -14, 1);
  } else if (k === 'crown41') {
    c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-12, 8); c.lineTo(-13, -6); c.lineTo(-6, 0); c.lineTo(0, -10); c.lineTo(6, 0); c.lineTo(13, -6); c.lineTo(12, 8); c.closePath(); c.fill(); c.stroke();
    for (const [x, y, col] of [[-13, -7, '#ff4f7a'], [0, -11, '#4cb6ff'], [13, -7, '#7fe08a']]) { c.fillStyle = col; circ(c, x, y, 2.2); c.fill(); c.stroke(); }
    c.fillStyle = '#ff4f7a'; circ(c, 0, 3, 2.4); c.fill(); c.stroke();
  } else if (k === 'shield41') {
    c.fillStyle = '#4c7aff'; c.beginPath(); c.moveTo(-11, -12); c.lineTo(11, -12); c.lineTo(11, 0); c.quadraticCurveTo(10, 10, 0, 14); c.quadraticCurveTo(-10, 10, -11, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; c.fillRect(-2, -12, 4, 24); c.fillRect(-11, -3, 22, 4);
    c.fillStyle = '#ffffff'; starPath(c, 0, -1, 4, 2, 0); c.fill();
  } else if (k === 'knight41') { c.save(); c.scale(0.62, 0.62); c.translate(0, 10); drawKnightBody41(c, 0, 'happy', 1, false); c.restore(); }
  else drawSticker36base41(c, k);
};

/* ===== Лицар Бляшанко ===== */
function drawKnightBody41(c, t, mood, dir, lanceDown) {
  c.save(); c.scale(dir || 1, 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.5;
  const steel = '#c8cce0', steelD = '#9aa0bc';
  // ноги
  c.fillStyle = steelD; rr(c, -9, 10, 7, 14, 2); c.fill(); c.stroke(); rr(c, 2, 10, 7, 14, 2); c.fill(); c.stroke();
  // тулуб
  c.fillStyle = steel; rr(c, -12, -8, 24, 22, 6); c.fill(); c.stroke();
  c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(-12, 8); c.lineTo(12, 8); c.lineTo(10, 14); c.lineTo(-10, 14); c.closePath(); c.fill(); c.stroke();
  // шолом
  c.fillStyle = steel; c.beginPath(); c.moveTo(-11, -8); c.lineTo(-11, -22); c.quadraticCurveTo(0, -34, 11, -22); c.lineTo(11, -8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = INK; c.fillRect(-2, -24, 13, 3);
  if (mood === 'dizzy') { c.strokeStyle = '#ffffff'; c.lineWidth = 1; for (const ex of [2, 8]) { c.beginPath(); c.arc(ex, -16, 2, 0, TAU * 0.8); c.stroke(); } c.strokeStyle = INK; }
  else { c.fillStyle = mood === 'happy' ? '#7fe08a' : '#ffe14d'; c.fillRect(1, -18, 3, 3); c.fillRect(7, -18, 3, 3); }
  c.strokeStyle = INK; c.lineWidth = 1.2; for (let k = -12; k < -8; k += 2) { c.beginPath(); c.moveTo(3, k); c.lineTo(10, k); c.stroke(); }
  // плюмаж
  c.fillStyle = '#ff4f7a'; c.beginPath(); c.moveTo(-4, -30); c.quadraticCurveTo(-18, -40 + Math.sin(t * 6) * 2, -20, -24); c.quadraticCurveTo(-12, -30, -2, -28); c.closePath(); c.fill(); c.stroke();
  // спис
  c.save(); c.translate(10, 0); c.rotate(lanceDown ? 0 : -0.9);
  c.fillStyle = '#c98a4a'; c.fillRect(0, -2, 36, 4); c.strokeRect(0, -2, 36, 4);
  c.fillStyle = '#dfe4f4'; c.beginPath(); c.moveTo(36, -5); c.lineTo(48, 0); c.lineTo(36, 5); c.closePath(); c.fill(); c.stroke();
  c.restore();
  c.restore();
}
function drawKShieldShape41(c, x, y, s, spin) {
  c.save(); c.translate(x, y); c.scale(Math.cos(spin) * s, s); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.3;
  c.fillStyle = '#4c7aff'; c.beginPath(); c.moveTo(-9, -10); c.lineTo(9, -10); c.lineTo(9, 0); c.quadraticCurveTo(8, 8, 0, 12); c.quadraticCurveTo(-8, 8, -9, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#ffd23f'; c.fillRect(-1.5, -10, 3, 21); c.fillRect(-9, -2, 18, 3);
  c.restore();
}
function drawFence41(c, x, gy) {
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.3;
  c.fillStyle = '#c98a4a'; rr(c, x - 5, gy - 50, 10, 50, 2); c.fill(); c.stroke();
  for (const yy of [gy - 40, gy - 22]) { rr(c, x - 9, yy, 18, 6, 2); c.fill(); c.stroke(); }
  c.fillStyle = '#ff5c7a'; c.beginPath(); c.moveTo(x, gy - 50); c.lineTo(x + 14, gy - 46); c.lineTo(x, gy - 42); c.closePath(); c.fill(); c.stroke();
  c.restore();
}
function drawKnightBoss(c, B, t) {
  const A = G.arena;
  drawFence41(c, A.x0 + 2 * T - 6, B.gy); drawFence41(c, A.x1 - 2 * T + 6, B.gy);
  const st = B.state, mood = B.dead ? 'happy' : st === 'stuck' ? 'dizzy' : 'grumpy';
  c.save(); c.translate(B.x, B.y);
  if (B.flash > 0) c.globalAlpha = 0.6;
  if (st === 'aim') c.translate(Math.sin(t * 30) * 1.5, 0);
  if (st === 'charge') c.rotate(B.dir * 0.12);
  if (st === 'stuck') c.rotate(Math.sin(t * 7) * 0.06);
  // щит у руці (поки не кинув)
  const hasShield = !(st === 'throw' && G.bolts.some(b => b.kind === 'kshield'));
  drawKnightBody41(c, t, mood, B.dir, st === 'aim' || st === 'charge' || st === 'stuck');
  if (hasShield) drawKShieldShape41(c, B.dir * 9, 4, 1, 0);
  c.restore();
  if (st === 'stuck' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x + Math.cos(a) * 14, B.y - 40 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
  if (st === 'aim') { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); txt24(c, '!', B.x, B.y - 46, 16, '#ff4f7a', '#ffffff', 3); c.restore(); }
  if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x + 8, B.y - 44 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.6); c.fill(); c.restore(); }
}
function drawKShield41(c, b) { drawKShieldShape41(c, b.x, b.y, 1, b.t * 14); }
