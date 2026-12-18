'use strict';
/* ===== Частина 43 «Літній табір»: рогатка з пунктиром, світлячки в баночці, «Склади слово» і Дятел Тук-Тук ===== */
Object.assign(TUNES, {
  campmeadow: { base: 587.33, ms: 185, n: [0, 4, 7, 4, 9, null, 7, null, 5, 4, 2, 4, 0, null, null, null, 0, 4, 7, 4, 9, null, 12, null, 11, 9, 7, 5, 4, null, null, null], b: [0, -5, -3, -7] },
  campnight: { base: 493.88, ms: 240, n: [0, null, 7, null, 12, null, 7, null, 10, null, 7, null, 5, null, null, null, 3, null, 7, null, 10, null, 12, null, 7, null, 5, null, 3, null, null, null], b: [0, -4, -2, -5] },
  lakecamp: { base: 659.25, ms: 200, n: [0, null, 2, 4, 7, null, 4, 2, 0, null, -3, null, 0, null, null, null, 2, null, 4, 7, 9, null, 7, 4, 2, null, 0, null, 2, null, null, null], b: [0, -5, -7, -3] },
  campfire: { base: 523.25, ms: 190, n: [0, 0, 4, 4, 7, 7, 4, null, 5, 5, 2, 2, 0, null, null, null, 7, 7, 5, 5, 4, 4, 2, null, 0, 4, 7, 12, 7, null, null, null], b: [0, -5, -3, -7] },
  woodpeckeroak: { base: 587.33, ms: 150, n: [0, 0, 0, null, 7, null, 0, 0, 0, null, 9, null, 7, 5, 4, null, 0, 0, 0, null, 7, null, 12, 11, 9, 7, 5, 4, 2, null, null, null], b: [0, -3, -5, -7] },
});
STICKERS.push(
  { id: 'campmeadow', k: 'sling43', name: 'Рогатка' },
  { id: 'campnight', k: 'jar43', name: 'Баночка світлячків' },
  { id: 'lakecamp', k: 'tent43', name: 'Намет' },
  { id: 'campfire', k: 'marsh43', name: 'Зефірка на паличці' },
  { id: 'woodpeckeroak', k: 'pecker43', name: 'Дятел Тук-Тук' },
);
const SLING_A = 0.92, SLING_V0 = 330, SLING_V1 = 860, SLING_CH = 1.1;
const SYL_PIC = { fish: 'РИБА', pear: 'ГРУША', banana: 'БАНАН', carrot: 'МОРКВА', duck: 'КАЧКА', hen: 'КУРКА', sled: 'САНИ', watermelon: 'КАВУН', starfish: 'ЗІРКА', jelly: 'МЕДУЗА', milk: 'МОЛОКО', snowman: 'СНІГОВИК', butterfly: 'МЕТЕЛИК' };

/* ===== Підготовка рівня ===== */
function initLevel38(G, L) {
  G.slings = (L.slings || []).map(s => Object.assign({ cool: 0, aimT: 0 }, s));
  G.flies43 = (L.flies43 || []).map(f => Object.assign({ got: false, t: Math.random() * 6 }, f));
  G.lightR = L.def.jar ? 56 : null; G.jarN = 0;
  G.sylls = (L.sylls || []).map(q => Object.assign({ step: 0, done: false, hintT: 0, wrongT: 0, okT: 0 }, q));
  G.P.sling = null;
  G.slingHint = false; G.flyHint43 = false;
}

