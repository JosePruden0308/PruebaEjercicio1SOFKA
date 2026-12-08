import { AfterAll, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { ArtifactArchiver, configure, Duration } from '@serenity-js/core';
import { ConsoleReporter } from '@serenity-js/console-reporter';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';
import { Photographer, TakePhotosOfInteractions } from '@serenity-js/web';
import { Browser, chromium, firefox, webkit } from 'playwright';

const TIEMPO_MAXIMO_POR_PASO = Duration.ofSeconds(60);
const navegadores = { chromium, firefox, webkit };

let navegador: Browser;

setDefaultTimeout(TIEMPO_MAXIMO_POR_PASO.inMilliseconds());

BeforeAll(async () => {
    const tipo = (process.env.BROWSER ?? 'chromium') as keyof typeof navegadores;

    navegador = await navegadores[tipo].launch({
        headless: process.env.HEADLESS !== 'false',
    });

    configure({
        actors: {
            prepare: actor => actor.whoCan(
                BrowseTheWebWithPlaywright.using(navegador, { baseURL: 'https://www.saucedemo.com' }),
            ),
        },
        crew: [
            ArtifactArchiver.storingArtifactsAt(process.cwd(), 'target/site/serenity'),
            SerenityBDDReporter.fromJSON({ specDirectory: 'features' }),
            Photographer.whoWill(TakePhotosOfInteractions),
            ConsoleReporter.forDarkTerminals(),
        ],
        cueTimeout: TIEMPO_MAXIMO_POR_PASO,
    });
});

AfterAll(async () => {
    await navegador?.close();
});
