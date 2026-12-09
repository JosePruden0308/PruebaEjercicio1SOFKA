import path from 'node:path';

import { defineConfig, devices } from '@playwright/test';
import { ArtifactArchiver } from '@serenity-js/core';
import type { SerenityFixtures, SerenityWorkerFixtures } from '@serenity-js/playwright-test';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';
import { Photographer, TakePhotosOfInteractions } from '@serenity-js/web';
import { defineBddConfig } from 'playwright-bdd';

// Rutas absolutas: el Test Explorer de VS Code ejecuta Playwright desde la raíz del workspace,
// y Serenity/JS resolvería las rutas relativas desde ese directorio.
const raizProyecto = __dirname;
const carpetaSerenity = path.join(raizProyecto, 'target', 'site', 'serenity');

// Pausa entre cada acción en el navegador (ms). Se puede cambiar con la variable de entorno SLOW_MO.
const esperaEntrePasos = Number(process.env.SLOW_MO ?? 1200);

// Genera pruebas de Playwright a partir de los .feature (carpeta .features-gen),
// lo que permite ejecutarlas desde el Test Explorer de VS Code.
const testDir = defineBddConfig({
    features: 'features/**/*.feature',
    steps: ['features/support/fixtures.ts', 'features/step_definitions/*.ts'],
});

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
    testDir,
    outputDir: path.join(raizProyecto, 'target', 'test-results'),
    timeout: 180_000,
    fullyParallel: false,
    workers: 1,
    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: path.join(raizProyecto, 'target', 'playwright-report') }],
        ['@serenity-js/playwright-test', {
            crew: [
                SerenityBDDReporter.fromJSON({ specDirectory: path.join(raizProyecto, '.features-gen', 'features') }),
                ArtifactArchiver.storingArtifactsAt(carpetaSerenity),
            ],
        }],
    ],
    use: {
        baseURL: 'https://www.saucedemo.com',
        headless: process.env.HEADLESS !== 'false',
        defaultActorName: 'Jose',
        interactionTimeout: 15_000,
        crew: [
            Photographer.whoWill(TakePhotosOfInteractions),
        ],
        trace: 'retain-on-failure',
        video: { mode: 'on', size: { width: 1280, height: 720 } },
        launchOptions: { slowMo: esperaEntrePasos, args: ['--window-size=1280,720'] },
    },
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                // Sin viewport ni deviceScaleFactor emulados: Chromium usa la escala real de la pantalla.
                // Emular una escala distinta (p. ej. 100 % en un monitor al 150 %) hace que el navegador
                // parpadee en cada captura de pantalla que toma Serenity.
                viewport: null,
                deviceScaleFactor: undefined,
            },
        },
    ],
});
