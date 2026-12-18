'use strict';
/* ===== Частина 43 «Літній табір»: теми й фони, рогатка з пунктиром, світлячки й баночка, «Склади слово», Дятел Тук-Тук ===== */
const CAMP_DAY = { sky: ['#8fd8ff', '#c8eeff', '#fff6dc'], panel: '#2a4a2a', top: '#7ddc6e', topHi: '#aef09a', topLo: '#4fae4f', fill: '#b8885a', fillLo: '#a0744a', dots: ['#c89a6a', '#8a5a30', '#e0b080'], block: 'crate', ice: false, topStyle: 'grass', dotShape: 'pebble' };
Object.assign(THEMES, {
  campmeadow: Object.assign({}, THEMES.forest, CAMP_DAY),
  campnight: Object.assign({}, THEMES.forest, { sky: ['#0a0c2a', '#1a1c4a', '#2c2a62'] }),
  lakecamp: Object.assign({}, THEMES.forest, CAMP_DAY, { sky: ['#9ad8ff', '#d0f0ff', '#fff0e0'] }),
  campfire: Object.assign({}, THEMES.forest, CAMP_DAY, { sky: ['#4a2a6a', '#c86a6a', '#ffc08a'], top: '#5aa85a', topHi: '#8ac87a', topLo: '#3a7a3a' }),
  woodpeckeroak: Object.assign({}, THEMES.forest, CAMP_DAY, { sky: ['#a8e0ff', '#d8f2ff', '#fff8e0'] }),
});

