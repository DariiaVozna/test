// Ядро: збереження, звук, потреби Пуфіка, дрібні помічники.
const $ = s => document.querySelector(s), TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const HOUR = 3600e3, KEY = 'pufik1';
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const MONTH = new Date().getMonth(), WINTER = MONTH === 11 || MONTH < 2;
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;

const fresh = () => ({ v: 1, born: Date.now(), last: Date.now(), food: 70, joy: 70, clean: 75, energy: 80, stars: 25, xp: 0, asleep: false,
  own: { apricot: 1, w_sun: 1 }, wear: { fur: 'apricot', head: '', face: '', neck: '', wall: 'w_sun' }, lv: {}, friends: [], best: { catch: 0, simon: 0 },
  day: '', tasks: [], gift: '', walk: 0, finds: {}, sound: true, hello: false });
let S = fresh();
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) { const f = fresh(); S = { ...f, ...o, wear: { ...f.wear, ...o.wear }, own: { ...f.own, ...o.own }, best: { ...f.best, ...o.best } }; } } catch (e) {}
  const h = clamp((Date.now() - S.last) / HOUR, 0, 72);
  if (S.asleep) { S.energy = Math.min(100, S.energy + h * 60); pass(h, 0.4); if (S.energy >= 100 && h > 0.5) S.asleep = false; }
  else { pass(h, 1); S.energy = Math.max(Math.min(S.energy, 25), S.energy - h * 4); }
  newDay(); save();
}
// Без хазяйки Пуфік сумує, але ніколи не хворіє й не зникає: показники не падають нижче 15.
function pass(h, k) { const d = (key, r) => { S[key] = Math.max(Math.min(S[key], 15), S[key] - h * r * k); }; d('food', 7); d('joy', 5); d('clean', 4); }
function save() { S.last = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const TASKS = { feed: ['Нагодувати Пуфіка', 3], wash: ['Скупати його з пінкою', 1], pet: ['Погладити', 5], ball: ['Кинути м’ячик', 5], level: ['Пройти рівень у пригодах', 1], find: ['Знайти щось на галявині', 3], sleep: ['Вкласти спати', 1], game: ['Зіграти в міні-гру', 1] };
function newDay() { if (S.day === today()) return; S.day = today(); S.finds = {};
  const k = Object.keys(TASKS).sort(() => Math.random() - 0.5).slice(0, 3); S.tasks = k.map(id => ({ id, n: 0, done: false })); }
function did(id) { for (const t of S.tasks) if (t.id === id && !t.done && ++t.n >= TASKS[id][1]) { t.done = true; addStars(10); toast('Справу зроблено: +10 зірочок'); snd('win'); } UI.badges(); save(); }

const level = () => Math.floor(Math.sqrt(S.xp / 25)) + 1, xpAt = l => 25 * (l - 1) * (l - 1);
function xp(n) { const a = level(); S.xp += n; if (level() > a) { addStars(15); setTimeout(() => { toast('Дружба росте: рівень ' + level() + '! +15 зірочок'); snd('win'); confetti(); }, 500); } }
function addStars(n) { S.stars += n; UI.stars(); }
function give(key, n) { S[key] = clamp(S[key] + n, 0, 100); }

/* ---------- звук ---------- */
let AC = null, master = null;
function audio() { if (!AC) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; AC = new A(); master = AC.createGain(); master.gain.value = 0.5; master.connect(AC.destination); } if (AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, t = 0, d = 0.15, type = 'sine', v = 0.2, to = 0) { if (!S.sound || !AC || !isFinite(f)) return; const o = AC.createOscillator(), g = AC.createGain(), a = AC.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, a); if (to) o.frequency.exponentialRampToValueAtTime(to, a + d); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v, a + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, a + d); o.connect(g); g.connect(master); o.start(a); o.stop(a + d + 0.02); }
function noise(t, d, f, v) { if (!S.sound || !AC) return; const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q); q.connect(g); g.connect(master); s.start(AC.currentTime + t); }
const SOUNDS = {
  tap: () => tone(620, 0, 0.07, 'triangle', 0.12), hop: () => tone(300, 0, 0.14, 'sine', 0.16, 560), jump: () => tone(340, 0, 0.18, 'triangle', 0.14, 720), spring: () => tone(260, 0, 0.32, 'triangle', 0.2, 1100),
  star: () => { tone(988, 0, 0.1, 'triangle', 0.13); tone(1319, 0.06, 0.18, 'triangle', 0.13); }, big: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.3, 'triangle', 0.16)),
  throw: () => { noise(0, 0.12, 1700, 0.22); tone(520, 0, 0.12, 'sine', 0.1, 300); }, bonk: () => { tone(720, 0, 0.08, 'triangle', 0.18, 360); tone(980, 0.08, 0.16, 'triangle', 0.13); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.35, 'triangle', 0.17)), munch: () => { for (let i = 0; i < 3; i++) noise(i * 0.17, 0.09, 900, 0.5); }, nope: () => { tone(240, 0, 0.12, 'sine', 0.18); tone(190, 0.12, 0.18, 'sine', 0.18); },
  purr: () => { for (let i = 0; i < 5; i++) tone(92 + i % 2 * 8, i * 0.05, 0.06, 'triangle', 0.22); }, giggle: () => [700, 880, 760, 960].forEach((f, i) => tone(f, i * 0.07, 0.07, 'sine', 0.13)), pop: () => tone(500, 0, 0.06, 'sine', 0.14, 1200),
  water: () => noise(0, 0.25, 2400, 0.16), duck: () => { tone(620, 0, 0.09, 'sawtooth', 0.07, 420); tone(560, 0.12, 0.1, 'sawtooth', 0.07, 380); }, ouch: () => tone(500, 0, 0.2, 'triangle', 0.15, 200), splash: () => { noise(0, 0.35, 900, 0.4); tone(400, 0.1, 0.4, 'sine', 0.12, 900); }, yawn: () => tone(420, 0, 0.7, 'sine', 0.13, 210),
};
const snd = n => { try { SOUNDS[n] && SOUNDS[n](); } catch (e) {} };
// Музика: проста мелодія по нотах, своя для кожного світу.
const TUNES = { meadow: [[0, 4, 7, 4, 9, 7, 4, 2], 262, 0.24], wood: [[0, 3, 7, 10, 7, 3, 5, 3], 247, 0.27], sea: [[0, 7, 4, 7, 9, 7, 4, 7], 220, 0.3], snow: [[12, 7, 4, 7, 11, 7, 4, 7], 294, 0.27], sky: [[0, 7, 12, 14, 12, 7, 9, 7], 262, 0.32] };
let tune = null, tuneAt = 0, tuneI = 0;
function music(n) { tune = n && TUNES[n] || null; tuneI = 0; tuneAt = AC ? AC.currentTime + 0.2 : 0; }
function musicTick() { if (!tune || !AC || !S.sound) return; const [m, base, step] = tune; if (tuneAt < AC.currentTime) tuneAt = AC.currentTime + 0.05;
  while (tuneAt < AC.currentTime + 0.25) { const i = tuneI++, bar = [0, 5, 7, 0][Math.floor(i / 8) % 4], t = tuneAt - AC.currentTime; tone(base * 2 ** ((m[i % 8] + bar) / 12), t, step * 1.6, 'triangle', 0.045); if (i % 4 === 0) tone(base / 2 * 2 ** (bar / 12), t, step * 3, 'sine', 0.07); tuneAt += step; } }
const LULL = [0, 0, 4, 7, 7, 4, 5, 5, 2, 0, 0, -1, 0];
const lullaby = () => LULL.forEach((n, i) => tone(330 * 2 ** (n / 12), i * 0.42, 0.7, 'sine', 0.12));
