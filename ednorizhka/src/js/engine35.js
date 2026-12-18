'use strict';
/* ===== Частина 40 «Новорічна ніч»: гірлянда-місток, зорепад, «Що далі?» і Хлопавка Бабах ===== */
Object.assign(TUNES, {
  nyforest: { base: 587.33, ms: 200, n: [0, null, 4, 7, 12, null, 7, null, 9, null, 7, 4, 5, null, null, null, 4, null, 7, 12, 14, null, 12, null, 11, 9, 7, null, 4, null, null, null], b: [0, -5, -3, -7] },
  nyrink: { base: 659.25, ms: 175, n: [0, 4, 7, 4, 0, 4, 7, 12, 11, null, 7, null, 9, null, null, null, 5, 9, 12, 9, 5, 9, 12, 14, 12, null, 7, null, 4, null, null, null], b: [0, -3, -5, -7] },
  nycity: { base: 523.25, ms: 165, n: [7, null, 7, 9, 7, null, 4, null, 5, null, 5, 7, 5, null, 2, null, 4, null, 4, 5, 7, 9, 12, null, 11, 9, 7, 5, 4, null, null, null], b: [0, -5, -7, -3] },
  nysquare: { base: 659.25, ms: 160, n: [0, null, 0, 4, 7, null, 7, null, 9, 7, 5, 4, 2, null, null, null, 2, null, 2, 5, 9, null, 9, null, 11, 9, 7, 5, 4, null, null, null], b: [0, -5, -3, -7] },
  popperroof: { base: 554.37, ms: 150, n: [0, 7, 12, 7, 0, 7, 12, 7, 2, 9, 14, 9, 2, 9, 14, 9, 4, 11, 16, 11, 4, 11, 16, 11, 5, 12, 17, 12, 7, null, null, null], b: [0, -3, -5, -7] },
});
STICKERS.push(
  { id: 'nyforest', k: 'garland40', name: 'Гірлянда' },
  { id: 'nyrink', k: 'skate40', name: 'Ковзани' },
  { id: 'nycity', k: 'shootstar40', name: 'Падуча зірка' },
  { id: 'nysquare', k: 'clock40', name: 'Куранти' },
  { id: 'popperroof', k: 'popper40', name: 'Хлопавка Бабах' },
);
const ORN_NAME = { rball: 'червона кулька', bball: 'синя кулька', gstar: 'зірочка', bell: 'дзвіночок', gift: 'подарунок', cane: 'льодяник' };
const GARLAND_COLS = ['#ff4f7a', '#ffd23f', '#54d68c', '#4cb6ff', '#c77dff'];

/* ===== Підготовка рівня ===== */
function initLevel35(G, L) {
  G.garlands = (L.garlands || []).map(g => Object.assign({ p: -1, last: -1 }, g));
  G.garlandHint = false;
  G.starfalls = (L.starfalls || []).map(z => Object.assign({ t: 0, sT: 0.3, lT: 2, cometDone: false }, z));
  G.falls = []; G.fallHint = false; G.lumpHint = false;
  initLevel36(G, L);
}

/* ===== Гірлянда-місток: вогники біжать хвилею, і тримають лише ті, що світяться ===== */
function garlandPhase(g, time) {
  const cyc = g.n + g.win + 3;
  return ((time + g.ph) * g.speed) % cyc;
}
function updateGarlands(dt) {
  if (!G.garlands.length) return;
  const P = G.P, pcx = P.x + P.w / 2;
  for (const g of G.garlands) {
    g.p = garlandPhase(g, G.mt || 0);
    const near = pcx > g.x0 * T - 8 * T && pcx < g.x1 * T + 4 * T;
    const f = Math.floor(g.p);
    if (near && f !== g.last && f < g.n) Snd.tone(523.25 * Math.pow(2, [0, 4, 7, 12, 16, 19, 24][f % 7] / 12), 0.09, 'sine', 0.018);
    g.last = f;
    if (near && !G.garlandHint && pcx > g.x0 * T - 4 * T) { G.garlandHint = true; say('Гірлянда-місток! Тримають лише вогники, що світяться. Дочекайся світла — і біжи разом із ним', 3.6); }
  }
  for (const m of G.movers) {
    if (!m.garland) continue;
    const g = G.garlands[m.gi], d = g.p - m.i, lit = d >= 0 && d < g.win;
    m.state = lit ? 'on' : 'gone'; m.warn = lit && g.win - d < g.speed * 0.3;
  }
}