/* ===== Рогатка: затисни «Ріг» — натягуєш гумку, пунктир показує, куди полетиш; відпусти — летиш ===== */
function slingVel(ch) { const v = SLING_V0 + (SLING_V1 - SLING_V0) * clamp(ch / SLING_CH, 0, 1); return { vx: Math.cos(SLING_A) * v, vy: -Math.sin(SLING_A) * v }; }
// той самий шлях, яким полетить єдиноріжка (крок 1/60, як у грі)
function slingPath(s, ch, n) {
  const P = G.P, v = slingVel(ch), pts = [];
  let x = s.x - P.w / 2 + 4, y = s.gy - 24 - P.h, vx = v.vx, vy = v.vy;
  for (let i = 0; i < (n || 150); i++) {
    vy = Math.min(vy + GRAV * STEP, 620); x += vx * STEP; y += vy * STEP;
    if (i % 4 === 0) pts.push({ x: x + P.w / 2, y: y + P.h / 2 });
    const tl = Math.floor(x / T), tr = Math.floor((x + P.w) / T), tb = Math.floor((y + P.h) / T), tt = Math.floor(y / T);
    let hit = false; for (let tx = tl; tx <= tr && !hit; tx++) for (let ty = tt; ty <= tb; ty++) if (solid(tileAt(tx, ty)) || (ty === tb && vy > 0 && tileAt(tx, ty) === 3)) { hit = true; break; }
    if (hit || y > VIEW_H) { pts.push({ x: x + P.w / 2, y: y + P.h / 2, end: true }); break; }
  }
  return pts;
}
function slingStep(P, dt) {
  const s = P.sling;
  if (In.shootP) { P.charging = true; P.charge = 0; }
  if (P.charging && In.shoot) { P.charge = Math.min(SLING_CH, P.charge + dt); if (Math.floor(P.charge * 10) !== Math.floor((P.charge - dt) * 10)) Snd.tone(300 + P.charge * 500, 0.04, 'triangle', 0.025); }
  const pull = P.charging ? P.charge / SLING_CH : 0;
  P.x = s.x - P.w / 2 + 4 - pull * 16; P.y = s.gy - 24 - P.h + pull * 6; P.vx = P.vy = 0; P.onGround = false; P.onMover = null; P.dir = 1;
  P.shootCd -= dt;
  if (In.shootR && P.charging) {
    const v = slingVel(P.charge);
    P.sling = null; s.cool = 0.7; P.charging = false; P.charge = 0;
    P.x = s.x - P.w / 2 + 4; P.y = s.gy - 24 - P.h; P.vx = v.vx; P.vy = v.vy; P.launchT = 3; P.cut = true; P.slingFly = true;
    Snd.boing(); Snd.tone(700, 0.25, 'triangle', 0.05, 300); burst(s.x, s.gy - 30, 14, RAINBOW, 150);
  } else if (In.jumpP && !P.charging) {
    // зістрибнути з рогатки без пострілу
    P.sling = null; s.cool = 0.9; P.vy = -380; P.vx = 120; P.cut = true;
  }
}
function updateSlings(dt) {
  const P = G.P, pcx = P.x + P.w / 2;
  if (P.slingFly && (P.onGround || P.launchT <= 0)) P.slingFly = false;
  for (const s of G.slings) {
    if (s.cool > 0) s.cool -= dt;
    if (!P.sling && s.cool <= 0 && P.onGround && !P.ship && Math.abs(pcx - s.x) < 12 && Math.abs(P.y + P.h - s.gy) < 4) {
      P.sling = s; P.charging = false; P.charge = 0; Snd.tone(400, 0.12, 'triangle', 0.04, 600);
      if (!G.slingHint) { G.slingHint = true; say('Рогатка! Затисни «Ріг» — гумка натягується, а пунктир покаже, куди полетиш. Відпусти — і лети! «Стрибок» — злізти', 4.2); }
    }
  }
}

/* ===== Світлячки: у темряві кожен спійманий світлячок робить світло навколо єдиноріжки більшим ===== */
function updateFlies43(dt) {
  const P = G.P, pcx = P.x + P.w / 2, pcy = P.y + P.h / 2;
  for (const f of G.flies43) {
    f.t += dt;
    if (f.got) continue;
    f.x = f.hx + Math.sin(f.t * 1.3 + f.ph) * 18 + Math.sin(f.t * 2.9) * 5; f.y = f.hy + Math.sin(f.t * 1.9 + f.ph * 2) * 12;
    if (Math.abs(f.x - pcx) < 20 && Math.abs(f.y - pcy) < 26) {
      f.got = true; G.jarN++; if (G.lightR != null) G.lightR = Math.min(132, G.lightR + 13);
      Snd.tone(1200 + G.jarN * 60, 0.12, 'sine', 0.04, 1600); burst(f.x, f.y, 8, ['#e8ff8a', '#ffffff'], 70);
      if (!G.flyHint43) { G.flyHint43 = true; say(G.lightR != null ? 'Світлячок у баночці! Що більше світлячків — то ясніше світло' : 'Світлячок у баночці!', 2.6); }
    }
  }
}

