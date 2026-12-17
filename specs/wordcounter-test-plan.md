# Plan de pruebas - WordCounter

## Alcance

Validar conteo de palabras, caracteres, Keyword Density, tokenización, actualización dinámica, limpieza, entradas masivas y tratamiento seguro de texto en `https://wordcounter.net/`.

## Matriz de escenarios

| ID    | Escenario                       | Validación                  |
|-------|---------------------------------|-----------------------------|
| TC-01 | Estado inicial vacío            | 0 palabras, 0 caracteres y keywords vacías. |
| TC-02 | Solo espacios y saltos de línea | 0 palabras; caracteres observados: 7. |
| TC-03 | Espaciado irregular             | 3 palabras sin palabras fantasma. |
| TC-04 | Puntuación y símbolos           | Validar tokenización de `#`, `@`, guiones y porcentajes. |
| TC-05 | Guiones y contracciones         | Validar palabras compuestas como un token. |
| TC-06 | Números y alfanuméricos         | Validar números, códigos y decimales. |
| TC-07 | Unicode, tildes y emoji         | Validar caracteres internacionales y longitud. |
| TC-08 | Otros idiomas/alfabetos         | Validar japonés y cirílico. |
| TC-09 | Top 3 sin empates               | Python 5, testing 4 y cypress 3 en orden descendente. |
| TC-10 | Mayúsculas/minúsculas           | `Calidad` agrupada como una sola keyword. |
| TC-11 | Puntuación adherida             | La puntuación debe permitir agrupar `error`; actualmente es un defecto conocido. |
| TC-12 | Stop words                      | `the` se filtra y `calidad` permanece. |
| TC-13 | Menos de tres keywords          | No aparecen filas vacías. |
| TC-14 | Empates                         | Tres keywords con igual frecuencia se renderizan establemente. |
| TC-15 | Tilde versus sin tilde          | `camion` y `camión` se tratan como tokens distintos. |
| TC-16 | Pegado masivo                   | 5000 palabras se procesan sin perder consistencia. |
| TC-17 | Edición parcial                 | Los contadores y keywords se recalculan sin caché residual. |
| TC-18 | Select All + Backspace          | El contenido, contadores y keywords vuelven a vacío. |
| TC-19 | HTML/XSS básico                 | El contenido se trata como texto plano y no se renderiza. |
| TC-20 | Consistencia de métricas        | El contador coincide con longitud y tokenización esperadas. |

## Criterios de ejecución

- Cada escenario es independiente y se inicia con el editor limpio.
- Los casos positivos deben pasar.
- TC-11 está marcado como fallo esperado para evidenciar el defecto de normalización de puntuación.
- El reporte HTML debe conservar trazas, video y screenshot solo cuando haya fallos.
