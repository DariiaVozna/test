'use strict';
/* ===== Частина 45 «Мурашине царство»: теми й фони, мурахи з листочками, крилатки, «Скільки ніжок?», Павук Плетун ===== */
const MEADOW45 = { sky: ['#a8e4ff', '#d8f4ff', '#f4ffe8'], panel: '#2a4a2a', top: '#6fd65e', topHi: '#a8f08a', topLo: '#43a843', fill: '#8a5a3a', fillLo: '#74482c', dots: ['#a8744a', '#5a3a20', '#c8946a'], block: 'leafblock', ice: false, topStyle: 'grass', dotShape: 'pebble' };
Object.assign(THEMES, {
  grassjungle: Object.assign({}, THEMES.forest, MEADOW45),
  anthill: Object.assign({}, THEMES.forest, MEADOW45, { sky: ['#6a4428', '#8a5c36', '#a8744a'], top: '#b8885a', topHi: '#d8a878', topLo: '#8a5a3a', topStyle: 'stone', block: 'stumpblock' }),
  maplegrove: Object.assign({}, THEMES.forest, MEADOW45, { sky: ['#ffd8a0', '#ffe8c8', '#fff6e8'], top: '#e8a040', topHi: '#ffc870', topLo: '#c07a28', topStyle: 'leaves' }),
  dewgarden: Object.assign({}, THEMES.forest, MEADOW45, { sky: ['#ffd0e8', '#e8e8ff', '#f0fff4'] }),
  spiderweb: Object.assign({}, THEMES.forest, MEADOW45, { sky: ['#5a4a8a', '#8a76b0', '#c8b8d8'], top: '#5aa85a', topHi: '#8ac87a', topLo: '#3a7a3a' }),
});

