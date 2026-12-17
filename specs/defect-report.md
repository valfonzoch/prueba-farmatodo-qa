# Reporte actual de fallas y oportunidades de mejora - WordCounter

**Aplicacion:** https://wordcounter.net/  
**Suite:** Playwright / TypeScript  
**Fecha de ejecucion:** 17/12/2026

## Resultado general

| Indicador | Resultado |
|---|---:|
| Pruebas ejecutadas | 24 |
| Pruebas funcionales aprobadas | 23 |
| Fallos esperados | 1 |
| Fallos funcionales inesperados | 0 |
| Cobertura manual y automatizada | Coincidente en los casos verificados |

El unico resultado negativo esperado corresponde a **TC-11**. En el listado de Playwright aparece como la prueba numero 14, pero su identificador funcional es TC-11.

## QA-003 - Keyword Density no normaliza la puntuacion inicial

- **Caso:** TC-11 - Puntuacion adherida a la palabra.
- **Prioridad:** P1.
- **Severidad:** Alta.
- **Entrada:** `error, error. ¡error! (error)`.
- **Resultado observado:** `error = 3` y `¡error = 1`.
- **Resultado esperado:** las cuatro ocurrencias deben agruparse como `error = 4`.
- **Impacto:** una misma palabra se divide en dos keywords y el ranking puede presentar cantidades incorrectas.
- **Evaluacion:** defecto funcional reproducible. No depende de tiempos de espera ni de localizadores; la aplicacion entrega dos tokens distintos despues de estabilizarse.
- **Estado:** abierto y correctamente marcado como fallo esperado mediante `test.fail(...)`.
- **Evidencia versionable:** `test-results/wordcounter-WordCounter----6fa5c-ación-adherida-a-la-palabra/error-context.md`.
- **Recomendacion:** normalizar signos de puntuacion al inicio y final de cada token antes de agrupar keywords.

## Casos aprobados relevantes

### TC-14 - Empate en frecuencia

- **Resultado:** aprobado.
- **Validacion:** `alfa`, `beta` y `gamma` aparecen con dos ocurrencias cada una.
- **Clasificacion:** no es un caso negativo ni un defecto.

### TC-04 - Signos de puntuacion y simbolos

- **Resultado:** aprobado.
- **Validacion:** `7 words` y `42 characters` para la entrada definida en los datos.

### TC-08 - Otros idiomas y alfabetos

- **Resultado:** aprobado.
- **Validacion:** `3 words` y `18 characters`.

### TC-16 - Pegado masivo

- **Resultado:** aprobado.
- **Validacion:** `5,000 words`, `39,999 characters` y `quality = 5000`.

### TC-20 - Consistencia de metricas

- **Resultado:** aprobado.
- **Validacion:** `3 words` y `28 characters` despues de esperar el estado observable final.

## Oportunidades de mejora

### IMP-001 - Agregar favicon

- **Prioridad:** P3.
- **Severidad:** Baja.
- **Observado:** solicitud 404 para `/favicon.ico`.
- **Impacto:** genera ruido en consola, sin afectar la funcionalidad principal.
- **Recomendacion:** publicar el favicon o eliminar su referencia.

### IMP-002 - Documentar el conteo de caracteres

- **Prioridad:** P2.
- **Severidad:** Baja.
- **Observado:** los saltos de linea no necesariamente se cuentan igual que `String.length`.
- **Impacto:** puede generar interpretaciones diferentes entre usuarios y automatizaciones.
- **Recomendacion:** documentar si los saltos de linea se excluyen del indicador.

## Criterio de evidencia

Los tiempos automaticos y manuales no se comparan directamente. La automatizacion espera estados observables del DOM; no usa una espera fija para convertir un resultado incorrecto en aprobado.

El reporte considera fallo funcional solo cuando el resultado final, despues de estabilizarse, no coincide con la expectativa.
