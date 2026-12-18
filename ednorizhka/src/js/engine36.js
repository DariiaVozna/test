'use strict';
/* ===== Частина 41 «Лицарський замок»: катапульта-терези, підйомний міст, «Що зайве?» і Лицар Бляшанко ===== */
Object.assign(TUNES, {
  castlemoat: { base: 523.25, ms: 190, n: [0, null, 7, null, 5, 4, 2, null, 0, null, 2, 4, 5, null, null, null, 7, null, 12, null, 11, 9, 7, null, 5, 4, 2, null, 0, null, null, null], b: [0, -5, -7, -5] },
  knightyard: { base: 587.33, ms: 165, n: [0, 0, 7, null, 7, 9, 7, null, 5, 5, 4, null, 2, null, null, null, 0, 0, 7, null, 7, 9, 12, null, 11, 9, 7, 5, 4, null, null, null], b: [0, -5, -3, -7] },
  princesstower: { base: 659.25, ms: 210, n: [0, null, 4, null, 7, null, 12, null, 11, null, 7, null, 9, null, null, null, 5, null, 9, null, 12, null, 14, null, 12, 11, 9, null, 7, null, null, null], b: [0, -3, -5, -7] },
  kingshall: { base: 493.88, ms: 200, n: [0, null, 3, 5, 7, null, 5, 3, 2, null, 0, null, -2, null, null, null, 0, null, 3, 5, 7, 10, 12, null, 10, 7, 5, 3, 0, null, null, null], b: [0, -4, -2, -5] },
  tiltyard: { base: 587.33, ms: 150, n: [0, 7, 0, 7, 12, null, 7, null, 5, 9, 5, 9, 12, null, 9, null, 4, 7, 4, 7, 11, null, 7, null, 2, 7, 11, 14, 12, null, null, null], b: [0, -5, -3, -7] },
});
STICKERS.push(
  { id: 'castlemoat', k: 'bridge41', name: 'Підйомний міст' },
  { id: 'knightyard', k: 'seesaw41', name: 'Катапульта' },
  { id: 'princesstower', k: 'crown41', name: 'Корона' },
  { id: 'kingshall', k: 'shield41', name: 'Лицарський щит' },
  { id: 'tiltyard', k: 'knight41', name: 'Лицар Бляшанко' },
);
// «Що зайве?»: до якої групи належить картинка і як пояснити відповідь
const ODD_GROUP = { apple: 'fruit', pear: 'fruit', banana: 'fruit', grapes: 'fruit', carrot: 'veg', cheese: 'food', bread: 'food', milk: 'food', duck: 'farm', cat: 'farm', dog: 'farm', hen: 'farm', pig: 'farm', fish: 'sea', crab: 'sea', octopus: 'sea', starfish: 'sea', seahorse: 'sea', whale: 'sea', turtle: 'sea', jelly: 'sea', snowman: 'winter', sled: 'winter', mittens: 'winter', firtree: 'winter', watermelon: 'summer', sunflower: 'summer', butterfly: 'summer', sunhat: 'summer' };
const SEESAW_V = 800;

/* ===== Підготовка рівня ===== */
function initLevel36(G, L) {
  G.seesaws = (L.seesaws || []).map(q => Object.assign({ state: 'ready', st: 0, tilt: -1, bagY: 0, bagVy: 0, bagA: 1, launched: false }, q));
  for (const q of G.seesaws) { q.bagY = q.gy - 96; q.seat = G.movers.find(m => m.seesaw === q.si); }
  G.dbridges = (L.dbridges || []).map(q => Object.assign({ state: 'up', st: 0, ang: Math.PI / 2 }, q));
  G.seesawHint = false; G.bridgeHint = false;
  if (typeof initLevel37 === 'function') initLevel37(G, L);
}

