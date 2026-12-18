'use strict';
/* ===== Частина 42 «Космічна подорож»: ракета з астероїдами, невагомість, «Яке число пропущено?» і Комета Хвостатка ===== */
Object.assign(TUNES, {
  rocketpad: { base: 523.25, ms: 175, n: [0, 7, 12, null, 7, null, 12, 14, 16, null, 14, 12, 7, null, null, null, 5, 9, 12, null, 9, null, 12, 14, 12, null, 7, null, 4, null, null, null], b: [0, -5, -3, -7] },
  asteroidbelt: { base: 587.33, ms: 160, n: [0, null, 3, 7, 10, null, 7, 3, 5, null, 8, 12, 15, null, 12, 8, 3, null, 7, 10, 14, null, 10, 7, 2, null, 5, null, 7, null, null, null], b: [0, -4, -2, -5] },
  moontown: { base: 659.25, ms: 230, n: [0, null, null, 7, null, null, 12, null, 11, null, null, 7, null, null, 4, null, 5, null, null, 9, null, null, 12, null, 14, null, 12, null, 7, null, null, null], b: [0, -3, -7, -5] },
  spacestation2: { base: 523.25, ms: 150, n: [0, 12, 7, 12, 0, 12, 7, 12, 2, 14, 9, 14, 2, 14, 9, 14, 4, 16, 11, 16, 4, 16, 11, 16, 5, 17, 12, 17, 7, null, null, null], b: [0, -5, -7, -3] },
  cometsky: { base: 587.33, ms: 145, n: [0, 4, 7, 12, 16, 12, 7, 4, 2, 5, 9, 14, 17, 14, 9, 5, 4, 7, 11, 16, 19, 16, 11, 7, 5, 9, 12, 17, 21, null, null, null], b: [0, -3, -5, -7] },
});
STICKERS.push(
  { id: 'rocketpad', k: 'rocket42', name: 'Ракета' },
  { id: 'asteroidbelt', k: 'planet42', name: 'Планета з кільцем' },
  { id: 'moontown', k: 'moon42', name: 'Місяць' },
  { id: 'spacestation2', k: 'astro42', name: 'Скафандр' },
  { id: 'cometsky', k: 'comet42', name: 'Комета Хвостатка' },
);
const SHIP_SPEED = 150;

/* ===== Підготовка рівня ===== */
function initLevel37(G, L) {
  G.asteroids = (L.asteroids || []).map(a => Object.assign({ hp: a.r > 14 ? 2 : 1, rot: Math.random() * 6, flash: 0 }, a));
  G.zerogs = L.zerogs || [];
  G.P.ship = null; G.P.zeroG = null;
  G.shipHint = false; G.zgHint = false; G.astHint = false;
}