/* ===== Фони: велетенська трава, мурашник, клени, роса, павутина ===== */
function blade45(c, x, base, h, bend, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 5, base); c.quadraticCurveTo(x - 4 + bend * 0.4, base - h * 0.6, x + bend, base - h); c.quadraticCurveTo(x + 4 + bend * 0.4, base - h * 0.6, x + 5, base); c.closePath(); c.fill();
}
function daisy45(c, x, y, r, col) {
  c.fillStyle = col; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.7, r * 0.35, a); c.fill(); }
  c.fillStyle = '#ffd23f'; circ(c, x, y, r * 0.55); c.fill();
}
function bgGrassJungle(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 260 - camX * 0.05 + t * 4, viewW + 300) - 150; puffCloud(c, x, 30 + (i % 2) * 22, 0.85, 'rgba(255,255,255,.95)'); }
  for (let i = 0; i < 18; i++) { const x = wrapX(i * 60 - camX * 0.15, viewW + 80) - 40; blade45(c, x, 230, 150 + (i % 4) * 26, Math.sin(t * 0.8 + i) * 6 + (i % 3 - 1) * 14, '#8fd67a'); }
  for (let i = 0; i < 5; i++) { const x = wrapX(i * 210 + 60 - camX * 0.22, viewW + 220) - 110, y = 70 + (i % 3) * 26; c.strokeStyle = '#5aae5a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, 240); c.stroke(); daisy45(c, x, y, 18, ['#ffffff', '#ffb0d8', '#ffe08a'][i % 3]); }
  for (let i = 0; i < 22; i++) { const x = wrapX(i * 44 - camX * 0.35, viewW + 60) - 30; blade45(c, x, 240, 90 + (i % 5) * 18, Math.sin(t + i * 1.7) * 4 + (i % 3 - 1) * 10, '#5ec05a'); }
}
function bgAnthill(c, viewW, camX, t) {
  const off = camX * 0.3;
  c.fillStyle = '#7a5434'; c.fillRect(0, 0, viewW + 1, 240);
  // тунелі мурашника
  c.fillStyle = '#5a3a20';
  for (let i = 0; i < 6; i++) { const x = wrapX(i * 190 - off, viewW + 220) - 110, y = 50 + (i % 3) * 50; ell(c, x, y, 46, 16); c.fill(); c.fillRect(x + 30, y - 6, 120, 12); ell(c, x + 150, y + 20, 22, 14); c.fill(); }
  // зернятка й мурашки в тунелях
  for (let i = 0; i < 10; i++) { const R = rng(30 + i), x = wrapX(R() * 1400 - off - t * 18 * (i % 2 ? 1 : -1), viewW + 40) - 20, y = 50 + Math.floor(R() * 3) * 50 + 4; c.fillStyle = '#2a1a10'; ell(c, x, y, 4, 2.4); c.fill(); circ(c, x + 4, y - 1, 2); c.fill(); c.fillStyle = '#f0e0a0'; ell(c, x - 1, y - 5, 3, 2); c.fill(); }
  for (let i = 0; i < 30; i++) { const R = rng(90 + i), x = wrapX(R() * 1600 - off * 1.2, viewW + 20) - 10, y = R() * 230; c.fillStyle = 'rgba(40,24,12,.35)'; circ(c, x, y, 1.5 + R() * 2); c.fill(); }
}
function bgMapleGrove(c, viewW, camX, t) {
  for (let i = 0; i < 3; i++) { const x = wrapX(i * 300 - camX * 0.05 + t * 4, viewW + 300) - 150; puffCloud(c, x, 34 + (i % 2) * 20, 0.85, 'rgba(255,255,255,.9)'); }
  hill(c, viewW, 170, 14, 0.008, 0.4, camX * 0.08, '#f0c890');
  for (let i = 0; i < 7; i++) {
    const x = wrapX(i * 150 - camX * 0.2, viewW + 180) - 90;
    c.fillStyle = '#7a4a2a'; c.fillRect(x - 6, 120, 12, 100);
    for (const [dx, dy, r, col] of [[-26, -4, 30, '#ff8a3d'], [24, 0, 28, '#ffb03d'], [0, -24, 34, '#ff6a3d'], [0, 10, 26, '#ffc84a']]) { c.fillStyle = col; circ(c, x + dx, 110 + dy, r); c.fill(); }
  }
  // кружляють листочки й крилатки
  for (let i = 0; i < 9; i++) { const R = rng(120 + i), x = wrapX(R() * 1200 - camX * 0.3 + Math.sin(t + i) * 20, viewW + 40) - 20, y = (R() * 260 + t * 26) % 260; c.save(); c.translate(x, y); c.rotate(t * 3 + i); c.fillStyle = ['#ff8a3d', '#ffb03d', '#c86a2a'][i % 3]; ell(c, 0, 0, 5, 2.5); c.fill(); c.restore(); }
  hill(c, viewW, 214, 8, 0.02, 1.1, camX * 0.45, '#f4b860');
}
function bgDewGarden(c, viewW, camX, t) {
  const sx = viewW * 0.2, g = c.createRadialGradient(sx, 60, 4, sx, 60, 70); g.addColorStop(0, 'rgba(255,250,230,1)'); g.addColorStop(0.4, 'rgba(255,230,200,.6)'); g.addColorStop(1, 'rgba(255,230,200,0)'); c.fillStyle = g; circ(c, sx, 60, 70); c.fill();
  for (let i = 0; i < 6; i++) {
    const x = wrapX(i * 170 + 40 - camX * 0.18, viewW + 200) - 100, y = 90 + (i % 3) * 24;
    c.strokeStyle = '#6ac06a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, 170, x + 2, 240); c.stroke();
    // тюльпан
    c.fillStyle = ['#ff7ab8', '#ffb03d', '#c890ff'][i % 3]; c.beginPath(); c.moveTo(x - 14, y); c.quadraticCurveTo(x - 16, y - 24, x - 6, y - 26); c.lineTo(x, y - 16); c.lineTo(x + 6, y - 26); c.quadraticCurveTo(x + 16, y - 24, x + 14, y); c.quadraticCurveTo(x, y + 10, x - 14, y); c.fill();
    // росинка на листку
    c.fillStyle = '#6ac06a'; ell(c, x + 14, 190, 18, 6, -0.4); c.fill();
    c.fillStyle = 'rgba(200,240,255,.8)'; circ(c, x + 20, 182, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; circ(c, x + 18, 180, 1.6); c.fill();
  }
  for (let i = 0; i < 20; i++) { const x = wrapX(i * 50 - camX * 0.35, viewW + 60) - 30; blade45(c, x, 240, 60 + (i % 5) * 14, Math.sin(t + i) * 3, '#7ad070'); }
}
function bgSpiderWeb(c, viewW, camX, t) {
  moon40(c, viewW * 0.78, 52);
  for (let i = 0; i < 16; i++) { const x = wrapX(i * 70 - camX * 0.15, viewW + 90) - 45; blade45(c, x, 236, 130 + (i % 4) * 24, (i % 3 - 1) * 12, '#4a6a5a'); }
  // павутина
  const off = camX * 0.2;
  for (let i = 0; i < 3; i++) {
    const cx = wrapX(i * 380 + 120 - off, viewW + 400) - 200, cy = 70;
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1;
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 90); c.stroke(); }
    for (let r = 14; r < 90; r += 14) { c.beginPath(); for (let k = 0; k <= 10; k++) { const a = k * TAU / 10, rr2 = r + Math.sin(k * 2) * 2; const px = cx + Math.cos(a) * rr2, py = cy + Math.sin(a) * rr2; if (k === 0) c.moveTo(px, py); else c.lineTo(px, py); } c.stroke(); }
  }
  for (let i = 0; i < 20; i++) { const x = wrapX(i * 48 - camX * 0.35, viewW + 60) - 30; blade45(c, x, 240, 70 + (i % 5) * 16, Math.sin(t * 0.7 + i) * 4, '#3a7a4a'); }
}
Object.assign(BG2, { grassjungle: bgGrassJungle, anthill: bgAnthill, maplegrove: bgMapleGrove, dewgarden: bgDewGarden, spiderweb: bgSpiderWeb });