/* ===== Катапульта-терези: стань на нижній край і стрельни в мотузку з мішком ===== */
function seesawEnds(q) {
  const px = (q.x + 2.5) * T, py = q.gy - 17, a = q.tilt * 0.26, hl = 2.5 * T;
  return { px, py, lx: px - Math.cos(a) * hl, ly: py - Math.sin(a) * hl, rx: px + Math.cos(a) * hl, ry: py + Math.sin(a) * hl };
}
function updateSeesaws(dt) {
  const P = G.P, pcx = P.x + P.w / 2;
  for (const q of G.seesaws) {
    q.st += dt;
    const ropeX = (q.x + 4.5) * T, beamY = q.gy - 6 * T, tgX = (q.x + 6) * T + 4, tgY = q.gy - 22;
    if (!G.seesawHint && Math.abs(pcx - (q.x + 1) * T) < 4 * T) { G.seesawHint = true; say('Катапульта-терези! Стань на нижній край і стрельни рогом у мішень на стовпі — мішок упаде', 3.4); }
    if (q.state === 'ready') {
      for (const s of G.shots) if (s.life > 0 && Math.hypot(s.x - tgX, s.y - tgY) < 11 + (s.r || 4)) {
        s.life = 0; q.state = 'drop'; q.st = 0; q.bagVy = 40; Snd.tone(900, 0.08, 'square', 0.04, 500); burst(tgX, tgY, 10, ['#ff4f5a', '#ffffff'], 90);
      }
    } else if (q.state === 'drop') {
      q.bagVy = Math.min(700, q.bagVy + 1500 * dt); q.bagY += q.bagVy * dt;
      const e = seesawEnds(q);
      if (q.bagY + 22 >= e.ry) {
        q.state = 'flip'; q.st = 0; q.launched = false;
        Snd.tone(140, 0.2, 'square', 0.07, 70); burst(ropeX, e.ry, 10, ['#d9b88a', '#ffffff'], 110);
        const seat = q.seat, on = P.onMover === seat || (P.onGround && Math.abs(P.y + P.h - seat.y) < 4 && P.x + P.w > seat.x + 2 && P.x < seat.x + seat.w - 2);
        if (on) {
          P.vy = -SEESAW_V; P.vx = Math.max(P.vx, 60); P.onGround = false; P.onMover = null; P.cut = true; P.coyote = 0; P.jumpBuf = 0; q.launched = true;
          Snd.big(); burst(pcx, P.y + P.h, 16, RAINBOW, 160);
          if (!G.flyHint) { G.flyHint = true; say('Ура, катапульта! Лети й рули стрілками', 2); }
        }
      }
    } else if (q.state === 'flip') {
      q.tilt = Math.min(1, q.tilt + dt / 0.14);
      q.bagY = seesawEnds(q).ry - 22;
      if (q.st > 2.6) { q.state = 'reset'; q.st = 0; }
    } else if (q.state === 'reset') {
      q.tilt = Math.max(-1, q.tilt - dt / 0.6); q.bagA = Math.max(0, 1 - q.st * 2);
      if (q.st > 0.6) { q.bagA = 1; q.bagY = beamY + 6 + Math.min(1, (q.st - 0.6) / 0.8) * (q.gy - 96 - beamY - 6); }
      if (q.st > 1.4) { q.state = 'ready'; q.st = 0; q.bagY = q.gy - 96; q.tilt = -1; }
    }
    // сидіння на лівому краї рухається разом із дошкою
    const e = seesawEnds(q), seat = q.seat, ny = e.ly - 1;
    if (seat) { const y0 = seat.y; seat.y = Math.min(q.gy - 2, ny); seat.dy = seat.y - y0; seat.dx = 0; }
  }
}