/* ===== Ракета: летить сама праворуч, «Стрибок» — угору, відпустиш — униз, «Ріг» стріляє ===== */
function shipBox(m) { return { x: m.x + 2, y: m.y, w: m.w - 4, h: 18 }; }
function shipHits(m) {
  const P = G.P, b = shipBox(m), pb = { x: m.x + m.w / 2 - 9, y: m.y - 26, w: 18, h: 26 };
  for (const box of [b, pb]) {
    const x0 = Math.floor(box.x / T), x1 = Math.floor((box.x + box.w) / T), y0 = Math.floor(box.y / T), y1 = Math.floor((box.y + box.h) / T);
    for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) if (solid(tileAt(tx, ty))) return true;
  }
  for (const a of G.asteroids) if (!a.dead) { const cx = clamp(a.x, b.x, b.x + b.w), cy = clamp(a.y, pb.y, b.y + b.h); if (Math.hypot(a.x - cx, a.y - cy) < a.r - 2) return a; }
  return false;
}
function shipStep(P, dt) {
  const m = P.ship;
  m.t += dt;
  if (m.state === 'fly') {
    const want = In.jump ? -170 : 130;
    m.vy += clamp(want - m.vy, -650 * dt, 650 * dt);
    m.x += SHIP_SPEED * dt; m.y = clamp(m.y + m.vy * dt, 30, VIEW_H - 22);
    if (Math.random() < dt * 30) G.parts.push({ k: 'spark', x: m.x - 2, y: m.y + 10 + (Math.random() - 0.5) * 6, vx: -90 - Math.random() * 60, vy: (Math.random() - 0.5) * 30, t: 0, life: 0.35, col: ['#ffd23f', '#ff8a3d', '#ffffff'][Math.floor(Math.random() * 3)], r: 2 });
    const hit = shipHits(m);
    if (hit) {
      // ракета зачепилася — серце менше, і ракета чекає знову на старті
      if (hit !== true) { hit.dead = true; burst(hit.x, hit.y, 16, ['#b8a8c8', '#ffffff'], 140); }
      Snd.tone(220, 0.3, 'sawtooth', 0.05, 90); burst(m.x + m.w, m.y + 6, 14, ['#ffd23f', '#ffffff', '#ff8a3d'], 140);
      P.inv = 0; hurtPlayer(false);
      shipReset(m); P.ship = null; P.x = m.x + m.w / 2 - P.w / 2; P.y = m.y - P.h; P.vx = P.vy = 0; P.onGround = true; P.onMover = m;
      if (!G.crashHint42) { G.crashHint42 = true; say('Бум! Ракета зачепилась. Облітай скелі й астероїди або розбивай астероїди рогом', 3); }
      return;
    }
    if (m.x + m.w / 2 >= m.x1 * T) { m.state = 'land'; m.vy = 0; }
  } else if (m.state === 'land') {
    const gy = fallGround(m.x + m.w / 2, m.y) - 4;
    m.x += 60 * dt; m.vy = Math.min(140, m.vy + 300 * dt); m.y = Math.min(gy - 18, m.y + m.vy * dt);
    if (m.y >= gy - 18 - 0.5) { m.state = 'landed'; m.t = 0; P.ship = null; P.onMover = m; P.onGround = true; P.y = m.y - P.h; Snd.seq([0, 4, 7, 12], 523, 0.07, 'triangle', 0.07); say('Ракета приземлилася!', 1.6); }
  }
  if (P.ship) { P.x = m.x + m.w / 2 - P.w / 2; P.y = m.y - P.h + 4; P.vx = 0; P.vy = 0; P.onGround = true; P.onMover = null; P.coyote = 0; P.jumpBuf = 0; P.dir = 1; }
  if (P.inv > 0) P.inv -= dt;
  P.shootCd -= dt; P.t += dt * 0.3;
  if (In.shootP) { P.charging = true; P.charge = 0; } if (In.shootR && P.charging) { fire(false); P.charging = false; }
}
function shipReset(m) { m.state = 'idle'; m.x = m.bx; m.y = m.by; m.vy = 0; m.t = 0; for (const a of G.asteroids) if (a.dead && a.x > m.bx && a.x < m.x1 * T) { a.dead = false; a.hp = a.r > 14 ? 2 : 1; } }
function updateShips(dt) {
  const P = G.P;
  for (const m of G.movers) {
    if (!m.ship) continue;
    m.dx = 0; m.dy = 0;
    if (m.state === 'idle' && P.onMover === m && !P.ship && !P.zeroG) {
      P.ship = m; m.state = 'fly'; m.vy = -120; m.t = 0; Snd.seq([0, 7, 12, 19], 392, 0.06, 'square', 0.05);
      if (!G.shipHint) { G.shipHint = true; say('Ракета летить сама! Тримай «Стрибок» — угору, відпусти — униз. «Ріг» розбиває астероїди', 3.6); }
    } else if (m.state === 'landed') { m.t += dt; if (P.onMover !== m && m.t > 2) shipReset(m); }
  }
}
// астероїди: постріл розбиває, у кожному — зірочка
function updateAsteroids(dt) {
  for (const a of G.asteroids) {
    if (a.dead) continue;
    a.rot += dt * 0.6; if (a.flash > 0) a.flash -= dt;
    for (const s of G.shots) if (s.life > 0 && Math.hypot(s.x - a.x, s.y - a.y) < a.r + (s.r || 4)) {
      s.life = 0; a.hp -= s.dmg || 1; a.flash = 0.12; Snd.tink();
      if (a.hp <= 0) { a.dead = true; burst(a.x, a.y, 16, ['#b8a8c8', '#ffffff', '#ffe14d'], 140); giveStar(a.x, a.y); if (!G.astHint) { G.astHint = true; say('Астероїд розбився, а в ньому зірочка!', 2); } }
    }
  }
}

