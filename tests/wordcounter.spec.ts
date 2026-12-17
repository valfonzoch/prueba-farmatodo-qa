import { expect, test } from '../fixtures/test.fixture';
import { dynamicCases, expectedPrimaryResult, primaryText, wordCounterCases } from '../test-data/wordcounter.data';
import { WordCounterPage } from '../pages/wordcounter.page';

async function assertScenario(wordCounter: WordCounterPage, scenario: { input: string; expectedWords: number; expectedCharacters: number }) {
  await wordCounter.enterText(scenario.input);
  await wordCounter.results.expectSummary(scenario.expectedWords, scenario.expectedCharacters);
}

async function assertKeywordCounts(wordCounter: WordCounterPage, keywords: Array<{ word: string; count: number }>) {
  for (const keyword of keywords) {
    await wordCounter.results.expectKeywordCount(keyword.word, keyword.count);
  }
}

test.describe('WordCounter - suite de pruebas automatizadas', () => {
  test('TC-BASE-01 - cuenta palabras y caracteres del documento', async ({ wordCounter }) => {
    await assertScenario(wordCounter, { input: primaryText, expectedWords: expectedPrimaryResult.words, expectedCharacters: expectedPrimaryResult.characters });
  });

  test('TC-BASE-02 - muestra las tres palabras más repetidas y sus cantidades', async ({ wordCounter }) => {
    await wordCounter.enterText(primaryText);
    for (const keyword of expectedPrimaryResult.keywords) {
      await wordCounter.results.expectKeyword(keyword.word, keyword.count, keyword.percentage);
    }
  });

  test('TC-BASE-03 - restablece los resultados al limpiar el documento', async ({ wordCounter }) => {
    await wordCounter.enterText(primaryText);
    await wordCounter.clear();
    await wordCounter.results.expectSummary(0, 0);
    await wordCounter.results.expectEmptyKeywords();
  });

  test('TC-01 - Estado inicial vacío', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc01));
  test('TC-02 - Solo espacios y saltos de línea', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc02));
  test('TC-03 - Espaciado irregular', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc03));
  test('TC-04 - Signos de puntuación y símbolos', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc04));
  test('TC-05 - Guiones y contracciones', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc05));
  test('TC-06 - Números y alfanuméricos', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc06));
  test('TC-07 - Unicode, tildes y emojis', async ({ wordCounter }) => await assertScenario(wordCounter, wordCounterCases.tc07));

  test('TC-08 - Otros idiomas y alfabetos', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc08;
    await assertScenario(wordCounter, scenario);
  });

  test('TC-09 - Top 3 sin empates', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc09;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-10 - Keywords sin sensibilidad a mayúsculas', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc10;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-11 - Puntuación adherida a la palabra', async ({ wordCounter }) => {
    test.fail(true, 'Defecto conocido: la aplicación separa error de ¡error en Keyword Density.');
    const scenario = wordCounterCases.tc11;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-12 - Stop words', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc12;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-13 - Menos de tres palabras únicas', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc13;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-14 - Empate en frecuencia', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc14;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-15 - Tilde versus palabra sin tilde', async ({ wordCounter }) => {
    const scenario = wordCounterCases.tc15;
    await assertScenario(wordCounter, scenario);
    await assertKeywordCounts(wordCounter, scenario.keywords!);
  });

  test('TC-16 - Pegado masivo de 5000 palabras', async ({ wordCounter }) => {
    await assertScenario(wordCounter, dynamicCases.bulk);
    await wordCounter.results.expectKeyword(dynamicCases.bulk.keyword.word, dynamicCases.bulk.keyword.count, dynamicCases.bulk.keyword.percentage);
  });

  test('TC-17 - Edición y borrado parcial recalcula los indicadores', async ({ wordCounter }) => {
    await assertScenario(wordCounter, dynamicCases.initial);
    await assertScenario(wordCounter, dynamicCases.edited);
    await wordCounter.results.expectKeyword(dynamicCases.edited.keyword.word, dynamicCases.edited.keyword.count, dynamicCases.edited.keyword.percentage);
  });

  test('TC-18 - Select All y Backspace limpia el documento', async ({ wordCounter }) => {
    await wordCounter.enterText(primaryText);
    await wordCounter.selectAllAndBackspace();
    await wordCounter.results.expectSummary(0, 0);
    await wordCounter.results.expectEmptyKeywords();
  });

  test('TC-19 - Trata HTML y script como texto plano', async ({ wordCounter, page }) => {
    await wordCounter.enterText(dynamicCases.xss);
    await expect(wordCounter.editor).toHaveValue(dynamicCases.xss);
    await expect(page.locator('body')).not.toContainText('<script>alert');
    await expect(page.locator('body')).not.toContainText('<b>hola</b>');
  });

  test('TC-20 - Mantiene consistencia entre longitud JavaScript y contador', async ({ wordCounter }) => {
    const scenario = dynamicCases.consistency;
    await wordCounter.enterText(scenario.input);
    await wordCounter.results.waitForSummary(scenario.expectedWords, scenario.expectedCharacters);
    const summary = await wordCounter.results.getSummary();
    expect(summary.words).toBe(scenario.expectedWords);
    expect(summary.characters).toBe(scenario.expectedCharacters);
  });

  test('TC-21 - Mide el tiempo hasta la consistencia de los indicadores', async ({ wordCounter }) => {
    const scenario = dynamicCases.consistency;
    const start = Date.now();
    await wordCounter.enterText(scenario.input);
    await wordCounter.results.waitForSummary(scenario.expectedWords, scenario.expectedCharacters);
    await test.info().attach('indicator-stabilization', { body: JSON.stringify({ text: scenario.input, elapsedMs: Date.now() - start }, null, 2), contentType: 'application/json' });
  });
});
