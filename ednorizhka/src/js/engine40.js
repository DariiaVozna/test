'use strict';
/* ===== Частина 45 «Мурашине царство»: мурахи-носії з листочками, кленові крилатки, «Скільки ніжок?» і Павук Плетун ===== */
Object.assign(TUNES, {
  grassjungle: { base: 659.25, ms: 180, n: [0, 2, 4, 7, 4, 2, 0, null, 9, 7, 4, 2, 4, null, null, null, 0, 2, 4, 7, 9, 12, 9, null, 7, 4, 2, 4, 0, null, null, null], b: [0, -5, -3, -7] },
  anthill: { base: 523.25, ms: 170, n: [0, null, 0, 3, 5, null, 3, 0, 7, null, 5, 3, 0, null, null, null, 0, null, 0, 3, 5, null, 7, 10, 7, null, 5, 3, 0, null, null, null], b: [0, -4, -5, -2] },
  maplegrove: { base: 587.33, ms: 210, n: [0, 4, 7, 9, 7, null, 4, null, 5, 4, 2, null, 0, null, null, null, 2, 5, 9, 12, 9, null, 7, null, 5, 4, 2, null, 0, null, null, null], b: [0, -3, -5, -7] },
  dewgarden: { base: 698.46, ms: 200, n: [0, null, 4, 7, 12, null, 7, 4, 2, null, 5, 9, 7, null, null, null, 0, null, 4, 7, 12, null, 14, 12, 9, 7, 5, 4, 0, null, null, null], b: [0, -5, -7, -3] },
  spiderweb: { base: 493.88, ms: 160, n: [0, 3, 7, 3, 0, null, 8, 7, 5, 3, 2, 3, 0, null, null, null, 0, 3, 7, 10, 12, null, 10, 7, 8, 7, 5, 3, 0, null, null, null], b: [0, -2, -5, -4] },
});
STICKERS.push(
  { id: 'grassjungle', k: 'ant45', name: 'Мурашка з листочком' },
  { id: 'anthill', k: 'anthill45', name: 'Мурашник' },
  { id: 'maplegrove', k: 'maple45', name: 'Кленова крилатка' },
  { id: 'dewgarden', k: 'ladybug45', name: 'Сонечко' },
  { id: 'spiderweb', k: 'spider45', name: 'Павук Плетун' },
);
const ANT_V = 55, MAPLE_V = 42;
const LEGS45 = { ant: 6, spider: 8, ladybug: 6, bird: 2, cat: 4, snail: 0 };
const LEGS_NAME = { ant: 'мурахи', spider: 'павука', ladybug: 'сонечка', bird: 'пташки', cat: 'котика', snail: 'равлика' };

/* ===== Підготовка рівня ===== */
function initLevel40(G, L) {
  G.antLoops = (L.antLoops || []).map(a => Object.assign({}, a));
  G.maples = (L.maples || []).map(s => Object.assign({}, s, { t: s.ph || 0 }));
  G.antHint = false; G.mapleHint = false; G.P.webT = 0;
  // крилатки вже падають, коли рівень починається
  for (const s of G.maples) for (let age = s.ph; age < (VIEW_H + 40) / s.vy; age += s.period) spawnMaple(s, age);
}

/* ===== Мурахи-носії: несуть листочки вгору по стеблині, через верх і вниз у мурашник ===== */
function antPath(a, s) {
  const h = a.U - a.top, w = a.cx1 - a.cx0, L = 2 * h + 2 * w; s = ((s % L) + L) % L;
  if (s < h) return [a.cx0, a.U - s];
  s -= h; if (s < w) return [a.cx0 + s, a.top];
  s -= w; if (s < h) return [a.cx1, a.top + s];
  s -= h; return [a.cx1 - s, a.U];
}
function antLen(a) { return 2 * (a.U - a.top) + 2 * (a.cx1 - a.cx0); }
function updateLeaf45(m, dt) {
  const a = G.antLoops[m.loop]; if (!a) return;
  const L = antLen(a), [px, py] = antPath(a, G.mt * ANT_V + m.k * L / a.n);
  const nx = px - m.w / 2, ny = py;
  m.dx = m.init ? nx - m.x : 0; m.dy = m.init ? ny - m.y : 0; m.init = true; m.x = nx; m.y = ny;
  // під землею листочок не тримає (і його не видно)
  const gy = px < (a.cx0 + a.cx1) / 2 ? a.gy0 : a.gy1;
  m.state = ny > gy + 1 && (Math.abs(px - a.cx0) < 2 || Math.abs(px - a.cx1) < 2) || ny >= a.U - 1 ? 'gone' : 'on';
  if (G.P.onMover === m && !G.antHint) { G.antHint = true; say('Мурашки несуть листочок! Стій на ньому — вони перенесуть тебе через верх', 3); }
}

