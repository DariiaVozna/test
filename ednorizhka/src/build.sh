#!/bin/sh
# Збирає гру «Зоряна Єдиноріжка» з цієї папки в один файл ../index.html
# Запуск: sh ednorizhka/src/build.sh
set -e
cd "$(dirname "$0")"

# Порядок важливий: малюнки й світи → рівні → рушій → екрани
JS="js/art.js js/world.js js/art2.js js/art3.js js/art4.js js/art5.js js/art6.js js/art7.js js/art8.js js/art9.js js/art10.js js/art11.js js/art12.js js/art13.js js/art14.js js/art15.js js/art16.js js/art17.js js/art18.js js/art19.js js/art20.js js/art21.js js/art22.js js/art23.js js/art24.js js/art25.js js/art26.js js/art27.js js/art28.js js/art29.js js/art30.js js/art31.js js/art32.js js/art33.js js/art34.js js/art35.js js/art36.js js/art37.js js/art38.js js/art39.js js/art40.js js/art41.js js/art42.js js/art43.js js/art44.js js/levels.js js/engine.js js/engine2.js js/engine3.js js/engine4.js js/engine5.js js/engine6.js js/engine7.js js/engine8.js js/engine9.js js/engine10.js js/engine11.js js/engine12.js js/engine13.js js/engine14.js js/engine15.js js/engine16.js js/engine17.js js/engine18.js js/engine19.js js/engine20.js js/engine21.js js/engine22.js js/engine23.js js/engine24.js js/engine25.js js/engine26.js js/engine27.js js/engine28.js js/engine29.js js/engine30.js js/engine31.js js/engine32.js js/engine33.js js/engine34.js js/engine35.js js/engine36.js js/engine37.js js/engine38.js js/engine39.js js/engine40.js js/ui.js"

{
  printf '<!doctype html>\n<html lang="uk">\n<head>\n<meta charset="utf-8">\n'
  printf '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">\n'
  printf '<meta name="theme-color" content="#ffc6e4">\n'
  printf '<style>html{color-scheme:light}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%%}[hidden]{display:none!important}</style>\n'
  awk '/<div id="app">/{exit} {print}' head.html | grep -v 'claude:viewport-fit-sides'
  printf '</head>\n<body>\n'
  awk 'f || /<div id="app">/ {f=1; print}' head.html
  echo '<script>'
  cat $JS | sed "s/^'use strict';$//"
  echo '</script>'
  printf '\n</body>\n</html>\n'
} > ../index.html

# Перевірка синтаксису, якщо є node
if command -v node >/dev/null 2>&1; then
  TMP="${TMPDIR:-/tmp}/ednorizhka-check.js"
  { echo "'use strict';"; cat $JS | sed "s/^'use strict';$//"; } > "$TMP"
  node --check "$TMP" && echo "Синтаксис ОК"
  rm -f "$TMP"
fi
echo "Готово: $(wc -c < ../index.html) байт у ednorizhka/index.html"