/* ===== Невагомість: «Стрибок» — летиш угору, відпустиш — повільно опускаєшся, а постріл трохи штовхає назад ===== */
function zeroGAt(P) { const cx = P.x + P.w / 2, cy = P.y + P.h / 2; return G.zerogs.find(z => cx > z.x0 * T && cx < z.x1 * T && cy > z.top * T - 10); }
function zeroGStep(P, dt) {
  let ax = (In.right ? 1 : 0) - (In.left ? 1 : 0);
  if (P.hurtT > 0) { P.hurtT -= dt; ax = 0; }
  if (ax) P.dir = ax;
  P.vx += clamp(ax * 125 - P.vx, -260 * dt, 260 * dt);
  if (In.jump) P.vy = Math.max(-140, P.vy - 520 * dt); else P.vy = Math.min(85, P.vy + 170 * dt);
  if (P.onGround && In.jumpP) P.vy = -160;
  P.onMover = null;
  moveBody(P, dt);
  if (P.y < -10) { P.y = -10; if (P.vy < 0) P.vy = 0; }
  const minX = G.arenaLock ? G.arena.x0 : 0; if (P.x < minX) { P.x = minX; if (P.vx < 0) P.vx = 0; }
  if (P.y > VIEW_H + 40) { hurtPlayer(true); P.x = P.safe.x; P.y = P.safe.y - 2; P.vx = P.vy = 0; P.zeroG = null; burst(P.x + 11, P.y + 15, 10, ['#fff', '#ffe14d'], 100); }
  if (Math.random() < dt * 8) G.parts.push({ k: 'spark', x: P.x + P.w / 2 - P.dir * 10, y: P.y + P.h, vx: -P.dir * 20, vy: 20, t: 0, life: 0.4, col: '#c9b6ff', r: 1.6 });
  if (In.shootP) { P.charging = true; P.charge = 0; P.chargeSnd = false; }
  if (P.charging) { P.charge += dt; if (P.charge >= 0.55 && !P.chargeSnd) { P.chargeSnd = true; Snd.charged(); } }
  if (In.shootR && P.charging) {
    const big = P.charge >= 0.55; fire(big); P.charging = false; P.charge = 0;
    // віддача: у невагомості постріл штовхає назад
    P.vx -= P.dir * (big ? 200 : 110);
  }
  P.shootCd -= dt; if (P.inv > 0) P.inv -= dt;
  for (const k of ['wingsT', 'candyT', 'magnetT', 'frostT']) if (P[k] > 0) { P[k] -= dt; if (P[k] <= 0) P[k] = 0; }
  P.t += dt * 0.4;
  P.blinkT -= dt; if (P.blinkT < 0) { P.blink = 0.12; P.blinkT = 2 + Math.random() * 3; } if (P.blink > 0) P.blink -= dt;
}
function updateZeroG(dt) {
  const P = G.P;
  if (!G.zerogs.length || P.ship || P.zip || P.swing || P.hang || P.inCannon) { P.zeroG = null; return; }
  const z = zeroGAt(P);
  if (z && !P.zeroG) { P.vy = Math.min(P.vy, 40); Snd.tone(400, 0.4, 'sine', 0.04, 1200); if (!G.zgHint) { G.zgHint = true; say('Невагомість! Тримай «Стрибок» — полетиш угору, відпусти — повільно опустишся. А постріл трохи штовхає назад', 3.8); } }
  P.zeroG = z || null;
}

function update37(dt) {
  updateShips(dt);
  updateAsteroids(dt);
  updateZeroG(dt);
  if (typeof update38 === 'function') update38(dt);
}
const initLevel37base = initLevel37;
initLevel37 = function (G, L) { initLevel37base(G, L); if (typeof initLevel38 === 'function') initLevel38(G, L); };

/* ===== «Яке число пропущено?» ===== */
const quizMsg41 = quizMsg;
quizMsg = function (q, what) {
  if (q.kind === 'numseq') return {
    hint: 'Яке число пропущено? Подивись, як змінюються числа на дошці, і стукни головою знизу потрібний кубик',
    ok: 'Правильно! Пропущене число — ' + q.ans + '. Двері відчинилися',
    bad: 'Ой, ні. Порахуй, на скільки більшає кожне число',
  }[what];
  return quizMsg41(q, what);
};