/* ===== Фони табору ===== */
function pine43(c, x, base, h, col) {
  c.fillStyle = '#6a4a2a'; c.fillRect(x - 2, base - h * 0.2, 4, h * 0.2);
  c.fillStyle = col; for (let i = 0; i < 3; i++) { const w = h * (0.34 - i * 0.08), y0 = base - h * 0.15 - i * h * 0.25; c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x, y0 - h * 0.42); c.lineTo(x + w, y0); c.closePath(); c.fill(); }
}
function tent43(c, x, base, w, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, base); c.lineTo(x, base - w * 0.7); c.lineTo(x + w / 2, base); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - w * 0.7); c.lineTo(x + w / 2, base); c.closePath(); c.fill();
  c.fillStyle = 'rgba(40,20,20,.55)'; c.beginPath(); c.moveTo(x - w * 0.12, base); c.lineTo(x, base - w * 0.4); c.lineTo(x + w * 0.12, base); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(80,50,30,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, base - w * 0.7); c.lineTo(x, base - w * 0.8); c.stroke();
}
function fire43(c, x, base, t, s) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = '#7a4a2a'; c.save(); c.rotate(0.3); c.fillRect(-14, -3, 28, 5); c.restore(); c.save(); c.rotate(-0.3); c.fillRect(-14, -3, 28, 5); c.restore();
  for (let i = 0; i < 3; i++) { const f = 1 + Math.sin(t * 10 + i * 2) * 0.15; c.fillStyle = ['#ff7a3d', '#ffb23f', '#ffe68a'][i]; c.beginPath(); c.moveTo(-9 + i * 3, -1); c.quadraticCurveTo(-8 + i * 2, -14 * f + i * 3, 0, -22 * f + i * 5); c.quadraticCurveTo(8 - i * 2, -14 * f + i * 3, 9 - i * 3, -1); c.closePath(); c.fill(); }
  c.restore();
}
function bgCampMeadow(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 260 - camX * 0.06 + t * 5, viewW + 300) - 150; puffCloud(c, x, 34 + (i % 2) * 20, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 176, 16, 0.008, 0.3, camX * 0.1, '#a8dca0');
  for (let i = 0; i < 10; i++) { const x = wrapX(i * 95 - camX * 0.18, viewW + 120) - 60; pine43(c, x, 190 + (i % 3) * 5, 70 + (i % 4) * 10, '#3a8a5a'); }
  hill(c, viewW, 200, 8, 0.016, 1.2, camX * 0.35, '#8fd67a');
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 230 + 80 - camX * 0.4, viewW + 260) - 130; tent43(c, x, 214, 46 + (i % 2) * 10, ['#ff7a5a', '#4c9cff', '#ffc23f', '#7fd06a'][i]); }
}
function bgCampNight(c, viewW, camX, t) {
  nightStars40(c, viewW, camX, t, 60); moon40(c, viewW * 0.8, 44);
  hill(c, viewW, 172, 14, 0.008, 0.6, camX * 0.1, '#1e2a4a');
  for (let i = 0; i < 12; i++) { const x = wrapX(i * 80 - camX * 0.2, viewW + 100) - 50; pine43(c, x, 200 + (i % 3) * 6, 80 + (i % 4) * 12, '#142034'); }
  for (let i = 0; i < 14; i++) { const R = rng(70 + i), x = wrapX(R() * 1200 - camX * 0.3, viewW + 40) - 20, y = 120 + R() * 90 + Math.sin(t * 1.5 + i) * 6, a = 0.4 + 0.5 * Math.sin(t * 3 + i * 1.7); c.fillStyle = `rgba(230,255,120,${a})`; circ(c, x, y, 1.6); c.fill(); }
}
function bgLakeCamp(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 250 - camX * 0.06 + t * 4, viewW + 300) - 150; puffCloud(c, x, 30 + (i % 2) * 22, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 160, 20, 0.006, 0.8, camX * 0.08, '#9ac8e8');
  for (let i = 0; i < 10; i++) { const x = wrapX(i * 110 - camX * 0.15, viewW + 140) - 70; pine43(c, x, 178, 60 + (i % 3) * 10, '#3a7a6a'); }
  c.fillStyle = '#6ac0f0'; c.fillRect(0, 178, viewW + 1, 40);
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.2; for (let i = 0; i < 12; i++) { const x = wrapX(i * 70 - camX * 0.3 + t * 8, viewW + 60) - 30, y = 186 + (i % 4) * 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
  const bx = wrapX(300 - camX * 0.3 + t * 6, viewW + 400) - 200; c.fillStyle = '#c98a4a'; c.beginPath(); c.moveTo(bx - 18, 190); c.lineTo(bx + 18, 190); c.lineTo(bx + 12, 197); c.lineTo(bx - 12, 197); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(bx, 160); c.lineTo(bx, 188); c.lineTo(bx + 16, 188); c.closePath(); c.fill();
}
function bgCampfire(c, viewW, camX, t) {
  const sx = viewW * 0.3, g = c.createRadialGradient(sx, 150, 6, sx, 150, 70); g.addColorStop(0, 'rgba(255,220,150,.9)'); g.addColorStop(0.3, 'rgba(255,170,90,.5)'); g.addColorStop(1, 'rgba(255,150,90,0)'); c.fillStyle = g; circ(c, sx, 150, 70); c.fill();
  hill(c, viewW, 168, 14, 0.008, 0.5, camX * 0.1, '#7a4a7a');
  for (let i = 0; i < 10; i++) { const x = wrapX(i * 100 - camX * 0.2, viewW + 120) - 60; pine43(c, x, 196 + (i % 3) * 5, 74 + (i % 4) * 10, '#3a2a4a'); }
  for (let i = 0; i < 3; i++) { const x = wrapX(i * 340 + 160 - camX * 0.4, viewW + 360) - 180; tent43(c, x - 50, 214, 44, ['#ff7a5a', '#4c9cff', '#ffc23f'][i]); fire43(c, x + 20, 212, t, 1); }
}
function bgOak(c, viewW, camX, t) {
  for (let i = 0; i < 4; i++) { const x = wrapX(i * 250 - camX * 0.06 + t * 4, viewW + 300) - 150; puffCloud(c, x, 30 + (i % 2) * 22, 0.9, 'rgba(255,255,255,.95)'); }
  hill(c, viewW, 170, 16, 0.008, 0.2, camX * 0.1, '#b0e0a0');
  for (let i = 0; i < 6; i++) { const x = wrapX(i * 170 - camX * 0.25, viewW + 200) - 100; c.fillStyle = '#7a5a3a'; c.fillRect(x - 5, 150, 10, 64); c.fillStyle = '#5aae5a'; circ(c, x, 140, 30); c.fill(); circ(c, x - 22, 156, 20); c.fill(); circ(c, x + 22, 154, 22); c.fill(); }
  hill(c, viewW, 206, 8, 0.02, 1, camX * 0.4, '#8fd67a');
}
Object.assign(BG2, { campmeadow: bgCampMeadow, campnight: bgCampNight, lakecamp: bgLakeCamp, campfire: bgCampfire, woodpeckeroak: bgOak });

