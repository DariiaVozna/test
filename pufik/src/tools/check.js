// Перевіряє, що в кожному рівні можна дійти до фінішу й до кожної зірочки. Запуск: node tools/check.js [номер рівня]
global.TAU = Math.PI * 2; global.clamp = (v, a, b) => Math.max(a, Math.min(b, v)); global.lerp = (a, b, t) => a + (b - a) * t;
const { build, LEVELS, newPlayer, stepPlayer } = require('../levels.js'); const only = +process.argv[2];
LEVELS.forEach((d, n) => { if (only && only !== n + 1) return; const L = build(d), seen = new Set(), S = new Set(L.stars.map((_, i) => i)), B = new Set(L.big.map((_, i) => i)), X = new Set(L.boxes.map((_, i) => i)); let goal = false, N = 0, buck = 0;
  const st = { gone: L.plats.map(() => 0), nap: L.foes.map(() => 0) }, open = new Map(), moving = L.plats.filter(p => p.dx || p.dy);
  const key = p => { const mv = moving.some(q => Math.abs(q.x + 1 - p.x) < 7); return [Math.round(p.x * 3), Math.round(p.y * 2.5), Math.round(p.vx / 3), Math.round(p.vy / 4), p.on ? 1 : 0, p.was ? 1 : 0, mv ? Math.round(p.t % 4 * 1.5) : 0].join(); };
  const heap = [[newPlayer()]]; const push = p => { const b = 0; heap[b].push(p); };
  seen.add(key(heap[0][0]));
  while (heap[0].length && N < 900000) { // чергуємо: переважно вглиб праворуч, інколи вшир
    const q = heap[0], a = N++ % 3 ? q.pop() : q.splice(Math.floor(Math.random() * Math.min(q.length, 4000)), 1)[0];
    for (const l of [1, 0, -1]) for (const j of [true, false]) { const p = { ...a, ev: [], safe: [...a.safe] }; for (let i = 0; i < 6; i++) { stepPlayer(L, p, { r: l === 1, l: l === -1, j }, 1 / 60, st); if (p.bub > 0) break; for (const e of p.ev) if (e[0] === 'box') X.delete(e[1]);
          for (const s of S) if (Math.hypot(L.stars[s][0] + 0.5 - p.x, L.stars[s][1] - p.y - 0.5) < 0.8) S.delete(s); for (const s of B) if (Math.hypot(L.big[s][0] + 0.5 - p.x, L.big[s][1] - p.y - 0.5) < 0.95) B.delete(s); if (p.x > L.goal) goal = true; }
      if (p.bub > 0) continue; const k = key(p); if (seen.has(k)) continue; seen.add(k); q.push(p); }
    if (goal && !S.size && !B.size && !X.size) break; }
  const bad = !goal || S.size || B.size || X.size; console.log(`${n + 1}. ${d.name}: ${L.w} плиток, ${L.stars.length}+${L.big.length} зірок — ${bad ? 'ПРОБЛЕМА' : 'ок'}`, bad ? JSON.stringify({ goal, stars: [...S].map(i => L.stars[i]), big: [...B].map(i => L.big[i]), boxes: [...X].map(i => L.boxes[i]) }) : '', N); if (L.big.length !== 3) console.log('   магічних зірок не 3!', L.big.length); if (bad) process.exitCode = 1; });
// Кидок має влучати в кожного ворога: стаємо на відстані 3–4 плиток і кидаємо.
{ const { foeAt, foeY, throwShot, stepShot, colH } = require('../levels.js'); LEVELS.forEach((d, n) => { if (only && only !== n + 1) return; const L = build(d); L.foes.forEach((f, i) => { let hit = 0, all = 0; for (let t = 0; t < 12; t += 0.4) for (const dir of [1, -1]) { const x = foeAt(f, t)[0] - dir * 3.4, y = colH(L, x); if (y < 0 || y > 20) continue; all++; const p = { x, y, dir, t }, one = L.foes.map((_, k) => k === i ? 0 : 1e9), s = throwShot(L, p, one); let q = t, h = null; while (!h) { q += 1 / 60; h = stepShot({ ...L, boxes: [] }, s, q, 1 / 60, one); } if (h[0] === 'foe') hit++; } if (hit / all < 0.6) { console.log(`${n + 1}: ворог ${i} — влучань ${hit} з ${all}`); } }); }); }