/* ===== Зорепад: зірочки падають із неба, а сніжні грудки краще оминати ===== */
function fallGround(x, y) {
  const tx = Math.floor(x / T);
  for (let r = Math.max(0, Math.floor(y / T)); r < ROWS; r++) { const v = tileAt(tx, r); if (solid(v) || v === 3) return r * T; }
  return VIEW_H + 40;
}
function updateStarfall(dt) {
  const P = G.P, pcx = P.x + P.w / 2;
  for (const z of G.starfalls) {
    if (!(pcx > z.x0 * T - 2 * T && pcx < z.x1 * T)) continue;
    if (!G.fallHint) { G.fallHint = true; say('Зорепад! Лови зірочки, що падають із неба', 2.6); }
    z.t += dt; z.sT -= dt; z.lT -= dt;
    const lo = Math.max(z.x0 * T + 12, G.cam + 30), hi = Math.min(z.x1 * T - 12, G.cam + viewW - 30);
    if (hi <= lo) continue;
    if (z.sT <= 0) { z.sT = 0.45 + Math.random() * 0.35; G.falls.push({ k: 'star', x: lo + Math.random() * (hi - lo), y: -12, vy: 75 + Math.random() * 45, t: 0, ph: Math.random() * 6 }); }
    if (z.comet && !z.cometDone && z.t > 2.2) { z.cometDone = true; G.falls.push({ k: 'comet', x: clamp(pcx + 90, lo, hi), y: -16, vy: 62, t: 0, ph: 0 }); Snd.tone(1600, 0.4, 'sine', 0.03, 2400); }
    if (z.lumps && z.lT <= 0) {
      z.lT = 2.1 + Math.random() * 0.9;
      const tx = clamp(pcx + (Math.random() - 0.35) * 150, lo, hi);
      G.falls.push({ k: 'lump', x: tx, y: -24, vy: 150, t: 0, gy: fallGround(tx, 0) });
      if (!G.lumpHint) { G.lumpHint = true; say('Обережно, сніжна грудка! Де на снігу тінь — туди вона впаде', 2.6); }
    }
  }
  for (const f of G.falls) {
    f.t += dt;
    if (f.k === 'lump') {
      f.vy = Math.min(320, f.vy + 260 * dt); f.y += f.vy * dt;
      if (overlap(P, { x: f.x - 8, y: f.y - 8, w: 16, h: 16 })) { f.gone = true; hurtPlayer(false); burst(f.x, f.y, 12, ['#ffffff', '#dfefff'], 130); continue; }
      if (f.y + 8 >= f.gy) { f.gone = true; burst(f.x, f.gy - 4, 12, ['#ffffff', '#dfefff'], 120); Snd.tone(180, 0.1, 'triangle', 0.04, 90); }
      if (f.y > VIEW_H + 40) f.gone = true;
      continue;
    }
    if (!f.rest) {
      f.y += f.vy * dt; f.x += Math.sin(f.t * 3 + f.ph) * 14 * dt;
      const gy = fallGround(f.x, f.y);
      if (f.y + 7 >= gy) { f.y = gy - 7; f.rest = true; f.life = f.k === 'comet' ? 4 : 2.4; }
      if (f.y > VIEW_H + 20) f.gone = true;
    } else { f.life -= dt; if (f.life <= 0) { f.gone = true; burst(f.x, f.y, 4, ['#fff', '#ffe14d'], 50); } }
    const pull = P.magnetT > 0 && Math.hypot(pcx - f.x, P.y + P.h / 2 - f.y) < 130;
    if (pull) { const dx = pcx - f.x, dy = P.y + P.h / 2 - f.y, d = Math.hypot(dx, dy) || 1; f.x += dx / d * 5.6; f.y += dy / d * 5.6; }
    if (f.x > P.x - 9 && f.x < P.x + P.w + 9 && f.y > P.y - 12 && f.y < P.y + P.h + 9) {
      f.gone = true;
      if (f.k === 'comet') { G.points += 10; G.rainbows++; Snd.rainbow(); floatText(f.x, f.y - 10, '+10', '#ff4fa3'); burst(f.x, f.y, 18, RAINBOW, 160); say('Ти впіймала комету! Загадай бажання', 2.2); }
      else { G.points += 1; G.collected++; G.combo = G.comboT > 0 ? G.combo + 1 : 0; G.comboT = 0.7; Snd.star(G.combo); burst(f.x, f.y, 6, ['#fff', '#ffe14d'], 80); }
    }
  }
  G.falls = G.falls.filter(f => !f.gone);
}

