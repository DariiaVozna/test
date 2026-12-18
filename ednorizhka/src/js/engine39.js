'use strict';
/* ===== Частина 44 «Пустеля пірамід»: зибучий пісок, піщана буря, «Скільки монет?» і Сфінкс Загадко ===== */
Object.assign(TUNES, {
  dunes: { base: 587.33, ms: 200, n: [0, null, 1, 4, 5, null, 4, 1, 0, null, 7, null, 5, 4, 1, null, 0, null, 1, 4, 5, null, 7, 8, 7, 5, 4, 1, 0, null, null, null], b: [0, -5, -7, -4] },
  oasis: { base: 659.25, ms: 210, n: [0, 4, 7, null, 9, 7, 4, null, 2, 4, 5, null, 4, null, null, null, 0, 4, 7, null, 12, 11, 9, null, 7, 5, 4, null, 2, null, null, null], b: [0, -3, -5, -7] },
  sandstorm: { base: 523.25, ms: 170, n: [0, 1, 4, 1, 0, null, 7, null, 5, 4, 1, 4, 0, null, null, null, 0, 1, 4, 1, 7, null, 8, null, 7, 5, 4, 1, 0, null, null, null], b: [0, -4, -7, -5] },
  pyramidin: { base: 440, ms: 240, n: [0, null, 3, null, 7, null, 8, null, 7, null, 3, null, 1, null, null, null, 0, null, 3, null, 7, null, 10, null, 8, null, 7, null, 3, null, null, null], b: [0, -5, -2, -7] },
  sphinxgate: { base: 587.33, ms: 160, n: [0, 0, 1, 4, 5, 4, 1, null, 0, 0, 7, 5, 4, 1, 0, null, 0, 0, 1, 4, 7, 8, 7, null, 5, 4, 1, 0, -1, 0, null, null], b: [0, -5, -7, -4] },
});
STICKERS.push(
  { id: 'dunes', k: 'camel44', name: 'Верблюд' },
  { id: 'oasis', k: 'palm44', name: 'Пальма в оазі' },
  { id: 'sandstorm', k: 'scarab44', name: 'Жук-скарабей' },
  { id: 'pyramidin', k: 'pyramid44', name: 'Піраміда' },
  { id: 'sphinxgate', k: 'sphinx44', name: 'Сфінкс Загадко' },
);
const SAND_SINK = 14, SAND_MAX = 22, STORM_C = 6.4, STORM_WARN = 3.0, STORM_GUST = 4.2, STORM_PUSH = 210;

/* ===== Підготовка рівня ===== */
function initLevel39(G, L) {
  G.qsands = (L.qsands || []).map(z => Object.assign({}, z));
  G.sstorms = (L.sstorms || []).map(z => Object.assign({ t: z.ph || 0 }, z));
  G.P.inSand = null; G.P.sandBuf = 0;
  G.sandHint = false; G.stormHint = false;
}

