export type WordFrequency = {
  word: string;
  frequency: number;
};

export type TextAnalysis = {
  words: number;
  characters: number;
  histogram: WordFrequency[];
};

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

/** Acá estoy analizando el texto, devuelvo las métricas y su Histograma ordenado. */
export function analyzeText(text: string): TextAnalysis {
  const tokens = text.match(WORD_PATTERN) ?? [];
  const frequencies = new Map<string, number>();

  for (const token of tokens) {
    const word = token.toLocaleLowerCase('en-US');
    frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
  }

  const histogram = [...frequencies.entries()]
    .map(([word, frequency]) => ({ word, frequency }))
    .sort((left, right) => right.frequency - left.frequency || left.word.localeCompare(right.word));

  return {
    words: tokens.length,
    characters: text.replace(/\r?\n/g, '').length,
    histogram,
  };
}

/** Acá convierto el resultado al formato solicitado por la prueba. */
export function formatAnalysis(result: TextAnalysis): string {
  return [
    `${result.words} words`,
    `${result.characters} characters`,
    ...result.histogram.map(({ word, frequency }) => `${word}: ${frequency}`),
  ].join('\n');
}
