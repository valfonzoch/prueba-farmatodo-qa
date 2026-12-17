# Helper de frecuencia de palabras

Helper TypeScript reutilizable para analizar cualquier texto y obtener:

- numero de palabras;
- numero de caracteres incluyendo espacios y excluyendo saltos de linea;
- histograma ordenado por frecuencia descendente y, en caso de empate, alfabeticamente.

## Uso desde el proyecto

```ts
import { analyzeText, formatAnalysis } from './text-analysis/word-frequency';

const result = analyzeText(texto);
console.log(formatAnalysis(result));
```

El helper recibe el contenido como `string`. La capa que lea un archivo puede reutilizar `analyzeText` sin mezclar lectura de archivos con la logica de analisis.

## Ejecucion de pruebas

```bash
npx playwright test tests/text-analysis.spec.ts
```

Las entradas estan en `test-data/word-frequency.data.ts`. Incluye `sampleText` y `extendedText`; las salidas se calculan e imprimen durante la ejecucion del spec, no se almacenan como datos esperados.

## Complejidad del algoritmo

El algoritmo recorre el texto una vez para identificar las palabras y contar cuantas veces aparece cada una. Mientras lee, guarda las cantidades en una tabla, por lo que no necesita volver a revisar todo el texto cada vez que encuentra una palabra.

Al finalizar, ordena la lista de palabras encontradas: primero coloca las que tienen mayor frecuencia y, cuando hay empate, las ordena alfabéticamente.

Para textos pequeños el resultado es prácticamente inmediato. Si el texto aumenta, el tiempo de lectura y conteo aumenta aproximadamente en la misma proporción. La parte que puede tomar más tiempo es ordenar la lista cuando existen muchas palabras diferentes.

Por ejemplo, en el texto de Farmatodo el algoritmo revisa cada carácter una vez, cuenta las palabras en una tabla y luego ordena las pocas palabras diferentes encontradas. Si el texto tuviera el doble de tamaño, la lectura y el conteo tomarían aproximadamente el doble de trabajo. Si además tuviera muchas palabras diferentes, ordenar esa lista requeriría un poco más de trabajo. En resumen, el algoritmo es eficiente porque recorre el texto una vez y solo ordena la lista final de palabras.

En términos técnicos, `n` representa la cantidad de caracteres del texto y `u` la cantidad de palabras diferentes. Por eso el conteo es `O(n)`: se revisa el texto una vez. El ordenamiento es `O(u log u)`: se ordena la lista de palabras únicas encontradas. La memoria utilizada es `O(u)`, porque la tabla solo necesita guardar cada palabra diferente y su cantidad. La complejidad total es `O(n + u log u)`, es decir, el costo de leer el texto más el costo de ordenar las palabras.
