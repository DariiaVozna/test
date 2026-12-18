'use strict';
/* ===== Частина 40 «Новорічна ніч»: теми й нічні фони, гірлянда-місток, зорепад, «Що далі?», Хлопавка Бабах ===== */
Object.assign(THEMES, {
  nyforest: Object.assign({}, THEMES.winterfest, { sky: ['#0e1440', '#27306e', '#4f4a92'], panel: '#0a0f2a', fill: '#8f7fc0', fillLo: '#7a6aae' }),
  nyrink: Object.assign({}, THEMES.ice, { sky: ['#101a48', '#2a3a80', '#5a6ab0'], panel: '#0c1534' }),
  nycity: Object.assign({}, THEMES.citynight, { sky: ['#0d1238', '#232c66', '#46468c'], top: '#ffffff', topHi: '#ffffff', topLo: '#d8e4f4', topStyle: 'snow' }),
  nysquare: Object.assign({}, THEMES.winterfest, { sky: ['#140e3c', '#33246a', '#62408e'], panel: '#110a2c', fill: '#a88ac8', fillLo: '#9276b6' }),
  popperroof: Object.assign({}, THEMES.citynight, { sky: ['#120c34', '#2e2264', '#5a3c88'], top: '#ffffff', topHi: '#ffffff', topLo: '#d8e4f4', topStyle: 'snow' }),
});

