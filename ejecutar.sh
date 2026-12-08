#!/usr/bin/env sh
# ============================================================
#  Ejecuta la prueba E2E de SauceDemo y genera el reporte Serenity
#  Uso: ./ejecutar.sh            (modo headless)
#       ./ejecutar.sh visible    (muestra el navegador)
# ============================================================
cd "$(dirname "$0")" || exit 1

# Usa los certificados del sistema operativo (necesario detrás de proxies corporativos)
export NODE_OPTIONS=--use-system-ca

HEADLESS=true
[ "$1" = "visible" ] && HEADLESS=false

./mvnw -B clean verify -Dplaywright.headless="$HEADLESS"
RESULTADO=$?

if [ -f target/site/serenity/index.html ]; then
  rm -rf reportes/serenity reportes/cucumber
  mkdir -p reportes
  cp -r target/site/serenity reportes/serenity
  [ -d target/cucumber-reports ] && cp -r target/cucumber-reports reportes/cucumber
  echo ""
  echo "Reporte Serenity: $(pwd)/reportes/serenity/index.html"
  echo "Resumen:          $(pwd)/reportes/serenity/serenity-summary.html"
fi

exit $RESULTADO
