import { expect, Page } from '@playwright/test';
import { CounterResultsComponent } from '../components/counter-results.component';

export class WordCounterPage {
  readonly editor: ReturnType<Page['getByPlaceholder']>;
  readonly results: CounterResultsComponent;
  readonly clearButton: ReturnType<Page['getByRole']>;

  constructor(private readonly page: Page) {
    this.editor = page.getByPlaceholder('Start typing, or copy and paste your document here...');
    this.results = new CounterResultsComponent(page.locator('body'));
    this.clearButton = page.getByRole('button', { name: /CLEAR/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.editor).toBeVisible();
  }

  async enterText(text: string): Promise<void> {
    await this.editor.fill(text);
    await expect(this.editor).toHaveValue(text);
  }

  async clear(): Promise<void> {
    await this.clearButton.click();
    await expect(this.editor).toHaveValue('');
    await this.results.expectSummary(0, 0);
    await this.results.expectEmptyKeywords();
  }

  async selectAllAndBackspace(): Promise<void> {
    await this.editor.click();
    await this.editor.press('Control+A');
    await this.editor.press('Backspace');
    await expect(this.editor).toHaveValue('');
  }

  async replaceText(text: string): Promise<void> {
    await this.enterText(text);
  }
}