/* ===== Нічні фони: зорі, місяць, ялинки з вогниками, місто, салют ===== */
function nightStars40(c, viewW, camX, t, n) {
  const R = rng(4040);
  for (let i = 0; i < n; i++) {
    const x = wrapX(R() * 1600 - camX * 0.04, viewW + 20) - 10, y = R() * 150, tw = 0.5 + 0.5 * Math.sin(t * (1.5 + R()) + i);
    c.fillStyle = `rgba(255,255,235,${0.35 + tw * 0.6})`; circ(c, x, y, 0.6 + R() * 1.1); c.fill();
    if (i % 9 === 0) sparkle(c, x, y, 1.2 + tw, 'rgba(255,255,255,.8)');
  }
}
function moon40(c, x, y) {
  const g = c.createRadialGradient(x, y, 4, x, y, 46); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.32, 'rgba(255,248,215,.95)'); g.addColorStop(0.38, 'rgba(255,248,215,.25)'); g.addColorStop(1, 'rgba(255,248,215,0)');
  c.fillStyle = g; circ(c, x, y, 46); c.fill();
  c.fillStyle = 'rgba(220,210,170,.5)'; circ(c, x - 4, y - 3, 3); c.fill(); circ(c, x + 5, y + 4, 2.2); c.fill();
}
function fir40(c, x, base, h, col, t, lights) {
  c.fillStyle = col;
  for (let i = 0; i < 3; i++) { const w = h * (0.42 - i * 0.1), y0 = base - i * h * 0.27; c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x, y0 - h * 0.46); c.lineTo(x + w, y0); c.closePath(); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 3; i++) { const w = h * (0.42 - i * 0.1), y0 = base - i * h * 0.27; c.beginPath(); c.moveTo(x - w * 0.5, y0 - h * 0.2); c.lineTo(x, y0 - h * 0.46); c.lineTo(x + w * 0.5, y0 - h * 0.2); c.quadraticCurveTo(x, y0 - h * 0.28, x - w * 0.5, y0 - h * 0.2); c.fill(); }
  if (lights) for (let i = 0; i < 7; i++) {
    const k = i / 6, y = base - h * 0.08 - k * h * 0.62, w = h * 0.36 * (1 - k * 0.75), lx = x + (i % 2 ? w : -w) * 0.6;
    const on = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7 + x * 0.05);
    c.fillStyle = GARLAND_COLS[(i + Math.floor(x)) % 5]; c.globalAlpha = on; circ(c, lx, y, 1.8); c.fill(); c.globalAlpha = 1;
  }
}
function firework40(c, x, y, k, col) {
  // k від 0 до 1: розліт іскор
  const r = 6 + k * 30, a = Math.max(0, 1 - k * 1.1);
  c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 1.6; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; c.beginPath(); c.moveTo(x + Math.cos(an) * r * 0.55, y + Math.sin(an) * r * 0.55 + k * 6); c.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r + k * 8); c.stroke(); }
  c.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { const an = i * TAU / 6 + 0.3; circ(c, x + Math.cos(an) * r * 1.05, y + Math.sin(an) * r * 1.05 + k * 9, 1.2); c.fill(); }
  c.restore();
}
function fireworks40(c, viewW, camX, t, n) {
  for (let i = 0; i < n; i++) {
    const per = 2.6 + i * 0.7, ph = (t + i * 1.3) % per, x = wrapX(i * 230 + 80 - camX * 0.08, viewW + 200) - 100, y = 40 + (i % 3) * 22;
    if (ph < 0.6) { c.fillStyle = 'rgba(255,240,200,.9)'; circ(c, x, y + 90 - ph / 0.6 * 90, 1.6); c.fill(); }
    else if (ph < 2) firework40(c, x, y, (ph - 0.6) / 1.4, ['#ff7ab8', '#ffd23f', '#7fe0ff', '#b9a0ff', '#7fe08a'][i % 5]);
  }
}
function bgNyForest(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 70); moon40(c, viewW * 0.82, 48);
  hill(c, viewW, 168, 14, 0.008, 0.6, camX * 0.1, '#3a4790');
  for (let i = 0; i < 9; i++) { const x = wrapX(i * 120 - camX * 0.18, viewW + 160) - 80; fir40(c, x, 180 + (i % 3) * 6, 60 + (i % 3) * 14, '#26346e', t, i % 3 === 1); }
  hill(c, viewW, 200, 10, 0.016, 2, camX * 0.35, '#e8f0ff');
  for (let i = 0; i < 7; i++) { const x = wrapX(i * 150 + 40 - camX * 0.4, viewW + 200) - 100; fir40(c, x, 214, 70, '#2f5a6e', t, true); }
  snowfall30(c, viewW, camX, t, 34);
}
function bgNyRink(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 60); moon40(c, viewW * 0.18, 46);
  // північне сяйво
  c.save(); for (let i = 0; i < 3; i++) { c.globalAlpha = 0.18; c.fillStyle = ['#7fffd0', '#9fd8ff', '#d0a8ff'][i]; c.beginPath(); c.moveTo(0, 60 + i * 14); for (let x = 0; x <= viewW + 10; x += 10) c.lineTo(x, 60 + i * 14 + Math.sin((x + camX * 0.05) * 0.012 + t * 0.6 + i) * 18); c.lineTo(viewW, 0); c.lineTo(0, 0); c.closePath(); c.fill(); } c.restore();
  hill(c, viewW, 176, 18, 0.009, 1.2, camX * 0.12, '#c8dcf4');
  for (let i = 0; i < 6; i++) { const x = wrapX(i * 170 - camX * 0.3, viewW + 200) - 100; fir40(c, x, 196, 62, '#3a6a7e', t, i % 2 === 0); }
  hill(c, viewW, 210, 6, 0.02, 0.4, camX * 0.45, '#eef6ff');
  snowfall30(c, viewW, camX, t, 26);
}
function bgNyCity(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 45); fireworks40(c, viewW, camX, t, 4);
  for (const [f, base, col, win] of [[0.15, 150, '#262a5e', 'rgba(255,220,140,.55)'], [0.32, 176, '#1c1f48', 'rgba(255,230,160,.8)']]) {
    for (let i = 0; i < 12; i++) {
      const w = 40 + (i * 37) % 30, h = 50 + (i * 53) % 60, x = wrapX(i * 78 - camX * f, viewW + 160) - 80, y = base - h + 60;
      c.fillStyle = col; c.fillRect(x, y, w, VIEW_H - y);
      c.fillStyle = '#ffffff'; rr(c, x - 2, y - 3, w + 4, 5, 2.5); c.fill();
      c.fillStyle = win; for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) if (((i * 7 + r * 3 + k) % 4) !== 0) c.fillRect(x + 6 + k * 12, y + 10 + r * 14, 6, 7);
    }
  }
  snowfall30(c, viewW, camX, t, 30);
}
function bgNySquare(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 50); fireworks40(c, viewW, camX, t, 5);
  // велика ялинка на площі
  const tx = wrapX(420 - camX * 0.2, viewW + 600) - 300;
  fir40(c, tx, 214, 170, '#1f6a4a', t, true);
  c.fillStyle = '#ffd23f'; starPath(c, tx, 214 - 170 * 0.81 - 6, 9, 4, 0); c.fill();
  hill(c, viewW, 206, 6, 0.012, 0.3, camX * 0.3, '#d8e4fa');
  for (let i = 0; i < 6; i++) { const x = wrapX(i * 160 + 60 - camX * 0.35, viewW + 200) - 100; c.fillStyle = '#3a2a5a'; c.fillRect(x, 168, 3, 46); c.fillStyle = 'rgba(255,220,140,.9)'; circ(c, x + 1.5, 166, 5); c.fill(); }
  snowfall30(c, viewW, camX, t, 30);
}
function bgPopperRoof(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 50); moon40(c, viewW * 0.75, 44); fireworks40(c, viewW, camX, t, 6);
  for (let i = 0; i < 10; i++) {
    const w = 46 + (i * 29) % 26, h = 60 + (i * 41) % 50, x = wrapX(i * 96 - camX * 0.2, viewW + 160) - 80, y = 214 - h;
    c.fillStyle = '#211c50'; c.fillRect(x, y, w, VIEW_H - y); c.fillStyle = '#ffffff'; rr(c, x - 2, y - 3, w + 4, 5, 2.5); c.fill();
    c.fillStyle = 'rgba(255,220,150,.7)'; for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) if ((i + r + k) % 3) c.fillRect(x + 6 + k * 13, y + 10 + r * 15, 6, 7);
  }
  snowfall30(c, viewW, camX, t, 24);
}
Object.assign(BG2, { nyforest: bgNyForest, nyrink: bgNyRink, nycity: bgNyCity, nysquare: bgNySquare, popperroof: bgPopperRoof });

