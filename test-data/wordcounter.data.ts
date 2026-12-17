export type KeywordExpectation = { word: string; count: number; percentage?: number };
export type TextCase = {
  id: string;
  name: string;
  input: string;
  expectedWords: number;
  expectedCharacters: number;
  keywords?: KeywordExpectation[];
};

export const primaryText = 'test test test quality quality automation automation automation qa';

export const expectedPrimaryResult = {
  words: 9,
  characters: primaryText.length,
  keywords: [
    { word: 'test', count: 3, percentage: 33 },
    { word: 'automation', count: 3, percentage: 33 },
    { word: 'quality', count: 2, percentage: 22 },
  ],
};

export const wordCounterCases = {
  tc01: { id: 'TC-01', name: 'Estado inicial vacío', input: '', expectedWords: 0, expectedCharacters: 0 },
  tc02: { id: 'TC-02', name: 'Solo espacios y saltos de línea', input: '   \n\t   ', expectedWords: 0, expectedCharacters: 7 },
  tc03: { id: 'TC-03', name: 'Espaciado irregular', input: 'Hola    mundo\t\nprueba', expectedWords: 3, expectedCharacters: 20 },
  tc04: { id: 'TC-04', name: 'Signos de puntuación y símbolos', input: '¡Hola, mundo! ¿Todo bien? #QA @test - 100%', expectedWords: 7, expectedCharacters: 42 },
  tc05: { id: 'TC-05', name: 'Guiones y contracciones', input: "bien-venidos don't state-of-the-art", expectedWords: 3, expectedCharacters: 35 },
  tc06: { id: 'TC-06', name: 'Números y alfanuméricos', input: '2026 QA123 1,000.50', expectedWords: 3, expectedCharacters: 19 },
  tc07: { id: 'TC-07', name: 'Unicode, tildes y emojis', input: 'Canción, pingüino, café 😊', expectedWords: 3, expectedCharacters: 26 },
  tc08: { id: 'TC-08', name: 'Otros idiomas y alfabetos', input: 'こんにちは世界 Привет мир', expectedWords: 3, expectedCharacters: 18 },
  tc09: {
    id: 'TC-09',
    name: 'Top 3 sin empates',
    input: 'python python python python python testing testing testing testing cypress cypress cypress java',
    expectedWords: 13,
    expectedCharacters: 95,
    keywords: [{ word: 'python', count: 5 }, { word: 'testing', count: 4 }, { word: 'cypress', count: 3 }],
  },
  tc10: {
    id: 'TC-10',
    name: 'Keywords sin sensibilidad a mayúsculas',
    input: 'Calidad calidad CALIDAD CaLiDaD',
    expectedWords: 4,
    expectedCharacters: 31,
    keywords: [{ word: 'calidad', count: 4 }],
  },
  tc11: {
    id: 'TC-11',
    name: 'Puntuación adherida a la palabra',
    input: 'error, error. ¡error! (error)',
    expectedWords: 4,
    expectedCharacters: 29,
    keywords: [{ word: 'error', count: 4 }],
  },
  tc12: {
    id: 'TC-12',
    name: 'Stop words',
    input: 'the the the the calidad calidad',
    expectedWords: 6,
    expectedCharacters: 31,
    keywords: [{ word: 'calidad', count: 2 }],
  },
  tc13: {
    id: 'TC-13',
    name: 'Menos de tres palabras únicas',
    input: 'automatización automatización prueba',
    expectedWords: 3,
    expectedCharacters: 36,
    keywords: [{ word: 'automatización', count: 2 }, { word: 'prueba', count: 1 }],
  },
  tc14: {
    id: 'TC-14',
    name: 'Empate en frecuencia',
    input: 'alfa alfa beta beta gamma gamma',
    expectedWords: 6,
    expectedCharacters: 31,
    keywords: [{ word: 'alfa', count: 2 }, { word: 'beta', count: 2 }, { word: 'gamma', count: 2 }],
  },
  tc15: {
    id: 'TC-15',
    name: 'Tilde versus palabra sin tilde',
    input: 'camion camión camion camión',
    expectedWords: 4,
    expectedCharacters: 27,
    keywords: [{ word: 'camion', count: 2 }, { word: 'camión', count: 2 }],
  },
} satisfies Record<string, TextCase>;

export const exploratoryCases: TextCase[] = Object.values(wordCounterCases);

export const dynamicCases = {
  bulk: { input: Array(5000).fill('quality').join(' '), expectedWords: 5000, expectedCharacters: 39999, keyword: { word: 'quality', count: 5000, percentage: 100 } },
  initial: { input: 'alpha beta gamma gamma', expectedWords: 4, expectedCharacters: 22 },
  edited: { input: 'alpha gamma gamma gamma', expectedWords: 4, expectedCharacters: 23, keyword: { word: 'gamma', count: 3, percentage: 75 } },
  consistency: { input: 'quality assurance automation', expectedWords: 3, expectedCharacters: 28 },
  xss: "<script>alert('xss')</script> <b>hola</b>",
};