/* ===== Рогатка ===== */
function drawSling43(c, s, t) {
  const P = G.P, inS = P.sling === s, pull = inS && P.charging ? P.charge / SLING_CH : 0;
  const x = s.x, gy = s.gy, top = gy - 46;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  // пунктир — шлях польоту
  if (inS && P.charging) {
    const pts = slingPath(s, P.charge);
    for (let i = 0; i < pts.length; i++) { const p = pts[i]; c.fillStyle = p.end ? '#ff4fa3' : `rgba(255,255,255,${0.95 - i * 0.012})`; circ(c, p.x, p.y, p.end ? 4 : 2.4); c.fill(); if (!p.end) { c.strokeStyle = 'rgba(255,79,163,.6)'; c.lineWidth = 1; c.stroke(); } }
  }
  // рогатина
  c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(x - 4, gy); c.lineTo(x - 4, top + 22); c.lineTo(x - 18, top); c.moveTo(x - 4, top + 22); c.lineTo(x + 10, top); c.stroke();
  c.strokeStyle = '#a8743f'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 4, gy); c.lineTo(x - 4, top + 22); c.lineTo(x - 18, top); c.moveTo(x - 4, top + 22); c.lineTo(x + 10, top); c.stroke();
  // гумка й шкіряна кишенька
  const px = x + 2 - pull * 18, py = gy - 30 + pull * 6;
  c.strokeStyle = '#ff4f7a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - 18, top + 2); c.lineTo(px - 10, py); c.moveTo(x + 10, top + 2); c.lineTo(px + 6, py); c.stroke();
  if (!inS) { c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 1.2; rr(c, px - 12, py - 4, 20, 8, 3); c.fill(); c.stroke(); }
  c.restore();
  if (!inS && s.cool <= 0 && Math.abs(P.x + P.w / 2 - x) < 5 * T) { c.save(); c.globalAlpha = 0.7; c.fillStyle = '#ffffff'; const ay = gy - 60 + Math.sin(t * 5) * 3; c.beginPath(); c.moveTo(x - 6, ay - 6); c.lineTo(x + 6, ay - 6); c.lineTo(x, ay + 2); c.closePath(); c.fill(); c.restore(); }
}
function drawSlingPouchOver43(c, P, t) {
  if (!P.sling) return;
  const s = P.sling, pull = P.charging ? P.charge / SLING_CH : 0, px = s.x + 2 - pull * 18, py = s.gy - 30 + pull * 6;
  c.save(); c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 1.2; rr(c, px - 12, py - 4, 20, 8, 3); c.fill(); c.stroke();
  // смужка сили
  const w = 34, k = pull; c.fillStyle = 'rgba(255,255,255,.9)'; rr(c, s.x - w / 2, s.gy - 96, w, 7, 3.5); c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
  c.fillStyle = k > 0.95 ? '#ff4f7a' : '#7fe08a'; rr(c, s.x - w / 2 + 1, s.gy - 95, (w - 2) * k, 5, 2.5); c.fill();
  c.restore();
}

/* ===== Світлячки й баночка ===== */
function drawFly43(c, f, t) {
  const a = 0.6 + 0.4 * Math.sin(t * 6 + f.ph);
  c.save(); const g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, 12); g.addColorStop(0, `rgba(230,255,120,${a})`); g.addColorStop(1, 'rgba(230,255,120,0)'); c.fillStyle = g; circ(c, f.x, f.y, 12); c.fill();
  c.fillStyle = '#3a3a2a'; ell(c, f.x - 2, f.y, 2.6, 1.8); c.fill(); c.fillStyle = `rgba(240,255,150,${0.8 + 0.2 * a})`; circ(c, f.x + 1.5, f.y + 0.5, 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, f.x - 2, f.y - 2.6, 2.2, 1.2, Math.sin(t * 30) * 0.5); c.fill();
  c.restore();
}
function drawJar43(c, P, t) {
  if (!G.jarN) return;
  const x = P.x + P.w / 2 - P.dir * 14, y = P.y + 14;
  c.save(); c.lineJoin = 'round';
  c.fillStyle = 'rgba(220,250,255,.55)'; c.strokeStyle = INK; c.lineWidth = 1; rr(c, x - 5, y - 6, 10, 12, 3); c.fill(); c.stroke();
  c.fillStyle = '#c98a4a'; c.fillRect(x - 5, y - 8, 10, 3); c.strokeRect(x - 5, y - 8, 10, 3);
  for (let i = 0; i < Math.min(G.jarN, 6); i++) { const a = 0.6 + 0.4 * Math.sin(t * 7 + i * 2); c.fillStyle = `rgba(230,255,120,${a})`; circ(c, x - 2.5 + (i % 3) * 2.5, y - 2 + Math.floor(i / 3) * 4, 1.3); c.fill(); }
  c.restore();
}