/* ===== Мурахи з листочками ===== */
function antBody45(c, x, y, dir, t, s) {
  // мураха стоїть на (x, y) — лапки внизу, голова в бік руху
  c.save(); c.translate(x, y); c.scale((dir || 1) * (s || 1), s || 1); c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = INK; c.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) { const k = Math.sin(t * 14 + i * 2) * 2.5; c.beginPath(); c.moveTo(-4 + i * 4, -7); c.lineTo(-7 + i * 4 + k, 0); c.stroke(); }
  c.fillStyle = '#3a2418'; ell(c, -7, -9, 5, 4); c.fill(); c.stroke(); ell(c, 0, -9, 3, 2.6); c.fill(); c.stroke(); circ(c, 6, -11, 3.6); c.fill(); c.stroke();
  c.fillStyle = '#ffffff'; circ(c, 7.4, -12, 1.2); c.fill(); c.fillStyle = INK; circ(c, 7.8, -12, 0.6); c.fill();
  c.beginPath(); c.moveTo(7, -14); c.quadraticCurveTo(9, -19, 12, -19); c.stroke();
  // лапки-руки тримають листочок угорі
  c.beginPath(); c.moveTo(1, -11); c.lineTo(0, -17); c.moveTo(5, -13); c.lineTo(5, -18); c.stroke();
  c.restore();
}
function leaf45(c, x, y, w, col) {
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.3; c.fillStyle = col || '#6ccf58';
  c.beginPath(); c.moveTo(x, y + 3); c.quadraticCurveTo(x + w * 0.5, y - 7, x + w, y + 3); c.quadraticCurveTo(x + w * 0.5, y + 9, x, y + 3); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(40,90,30,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 3, y + 3); c.lineTo(x + w - 3, y + 2); c.stroke();
  for (let i = 1; i < 4; i++) { const xx = x + w * i / 4; c.beginPath(); c.moveTo(xx, y + 2.5); c.lineTo(xx + 4, y - 1); c.moveTo(xx, y + 2.5); c.lineTo(xx + 4, y + 6); c.stroke(); }
  c.restore();
}
function drawAntLoop45(c, a, t) {
  // стебла, якими мурахи лізуть, і гілочка-місток угорі
  c.save(); c.lineCap = 'round';
  for (const [x, gy] of [[a.cx0, a.gy0], [a.cx1, a.gy1]]) {
    c.strokeStyle = '#3a8a3a'; c.lineWidth = 7; c.beginPath(); c.moveTo(x + 14, gy); c.lineTo(x + 14, a.top + 24); c.stroke();
    c.strokeStyle = '#6ccf58'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 14, gy); c.lineTo(x + 14, a.top + 24); c.stroke();
    // мурашник біля землі
    c.fillStyle = '#a8744a'; c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - 30, gy); c.quadraticCurveTo(x, gy - 30, x + 30, gy); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#3a2418'; ell(c, x, gy - 6, 9, 6); c.fill();
  }
  c.strokeStyle = '#8a5a30'; c.lineWidth = 6; c.beginPath(); c.moveTo(a.cx0 + 10, a.top + 22); c.lineTo(a.cx1 + 18, a.top + 22); c.stroke();
  c.strokeStyle = '#b8844a'; c.lineWidth = 3; c.beginPath(); c.moveTo(a.cx0 + 10, a.top + 21); c.lineTo(a.cx1 + 18, a.top + 21); c.stroke();
  c.restore();
}
function drawLeafMover45(c, m) {
  if (m.state === 'gone') return;
  const a = G.antLoops[m.loop], t = G.t, cx = m.x + m.w / 2;
  const vertical = Math.abs(cx - a.cx0) < 2 || Math.abs(cx - a.cx1) < 2, dir = Math.abs(cx - a.cx1) < 2 && vertical ? 1 : 1;
  const gy = cx < (a.cx0 + a.cx1) / 2 ? a.gy0 : a.gy1;
  if (vertical && m.y + 22 < gy) { c.save(); c.translate(cx + 8, m.y + 14); c.rotate(Math.abs(cx - a.cx0) < 2 ? -Math.PI / 2 : Math.PI / 2); antBody45(c, 0, 0, 1, t, 1); c.restore(); }
  else if (!vertical) antBody45(c, cx - 4, m.y + 21, dir, t, 1);
  leaf45(c, m.x, m.y, m.w);
}
function drawMaple45(c, m) {
  if (m.state === 'gone') return;
  const x = m.x + m.w / 2, y = m.y + 3, sp = Math.sin(m.ph * 5);
  c.save(); c.translate(x, y); c.lineJoin = 'round'; c.lineCap = 'round';
  // пара крилаток кленового насіння: два прозорі крильця з жилками ростуть від горішків угору-вбік
  for (const s of [-1, 1]) {
    c.save(); c.scale(s * (0.7 + 0.3 * Math.abs(sp)), 1); c.rotate(-0.32);
    const g = c.createLinearGradient(0, 0, 20, 0); g.addColorStop(0, '#d9a040'); g.addColorStop(1, '#ffe08a');
    c.fillStyle = g; c.strokeStyle = '#8a5a20'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(1, 1); c.quadraticCurveTo(8, -7, 19, -6); c.quadraticCurveTo(23, -2, 19, 2); c.quadraticCurveTo(10, 4, 1, 3); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(140,90,30,.55)'; c.lineWidth = 0.8;
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(3 + k * 3, 1); c.quadraticCurveTo(7 + k * 3, -3, 10 + k * 3, -5 + k * 0.5); c.stroke(); }
    c.restore();
  }
  c.fillStyle = '#9a5a24'; c.strokeStyle = INK; c.lineWidth = 1.1;
  ell(c, -3, 3, 4, 3.4); c.fill(); c.stroke(); ell(c, 3, 3, 4, 3.4); c.fill(); c.stroke();
  c.restore();
}
const drawMover21base45 = drawMover21;
drawMover21 = function (c, m) {
  if (m.leaf45) { drawLeafMover45(c, m); return true; }
  if (m.maple45) { drawMaple45(c, m); return true; }
  return drawMover21base45(c, m);
};