/* ===== Підйомний міст: стрельни в мішень — міст опуститься ===== */
function updateDBridges(dt) {
  const P = G.P, pcx = P.x + P.w / 2;
  for (const q of G.dbridges) {
    q.st += dt;
    const tx = (q.x1 - 1) * T - 6, ty = q.ty * T + 12;
    if (q.state === 'up') {
      if (!G.bridgeHint && pcx > q.x0 * T - 6 * T && pcx < q.x0 * T) { G.bridgeHint = true; say('Підйомний міст! Стрибни й стрельни в мішень — міст опуститься', 3); }
      for (const s of G.shots) if (s.life > 0 && Math.hypot(s.x - tx, s.y - ty) < 12 + (s.r || 4)) {
        s.life = 0; q.state = 'lower'; q.st = 0;
        for (let y = 10 - q.n; y < 10; y++) if (G.map[y * G.Wt + q.x1 - 1] === 24) G.map[y * G.Wt + q.x1 - 1] = 0;
        Snd.seq([7, 4, 0], 392, 0.09, 'square', 0.05); burst(tx, ty, 16, ['#ff4f5a', '#ffffff', '#ffd23f'], 140);
        say('Влучила! Міст опускається', 1.8);
      }
    } else if (q.state === 'lower') {
      const k = Math.min(1, q.st / 0.9); q.ang = Math.PI / 2 * (1 - k * k);
      if (k >= 1) {
        q.state = 'down'; q.ang = 0; Snd.tone(110, 0.25, 'square', 0.08, 60); G.flash = 0.12;
        for (let x = q.x0; x < q.x1; x++) G.map[10 * G.Wt + x] = 24;
        if (P.y + P.h > 10 * T && P.y < 11 * T && P.x + P.w > q.x0 * T && P.x < q.x1 * T) { P.y = 10 * T - P.h; P.vy = 0; }
        burst((q.x0 * T + q.x1 * T) / 2, 10 * T, 18, ['#c9945a', '#ffffff'], 120);
      }
    }
  }
}

function update36(dt) {
  updateSeesaws(dt);
  updateDBridges(dt);
  if (typeof update37 === 'function') update37(dt);
}

/* ===== «Що зайве?» ===== */
const quizMsg40 = quizMsg;
quizMsg = function (q, what) {
  if (q.kind === 'odd') return {
    hint: 'Що тут зайве? Дві картинки схожі, а одна — ні. Стукни її головою знизу',
    ok: 'Правильно! ' + q.why + '. Двері відчинилися',
    bad: 'Ой, ні. Ця картинка підходить до іншої. Пошукай ту, що не схожа',
  }[what];
  return quizMsg40(q, what);
};

