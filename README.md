# Framework QA automatizado - WordCounter

Framework de pruebas E2E construido con Playwright, TypeScript y Page Object Model para validar `https://wordcounter.net/`.

La suite cubre conteo de palabras y caracteres, Keyword Density, tokenizacion, Unicode, idiomas, entradas masivas, edicion, limpieza, tratamiento de HTML y consistencia de metricas.

## 1. Requisitos previos

- Node.js 18 o superior.
- npm incluido con Node.js.
- Git.
- Conexion a Internet, porque las pruebas ejecutan contra `https://wordcounter.net/`.
- Chromium instalado por Playwright.

Verificar las versiones:

```bash
node --version
npm --version
git --version
```

## 2. Descargar y preparar el proyecto

Clonar el repositorio y entrar en la carpeta:

```bash
git clone <URL_DEL_REPOSITORIO>
cd pruebaFarmatodo
```

Instalar las dependencias:

```bash
npm install
```

Instalar el navegador utilizado por la suite:

```bash
npx playwright install chromium
```

En PowerShell, si la politica del sistema bloquea `npx.ps1`, usar:

```powershell
npx.cmd playwright install chromium
```

## 3. Validar la instalacion

Ejecutar la comprobacion de TypeScript:

```bash
npm run typecheck
```

Listar las pruebas detectadas sin ejecutarlas:

```bash
npx playwright test --list
```

La suite contiene los casos TC-01 a TC-21 y tres casos base.

## 4. Ejecutar las pruebas

Ejecutar toda la suite:

```bash
npm test
```

Ejecutar mostrando el navegador:

```bash
npm run test:headed
```

Ejecutar una prueba especifica, por ejemplo TC-08:

```bash
npx playwright test tests/wordcounter.spec.ts -g "TC-08" --headed --workers=1
```

Ejecutar una prueba paso a paso con Playwright Inspector:

```bash
npx playwright test tests/wordcounter.spec.ts -g "TC-08" --debug
```

En Windows PowerShell se puede reemplazar `npx` por `npx.cmd`.

## 5. Explorar acciones con Playwright Codegen

```bash
npx playwright codegen --target=playwright-test https://wordcounter.net
```

## 6. Reportes y evidencias

La configuracion genera un reporte HTML:

```bash
npm run test:report
```

Los artefactos se generan localmente en:

- `playwright-report/`: reporte HTML.
- `test-results/`: screenshots y traces de fallos.
- `artifacts/`: evidencias manuales generadas durante exploracion.

Estas carpetas estan excluidas de Git mediante `.gitignore`.

La configuracion conserva screenshots y traces cuando hay fallos. El video esta desactivado por defecto para evitar bloqueos durante el cierre del contexto.

## 7. Estructura del proyecto

```text
pruebaFarmatodo/
├── components/
│   └── counter-results.component.ts
├── fixtures/
│   └── test.fixture.ts
├── pages/
│   └── wordcounter.page.ts
├── specs/
│   ├── defect-report.md
│   ├── wordcounter-test-plan.md
├── test-data/
│   └── wordcounter.data.ts
├── tests/
│   ├── wordcounter.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 8. Responsabilidad de cada capa

### Page Object

`pages/wordcounter.page.ts` centraliza la interaccion con la pagina:

- navegar;
- ingresar texto;
- limpiar;
- seleccionar todo y borrar;
- reemplazar contenido.

Los tests no contienen selectores de la pagina.

### Component Object

`components/counter-results.component.ts` encapsula:

- resumen de palabras y caracteres;
- filas de Keyword Density;
- espera de estados observables;
- lectura de metricas.

### Fixtures

`fixtures/test.fixture.ts` crea un `WordCounterPage` por prueba y deja cada escenario aislado.

### Datos

`test-data/wordcounter.data.ts` es la unica fuente de entradas y expectativas de los casos. Los tests consumen `wordCounterCases.tc01`, `wordCounterCases.tc08`, etc., sin repetir textos ni cantidades.

### Tests

`tests/wordcounter.spec.ts` contiene escenarios explicitos y trazables. Cada caso puede localizarse directamente por su ID.

### Analisis de texto

`text-analysis/word-frequency.ts` contiene el helper TypeScript reutilizable para contar palabras, caracteres e histograma. Sus pruebas viven en `tests/text-analysis.spec.ts` y se ejecutan con:

```bash
npm run test:text-analysis
```

## 9. Configuracion de Playwright

La URL base esta en `playwright.config.ts`:

```ts
baseURL: 'https://wordcounter.net'
```

La suite usa un worker porque prueba un sitio externo y el caso TC-16 procesa 5.000 palabras. Esto evita interferencias entre ejecuciones paralelas.

## 10. Hallazgos conocidos

El reporte completo esta en [specs/defect-report.md](specs/defect-report.md).

- TC-11 permanece como fallo esperado: `error` y `¡error` no se agrupan en Keyword Density.
- La aplicacion puede tardar en actualizar los indicadores despues de ingresar texto; las pruebas esperan el estado observable final.
- Los saltos de linea no necesariamente se cuentan igual que `String.length`.
- La ejecucion requiere acceso de red al sitio externo.

## 11. Flujo recomendado para una nueva persona

1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Ejecutar `npx playwright install chromium`.
4. Ejecutar `npm run typecheck`.
5. Ejecutar `npx playwright test --list`.
6. Ejecutar un caso aislado con `--headed`.
7. Ejecutar la suite completa con `npm test`.
8. Abrir el reporte con `npm run test:report`.
9. Revisar `test-results/` si existen fallos.
10. Consultar `specs/defect-report.md` antes de clasificar un fallo como defecto del producto.
