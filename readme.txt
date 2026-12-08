================================================================================
 PRUEBA TÉCNICA - EJERCICIO 1
 Prueba funcional automatizada E2E del flujo de compra en https://www.saucedemo.com/
 Lenguaje: TypeScript
 Framework: Serenity/JS 3.49 (Serenity BDD para JavaScript/TypeScript)
            + Playwright 1.65 + Cucumber 13 (Gherkin en español)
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
            ✓ Execution successful
            Flujo de compra en SauceDemo: 1 successful, 1 total

  Paso 4. Abrir el reporte generado por Serenity BDD en un navegador:
            - target/site/serenity/index.html
          Los scripts ejecutar.bat / ejecutar.sh además copian el reporte a:
            - reportes/serenity/index.html
            - reportes/cucumber/cucumber.json

4. COMANDOS NPM DISPONIBLES
--------------------------------------------------------------------------------
  npm test                  Limpia, ejecuta la prueba y genera el reporte Serenity BDD
                            (el reporte se genera aunque la prueba falle)
  npm run test:acceptance   Solo ejecuta los escenarios Cucumber
  npm run test:report       Solo genera el reporte a partir de los resultados
  npm run browsers          Instala el navegador Chromium de Playwright
  npm run lint              Verificación de tipos de TypeScript (tsc --noEmit)

5. REPORTE INCLUIDO EN EL REPOSITORIO
--------------------------------------------------------------------------------
La carpeta "reportes/" contiene el reporte de la última ejecución exitosa
(Serenity BDD con una captura de pantalla por cada interacción y el reporte
JSON de Cucumber), para que pueda revisarse sin necesidad de ejecutar el proyecto.

6. ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------
  package.json                              Dependencias y scripts npm
  tsconfig.json                             Configuración de TypeScript
  cucumber.js                               Configuración de Cucumber (formatter Serenity/JS)
  ejecutar.bat / ejecutar.sh                Scripts de ejecución y copia de reportes
  scripts/ejecutar-pruebas.js               Orquesta prueba + reporte
  features/
    compra/compra_productos.feature         Escenario BDD en Gherkin (español)
    step_definitions/compra.steps.ts        Definición de pasos
    support/serenity.config.ts              Configuración Serenity/JS, Playwright y reportes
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
  - BROWSER=chromium|firefox|webkit    Navegador a usar (por defecto chromium).
                                       Para firefox/webkit instalarlo antes con:
                                       npx playwright install firefox webkit

8. SOLUCIÓN DE PROBLEMAS
--------------------------------------------------------------------------------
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