/* ===== «Склади слово» ===== */
function drawSylPic43(c, k, x, y, s, t) {
  if (k === 'fish' || k === 'starfish' || k === 'jelly') drawSeaIcon38(c, k, x, y, s, t);
  else if (k === 'duck' || k === 'hen') drawAnimal27(c, k, x, y + 10 * s, 1, t, 0.62 * s);
  else if (k === 'sled' || k === 'watermelon' || k === 'snowman' || k === 'butterfly') drawSeasonIcon39(c, k, x, y, s, t);
  else drawItem26(c, k, x, y, s, t);
}
function drawSyllBoard43(c, q, t) {
  const cx = q.cards[1].tx * T + 12, y = 2 * T - 8, n = q.parts.length, w = Math.max(104, n * 34 + 52), h = 62;
  c.save(); c.lineJoin = 'round';
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(cx - 34, y); c.lineTo(cx - 26, y - 22); c.moveTo(cx + 34, y); c.lineTo(cx + 26, y - 22); c.stroke();
  c.fillStyle = '#3a7a4a'; c.strokeStyle = INK; c.lineWidth = 1.4; rr(c, cx - w / 2 - 4, y - 4, w + 8, h + 8, 7); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, q.done ? '#e8ffe0' : '#fffbe8'); g.addColorStop(1, q.done ? '#c8f4c0' : '#f4e8c0');
  c.fillStyle = g; rr(c, cx - w / 2, y, w, h, 5); c.fill();
  txt24(c, 'Склади слово', cx, y + 11, 11, '#2a5a3a', '#ffffff', 3);
  drawSylPic43(c, q.pic, cx - w / 2 + 22, y + 38, 1.1, t);
  const x0 = cx - w / 2 + 48;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 34, got = i < q.step || q.done;
    c.fillStyle = got ? '#7fe08a' : '#ffffff'; c.strokeStyle = got ? INK : '#c8a868'; c.lineWidth = 1.2; if (!got) c.setLineDash([3, 2]);
    rr(c, x, y + 26, 30, 22, 5); c.fill(); c.stroke(); c.setLineDash([]);
    if (got) txt24(c, q.parts[i], x + 15, y + 38, 11, INK, '#ffffff', 0.1);
    if (i < n - 1) { c.fillStyle = '#8a6a4a'; c.fillRect(x + 30.5, y + 36, 3, 2); }
  }
  c.restore();
}
function drawSyllCard43(c, q, card, t) {
  const good = q.done || (q.okT > 0 && q.okTx === card.tx), bad = q.wrongT > 0 && q.wrongTx === card.tx, wob = bad ? Math.sin(q.wrongT * 40) * 3 : 0;
  const x = card.tx * T + 12 + wob, y = card.ty * T;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.fillStyle = good ? '#7fe08a' : bad ? '#ffb0b0' : '#fff8e0';
  rr(c, x - 17, y - 10, 34, T + 10, 6); c.fill(); c.stroke();
  txt24(c, card.s, x, y + T / 2 - 3, 13, INK, '#ffffff', 3);
  if (!q.done) { c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5 + card.tx); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, y + T + 3); c.lineTo(x + 4, y + T + 3); c.lineTo(x, y + T + 8); c.closePath(); c.fill(); }
  c.restore();
}

