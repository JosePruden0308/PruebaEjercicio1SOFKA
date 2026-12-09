// Ejecuta las pruebas y genera siempre el reporte Serenity BDD, incluso si alguna prueba falla.
// Además archiva el video de evidencia de cada ejecución en reportes/videos.
// El código de salida final es el de la ejecución de las pruebas.
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const raizProyecto = path.resolve(__dirname, '..');

const ejecutar = script =>
    spawnSync(`npm run ${ script }`, { stdio: 'inherit', shell: true, cwd: raizProyecto }).status ?? 1;

const archivarVideos = () => {
    const resultados = path.join(raizProyecto, 'target', 'test-results');
    const destino = path.join(raizProyecto, 'reportes', 'videos');
    if (! fs.existsSync(resultados)) {
        return;
    }
    const ahora = new Date();
    const dosDigitos = numero => String(numero).padStart(2, '0');
    const marcaDeTiempo = `${ ahora.getFullYear() }-${ dosDigitos(ahora.getMonth() + 1) }-${ dosDigitos(ahora.getDate()) }_`
        + `${ dosDigitos(ahora.getHours()) }-${ dosDigitos(ahora.getMinutes()) }-${ dosDigitos(ahora.getSeconds()) }`;
    const videos = fs.readdirSync(resultados, { recursive: true })
        .filter(archivo => archivo.endsWith('.webm'));

    fs.mkdirSync(destino, { recursive: true });
    for (const video of videos) {
        const nombrePrueba = path.dirname(video).split(path.sep)[0].replace(/-chromium$/, '');
        const archivoDestino = path.join(destino, `${ marcaDeTiempo }_${ nombrePrueba }.webm`);
        fs.copyFileSync(path.join(resultados, video), archivoDestino);
        console.log(`Video de evidencia: ${ archivoDestino }`);
    }
};

for (const paso of ['clean', 'test:update-serenity']) {
    const codigo = ejecutar(paso);
    if (codigo !== 0) {
        process.exit(codigo);
    }
}

const resultadoPruebas = ejecutar('test:acceptance');
archivarVideos();
const resultadoReporte = ejecutar('test:report');

process.exit(resultadoPruebas !== 0 ? resultadoPruebas : resultadoReporte);