/* ===== Гірлянда-місток ===== */
function drawBulb40(c, x, y, col, on, warn, t) {
  // x, y — лівий верхній кут плитки
  const cx = x + T / 2, cy = y + 8;
  c.save(); c.lineJoin = 'round';
  if (on) {
    const a = warn && Math.floor(t * 14) % 2 ? 0.45 : 1;
    const g = c.createRadialGradient(cx, cy, 2, cx, cy, 22); g.addColorStop(0, col); g.addColorStop(0.4, col + '66'); g.addColorStop(1, col + '00');
    c.globalAlpha = 0.7 * a; c.fillStyle = g; circ(c, cx, cy, 22); c.fill(); c.globalAlpha = a;
    c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 1.3; rr(c, x + 2, y, T - 4, 15, 7); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.85)'; rr(c, x + 5, y + 2, T - 10, 4, 2); c.fill();
  } else {
    c.fillStyle = 'rgba(200,210,235,.35)'; c.strokeStyle = 'rgba(59,31,79,.55)'; c.lineWidth = 1.2; rr(c, x + 2, y, T - 4, 15, 7); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; rr(c, x + 5, y + 2, T - 10, 3, 1.5); c.fill();
  }
  c.globalAlpha = 1;
  // цоколь знизу
  c.fillStyle = '#c9b06a'; c.strokeStyle = INK; c.lineWidth = 1; rr(c, cx - 4, y + 14, 8, 5, 1.5); c.fill(); c.stroke();
  c.restore();
}
function drawGarland40(c, g, t) {
  const y = g.row * T, x0 = g.x0 * T, x1 = g.x1 * T;
  c.save(); c.lineCap = 'round';
  // стовпчики з ліхтариками
  for (const px of [x0 - 6, x1 + 6]) {
    c.fillStyle = '#5a4a7a'; c.strokeStyle = INK; c.lineWidth = 1.2; rr(c, px - 3, y - 26, 6, VIEW_H - y + 30, 2); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, px - 5, y - 30, 10, 5, 2.5); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; circ(c, px, y - 34, 4); c.fill(); c.stroke();
  }
  // провід
  c.strokeStyle = '#2a5a3a'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x0 - 6, y - 24);
  for (let i = 0; i <= g.n; i++) c.lineTo(x0 + i * T, y + 20 + Math.sin(i * 1.7) * 1.5);
  c.lineTo(x1 + 6, y - 24); c.stroke();
  c.restore();
  for (const m of G.movers) if (m.garland && m.gi === g.gi) drawBulb40(c, m.x, m.y, GARLAND_COLS[m.i % 5], m.state !== 'gone', m.warn, t);
}
const drawMover21base40 = drawMover21;
drawMover21 = function (c, m) { if (m.garland) return true; return drawMover21base40(c, m); };

