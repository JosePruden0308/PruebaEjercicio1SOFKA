import { mergeTests } from '@playwright/test';
import { test as serenityTest } from '@serenity-js/playwright-test';
import { createBdd, test as bddTest } from 'playwright-bdd';

// Combina los fixtures de Serenity/JS (actorCalled, actor, ...) con los de playwright-bdd
export const test = mergeTests(bddTest, serenityTest);

export const { Given, When, Then } = createBdd(test);