/* ===== «Скільки ніжок?» ===== */
function drawCritter45(c, k, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.2;
  if (k === 'ant') { antBody45(c, 0, 8, 1, 0, 1); }
  else if (k === 'spider') {
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(sd * 4, -2 + i * 2); c.quadraticCurveTo(sd * 10, -8 + i * 3, sd * 13, 2 + i * 2.5); c.stroke(); }
    c.fillStyle = '#4a3a6a'; ell(c, 0, 0, 6, 7); c.fill(); c.stroke(); circ(c, 0, -7, 4); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, -1.6, -8, 1.3); c.fill(); circ(c, 1.6, -8, 1.3); c.fill();
  } else if (k === 'ladybug') {
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(sd * 6, -2 + i * 4); c.lineTo(sd * 10, i * 4); c.stroke(); }
    c.fillStyle = '#e8303a'; circ(c, 0, 1, 8); c.fill(); c.stroke(); c.fillStyle = INK; circ(c, 0, -8, 4); c.fill(); c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 9); c.stroke();
    for (const [dx, dy] of [[-4, -1], [4, -1], [-3, 4], [3, 4]]) { circ(c, dx, dy, 1.6); c.fill(); }
  } else if (k === 'bird') {
    c.fillStyle = '#7ac0ff'; ell(c, 0, 0, 8, 6.5); c.fill(); c.stroke(); circ(c, 6, -5, 4.4); c.fill(); c.stroke();
    c.fillStyle = '#ffc23f'; c.beginPath(); c.moveTo(10, -5); c.lineTo(14, -4); c.lineTo(10, -3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = INK; circ(c, 7, -6, 0.9); c.fill();
    c.strokeStyle = '#e09030'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-2, 6); c.lineTo(-3, 11); c.moveTo(2, 6); c.lineTo(3, 11); c.stroke();
  } else if (k === 'cat') {
    c.fillStyle = '#ffb060'; ell(c, -2, 0, 9, 6); c.fill(); c.stroke(); circ(c, 7, -5, 5); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(4, -9); c.lineTo(5, -13); c.lineTo(7, -10); c.moveTo(8, -10); c.lineTo(10, -13); c.lineTo(11, -8); c.fill(); c.stroke();
    for (const x of [-8, -4, 2, 5]) { c.beginPath(); c.moveTo(x, 5); c.lineTo(x, 11); c.stroke(); }
    c.fillStyle = INK; circ(c, 6, -6, 0.8); c.fill(); circ(c, 9, -6, 0.8); c.fill();
  } else if (k === 'snail') {
    c.fillStyle = '#c8e090'; c.beginPath(); c.moveTo(-10, 6); c.lineTo(10, 6); c.quadraticCurveTo(14, 4, 12, -2); c.lineTo(10, 2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e8a050'; circ(c, -1, -1, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(-1, -1, 3.5, 0, TAU * 0.8); c.stroke();
    c.beginPath(); c.moveTo(11, -1); c.lineTo(12, -7); c.moveTo(12, 0); c.lineTo(15, -5); c.stroke();
  }
  c.restore();
}
function drawLegsBoard45(c, q, t) {
  const o = q.opts[1], cx = o.tx * T + 12, y = 2 * T - 8, n = q.who.length, w = Math.max(100, n * 36 + 24), h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#6a8a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 34, y); c.lineTo(cx - 26, y - 22); c.moveTo(cx + 34, y); c.lineTo(cx + 26, y - 22); c.stroke();
  c.fillStyle = '#4a7a3a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.solved ? '#e8ffe0' : '#f4ffe8'); g.addColorStop(1, q.solved ? '#c8f4c0' : '#d8f0c0');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  txt24(c, 'Скільки ніжок?', cx, y + 11, 11, '#2a5a2a', '#ffffff', 3);
  const x0 = cx - (n - 1) * 36 / 2;
  for (let i = 0; i < n; i++) { const x = x0 + i * 36; drawCritter45(c, q.who[i], x, y + 36 + Math.sin(t * 3 + i) * 1, 1.2, t); if (i < n - 1) txt24(c, '+', x + 18, y + 36, 11, '#2a5a2a', '#ffffff', 0.1); if (q.solved) txt24(c, String(LEGS45[q.who[i]]), x, y + 54, 9, '#2a7a2a', '#ffffff', 2); }
  if (!q.solved) txt24(c, '?', cx + w / 2 - 10, y + 54, 12, '#ff4fa3', '#ffffff', 2);
  c.restore();
}
function drawLegsCard45(c, q, o, t) {
  const good = q.solved && o.n === q.ans, bad = q.wrongT > 0 && q.wrongTx === o.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#f4ffe8';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  txt24(c, String(o.n), x, y + T / 2 - 3, 15, INK, '#ffffff', 3);
  if (!q.solved) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}