/* ===== Світ і поверх єдиноріжки ===== */
function drawWorld42(c, t, vis) {
  const Lg = G.extraLights;
  if (G.slings) for (const s of G.slings) if (vis(s.x, 300)) {
    drawSling43(c, s, t);
    if (Lg) { Lg.push({ x: s.x, y: s.gy - 30, r: 34, a: 0.7 }); if (G.P.sling === s && G.P.charging) { const pts = slingPath(s, G.P.charge); for (let i = 0; i < pts.length; i += 2) Lg.push({ x: pts[i].x, y: pts[i].y, r: 12, a: 0.8 }); } }
  }
  if (G.sylls) for (const q of G.sylls) if (vis(q.cards[1].tx * T, 120)) {
    drawSyllBoard43(c, q, t); for (const cd of q.cards) drawSyllCard43(c, q, cd, t);
    if (Lg) { Lg.push({ x: q.cards[1].tx * T + 12, y: 2 * T + 22, r: 70, a: 0.85 }); for (const cd of q.cards) Lg.push({ x: cd.tx * T + 12, y: cd.ty * T + 6, r: 24, a: 0.75 }); }
  }
  if (G.flies43) for (const f of G.flies43) if (!f.got && vis(f.x)) { drawFly43(c, f, t); if (G.extraLights) G.extraLights.push({ x: f.x, y: f.y, r: 18, a: 0.8 }); }
}
const drawWorld41base43 = drawWorld41;
drawWorld41 = function (c, t, vis) { drawWorld41base43(c, t, vis); drawWorld42(c, t, vis); };
const drawOver37base43 = drawOver37;
drawOver37 = function (c, P, t) { drawOver37base43(c, P, t); drawSlingPouchOver43(c, P, t); drawJar43(c, P, t); };

/* ===== Наліпки ===== */
const drawSticker36base43 = drawSticker36;
drawSticker36 = function (c, k) {
  c.strokeStyle = INK; c.lineWidth = 1.3; c.lineJoin = 'round'; c.lineCap = 'round';
  if (k === 'sling43') {
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 13); c.lineTo(0, 0); c.lineTo(-8, -11); c.moveTo(0, 0); c.lineTo(8, -11); c.stroke();
    c.strokeStyle = '#a8743f'; c.lineWidth = 3.8; c.stroke();
    c.strokeStyle = '#ff4f7a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, -10); c.quadraticCurveTo(0, -2, 8, -10); c.stroke();
  } else if (k === 'jar43') {
    c.fillStyle = 'rgba(220,250,255,.7)'; rr(c, -8, -8, 16, 20, 5); c.fill(); c.stroke();
    c.fillStyle = '#c98a4a'; c.fillRect(-8, -12, 16, 5); c.strokeRect(-8, -12, 16, 5);
    for (const [x, y] of [[-3, -2], [3, 1], [-2, 6], [4, 7], [0, 2]]) { c.fillStyle = '#e8ff8a'; circ(c, x, y, 2); c.fill(); }
  } else if (k === 'tent43') { tent43(c, 0, 10, 28, '#ff7a5a'); c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-14, 10); c.lineTo(0, -10); c.lineTo(14, 10); c.closePath(); c.stroke(); }
  else if (k === 'marsh43') {
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, 12); c.lineTo(4, -4); c.stroke();
    c.fillStyle = '#fff4e8'; c.strokeStyle = INK; c.lineWidth = 1.2; rr(c, 0, -12, 11, 10, 3); c.fill(); c.stroke();
    c.fillStyle = '#e0a060'; c.fillRect(1, -12, 9, 3);
    fire43(c, -6, 14, 0, 0.35);
  } else if (k === 'pecker43') { c.save(); c.scale(0.9, 0.9); drawPeckerBody43(c, 0, 'happy', 1); c.restore(); }
  else drawSticker36base43(c, k);
};

