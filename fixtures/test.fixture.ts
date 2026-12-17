import { test as base } from '@playwright/test';
import { WordCounterPage } from '../pages/wordcounter.page';

type Fixtures = { wordCounter: WordCounterPage };

export const test = base.extend<Fixtures>({
  wordCounter: async ({ page }, use) => {
    const wordCounter = new WordCounterPage(page);
    await wordCounter.goto();
    await use(wordCounter);
  },
});

export { expect } from '@playwright/test';
