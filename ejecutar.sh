#!/usr/bin/env sh
# ============================================================
#  Ejecuta la prueba E2E de SauceDemo y genera el reporte Serenity BDD
#  Uso: ./ejecutar.sh            (modo headless)
#       ./ejecutar.sh visible    (muestra el navegador)
# ============================================================
cd "$(dirname "$0")" || exit 1

# Usa los certificados del sistema operativo (necesario detrás de proxies corporativos)
export NODE_OPTIONS=--use-system-ca

export HEADLESS=true
[ "$1" = "visible" ] && export HEADLESS=false

[ -d node_modules ] || npm ci || exit 1
npm run browsers || exit 1

npm test
RESULTADO=$?

if [ -f target/site/serenity/index.html ]; then
  rm -rf reportes/serenity reportes/playwright
  mkdir -p reportes
  cp -r target/site/serenity reportes/serenity
  [ -d target/playwright-report ] && cp -r target/playwright-report reportes/playwright
  echo ""
  echo "Reporte Serenity: $(pwd)/reportes/serenity/index.html"
  echo "Videos:           $(pwd)/reportes/videos"
fi

exit $RESULTADO