/* ===== Зибучий пісок: стоїш — повільно засмоктує, тож стрибай! ===== */
function sandAt(P) { const cx = P.x + P.w / 2; for (const z of G.qsands) if (cx > z.x0 * T - 2 && cx < z.x1 * T + 2) return z; return null; }
function sandHook(P, dt) {
  if (!G.qsands || !G.qsands.length) return false;
  if (!P.inSand) {
    if (P.vy < 0 || P.ship || P.sling || P.swing) return false;
    const z = sandAt(P);
    if (!z || P.y + P.h <= 10 * T + 1) return false;
    P.inSand = z; P.vy = 0; P.onGround = false; P.onMover = null; P.sandBuf = 0;
    burst(P.x + P.w / 2, 10 * T, 8, ['#f2d08a', '#e6b866', '#fff0c4'], 90); Snd.tone(180, 0.18, 'triangle', 0.04, 120);
    if (!G.sandHint) { G.sandHint = true; say('Зибучий пісок! Тут не можна стояти — засмоктує. Стрибай, стрибай, стрибай!', 3.2); }
  }
  if (!sandAt(P)) { P.inSand = null; return false; }
  sandStep(P, dt);
  return true;
}
function sandStep(P, dt) {
  const depth = P.y + P.h - 10 * T;
  const ax = (In.right ? 1 : 0) - (In.left ? 1 : 0); if (ax) P.dir = ax;
  // повільно бредемо: у берег не пройти, треба вистрибнути
  P.vx = ax * 58;
  const nx = P.x + P.vx * dt, ex = ax > 0 ? nx + P.w : nx;
  let blocked = false; for (let ty = Math.floor(P.y / T); ty <= Math.floor((P.y + P.h - 1) / T); ty++) if (solid(tileAt(Math.floor(ex / T), ty))) blocked = true;
  if (!blocked) P.x = nx; else P.vx = 0;
  P.y += SAND_SINK * dt; P.vy = 0; P.onGround = false; P.onMover = null;
  if (In.jumpP) P.sandBuf = 0.12; else P.sandBuf -= dt;
  P.shootCd -= dt; if (In.shootP) { P.charging = true; P.charge = 0; } if (P.charging) P.charge += dt; if (In.shootR && P.charging) { P.charging = false; fire(P.charge >= 0.55); }
  if (Math.random() < dt * 6) G.parts.push({ k: 'puff', x: P.x + P.w / 2 + (Math.random() - 0.5) * 20, y: 10 * T + 2, vx: 0, vy: -10, t: 0, life: 0.5, r: 4 });
  if (P.sandBuf > 0) {
    P.vy = -(520 - depth * 11); P.y -= 2; P.cut = false; P.inSand = null; P.sandBuf = 0; P.jumpBuf = 0; P.coyote = 0;
    Snd.jump(); burst(P.x + P.w / 2, 10 * T, 10, ['#f2d08a', '#e6b866', '#fff0c4'], 110);
    return;
  }
  if (depth > SAND_MAX) {
    P.inSand = null; hurtPlayer(true); say('Пісок затягнув! У зибучому піску стрибай без зупинки', 2.4);
    P.x = P.safe.x + ((P.safe.w || P.w) - P.w) / 2; P.y = P.safe.y + (P.safe.h || P.h) - P.h - 2; P.vx = P.vy = 0;
    burst(P.x + 11, P.y + 15, 10, ['#fff', '#ffe14d'], 100);
  }
}

/* ===== Піщана буря: вітер дме назустріч; ховайся за камінь, поки дме ===== */
function stormPhase(z) { const p = ((z.t % STORM_C) + STORM_C) % STORM_C; return p < STORM_WARN ? 'calm' : p < STORM_GUST ? 'warn' : 'gust'; }
function stormAt(P) { const cx = P.x + P.w / 2; for (const z of G.sstorms) if (cx > z.x0 * T && cx < z.x1 * T) return z; return null; }
function sheltered(P) {
  const ex = P.x + P.w;
  for (let d = 0; d <= 2.2 * T; d += 6) { const tx = Math.floor((ex + d) / T); for (let ty = Math.floor((P.y + 8) / T); ty <= Math.floor((P.y + P.h - 4) / T); ty++) if (solid(tileAt(tx, ty))) return true; }
  return false;
}
function updateStorms(dt) {
  const P = G.P;
  for (const z of G.sstorms) {
    const was = stormPhase(z); z.t += dt; const ph = stormPhase(z);
    const near = P.x + P.w / 2 > z.x0 * T - 8 * T && P.x + P.w / 2 < z.x1 * T + 2 * T;
    if (!near) continue;
    if (ph === 'warn' && was !== 'warn') { Snd.tone(300, 0.5, 'sawtooth', 0.02, 160); if (!G.stormHint) { G.stormHint = true; say('Насувається піщана буря! Швидше сховайся за камінь, поки дме вітер', 3); } }
    if (ph === 'gust' && was !== 'gust') { Snd.tone(220, 0.8, 'sawtooth', 0.025, 90); G.flash = 0.08; }
    const k = ph === 'gust' ? 5 : ph === 'warn' ? 1.2 : 0;
    for (let i = 0; i < k; i++) if (Math.random() < 0.5) G.parts.push({ k: 'wind', x: G.cam + viewW + 20, y: 40 + Math.random() * 200, vx: -(380 + Math.random() * 180), vy: 0, t: 0, life: 1.6, dir: -1 });
  }
}
const breezeAt44base = breezeAt;
breezeAt = function (P) {
  let v = breezeAt44base(P);
  if (G.sstorms && G.sstorms.length) { const z = stormAt(P); if (z && stormPhase(z) === 'gust' && !sheltered(P)) v -= P.onGround ? STORM_PUSH : STORM_PUSH * 1.15; }
  return v;
};