/* ===== Зорепад ===== */
function drawFall40(c, f, t) {
  if (f.k === 'lump') {
    // тінь на снігу росте, поки грудка падає
    const k = clamp(1 - (f.gy - f.y) / 260, 0.15, 1);
    c.save(); c.fillStyle = `rgba(40,30,90,${0.18 + k * 0.3})`; ell(c, f.x, f.gy - 1, 6 + k * 8, 2 + k * 2); c.fill();
    c.fillStyle = '#ffffff'; c.strokeStyle = INK; c.lineWidth = 1.2; circ(c, f.x, f.y, 8); c.fill(); c.stroke();
    c.fillStyle = '#dbe8ff'; circ(c, f.x + 2, f.y + 2, 4); c.fill();
    c.restore(); return;
  }
  const a = f.rest ? Math.min(1, f.life * 1.5) : 1;
  c.save(); c.globalAlpha = a;
  if (!f.rest) {
    c.strokeStyle = f.k === 'comet' ? 'rgba(255,255,255,.6)' : 'rgba(255,240,170,.55)'; c.lineWidth = f.k === 'comet' ? 4 : 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x - 4, f.y - (f.k === 'comet' ? 34 : 16)); c.stroke();
    if (f.k === 'comet') for (let i = 0; i < 6; i++) { c.strokeStyle = RAINBOW[i]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(f.x - 3 + i * 1.2, f.y - 4); c.lineTo(f.x - 9 + i * 1.6, f.y - 40); c.stroke(); }
  }
  c.restore();
  c.save(); c.globalAlpha = a;
  if (f.k === 'comet') drawRainbowStar(c, f.x, f.y, t); else drawStar(c, f.x, f.y, f.t * 3 + f.ph, 7);
  c.restore();
}

