================================================================================
 PRUEBA TÉCNICA - EJERCICIO 1
 Prueba funcional automatizada E2E del flujo de compra en https://www.saucedemo.com/
 Framework: Serenity BDD 5.3.11 + Playwright (Java) + Cucumber (Gherkin en español)
 Patrón de diseño: Screenplay
================================================================================

1. ALCANCE DE LA PRUEBA
--------------------------------------------------------------------------------
El escenario automatizado (src/test/resources/features/compra/compra_productos.feature)
cubre el flujo completo solicitado:
  a) Autenticarse con el usuario "standard_user" y password "secret_sauce".
  b) Agregar dos productos al carrito ("Sauce Labs Backpack" y "Sauce Labs Bike Light")
     y validar que el contador del carrito muestre 2.
  c) Visualizar el carrito y validar que contiene los dos productos agregados.
  d) Completar el formulario de compra (nombre, apellido, código postal).
  e) Finalizar la compra y validar el mensaje de confirmación
     "THANK YOU FOR YOUR ORDER".

2. REQUISITOS PREVIOS
--------------------------------------------------------------------------------
  - Java JDK 17 o superior (probado con JDK 25). Variable JAVA_HOME configurada.
  - Conexión a Internet (descarga de dependencias Maven, navegador Chromium de
    Playwright y acceso a https://www.saucedemo.com/).
  - Git (para clonar el repositorio).
  - NO es necesario instalar Maven: el proyecto incluye Maven Wrapper (mvnw / mvnw.cmd).
  - NO es necesario instalar navegadores: Playwright descarga Chromium
    automáticamente en la primera ejecución.

3. PASO A PASO DE EJECUCIÓN
--------------------------------------------------------------------------------
  Paso 1. Clonar el repositorio:
            git clone https://github.com/JosePrudo/PruebaSauceDemo.git
            cd PruebaSauceDemo

  Paso 2. Ejecutar la prueba con el script incluido:
            Windows:      ejecutar.bat
            Linux/macOS:  chmod +x ejecutar.sh mvnw && ./ejecutar.sh

          Para ver el navegador durante la ejecución (modo visible):
            Windows:      ejecutar.bat visible
            Linux/macOS:  ./ejecutar.sh visible

          Alternativa sin script (mismo resultado):
            Windows:      mvnw.cmd clean verify
            Linux/macOS:  ./mvnw clean verify
            Modo visible: agregar -Dplaywright.headless=false

  Paso 3. Revisar el resultado en consola. Al finalizar debe mostrarse:
            Tests run: 1, Failures: 0, Errors: 0, Skipped: 0
            BUILD SUCCESS

  Paso 4. Abrir el reporte generado por Serenity BDD en un navegador:
            - Reporte interactivo:   target/site/serenity/index.html
            - Resumen de una página: target/site/serenity/serenity-summary.html
          Los scripts ejecutar.bat / ejecutar.sh además copian el reporte a:
            - reportes/serenity/index.html
            - reportes/cucumber/cucumber.json

4. REPORTE INCLUIDO EN EL REPOSITORIO
--------------------------------------------------------------------------------
La carpeta "reportes/" contiene el reporte de la última ejecución exitosa
(Serenity BDD con capturas de pantalla de cada acción y reporte JSON de Cucumber),
para que pueda revisarse sin necesidad de ejecutar el proyecto.

5. ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------
  pom.xml                                   Dependencias y plugins (failsafe + serenity-maven-plugin)
  ejecutar.bat / ejecutar.sh                Scripts de ejecución y copia de reportes
  mvnw / mvnw.cmd / .mvn/                   Maven Wrapper
  src/test/resources/
    features/compra/compra_productos.feature  Escenario BDD en Gherkin (español)
    serenity.conf                             Configuración Serenity y Playwright
    junit-platform.properties                 Configuración Cucumber (plugin Serenity)
  src/test/java/com/saucedemo/
    runners/CucumberTestSuite.java          Runner JUnit Platform + Cucumber
    stepdefinitions/                        Definición de pasos y Hooks (escenario/actor)
    tasks/                                  Tareas Screenplay: Autenticarse, AgregarProductos,
                                            VerCarrito, CompletarFormularioCompra, FinalizarCompra
    questions/                              Preguntas: ProductosEnCarrito, MensajeConfirmacion
    userinterfaces/                         Localizadores (Targets) de cada página
    models/DatosComprador.java              Datos del formulario de compra
  reportes/                                 Evidencia/reporte de la última ejecución

6. CONFIGURACIÓN OPCIONAL
--------------------------------------------------------------------------------
  - Navegador: en serenity.conf -> playwright.browsertype = chromium | firefox | webkit
    (o por línea de comandos: -Dplaywright.browsertype=firefox).
  - Capturas: serenity.take.screenshots = FOR_EACH_ACTION (una captura por acción).

7. SOLUCIÓN DE PROBLEMAS
--------------------------------------------------------------------------------
  - ¿Por qué aparece "selenium-api" entre las librerías descargadas?
    El navegador se controla 100% con Playwright (PlaywrightCast,
    BrowseTheWebWithPlaywright y las interacciones del paquete
    net.serenitybdd.screenplay.playwright). serenity-core declara selenium-api
    como dependencia interna obligatoria, pero el proyecto no la usa: no hay
    WebDriver ni ChromeDriver, y el módulo serenity-screenplay-webdriver está
    excluido en el pom.xml.
  - "Failed to install browsers" / "unable to get local issuer certificate":
    ocurre detrás de proxies corporativos que inspeccionan SSL. Los scripts
    definen NODE_OPTIONS=--use-system-ca para que Playwright use los
    certificados del sistema. Si se ejecuta Maven directamente, definir antes:
      Windows (PowerShell): $env:NODE_OPTIONS="--use-system-ca"
      Windows (cmd):        set NODE_OPTIONS=--use-system-ca
      Linux/macOS:          export NODE_OPTIONS=--use-system-ca
  - Instalar manualmente los navegadores de Playwright:
      mvnw.cmd exec:java -Dexec.mainClass=com.microsoft.playwright.CLI -Dexec.args="install chromium" -Dexec.classpathScope=test
