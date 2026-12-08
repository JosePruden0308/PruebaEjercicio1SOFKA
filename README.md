# PruebaSauceDemo
Repositorio para practicar automatización con página de Sawcedemo y con SerenityBDD en Playwright

## Ejercicio 1 – Prueba E2E del flujo de compra

Automatización en **TypeScript** con **Serenity/JS (Serenity BDD) + Playwright Test + playwright-bdd (Gherkin)**, usando el patrón **Screenplay**. Se puede ejecutar desde el **Test Explorer de VS Code** con la extensión oficial de Playwright.

Flujo cubierto en https://www.saucedemo.com/:
1. Autenticación con `standard_user` / `secret_sauce`
2. Agregar dos productos al carrito
3. Visualizar el carrito
4. Completar el formulario de compra
5. Finalizar la compra hasta la confirmación "THANK YOU FOR YOUR ORDER"

### Ejecución rápida
Requisitos: Node.js 20+ (y Java 17+ solo para generar el reporte HTML de Serenity BDD).
```
ejecutar.bat          # Windows
./ejecutar.sh         # Linux / macOS
# o bien: npm ci && npm run browsers && npm test
```
Reporte: `target/site/serenity/index.html` (copia en `reportes/serenity/index.html`).

- Instrucciones paso a paso: [readme.txt](readme.txt)
- Hallazgos y conclusiones: [conclusiones.txt](conclusiones.txt)