const drawQuizBoardBase45 = drawQuizBoard;
drawQuizBoard = function (c, q, t) { if (q.kind === 'legs') return drawLegsBoard45(c, q, t); return drawQuizBoardBase45(c, q, t); };
const drawAnswerCardBase45 = drawAnswerCard;
drawAnswerCard = function (c, q, o, t) { if (q.kind === 'legs') return drawLegsCard45(c, q, o, t); return drawAnswerCardBase45(c, q, o, t); };

/* ===== Світ ===== */
function drawWorld44(c, t, vis) {
  if (G.antLoops) for (const a of G.antLoops) if (vis(a.cx0, a.cx1 - a.cx0 + 60)) drawAntLoop45(c, a, t);
  const B = G.boss;
  if (B && B.kind === 'spider') drawSpiderArena45(c, B, t);
}
const drawWorld43base45 = drawWorld43;
drawWorld43 = function (c, t, vis) { drawWorld43base45(c, t, vis); drawWorld44(c, t, vis); };

/* ===== Наліпки ===== */
const drawSticker36base45 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'ant45') { leaf45(c, -14, -14, 28); antBody45(c, -2, 10, 1, 0, 1.1); }
  else if (k === 'anthill45') { c.fillStyle = '#a8744a'; c.beginPath(); c.moveTo(-15, 12); c.quadraticCurveTo(0, -22, 15, 12); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#3a2418'; ell(c, 0, 6, 4, 3); c.fill(); ell(c, -5, -2, 2, 1.6); c.fill(); ell(c, 5, 0, 2, 1.6); c.fill(); }
  else if (k === 'maple45') { drawMaple45(c, { x: -18, y: -4, w: 36, ph: 0.3, state: 'on' }); }
  else if (k === 'ladybug45') { c.save(); c.scale(1.4, 1.4); drawCritter45(c, 'ladybug', 0, 1, 1, 0); c.restore(); }
  else if (k === 'spider45') { c.save(); c.scale(0.5, 0.5); drawSpiderBody45(c, 0, 'happy'); c.restore(); }
  else drawSticker36base45(c, k);
};

