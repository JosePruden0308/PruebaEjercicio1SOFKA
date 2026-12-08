import { defineConfig, devices } from '@playwright/test';
import type { SerenityFixtures, SerenityWorkerFixtures } from '@serenity-js/playwright-test';
import { defineBddConfig } from 'playwright-bdd';

// Serenity/JS resuelve sus módulos y rutas de reporte desde process.cwd(). El Test Explorer de VS Code
// ejecuta Playwright desde la raíz del workspace, así que se fija el directorio del proyecto.
process.chdir(__dirname);

// Genera pruebas de Playwright a partir de los .feature (carpeta .features-gen),
// lo que permite ejecutarlas desde el Test Explorer de VS Code.
const testDir = defineBddConfig({
    features: 'features/**/*.feature',
    steps: ['features/support/fixtures.ts', 'features/step_definitions/*.ts'],
});

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
    testDir,
    outputDir: 'target/test-results',
    timeout: 60_000,
    fullyParallel: false,
    workers: 1,
    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: 'target/playwright-report' }],
        ['@serenity-js/playwright-test', {
            crew: [
                ['@serenity-js/serenity-bdd', { specDirectory: '.features-gen/features' }],
                ['@serenity-js/core:ArtifactArchiver', { outputDirectory: 'target/site/serenity' }],
            ],
        }],
    ],
    use: {
        baseURL: 'https://www.saucedemo.com',
        headless: process.env.HEADLESS !== 'false',
        defaultActorName: 'Jose',
        crew: [
            ['@serenity-js/web:Photographer', { strategy: 'TakePhotosOfInteractions' }],
        ],
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ],
});