/* ===== «Склади слово»: стукай знизу склади по порядку ===== */
function updateSylls(dt) {
  const P = G.P, h = P.headHit;
  for (const q of G.sylls) {
    if (q.hintT > 0) q.hintT -= dt; if (q.wrongT > 0) q.wrongT -= dt; if (q.okT > 0) q.okT -= dt;
    if (q.done) continue;
    if (!(q.hintT > 0) && doorTouch(q.door, 1)) { q.hintT = 4; say('Склади слово до картинки: стукни головою знизу склади по черзі', 3); }
    if (!h || P.flip) continue;
    const card = q.cards.find(c => c.tx === h.tx && c.ty === h.ty);
    if (!card || (q.okT > 0.3 && q.okTx === card.tx)) continue;
    if (card.s === q.parts[q.step]) {
      q.step++; q.okT = 0.6; q.okTx = card.tx; G.points++; Snd.star(q.step); burst(card.tx * T + 12, card.ty * T, 10, RAINBOW, 110);
      if (q.step >= q.parts.length) { q.done = true; openColumn(q.door, 1); G.points += 3; Snd.seq([0, 4, 7, 12, 16], 659, 0.07, 'triangle', 0.08); say('Правильно! ' + q.parts.join('-') + ' — ' + SYL_PIC[q.pic] + '. Двері відчинилися', 2.8); }
    } else if (q.wrongT <= 0.3) {
      q.wrongT = 0.8; q.wrongTx = card.tx; q.step = 0; Snd.tone(220, 0.2, 'triangle', 0.05, 180);
      say('Ой, не той склад. Почни спочатку: слово починається з «' + q.parts[0] + '»', 2.6);
    }
  }
}

function update38(dt) {
  updateSlings(dt);
  updateFlies43(dt);
  updateSylls(dt);
  if (typeof update39 === 'function') update39(dt);
}
const initLevel38base = initLevel38;
initLevel38 = function (G, L) { initLevel38base(G, L); if (typeof initLevel39 === 'function') initLevel39(G, L); };

