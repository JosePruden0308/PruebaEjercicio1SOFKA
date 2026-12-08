// Ejecuta las pruebas y genera siempre el reporte Serenity BDD, incluso si alguna prueba falla.
// El código de salida final es el de la ejecución de las pruebas.
const { spawnSync } = require('node:child_process');

const ejecutar = script =>
    spawnSync(`npm run ${ script }`, { stdio: 'inherit', shell: true }).status ?? 1;

for (const paso of ['clean', 'test:update-serenity']) {
    const codigo = ejecutar(paso);
    if (codigo !== 0) {
        process.exit(codigo);
    }
}

const resultadoPruebas = ejecutar('test:acceptance');
const resultadoReporte = ejecutar('test:report');

process.exit(resultadoPruebas !== 0 ? resultadoPruebas : resultadoReporte);