/* ===== Павук Плетун ===== */
function drawSpiderBody45(c, t, mood) {
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 2;
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const w = Math.sin(t * 8 + i) * 2; c.beginPath(); c.moveTo(sd * 8, -4 + i * 4); c.quadraticCurveTo(sd * 22, -18 + i * 7 + w, sd * 28, 6 + i * 5); c.stroke(); }
  c.fillStyle = '#5a3a8a'; ell(c, 0, 6, 15, 13); c.fill(); c.stroke();
  c.fillStyle = '#7a5aaa'; for (const [dx, dy] of [[-6, 4], [6, 4], [0, 11]]) { circ(c, dx, dy, 3); c.fill(); }
  c.fillStyle = '#6a4a9a'; circ(c, 0, -9, 10); c.fill(); c.stroke();
  if (mood === 'dizzy') { c.lineWidth = 1.4; for (const x of [-4, 4]) { c.beginPath(); c.arc(x, -10, 2.6, 0, TAU * 0.8); c.stroke(); } }
  else {
    c.fillStyle = '#ffffff'; for (const x of [-4, 4]) { circ(c, x, -10, 3.4); c.fill(); c.stroke(); }
    c.fillStyle = INK; for (const x of [-4, 4]) { circ(c, x + 0.6, -10, 1.6); c.fill(); }
    c.fillStyle = '#ffffff'; circ(c, -8, -14, 1.4); c.fill(); circ(c, 8, -14, 1.4); c.fill();
    c.lineWidth = 1.6; c.beginPath(); if (mood === 'happy') c.arc(0, -5, 3.4, 0.2, Math.PI - 0.2); else { c.moveTo(-3, -4); c.quadraticCurveTo(0, -6, 3, -4); } c.stroke();
    if (mood === 'grumpy') { c.beginPath(); c.moveTo(-7, -15); c.lineTo(-2, -13); c.moveTo(7, -15); c.lineTo(2, -13); c.stroke(); }
  }
  c.restore();
}
function drawSpiderArena45(c, B, t) {
  const A = G.arena;
  // павутина вгорі арени
  c.save(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(A.x0, B.top - 26); c.lineTo(A.x1, B.top - 26); c.stroke();
  for (let x = A.x0 + 40; x < A.x1; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 40, B.top - 26); c.lineTo(x + 80, 0); c.stroke(); }
  c.restore();
  if (B.state === 'aim') { const k = clamp(B.st / 0.9, 0, 1); c.save(); c.fillStyle = `rgba(40,20,60,${0.15 + 0.3 * k})`; ell(c, B.tx, B.gy - 1, 16 + 6 * k, 4); c.fill(); c.restore(); }
}
function drawSpiderBoss(c, B, t) {
  const st = B.state, mood = B.dead ? 'happy' : st === 'dizzy' || st === 'snap' ? 'dizzy' : 'grumpy';
  // ниточка
  if (st !== 'dizzy' && st !== 'snap') { c.save(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = st === 'bottom' ? 2 : 1.4; c.beginPath(); c.moveTo(B.x, B.top - 26); c.lineTo(B.x, B.y - 16); c.stroke(); if (st === 'bottom') { c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 10); c.strokeStyle = '#ff4fa3'; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(B.x - 6, B.y - 70); c.lineTo(B.x - 6, B.y - 24); c.stroke(); c.setLineDash([]); } c.restore(); }
  else if (st === 'snap') { c.save(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(B.x, B.top - 26); c.lineTo(B.x + Math.sin(t * 20) * 6, B.top + 30 - B.st * 60); c.stroke(); c.restore(); }
  c.save(); c.translate(B.x, B.y); if (B.flash > 0) c.globalAlpha = 0.6;
  if (st === 'dizzy') c.rotate(Math.PI); else if (st === 'climb' || st === 'drop') c.rotate(0);
  drawSpiderBody45(c, t, mood);
  c.restore();
  if (st === 'dizzy' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x + Math.cos(a) * 16, B.y - 18 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
  if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x - 20, B.y - 30 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.6); c.fill(); c.restore(); }
}
function drawWeb45(c, b) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.t * 4);
  c.fillStyle = 'rgba(255,255,255,.9)'; c.strokeStyle = 'rgba(120,100,160,.8)'; c.lineWidth = 1; circ(c, 0, 0, 6.5); c.fill(); c.stroke();
  c.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; c.moveTo(Math.cos(a) * -6, Math.sin(a) * -6); c.lineTo(Math.cos(a) * 6, Math.sin(a) * 6); } c.stroke();
  c.restore();
}
function drawWebbed45(c, P, t) {
  if (!(P.webT > 0)) return;
  c.save(); c.globalAlpha = Math.min(1, P.webT); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1;
  const x = P.x + P.w / 2, y = P.y + P.h / 2;
  for (let k = 0; k < 5; k++) { const a = k * 1.3 + 0.3; c.beginPath(); c.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); c.lineTo(x - Math.cos(a) * 14, y - Math.sin(a) * 12); c.stroke(); }
  c.restore();
}
const drawOver37base45 = drawOver37;
drawOver37 = function (c, P, t) { drawOver37base45(c, P, t); drawWebbed45(c, P, t); };