/* ===== Комета Хвостатка: пролітає низько, посередині чи високо — а тоді втомлюється й сідає ===== */
const COMET_LANES = { low: 10 * T - 14, mid: 10 * T - 46, high: 7 * T - 14 };
BOSS2.comet = L => {
  const A = L.arena;
  return { kind: 'comet', name: 'Комета Хвостатка', acc: 'Комету Хвостатку', win: ' Тепер вона прикрашає небо й світить усім мандрівникам.', x: (A.x0 + A.x1) / 2, y: 2 * T, gy: 10 * T, hw: 16, hh: 16, hp: 24, max: 24, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1, lane: 'low', side: 1, n: 0, hpB: 0, last: '' };
};
function cometPick(B) {
  const angry = B.hp <= B.max / 2, opts = ['low', 'mid', 'high'].filter(l => l !== B.last || Math.random() < 0.25);
  B.lane = opts[Math.floor(Math.random() * opts.length)]; B.last = B.lane;
  B.side = Math.random() < 0.5 ? -1 : 1; B.state = 'warn'; B.st = 0; B.wdur = angry ? 0.85 : 1.1;
  Snd.tone(1200, 0.12, 'triangle', 0.04, 1500);
  const msg = { low: 'Низько! Перестрибни комету', mid: 'Посередині! Не стрибай — пригнись на землі', high: 'Високо! Злазь із хмаринки' }[B.lane];
  if (!G['cometHint' + B.lane]) { G['cometHint' + B.lane] = true; say(msg, 2.2); }
}
function updateCometBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; B.y += (3 * T - B.y) * Math.min(1, dt * 2); B.x += ((A.x0 + A.x1) / 2 - B.x) * Math.min(1, dt * 2); return; }
  if (!G.bossActive) {
    B.y = 2 * T + Math.sin(B.t * 2) * 6;
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Комета Хвостатка: «Шшшух! Я найшвидша в небі! Спробуй ухилитися!»', 3); }
    return;
  }
  B.st += dt;
  if (B.state === 'intro') { B.y = 2 * T + Math.sin(B.t * 2) * 6; if (B.st > 1.8) { B.n = 0; cometPick(B); } }
  else if (B.state === 'warn') {
    B.x = B.side > 0 ? A.x0 - 40 : A.x1 + 40; B.y = COMET_LANES[B.lane]; B.dir = B.side;
    if (B.st > B.wdur) { B.state = 'pass'; B.st = 0; Snd.tone(300, 0.6, 'sawtooth', 0.04, 900); }
  } else if (B.state === 'pass') {
    B.x += B.side * (angry ? 470 : 400) * dt;
    if (Math.random() < dt * 40) G.parts.push({ k: 'spark', x: B.x - B.side * 14, y: B.y + (Math.random() - 0.5) * 12, vx: -B.side * 60, vy: (Math.random() - 0.5) * 40, t: 0, life: 0.6, col: RAINBOW[Math.floor(Math.random() * 6)], r: 2 });
    if (Math.hypot(pcx - B.x, P.y + P.h / 2 - B.y) < 12 + 13 && Math.abs(P.y + P.h / 2 - B.y) < 12 + 14) hurtPlayer(false);
    if ((B.side > 0 && B.x > A.x1 + 40) || (B.side < 0 && B.x < A.x0 - 40)) {
      B.n++;
      if (B.n >= (angry ? 5 : 4)) { B.state = 'tired'; B.st = 0; B.x = (A.x0 + A.x1) / 2; B.y = -30; B.vy = 0; }
      else cometPick(B);
    }
  } else if (B.state === 'tired') {
    // падає посередині арени й відпочиває
    B.vy = Math.min(520, (B.vy || 0) + 900 * dt); B.y += B.vy * dt;
    if (B.y >= B.gy - 16) { B.y = B.gy - 16; B.state = 'dizzy'; B.st = 0; B.hpB = B.hp; G.flash = 0.2; Snd.tone(160, 0.3, 'square', 0.06, 70); burst(B.x, B.gy - 6, 26, RAINBOW, 180); say(G.cometHit ? 'Хвостатка втомилася!' : 'Хвостатка втомилася й сіла відпочити — стріляй і стрибай на неї!', 2.6); G.cometHit = true; }
  } else if (B.state === 'dizzy') {
    B.dir = pcx > B.x ? 1 : -1;
    const box = { x: B.x - 16, y: B.y - 16, w: 32, h: 32 };
    if (overlap(P, box) && P.vy > 40 && P.y + P.h - box.y < 16) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 3 : 3.6) || B.hpB - B.hp >= 8) { B.state = 'rise'; B.st = 0; Snd.tone(500, 0.5, 'sine', 0.04, 1500); }
  } else if (B.state === 'rise') {
    B.y -= 300 * dt;
    if (B.y < -40) { B.n = 0; cometPick(B); }
  }
}
const armored19base42 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'comet') {
    if (B.state === 'dizzy' && !(B.hpB - B.hp >= 8)) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    return true;
  }
  return armored19base42(s, B);
};
const resetBoss19base42 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'comet') { B.n = 0; B.state = 'rise'; B.st = 0; return; }
  resetBoss19base42(B);
};