/* ===== Ялинкові іграшки для «Що далі?» ===== */
function drawOrn40(c, k, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.2 / s;
  if (k === 'rball' || k === 'bball') {
    c.fillStyle = k === 'rball' ? '#ff3f5f' : '#3f8fff'; circ(c, 0, 2, 8); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; c.fillRect(-2.5, -8, 5, 3.4); c.strokeRect(-2.5, -8, 5, 3.4);
    c.fillStyle = 'rgba(255,255,255,.75)'; ell(c, -3, -1, 2, 3, 0.5); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4 / s; c.beginPath(); c.moveTo(-7, 3); c.quadraticCurveTo(0, 7, 7, 3); c.stroke();
  } else if (k === 'gstar') {
    c.fillStyle = '#ffd23f'; starPath(c, 0, 1, 9, 4, 0); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, -2, -1, 1.6); c.fill();
  } else if (k === 'bell') {
    c.fillStyle = '#ffc23f'; c.beginPath(); c.moveTo(-8, 6); c.quadraticCurveTo(-7, -8, 0, -8); c.quadraticCurveTo(7, -8, 8, 6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c98a1a'; circ(c, 0, 7, 2.4); c.fill(); c.stroke();
    c.fillStyle = '#ff4f7a'; ell(c, -3, -9, 3, 2, -0.4); c.fill(); c.stroke(); ell(c, 3, -9, 3, 2, 0.4); c.fill(); c.stroke();
  } else if (k === 'gift') {
    c.fillStyle = '#7fd06a'; rr(c, -8, -4, 16, 12, 2); c.fill(); c.stroke();
    c.fillStyle = '#ff4f7a'; c.fillRect(-1.6, -4, 3.2, 12); c.fillRect(-8, 0, 16, 3);
    c.beginPath(); ell(c, -3.5, -6.5, 3.5, 2.2, -0.4); c.fill(); c.stroke(); c.beginPath(); ell(c, 3.5, -6.5, 3.5, 2.2, 0.4); c.fill(); c.stroke();
  } else if (k === 'cane') {
    const path = () => { c.beginPath(); c.moveTo(3, 9); c.lineTo(3, -3); c.arc(-1, -3, 4, 0, Math.PI, true); c.lineTo(-5, 0); };
    c.lineWidth = 5 / s; c.strokeStyle = INK; path(); c.stroke();
    c.lineWidth = 3.4 / s; c.strokeStyle = '#ffffff'; path(); c.stroke();
    c.setLineDash([2.2, 2.2]); c.strokeStyle = '#ff3f5f'; path(); c.stroke(); c.setLineDash([]);
  }
  c.restore();
}
function drawPatternBoard40(c, q, t) {
  const o = q.opts[1], cx = o.tx * T + 12, y = 2 * T - 8, n = q.seq.length + 1, w = n * 21 + 14, h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 34, y); c.lineTo(cx - 26, y - 22); c.moveTo(cx + 34, y); c.lineTo(cx + 26, y - 22); c.stroke();
  c.fillStyle = '#2a3a7a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.solved ? '#e8ffe0' : '#f4f0ff'); g.addColorStop(1, q.solved ? '#c8f4c0' : '#dcd4ff');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  // гірлянда згори дошки
  for (let i = 0; i < 7; i++) { const lx = cx - w / 2 + 6 + i * (w - 12) / 6; c.fillStyle = GARLAND_COLS[i % 5]; c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4 + i); circ(c, lx, y - 5, 2.4); c.fill(); }
  c.globalAlpha = 1;
  txt24(c, 'Що далі?', cx, y + 13, 12, '#2a2a6a', '#ffffff', 3);
  const x0 = cx - (n - 1) * 21 / 2;
  for (let i = 0; i < q.seq.length; i++) drawOrn40(c, q.seq[i], x0 + i * 21, y + 40, 0.95, t);
  const qx = x0 + q.seq.length * 21;
  if (q.solved) drawOrn40(c, q.ans, qx, y + 40, 0.95, t);
  else { c.fillStyle = '#ffffff'; c.strokeStyle = '#ff4fa3'; c.lineWidth = 1.4; c.setLineDash([3, 2]); rr(c, qx - 10, y + 29, 20, 22, 4); c.fill(); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); txt24(c, '?', qx, y + 41, 15, '#ff4fa3', '#ffffff', 3); c.globalAlpha = 1; }
  c.restore();
}
function drawPatternCard40(c, q, o, t) {
  const good = q.solved && o.n === q.ans, bad = q.wrongT > 0 && q.wrongTx === o.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = o.tx * T + 12 + wob, y = o.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#f6f2ff';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  drawOrn40(c, o.n, x, y + T / 2 - 4, 1, t);
  if (!q.solved) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + o.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}
const drawQuizBoardBase40 = drawQuizBoard;
drawQuizBoard = function (c, q, t) { if (q.kind === 'pattern') return drawPatternBoard40(c, q, t); return drawQuizBoardBase40(c, q, t); };
const drawAnswerCardBase40 = drawAnswerCard;
drawAnswerCard = function (c, q, o, t) { if (q.kind === 'pattern') return drawPatternCard40(c, q, o, t); return drawAnswerCardBase40(c, q, o, t); };

/* ===== Світ ===== */
function drawWorld39(c, t, vis) {
  if (G.garlands) for (const g of G.garlands) if (g.x1 * T > G.cam - 60 && g.x0 * T < G.cam + viewW + 60) drawGarland40(c, g, t);
  if (G.falls) for (const f of G.falls) if (vis(f.x)) drawFall40(c, f, t);
}
const drawWorld38base40 = drawWorld38;
drawWorld38 = function (c, t, vis) { drawWorld38base40(c, t, vis); drawWorld39(c, t, vis); };