/* ===== Дятел Тук-Тук і дуб ===== */
function drawPeckerBody43(c, t, mood, dir) {
  c.save(); c.scale(dir || 1, 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.4;
  // хвіст і тулуб
  c.fillStyle = '#2a2a3a'; c.beginPath(); c.moveTo(-4, 10); c.lineTo(-8, 22); c.lineTo(2, 12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2a3a'; ell(c, 0, 2, 10, 13); c.fill(); c.stroke();
  c.fillStyle = '#ffffff'; ell(c, 4, 4, 5.5, 9); c.fill();
  c.fillStyle = '#ffffff'; for (const [x, y] of [[-6, -2], [-6, 4], [-5, 10]]) { c.fillRect(x, y, 4, 2); }
  // голова з червоною шапочкою
  c.fillStyle = '#ffffff'; circ(c, 3, -12, 8); c.fill(); c.stroke();
  c.fillStyle = '#e0303a'; c.beginPath(); c.arc(1, -14, 7.6, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2a3a'; c.fillRect(-4, -12, 3, 6);
  // дзьоб
  c.fillStyle = '#ffc23f'; c.beginPath(); c.moveTo(9, -13); c.lineTo(20, -11); c.lineTo(9, -8); c.closePath(); c.fill(); c.stroke();
  if (mood === 'dizzy') { c.lineWidth = 1; c.beginPath(); c.arc(5, -12, 2, 0, TAU * 0.8); c.stroke(); }
  else { c.fillStyle = INK; circ(c, 5, -12, 1.6); c.fill(); c.fillStyle = '#ffffff'; circ(c, 5.6, -12.6, 0.6); c.fill(); if (mood === 'grumpy') { c.beginPath(); c.moveTo(2, -16); c.lineTo(7, -14.5); c.stroke(); } }
  c.restore();
}
function drawOakTree43(c, B) {
  const x = B.tx, gy = B.gy;
  c.save(); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.5;
  c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(x - 16, gy); c.lineTo(x - 13, 0); c.lineTo(x + 13, 0); c.lineTo(x + 16, gy); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(59,31,79,.35)'; c.lineWidth = 1; for (let y = 20; y < gy; y += 26) { c.beginPath(); c.moveTo(x - 8, y); c.quadraticCurveTo(x, y + 8, x + 6, y + 2); c.stroke(); }
  // дупла на висотах, де сидить дятел
  for (const r of PECK_ROWS) { c.fillStyle = '#3a2a1a'; ell(c, x - 6, r * T + 4, 4, 6); c.fill(); }
  c.fillStyle = '#4aa84a'; c.strokeStyle = INK; c.lineWidth = 1.4; for (const [dx, dy, r] of [[-30, -6, 30], [24, -2, 28], [0, -16, 32]]) { circ(c, x + dx, dy, r); c.fill(); c.stroke(); }
  c.restore();
}
function drawPeckerBoss(c, B, t) {
  drawOakTree43(c, B);
  const st = B.state, mood = B.dead ? 'happy' : st === 'dizzy' ? 'dizzy' : 'grumpy';
  c.save(); c.translate(B.x, B.y); c.scale(1.2, 1.2); if (B.flash > 0) c.globalAlpha = 0.6;
  if (st === 'peck') c.rotate(Math.sin(t * 50) > 0 ? 0.18 : 0);
  if (st === 'dizzy') c.rotate(-1.2);
  drawPeckerBody43(c, t, mood, st === 'dizzy' ? 1 : 1);
  c.restore();
  if (st === 'dizzy' && !B.dead) for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; c.save(); c.fillStyle = '#ffe14d'; c.strokeStyle = INK; c.lineWidth = 0.8; starPath(c, B.x + Math.cos(a) * 14, B.y - 22 + Math.sin(a) * 4, 4, 1.8, a); c.fill(); c.stroke(); c.restore(); }
  if (B.dead) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.fillStyle = '#ff4f9a'; c.translate(B.x - 14, B.y - 26 + Math.sin(t * 2) * 4); heart21(c, 0, 0, 0.6); c.fill(); c.restore(); }
}
function drawAcorn43(c, b) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.t * 8); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 1.1;
  c.fillStyle = '#c98a4a'; ell(c, 0, 2, 5, 6); c.fill(); c.stroke();
  c.fillStyle = '#7a4a2a'; c.beginPath(); c.arc(0, -1, 5.6, Math.PI, TAU); c.closePath(); c.fill(); c.stroke(); c.fillRect(-0.8, -8, 1.6, 3);
  c.restore();
}
function drawChip43(c, b) {
  const gy = fallGround(b.x, Math.max(0, b.y)), k = clamp(1 - (gy - b.y) / 260, 0.15, 1);
  c.save(); c.fillStyle = `rgba(60,40,30,${0.15 + k * 0.3})`; ell(c, b.x, gy - 1, 5 + k * 7, 2 + k * 1.5); c.fill();
  c.translate(b.x, b.y); c.rotate(b.t * 6); c.fillStyle = '#e0b080'; c.strokeStyle = INK; c.lineWidth = 1; rr(c, -6, -3, 12, 6, 2); c.fill(); c.stroke();
  c.restore();
}
