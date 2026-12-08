# PruebaSauceDemo
Repositorio para practicar automatización con página de Sawcedemo y con SerenityBDD en Playwright

## Ejercicio 1 – Prueba E2E del flujo de compra

Automatización con **Serenity BDD 5.3.11 + Playwright (Java) + Cucumber**, usando el patrón **Screenplay**.

Flujo cubierto en https://www.saucedemo.com/:
1. Autenticación con `standard_user` / `secret_sauce`
2. Agregar dos productos al carrito
3. Visualizar el carrito
4. Completar el formulario de compra
5. Finalizar la compra hasta la confirmación "THANK YOU FOR YOUR ORDER"

### Ejecución rápida
```
ejecutar.bat          # Windows
./ejecutar.sh         # Linux / macOS
```
Reporte: `target/site/serenity/index.html` (copia en `reportes/serenity/index.html`).

- Instrucciones paso a paso: [readme.txt](readme.txt)
- Hallazgos y conclusiones: [conclusiones.txt](conclusiones.txt)