/* ===== Лицар Бляшанко: мчить зі списом, застрягає в паркані, кидає щит, як бумеранг ===== */
BOSS2.tinknight = L => {
  const A = L.arena;
  return { kind: 'tinknight', name: 'Лицар Бляшанко', acc: 'Лицаря Бляшанка', win: ' Тепер він чемний лицар і катає малят на конику.', x: A.x1 - 6 * T, y: 10 * T - 26, gy: 10 * T, hw: 18, hh: 26, hp: 24, max: 24, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1, vx: 0, hpB: 0, throws: 0 };
};
function updateKnightBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; return; }
  const left = A.x0 + 2 * T + 18, right = A.x1 - 2 * T - 18;
  if (!G.bossActive) {
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Лицар Бляшанко: «Хто тут? Ану на турнір! Мій спис найгостріший!»', 3); }
    return;
  }
  B.st += dt;
  const box = { x: B.x - 16, y: B.y - 24, w: 32, h: 50 };
  if (B.state === 'intro') { B.dir = pcx > B.x ? 1 : -1; if (B.st > 1.8) { B.state = 'walk'; B.st = 0; } }
  else if (B.state === 'walk') {
    B.dir = pcx > B.x ? 1 : -1;
    const d = Math.abs(pcx - B.x);
    if (d > 150) B.x += B.dir * 45 * dt; else if (d < 110) B.x -= B.dir * 40 * dt;
    B.x = clamp(B.x, left, right);
    if (B.st > (angry ? 1.4 : 2)) { B.state = 'aim'; B.st = 0; Snd.tone(600, 0.3, 'square', 0.03, 300); }
  } else if (B.state === 'aim') {
    // копає землю ногою — зараз помчить
    if (B.st > 0.8) { B.state = 'charge'; B.st = 0; B.vx = B.dir * (angry ? 340 : 290); Snd.tone(200, 0.4, 'sawtooth', 0.04, 500); }
  } else if (B.state === 'charge') {
    B.x += B.vx * dt;
    if (Math.random() < dt * 20) G.parts.push({ k: 'puff', x: B.x - B.dir * 18, y: B.gy - 4, vx: -B.dir * 20, vy: -10, t: 0, life: 0.4, r: 5 });
    if (B.x <= left - 6 || B.x >= right + 6) {
      B.x = clamp(B.x, left - 6, right + 6); B.state = 'stuck'; B.st = 0; B.hpB = B.hp; G.flash = 0.2;
      Snd.tone(90, 0.3, 'square', 0.08, 50); burst(B.x + B.dir * 36, B.gy - 30, 16, ['#c9945a', '#ffffff', '#ffe14d'], 150);
      say(G.knightHit ? 'Спис застряг!' : 'Бемц! Спис застряг у паркані — стріляй і стрибай на Бляшанка!', 2.6); G.knightHit = true;
    }
  } else if (B.state === 'stuck') {
    if (overlap(P, box) && P.vy > 40 && P.y + P.h - box.y < 18) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 2.8 : 3.4) || B.hpB - B.hp >= 8) { B.state = 'pull'; B.st = 0; Snd.tone(300, 0.25, 'triangle', 0.05, 600); }
  } else if (B.state === 'pull') {
    B.x -= B.dir * 30 * dt;
    if (B.st > 0.6) { B.state = 'throw'; B.st = 0; B.throws = 0; B.dir = -B.dir; }
  } else if (B.state === 'throw') {
    B.dir = pcx > B.x ? 1 : -1;
    const n = angry ? 2 : 1;
    if (B.throws < n && B.st > 0.5 + B.throws * 1.9) {
      B.throws++;
      G.bolts.push({ kind: 'kshield', x: B.x + B.dir * 16, y: B.gy - 16, vx: B.dir * 330, vy: 0, ax: -B.dir * 330, x0: B.x, r: 9, t: 0, back: false });
      Snd.tone(500, 0.2, 'triangle', 0.05, 250);
    }
    if (B.st > 0.6 + n * 1.9 && !G.bolts.some(b => b.kind === 'kshield')) { B.state = 'walk'; B.st = 0; }
  }
  // зіткнення: коли мчить чи ходить — ранить, коли застряг — ні
  if (B.state !== 'stuck' && B.state !== 'pull' && overlap(P, box)) {
    if (P.vy > 40 && P.y + P.h - box.y < 16) { P.vy = -440; P.cut = true; Snd.tink(); }
    else hurtPlayer(false);
  }
}
// щит-бумеранг летить і вертається; ловить лицар
function updateKShields(dt) {
  const B = G.boss;
  for (const b of G.bolts) {
    if (b.kind !== 'kshield' || b.dead) continue;
    b.vx += b.ax * dt;
    const A = G.arena;
    if (b.x < A.x0 + T || b.x > A.x1 - T) { b.x = clamp(b.x, A.x0 + T, A.x1 - T); b.vx = -b.vx * 0.3; }
    if (b.t > 0.6 && B && Math.abs(b.x - B.x) < 18) { b.dead = true; Snd.tone(700, 0.08, 'square', 0.03); }
    if (b.t > 4) b.dead = true;
  }
}
const update36base41 = update36;
update36 = function (dt) { update36base41(dt); if (G.boss && G.boss.kind === 'tinknight') updateKShields(dt); };
const armored19base41 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'tinknight') {
    if ((B.state === 'stuck' || B.state === 'pull') && !(B.hpB - B.hp >= 8)) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    if (!B.armHint) { B.armHint = true; say('Бляшанко в обладунках! Перестрибни, коли він помчить, — спис застрягне в паркані', 3); }
    return true;
  }
  return armored19base41(s, B);
};
const resetBoss19base41 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'tinknight') { B.state = 'walk'; B.st = 0; B.x = clamp(B.x, G.arena.x0 + 8 * T, G.arena.x1 - 4 * T); G.bolts = G.bolts.filter(b => b.kind !== 'kshield'); return; }
  resetBoss19base41(B);
};
