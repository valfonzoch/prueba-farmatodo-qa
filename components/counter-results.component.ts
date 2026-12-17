import { expect, Locator } from '@playwright/test';

const displayNumber = (value: number): string => value.toLocaleString('en-US');
const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class CounterResultsComponent {
  constructor(private readonly root: Locator) {}

  private keywordRow(word: string): Locator {
    const exactWord = new RegExp(`^${escapeRegExp(word)}$`);
    return this.root.locator('span.word').filter({ hasText: exactWord }).locator('..');
  }

  async expectSummary(words: number, characters: number): Promise<void> {
    const expectedSummary = `${displayNumber(words)} words ${displayNumber(characters)} characters`;
    // The h1 is the primary summary. Playwright waits for the UI to reach this exact state.
    await expect(this.root.locator('h1').first()).toHaveText(expectedSummary, { timeout: 10_000 });
  }

  async expectKeyword(word: string, count: number, percentage: number): Promise<void> {
    await expect(this.keywordRow(word)).toContainText(`${count} (${percentage}%)`);
  }

  async expectKeywordCount(word: string, count: number): Promise<void> {
    await expect(this.keywordRow(word)).toContainText(`${count}`);
  }

  async waitForSummary(words: number, characters: number): Promise<void> {
    await expect.poll(async () => this.getSummary(), { timeout: 10_000 }).toEqual({ words, characters });
  }

  async getSummary(): Promise<{ words: number; characters: number }> {
    const text = await this.root.locator('h1').first().innerText();
    const match = text.match(/([\d,]+) words ([\d,]+) characters/);
    if (!match) throw new Error(`Summary not found: ${text}`);
    return { words: Number(match[1].replace(/,/g, '')), characters: Number(match[2].replace(/,/g, '')) };
  }

  async getKeywords(): Promise<Array<{ word: string; count: number; percentage: number }>> {
    return this.root.locator('a.list-group-item').evaluateAll((rows) => rows.map((row) => ({
      word: row.querySelector('.word')?.textContent?.trim() ?? '',
      count: Number(row.querySelector('.badge')?.textContent?.match(/\d+/)?.[0] ?? 0),
      percentage: Number(row.querySelector('.badge')?.textContent?.match(/\((\d+)%\)/)?.[1] ?? 0),
    })));
  }

  async expectEmptyKeywords(): Promise<void> {
    await expect(this.root.locator('a.list-group-item')).toHaveCount(0);
  }
}