/* ===== Кленові крилатки: падають, кружляючи; по них можна перестрибувати ===== */
function spawnMaple(s, age) {
  const x = s.x * T + 12 - 18, y = -18 + s.vy * (age || 0);
  G.movers.push({ special15: true, maple45: true, bx: x, by: y, x, y, w: 36, vy: s.vy, ph: Math.random() * 6, ax: 0, ay: 0, period: 1, state: 'on', dx: 0, dy: 0 });
}
function updateMaple45(m, dt) {
  if (m.state === 'gone') { m.dx = m.dy = 0; return; }
  m.ph += dt; const ny = m.y + m.vy * dt, nx = m.bx + Math.sin(m.ph * 1.6) * 7;
  m.dx = nx - m.x; m.dy = ny - m.y; m.x = nx; m.y = ny;
  if (m.y > VIEW_H + 30) m.state = 'gone';
  if (G.P.onMover === m && !G.mapleHint) { G.mapleHint = true; say('Кленова крилатка! Вона повільно падає — перестрибуй на наступну, поки не впала', 3); }
}
const updatePlatform18base45 = updatePlatform18;
updatePlatform18 = function (m, dt) {
  if (m.leaf45) return updateLeaf45(m, dt);
  if (m.maple45) return updateMaple45(m, dt);
  return updatePlatform18base45(m, dt);
};
function updateMaples(dt) {
  if (!G.maples.length) return;
  if (!(G.timeStop > 0)) for (const s of G.maples) { s.t += dt; if (s.t >= s.period) { s.t -= s.period; spawnMaple(s, 0); } }
  if (G.movers.some(m => m.maple45 && m.state === 'gone' && G.P.onMover !== m)) G.movers = G.movers.filter(m => !(m.maple45 && m.state === 'gone' && G.P.onMover !== m));
}

function update40(dt) {
  updateMaples(dt);
  const P = G.P;
  if (P.webT > 0) { P.webT -= dt; P.sticky = true; }
  if (typeof update41 === 'function') update41(dt);
}
const initLevel40base = initLevel40;
initLevel40 = function (G, L) { initLevel40base(G, L); if (typeof initLevel41 === 'function') initLevel41(G, L); };

/* ===== «Скільки ніжок?» ===== */
const quizMsg45 = quizMsg;
quizMsg = function (q, what) {
  if (q.kind === 'legs') return {
    hint: 'Скільки ніжок разом? Порахуй ніжки в усіх на дошці й стукни головою знизу кубик із відповіддю',
    ok: 'Правильно! ' + q.who.map(k => 'у ' + LEGS_NAME[k] + ' ' + LEGS45[k]).join(', ') + ' — разом ' + q.ans + '. Двері відчинилися',
    bad: 'Ой, ні. Порахуй ніжки ще раз: у комах по 6, у павука 8',
  }[what];
  return quizMsg45(q, what);
};

