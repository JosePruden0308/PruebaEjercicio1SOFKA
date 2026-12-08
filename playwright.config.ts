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

// Genera pruebas de Playwright a partir de los .feature (carpeta .features-gen),
// lo que permite ejecutarlas desde el Test Explorer de VS Code.
const testDir = defineBddConfig({
    features: 'features/**/*.feature',
    steps: ['features/support/fixtures.ts', 'features/step_definitions/*.ts'],
});

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
    testDir,
    outputDir: path.join(raizProyecto, 'target', 'test-results'),
    timeout: 60_000,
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
        crew: [
            Photographer.whoWill(TakePhotosOfInteractions),
        ],
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ],
});
