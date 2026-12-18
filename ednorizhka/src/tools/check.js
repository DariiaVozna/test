// Автоматична перевірка: бот проходить кожен рівень, симуляція б'ється з кожним босом.
// Запуск з кореня репозиторію: node ednorizhka/src/tools/check.js
// Нічого не малює, тому не потребує браузера чи бібліотек.
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'js');
const order = ['art.js', 'world.js', 'art2.js', 'art3.js', 'art4.js', 'art5.js', 'art6.js', 'art7.js', 'art8.js', 'art9.js', 'art10.js', 'art11.js', 'art12.js', 'art13.js', 'art14.js', 'art15.js', 'art16.js', 'art17.js', 'art18.js', 'art19.js', 'art20.js', 'art21.js', 'art22.js', 'art23.js', 'art24.js', 'art25.js', 'art26.js', 'art27.js', 'art28.js', 'art29.js', 'art30.js', 'art31.js', 'art32.js', 'art33.js', 'art34.js', 'art35.js', 'art36.js', 'art37.js', 'art38.js', 'art39.js', 'art40.js', 'art41.js', 'art42.js', 'art43.js', 'art44.js', 'levels.js', 'engine.js', 'engine2.js', 'engine3.js', 'engine4.js', 'engine5.js', 'engine6.js', 'engine7.js', 'engine8.js', 'engine9.js', 'engine10.js', 'engine11.js', 'engine12.js', 'engine13.js', 'engine14.js', 'engine15.js', 'engine16.js', 'engine17.js', 'engine18.js', 'engine19.js', 'engine20.js', 'engine21.js', 'engine22.js', 'engine23.js', 'engine24.js', 'engine25.js', 'engine26.js', 'engine27.js', 'engine28.js', 'engine29.js', 'engine30.js', 'engine31.js', 'engine32.js', 'engine33.js', 'engine34.js', 'engine35.js', 'engine36.js', 'engine37.js', 'engine38.js', 'engine39.js', 'engine40.js'].filter(f => fs.existsSync(path.join(dir, f)));
let src = order.map(f => fs.readFileSync(path.join(dir, f), 'utf8').replace(/^'use strict';$/m, '')).join('\n');
src += `
var save = { profile: { name: 'Тест', body: 'white', mane: 'rainbow', acc: [], friend: 'cat', easy: true }, unlocked: 99, best: {}, bestR: {}, bestF: {}, record: 0 };
var viewW = 600; function showLose() {} function showWin() {} function writeSave() {}
function press(k) { In.jumpP = k; }
function runLevel(idx, maxT) {
  startLevel(idx); mode = 'play';
  const P = G.P; let t = 0, cool = 0, stuck = 0, lastX = 0, back = 0;
  const pcxB = () => P.x + P.w / 2;
  while (t < maxT && !G.done) {
    In.left = false; In.right = true; In.jumpP = false; In.shootP = false; In.shootR = false;
    if (stuck > 3 && G.hasDoors && G.keysHeld === 0) { back = 2.5; stuck = 0; }
    // двері храму зачинені — повертаємося по кубик, щоб доштовхати його на кнопку
    const dt7 = tileAt(Math.floor((P.x + P.w + 4) / T), Math.floor((P.y + P.h - 4) / T));
    if (stuck > 2 && dt7 >= 19 && dt7 <= 21) { back = 4; stuck = 0; }
    if (back > 0) { back -= STEP; In.left = true; In.right = false; }
    const wz = waterAt(P.x + P.w / 2, P.y + P.h / 2);
    const wallTile = tileAt(Math.floor((P.x + P.w + 4) / T), Math.floor((P.flip ? P.y + 4 : P.y + P.h - 4) / T));
    const wall = solid(wallTile) && wallTile !== 39 && !((wallTile === 17 || wallTile === 24) && stuck < 0.8);
    let gap = false;
    for (let d = 2; d <= 14; d += 4) {
      const gx = Math.floor((P.x + P.w + d) / T); let g = true;
      if (P.flip) { for (let yy = Math.floor((P.y - 1) / T); yy >= 0; yy--) if (solid(tileAt(gx, yy))) { g = false; break; } }
      // колючки під поручнями — теж яма: туди не йдемо, а стрибаємо до поручнів
      else for (let yy = Math.floor((P.y + P.h) / T); yy < ROWS; yy++) { const v = tileAt(gx, yy); if ((solid(v) || v === 3) && !(v === 22 && [4, 5, 6, 7, 8].some(r => tileAt(gx, r) === 35))) { g = false; break; } }
      // вагончик американських гірок на станції — це підлога, а не яма
      if (g && G.movers.some(m => ((m.coaster && m.state === 'idle') || (m.pulley && P.onMover === m)) && gx * T + 12 > m.x && gx * T + 12 < m.x + m.w && Math.abs(m.y - (P.y + P.h)) < 6)) g = false;
      if (g) { gap = true; break; }
    }
    if (G.water.some(z => P.x + P.w + 10 > z.x0 && P.x < z.x1)) gap = false;
    // зілля: на повітряній доріжці яму не перестрибуємо, а йдемо
    if (P.airT > 1 && P.airY != null) gap = false;
    let foe = null; for (const e of G.enemies) { const dx = e.x - P.x; if (dx > 0 && dx < 90 && Math.abs((e.y + e.h / 2) - (P.y + P.h / 2)) < 40) { foe = e; break; } }
    if (!foe && G.beans) for (const bn of G.beans) if (!bn.grown && bn.x - P.x > 0 && bn.x - P.x < 90) { foe = { x: bn.x - 10, y: bn.gy - 20, w: 20, h: 20 }; break; }
    if (foe && Math.floor(t * 10) % 2 === 0) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    // упали в озеро з течією — випливаємо до берега, звідки прийшли
    if (wz && wz.flow < 0 && !P.seahorse) { In.right = false; In.left = true; }
    if (wz) { In.jump = P.y + P.h > 250 || stuck > 0.3 || wall; if ((stuck > 0.3 || wall) && Math.floor(t * 6) % 2 === 0 && cool <= 0) { In.jumpP = true; cool = 0.2; } }
    else {
      // гарбуз попереду — застрибуємо на нього, щоб перекотитися через колючки
      const ball = G.movers.find(m => m.ball && P.onMover !== m && m.x - (P.x + P.w) > 0 && m.x - (P.x + P.w) < 40 && Math.abs(m.y + m.h - (P.y + P.h)) < 10);
      // тотем пір року попереду, а потрібна інша пора — застрибуємо на нього
      const tm = G.totems.find(q => q.want && q.want !== G.season && q.x - (P.x + P.w / 2) > 10 && q.x - (P.x + P.w / 2) < 60);
      // веселка: над ямою не стрибаємо, а йдемо по веселковому містку, якщо часу вистачить
      if (gap && P.rainbowT > 0) { let pw = 0; for (let gx = Math.floor((P.x + P.w + 2) / T); pw < 40; gx++, pw++) { let any = false; for (let yy = Math.floor((P.y + P.h) / T); yy < ROWS; yy++) if (solid(tileAt(gx, yy))) any = true; if (any) break; } if (P.rainbowT > pw * T / 150 + 0.6) gap = false; }
      // морозиво: з землі чи з кульки стрибаємо на наступну кульку попереду й гальмуємо над нею
      const onSc = P.onMover && P.onMover.scoop ? P.onMover : null, feetB = P.y + P.h;
      const ns = G.movers.filter(m => m.scoop && m !== onSc && m.state !== 'gone' && m.x > P.x + 4 && m.x - (P.x + P.w) < 100 && feetB - m.y < 104 && m.y - feetB < 100).sort((a, b) => a.x - b.x)[0];
      const sc = ns && (onSc || gap || wall || feetB - ns.y > 30) ? ns : null, scEdge = onSc && pcxB() > onSc.x + onSc.w - 10;
      const want = P.onGround && (wall || gap || ball || tm || sc || scEdge || (foe && foe.x - P.x < 50 && wallTile !== 17 && wallTile !== 24) || stuck > 1);
      In.jump = !P.onGround && (P.flip ? P.vy > 0 : P.vy < 0);
      if (want && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.35; if (ball) G._bt = ball; else if (tm) G._bt = { x: tm.x - 20, w: 40, totem: true }; else if (sc) G._bt = { x: sc.x, w: sc.w }; else if (onSc) G._bt = null; }
      // над гарбузом гальмуємо, щоб приземлитися на нього, а не перелетіти
      if (G._bt) { if (P.onGround && P.onMover !== G._bt && P.vy === 0 && cool < 0.2) G._bt = null; else if (!P.onGround && P.x + P.w / 2 > G._bt.x + G._bt.w / 2 - (G._bt.totem ? 12 : 8)) { In.right = false; In.left = true; } if (P.onMover === G._bt) G._bt = null; }
    }
    // прилипли до медової стіни — відштовхуємося вгору
    if (P.cling && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.2; }
    // кристал попереду ще не світить — стріляємо в нього, а біля прірви чекаємо на міст
    const cr = G.crystals.find(c => c.t <= 0.3 && c.x - (P.x + P.w / 2) > 0 && c.x - (P.x + P.w / 2) < 300 && Math.abs(c.y - (P.y + P.h - 15)) < 30);
    if (cr) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } if (gap) { In.right = false; In.jumpP = false; } }
    // на кільці: розгойдуємося в бік руху й відпускаємо, коли летимо вперед і вгору
    if (P.swing) { const r = P.swing; In.right = r.om > -0.3; In.left = !In.right; In.jumpP = r.th > 0.35 && r.om > 0 && r.om * r.len > 200; }
    // тріснута скеля попереду — заряджаємо велику кулю
    let crack = false; for (let d = 4; d <= 90; d += 12) if (tileAt(Math.floor((P.x + P.w + d) / T), Math.floor((P.y + P.h - 15) / T)) === 18) crack = true;
    if (crack) { In.shootR = false; if (!P.charging) { In.shootP = true; In.shoot = true; } else if (P.charge >= 0.6) { In.shootP = false; In.shootR = true; In.shoot = false; } else { In.shootP = false; In.shoot = true; } }
    // мильна бульбашка: летимо до цілі й лопаємо бульбашку над нею (без цілі — одразу лопаємо)
    if (P.bub) {
      const s = P.bub, pcx = P.x + P.w / 2; In.left = In.right = false; In.jumpP = false;
      if (s.to == null) In.jumpP = true;
      else {
        const tx = Math.floor(s.to / T); let top = ROWS * T;
        for (let yy = 0; yy < ROWS; yy++) { const v = tileAt(tx, yy); if (solid(v) || v === 3) { top = yy * T; break; } }
        if (pcx < s.to - 6) In.right = true; else if (pcx > s.to + 6) In.left = true;
        if (Math.abs(pcx - s.to) < 12 && P.y + P.h < top - 6) In.jumpP = true;
      }
    }
    // гармата-гойдалка: стріляємо, коли пунктир показує на ціль
    if (P.inCannon && P.inCannon.swc) { const cn = P.inCannon, land = cannonPath(cn, cn.ang); In.jumpP = !!(land && land.ok && Math.abs(land.x - cn.aim) < 26 && cn.st > 0.3); }
    // поручні: перебираємо вперед, а дійшовши до кінця, відпускаємо
    if (P.hang) { In.left = false; In.right = true; In.jumpP = false; if (tileAt(Math.floor((P.x + P.w / 2 + 14) / T), P.hang.row) !== 35 && Math.abs(P.vx) < 1 && cool <= 0) { In.jumpP = true; cool = 0.3; } }
    // колесо білочки: біжимо в ньому, поки місток не висунеться
    if (G.nutWheels.some(w => !w.full && inWheel(w))) { In.right = true; In.left = false; In.jumpP = false; In.jump = false; }
    // батут: підскакуємо на місці, поки не наберемо потрібну висоту, а тоді летимо праворуч
    const tr = G.tramps.find(q => q.need && pcxB() > q.x0 - 4 && pcxB() < q.x1 + 4 && P.y + P.h <= q.row * T + 2);
    if (tr && P.tramp < tr.need && !(P.tramp === tr.need - 1 && P.vy < -200)) { const mid = (tr.x0 + tr.x1) / 2; In.right = pcxB() < mid - 6; In.left = pcxB() > mid + 6; In.jumpP = false; }
    else if (tr) { In.right = true; In.left = false; }
    if (tr || (P.tramp > 0 && !P.onGround)) In.jump = true;
    // футбол: якщо м'яч для найближчих воріт позаду — обходимо його, щоб ударити вперед
    const gi = G.goals.findIndex(g => !g.scored && g.x0 > pcxB() - 20), gb = gi >= 0 ? G.balls12[gi] : null;
    if (gb && gb.x + 10 < pcxB() - 4) { In.right = false; In.left = true; if (P.onGround && pcxB() - (gb.x + 10) < 46 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; } G._ballBack = true; }
    else if (gb && G._ballBack && gb.x + 10 < pcxB() + 14) { In.right = false; In.left = true; }
    else G._ballBack = false;
    // дзеркальце попереду повернуте не так — стріляємо (якщо перед ним немає іншого дзеркальця)
    const sh = P.y + P.h - 15;
    const mAhead = G.mirrors.filter(m => Math.abs(m.ty * T + 12 - sh) < 14 && m.tx * T + 12 - pcxB() > 8 && m.tx * T + 12 - pcxB() < 300).sort((a, b) => a.tx - b.tx)[0];
    if (mAhead && mAhead.d !== mAhead.want && P.onGround && !G.suns.every(s => s.on)) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    // зоря-обмінниця попереду на висоті пострілу — стріляємо (біля ями не стрибаємо)
    const swp = G.swappers.find(w => !w.used && w.x - pcxB() > 20 && w.x - pcxB() < 330 && Math.abs(w.y - sh) < 14);
    if (swp && P.onGround) { if (gap) { In.right = false; In.jumpP = false; } if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    // зоря-обмінниця вгорі — стрибаємо й стріляємо на верхівці стрибка
    const swU = G.swappers.find(w => !w.used && w.x - pcxB() > 20 && w.x - pcxB() < 140 && sh - w.y > -20 && sh - w.y < 140 && !(P.onGround && sh - w.y < 70));
    if (swU) { In.right = false; if (P.onGround && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.5; } else if (!P.onGround && Math.abs(sh - swU.y) < 14) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } } }
    // озеро з течією назад: на вітрильнику стоїмо позаду щогли й стріляємо у вітрило; бегемотика чекаємо й перестрибуємо по ньому
    const lake = G.water.find(z => z.flow < 0 && P.x + P.w > z.x0 - 40 && P.x < z.x0 && P.y + P.h <= z.y);
    const boat = P.onMover && P.onMover.sailboat ? P.onMover : null;
    if (boat) {
      In.left = false; In.jumpP = false;
      if (boat.x < boat.x1 - boat.w - 2) { In.right = pcxB() < boat.x + 14; if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
      else In.right = true;
    } else if (lake && P.onGround) {
      const bt = G.movers.find(m => m.sailboat && m.x0 === lake.x0), hp = G.movers.find(m => m.hippo && m.x > lake.x0 && m.x < lake.x1);
      if (bt) { In.jumpP = false; if (bt.x - bt.x0 > 6) In.right = P.x + P.w < lake.x0 - 30; }
      else if (hp) { if (hp.state === 'gone') { In.right = P.x + P.w < lake.x0 - 6; In.jumpP = false; } else if (P.x + P.w > lake.x0 - 6 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; } }
    }
    if (P.onMover && P.onMover.hippo && P.x + P.w > P.onMover.x + P.onMover.w - 6 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; }
    // голова жирафи піднімає — стоїмо, поки не доїде нагору
    if (P.onMover && P.onMover.giraffe && P.onMover.y > P.onMover.yTop + 1) { In.right = In.left = In.jumpP = In.jump = false; }
    // барабани: стрибаємо на той, що наступний у мелодії
    const ps = G.padSets.find(s => !s.solved && pcxB() > s.drums[0].x - 3 * T && pcxB() < s.door[0][0] * T);
    if (ps) {
      const d = ps.drums[ps.seq[ps.prog]], tx = d.x + d.w / 2; In.jumpP = false;
      if (P.onMover === d) { In.right = In.left = false; }
      else {
        In.right = pcxB() < tx - 4; In.left = pcxB() > tx + 4;
        if (P.onGround && P.onMover !== d && Math.abs(pcxB() - tx) < 10 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; }
        if (!P.onGround) In.jump = P.vy < 0;
      }
    }
    // повітряна куля: застрибуємо в кошик, а в польоті тримаємо кулю посередині вільного проходу попереду
    const hb = G.movers.find(m => m.hotair && m.state === 'idle' && m.x - (P.x + P.w) > -10 && m.x - (P.x + P.w) < 30);
    if (hb && P.onGround && !P.hotair && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; G._bt = { x: hb.x, w: hb.w }; }
    if (P.hotair) {
      const m = P.hotair, b = hotairBox(m), h = b.bot - b.top, cy = (b.top + b.bot) / 2;
      let target = null;
      for (let dx = 4; dx <= 130 && target == null; dx += 12) {
        const col = Math.floor((b.right + dx) / T);
        let hit = false; for (let y = Math.max(0, b.top - 6); y <= b.bot + 10; y += 6) if (solid(tileAt(col, Math.floor(y / T)))) hit = true;
        if (!hit) continue;
        let bestC = null, r0 = -1;
        for (let r = 0; r <= ROWS; r++) {
          const free = r < ROWS && !solid(tileAt(col, r));
          if (free && r0 < 0) r0 = r;
          if (!free && r0 >= 0) { const y0 = r0 * T, y1 = r * T; if (y1 - y0 >= h + 6) { const cc = clamp(cy, y0 + h / 2 + 8, y1 - h / 2 - 10); if (bestC == null || Math.abs(cc - cy) < Math.abs(bestC - cy)) bestC = cc; } r0 = -1; }
        }
        target = bestC;
      }
      if (target == null) target = cy > 160 ? 150 : cy;
      In.left = In.right = false; In.jumpP = false;
      In.jump = m.ground || cy > target + 3 || (Math.abs(cy - target) <= 3 && m.vy > 10);
    }
    // санчата: стрибаємо трохи раніше, бо їдемо швидко
    if (P.sled && P.onGround && cool <= 0) {
      let danger = false; const row = Math.floor((P.y + P.h + 2) / T);
      for (let d = 22; d <= 46; d += 6) { const gx = Math.floor((P.x + P.w + d) / T); if (solid(tileAt(gx, Math.floor((P.y + P.h - 4) / T)))) danger = true; }
      for (let d = 4; d <= 20; d += 4) { const gx = Math.floor((P.x + P.w + d) / T); const v = tileAt(gx, row); if (v === 22 || !(solid(v) || v === 3)) danger = true; }
      if (danger) { In.jumpP = true; In.jump = true; cool = 0.3; }
    }
    // лелека: застрибуємо на спинку й летимо, нічого не натискаючи
    const sk = G.movers.find(m => m.stork && m.state === 'wait' && m.x - (P.x + P.w) > -24 && m.x - (P.x + P.w) < 30);
    if (sk && P.onGround && P.onMover !== sk && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; G._bt = { x: sk.x, w: sk.w }; }
    if (P.onMover && P.onMover.stork && P.onMover.state !== 'arrive') { In.left = In.right = In.jumpP = In.jump = false; }
    // пого: завжди тримаємо «Стрибок», щоб скакати якнайвище
    if (P.pogoT > 0) In.jump = true;
    // насос: стрибаємо на ручку, доки не накачаємо, а на кульці-ліфті стоїмо, доки не підніме
    const pm = G.movers.find(m => m.pump && m.level < 3 && m.x + m.w / 2 > pcxB() - 40 && m.x + m.w / 2 - pcxB() < 100);
    if (pm) {
      const tx = pm.x + pm.w / 2; In.jumpP = false;
      if (P.onMover === pm) { In.right = In.left = false; In.jumpP = P.onGround; In.jump = true; }
      else { In.right = pcxB() < tx - 3; In.left = pcxB() > tx + 3; if (P.onGround && Math.abs(pcxB() - tx) < 26) { In.jumpP = true; In.jump = true; } }
    }
    if (P.onMover && P.onMover.lift19 && P.onMover.level >= 3 && P.onMover.y > P.onMover.yTop + 1) { In.left = In.right = In.jumpP = In.jump = false; }
    // хмаринки: падаємо над ямою або впираємося в стіну — ставимо хмаринку під ноги
    if (P.cloudN > 0 && !P.onGround && P.vy > 30) {
      let pit = true; for (let yy = Math.floor((P.y + P.h) / T); yy < ROWS; yy++) { const v = tileAt(Math.floor((P.x + P.w / 2) / T), yy); if (solid(v) || v === 3) { pit = false; break; } }
      const wallAhead = solid(tileAt(Math.floor((P.x + P.w + 6) / T), Math.floor((P.y + P.h - 4) / T)));
      if (((pit && P.y + P.h > 7 * T) || wallAhead) && !In.shoot) { In.shootP = true; In.shoot = true; } else if (In.shoot) { In.shootR = true; In.shoot = false; }
    }
    // паперовий літачок: застрибуємо на нього, а в польоті підкидаємо, коли без цього за півтори секунди врізалися б
    const pl = G.movers.find(m => m.plane && m.state === 'idle' && m.x - (P.x + P.w) > -16 && m.x - (P.x + P.w) < 34);
    if (pl && P.onGround && !P.plane && P.onMover !== pl && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; G._bt = { x: pl.x, w: pl.w }; }
    if (P.plane) {
      const m = P.plane; In.left = In.right = false; In.jump = false; In.jumpP = false;
      // коли (через скільки кроків) літачок врізався б, якщо не підкидати або підкинути зараз
      const crashIn = vy0 => { const s = { x: m.x, y: m.y, vy: vy0 }; for (let k = 0; k < 120; k++) { const ev = planeAdvance(m, s, STEP); if (ev === 'crash') return k; if (ev === 'landed') return 999; } return 999; };
      if (m.puffs > 0 && m.vy > 0) { const c0 = crashIn(m.vy); if (c0 < 90 && crashIn(-150) > c0) In.jumpP = true; }
    }
    // сумну хмаринку, квіточку чи кубик попереду розвеселяємо пострілом; біля ями чекаємо, поки хмаринка всміхнеться
    const shY = P.y + P.h - 15, ahead = (x, d) => x - pcxB() > d && x - pcxB() < 300;
    const sadThing = G.sadClouds.some(q => !q.happy && ahead(q.x0 * T, 0) && shY + 5 > q.row * T - 20 && shY - 5 < q.row * T + 40)
      || G.tickles.some(f => !f.happy && ahead(f.x, 10) && shY + 5 > f.gy - 36 && shY - 5 < f.gy + 4)
      || G.movers.some(m => m.mood && m.state === 'sad' && ahead(m.x, 10) && shY + 5 > m.y - 12 && shY - 5 < m.y + 30);
    if (sadThing && P.onGround) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    if (gap && P.onGround && G.sadClouds.some(q => !q.happy && q.x0 * T - (P.x + P.w) > -12 && q.x0 * T - (P.x + P.w) < 110)) { In.right = false; In.jumpP = false; In.jump = false; }
    // кубик-смайлик попереду вже веселий — застрибуємо на нього; поки він піднімається — стоїмо; на краю кубика стрибаємо далі
    const mNear = st => G.movers.find(m => m.mood && m.state === st && m !== P.onMover && m.x - (P.x + P.w) > -6 && m.x - (P.x + P.w) < 60);
    const mb = mNear('happy');
    if (mb && P.onGround && mb.y < P.y + P.h - 8 && mb.y > P.y + P.h - 110 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; G._bt = mb; }
    if (mNear('rise') && P.onGround && !(P.onMover && P.onMover.mood)) { In.right = false; In.jumpP = false; }
    if (P.onMover && P.onMover.mood && P.onMover.state === 'rise') { In.right = In.left = false; In.jumpP = false; }
    else if (P.onMover && P.onMover.mood && P.onMover.state === 'happy' && pcxB() > P.onMover.x + P.onMover.w - 10) {
      // наступний кубик ще піднімається — чекаємо на краю
      const nb = G.movers.find(m => m.mood && m !== P.onMover && m.state !== 'happy' && m.x - (P.x + P.w) > -6 && m.x - (P.x + P.w) < 80);
      if (nb) { In.right = false; In.jumpP = false; } else if (cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; }
    }
    // парасолька: у повітрі завжди тримаємо «Стрибок»
    if (P.umbT > 0 && !P.onGround) In.jump = true;
    // зілля: стрибнули з постаменту — натискаємо «Ріг» на висоті зірочок, щоб іти по повітрю
    if (P.airT > 0 && P.airY == null && !P.onGround && P.vy < 0 && P.y + P.h < 150) { In.shootP = true; In.shoot = true; }
    // скакалка попереду: стрибаємо так, щоб бути в повітрі, коли вона внизу; інакше чекаємо на краю
    const rp = G.ropes.find(r => r.x0 - (P.x + P.w) > -6 && r.x0 - (P.x + P.w) < 18);
    const rz = G.ropes.find(r => pcxB() > r.x0 && pcxB() < r.x1);
    const ropeTb = r => ((TAU - ropePhase(r)) % TAU) / ROPE_W;
    if (rp && !rz && P.onGround) { const tb = ropeTb(rp); if (tb > 0.12 && tb < 0.34) { In.jumpP = true; In.jump = true; } else { In.right = false; In.jumpP = false; } }
    if (rz && P.onGround && ropeTb(rz) < 0.3) { In.jumpP = true; In.jump = true; }
    // ракета: стаємо біля неї й натискаємо «Ріг», поки вона шипить — стоїмо
    const rk = G.rockets.find(r => r.state === 'idle' && (!r.botT || t - r.botT > 4) && Math.abs(pcxB() - r.x) < 30);
    if (rk && P.onGround) {
      if (Math.abs(pcxB() - rk.x) > 6) { In.right = pcxB() < rk.x; In.left = !In.right; In.jumpP = false; }
      else { In.right = In.left = false; In.jumpP = false; In.shootP = true; In.shoot = true; rk.botT = t; }
    }
    if (G.rockets.some(r => r.state === 'fuse' && Math.abs(pcxB() - r.x) < 26) && P.onGround) { In.right = In.left = false; In.jumpP = false; }
    // рукавички: біля стіни тримаємо «Стрибок»
    if (P.climbing) In.jump = true;
    // посилка на уступі попереду — застрибуємо
    if (!P.parcel && P.onGround && G.parcels.some(p => p.state === 'idle' && p.x - pcxB() > -10 && p.x - pcxB() < 70 && p.y < P.y)) { In.jumpP = true; In.jump = true; }
    // вогонь попереду: зі шлангом гасимо, а поки горить близько — стоїмо
    const fireAhead = G.fires.find(f => !f.out && f.x * T - pcxB() > -4 && f.x * T - pcxB() < 300 && shY + 5 > f.row * T && shY - 5 < (f.row + f.h) * T);
    if (fireAhead && P.hose && P.onGround) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } if (fireAhead.x * T - pcxB() < 170) { In.right = false; In.jumpP = false; } }
    // каска: стоїмо на тріснутій плиті — стрибаємо й гупаємо
    let pdNow = false;
    if (P.helmet && P.onGround && tileAt(Math.floor(pcxB() / T), Math.floor((P.y + P.h + 2) / T)) === 18) { In.jumpP = true; In.jump = true; G._pd = true; }
    else if (P.helmet && G._pd && !P.onGround && P.vy > -300) { In.shootP = true; G._pd = false; pdNow = true; }
    // у касці «Ріг» у стрибку — це удар униз, тож у повітрі не стріляємо
    if (P.helmet && !P.onGround && !pdNow) In.shootP = false;
    // ранець: у повітрі тримаємо «Стрибок»
    if (P.jetT > 0 && !P.onGround) In.jump = true;
    // приклад: підходимо під кубик із правильною відповіддю й стукаємо його знизу
    const qz = G.quizzes.find(q => !q.solved && pcxB() > q.opts[0].tx * T - 80 && pcxB() < q.door * T + 12);
    if (qz) {
      const qo = qz.opts.find(o => o.n === qz.ans), qx = qo.tx * T + 12;
      In.right = pcxB() < qx - 3; In.left = pcxB() > qx + 3; In.jumpP = false;
      if (P.onGround && Math.abs(pcxB() - qx) <= 3 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.5; }
    }
    // фарби: відерце, якого немає в кольорі наступних воріт, перестрибуємо
    const cg = G.cgates.find(g => !g.open && g.x * T + 12 > pcxB());
    if (cg && P.onGround) {
      const ncols = { orange: ['red', 'yellow'], green: ['yellow', 'blue'], purple: ['red', 'blue'] }[cg.c] || [cg.c];
      const pt = G.pots.find(p => p.x - pcxB() > 8 && p.x - pcxB() < 30 && Math.abs(p.gy - (P.y + P.h)) < 4 && p.x < cg.x * T);
      if (pt && !ncols.includes(pt.c) && !P.mixC.includes(pt.c) && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.35; }
    }
    // покупки: товар зі списку попереду вгорі — підстрибуємо
    for (const s of G.shops26) if (!s.done) for (const it of s.items) {
      if (it.taken || !s.list.includes(it.k) || s.got.includes(it.k)) continue;
      const idx = it.x - pcxB();
      if (idx > -4 && idx < 34 && it.y < P.y + 6 && P.onGround && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; }
    }
    // фігури: несемо потрібну — чужу фігуру перестрибуємо
    const sd = G.sdoors.find(d => !d.open && d.x * T + 12 > pcxB());
    if (sd && P.onGround && P.shape26 === sd.s) {
      const sp = G.shapes26.find(s => !s.taken && s.s !== sd.s && s.x - pcxB() > 8 && s.x - pcxB() < 30 && s.x < sd.x * T);
      if (sp && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.35; }
    }
    // подарунки: стукаємо знизу по черзі, поки не знайдеться ключик
    const kd = G.kdoors.find(d => !d.open && pcxB() < d.x * T + 12 && G.gifts.some(g => g.group === d.group && pcxB() > g.tx * T - 80));
    if (kd) {
      const gg = G.gifts.find(g => g.group === kd.group && !g.open), gx = gg ? gg.tx * T + 12 : 0;
      if (gg) {
        In.right = pcxB() < gx - 3; In.left = pcxB() > gx + 3; In.jumpP = false;
        if (P.onGround && Math.abs(pcxB() - gx) <= 3 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.5; }
      }
    }
    // міст із дощечок: перед річкою чекаємо, поки збудується
    const pb = G.pbridges.find(b => !b.done && pcxB() > (b.x0 - 3.5) * T && pcxB() < b.x0 * T);
    if (pb) { In.right = false; In.left = false; In.jumpP = false; In.jump = false; }
    // малюки: несемо потрібного — чужого малюка перестрибуємо
    const md = G.moms.find(m => !m.open && m.x * T + 12 > pcxB());
    if (md && P.onGround && P.baby === md.k) {
      const bb = G.babies.find(b => !b.taken && b.k !== md.k && b.x - pcxB() > 8 && b.x - pcxB() < 30 && b.x < md.x * T);
      if (bb && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.35; }
    }
    // квасоля: біля грядки чекаємо, поки виросте стебло
    const sg = G.soils.find(s => s.growing && !s.done);
    if (sg) { In.right = false; In.left = false; In.jumpP = false; In.jump = false; }
    // класики: ідемо до клітинки з наступним числом
    const hp = G.hops.find(h => !h.done && pcxB() > (h.cols[0] - 3) * T && pcxB() < h.door * T + 12);
    if (hp && !sg) {
      const hx = hp.cols[hp.nums.indexOf(hp.next)] * T + 12;
      In.right = pcxB() < hx - 4; In.left = pcxB() > hx + 4; In.jumpP = false; In.jump = false;
    }
    // сніговик: частинка попереду вгорі — підстрибуємо
    for (const s of G.snowkits) if (!s.done) for (const it of s.items) {
      if (it.taken) continue;
      const sdx = it.x - pcxB();
      if (sdx > -4 && sdx < 34 && it.y < P.y + 6 && P.onGround && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; }
    }
    // повтори за мною: стукаємо кубики в порядку з дошки
    const sq = G.seqs.find(s => !s.done && pcxB() > s.cards[0].tx * T - 80 && pcxB() < s.door * T + 12);
    if (sq) {
      const sc = sq.cards.find(c => c.k === sq.order[sq.step]), sx = sc.tx * T + 12;
      In.right = pcxB() < sx - 3; In.left = pcxB() > sx + 3; In.jumpP = false;
      if (P.onGround && Math.abs(pcxB() - sx) <= 3 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.5; }
    }
    // ящики: штовхаємо до потрібного місця й не стрибаємо на них, поки не доїдуть
    if (G.crates.length && P.onGround) {
      const ax = Math.floor((P.x + P.w + 1) / T), fy = Math.floor((P.y + P.h - 4) / T);
      if (G.crates.some(c => c.goal != null && c.y === fy && c.x < c.goal && c.x * T - (P.x + P.w) > -2 && c.x * T - (P.x + P.w) < 36)) { In.right = true; In.left = false; In.jumpP = false; In.jump = false; }
      if (G.crates.some(c => c.goal != null && c.x !== c.goal && (c.slide || c.ox) && c.x * T > P.x && c.x * T - P.x < 8 * T)) { In.right = false; In.jumpP = false; In.jump = false; }
    }
    // сова-сторож: коли не спить або от-от прокинеться — завмираємо
    { const pc = P.x + P.w / 2, ow = G.owls.find(o => !o.done && pc > o.x0 * T - T && pc < o.x1 * T); if (ow && (ow.ph !== 'green' || ow.left < 0.8)) { In.left = In.right = false; In.jumpP = false; In.jump = false; } }
    // розфарбуй плитки: перед зачиненими фарбованими воротами йдемо до найближчої сірої плитки (позаду — повертаємося, вгорі — підстрибуємо)
    const pg = G.pgates.find(g => !g.open && g.x * T + 12 > pcxB() - 4);
    if (pg) {
      const feet = P.y + P.h, rest = G.ptiles.filter(q => q.g === pg.g && !q.done && q.x * T + 12 < pcxB() + 3 * T);
      if (rest.length) {
        const q = rest.sort((a, b) => Math.abs(a.x * T + 12 - pcxB()) - Math.abs(b.x * T + 12 - pcxB()))[0], dx = q.x * T + 12 - pcxB(), up = feet - q.y * T;
        if (dx < -6 || (up > 6 && Math.abs(dx) > 8)) { In.right = dx > 0; In.left = dx < 0; }
        else if (up > 6) { In.right = In.left = false; if (P.onGround && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; } }
        if (!P.onGround && up > 6) In.jump = P.vy < 0;
      }
    }
    // віднеси річ: річ лежить позаду чи вгорі — по неї; несемо, а той, кому несемо, позаду — повертаємося
    const dg = G.dgates.find(g => !g.open && g.x * T + 12 > pcxB() - 4);
    if (dg && !P.hold) {
      const q = G.carries.find(c => c.id === dg.c);
      if (q && q.state === 'idle') {
        const dx = q.x - pcxB(), up = (P.y + P.h) - (q.y + 10);
        if (dx < -6) { In.right = false; In.left = true; }
        else if (Math.abs(dx) <= 10 && up > 16) { In.right = In.left = false; if (P.onGround && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; } }
      }
    }
    if (P.hold && P.hold.tx * T + 12 - pcxB() < -10) { In.right = false; In.left = true; }
    // фото: звірятко попереду на нашій висоті — чекаємо, поки визирне, і стріляємо
    const ck = G.critters.find(k => !k.shot && k.x - pcxB() > 30 && k.x - pcxB() < 6 * T && Math.abs(k.y - 10 - shY) < 18);
    if (ck && P.onGround) {
      if (ck.x - pcxB() < 5 * T) { In.right = false; In.left = false; In.jumpP = false; In.jump = false; P.dir = 1; }
      if (ck.up > 0.6) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    }
    // ліана біля високої стіни: ліземо, поки стіна праворуч не скінчиться, а тоді зістрибуємо на неї
    if (P.vine && solid(tileAt(Math.floor((P.vine.x + 16) / T), Math.floor((P.y + P.h + 1) / T)))) { In.left = In.right = false; In.jump = true; In.jumpP = false; }
    // котик чіпляється за стіну — дряпаємось далі
    if (P.costume === 'cat' && P.catCling) { In.jumpP = true; In.jump = true; }
    // сонячні й місячні містки: на краю чекаємо, поки місток попереду з'явиться й простоїть, доки його перебіжимо
    if (G.dnBlocks.length && P.onGround) {
      const feet = P.y + P.h, ax = P.x + P.w;
      const b0 = G.dnBlocks.find(b => b.y * T === feet && b.x * T - ax > -4 && b.x * T - ax < 30 && tileAt(b.x - 1, b.y) !== 2);
      if (b0) {
        let n = 0; while (G.dnBlocks.some(b => b.x === b0.x + n && b.y === b0.y && b.c === b0.c)) n++;
        if (!dnSolidC(b0.c) || G.dnLeft < n * T / 150 + 0.6) { In.right = false; In.left = false; In.jumpP = false; In.jump = false; }
      }
    }
    // гачок-кішка: перед ямою чи високою стіною чіпляємося за кільце; на кільці — до наступного, а якщо далі кілець немає — відпускаємо
    if (P.hookPow && G.anchors.length) {
      if (P.hook) {
        In.left = In.right = false; In.jumpP = false; In.jump = false; In.shootP = false; In.shootR = false; P.dir = 1;
        if (P.hook.phase === 'hang' && P.hook.t > 0.12) { if (findAnchor38(P, P.hook.a, T)) { In.shootP = true; In.shoot = true; } else { In.jumpP = true; In.right = true; } }
      } else if (P.onGround && (gap || wall) && P.hookCd <= 0) {
        P.dir = 1; const a = findAnchor38(P);
        if (a && a.x > pcxB() - T) { In.jumpP = false; In.jump = false; In.shootP = true; In.shoot = true; In.shootR = false; }
      }
    }
    // Підкови Оленятка: у стрибку над ямою, коли попереду немає куди приземлитися, — ривок
    if (P.dashPow && !P.onGround && !P.dashUsed && !(P.dashT > 0) && P.vy > -160 && !waterAt(pcxB(), P.y + P.h / 2)) {
      let land = false;
      for (let k = 1; k <= 4 && !land; k++) { const cx = Math.floor((pcxB() + k * T) / T); for (let r = Math.floor((P.y + P.h) / T); r < ROWS; r++) if (solid(tileAt(cx, r))) { land = true; break; } }
      if (!land) { P.dir = 1; In.shootP = true; In.shoot = true; In.shootR = false; }
    }
    // бурульки: біля зависокої стіни чекаємо, поки бурулька впаде (і відросте), а тоді вилазимо на крижану сходинку
    if (G.icicles.length) {
      const pc = Math.floor(pcxB() / T), under = G.iceBlocks.find(b => b.col === Math.floor(pcxB() / T) && Math.abs(b.row * T - (P.y + P.h)) < 3);
      const ic = G.icicles.find(q => q.col >= pc - 3 && q.col < pc && q.n && P.onGround && wall);
      if (under && P.onGround) { let w2 = false; for (let k = 1; k <= 2; k++) for (let r = Math.floor(P.y / T); r <= Math.floor((P.y + P.h - 2) / T); r++) if (solid(tileAt(under.col + k, r)) && !G.iceBlocks.some(b => b.col === under.col + k && b.row === r)) w2 = true; if (w2) { In.right = true; In.left = false; In.jumpP = true; In.jump = true; } }
      else if (ic && !under && ic.state !== 'done') { In.right = In.left = false; In.jumpP = false; In.jump = false; }
      else if (ic && !under) G.botIce = ic.col;
      // ціль — верхня крижинка: підстрибуємо й у повітрі підрулюємо до її середини
      if (G.botIce != null && !under) {
        const col = G.botIce, top = Math.min(...G.iceBlocks.filter(b => b.col === col).map(b => b.row)), d = col * T + 12 - pcxB();
        In.right = d > 3; In.left = d < -3; In.jump = !P.onGround && P.y + P.h > top * T - 6;
        if (P.onGround && top * T < P.y + P.h - 4 && Math.abs(d) < 34) { In.jumpP = true; In.jump = true; } else In.jumpP = false;
      } else if (under) G.botIce = null;
    }
    // гірлянда-місток: на краю чекаємо, поки засвітиться перший вогник, і біжимо разом зі світлом, не стрибаючи
    const gl = G.garlands && G.garlands.find(g => pcxB() > g.x0 * T - 2.5 * T && pcxB() < g.x1 * T + 6);
    if (gl) {
      const onBulb = P.onMover && P.onMover.garland;
      In.jumpP = false; In.jump = false; In.left = false;
      if (!onBulb && P.onGround && pcxB() < gl.x0 * T) In.right = pcxB() < gl.x0 * T - 30 || (gl.p >= 0.3 && gl.p < 1.6);
      else In.right = true;
    }
    // «Склади слово»: стукаємо кубики зі складами в правильному порядку
    const sy43 = G.sylls && G.sylls.find(q => !q.done && pcxB() > q.cards[0].tx * T - 80 && pcxB() < q.door * T + 12);
    if (sy43) {
      const sc = sy43.cards.find(c => c.s === sy43.parts[sy43.step]), sx = sc.tx * T + 12;
      In.right = pcxB() < sx - 3; In.left = pcxB() > sx + 3; In.jumpP = false;
      if (P.onGround && Math.abs(pcxB() - sx) <= 3 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.5; }
    }
    // рогатка: підходимо, не перестрибуючи; натягуємо, поки кінець пунктиру не дійде до цілі, і відпускаємо
    const sl43 = !P.sling && G.slings && G.slings.find(s => s.aim != null && s.cool <= 0 && pcxB() > s.x - 4 * T && pcxB() < s.x + 2 && Math.abs(P.y + P.h - s.gy) < 30);
    if (sl43 && P.onGround) { In.jumpP = false; In.jump = false; In.right = pcxB() < sl43.x; In.left = !In.right; }
    if (P.sling) {
      const s = P.sling; In.left = In.right = false; In.jumpP = false; In.jump = false; In.shootP = false; In.shootR = false;
      if (!P.charging) { In.shootP = true; In.shoot = true; }
      else { const pts = slingPath(s, P.charge), end = pts[pts.length - 1]; if (end.x >= s.aim * T + 12 || P.charge >= SLING_CH) { In.shoot = false; In.shootR = true; } else In.shoot = true; }
    }
    // зибучий пісок: у піску безперервно стрибаємо вперед і тримаємо «Стрибок»
    if (P.inSand) { In.right = true; In.left = false; In.jumpP = true; In.jump = true; }
    else if (G.qsands && G.qsands.length && !P.onGround && P.vy < 0 && sandAt(P)) In.jump = true;
    // піщана буря: коли попереджає чи дме — стаємо за найближчий камінь попереду й чекаємо
    const sz44 = G.sstorms && G.sstorms.length ? stormAt(P) : null;
    if (sz44 && !P.inSand && stormPhase(sz44) !== 'calm') {
      if (sheltered(P)) { In.right = In.left = false; In.jumpP = false; In.jump = false; }
      else { In.right = true; In.left = false; }
    }
    // мурахи з листочками: чекаємо біля мурашника, поки листочок підхопить, і їдемо не рухаючись
    if (P.onMover && P.onMover.leaf45) { In.left = In.right = false; In.jumpP = false; In.jump = false; }
    else if (G.antLoops && G.antLoops.length && P.onGround) {
      const al = G.antLoops.find(a => pcxB() > a.cx0 - 5 * T && pcxB() < a.cx0 + T && Math.abs(P.y + P.h - a.gy0) < 4);
      if (al) { const d = al.cx0 - pcxB(); In.jumpP = false; In.jump = false; if (Math.abs(d) > 4) { In.right = d > 0; In.left = d < 0; } else In.left = In.right = false; }
    }
    // кленові крилатки: з краю уступу чи з крилатки стрибаємо лише тоді, коли симуляція каже, що приземлимося на наступну
    if (G.maples && G.maples.length) {
      // крилатки об'єднуємо в переправи (сусідні стовпчики ближче ніж 5 плиток) і беремо ту, біля якої стоїмо
      const xs0 = G.maples.map(q => q.x).sort((a, b) => a - b), groups = [[xs0[0]]];
      for (let k = 1; k < xs0.length; k++) { if (xs0[k] - xs0[k - 1] > 5) groups.push([]); groups[groups.length - 1].push(xs0[k]); }
      const xs = groups.find(g => pcxB() > g[0] * T - 5 * T && pcxB() < (g[g.length - 1] + 1) * T + T) || groups[0], fx0 = Math.min(...xs) * T, fx1 = (Math.max(...xs) + 1) * T;
      if (pcxB() > fx0 - 5 * T && pcxB() < fx1 + T) {
        const feet = P.y + P.h, onM = P.onMover && P.onMover.maple45 ? P.onMover : null;
        let bank = null; for (let tx = Math.floor(fx1 / T); tx < Math.floor(fx1 / T) + 6; tx++) if (solid(tileAt(tx, 10)) || solid(tileAt(tx, 9))) { bank = tx; break; }
        const sim = tg => {
          let x = P.x, y = P.y, vx = P.vx, vy = -JUMP;
          for (let k = 0; k < 120; k++) {
            const tt = k * STEP, ty = tg.m ? tg.m.y + tg.m.vy * tt : tg.y, tx = tg.m ? tg.m.x + tg.m.w / 2 : tg.x;
            const want = Math.abs(tx - (x + P.w / 2)) > 4 ? Math.sign(tx - (x + P.w / 2)) * SPEED : 0;
            if (vx < want) vx = Math.min(want, vx + 950 * STEP); else if (vx > want) vx = Math.max(want, vx - 650 * STEP);
            const pb = y + P.h; vy = Math.min(vy + GRAV * STEP, 620); x += vx * STEP; y += vy * STEP;
            if (vy > 0 && pb <= ty + 2 && y + P.h >= ty && Math.abs(x + P.w / 2 - tx) < (tg.m ? tg.m.w / 2 - 3 : tg.w / 2)) return true;
            if (y > VIEW_H) return false;
          }
          return false;
        };
        const onLedge = !onM && P.onGround, edgeAhead = !solid(tileAt(Math.floor((P.x + P.w + 6) / T), Math.floor((feet + 2) / T)));
        if (onM || (onLedge && edgeAhead && pcxB() < fx0 + T)) {
          In.left = In.right = false; In.jumpP = false; In.jump = false;
          if (!G._mtg && (P.onGround || onM) && !(G._mcool > t)) {
            const cands = G.movers.filter(m => m.maple45 && m.state !== 'gone' && m !== onM && m.x + m.w / 2 - pcxB() > 20 && m.x + m.w / 2 - pcxB() < 120 && m.y > feet - 100 && m.y < feet + 60).sort((a, b) => b.x - a.x);
            let tg = null;
            if (bank != null && bank * T - pcxB() < 140) { let by = 0; while (by < ROWS && !solid(tileAt(bank, by))) by++; const b = { x: bank * T + 18, y: by * T, w: 30 }; if (sim(b)) tg = b; }
            if (!tg) for (const m of cands) if (sim({ m })) { tg = { m }; break; }
            if (tg) { G._mtg = tg; In.jumpP = true; In.jump = true; G._mcool = t + 0.3; }
          }
        }
        if (G._mtg && !P.onGround) {
          const tg = G._mtg, tx = tg.m ? tg.m.x + tg.m.w / 2 : tg.x; In.jump = P.vy < 0;
          In.right = tx - pcxB() > 4; In.left = tx - pcxB() < -4;
        } else if (G._mtg && P.onGround && !(G._mcool > t)) G._mtg = null;
      }
    }
    // катапульта-терези: стаємо на сидіння, стріляємо в мішень на стовпі й летимо праворуч
    const ss = G.seesaws && G.seesaws.find(q => pcxB() > q.x * T - 4 * T && pcxB() < (q.x + 7) * T && P.y + P.h > q.gy - 40);
    if (ss && P.onGround) {
      const sx = ss.x * T + T, d = sx - pcxB(); In.jumpP = false; In.jump = false;
      if (Math.abs(d) > 4) { In.right = d > 0; In.left = d < 0; }
      else { In.right = In.left = false; if (ss.state === 'ready' && P.onMover === ss.seat) { P.dir = 1; fire(false); } }
    }
    // підйомний міст: стаємо перед ровом, стрибаємо й стріляємо в мішень, коли постріл на її висоті; поки міст опускається — чекаємо
    const db = G.dbridges && G.dbridges.find(q => q.state !== 'down' && pcxB() > q.x0 * T - 8 * T && pcxB() < q.x1 * T);
    if (db) {
      const sx = db.x0 * T - 3 * T, ty = db.ty * T + 12; In.jumpP = false; In.jump = false;
      if (db.state === 'lower') { In.right = In.left = false; }
      else if (P.onGround && Math.abs(pcxB() - sx) > 6) { In.right = pcxB() < sx; In.left = !In.right; }
      else { In.right = In.left = false; P.dir = 1; if (P.onGround) { In.jumpP = true; In.jump = true; } else { In.jump = true; if (Math.abs(P.y + P.h - 15 - ty) < 9) fire(false); } }
    }
    // ракета й невагомість: шукаємо попереду вільний прохід між скелями й астероїдами й тримаємося його середини
    const lane42 = (left, right, top, bot) => {
      // маска зайнятих висот від поточного місця до першої перешкоди на нашій висоті: вибираємо прохід, вільний на всьому цьому шляху
      const h = bot - top, cy = (top + bot) / 2, N = Math.ceil(VIEW_H / 4) + 1, blocked = new Uint8Array(N);
      const busy = (x, y) => solid(tileAt(Math.floor(x / T), Math.floor(y / T))) || G.asteroids.some(a => !a.dead && Math.abs(a.x - x) < a.r + 4 && Math.abs(a.y - y) < a.r + 4);
      for (let x = left + 2; x <= right + 230; x += 8) {
        for (let k = 0; k < N; k++) if (!blocked[k] && busy(x, k * 4)) blocked[k] = 1;
        let hit = false; for (let y = Math.max(0, top - 8); y <= Math.min(VIEW_H, bot + 8); y += 4) if (blocked[Math.round(y / 4)]) hit = true;
        if (!hit) continue;
        let best = null, y0 = -1;
        for (let k = 0; k <= N; k++) {
          const free = k < N && !blocked[k], y = k * 4;
          if (free && y0 < 0) y0 = y;
          if (!free && y0 >= 0) { if (y - y0 >= h + 34) { const cc = clamp(cy, y0 + h / 2 + 16, y - h / 2 - 16); if (best == null || Math.abs(cc - cy) < Math.abs(best - cy)) best = cc; } y0 = -1; }
        }
        return best;
      }
      return null;
    };
    const sp42 = G.movers.find(m => m.ship && m.state === 'idle' && m.x - (P.x + P.w) > -16 && m.x - (P.x + P.w) < 34);
    if (sp42 && P.onGround && !P.ship && P.onMover !== sp42 && cool <= 0) { In.jumpP = true; In.jump = true; cool = 0.4; G._bt = { x: sp42.x, w: sp42.w }; }
    if (P.ship) {
      const m = P.ship, top = m.y - 26, bot = m.y + 18, cy = (top + bot) / 2;
      let tg = lane42(m.x, m.x + m.w, top, bot); if (tg == null) tg = cy;
      In.left = In.right = false; In.jumpP = false; In.jump = cy > tg + 3 || (Math.abs(cy - tg) <= 3 && m.vy > 20);
      const ast = G.asteroids.find(a => !a.dead && a.x > m.x + m.w && a.x - m.x < 260 && Math.abs(a.y - (P.y + P.h - 15)) < a.r + 3);
      if (ast && Math.floor(t * 10) % 2 === 0) { if (!In.shoot) { In.shootP = true; In.shoot = true; } else { In.shootR = true; In.shoot = false; } }
    } else if (P.zeroG) {
      let tg = lane42(P.x, P.x + P.w, P.y, P.y + P.h); const cy = P.y + P.h / 2;
      if (tg == null) tg = Math.min(cy, 9 * T);
      In.right = true; In.left = false; In.jumpP = false; In.jump = cy > tg + 2 || (Math.abs(cy - tg) <= 2 && P.vy > 20);
    }
    // лагуна з мушлею-сурмою: вода спала, а ми ще в лагуні — повертаємося до мушлі
    if (G.conches.length) { const cz = G.conches.find(c => c.state === 'low' && pcxB() > c.zone.x0 && pcxB() < c.zone.x1 && waterAt(pcxB(), P.y + P.h / 2) && solid(tileAt(Math.floor((c.zone.x1 + 4) / T), Math.floor(c.zone.conch.hi / T) + 1))); if (cz) { In.right = false; In.left = true; } }
    if (typeof checkHooks === 'function') checkHooks(t);
    cool -= STEP; update(STEP); t += STEP;
    if (Math.abs(P.x - lastX) < 0.2) stuck += STEP; else stuck = 0; lastX = P.x;
  }
  return { idx, name: LEVELS[idx].name, done: G.done, t: +t.toFixed(1), points: G.points, need: G.need };
}
// заряд рогатки, з яким політ пройде крізь дятла (симуляція тим самим кроком, що й гра; беремо середину вдалого проміжку)
function peckCharge(s, B) {
  const P = G.P, box = { x: B.x - 14, y: B.y - 16, w: 28, h: 32 }, ok = [];
  for (let k = 1; k <= Math.round(SLING_CH * 60); k++) {
    const v = slingVel(k / 60); let x = s.x - P.w / 2 + 4, y = s.gy - 24 - P.h, vx = v.vx, vy = v.vy, hit = false;
    for (let i = 0; i < 120 && y < VIEW_H; i++) { vy = Math.min(vy + GRAV * STEP, 620); x += vx * STEP; y += vy * STEP; if (x < box.x + box.w && x + P.w > box.x && y < box.y + box.h && y + P.h > box.y) { hit = true; break; } if (solid(tileAt(Math.floor((x + P.w / 2) / T), Math.floor((y + P.h) / T)))) break; }
    if (hit) ok.push(k / 60);
  }
  return ok.length ? ok[Math.floor(ok.length / 2)] : null;
}
function fightBoss(idx) {
  startLevel(idx); mode = 'play';
  const P = G.P, B = G.boss; P.x = G.arena.x0 + 3 * T; P.y = 10 * T - 30; P.safe = { x: P.x, y: P.y };
  let t = 0;
  for (let i = 0; i < 60 * 180 && !G.done; i++) {
    In.left = In.right = In.jumpP = In.shootP = In.shootR = In.jump = false;
    const pcx = P.x + P.w / 2;
    if (G.bossActive && !B.dead) {
      const dx = B.x - pcx; P.dir = dx > 0 ? 1 : -1;
      const danger = G.bolts.find(b => !b.high && Math.abs(b.x - pcx) < 50 && Math.abs(b.y - (P.y + P.h / 2)) < 60);
      if (((B.state === 'roll' || B.state === 'dash' || (B.kind === 'peacock' && B.state === 'peck' && B.st > 0.3)) && Math.abs(dx) < 90) || danger) { if (P.onGround) { In.jumpP = true; In.jump = true; } }
      if (Math.abs(dx) > 70) { if (dx > 0) In.right = true; else In.left = true; }
      else if (Math.abs(dx) < 40) { if (dx > 0) In.left = true; else In.right = true; }
      // лис цілиться шишкою — відбігаємо від місця, куди вона впаде
      if (B.kind === 'fox' && B.aimX != null && Math.abs(pcx - B.aimX) < 56) { In.left = B.aimX > pcx; In.right = !In.left; }
      // на поручнях пересиджуємо розгін лиса, а потім зістрибуємо
      if (P.hang && B.state !== 'dash' && B.state !== 'crouch') In.jumpP = true;
      if (B.kind === 'wizard' && B.y < 200 && P.onGround && Math.abs(dx) < 120) { In.jumpP = true; In.jump = true; }
      if (B.kind === 'medusa' && B.state === 'float' && P.onGround && Math.abs(dx) < 140 && Math.abs(dx) > 36) { In.jumpP = true; In.jump = true; }
      // пінгвін мчить на животику — стрибаємо так, щоб приземлитися йому на спину
      if (B.kind === 'penguin' && B.state === 'slide') {
        const app = Math.sign(pcx - B.x) === B.dir, d = Math.abs(dx);
        In.left = In.right = false; In.jumpP = false;
        if (app && d < 150 && d > 112 && P.onGround) { In.jumpP = true; In.jump = true; }
      }
      // гусениця повзе — скачемо їй по спинці
      if (B.kind === 'caterpillar') {
        const near = catSegs(B).some(sg => sg.shown && Math.abs(sg.x - pcx) < 48) || (B.headShown && Math.abs(B.x - pcx) < 56);
        if ((B.state === 'crawl' || B.state === 'emerge' || B.state === 'burrow') && near && P.onGround) { In.jumpP = true; In.jump = true; }
        if (!P.onGround) In.jump = true;
        // жує листочок — біжимо до голови й стрибаємо на неї (або стріляємо)
        if (B.state === 'munch') { const hx = B.x - pcx; In.right = hx > 6; In.left = hx < -6; if (P.onGround && Math.abs(hx) < 34) { In.jumpP = true; In.jump = true; } }
      }
      // жабка: тримаємося на відстані, перестрибуємо язик і хвилі, а коли співає «Ква!» — стріляємо
      if (B.kind === 'frog') {
        const d = Math.abs(dx); In.left = In.right = false;
        if (B.state === 'croak') { if (d > 90 || P.y + P.h < B.gy - 10) { In.right = dx > 0; In.left = dx < 0; } else if (d < 40) { In.left = dx > 0; In.right = dx < 0; } }
        else if (B.state !== 'leap' && B.state !== 'crouch') { if (d < 120) { In.left = dx > 0; In.right = dx < 0; } else if (d > 190) { In.right = dx > 0; In.left = dx < 0; } }
        const tip = B.x + B.dir * (22 + B.tongue), near = Math.abs(tip - pcx) - 11;
        if (B.state === 'tongue' && B.st < 0.3 && Math.sign(pcx - B.x) === B.dir && near < 50 && P.onGround) { In.jumpP = true; In.jump = true; }
        if (danger && P.onGround) { In.jumpP = true; In.jump = true; }
      }
      // панда: тримаємося на відстані й стріляємо в м'ячик; запаморочену — підходимо й б'ємо
      if (B.kind === 'panda') {
        const d = Math.abs(dx); In.left = In.right = false;
        if (B.state === 'dizzy') { if (d > 60) { In.right = dx > 0; In.left = dx < 0; } else if (d < 34) { In.left = dx > 0; In.right = dx < 0; } }
        else if (B.state !== 'roll' && B.state !== 'curl') { if (d < 150) { In.left = dx > 0; In.right = dx < 0; } else if (d > 260) { In.right = dx > 0; In.left = dx < 0; } }
        const pb = G.bolts.find(b => b.kind === 'pingball');
        if (pb) { P.dir = pb.x > pcx ? 1 : -1; fire(false); }
      }
      // кролик: стоїмо збоку, поки перемішує; потім ідемо до потрібного капелюха й стрибаємо на нього
      if (B.kind === 'hatrabbit') {
        In.left = In.right = false;
        if (B.state === 'pick') { const d = B.hats[B.hat].x - pcx; if (Math.abs(d) > 4) { In.right = d > 0; In.left = d < 0; } if (Math.abs(d) < 22 && P.onGround) { In.jumpP = true; In.jump = true; } }
        else { const home = G.arena.x0 + 5 * T; if (pcx < home - 12) In.right = true; else if (pcx > home + 12) In.left = true; }
      }
      // мильний бос: відходимо від бульбашок, що падають поруч, і стріляємо в найближчу
      if (B.kind === 'soapy' && B.balls.length) {
        In.left = In.right = false;
        let nb = B.balls[0]; for (const b of B.balls) if (Math.abs(b.x - pcx) < Math.abs(nb.x - pcx)) nb = b;
        const dx = nb.x - pcx; P.dir = dx > 0 ? 1 : -1;
        const near = B.balls.find(b => Math.abs(b.x - pcx) < SOAP_R[b.s] + 46 && b.y + SOAP_R[b.s] > B.gy - 80);
        const ax0 = G.arena.x0 + 2 * T + 20, ax1 = G.arena.x0 + 25 * T - 20;
        if (near) { let away = near.x > pcx ? -1 : 1; if ((away < 0 && pcx < ax0 + 30) || (away > 0 && pcx > ax1 - 30)) away = -away; In.left = away < 0; In.right = away > 0; if (Math.abs(near.x - pcx) < 26 && near.vy < 0 && P.onGround) { In.jumpP = true; In.jump = true; } }
        else if (Math.abs(dx) < 120) { In.left = dx > 0; In.right = dx < 0; }
        else if (Math.abs(dx) > 220) { In.right = dx > 0; In.left = dx < 0; }
        if (i % 9 === 0) fire(false);
      }
      // пилосос: у роумінгу перестрибуємо, коли засмоктує — стріляємо в трубу й не підходимо близько, коли подавився — стрибаємо на нього
      if (B.kind === 'vacuum') {
        In.left = In.right = false;
        const d = B.x - pcx, ad = Math.abs(d);
        if (B.state === 'choke') { if (ad > 8) { In.right = d > 0; In.left = d < 0; } if (ad < 46 && P.onGround) { In.jumpP = true; In.jump = true; } }
        else if (B.state === 'suck' || B.state === 'aim') { if (ad < 120) { In.left = d > 0; In.right = d < 0; } P.dir = d > 0 ? 1 : -1; if (i % 9 === 0) fire(false); }
        else if (ad < 85 && P.onGround) { In.jumpP = true; In.jump = true; }
      }
      // Пітьмик: у темряві біжимо під ручку найближчої лампи й підстрибуємо; коли світить — наздоганяємо, стріляємо й стрибаємо на нього
      if (B.kind === 'gloom') {
        In.left = In.right = false;
        if (B.light > 0) { const d = B.x - pcx; P.dir = d > 0 ? 1 : -1; if (Math.abs(d) > 10) { In.right = d > 0; In.left = d < 0; } if (Math.abs(d) < 50 && P.onGround) { In.jumpP = true; In.jump = true; } if (i % 9 === 0) fire(false); }
        else {
          const lp = B.lamps.filter(l => l.cd <= 0).sort((a, b) => Math.abs(a.x - pcx) - Math.abs(b.x - pcx))[0];
          if (lp) { const d = lp.x + 10 - pcx; if (Math.abs(d) > 4) { In.right = d > 0; In.left = d < 0; } if (Math.abs(d) < 12 && P.onGround && Math.abs(B.x - pcx) > 50) { In.jumpP = true; In.jump = true; } }
          if (danger && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 10 === 0) { const ob = G.bolts.find(b => b.kind === 'gloomorb'); if (ob) { P.dir = ob.x > pcx ? 1 : -1; fire(false); } }
        }
      }
      // Акуленя: стоїмо на своєму пляжі, від тіні відбігаємо, а коли застрягло на піску — стріляємо й стрибаємо на нього
      if (B.kind === 'shark') {
        In.left = In.right = false;
        const lb = [G.arena.x0 + 2 * T + 6, B.px0 - 14], rb = [B.px1 + 14, B.px1 + 9 * T];
        const side = pcx < (B.px0 + B.px1) / 2 ? lb : rb, wz = waterAt(pcx, P.y + P.h / 2);
        if (wz) { const goL = pcx - B.px0 < B.px1 - pcx; In.left = goL; In.right = !goL; In.jump = true; if (i % 12 === 0) In.jumpP = true; }
        else if (B.state === 'beached') {
          const d = B.x - pcx; P.dir = d > 0 ? 1 : -1;
          if (Math.abs(d) > 30) { In.right = d > 0; In.left = d < 0; }
          if (Math.abs(d) < 46 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        } else if (B.state === 'aim' || B.state === 'leap') {
          const d = pcx - B.tx; let go = d >= 0 ? 1 : -1;
          if ((go > 0 && pcx > side[1] - 20) || (go < 0 && pcx < side[0] + 20)) go = -go;
          if (Math.abs(d) < 90) { In.right = go > 0; In.left = go < 0; }
        } else {
          const mid = (side[0] + side[1]) / 2, d = mid - pcx; if (Math.abs(d) > 20) { In.right = d > 0; In.left = d < 0; }
          const sq = G.bolts.find(b => b.kind === 'squirt'); if (sq && i % 8 === 0) { P.dir = sq.x > pcx ? 1 : -1; fire(false); }
        }
        if (!wz && In.right && side === lb && pcx > side[1] - 4) In.right = false;
        if (!wz && In.left && side === rb && pcx < side[0] + 4) In.left = false;
      }
      // Гном Бурчик: стрибаємо на коробку, в яку він сховався; запаморочений — стріляємо й стрибаємо на нього; решту часу збиваємо кульки
      if (B.kind === 'gnome') {
        In.left = In.right = false;
        if (B.state === 'guess') {
          const bx = B.boxes[B.box].x, d = bx - pcx; P.dir = d > 0 ? 1 : -1;
          if (Math.abs(d) > 6) { In.right = d > 0; In.left = d < 0; }
          if (Math.abs(d) < 14 && P.onGround) { In.jumpP = true; In.jump = true; } else if (!P.onGround) In.jump = true;
        } else if (B.state === 'dizzy') {
          const d = B.x - pcx; P.dir = d > 0 ? 1 : -1;
          if (Math.abs(d) > 26) { In.right = d > 0; In.left = d < 0; }
          if (Math.abs(d) < 40 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        } else {
          const home = G.arena.x0 + 4 * T, d = home - pcx; if (Math.abs(d) > 16) { In.right = d > 0; In.left = d < 0; }
          const bb = G.bolts.find(b => b.kind === 'bauble'); if (bb && i % 8 === 0) { P.dir = bb.x > pcx ? 1 : -1; fire(false); }
        }
      }
      // Хлопавка Бабах: стаємо збоку від неї на землі чи на хмаринці, стрибаємо й стріляємо, коли постріл на висоті кульки
      if (B.kind === 'popper') {
        In.left = In.right = false;
        if (B.state === 'float' && B.balloons.some(b => b.up >= 1)) {
          const bl = B.balloons.filter(b => b.up >= 1).map(b => popperBalloonPos(B, b, B.t)).sort((a, b) => b.y - a.y)[0];
          const high = bl.y < 118; if (P.onGround) G._popCloud = P.y + P.h <= 7 * T + 1; const onCloud = G._popCloud;
          const clouds = [135, 147, 158].map(x => (x + 2) * T);
          let want;
          if (high) want = clouds.slice().sort((a, b) => Math.abs(Math.abs(a - bl.x) - 130) - Math.abs(Math.abs(b - bl.x) - 130))[0];
          else want = bl.x + (pcx < bl.x ? -130 : 130);
          want = Math.max(G.arena.x0 + 2 * T, Math.min(G.arena.x1 - 2 * T, want));
          const d = want - pcx;
          if (high && !onCloud) { if (Math.abs(d) > 10) { In.right = d > 0; In.left = d < 0; } else if (P.onGround) { In.jumpP = true; In.jump = true; } }
          else if (Math.abs(d) > 40 && P.onGround) { In.right = d > 0; In.left = d < 0; }
          else {
            P.dir = bl.x > pcx ? 1 : -1;
            const sy = P.y + P.h - 15;
            if (P.onGround && Math.abs(bl.x - pcx) < 230 && Math.abs(bl.x - pcx) > 50) { In.jumpP = true; In.jump = true; }
            else if (!P.onGround) { In.jump = true; if (Math.abs(sy - bl.y) < 9) fire(false); }
          }
        } else if (B.state === 'dizzy') {
          const d = B.x - pcx; P.dir = d > 0 ? 1 : -1;
          if (Math.abs(d) > 26) { In.right = d > 0; In.left = d < 0; }
          if (Math.abs(d) < 40 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        }
        if (danger && P.onGround) { In.jumpP = true; In.jump = true; }
        const bb = G.bolts.find(b => b.kind === 'popbomb' && Math.abs(b.x - pcx) < 160); if (bb && i % 7 === 0 && B.state !== 'float') { P.dir = bb.x > pcx ? 1 : -1; fire(false); }
      }
      // Лицар Бляшанко: тримаємо відстань, перестрибуємо, коли мчить, і щит; застряг — стріляємо й стрибаємо на нього
      if (B.kind === 'tinknight') {
        In.left = In.right = false;
        const d = B.x - pcx, ad = Math.abs(d), A = G.arena, nearWall = pcx < A.x0 + 4 * T || pcx > A.x1 - 4 * T;
        if (B.state === 'stuck') { P.dir = d > 0 ? 1 : -1; if (ad > 30) { In.right = d > 0; In.left = d < 0; } if (ad < 46 && P.onGround) { In.jumpP = true; In.jump = true; } if (i % 9 === 0) fire(false); }
        else if (B.state === 'charge') { if (Math.sign(pcx - B.x) === Math.sign(B.vx) && ad < 100 && ad > 36 && P.onGround) { In.jumpP = true; In.jump = true; } }
        else if (B.state === 'throw') { const sh = G.bolts.find(b => b.kind === 'kshield'); if (sh && Math.abs(sh.x - pcx) < 70 && Math.abs(sh.x - pcx) > 20 && P.onGround) { In.jumpP = true; In.jump = true; } if (ad < 90) { In.left = d > 0; In.right = d < 0; } }
        else { if (ad < 120 && !nearWall) { In.left = d > 0; In.right = d < 0; } else if (ad > 220 || (nearWall && ad < 120)) { In.right = d > 0; In.left = d < 0; } }
        if (danger && P.onGround && B.state !== 'stuck') { In.jumpP = true; In.jump = true; }
      }
      // Комета Хвостатка: низько — перестрибуємо, посередині — стоїмо на землі, високо — злазимо з хмаринки; сіла — б'ємо
      if (B.kind === 'comet') {
        In.left = In.right = false;
        const mid = (G.arena.x0 + G.arena.x1) / 2;
        if (B.state === 'dizzy') { const d = B.x - pcx; P.dir = d > 0 ? 1 : -1; if (Math.abs(d) > 26) { In.right = d > 0; In.left = d < 0; } if (Math.abs(d) < 40 && P.onGround) { In.jumpP = true; In.jump = true; } if (i % 9 === 0) fire(false); }
        else if (B.state === 'warn' || B.state === 'pass') {
          const app = B.state === 'warn' ? 999 : (B.side > 0 ? pcx - B.x : B.x - pcx);
          if (B.lane === 'low' && app > 30 && app < 120 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (B.lane === 'mid') { In.jumpP = false; In.jump = false; }
          if (B.lane === 'high' && P.y + P.h <= 7 * T + 1) { In.left = pcx < mid; In.right = !In.left; }
        } else { const d = mid - pcx; if (Math.abs(d) > 30) { In.right = d > 0; In.left = d < 0; } }
        if (!P.onGround && P.vy < 0 && B.lane !== 'mid') In.jump = true;
      }
      // Дятел Тук-Тук: стаємо в рогатку, натягуємо рівно стільки, щоб політ пройшов крізь дятла, і летимо; збитого — добиваємо
      if (B.kind === 'pecker') {
        In.left = In.right = false; In.jumpP = false; In.jump = false;
        const sl = G.slings.find(q => q.x > G.arena.x0);
        if (B.state === 'dizzy' || B.state === 'fall') {
          const d = B.x - pcx; P.dir = d > 0 ? 1 : -1;
          if (Math.abs(d) > 26) { In.right = d > 0; In.left = d < 0; }
          if (Math.abs(d) < 40 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        } else if (P.sling) {
          if (!P.charging) { if (B.state === 'peck' && B.st < 0.35) { G._pk = peckCharge(sl, B); if (G._pk != null) { In.shootP = true; In.shoot = true; } } }
          else if (P.charge >= G._pk - 0.001) { In.shoot = false; In.shootR = true; } else In.shoot = true;
        } else if (!P.slingFly) {
          const d = sl.x - pcx;
          if (Math.abs(d) > 4) { In.right = d > 0; In.left = d < 0; }
          if (danger && P.onGround && Math.abs(d) > 40) { In.jumpP = true; In.jump = true; }
        }
      }
      // Сфінкс Загадко: перестрибуємо кулі, стукаємо кубик із правильною відповіддю, а приголомшеного — по голові
      if (B.kind === 'sphinx') {
        In.left = In.right = false; In.jumpP = false; In.jump = false;
        const home = G.arena.x0 + 9 * T, ball = G.bolts.find(b => b.kind === 'sball44' && !b.dead && b.x > pcx - 6 && b.x - pcx < 64 + b.r);
        let goal = home;
        if (B.state === 'riddle' && B.blocks) {
          const o = B.blocks.find(o => o.n === B.q.ans); goal = o.tx * T + 12;
          if (P.onGround && Math.abs(pcx - goal) <= 3 && !ball) { In.jumpP = true; In.jump = true; }
        } else if (B.state === 'dizzy') {
          goal = B.x - 29; P.dir = goal > pcx ? 1 : -1;
          if (Math.abs(goal - pcx) < 46 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        }
        const gd = goal - pcx; if (Math.abs(gd) > 3) { In.right = gd > 0; In.left = gd < 0; }
        if (ball && P.onGround) { In.jumpP = true; In.jump = true; }
        if (!P.onGround && P.vy < 0) In.jump = true;
      }
      // Павук Плетун: збиваємо клубочки, тікаємо з-під тіні, а внизу стрибаємо й стріляємо в ниточку; перекинутого — б'ємо
      if (B.kind === 'spider') {
        In.left = In.right = false; In.jumpP = false; In.jump = false;
        const A = G.arena, wb = G.bolts.find(b => b.kind === 'web45' && !b.dead && Math.abs(b.x - pcx) < 150);
        let goal = pcx;
        if (B.state === 'bottom') {
          const side = pcx < B.x ? -1 : 1; goal = B.x + side * 56; P.dir = -side;
          if (Math.abs(goal - pcx) < 10 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (!P.onGround && P.y + P.h < B.gy - 70 && i % 4 === 0) fire(false);
        } else if (B.state === 'dizzy' || B.state === 'snap') {
          goal = B.x; P.dir = B.x > pcx ? 1 : -1;
          if (Math.abs(B.x - pcx) < 40 && P.onGround) { In.jumpP = true; In.jump = true; }
          if (i % 9 === 0) fire(false);
        } else if (B.state === 'aim' || B.state === 'drop') {
          const away = pcx < B.tx ? -1 : 1; goal = clamp(B.tx + away * 90, A.x0 + 2 * T, A.x1 - 2 * T); if (Math.abs(goal - B.tx) < 80) goal = B.tx - away * 90;
        } else {
          goal = clamp(B.x + (pcx < B.x ? -110 : 110), A.x0 + 2 * T, A.x1 - 2 * T);
          if (wb) { P.dir = wb.x > pcx ? 1 : -1; if (i % 5 === 0) fire(false); if (Math.abs(wb.x - pcx) < 40 && P.onGround) { In.jumpP = true; In.jump = true; } }
        }
        if (Math.abs(goal - pcx) > 6) { In.right = goal > pcx; In.left = goal < pcx; }
        if (!P.onGround && P.vy < 0) In.jump = true;
      }
      if (i % 10 === 0 && B.kind !== 'spider' && B.kind !== 'sphinx' && B.kind !== 'pecker' && B.kind !== 'hatrabbit' && B.kind !== 'soapy' && B.kind !== 'vacuum' && B.kind !== 'gloom' && B.kind !== 'shark' && B.kind !== 'gnome' && B.kind !== 'popper' && B.kind !== 'tinknight' && B.kind !== 'comet') fire(false);
      if (!P.onGround && P.vy < 0 && !(B.kind === 'comet' && B.lane === 'mid' && (B.state === 'warn' || B.state === 'pass'))) In.jump = true;
    } else if (!G.bossActive) In.right = true;
    else { if (G.gate.x > pcx) In.right = true; else In.left = true; if (waterAt(pcx, P.y + P.h / 2)) { In.jump = true; if (i % 12 === 0) In.jumpP = true; } }
    update(STEP); t += STEP;
  }
  return { idx, boss: B.name, done: G.done, beaten: B.dead, t: +t.toFixed(1) };
}
// Аргументи: номери рівнів з 1 (через кому, з діапазонами: 176-180) і/або --smoke
const args = process.argv.slice(2), smoke = args.includes('--smoke');
const want = args.filter(a => a !== '--smoke').join(',').split(',').filter(Boolean).flatMap(p => { const m = p.split('-').map(Number); return m.length > 1 ? Array.from({ length: m[1] - m[0] + 1 }, (_, i) => m[0] + i) : m; });
const list = want.length ? want.map(n => n - 1) : LEVELS.map((_, i) => i);
if (smoke) {
  // Швидка перевірка: кожен рівень запускається на 2 секунди гри, ловимо лише помилки в коді
  const errs = [];
  for (const i of list) { try { startLevel(i); mode = 'play'; for (let k = 0; k < 120; k++) { In.right = true; update(STEP); } } catch (e) { errs.push((i + 1) + ': ' + e.message); } }
  console.log(errs.length ? 'ПОМИЛКИ:\\n' + errs.join('\\n') : 'Запуск без помилок: ' + list.length + ' рівнів');
  process.exitCode = errs.length ? 1 : 0;
} else {
const out = [];
// перед кожним рівнем випадковість скидається, тож рівень поводиться однаково і в повному прогоні, і окремо
for (const i of list) { reseed(); out.push(LEVELS[i].boss ? fightBoss(i) : runLevel(i, 240)); }
console.log(out.map(r => JSON.stringify(r)).join('\\n'));
const bad = out.filter(r => !r.done);
console.log(bad.length ? 'НЕ ПРОЙДЕНО: ' + bad.map(r => r.idx + 1).join(', ') : 'Пройдено рівнів: ' + out.length);
process.exitCode = bad.length ? 1 : 0;
}
`;
// Випадковість (вороги, бульбашки) робимо однаковою в кожному запуску, щоб результат повторювався
const M = Object.create(Math); let seed = 12345; M.random = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x80000000; };
const ctx = vm.createContext({ Math: M, reseed: () => { seed = 12345; }, console, Map, Set, Array, Object, JSON, Number, Int8Array, Uint8Array, process, setInterval: () => 0, clearInterval: () => 0, setTimeout: () => 0, window: {}, performance: { now: () => 0 } });
vm.runInContext(src, ctx, { filename: 'game' });
