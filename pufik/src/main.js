// Запуск і головний цикл.
load(); resize(); P.x = MW / 2; camX = MW / 2 - W / 2; UI.init(); document.body.dataset.mode = 'home';
addEventListener('resize', () => { resize(); if (room !== 'meadow') P.x = W / 2; ball.x = clamp(ball.x, 30, W - 30); });
let lastT = 0, saveT = 0;
function frame(ms) { const dt = Math.min(0.05, (ms - lastT) / 1000 || 0); lastT = ms; loop(dt); requestAnimationFrame(frame); }
function loop(dt) { T += dt; g.setTransform(DPR, 0, 0, DPR, 0, 0); if (mode === 'home') { updHome(dt); drawHome(dt); const b = $('#say'); if (b.classList.contains('on')) { if (T > say.till) b.classList.remove('on'); else { const w = b.offsetWidth, x = clamp(sx(P.x), w / 2 + 10, W - w / 2 - 10); b.style.transform = `translate(${x - w / 2}px, ${Math.max(H <= 520 ? 98 : 150, pufY() - D * 1.2 - b.offsetHeight)}px)`; } } } else { MODES[mode].upd(dt); MODES[mode] && mode !== 'home' && MODES[mode].draw(dt); }
  saveT += dt; if (saveT > 5) { saveT = 0; save(); UI.meters(); if (S.day !== today()) { newDay(); UI.badges(); } } }
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); if (mode === 'adv' || mode === 'catch') UI.pause(true); if (AC) AC.suspend(); } else { if (Date.now() - S.last > 60000) { load(); UI.meters(); UI.badges(); } if (AC) AC.resume(); } });
addEventListener('pagehide', save);
if (location.hash === '#pryhody') { room = ''; setRoom('play'); setTimeout(UI.levels, 300); } else setTimeout(() => { if (!S.hello) { S.hello = true; say('Привіт! Я Пуфік. Погладь мене!', 5); P.arms = 2.5; save(); } else hello(); }, 500);
if (!window.PUFIK_TEST) requestAnimationFrame(frame);
