================================================================================
 PRUEBA TÉCNICA - EJERCICIO 1
 Prueba funcional automatizada E2E del flujo de compra en https://www.saucedemo.com/
 Lenguaje: TypeScript
 Framework: Serenity/JS 3.49 (Serenity BDD para JavaScript/TypeScript)
            + Playwright Test 1.65 + playwright-bdd 9 (Gherkin en español)
 Patrón de diseño: Screenplay
================================================================================

1. ALCANCE DE LA PRUEBA
--------------------------------------------------------------------------------
El escenario automatizado (features/compra/compra_productos.feature) cubre el
flujo completo solicitado:
  a) Autenticarse con el usuario "standard_user" y password "secret_sauce".
  b) Agregar dos productos al carrito ("Sauce Labs Backpack" y "Sauce Labs Bike Light")
     y validar que el contador del carrito muestre 2.
  c) Visualizar el carrito y validar que contiene los dos productos agregados.
  d) Completar el formulario de compra (nombre, apellido, código postal).
  e) Finalizar la compra y validar el mensaje de confirmación
     "THANK YOU FOR YOUR ORDER".

2. REQUISITOS PREVIOS
--------------------------------------------------------------------------------
  - Node.js 20 o superior (probado con Node.js 26) y npm.
  - Java 17 o superior: SOLO para generar el reporte HTML de Serenity BDD
    (Serenity/JS usa el generador oficial de reportes de Serenity BDD, que es
    una herramienta Java). La automatización en sí está 100% en TypeScript.
  - Conexión a Internet (dependencias npm, navegador Chromium de Playwright,
    generador de reportes de Serenity BDD y acceso a https://www.saucedemo.com/).
  - Git (para clonar el repositorio).

3. PASO A PASO DE EJECUCIÓN
--------------------------------------------------------------------------------
  Paso 1. Clonar el repositorio:
            git clone https://github.com/JosePrudo/PruebaSauceDemo.git
            cd PruebaSauceDemo

  Paso 2. Ejecutar la prueba con el script incluido (instala dependencias,
          instala el navegador, ejecuta la prueba y genera el reporte):
            Windows:      ejecutar.bat
            Linux/macOS:  chmod +x ejecutar.sh && ./ejecutar.sh

          Para ver el navegador durante la ejecución (modo visible):
            Windows:      ejecutar.bat visible
            Linux/macOS:  ./ejecutar.sh visible

          Alternativa con comandos npm (mismo resultado):
            npm ci
            npm run browsers
            npm test
          Modo visible: definir la variable de entorno HEADLESS=false antes de
          "npm test".

  Paso 3. Revisar el resultado en consola. Al finalizar debe mostrarse:
            1 passed

  Paso 4. Abrir el reporte generado por Serenity BDD en un navegador:
            - target/site/serenity/index.html
          También se genera el reporte HTML nativo de Playwright:
            - target/playwright-report/index.html
          Los scripts ejecutar.bat / ejecutar.sh además copian los reportes a:
            - reportes/serenity/index.html
            - reportes/playwright/index.html
          Video de evidencia de cada ejecución (se conservan todos, con fecha y hora):
            - reportes/videos/AAAA-MM-DD_HH-MM-SS_<prueba>.webm
          El video de la última ejecución también queda en
          target/test-results/<prueba>/video.webm y dentro del reporte de Playwright.

  EJECUCIÓN DESDE VS CODE (Test Explorer)
  ----------------------------------------
  1. Instalar la extensión oficial "Playwright Test for VS Code"
     (ms-playwright.playwright).
  2. Ejecutar una vez "npm ci" (genera automáticamente las pruebas a partir de
     los .feature en la carpeta .features-gen mediante "bddgen").
  3. Abrir la vista Testing (Test Explorer): aparecerá
     "features/compra/compra_productos.feature.spec.js" > "Flujo de compra en
     SauceDemo" > "Compra exitosa de dos productos...". Ejecutar o depurar con
     el botón de play. Con la opción "Show browser" de la extensión se ve el
     navegador.
  4. Si se modifica un archivo .feature, regenerar las pruebas con
     "npm run bddgen" y refrescar el Test Explorer.
  Nota: desde Test Explorer se generan los resultados en target/site/serenity
  y el video en target/test-results/<prueba>/video.webm; para construir el
  reporte HTML de Serenity ejecutar luego "npm run test:report".

4. COMANDOS NPM DISPONIBLES
--------------------------------------------------------------------------------
  npm test                  Limpia, ejecuta la prueba y genera el reporte Serenity BDD
                            (el reporte se genera aunque la prueba falle)
  npm run test:acceptance   Genera las pruebas desde los .feature y las ejecuta con Playwright
  npm run test:report       Solo genera el reporte a partir de los resultados
  npm run bddgen            Regenera las pruebas a partir de los .feature
  npm run browsers          Instala el navegador Chromium de Playwright
  npm run lint              Verificación de tipos de TypeScript (tsc --noEmit)

5. REPORTE INCLUIDO EN EL REPOSITORIO
--------------------------------------------------------------------------------
La carpeta "reportes/" contiene el reporte de la última ejecución exitosa
(Serenity BDD con una captura de pantalla por cada interacción y el reporte
HTML de Playwright), para que pueda revisarse sin necesidad de ejecutar el proyecto.

6. ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------
  package.json                              Dependencias y scripts npm
  tsconfig.json                             Configuración de TypeScript
  playwright.config.ts                      Configuración Playwright, playwright-bdd y Serenity/JS
  ejecutar.bat / ejecutar.sh                Scripts de ejecución y copia de reportes
  scripts/ejecutar-pruebas.js               Orquesta prueba + reporte
  features/
    compra/compra_productos.feature         Escenario BDD en Gherkin (español)
    step_definitions/compra.steps.ts        Definición de pasos
    support/fixtures.ts                     Une los fixtures de Serenity/JS y playwright-bdd
  src/screenplay/
    tasks/                                  Tareas: Autenticarse, AgregarProductos, VerCarrito,
                                            CompletarFormularioCompra, FinalizarCompra
    questions/                              Preguntas: ProductosEnCarrito, ContadorCarrito,
                                            MensajeConfirmacion
    ui/                                     Localizadores (PageElement) de cada página
    models/DatosComprador.ts                Datos del formulario de compra
  reportes/                                 Evidencia/reporte de la última ejecución

7. CONFIGURACIÓN OPCIONAL (variables de entorno)
--------------------------------------------------------------------------------
  - HEADLESS=false                     Muestra el navegador durante la ejecución.
  - SLOW_MO=<milisegundos>             Pausa entre cada acción en el navegador
                                       (por defecto 1200 = 1.2 segundos;
                                       SLOW_MO=0 para ejecutar sin pausa).

  Evidencia en video: está activada para todas las ejecuciones
  (use.video = 'on' en playwright.config.ts, resolución 1280x720, formato .webm).

  Escala de pantalla: el navegador NO emula viewport ni deviceScaleFactor
  (viewport: null en playwright.config.ts); usa la escala real de Windows
  (p. ej. 150 %) con una ventana de 1280x720. Por eso las capturas de Serenity
  se guardan a la resolución real de la pantalla (p. ej. 1899x939 al 150 %).

8. SOLUCIÓN DE PROBLEMAS
--------------------------------------------------------------------------------
  - El Test Explorer no muestra la prueba: verificar que esté instalada la
    extensión "Playwright Test for VS Code", ejecutar "npm ci" o "npm run bddgen"
    y pulsar "Refresh Tests" en la vista Testing.
  - El navegador parpadea en cada paso: ocurre cuando Playwright emula una
    escala distinta a la de la pantalla (p. ej. 100 % en un monitor configurado
    al 150 %) y Serenity toma una captura tras cada interacción. Ya está
    corregido con viewport: null y deviceScaleFactor: undefined en el proyecto
    "chromium" de playwright.config.ts; no volver a activar el viewport ni el
    deviceScaleFactor de devices['Desktop Chrome'].
  - "unable to get local issuer certificate" al instalar el navegador o el
    generador de reportes: ocurre detrás de proxies corporativos que inspeccionan
    SSL. Los scripts definen NODE_OPTIONS=--use-system-ca para que Node.js use
    los certificados del sistema. Si se ejecuta npm directamente, definir antes:
      Windows (PowerShell): $env:NODE_OPTIONS="--use-system-ca"
      Windows (cmd):        set NODE_OPTIONS=--use-system-ca
      Linux/macOS:          export NODE_OPTIONS=--use-system-ca
  - "java" no reconocido al generar el reporte: instalar Java 17+ y verificar
    que esté en el PATH o en JAVA_HOME. La prueba se ejecuta igual; solo el
    reporte HTML requiere Java.