/* ===== Дятел Тук-Тук: стукає по дубу, кидає жолуді; збий його з рогатки ===== */
const PECK_ROWS = [2.2, 4.2, 6.2];
BOSS2.pecker = L => {
  const A = L.arena;
  return { kind: 'pecker', name: 'Дятел Тук-Тук', acc: 'Дятла Тук-Тука', win: ' Тепер він стукає тільки добрі мелодії.', tx: A.x0 + 26 * T, x: A.x0 + 26 * T - 20, y: PECK_ROWS[1] * T, gy: 10 * T, hw: 14, hh: 16, hp: 30, max: 30, t: 0, st: 0, state: 'wait', dir: -1, flash: 0, dead: false, deadT: 0, alpha: 1, spot: 1, throwT: 2, chipT: 1, hpB: 0 };
};
function peckerMove(B, spot) { B.state = 'hop'; B.st = 0; B.from = B.y; B.spot = spot; B.to = PECK_ROWS[spot] * T; }
function updatePeckerBoss(dt) {
  const B = G.boss, P = G.P, A = G.arena, pcx = P.x + P.w / 2, angry = B.hp <= B.max / 2;
  B.t += dt; if (B.flash > 0) B.flash -= dt;
  if (B.dead) { B.deadT += dt; B.state = 'happy'; B.y += (PECK_ROWS[0] * T - B.y) * Math.min(1, dt * 2); B.x = B.tx - 20; return; }
  if (!G.bossActive) {
    if (P.x > A.x0 + 2 * T) { G.bossActive = true; G.arenaLock = true; B.state = 'intro'; B.st = 0; Music.start('boss'); G.flash = 0.3; say('Дятел Тук-Тук: «Тук-тук-тук! Цей дуб мій! Хто наблизиться — того жолудем!»', 3); }
    return;
  }
  B.st += dt;
  const box = { x: B.x - 14, y: B.y - 16, w: 28, h: 32 };
  if (B.state === 'intro') { if (B.st > 1.8) { B.state = 'peck'; B.st = 0; } }
  else if (B.state === 'peck' || B.state === 'hop') {
    if (B.state === 'hop') { const k = Math.min(1, B.st / 0.45); B.y = B.from + (B.to - B.from) * k - Math.sin(k * Math.PI) * 14; if (k >= 1) { B.state = 'peck'; B.st = 0; } }
    else {
      if (Math.floor(B.t * 8) !== Math.floor((B.t - dt) * 8) && Math.abs(pcx - B.x) < 500) Snd.tone(900, 0.03, 'square', 0.02);
      if (B.st > (angry ? 2.2 : 3)) { let ns; do { ns = Math.floor(Math.random() * 3); } while (ns === B.spot); peckerMove(B, ns); }
    }
    // кидає жолуді дугою
    // поки єдиноріжка в рогатці, дятел не кидає: хай спокійно цілиться
    B.throwT -= dt; if (P.sling) B.throwT = Math.max(B.throwT, 0.9);
    if (B.throwT <= 0) {
      B.throwT = angry ? 1.5 : 2.2;
      const tt = 1, vx = clamp((pcx - B.x) / tt, -260, 260), vy = (P.y + P.h - 8 - B.y - 0.5 * 760 * tt * tt) / tt;
      G.bolts.push({ kind: 'acorn43', x: B.x - 10, y: B.y, vx, vy: clamp(vy, -560, 200), g: 760, r: 6, t: 0 });
      Snd.tone(600, 0.08, 'triangle', 0.04, 400);
    }
    // від стукоту з дуба падають трісочки (тінь на землі показує, куди)
    B.chipT -= dt;
    if (B.chipT <= 0) { B.chipT = angry ? 1.4 : 2; const x = B.tx - 3 * T - Math.random() * 6 * T; G.bolts.push({ kind: 'chip43', x, y: -10, vx: 0, vy: 120, g: 500, r: 6, t: 0, sx: x }); }
    // єдиноріжка, що летить із рогатки, збиває дятла
    if (P.slingFly && overlap(P, box)) {
      hitBoss(4); P.vx = -80; P.vy = 120; P.launchT = 0; P.slingFly = false; G.flash = 0.2;
      if (!B.dead) { B.state = 'fall'; B.st = 0; B.vy = 0; say(G.peckHit ? 'Влучила!' : 'Влучила! Дятел падає — добий його рогом і стрибком!', 2.4); G.peckHit = true; }
    } else if (overlap(P, box) && !P.slingFly) hurtPlayer(false);
  } else if (B.state === 'fall') {
    B.vy = Math.min(500, (B.vy || 0) + 1200 * dt); B.y += B.vy * dt; B.x -= 30 * dt;
    if (B.y >= B.gy - 14) { B.y = B.gy - 14; B.state = 'dizzy'; B.st = 0; B.hpB = B.hp; Snd.tone(160, 0.25, 'square', 0.06, 80); burst(B.x, B.gy - 6, 16, ['#c98a4a', '#ffffff'], 130); }
  } else if (B.state === 'dizzy') {
    B.dir = pcx > B.x ? 1 : -1;
    if (overlap(P, box) && P.vy > 40 && P.y + P.h - box.y < 16) { hitBoss(3); P.vy = -480; P.cut = true; }
    if (B.st > (angry ? 3 : 3.6) || B.hpB - B.hp >= 8) { B.state = 'flyup'; B.st = 0; B.spot = Math.floor(Math.random() * 3); Snd.tone(500, 0.3, 'triangle', 0.04, 1100); }
  } else if (B.state === 'flyup') {
    const k = Math.min(1, B.st / 0.9), ty = PECK_ROWS[B.spot] * T;
    B.x += (B.tx - 20 - B.x) * Math.min(1, dt * 5); B.y += (ty - B.y) * Math.min(1, dt * 5);
    if (k >= 1) { B.state = 'peck'; B.st = 0; B.x = B.tx - 20; B.y = ty; }
  }
}
SHOOTABLE.acorn43 = 1;
function updateChips43() { for (const b of G.bolts) if (b.kind === 'chip43' && !b.dead) { b.x = b.sx; if (b.t > 3) b.dead = true; } }
const update38base44 = update38;
update38 = function (dt) { update38base44(dt); if (G.boss && G.boss.kind === 'pecker') updateChips43(); };
const armored19base43 = armored19;
armored19 = function (s, B) {
  if (B.kind === 'pecker') {
    if (B.state === 'dizzy' && !(B.hpB - B.hp >= 8)) return false;
    Snd.tink(); burst(s.x, s.y, 4, ['#fff'], 70); s.vx *= -0.6; s.life = Math.min(s.life, 0.25);
    if (!B.armHint) { B.armHint = true; say('Дятел ховається за дубом! Злети з рогатки й збий його — пунктир покаже шлях', 3); }
    return true;
  }
  return armored19base43(s, B);
};
const resetBoss19base43 = resetBoss19;
resetBoss19 = function (B) {
  if (B.kind === 'pecker') { B.state = 'flyup'; B.st = 0; return; }
  resetBoss19base43(B);
};
