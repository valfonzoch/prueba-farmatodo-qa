import { expect, test } from '@playwright/test';
import { analyzeText, formatAnalysis } from '../text-analysis/word-frequency';
import { extendedText, sampleText } from '../test-data/word-frequency.data';

test.describe('Analizador de frecuencia de palabras', () => {
  test('imprime el resultado del ejemplo de Farmatodo', () => {
    const result = analyzeText(sampleText);
    const output = formatAnalysis(result);

    console.log(`\n--- sampleText ---\n${output}`);

    const lines = output.split('\n');
    expect(lines[0]).toMatch(/^\d+ words$/);
    expect(lines[1]).toMatch(/^\d+ characters$/);
    expect(lines.slice(2).length).toBeGreaterThan(0);
    expect(lines.slice(2).every((line) => /^[^:]+: \d+$/.test(line))).toBe(true);
  });

  test('imprime el resultado de un texto mas extenso', () => {
    const result = analyzeText(extendedText);
    const output = formatAnalysis(result);

    console.log(`\n--- extendedText ---\n${output}`);

    expect(output.split('\n').slice(0, 2)).toHaveLength(2);
    expect(output.split('\n').slice(2).every((line) => /^[^:]+: \d+$/.test(line))).toBe(true);
  });

  test('ordena por frecuencia descendente y luego alfabeticamente', () => {
    const result = analyzeText('beta alfa beta gamma alfa gamma delta');

    expect(result.histogram).toEqual([
      { word: 'alfa', frequency: 2 },
      { word: 'beta', frequency: 2 },
      { word: 'gamma', frequency: 2 },
      { word: 'delta', frequency: 1 },
    ]);
  });

  test('agrupa mayusculas y conserva palabras Unicode', () => {
    const result = analyzeText('Café café CAFÉ pingüino');

    expect(result.histogram).toEqual([
      { word: 'café', frequency: 3 },
      { word: 'pingüino', frequency: 1 },
    ]);
  });

  test('formatea la salida requerida', () => {
    expect(formatAnalysis(analyzeText('qa qa test'))).toBe('3 words\n10 characters\nqa: 2\ntest: 1');
  });
});