function update35(dt) {
  updateGarlands(dt);
  updateStarfall(dt);
  update36(dt);
}

/* ===== «Що далі?» ===== */
const quizMsg39 = quizMsg;
quizMsg = function (q, what) {
  if (q.kind === 'pattern') return {
    hint: 'Що буде далі? Подивись, як повторюються іграшки на дошці, і стукни головою знизу потрібний кубик',
    ok: 'Правильно! Далі — ' + ORN_NAME[q.ans] + '. Двері відчинилися',
    bad: 'Ой, ні. Подивись ще раз, що за чим іде',
  }[what];
  return quizMsg39(q, what);
};

/* ===== Хлопавка Бабах: тримається на трьох кульках, кульки треба збити ===== */
const POP_R = 12;
BOSS2.popper = L => {
  const A = L.arena;
  return { kind: 'popper', name: 'Хлопавка Бабах', acc: 'Хлопавку Бабах', win: ' Тепер Бабах стріляє тільки конфеті на святах.', x: (A.x0 + A.x1) / 2, y: 5.4 * T, gy: 10 * T, hw: 20, hh: 24, hp: 24, max: 24, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1,
    balloons: [], throwT: 2, sw: 0, hpB: 0 };
};
function popperBalloons(B) {
  B.balloons = [{ dx: -16, dy: -50, c: '#ff4f7a', up: 1 }, { dx: 0, dy: -60, c: '#ffd23f', up: 1 }, { dx: 16, dy: -50, c: '#4cb6ff', up: 1 }];
}
function popperLeft(B) { return B.balloons.filter(b => b.up >= 1).length; }
function popperBalloonPos(B, b, t) { return { x: B.x + b.dx + Math.sin(t * 2.2 + b.dx) * 3, y: B.y + b.dy + Math.sin(t * 2.7 + b.dx * 0.3) * 3 }; }
function updatePopperBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; B.y += (B.gy - 29 - B.y) * Math.min(1, dt * 3); return; }
  if (!G.bossActive) {
    if (!B.balloons.length) popperBalloons(B);
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Хлопавка Бабах: «Ба-бах! Я злечу на кульках і закидаю свято хлопавками!»', 3); }
    return;
  }
  B.st += dt;
  const left = popperLeft(B), lx = A.x0 + 4 * T, rx = A.x1 - 4 * T;
  const floatY = [7.6 * T, 7.6 * T, 6.6 * T, 5.4 * T][left];
  if (B.state === 'intro') { if (B.st > 1.6) { B.state = 'float'; B.st = 0; } }
  else if (B.state === 'float') {
    // пливе над ареною від краю до краю
    B.sw += dt * (angry ? 0.5 : 0.38);
    const tx = (lx + rx) / 2 + Math.sin(B.sw) * (rx - lx) / 2;
    B.x += (tx - B.x) * Math.min(1, dt * 2.5); B.dir = Math.cos(B.sw) >= 0 ? 1 : -1;
    B.y += (floatY + Math.sin(B.t * 1.8) * 6 - B.y) * Math.min(1, dt * 2);
    B.throwT -= dt;
    if (B.throwT <= 0) {
      B.throwT = angry ? 1.5 : 2.2;
      const n = angry ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const tt = 0.85 + k * 0.25, tx2 = pcx + (k ? (Math.random() < 0.5 ? -50 : 50) : 0), vx = clamp((tx2 - B.x) / tt, -260, 260), vy = (B.gy - 8 - B.y - 0.5 * 720 * tt * tt) / tt;
        G.bolts.push({ kind: 'popbomb', x: B.x, y: B.y + 10, vx, vy: Math.min(vy, 60), g: 720, r: 7, t: 0, c: ['#ff4f7a', '#ffd23f', '#54d68c', '#c77dff'][(B.t * 10 | 0) % 4] });
      }
      Snd.tone(700, 0.1, 'triangle', 0.04, 400);
    }
    // постріли в кульки
    for (const b of B.balloons) {
      if (b.up < 1) continue;
      const bp = popperBalloonPos(B, b, B.t);
      for (const s of G.shots) if (s.life > 0 && Math.hypot(s.x - bp.x, s.y - bp.y) < POP_R + (s.r || 4)) {
        s.life = 0; b.up = 0; Snd.pop(); burst(bp.x, bp.y, 16, [b.c, '#ffffff'], 150);
        const l2 = popperLeft(B);
        say(l2 ? (l2 === 2 ? 'Бах! Кулька лопнула — Хлопавка опустилася нижче' : 'Ще одна! Лишилася остання кулька') : 'Усі кульки лопнули — Хлопавка падає!', 2.2);
        if (!l2) { B.state = 'drop'; B.st = 0; B.vy = 0; }
        break;
      }
    }
  } else if (B.state === 'drop') {
    B.vy = Math.min(600, B.vy + 1400 * dt); B.y += B.vy * dt;
    if (B.y >= B.gy - 29) {
      B.y = B.gy - 29; B.state = 'dizzy'; B.st = 0; B.hpB = B.hp; G.flash = 0.25;
      Snd.big(); burst(B.x, B.gy - 10, 36, RAINBOW, 220);
      for (const d of [-1, 1]) G.bolts.push({ kind: 'confetti', x: B.x + d * 18, y: B.gy - 7, vx: d * 170, vy: 0, r: 6, t: 0 });
      say(G.popHit ? 'Бабах на землі!' : 'Ба-бах! Хлопавка запаморочилась — стріляй і стрибай на неї!', 2.4); G.popHit = true;
    }
  } else if (B.state === 'dizzy') {
    B.dir = pcx > B.x ? 1 : -1;
    const box = { x: B.x - 19, y: B.y - 24, w: 38, h: 50 };
    if (overlap(P, box) && P.vy > 40 && P.y + P.h - box.y < 18) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 3 : 3.6) || B.hpB - B.hp >= 8) { B.state = 'inflate'; B.st = 0; popperBalloons(B); for (const b of B.balloons) b.up = 0.05; Snd.tone(300, 0.5, 'sine', 0.04, 900); }
  } else if (B.state === 'inflate') {
    for (const b of B.balloons) b.up = Math.min(1, b.up + dt / 1.1);
    if (B.st > 1.2) { B.state = 'rise'; B.st = 0; }
  } else if (B.state === 'rise') {
    B.y += (floatY - B.y) * Math.min(1, dt * 2.5);
    if (Math.abs(B.y - floatY) < 4 || B.st > 1.6) { B.state = 'float'; B.st = 0; B.throwT = 1; B.sw = Math.asin(clamp((B.x - (lx + rx) / 2) / ((rx - lx) / 2), -1, 1)); }
  }
}
// хлопавка-бомбочка: впала — розлітається конфеті, яке біжить по землі в обидва боки
SHOOTABLE.popbomb = 1;
function updatePopBombs() {
  for (const b of G.bolts) {
    if (b.kind === 'popbomb' && !b.dead && b.vy > 0 && b.y + (b.vy + b.g * STEP) * STEP + 8 >= fallGround(b.x, Math.max(0, b.y - 10))) {
      const gy = fallGround(b.x, Math.max(0, b.y - 10));
      b.dead = true; Snd.pop(); burst(b.x, gy - 8, 14, RAINBOW, 140);
      for (const d of [-1, 1]) G.bolts.push({ kind: 'confetti', x: b.x + d * 6, y: gy - 7, vx: d * 140, vy: 0, r: 6, t: 0 });
    }
    if (b.kind === 'confetti' && !b.dead && b.t > 0.75) { b.dead = true; burst(b.x, b.y, 5, RAINBOW, 60); }
  }
}
const update35base40 = update35;
update35 = function (dt) { update35base40(dt); if (G.boss && G.boss.kind === 'popper') updatePopBombs(); };
const armored19base40 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'popper') {
    if (B.state === 'dizzy' && !(B.hpB - B.hp >= 8)) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    if (!B.armHint) { B.armHint = true; say('Хлопавку тримають кульки! Стріляй у кульки — у стрибку чи з хмаринки', 2.8); }
    return true;
  }
  return armored19base40(s, B);
};
const resetBoss19base40 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'popper') { if (B.state === 'dizzy' || B.state === 'drop') { popperBalloons(B); B.state = 'rise'; B.st = 0; } return; }
  resetBoss19base40(B);
};