/* ===== Наліпки ===== */
const drawSticker36base40 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'garland40') {
    c.strokeStyle = '#2a5a3a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(0, 6, 14, -6); c.stroke();
    for (let i = 0; i < 5; i++) { const x = -11 + i * 5.5, y = -4 + Math.sin(i / 4 * Math.PI) * 5; c.fillStyle = GARLAND_COLS[i]; c.strokeStyle = INK; c.lineWidth = 1; ell(c, x, y + 5, 2.6, 4); c.fill(); c.stroke(); }
  } else if (k === 'skate40') {
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-8, -12); c.lineTo(2, -12); c.lineTo(3, -2); c.lineTo(10, 0); c.quadraticCurveTo(13, 3, 10, 5); c.lineTo(-8, 5); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#ff4f7a'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-6, -9 + i * 3); c.lineTo(0, -9 + i * 3); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 1.3; c.beginPath(); c.moveTo(-6, 5); c.lineTo(-6, 9); c.moveTo(7, 5); c.lineTo(7, 9); c.stroke();
    c.strokeStyle = '#9fb0c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-11, 10); c.lineTo(12, 10); c.quadraticCurveTo(15, 10, 14, 7); c.stroke();
  } else if (k === 'shootstar40') {
    for (let i = 0; i < 6; i++) { c.strokeStyle = RAINBOW[i]; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-14 + i, 12 - i * 0.5); c.lineTo(-2 + i * 0.6, 1 - i * 0.6); c.stroke(); }
    c.fillStyle = '#ffd23f'; c.strokeStyle = INK; starPath(c, 4, -4, 10, 4.4, 0.2); c.fill(); c.stroke();
  } else if (k === 'clock40') {
    c.fillStyle = '#fff6d8'; circ(c, 0, 0, 12); c.fill(); c.stroke();
    c.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; circ(c, Math.sin(a) * 9.5, -Math.cos(a) * 9.5, i % 3 ? 0.7 : 1.3); c.fill(); }
    c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -8); c.moveTo(0, 0); c.lineTo(0.5, -6); c.stroke();
    c.fillStyle = '#ff4f7a'; circ(c, 0, 0, 1.6); c.fill();
    sparkle(c, 10, -11, 2.6, '#ffd23f');
  } else if (k === 'popper40') { c.save(); c.scale(0.7, 0.7); c.translate(0, 8); drawPopperBody40(c, 0, 'happy', 1); c.restore(); }
  else drawSticker36base40(c, k);
};