/* ===== Павук Плетун: висить на павутинці, плюється липкими клубочками й падає згори; перебий ниточку! ===== */
BOSS2.spider = L => {
  const A = L.arena;
  return { kind: 'spider', name: 'Павук Плетун', acc: 'Павука Плетуна', win: ' Тепер він плете павутинки тільки для краси.', x: (A.x0 + A.x1) / 2, y: 2.4 * T, top: 2.4 * T, gy: 10 * T, hw: 18, hh: 15, hp: 30, max: 30, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1, spitT: 1.4, tx: 0, hpB: 0, n: 0 };
};
function spiderThreadHit(B) {
  for (const s of G.shots) if (s.life > 0 && Math.abs(s.x - B.x) < 9 + (s.r || 4) && s.y < B.y - 18 && s.y > 10) { s.life = 0; return true; }
  return false;
}
function updateSpiderBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; B.y += (B.top - B.y) * Math.min(1, dt * 2); return; }
  if (!G.bossActive) {
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Павук Плетун: «Хто це заплутався в моєму царстві? Зараз я тебе обплету павутинкою!»', 3.2); }
    return;
  }
  B.st += dt;
  const box = { x: B.x - 16, y: B.y - 14, w: 32, h: 28 }, lo = A.x0 + 5 * T, hi = A.x1 - 5 * T;
  if (B.state === 'intro') { if (B.st > 2) { B.state = 'hang'; B.st = 0; } }
  else if (B.state === 'hang') {
    // повзає вздовж павутини й плюється липкими клубочками
    B.y = B.top + Math.sin(B.t * 2) * 4;
    B.x = clamp(B.x + Math.sign(pcx - B.x) * (angry ? 70 : 55) * dt, lo, hi);
    B.spitT -= dt;
    if (B.spitT <= 0) {
      B.spitT = angry ? 1.3 : 1.7;
      const tt = 0.9, vx = clamp((pcx - B.x) / tt, -240, 240), vy = (P.y + P.h - 10 - B.y - 0.5 * 700 * tt * tt) / tt;
      G.bolts.push({ kind: 'web45', x: B.x, y: B.y + 10, vx, vy: clamp(vy, -300, 400), g: 700, r: 7, t: 0 });
      Snd.tone(500, 0.1, 'triangle', 0.04, 300);
    }
    if (B.st > (angry ? 3.2 : 4)) { B.state = 'aim'; B.st = 0; B.tx = clamp(pcx, lo, hi); Snd.tone(700, 0.3, 'square', 0.03, 1200); }
  } else if (B.state === 'aim') {
    // тінь на землі показує, куди впаде
    B.x += (B.tx - B.x) * Math.min(1, dt * 6); B.y = B.top - 6 + Math.sin(B.st * 30) * 2;
    if (B.st > (angry ? 0.7 : 0.9)) { B.state = 'drop'; B.st = 0; B.vy = 0; }
  } else if (B.state === 'drop') {
    B.vy = Math.min(700, (B.vy || 0) + 1800 * dt); B.y += B.vy * dt;
    if (B.y >= B.gy - 15) { B.y = B.gy - 15; B.state = 'bottom'; B.st = 0; G.flash = 0.1; Snd.tone(150, 0.2, 'square', 0.05, 90); burst(B.x, B.gy - 4, 12, ['#ffffff', '#d8d0e8'], 110); if (!G.spHint) { G.spHint = true; say('Павук унизу! Стрибни й стрельни рогом у ниточку над ним!', 2.6); } }
  } else if (B.state === 'bottom') {
    if (spiderThreadHit(B)) { B.state = 'snap'; B.st = 0; hitBoss(4); Snd.tone(900, 0.15, 'triangle', 0.05, 300); burst(B.x, B.y - 40, 10, ['#ffffff'], 90); if (!B.dead) say('Ниточку перебито! Павук перекинувся — бий його!', 2.2); }
    else if (B.st > (angry ? 2 : 2.4)) { B.state = 'climb'; B.st = 0; }
  } else if (B.state === 'snap') {
    if (B.st > 0.3) { B.state = 'dizzy'; B.st = 0; B.hpB = B.hp; }
  } else if (B.state === 'dizzy') {
    if (overlap(P, box) && P.vy > 40 && P.y + P.h - box.y < 16) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 3.2 : 3.8) || B.hpB - B.hp >= 8) { B.state = 'climb'; B.st = 0; Snd.tone(400, 0.4, 'triangle', 0.04, 900); }
  } else if (B.state === 'climb') {
    B.y -= (angry ? 190 : 160) * dt;
    if (B.y <= B.top) { B.y = B.top; B.state = 'hang'; B.st = 0; B.spitT = 0.8; }
  }
  if ((B.state === 'drop' || B.state === 'bottom' || B.state === 'hang' || B.state === 'climb' || B.state === 'aim') && overlap(P, box)) hurtPlayer(false);
  // липкий клубочок: влучив — єдиноріжка йде повільніше
  for (const b of G.bolts) if (b.kind === 'web45' && !b.dead && overlap(P, { x: b.x - 7, y: b.y - 7, w: 14, h: 14 })) { b.dead = true; P.webT = 2.4; Snd.tone(260, 0.2, 'triangle', 0.04, 200); burst(b.x, b.y, 8, ['#ffffff', '#e8e0f8'], 80); if (!G.webHint) { G.webHint = true; say('Липка павутинка! Кілька секунд ти ходитимеш повільніше. Клубочки можна збивати рогом', 2.6); } }
}
SHOOTABLE.web45 = 1;
const armored19base45 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'spider') {
    if (B.state === 'dizzy' && !(B.hpB - B.hp >= 8)) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    if (!B.armHint) { B.armHint = true; say('Павук ховається в лапках! Коли він спуститься донизу — стрибни й стрельни в ниточку над ним', 3); }
    return true;
  }
  return armored19base45(s, B);
};
const resetBoss19base45 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'spider') { B.state = 'climb'; B.st = 0; return; }
  resetBoss19base45(B);
};