function update39(dt) {
  updateStorms(dt);
  if (typeof update40 === 'function') update40(dt);
}
const initLevel39base = initLevel39;
initLevel39 = function (G, L) { initLevel39base(G, L); if (typeof initLevel40 === 'function') initLevel40(G, L); };

/* ===== «Скільки монет?» ===== */
const quizMsg44 = quizMsg;
quizMsg = function (q, what) {
  if (q.kind === 'coins') return {
    hint: 'Скільки гривень у гаманці? Додай монетки на дошці й стукни головою знизу кубик із відповіддю',
    ok: 'Правильно! ' + q.coins.join(' + ') + ' = ' + q.ans + '. Двері відчинилися',
    bad: 'Ой, ні. Порахуй монетки ще раз, по одній',
  }[what];
  return quizMsg44(q, what);
};

/* ===== Сфінкс Загадко: загадує приклади; правильна відповідь — і камінь падає йому на голову ===== */
const SPHINX_Q = [[2, 3], [4, 1], [3, 3], [5, 2], [6, 2], [4, 4], [7, 2], [3, 4], [2, 6], [5, 4], [1, 6], [3, 5]];
BOSS2.sphinx = L => {
  const A = L.arena;
  return { kind: 'sphinx', name: 'Сфінкс Загадко', acc: 'Сфінкса Загадка', win: ' Тепер він загадує загадки тільки для розваги.', x: A.x0 + 30 * T, y: 10 * T - 30, gy: 10 * T, hw: 48, hh: 34, hp: 30, max: 30, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1, q: null, qi: Math.floor(Math.random() * SPHINX_Q.length), balls: 0, ballT: 0, hpB: 0, blocks: null, wrongN: 0 };
};
function sphinxHead(B) { return { x: B.x - 46, y: B.gy - 62, w: 34, h: 30 }; }
function sphinxRiddle(B) {
  const A = G.arena, [a, b] = SPHINX_Q[B.qi % SPHINX_Q.length]; B.qi += 1 + Math.floor(Math.random() * 3);
  const ans = a + b; let w1 = ans + 1, w2 = ans - 1; if (Math.random() < 0.5) w1 = ans + 2; if (w2 < 1) w2 = ans + 3;
  const nums = [w1, w2]; nums.splice(Math.floor(Math.random() * 3), 0, ans);
  const x0 = Math.floor(A.x0 / T) + 7;
  B.q = { a, b, ans }; B.blocks = nums.map((n, j) => ({ tx: x0 + j * 4, ty: 6, n, wrongT: 0 }));
  for (const o of B.blocks) G.map[o.ty * G.Wt + o.tx] = 2;
  B.state = 'riddle'; B.st = 0; B.wrongN = 0;
  Snd.seq([0, 4, 7], 440, 0.1, 'triangle', 0.06);
  say('Сфінкс Загадко: «Відгадай: скільки буде ' + a + ' + ' + b + '? Стукни головою кубик із відповіддю!»', 3.4);
}
function sphinxClearBlocks(B) { if (!B.blocks) return; for (const o of B.blocks) if (G.map[o.ty * G.Wt + o.tx] === 2) { G.map[o.ty * G.Wt + o.tx] = 0; burst(o.tx * T + 12, o.ty * T + 12, 6, ['#e6b866', '#fff0c4'], 80); } B.blocks = null; }
function sphinxBall(B, big, fast) { const r = big ? 15 : 10; G.bolts.push({ kind: 'sball44', x: B.x - 60, y: B.gy - r, vx: -(fast ? 270 : 220), vy: 0, r, t: 0, big }); Snd.tone(160, 0.2, 'square', 0.05, 90); }
function updateSphinxBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; sphinxClearBlocks(B); return; }
  if (!G.bossActive) {
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Сфінкс Загадко: «Хто пройде повз мене — мусить відгадати мої загадки! А хто не відгадає — того засиплю піском!»', 3.4); }
    return;
  }
  B.st += dt;
  const body = { x: B.x - 30, y: B.gy - 40, w: 66, h: 40 }, head = sphinxHead(B);
  if (B.state === 'intro') { if (B.st > 2.2) { B.state = 'roar'; B.st = 0; B.balls = angry ? 4 : 3; B.ballT = 0.4; } }
  else if (B.state === 'roar') {
    // котить кам'яні кулі: перестрибуй
    B.ballT -= dt;
    if (B.ballT <= 0 && B.balls > 0) { B.balls--; sphinxBall(B, B.balls % 2 === 1 && angry, angry); B.ballT = angry ? 0.85 : 1.05; }
    if (B.balls <= 0 && B.st > 1.6 && !G.bolts.some(b => b.kind === 'sball44') && P.onGround) sphinxRiddle(B);
  } else if (B.state === 'riddle') {
    const h = P.headHit;
    for (const o of B.blocks) if (o.wrongT > 0) o.wrongT -= dt;
    if (h && !P.flip) {
      const o = B.blocks.find(o => o.tx === h.tx && o.ty === h.ty);
      if (o && o.n === B.q.ans) {
        B.okN = o.n; sphinxClearBlocks(B); B.state = 'stone'; B.st = 0; G.points += 3;
        floatText(o.tx * T + 12, o.ty * T - 10, '+3', '#4cc35a'); Snd.seq([0, 4, 7, 12], 659, 0.07, 'triangle', 0.08); burst(o.tx * T + 12, o.ty * T, 18, RAINBOW, 150);
        say('Правильно! ' + B.q.a + ' + ' + B.q.b + ' = ' + B.q.ans + '. Ой, з піраміди падає камінь!', 2.4);
      } else if (o && o.wrongT <= 0.3) {
        o.wrongT = 0.8; B.wrongN++; Snd.tone(220, 0.2, 'triangle', 0.05, 180);
        say('Сфінкс сміється: «Ні-ні! Порахуй ще раз!»', 2);
        sphinxBall(B, false, false);
      }
    }
    // довго думаєш — сфінкс котить кулю, щоб поквапити
    if (B.st > 7 && Math.floor(B.st / 3.5) !== Math.floor((B.st - dt) / 3.5)) sphinxBall(B, false, false);
  } else if (B.state === 'stone') {
    if (B.st > 0.7) { hitBoss(4); B.state = 'dizzy'; B.st = 0; B.hpB = B.hp; G.flash = 0.2; Snd.tone(140, 0.3, 'square', 0.06, 70); burst(head.x + 17, head.y, 20, ['#e6b866', '#fff0c4', '#ffffff'], 160); if (!B.dead && !G.sphHint) { G.sphHint = true; say('Сфінкс приголомшений! Стрибай йому на голову й стріляй рогом!', 2.6); } }
  } else if (B.state === 'dizzy') {
    if (overlap(P, head) && P.vy > 40 && P.y + P.h - head.y < 16) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 3.2 : 3.8) || B.hpB - B.hp >= 8) { B.state = 'roar'; B.st = 0; B.balls = angry ? 4 : 3; B.ballT = 1; Snd.tone(300, 0.4, 'sawtooth', 0.04, 600); }
  }
  // лапи й тулуб кусаються, коли сфінкс не приголомшений
  if (B.state !== 'dizzy' && B.state !== 'stone' && overlap(P, body)) { hurtPlayer(false); P.vx = -220; }
  for (const b of G.bolts) if (b.kind === 'sball44' && !b.dead && b.x < A.x0 + b.r) b.dead = true;
}
const armored19base44 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'sphinx') {
    if (B.state === 'dizzy' && !(B.hpB - B.hp >= 8) && overlap({ x: s.x - s.r, y: s.y - s.r, w: s.r * 2, h: s.r * 2 }, { x: B.x - 60, y: B.gy - 70, w: 100, h: 70 })) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    if (!B.armHint) { B.armHint = true; say('Сфінкс кам\'яний — ріг відскакує! Відгадай загадку, і камінь його приголомшить', 3); }
    return true;
  }
  return armored19base44(s, B);
};
const resetBoss19base44 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'sphinx') { sphinxClearBlocks(B); B.state = 'roar'; B.st = 0; B.balls = 2; B.ballT = 1.2; return; }
  resetBoss19base44(B);
};
