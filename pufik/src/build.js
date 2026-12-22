// Збирає гру «Пуфік» в один файл ../index.html. Запуск: node pufik/src/build.js
const fs = require('fs'), path = require('path'), vm = require('vm'), r = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), b = f => fs.readFileSync(path.join(__dirname, 'assets', f)).toString('base64');
const js = ['icons.js', 'core.js', 'art.js', 'levels.js', 'home.js', 'adv.js', 'ui.js', 'main.js'].map(r).join('\n'); new vm.Script(js);
const face = (f, u) => `@font-face{font-family:Nunito;font-weight:200 1000;font-display:swap;src:url(data:font/woff2;base64,${b(f)}) format("woff2");unicode-range:${u}}`;
const font = face('nunito-cyrillic-wght-normal.woff2', 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116') + face('nunito-latin-wght-normal.woff2', 'U+0000-00FF,U+2000-206F,U+2122,U+2212');
const star = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="' + JSON.parse(r('icons.js').match(/\{.*\}/s)[0]).star + '"/></svg>';
const out = '<!doctype html>\n<html lang="uk">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">\n<meta name="theme-color" content="#A9DBFF">\n' + r('head.html').replace('/*FONT*/', () => font).replace('/*STAR*/', () => star) + '<script>\n' + js.replace(/<\/script/g, '<\\/script') + '\n</script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(__dirname, '../index.html'), out); console.log('Готово:', out.length, 'символів');