/* ===== Хлопавка Бабах ===== */
function drawPopperBody40(c, t, mood, dir) {
  c.save(); c.scale(dir || 1, 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.5;
  // ніжки
  c.fillStyle = '#6a3a8a'; ell(c, -6, 20, 4.5, 2.6); c.fill(); c.stroke(); ell(c, 6, 20, 4.5, 2.6); c.fill(); c.stroke();
  // конус-хлопавка зі смужками
  c.save(); c.beginPath(); c.moveTo(-14, -12); c.lineTo(14, -12); c.lineTo(5, 18); c.lineTo(-5, 18); c.closePath(); c.clip();
  c.fillStyle = '#ff5fa8'; c.fillRect(-16, -14, 32, 34);
  c.fillStyle = '#ffd23f'; for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * 9 - 4, -14); c.lineTo(i * 9 + 2, -14); c.lineTo(i * 9 + 12, 20); c.lineTo(i * 9 + 6, 20); c.closePath(); c.fill(); }
  c.restore();
  c.beginPath(); c.moveTo(-14, -12); c.lineTo(14, -12); c.lineTo(5, 18); c.lineTo(-5, 18); c.closePath(); c.stroke();
  // краєчок і конфеті згори
  c.fillStyle = '#ffffff'; ell(c, 0, -12, 14, 3.6); c.fill(); c.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32, r = 9 + (i % 3) * 3 + Math.sin(t * 6 + i) * 1.5; c.fillStyle = RAINBOW[i % 6]; c.save(); c.translate(Math.cos(a) * r, -12 + Math.sin(a) * r * 0.7); c.rotate(i + t * 2); c.fillRect(-1.8, -1, 3.6, 2); c.restore(); }
  // ручки
  c.fillStyle = '#ffd0e4'; circ(c, -13, 2, 2.8); c.fill(); c.stroke(); circ(c, 13, 2, 2.8); c.fill(); c.stroke();
  // обличчя
  c.fillStyle = '#ffffff'; ell(c, -4.5, -3, 3.6, 4.2); c.fill(); c.stroke(); ell(c, 4.5, -3, 3.6, 4.2); c.fill(); c.stroke();
  if (mood === 'dizzy') { c.lineWidth = 1.1; for (const ex of [-4.5, 4.5]) { c.beginPath(); c.arc(ex, -3, 2, 0, TAU * 0.8); c.stroke(); } }
  else { c.fillStyle = INK; circ(c, -4 + (mood === 'grumpy' ? 0.6 : 0), -2.4, 1.6); c.fill(); circ(c, 5 + (mood === 'grumpy' ? 0.6 : 0), -2.4, 1.6); c.fill(); c.fillStyle = '#ffffff'; circ(c, -3.4, -3.2, 0.6); c.fill(); circ(c, 5.6, -3.2, 0.6); c.fill(); }
  c.lineWidth = 1.5; c.beginPath();
  if (mood === 'grumpy') { c.moveTo(-8, -9); c.lineTo(-2, -7.5); c.moveTo(8, -9); c.lineTo(2, -7.5); c.stroke(); c.beginPath(); c.arc(0, 7, 3.6, Math.PI + 0.3, -0.3); c.stroke(); }
  else { c.arc(0, 4, 4, 0.2, Math.PI - 0.2); c.stroke(); }
  c.fillStyle = 'rgba(255,120,170,.6)'; ell(c, -9, 3, 2.4, 1.4); c.fill(); ell(c, 9, 3, 2.4, 1.4); c.fill();
  c.restore();
}
function drawPopperBoss(c, B, t) {
  const st = B.state;
  // кульки на ниточках
  for (const b of B.balloons) {
    if (b.up <= 0) continue;
    const bp = popperBalloonPos(B, b, t), k = b.up, r = POP_R * k;
    c.save(); c.strokeStyle = 'rgba(59,31,79,.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(B.x + b.dx * 0.3, B.y - 18); c.quadraticCurveTo((B.x + bp.x) / 2 + 4, (B.y + bp.y) / 2, bp.x, bp.y + r); c.stroke();
    c.fillStyle = b.c; c.strokeStyle = INK; c.lineWidth = 1.4; ell(c, bp.x, bp.y, r * 0.88, r); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, bp.x - r * 0.35, bp.y - r * 0.4, r * 0.22, r * 0.32, 0.4); c.fill();
    c.fillStyle = b.c; c.beginPath(); c.moveTo(bp.x - 2.5, bp.y + r + 2); c.lineTo(bp.x + 2.5, bp.y + r + 2); c.lineTo(bp.x, bp.y + r - 1); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }
  const mood = B.dead ? 'happy' : st === 'dizzy' ? 'dizzy' : 'grumpy';
  c.save(); c.translate(B.x, B.y); c.scale(1.3, 1.3); if (B.flash > 0) c.globalAlpha = 0.6;
  if (st === 'dizzy') c.rotate(Math.sin(t * 6) * 0.14);
  if (st === 'float' || st === 'rise' || st === 'intro') c.rotate(Math.sin(t * 2) * 0.06);
  drawPopperBody40(c, t, mood, B.dir);
  c.restore();
  if (st === 'dizzy' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x + Math.cos(a) * 16, B.y - 36 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
  if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x + 8, B.y - 34 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.6); c.fill(); c.restore(); }
}
function drawPopBomb40(c, b) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.t * 6); c.lineJoin = 'round';
  c.fillStyle = b.c || '#ff4f7a'; c.strokeStyle = INK; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(-5, -4); c.lineTo(-10, -7); c.lineTo(-10, 7); c.lineTo(-5, 4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(5, -4); c.lineTo(10, -7); c.lineTo(10, 7); c.lineTo(5, 4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#ffffff'; ell(c, 0, 0, 6.5, 5); c.fill(); c.stroke();
  c.fillStyle = b.c || '#ff4f7a'; for (const dx of [-3, 0, 3]) { circ(c, dx, 0, 1.2); c.fill(); }
  c.restore();
  sparkle(c, b.x + Math.cos(b.t * 20) * 3, b.y - 8, 2, '#ffe14d');
}
function drawConfetti40(c, b) {
  c.save();
  for (let i = 0; i < 7; i++) { const dx = -b.vx / 140 * i * 3, dy = Math.sin(b.t * 20 + i) * 3 - 2; c.fillStyle = RAINBOW[i % 6]; c.save(); c.translate(b.x + dx, b.y + dy); c.rotate(b.t * 9 + i); c.fillRect(-2.2, -1.2, 4.4, 2.4); c.restore(); }
  c.restore();
}
