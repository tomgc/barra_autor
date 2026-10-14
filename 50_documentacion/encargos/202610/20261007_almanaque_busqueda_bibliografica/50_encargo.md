# Encargo: búsqueda bibliográfica de recetas para el almanaque de barra de autor

Modo autónomo, todo en este turno. Protocolo `encargo_autonomo_claude_code_v1.md` (v1.7). FASE R y FASE L están transcritas en las secciones 9 y 10, y los pasos comunes de cada fase en la sección 6.0: el encargo no remite a otro documento para ejecutarse.

## 1. Encabezado de contrato

- **META:** reunir, desde fuentes reconocidas de internet, un lote de recetas candidatas para ampliar el almanaque de barra de autor. Las candidatas se entregan en la estructura exacta de `data/recipes.js` y `data/ingredients.js`, más una tabla de validación para Tomás. **No se carga nada en `data/`**: la carga la hace la sesión redactora después de que Tomás valide.
- **ALCANCE DE LA META** (aprobado por Tomás el 2026-10-07, opción "IBA + canon"):
  - (a) Toda receta de la lista oficial vigente de la IBA que no esté ya en el catálogo.
  - (b) Clásicos y riffs documentados en Difford's Guide o Punch de nueve grupos de familias, hasta 10 por grupo.
  - (c) Una búsqueda dirigida de 6 nombres que Tomás sigue y que no tienen spec publicada conocida.
- **EXPEDIENTE:** `50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica` · **ORIGEN:** ninguno.
- **AUDITORÍA DE REDACCIÓN:** nivel 2 (puntaje 2: C1); anexo al final.
- **EJECUCIÓN:** esfuerzo `ultracode`; orquestador `claude-opus-5-5` (la sesión); subagentes con tope de 5 simultáneos (de ellos 3 o menos en Opus), todos de lectura; total Opus del encargo 12 o menos (9 en T2 y 3 en FASE R).
  - Por qué el total no es 9: T2 tiene nueve unidades independientes y FASE R necesita un panel que no haya visto T2.
  - Es trabajo de lectura sobre unidades independientes (protocolo, 2.12). La única escritura es la consolidación de T3, que hace el orquestador en serie.
- **Plan de concurrencia:**
  - T1: el orquestador, sin subagentes.
  - T2: ola 1 F1-F3 · ola 2 F4-F6 · ola 3 F7-F9, con 3 subagentes Opus de lectura por ola.
  - T3: el orquestador.
  - FASE R: panel de 3 subagentes Opus de lectura, una sola ola.
  - Ningún subagente escribe en el árbol: cada uno devuelve texto y el orquestador lo guarda en `anexos/`.
- **Topes de esfuerzo:**
  1. **3 intentos por bug:** la corrida inicial y hasta 3 arreglos. Si el tercer arreglo falla, la tarea se congela con la evidencia de los tres intentos, y la cadena sigue.
  2. **2 ciclos de reparación en FASE R.** Un hallazgo que sobrevive al segundo ciclo va al log como pendiente.
  3. **1 reintento por comando** que falla por causa transitoria (red, lock, tiempo). Al segundo fallo se registra como hallazgo.
- **Reglas canónicas heredadas:**
  - En los comandos, rutas completas desde la raíz del repositorio.
  - El stack de la app es JavaScript sin dependencias (`CLAUDE.md`).
  - Textos en español, con las reglas de la sección 4.
  - **Desviación declarada (protocolo, 2.6, cifras sobre datos en R):** los conteos sobre candidatas y catálogo se hacen con `node`, mediante las sondas de la sección 8. Los datos son módulos ES de la app (runtime JavaScript), que R no evalúa. El shell solo cuenta archivos, líneas y commits.
- **Regla de detención (lista medible):**
  1. Si `git status --porcelain --untracked-files=all` en FASE 0 difiere de lo esperado (FASE 0, paso 2), detén la sesión. FASE R no corre. FASE L commitea solo el log, con `hash_inicial: no_medible`, y el encargo queda sin versionar.
  2. Si `65a7183` no es ancestro de `HEAD` (H2), detén la sesión. FASE R corre sin muestra y FASE L commitea el log.
  3. Si `data/recipes.js` no tiene md5 `6723534b22cdeb713b280ffb9c1f3130` (H4), detén la sesión: el catálogo cambió desde la redacción.
  4. Si node no importa los módulos de `data/` con ninguna de las dos formas de H3, el conteo de H4, H5 y la calibración quedan `no_medible` (el md5 de H4 sí se mide). Se congela T1, que depende de la sonda de cruce, y por grafo T2 y T3. FASE R corre sin sondas y marca `no_medible` lo que dependa de ellas.
  5. Si la sonda de pruebas no da `pruebas=83 fallas=0` (H5), detén la sesión, salvo que H5 quede `no_medible` por la regla 4.
  6. Si H6 no puede leer completa la lista IBA, se congela solo la parte (a) de T1, y (b) y (c) siguen.
  7. Si una fuente no carga tras 1 reintento, la receta se busca en la fuente siguiente del orden de la sección 4. Si ninguna carga, la receta queda fuera y se registra como duda.
  8. Si un subagente devuelve una receta sin URL de fuente, esa receta se descarta y se registra.
  9. Si T1 da más de 170 objetivos, se recorta (b) de forma pareja entre grupos (la misma cantidad máxima por grupo) hasta quedar en 170 o menos, y el recorte se anota. No se recorta (a) ni (c).
  10. **Cláusula residual:** cualquier estado, conteo o resultado no enumerado en este encargo congela ESTA tarea, se registra como duda (10.2, rótulo Dudas) y se sigue con la próxima tarea independiente.
- **Autorizaciones (lista cerrada):**
  - `WebSearch` y `WebFetch` sobre sitios públicos, solo para leer.
  - Crear y escribir archivos dentro de `<EXPEDIENTE>/`.
  - Escribir copias de calibración en un directorio temporal bajo `$TMPDIR`, fuera del árbol, que se descarta al terminar.
  - `git fetch` (solo lectura del remoto).
  - `node` sobre las sondas de `<EXPEDIENTE>/anexos/`; los `node -e` de lectura de FASE 0 (H3 y H4); el `node -e` de lectura de T2 (lista de ids), y los `node -e` de solo lectura que ordenan y eligen las muestras de T2 y FASE R.
  - `Rscript` solo en FASE L, pasos 5 y 8.
  - El commit del índice `50_documentacion/encargos/50_indice_encargos.md`, solo si lo genera el validador del kit en FASE L, paso 8.
  - Los commits implícitos del patrón: `docs(encargo)` en FASE 0, `fix(auditoria)` en FASE R y `docs(log)` en FASE L.
  - **Sin push**: lo hace Tomás.
  - Nada más.

### Contrato de entorno

1. **ENTORNO:** Claude Code en la Mac de Tomás, lanzado con `/clear` en la raíz del repo `barra_autor` (remoto `tomgc/barra_autor`).
2. **INSUMOS:**
   - Este encargo.
   - `data/recipes.js`, `data/ingredients.js`, `data/collections.js`, `js/engine/matching.js`, `js/units.js`, `js/util.js`, `js/tests.js` y `CLAUDE.md` (rutas desde la raíz; FASE 0, paso 3, verifica que existan).
   - Las sondas, incrustadas completas en la sección 8.
3. **POSICIÓN:**
   - Todo comando corre desde la raíz del repo, con `bash` explícito: `bash -c '...'`.
   - Las rutas de este encargo son relativas a esa raíz, y no se asume ningún `cd` previo.
   - El `git fetch` va en FASE 0, paso 6, y solo se usa para registrar la comparación con `origin/main`.
4. **EXPEDIENTE:**
   - `50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica`, en adelante `<EXPEDIENTE>`.
   - El encargo es `<EXPEDIENTE>/50_encargo.md`, el log es `<EXPEDIENTE>/50_log.md` y las salidas van en `<EXPEDIENTE>/anexos/`.
5. **ALCANCE por tarea:**
   - T1: `<EXPEDIENTE>/anexos/50_t1_objetivos.md` y `<EXPEDIENTE>/anexos/50_t1_nombres_iba.txt`.
   - T2: `<EXPEDIENTE>/anexos/50_t2_f1.md` a `<EXPEDIENTE>/anexos/50_t2_f9.md`.
   - T3: `<EXPEDIENTE>/anexos/50_candidatas.json`, `<EXPEDIENTE>/anexos/50_ingredientes_nuevos.json`, `<EXPEDIENTE>/anexos/50_candidatas_validacion.md`, `<EXPEDIENTE>/anexos/50_nombres_sin_spec.md` y `<EXPEDIENTE>/anexos/50_t3_sonda.txt`.
   - FASE L: además, `50_documentacion/encargos/50_indice_encargos.md`, solo vía el validador del kit.
   - `<EXPEDIENTE>/50_log.md` y `<EXPEDIENTE>/anexos/` caben en toda tarea. `50_encargo.md` no cabe en ninguna.
   - Como todas las salidas viven en `anexos/`, ninguna tarea tiene commit propio: el paso 4 del cierre (6.0) se declara "sin commit: salidas en anexos/, viajan en docs(log)".
6. **PRUEBAS:** `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs` → `pruebas=83 fallas=0`. El encargo no toca código de la app; la regresión corre en FASE 0 y en FASE R.
7. **PUNTO DE RETORNO:**
   - FASE 0 mide `git status --porcelain --untracked-files=all` y `git stash list`, commitea el encargo y registra `hash_inicial` (`git rev-parse --short HEAD`) después de ese commit.
   - Toda reversión es `git revert` de un commit propio.

## 2. Estado de partida (premisas marcadas)

- El catálogo tiene 90 recetas y 58 ingredientes (hipótesis, se mide en FASE 0; H4).
- La sonda de pruebas da `pruebas=83 fallas=0` (hipótesis, se mide en FASE 0; H5).
- El md5 de `data/recipes.js` es `6723534b22cdeb713b280ffb9c1f3130` (hipótesis, se mide en FASE 0; H4).
- `HEAD` es `65a7183` o un descendiente suyo (hipótesis, se mide en FASE 0; H2).
- `65a7183` puede estar sin publicar, porque el push es de Tomás (hipótesis, se mide en FASE 0; H2, solo se registra).
- El árbol está limpio, salvo este encargo sin versionar (hipótesis, se mide en FASE 0; H1).
- `.DS_Store` está en `.gitignore` (hipótesis, se mide en FASE 0; H1).
- Node importa los módulos ES de `data/` (hipótesis, se mide en FASE 0; H3).
- La lista oficial vigente de la IBA tiene 102 cócteles en `https://iba-world.com/cocktails/all-cocktails/`, repartidos en 6 páginas (hipótesis, se mide en FASE 0; H6).
- `iba-world.com`, `diffordsguide.com` y `punchdrink.com` cargan con `WebFetch` (hipótesis, se mide en FASE 0; H7).
- Los 6 nombres sin spec publicada (Gin Giuseppe, Honey Daniel's, Shogun Dry, Cognac Amaro Sour, Amaro Stinger, Cynar Old Fashioned) se buscaron dos veces sin coincidencia de nombre exacto. Queda una pista abierta: `us.inshaker.com` respondía 504 (fuente: informe de búsqueda de la sesión redactora del 2026-10-07; se vuelve a medir en T2-F9).
- El validador del kit `plantillas/98_indexar_encargos.R` puede no existir (hipótesis, se mide en FASE 0; H8).

## 3. Contexto mínimo

**El catálogo.** `data/recipes.js` es el almanaque de barra de autor, una PWA en JavaScript sin dependencias publicada en GitHub Pages. Es de solo lectura.

**Esquema de una receta:**

- `id`: kebab-case, único. Para candidatas, el kebab del nombre de la fuente principal, sin sufijos.
- `name`.
- `family`: uno de Negroni, Martini, Manhattan, Old Fashioned, Sour, Highball, Collins, Fizz, Mule, Julep, Cobbler, Tiki, Champagne Cocktail, Daisy, Buck, Smash, Flip, Digestivo, Café, Punch.
- `source`: `classic`, `riff`, `author` o `personal`.
- `validation`: `"verified"` en todas las candidatas.
- `image`: siempre `{ src: "assets/cocktails/<id>.webp", thumb: "assets/cocktails/<id>-256.webp", alt: "Ilustración de <name>", artist: "barra de autor", style: "colored-pencil" }`.
- `collections`: ids de `data/collections.js`.
- `baseSpirit`: gin, vodka, whiskey, pisco, rum, tequila, brandy, vermouth, bitter o wine.
- `parentId`: opcional; id del clásico del que deriva.
- `batch`: `"sour"`, solo en sours con clara.
- `ingredients`: líneas `{ ingredientId, amount, unit, role, top?, optional?, note?, alternatives? }`.
  - `role`: base, modifier, sweetener, acid, bitters, mixer o texture.
  - `unit`: ml, oz, dash, barspoon, cube, unit, leaf (hoja) o sprig (ramita).
- `method`: `stir`, `shake`, `build` o `blend`.
- `ice`: `{ serve: none | cubes | large-cube | crushed, chilledGlass?, dryShake? }`.
- `glass`, `garnish`.
- `profile`: tags de `PROFILE_TAGS` (`data/collections.js`).
- `difficulty`: 1 a 3.
- `origin`: opcional, `{ text, year? }`.
- `specNote`: opcional.
- `references`: `[{ label, url }]`, al menos una.
- `review`: solo en candidatas, se elimina al cargar. Forma: `{ iba: true|false, sourcesCompared: <n ≥ 1>, discrepancies: "<texto>", newIngredients: [<ids>] }`.

**La disponibilidad** con el inventario inicial no se declara en la candidata. La calcula la sonda de tabla con el motor de la app, que cuenta como disponibles los sustitutos y las alternativas.

**Esquema de un ingrediente nuevo** (`data/ingredients.js`): `{ id, name, category, spiritFamily?, abv, abvNote?, balanceClass?, aliases[], brands?[], substitutes[{ id, note }], inInitialInventory: false }`.

- `category`: spirit, modifier, bitters, mixer, sweetener, fresh u other.
- `spiritFamily`: obligatorio en spirit, modifier y bitters.
- `balanceClass`: solo `syrup`, `sweet-liqueur`, `sweet-vermouth` o `citrus`.

**Lo ya cargado.** Las candidatas no repiten `id` ni nombre del catálogo. El cruce lo hacen siempre las sondas `50_sonda_cruce_catalogo.mjs` (T1) y `50_sonda_validar_candidatas.mjs` (T3) contra el archivo, nunca contra una lista escrita a mano.

**Premisa no medida.** Cargar candidatas cambia la composición del catálogo, y algunas pruebas de `js/tests.js` dependen de ella (por ejemplo, la de similares al Negroni). Ajustar esas pruebas es trabajo de la sesión redactora al cargar, no de este encargo.

## 4. Reglas de contenido de cada candidata

1. **Fuentes, en este orden:**
   - IBA (`iba-world.com`), si la receta está en su lista vigente.
   - Difford's Guide, solo recetas verificadas por Difford's (las de la comunidad marcadas "not tested or verified" no cuentan).
   - Punch.
   - Imbibe, Liquor.com, Saveur, Wikipedia o la publicación del creador.

   Cada candidata lleva al menos una URL leída con `WebFetch` en esta sesión. Si hay dos fuentes, se comparan y la diferencia va en `review.discrepancies`.
2. **La spec es la de la primera fuente del orden**, con sus cantidades. No se mezclan fuentes dentro de una spec.
3. **Unidades:**
   - Se usa la de la fuente: ml si viene en ml, oz si viene en oz.
   - Toda cantidad lleva unidad.
   - Un mixer que completa el vaso lleva `top: true` y un volumen nominal; si la fuente no lo da, el nominal se declara en `specNote`.
4. **Jarabes:**
   - El jarabe del catálogo (`simple-syrup`) es 1:1. Un jarabe 2:1 de la fuente se convierte multiplicando por 1,5, redondeado a 2,5 ml, y se declara en `specNote`.
   - El jarabe de miel del catálogo (`honey-syrup`) es 3:1.
   - Un terrón lleva `alternatives` con 10 ml de jarabe 1:1.
5. **Coherencia:** método, hielo, vaso y garnish son los de la fuente citada. Una `specNote` no contradice la spec.
6. **Sin marcas como ingrediente:**
   - Un ingrediente se nombra por su tipo; la marca va en `brands` y en `aliases`.
   - Se usan primero los ids existentes:
     - `campari` es "Bitter rojo italiano".
     - `cointreau` es "Triple sec", y cubre curaçao con una nota.
     - `angostura` es "Amargo aromático".
     - `jack-daniels` es "Whiskey de Tennessee".
     - `cynar` es "Amaro de alcachofa".
     - `averna` es "Amaro siciliano".
   - Un ingrediente nuevo se crea solo si ningún id existente sirve.
7. **Texto propio:**
   - No se copia prosa de las fuentes. `specNote` y `origin.text` se redactan en español, con menos de 300 caracteres cada uno.
   - Sin mayúsculas sostenidas (salvo siglas), diminutivos ni negritas. Se escribe "cuchara de bar", nunca "cucharita".
8. **Clasificación:**
   - `source`: `classic` para recetas anteriores a 1990 o de la IBA; `author` para las que tienen creador identificado desde 1990; `riff` para variaciones con nombre de un clásico.
   - `parentId`: si el clásico de origen está en el catálogo o entre las candidatas.
   - `profile`: solo tags de `PROFILE_TAGS`. `collections`: solo ids de `data/collections.js`.
9. **Sin nombre canónico:** si un nombre no tiene spec publicada con ese nombre exacto, no se fabrica. Va a `50_nombres_sin_spec.md`, con los candidatos encontrados y su URL.

## 5. Invariantes (🔒)

| 🔒 | Por qué | Comando que lo verifica (FASE R) |
|---|---|---|
| I1. Ningún archivo fuera de `<EXPEDIENTE>/` cambia (se mide en FASE R, antes del índice que puede commitear FASE L, paso 8) | El catálogo se carga solo después de la validación de Tomás | `git diff --name-only <hash_inicial>..HEAD -- . ':(exclude)<EXPEDIENTE>'` vacío, y `git status --porcelain --untracked-files=all -- . ':(exclude)<EXPEDIENTE>'` vacío (con la ruta completa del expediente) |
| I2. `data/recipes.js` intacto | Mismo motivo, medido por contenido | `md5 -q data/recipes.js` = `6723534b22cdeb713b280ffb9c1f3130` |
| I3. Las candidatas pasan los chequeos de la sonda de validación | La carga posterior no rompe referencias ni el modelo de datos | `node <EXPEDIENTE>/anexos/50_sonda_validar_candidatas.mjs <EXPEDIENTE>/anexos/50_candidatas.json <EXPEDIENTE>/anexos/50_ingredientes_nuevos.json` → `errores=0`, código 0 |
| I4. Sin datos personales en el expediente | El log viaja en git | Grep de RUT de FASE L, paso 6 |

La sonda de validación (I3) chequea lo siguiente; el resto de las reglas de la sección 4 lo audita el panel de FASE R:

- Ids y nombres únicos, sin choque con el catálogo (normalización común con la sonda de cruce).
- Enums de `source`, `family`, `baseSpirit`, `role`, `unit`, `method` e `ice.serve`.
- `validation` y la forma de `image`.
- Colecciones, tags y `parentId` existentes.
- Ingredientes existentes en el catálogo o nuevos, y cantidades mayores que 0.
- Referencias `https://`.
- `specNote` y `origin.text` de menos de 300 caracteres, y sin "cucharita".
- `review.sourcesCompared` ≥ 1.
- En los ingredientes nuevos: id, categoría, `spiritFamily`, `abv`, `balanceClass`, que el nombre no contenga la marca, y que los sustitutos existan.

## 6. Tareas y grafo

**Grafo:** T1 → T2 → T3. FASE R y FASE L corren siempre, aunque una tarea quede congelada, y ninguna tarea las tiene por descendiente.

### 6.0 Pasos comunes de toda fase (transcritos)

**Paso 0.** Lee el estado real que la fase va a usar (no modificar sin leer). Abre en el log la sección `### FASE <n>: <título>`.

- Toda tarea lleva su sección, también si queda congelada o no se ejecuta, con `Estado: congelada` o `Estado: no ejecutada`.
- Los títulos son fijos: `### FASE 0: apertura y medición`, `### FASE T1: inventario de objetivos`, `### FASE T2: investigación por familia`, `### FASE T3: consolidación y validación` y `### FASE R: auditoría y reparación`.

**Formato de las mediciones.** Cada `esperado:` y cada `obtenido:` se escribe una sola vez, al inicio de su propia línea, sin viñeta ni sangría: `esperado:` antes de correr el comando y `obtenido:` después, con la salida literal.

**Cierre de fase, en cinco pasos y en este orden:**

1. Verificación observable con `esperado:` y `obtenido:`.
2. Regresión, si la fase tocó código; si no, se escribe "no tocó código".
3. Chequeo de alcance: `git diff --name-only HEAD` más `git ls-files --others --exclude-standard`, menos el log y `anexos/`, ⊆ ALCANCE de la tarea. En el mismo paso, el md5 de `<EXPEDIENTE>/50_encargo.md` debe ser igual a `encargo_md5` de la ficha; si no, es BLOQUEA de la tarea.
4. Commit: "sin commit: salidas en anexos/, viajan en docs(log)".
5. Se cierra la sección del log con lo verificado, lo decidido, el alcance y la regresión.

### FASE 0: apertura y medición

1. Crea `<EXPEDIENTE>/50_log.md` con:
   - la ficha (10.4) en `null`, salvo `expediente`, `repo`, `origen` e `inicio` (`date -Iseconds`);
   - el encabezado (10.3);
   - el slot `## J. Juicio` con la línea `(lo rellena FASE L)`;
   - el encabezado `## Registro por fase`;
   - la sección `### FASE 0: apertura y medición`, abierta.
2. **H1, estado del árbol.**
   - `esperado: ?? <EXPEDIENTE>/50_encargo.md y ?? <EXPEDIENTE>/50_log.md; stash vacío; .DS_Store en .gitignore`
   - Comando: `bash -c 'git status --porcelain --untracked-files=all; git stash list; grep -c "^.DS_Store$" .gitignore'`
   - Otra cosa detiene la sesión (regla 1).
3. **Insumos.**
   - `esperado: 8 archivos presentes`
   - Comando: `bash -c 'for f in data/recipes.js data/ingredients.js data/collections.js js/engine/matching.js js/units.js js/util.js js/tests.js CLAUDE.md; do test -f "$f" && echo "ok $f" || echo "FALTA $f"; done'`
   - Si falta uno, rige la cláusula residual.
4. **Encargo.**
   - Mide su md5 con `md5 -q <EXPEDIENTE>/50_encargo.md` y escríbelo en `encargo_md5`.
   - Copia el anexo de auditoría a `auditoria_redaccion`.
   - Commitea:
     1. `git add -- <EXPEDIENTE>/50_encargo.md`
     2. `git diff --cached --name-only`, con `esperado: <EXPEDIENTE>/50_encargo.md`
     3. `git commit -m "docs(encargo): almanaque_busqueda_bibliografica" -- <EXPEDIENTE>/50_encargo.md`
   - Registra `hash_inicial`.
5. **H8.**
   - `esperado: existe o no existe (solo se registra)`
   - Comando: `bash -c 'test -f "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" && echo existe || echo no existe'`
6. **H2.**
   - `esperado: ancestro`
   - Comando: `bash -c 'git fetch --quiet; git merge-base --is-ancestor 65a7183 HEAD && echo ancestro || echo no ancestro; git rev-list --left-right --count origin/main...HEAD'`
   - Un "no ancestro" detiene (regla 2). El conteo contra `origin/main` solo se registra.
7. **H3.**
   - `esperado: v22 o superior; 90`
   - Comandos: `bash -c 'node --version'` y `bash -c 'node -e "import(\"./data/recipes.js\").then(m=>console.log(m.RECIPES.length))"'`.
   - Si el segundo falla, repite con `node --experimental-default-type=module -e '...'`. La forma que funcione es la que usan después todas las sondas (`node [--experimental-default-type=module] <sonda>`).
   - Si ninguna funciona, aplica la regla 4.
8. **H4.**
   - `esperado: recetas=90 ingredientes=58` y luego `esperado: 6723534b22cdeb713b280ffb9c1f3130`
   - Comando, con la forma de node que funcionó en H3: `bash -c 'node -e "Promise.all([import(\"./data/recipes.js\"),import(\"./data/ingredients.js\")]).then(([r,i])=>console.log(\"recetas=\"+r.RECIPES.length+\" ingredientes=\"+i.INGREDIENTS.length))"; md5 -q data/recipes.js'`
   - Un md5 distinto detiene (regla 3).
9. **Sondas.**
   - Escribe las cuatro sondas de la sección 8 en `<EXPEDIENTE>/anexos/`, byte a byte.
   - `esperado: 13 50_sonda_pruebas.mjs / 130 50_sonda_validar_candidatas.mjs / 50 50_sonda_tabla_validacion.mjs / 29 50_sonda_cruce_catalogo.mjs`
   - Comando: `wc -l` de cada una.
   - Un conteo distinto significa que la sonda se transcribió mal. Si es la de pruebas, detén la sesión (regla 5). Si es la de validación o la de tabla, congela T3. Si es la de cruce, congela T1 y, por grafo, T2 y T3.
10. **H5.**
    - `esperado: pruebas=83 fallas=0`
    - Comando: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs'`
    - Otro resultado detiene (regla 5).
11. **Calibración (protocolo, 2.6).**
    - Crea un directorio temporal con `mktemp -d` y anota en el log su ruta literal: una variable de shell no sobrevive entre llamadas `bash -c`, así que los comandos siguientes usan esa ruta escrita.
    - Escribe ahí los casos de la sección 8.5.
    - Corre la sonda de validación sobre el caso bueno: `esperado: candidatas=1 ingredientes_nuevos=1 errores=0 hoy=0 falta1=1 falta2=0 falta3mas=0`, código 0.
    - Corre la sonda de validación sobre el caso malo: `esperado:` las siete líneas de 8.5, código 1.
    - Corre la sonda de cruce sobre `nombres_cal.txt`: `esperado:` las diez líneas de 8.5.
    - Conteo de la tabla: genera la tabla del caso bueno en la ruta temporal y cuenta `grep -c '^| [0-9]'` (`esperado: 1`). Borra esa fila en una copia y vuelve a contar (`esperado: 0`).
    - Grep de RUT: corre el comando de FASE L, paso 6, sobre un archivo temporal con la línea `12.345.678-9` (`esperado: codigo=0`).
    - Si una calibración no dispara o no calla: la de cruce congela T1 (y por grafo T2 y T3); la de validación o la del conteo de la tabla congela T3; la del grep de RUT no congela nada, y FASE L, paso 6, anota "grep no calibrado".
12. **H7 y H6.**
    - `esperado: las tres cargan`
    - Corre `WebFetch` de `https://iba-world.com/cocktails/all-cocktails/`, `https://www.diffordsguide.com/cocktails/recipe/1430/old-pal` y `https://punchdrink.com/recipes/rosita/`, y anota cuál carga. Un sitio que no carga se anota, y rige la regla 7 en T2.
    - Después recorre las 6 páginas del listado IBA (`.../all-cocktails/` y `.../all-cocktails/page/2/` a `/page/6/`), con `esperado: 102 nombres`.
    - Guarda los nombres, uno por línea, en `<EXPEDIENTE>/anexos/50_t1_nombres_iba.txt` y cuéntalos con `wc -l`.
    - Si una página no carga, aplica la regla 6. Un total distinto de 102 se anota y no detiene.
13. Cierra la sección de FASE 0 (6.0, cinco pasos; en el paso 4, el commit es el del encargo).

### FASE T1: inventario de objetivos (orquestador)

**Criterio de término:** existe `anexos/50_t1_objetivos.md` con las listas (a), (b) y (c) y el conteo por grupo.

1. **Lista (a).**
   - Corre `node <EXPEDIENTE>/anexos/50_sonda_cruce_catalogo.mjs <EXPEDIENTE>/anexos/50_t1_nombres_iba.txt` y copia su salida a `50_t1_objetivos.md`.
   - Pasan a T2 solo los "no".
   - Los "revisar" no pasan: van a dudas con una pregunta cerrada ("¿<nombre IBA> es la misma receta que <id del catálogo>?").
2. **Lista (b).** Para cada grupo, hasta 10 recetas con nombre, URL de Difford's o Punch donde aparece con spec completa, y razón de inclusión: la fuente la llama clásico o moderno clásico, o aparece en ambas fuentes.
   - Los nombres de (b) pasan por la sonda de cruce y se descartan los "sí" y los "revisar".
   - Los grupos y la `family` que reciben sus recetas:
     - F1: Negroni y aperitivos amargos → Negroni o Highball.
     - F2: Martini y estilos con vermut → Martini.
     - F3: stirred de whiskey o brandy → Manhattan u Old Fashioned.
     - F4: sours y daisies → Sour o Daisy.
     - F5: highballs, collins y fizz → Highball, Collins o Fizz.
     - F6: mules y bucks → Mule o Buck.
     - F7: juleps, smashes y cobblers → Julep, Smash o Cobbler.
     - F8: tiki y ron → Tiki o Punch.
     - F9: champagne cocktails, flips, digestivos y café → Champagne Cocktail, Flip, Digestivo o Café.
3. **Lista (c):** los 6 nombres de la sección 2, asignados a F9.
4. **Reparto.** Cada objetivo de (a) se asigna al grupo de su familia.
   - El conteo por grupo y el total se escriben en una tabla, con `esperado: 170 o menos`.
   - Si pasa de 170, aplica la regla 9 antes de cerrar.
5. Cierra la fase (6.0).

### FASE T2: investigación por familia (subagentes de lectura, 3 olas)

**Requiere** T1. **Criterio de término:** existen los nueve `anexos/50_t2_fN.md`, cada uno con una ficha por objetivo o con la razón por la que el objetivo quedó fuera.

**Lo que recibe cada subagente** (protocolo, 2.11, regla 4):

- Su grupo y su lista de objetivos.
- Las reglas 1 a 9 de la sección 4, transcritas.
- La lista de ids de `data/ingredients.js` con su nombre, y los ids de `data/collections.js` y de `PROFILE_TAGS`. El orquestador la extrae con un `node -e` de solo lectura y la incrusta en el prompt.
- La instrucción: "solo lectura web con WebSearch y WebFetch; sin git, sin escribir archivos, sin lanzar subagentes; ante duda, devuelve la duda".

**Formato de retorno, una ficha por receta:**

- Nombre e IBA sí/no.
- Fuente principal con URL, y secundaria con URL si existe.
- Ingredientes con cantidad y unidad como los publica la fuente, más el id de catálogo propuesto o "nuevo: <tipo sin marca>, marca: <marca>".
- Método, hielo en el vaso, vaso helado sí/no, vaso y garnish.
- Creador, lugar y año, si la fuente los da.
- Discrepancias entre fuentes.
- Para (c): la URL de cada página con el nombre exacto, o "sin coincidencia" con las búsquedas hechas, incluido un intento en `us.inshaker.com`.

**Verificación del orquestador**, por grupo, antes de aceptar las fichas (protocolo, 2.11, regla 5):

- Toda ficha tiene al menos una URL `https://`. Si no la tiene, se descarta (regla 8).
- **Muestra:** una ficha por grupo.
  - Sea `n` = número de fichas aceptadas del grupo, ordenadas por nombre con `localeCompare(…, "es")`.
  - Se toma la de posición `parseInt(hash_inicial, 16) % n`, en base 0. Con n = 0 no hay muestra, y se anota.
  - En la primera muestra de T2, el orquestador compara además, contra la misma página, una copia de esa ficha en `$TMPDIR` con una cantidad alterada (`esperado:` "difiere"). Si no difiere, la comparación no discrimina y se congela T2.
  - El orquestador hace `WebFetch` de su URL principal, con `esperado:` "cantidades iguales".
  - Si una cantidad difiere, se marca esa ficha para corrección en T3 y se anota. Dos o más cantidades distintas en la ficha de muestra congelan el grupo F<n>: sus fichas no pasan a T3, y T3 sigue con los demás grupos.

**Cuenta de Opus:** se anota por ola (3, 6, 9).

**Log:** una sola sección `### FASE T2: investigación por familia`, con una subsección `#### F<n>` por grupo. El cierre de 6.0 se aplica al terminar cada ola.

### FASE T3: consolidación y validación (orquestador)

**Requiere** T2. **Criterio de término:**

- La sonda de validación da `errores=0`, código 0.
- `50_candidatas_validacion.md` lo generó la sonda de tabla, y su conteo de filas es igual a `candidatas=N`.
- `50_nombres_sin_spec.md` existe.

1. Escribe `anexos/50_ingredientes_nuevos.json` (arreglo JSON, reglas 6 de la sección 4 y esquema de la sección 3).
2. Escribe `anexos/50_candidatas.json` (arreglo JSON, esquema de la sección 3, ordenado por familia y nombre).
3. Corre `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_validar_candidatas.mjs <EXPEDIENTE>/anexos/50_candidatas.json <EXPEDIENTE>/anexos/50_ingredientes_nuevos.json > <EXPEDIENTE>/anexos/50_t3_sonda.txt; echo codigo=$?'` con `esperado: errores=0, codigo=0`.
   - Los errores se corrigen en el JSON, con la corrida inicial y hasta 3 arreglos (tope 1 de la sección 1). Cada corrida se anota.
   - Una candidata que no se puede corregir sin inventar datos se saca del JSON y va a dudas.
4. Corre `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_tabla_validacion.mjs <EXPEDIENTE>/anexos/50_candidatas.json <EXPEDIENTE>/anexos/50_ingredientes_nuevos.json > <EXPEDIENTE>/anexos/50_candidatas_validacion.md'`.
   - Verificación: `grep -c '^| [0-9]' <EXPEDIENTE>/anexos/50_candidatas_validacion.md`, con `esperado:` el N de `candidatas=N`.
   - La tabla no se edita a mano.
5. Escribe `anexos/50_nombres_sin_spec.md` con lo encontrado para la lista (c): nombre, URLs revisadas y candidatos con su URL. Va en lista, no en tabla numerada.
6. Cierra la fase (6.0).

## 7. Calibración de criterios

| Criterio | Caso malo (debe disparar) | Caso bueno (debe callar) |
|---|---|---|
| Sonda de validación | `cal_malo.json` y `cal_ing_malo.json` → errores=6, incluido el choque de nombre "Vesper Martini (IBA)" (FASE 0, paso 11) | `cal_bueno.json` y `cal_ing_bueno.json` → errores=0 |
| Sonda de cruce (T1) | "Tuxedo" → no; "Kir" → revisar | "Negroni", "Vesper", "Pisco Sour", "Dark ’n’ Stormy", "Corpse Reviver #2", "Southside", "The Pisco Sour (IBA)" → sí |
| Conteo de la tabla (T3, paso 4) | En FASE 0, paso 11, la tabla del caso bueno sin su fila da 0 | La tabla del caso bueno da 1; en T3, la tabla real da N |
| Muestra de T2 | En T2, una copia en `$TMPDIR` de la ficha de la muestra con una cantidad alterada debe fallar la comparación | La ficha real coincide con la página |
| Grep de RUT (I4) | En FASE 0, paso 11, un archivo temporal con `12.345.678-9` da codigo=0 | El expediente real da codigo=1 (FASE L, paso 6) |

## 8. Sondas (se escriben en FASE 0 en `<EXPEDIENTE>/anexos/`, byte a byte)

### 8.1 `50_sonda_pruebas.mjs` (13 líneas)

Corre las pruebas de la app sin navegador. Salida esperada: `pruebas=83 fallas=0`. Rama de detención: regla 5.

```js
// Sonda: corre js/tests.js sin navegador. Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const { runTests } = await import(pathToFileURL(join(process.cwd(), "js/tests.js")).href);
const r = runTests();
const f = r.filter((x) => !x.ok);
console.log(`pruebas=${r.length} fallas=${f.length}`);
for (const x of f) console.log(`FALLA ${x.name}: ${x.error}`);
process.exit(f.length ? 1 : 0);
// Fin de la sonda.
// Código 0: sin fallas. Código 1: con fallas.
// Ninguna escritura en disco.
```

### 8.2 `50_sonda_validar_candidatas.mjs` (130 líneas)

Valida las candidatas y los ingredientes nuevos contra el modelo de datos, y calcula la disponibilidad con el motor de la app.

- Salida: `candidatas=N ingredientes_nuevos=M errores=K hoy=a falta1=b falta2=c falta3mas=d`, y una línea `ERROR` por cada error.
- Códigos: 0 sin errores, 1 con errores, 2 por uso o lectura.

```js
// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Valida las candidatas contra el modelo de datos del catálogo, sin modificar data/.
// Uso, desde la raíz del repo:
//   node <EXPEDIENTE>/anexos/50_sonda_validar_candidatas.mjs <candidatas.json> <ingredientes_nuevos.json>
// Salida: una línea "candidatas=N ingredientes_nuevos=M errores=K hoy=a falta1=b falta2=c falta3mas=d"
// (disponibilidad con el motor de la app e inventario inicial; cuenta sustitutos y alternativas como disponibles)
// y una línea "ERROR <id>: <motivo>" por cada error. Código 0 sin errores, 1 con errores, 2 uso o lectura.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const imp = (rel) => import(pathToFileURL(join(root, rel)).href);
const [candPath, ingPath] = process.argv.slice(2);
if (!candPath || !ingPath) { console.log("uso: node <sonda> <candidatas.json> <ingredientes_nuevos.json>"); process.exit(2); }

let CANDS, NEWING;
try {
  CANDS = JSON.parse(readFileSync(candPath, "utf8"));
  NEWING = JSON.parse(readFileSync(ingPath, "utf8"));
} catch (e) { console.log("lectura: " + e.message); process.exit(2); }
if (!Array.isArray(CANDS) || !Array.isArray(NEWING)) { console.log("lectura: se esperaban dos arreglos JSON"); process.exit(2); }

const { RECIPES } = await imp("data/recipes.js");
const { INGREDIENTS, INGREDIENT_CATEGORIES } = await imp("data/ingredients.js");
const { COLLECTIONS, PROFILE_TAGS } = await imp("data/collections.js");
const { evaluateRecipe, initialInventory } = await imp("js/engine/matching.js");
const { normalizeText } = await imp("js/util.js");

const SOURCES = new Set(["classic", "riff", "author", "personal"]);
const ROLES = new Set(["base", "modifier", "sweetener", "acid", "bitters", "mixer", "texture"]);
const UNITS = new Set(["ml", "oz", "dash", "barspoon", "cube", "unit", "leaf", "sprig"]);
const METHODS = new Set(["stir", "shake", "build", "blend"]);
const ICE = new Set(["none", "cubes", "large-cube", "crushed"]);
const BALANCE = new Set(["syrup", "sweet-liqueur", "sweet-vermouth", "citrus"]);
const FAMILIES = new Set(["Negroni", "Martini", "Manhattan", "Old Fashioned", "Sour", "Highball", "Collins", "Fizz", "Mule", "Julep", "Cobbler", "Tiki", "Champagne Cocktail",
  "Daisy", "Buck", "Smash", "Flip", "Digestivo", "Café", "Punch"]);
const BASES = new Set(["gin", "vodka", "whiskey", "pisco", "rum", "tequila", "brandy", "vermouth", "bitter", "wine"]);
// Normalización común con 50_sonda_cruce_catalogo.mjs: sin tildes, minúsculas, sin paréntesis, sin artículo inicial, apóstrofos rectos.
const norm = (t) => normalizeText(String(t ?? "").replace(/[\u2018\u2019]/g, "'").replace(/\([^)]*\)/g, " ")).replace(/^(the|el|la|los|las)\s+/, "").replace(/\s+/g, " ").trim().replace(/[\s-]+/g, "");
const TAGS = new Set([...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor].map((t) => t.id));
const COLS = new Set(COLLECTIONS.map((c) => c.id));
const CATS = new Set(INGREDIENT_CATEGORIES.map((c) => c.id));
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const errors = [];
const err = (id, msg) => errors.push(`ERROR ${id}: ${msg}`);

// Ingredientes nuevos
const catIng = new Set(INGREDIENTS.map((i) => i.id));
const newIds = new Set();
for (const i of NEWING) {
  const id = i?.id ?? "(sin id)";
  if (!i || typeof i !== "object") { err(id, "elemento no es objeto"); continue; }
  if (!ID_RE.test(i?.id ?? "")) err(id, "id de ingrediente inválido");
  if (catIng.has(i.id)) err(id, "el ingrediente ya existe en el catálogo");
  if (newIds.has(i.id)) err(id, "ingrediente nuevo duplicado");
  newIds.add(i.id);
  if (!i.name) err(id, "ingrediente sin nombre");
  if (!CATS.has(i.category)) err(id, `categoría inválida: ${i.category}`);
  if (!(typeof i.abv === "number" && i.abv >= 0 && i.abv <= 100)) err(id, "abv inválido");
  if (!Array.isArray(i.aliases) || !Array.isArray(i.substitutes)) err(id, "faltan aliases o substitutes");
  if (i.inInitialInventory !== false) err(id, "inInitialInventory debe ser false");
  if (["spirit", "modifier", "bitters"].includes(i.category) && !i.spiritFamily) err(id, "falta spiritFamily");
  if (i.balanceClass !== undefined && !BALANCE.has(i.balanceClass)) err(id, `balanceClass inválido: ${i.balanceClass}`);
  for (const b of i.brands ?? []) if (normalizeText(i.name).includes(normalizeText(b))) err(id, `el nombre contiene la marca ${b}`);
}
for (const i of NEWING.filter((x) => x && typeof x === "object")) for (const s of i.substitutes ?? []) if (!catIng.has(s.id) && !newIds.has(s.id)) err(i.id, `sustituto inexistente: ${s.id}`);

// Candidatas
const allIng = [...INGREDIENTS, ...NEWING];
const ingById = Object.fromEntries(allIng.map((i) => [i.id, i]));
const catRec = new Set(RECIPES.map((r) => r.id));
const catNames = new Set(RECIPES.map((r) => norm(r.name)));
const candIds = new Set(CANDS.map((r) => r?.id));
const seenIds = new Set(), seenNames = new Set();
const checkLine = (rid, l, where) => {
  if (!ingById[l?.ingredientId]) err(rid, `${where}: ingrediente inexistente ${l?.ingredientId}`);
  if (!(typeof l?.amount === "number" && l.amount > 0)) err(rid, `${where}: cantidad inválida (${l?.ingredientId})`);
  if (!UNITS.has(l?.unit)) err(rid, `${where}: unidad inválida ${l?.unit}`);
};
for (const r of CANDS) {
  const id = r?.id ?? "(sin id)";
  if (!r || typeof r !== "object") { err(id, "elemento no es objeto"); continue; }
  if (!ID_RE.test(r?.id ?? "")) err(id, "id inválido");
  if (catRec.has(r.id)) err(id, "el id ya existe en el catálogo");
  if (seenIds.has(r.id)) err(id, "id duplicado entre candidatas");
  seenIds.add(r.id);
  const nn = norm(r.name);
  if (!nn) err(id, "sin nombre");
  if (catNames.has(nn)) err(id, "el nombre ya existe en el catálogo");
  if (seenNames.has(nn)) err(id, "nombre duplicado entre candidatas");
  seenNames.add(nn);
  if (!SOURCES.has(r.source)) err(id, `source inválido: ${r.source}`);
  if (r.validation !== "verified") err(id, "validation debe ser verified");
  if (r.image?.src !== `assets/cocktails/${r.id}.webp` || r.image?.thumb !== `assets/cocktails/${r.id}-256.webp` || !r.image?.alt || r.image?.style !== "colored-pencil") err(id, "image inválida");
  if (!Array.isArray(r.collections) || r.collections.some((c) => !COLS.has(c))) err(id, "colección inexistente");
  if (!FAMILIES.has(r.family)) err(id, `familia inválida: ${r.family}`);
  if (!BASES.has(r.baseSpirit)) err(id, `baseSpirit inválido: ${r.baseSpirit}`);
  if (r.parentId && !catRec.has(r.parentId) && !candIds.has(r.parentId)) err(id, `parentId inexistente: ${r.parentId}`);
  if (!Array.isArray(r.ingredients) || r.ingredients.length === 0) err(id, "sin ingredientes");
  for (const l of r.ingredients ?? []) {
    checkLine(id, l, "línea");
    if (!ROLES.has(l?.role)) err(id, `rol inválido ${l?.role}`);
    for (const a of l?.alternatives ?? []) checkLine(id, a, "alternativa");
  }
  if (!METHODS.has(r.method)) err(id, `método inválido ${r.method}`);
  if (!ICE.has(r.ice?.serve)) err(id, `hielo inválido ${r.ice?.serve}`);
  if (!r.glass || !r.garnish) err(id, "falta vaso o garnish");
  if (!Array.isArray(r.profile) || r.profile.length === 0 || r.profile.some((t) => !TAGS.has(t))) err(id, "perfil inválido");
  if (![1, 2, 3].includes(r.difficulty)) err(id, "difficulty fuera de 1 a 3");
  if (!Array.isArray(r.references) || r.references.length === 0 || r.references.some((x) => !x?.label || !/^https:\/\//.test(x?.url ?? ""))) err(id, "referencias inválidas");
  if ((r.specNote ?? "").length > 300) err(id, "specNote supera 300 caracteres");
  if ((r.origin?.text ?? "").length > 300) err(id, "origin.text supera 300 caracteres");
  if (/cucharita/i.test(JSON.stringify(r))) err(id, "diminutivo: usar cuchara de bar");
  if (!(Number.isInteger(r.review?.sourcesCompared) && r.review.sourcesCompared >= 1)) err(id, "review.sourcesCompared inválido");
}

// Disponibilidad con el inventario inicial del catálogo (motor de la app)
const inv = initialInventory(allIng);
const fit = { hoy: 0, falta1: 0, falta2: 0, falta3mas: 0 };
for (const r of CANDS.filter((x) => x && typeof x === "object")) {
  try {
    const n = evaluateRecipe(r, inv, ingById).missingCount;
    const k = n === 0 ? "hoy" : n === 1 ? "falta1" : n === 2 ? "falta2" : "falta3mas";
    fit[k]++;
  } catch (e) { err(r?.id ?? "(sin id)", "el motor no pudo evaluarla: " + e.message); }
}
console.log(`candidatas=${CANDS.length} ingredientes_nuevos=${NEWING.length} errores=${errors.length} hoy=${fit.hoy} falta1=${fit.falta1} falta2=${fit.falta2} falta3mas=${fit.falta3mas}`);
errors.forEach((e) => console.log(e));
process.exit(errors.length ? 1 : 0);
```

### 8.3 `50_sonda_tabla_validacion.mjs` (50 líneas)

Genera la tabla de validación, ordenada por disponibilidad, familia y nombre. Las cantidades van en la unidad de la fuente, con su conversión práctica a la otra unidad, usando los conversores de la app. Marca "depende de <id>" cuando el `parentId` apunta a otra candidata. No tiene rama de detención propia: su verificación es el conteo de T3, paso 4.

```js
// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Genera la tabla de validación para Tomás desde las candidatas (nunca se escribe a mano).
// Uso, desde la raíz del repo:
//   node <EXPEDIENTE>/anexos/50_sonda_tabla_validacion.mjs <candidatas.json> <ingredientes_nuevos.json> > <salida.md>
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const imp = (rel) => import(pathToFileURL(join(root, rel)).href);
const [candPath, ingPath] = process.argv.slice(2);
if (!candPath || !ingPath) { console.error("uso: node <sonda> <candidatas.json> <ingredientes_nuevos.json>"); process.exit(2); }
const CANDS = JSON.parse(readFileSync(candPath, "utf8"));
const NEWING = JSON.parse(readFileSync(ingPath, "utf8"));
const { INGREDIENTS } = await imp("data/ingredients.js");
const { practicalAmount, formatAmount, VOLUME_UNITS } = await imp("js/units.js");
const { evaluateRecipe, initialInventory } = await imp("js/engine/matching.js");
const ingById = Object.fromEntries([...INGREDIENTS, ...NEWING].map((i) => [i.id, i]));
const inv = initialInventory([...INGREDIENTS, ...NEWING]);
const candIds = new Set(CANDS.map((r) => r.id));
// Disponibilidad con el motor de la app (cuenta sustitutos y alternativas como disponibles).
const fitOf = (r) => { const n = evaluateRecipe(r, inv, ingById).missingCount; return n === 0 ? "now" : n >= 3 ? "3+" : String(n); };

const SOURCE = { classic: "clásico", riff: "riff", author: "autor", personal: "personal" };
const FIT = { now: "hoy", "1": "falta 1", "2": "faltan 2", "3+": "faltan 3 o más" };
const ORDER = { now: 0, "1": 1, "2": 2, "3+": 3 };
const METHOD = { stir: "stir", shake: "shake", build: "build", blend: "licuado" };
const ICE = { none: "sin hielo", cubes: "cubos", "large-cube": "cubo grande", crushed: "picado" };
const cell = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
const qty = (l) => {
  const base = formatAmount({ amount: l.amount, unit: l.unit }, { fractions: false });
  if (!VOLUME_UNITS.has(l.unit)) return base;
  const other = practicalAmount(l.amount, l.unit, l.unit === "ml" ? "oz" : "ml");
  return `${base} (${formatAmount(other)})`;
};
const line = (l) => `${ingById[l.ingredientId]?.name ?? l.ingredientId} ${qty(l)}${l.top ? ", completa el vaso" : ""}${l.optional ? ", opcional" : ""}`;

const rows = CANDS.map((r) => ({ ...r, fit: fitOf(r) })).sort((a, b) => ORDER[a.fit] - ORDER[b.fit] || (a.family ?? "").localeCompare(b.family ?? "", "es") || (a.name ?? "").localeCompare(b.name ?? "", "es"));
const out = [];
out.push(`# Candidatas al almanaque: tabla de validación`, ``, `Generada por \`50_sonda_tabla_validacion.mjs\` desde \`50_candidatas.json\` (${CANDS.length} candidatas, ${NEWING.length} ingredientes nuevos). Orden: disponibilidad con el inventario inicial, familia, nombre.`, ``);
out.push(`| # | Receta | id | Tipo | Familia | Disponibilidad | Spec | Método · hielo · vaso · garnish | Referencias | Discrepancias entre fuentes |`, `|---|---|---|---|---|---|---|---|---|---|`);
rows.forEach((r, i) => {
  const spec = r.ingredients.map(line).join(" · ");
  const prep = [METHOD[r.method] ?? r.method, ICE[r.ice?.serve] ?? r.ice?.serve, r.glass, r.garnish].join(" · ");
  const refs = r.references.map((x) => `[${x.label}](${x.url})`).join(", ");
  out.push(`| ${i + 1} | ${cell(r.name)} | \`${r.id}\` | ${SOURCE[r.source] ?? r.source} | ${cell(r.family)} | ${FIT[r.fit]} | ${cell(spec)} | ${cell(prep)} | ${cell(refs)} | ${cell(r.review?.discrepancies ?? "ninguna")}${r.parentId && candIds.has(r.parentId) ? ` (depende de ${r.parentId})` : ""} |`);
});
out.push(``, `## Ingredientes nuevos`, ``, `| id | Nombre | Categoría | ABV | Marcas de referencia |`, `|---|---|---|---|---|`);
for (const n of NEWING) out.push(`| \`${n.id}\` | ${cell(n.name)} | ${n.category} | ${n.abv} | ${cell((n.brands ?? []).join(", ") || "ninguna")} |`);
console.log(out.join("\n"));
```

### 8.4 `50_sonda_cruce_catalogo.mjs` (29 líneas)

Cruza nombres contra el catálogo por nombre normalizado y por id. Usa la misma normalización que 8.2: sin tildes, minúsculas, sin paréntesis, sin artículo inicial y con apóstrofos rectos. Compara la clave sin espacios ni guiones ("Southside" = "South Side"). Marca "revisar" cuando un nombre del catálogo empieza con el nombre buscado ("Kir" frente a "Kir Royale").

```js
// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Cruza una lista de nombres (uno por línea) contra el catálogo, por nombre normalizado y por id.
// Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_sonda_cruce_catalogo.mjs <nombres.txt>
// Salida: una línea "nombre | sí | <id>", "nombre | revisar | <id>" o "nombre | no |" por nombre, y al final "nombres=N si=a revisar=b no=c".
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const imp = (rel) => import(pathToFileURL(join(process.cwd(), rel)).href);
const [listPath] = process.argv.slice(2);
if (!listPath) { console.log("uso: node <sonda> <nombres.txt>"); process.exit(2); }
const { RECIPES } = await imp("data/recipes.js");
const { normalizeText } = await imp("js/util.js");
// Misma normalización que 50_sonda_validar_candidatas.mjs.
const norm = (t) => normalizeText(String(t ?? "").replace(/[‘’]/g, "'").replace(/\([^)]*\)/g, " ")).replace(/^(the|el|la|los|las)\s+/, "").replace(/\s+/g, " ").trim();
const slug = (t) => norm(t).replace(/['.#&]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const key = (t) => norm(t).replace(/[\s-]+/g, "");
const cat = RECIPES.map((r) => ({ id: r.id, n: norm(r.name), k: key(r.name) }));
const names = readFileSync(listPath, "utf8").split("\n").map((x) => x.trim()).filter(Boolean);
const c = { si: 0, revisar: 0, no: 0 };
for (const name of names) {
  const n = norm(name), s = slug(name);
  const exact = cat.find((r) => r.k === key(name) || r.id === s);
  const near = exact ? null : cat.find((r) => r.n.startsWith(n + " ") || n.startsWith(r.n + " ") || r.id.startsWith(s + "-"));
  const v = exact ? "sí" : near ? "revisar" : "no";
  c[v === "sí" ? "si" : v]++;
  console.log(`${name} | ${v} | ${(exact ?? near)?.id ?? ""}`);
}
console.log(`nombres=${names.length} si=${c.si} revisar=${c.revisar} no=${c.no}`);
```

### 8.5 Casos de calibración (se escriben en `$TMPDIR`, fuera del árbol)

`cal_bueno.json`:

```json
[{"id": "americano-perfecto", "name": "Prueba Uno", "family": "Highball", "source": "classic", "validation": "verified", "image": {"src": "assets/cocktails/americano-perfecto.webp", "thumb": "assets/cocktails/americano-perfecto-256.webp", "alt": "Ilustración de Prueba Uno", "artist": "barra de autor", "style": "colored-pencil"}, "collections": ["low-abv"], "baseSpirit": "bitter", "ingredients": [{"ingredientId": "campari", "amount": 30, "unit": "ml", "role": "base"}, {"ingredientId": "licor-x", "amount": 10, "unit": "ml", "role": "modifier"}, {"ingredientId": "soda", "amount": 60, "unit": "ml", "role": "mixer", "top": true}], "method": "build", "ice": {"serve": "cubes"}, "glass": "Highball", "garnish": "Rodaja de naranja", "profile": ["highball", "bitter"], "difficulty": 1, "references": [{"label": "IBA", "url": "https://iba-world.com/x/"}], "review": {"iba": false, "sourcesCompared": 2, "discrepancies": "ninguna", "newIngredients": ["licor-x"]}}]
```

`cal_ing_bueno.json`:

```json
[{"id":"licor-x","name":"Licor de prueba","category":"modifier","spiritFamily":"liqueur","abv":20,"aliases":[],"substitutes":[],"inInitialInventory":false,"brands":["Marca"]}]
```

`cal_malo.json`:

```json
[{"id": "americano-perfecto", "name": "Prueba Uno", "family": "Coctel", "source": "classic", "validation": "verified", "image": {"src": "assets/cocktails/americano-perfecto.webp", "thumb": "assets/cocktails/americano-perfecto-256.webp", "alt": "Ilustración de Prueba Uno", "artist": "barra de autor", "style": "colored-pencil"}, "collections": ["low-abv"], "baseSpirit": "bitter", "ingredients": [{"ingredientId": "campari-falso", "amount": 30, "unit": "ml", "role": "base"}, {"ingredientId": "licor-x", "amount": 10, "unit": "ml", "role": "modifier"}, {"ingredientId": "soda", "amount": 60, "unit": "ml", "role": "mixer", "top": true}], "method": "build", "ice": {"serve": "rocas"}, "glass": "Highball", "garnish": "Rodaja de naranja", "profile": ["highball", "bitter"], "difficulty": 1, "references": [{"label": "IBA", "url": "https://iba-world.com/x/"}], "review": {"iba": false, "sourcesCompared": 2, "discrepancies": "ninguna", "newIngredients": ["licor-x"]}}, {"id": "vesper-iba", "name": "Vesper Martini (IBA)", "family": "Martini", "source": "classic", "validation": "verified", "image": {"src": "assets/cocktails/vesper-iba.webp", "thumb": "assets/cocktails/vesper-iba-256.webp", "alt": "Ilustración de Vesper Martini (IBA)", "artist": "barra de autor", "style": "colored-pencil"}, "collections": ["low-abv"], "baseSpirit": "bitter", "ingredients": [{"ingredientId": "campari", "amount": 30, "unit": "ml", "role": "base"}, {"ingredientId": "licor-x", "amount": 10, "unit": "ml", "role": "modifier"}, {"ingredientId": "soda", "amount": 60, "unit": "ml", "role": "mixer", "top": true}], "method": "build", "ice": {"serve": "none"}, "glass": "Highball", "garnish": "Rodaja de naranja", "profile": ["highball", "bitter"], "difficulty": 1, "references": [{"label": "IBA", "url": "https://iba-world.com/x/"}], "review": {"iba": false, "sourcesCompared": 2, "discrepancies": "ninguna", "newIngredients": ["licor-x"]}}]
```

`cal_ing_malo.json`:

```json
[{"id":"licor-x","name":"Licor Marca","category":"modifier","abv":20,"aliases":[],"substitutes":[],"inInitialInventory":false,"brands":["Marca"]}]
```

`nombres_cal.txt`:

```text
Negroni
Tuxedo
Vesper
Pisco Sour
Dark ’n’ Stormy
Corpse Reviver #2
Southside
Kir
The Pisco Sour (IBA)
```

Salida esperada del caso malo:

```text
candidatas=2 ingredientes_nuevos=1 errores=6 hoy=0 falta1=1 falta2=1 falta3mas=0
ERROR licor-x: falta spiritFamily
ERROR licor-x: el nombre contiene la marca Marca
ERROR americano-perfecto: familia inválida: Coctel
ERROR americano-perfecto: línea: ingrediente inexistente campari-falso
ERROR americano-perfecto: hielo inválido rocas
ERROR vesper-iba: el nombre ya existe en el catálogo
```

Salida esperada del cruce:

```text
Negroni | sí | negroni
Tuxedo | no | 
Vesper | sí | vesper
Pisco Sour | sí | pisco-sour
Dark ’n’ Stormy | sí | dark-n-stormy
Corpse Reviver #2 | sí | corpse-reviver-2
Southside | sí | south-side
Kir | revisar | kir-royale
The Pisco Sour (IBA) | sí | pisco-sour
nombres=9 si=7 revisar=1 no=1
```

## 9. FASE R: auditoría y reparación (penúltima, obligatoria)

Corre siempre, después de la última tarea (incluidas las congeladas) y antes de FASE L, salvo que la sesión se haya detenido antes del commit del encargo (regla 1). Regla de oro: **la reparación cambia el trabajo, nunca el criterio, la tolerancia, el valor esperado ni la meta**.

1. **Inventario de afirmaciones auditables.**
   - Se deriva del log, no de la memoria: cada línea `obtenido:` y cada cifra de las secciones por fase, cada 🔒 con su comando y el alcance global.
   - Se numera (`R-01`, `R-02`, ...) y se anexa al log **antes** de auditar.
   - Incluye una muestra de `m = min(15, N)` candidatas sin repetición, con N = candidatas en `50_candidatas.json`: desde la posición `parseInt(hash_inicial, 16) % N`, las `m` siguientes en orden circular.
   - Con N = 0 no hay muestra.
2. **Re-derivación independiente:** cada afirmación se re-deriva con un comando distinto del que la produjo.
   - La muestra la audita un panel de 3 subagentes Opus de lectura, con ⌈m/3⌉ candidatas cada uno. Con m < 3, una candidata por auditor; sobran auditores.
   - Cada auditor recibe solo la ficha de la candidata (del JSON) y su URL principal, no el razonamiento ni los retornos de T2.
   - Devuelve, por candidata: si cantidades, método, hielo, vaso y garnish coinciden con la página, y cada diferencia con la línea de la página.
   - El panel verifica además, sobre la muestra, las reglas 4.5 a 4.8 (coherencia, marcas, texto propio y clasificación), que la sonda no mide.
3. **Invariantes 🔒:** el comando de cada uno (sección 5), PASA o FALLA, con salida literal.
4. **Chequeo global de alcance:**
   - `git diff --name-only <hash_inicial>..HEAD` ⊆ la unión de los ALCANCE.
   - `git status --porcelain --untracked-files=all | grep -v -e '^?? <EXPEDIENTE>/50_log.md$' -e '^?? <EXPEDIENTE>/anexos/'`, juzgado por su salida, que debe ser vacía (el código 1 de `grep -v` sin coincidencias es el resultado correcto).
   - md5 de `<EXPEDIENTE>/50_encargo.md` igual a `encargo_md5`; si no, BLOQUEA.
5. **Regresión completa:** `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs`, con `esperado: pruebas=83 fallas=0`.
6. **Control positivo:**
   - A uno de los tres auditores se le entrega además una copia (en `$TMPDIR`) de una ficha de la muestra con una cantidad alterada a propósito, sin decirle cuál. La auditoría vale solo si la marca.
   - Con N = 0, el control positivo es el caso malo de la sonda de validación (8.5).
7. **Veredicto por hallazgo:**
   - **BLOQUEA:** un 🔒 en FALLA, datos alterados fuera del expediente, alcance violado o historia divergente. No se repara: se congela la tarea de origen, se registra como duda con pregunta cerrada y, si compromete el repositorio completo, se detiene la sesión y se pasa a FASE L.
   - **REPARA:** un defecto del propio trabajo dentro del ALCANCE, con verificación calibrada disponible (por ejemplo, una cantidad distinta de la página: se corrige el JSON y se regenera la tabla con la sonda).
   - **ADVIERTE:** una discrepancia sin efecto sobre la meta, o una página que cambió o no carga.
   - Sin hallazgos, "0 hallazgos" se declara junto con el control positivo, o no se declara.
8. **Ciclo de reparación (máximo 2 ciclos).** Por cada REPARA:
   1. Causa raíz.
   2. Arreglo quirúrgico dentro del ALCANCE.
   3. Re-verificación con el mismo chequeo y con uno distinto (la sonda de validación y la regeneración de la tabla).
   4. Regresión.
   5. Commit: `fix(auditoria): R-NN <hallazgo>` solo si toca archivos versionados; aquí todo vive en `anexos/`, así que "sin commit: viaja en docs(log)".
   6. Fila en la tabla.

   Cerrado el ciclo, se repiten los pasos 2 a 5 sobre lo tocado. Un hallazgo que sobrevive al segundo ciclo se congela y se registra como pendiente.
9. **Prohibiciones:**
   - Ajustar un criterio, una tolerancia o un valor esperado.
   - Ampliar un ALCANCE.
   - Tocar un 🔒.
   - Borrar o editar evidencia ya escrita en el log.
   - Reparar un BLOQUEA.
   - Delegar una reparación sin verificarla.
10. **Salida:**
    - Tabla `id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación` en el log.
    - Veredicto global, que va al bloque J: `APROBADO`, `APROBADO CON ADVERTENCIAS`, `OBSERVADO` o `BLOQUEADO`.

## 10. FASE L: cierre del log (última, obligatoria)

Corre siempre, también con tareas congeladas, con FASE R en `BLOQUEADO` o con la sesión detenida. FASE L no lleva sección `###`: su contenido es `## Cierre`.

1. **Estado del árbol:** `git status --porcelain --untracked-files=all | grep -v -e '^?? <EXPEDIENTE>/50_log.md$' -e '^?? <EXPEDIENTE>/anexos/'`, juzgado por su salida, que debe ser vacía. Otra cosa se anota en `## Cierre` y no se limpia.
2. **Cierre del log (10.2):** se anexa `## Cierre`. Las secciones por fase no se reescriben.
3. **Bloque J (10.1):** se rellena desde el detalle (hashes de `git log`, conteos de la tabla de auditoría), nunca de memoria.
4. **Ficha (10.4):** `fin` con `date -Iseconds` y `hash_final` con `git rev-parse --short HEAD`. Las demás claves se copian del detalle; ninguna queda `null`, y lo que no se puede medir se escribe `no_medible`.
5. **Validación de la ficha.** Si H8 dio "existe", corre `Rscript "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" --repo=. --validar=<EXPEDIENTE>/50_log.md`, con `esperado: código 0`.
   - Con código 1, corrige desde el detalle y valida otra vez (1 reintento).
   - Si el script falta, la variable no está definida o da código 2, escribe `ficha: no validada (<causa>)` en `## Cierre` y sigue.
6. **Grep de privacidad:**
   - Comando: `bash -c "grep -rnE '[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]' <EXPEDIENTE>/50_log.md <EXPEDIENTE>/anexos; echo codigo=\$?"`, con `esperado: codigo=1`.
   - Con coincidencias, primero se listan, sin tocar nada.
   - Una coincidencia dentro de una URL de referencia se registra como falso positivo y no se toca.
   - Cualquier otra se reemplaza por un conteo antes del commit, y se declara.
7. **Verificación del archivo** (exenta de pre-registro):
   - `ls -l <LOG> && wc -l <LOG>`.
   - `head -1 <LOG>` = `---`.
   - El archivo termina en salto de línea: `[ "$(tail -c 1 <LOG> | wc -l)" -eq 1 ]`.
   - `grep -c '^### FASE' <LOG>` = 5, por los cinco títulos fijos de 6.0.
   - `grep -c '^esperado:' <LOG>` = `grep -c '^obtenido:' <LOG>`.
   - `grep -c '^## J' <LOG>` = 1.
   - Lo que falte se anexa en `## Cierre` como `- faltante: <FASE o línea>`.
8. **Índice y commit:**
   - `git add --` del log y de cada archivo de `anexos/`.
   - Si H8 dio "existe": `Rscript "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" --repo=. --escribir`, y `git add -- 50_documentacion/encargos/50_indice_encargos.md` si cambió o es nuevo.
   - `git diff --cached --name-only` igual a esa lista.
   - `git commit -m "docs(log): almanaque_busqueda_bibliografica" -- <lista>`.
   - Sin push.
9. **Estado de cierre:** qué quedó commiteado, qué no se publica (el push es de Tomás) y el hash de `docs(log)` (`git log -1 --format=%h`).

### 10.1 Bloque J (quince campos, una línea cada uno)

```markdown
## J. Juicio
- Meta y resultado: <qué se pidió> → <cumplida | parcial | no cumplida>.
- Estado por tarea: T1 <estado> · T2 <estado> · T3 <estado>.
- Commits: <N> en <hash_inicial>..<hash_final>, de los cuales <k> fix(auditoria).
- Auditoría (FASE R): <veredicto>; hallazgos B/R/A = <b>/<r>/<a>; reparados <n>; abiertos <m> (<ids>).
- Auditoría de redacción: nivel 2 (puntaje 2); rondas <r>; BLOQUEA/CORREGIR/MENOR = <b>/<c>/<m>; MENOR abiertos <k>.
- Invariantes: <n>/4 PASA; FALLA: <nombres o ninguno>.
- Cifras críticas: <data/recipes.js intacto (md5) | alterado>; candidatas <N>, ingredientes nuevos <M>, hoy/falta1/falta2/falta3mas (sonda).
- Decisiones autónomas de mayor riesgo: hasta 3, con la alternativa descartada.
- Desviaciones respecto del encargo: <dónde | ninguna>.
- Calidad del encargo: <N> defectos (<tipos>); escapo_a: <capa o revisor> | ninguno.
- Dudas abiertas: <N>; las 3 más bloqueantes con su pregunta cerrada.
- Errores propios: <N> registrados.
- Qué debe verificar el revisor por sí mismo: <lo que esta sesión no pudo medir con independencia>.
- No publicado / queda al usuario: push de los commits; validación de las candidatas por Tomás.
- Ejecución: modo de sesión <xhigh | ultracode>; subagentes <N> (Opus <k> de 12 declarados; intermedios <j>); duración <hh:mm>; compactaciones de contexto <n>.
```

### 10.2 Registro por fase y cierre

**Cada sección `### FASE`** lleva estos rótulos, con "ninguno" cuando no aplica:

- Estado.
- Commits.
- Cambios sustantivos.
- Verificación (el comando, y las líneas `esperado:` y `obtenido:` sin viñeta ni sangría).
- Alcance.
- Regresión.
- Subagentes: rol, modelo, esfuerzo, qué devolvió, con qué lo verificó el orquestador y la cuenta de Opus.
- Bugs.
- Decisiones autónomas.
- Errores propios.
- Defectos del encargo.
- Fricciones de entorno.
- Intervenciones humanas.
- Dudas, con pregunta cerrada.

**`## Cierre`** trae:

1. Resumen.
2. Inventario de commits (`git log <hash_inicial>..HEAD --oneline`).
3. Tabla de auditoría.
4. Invariantes.
5. Decisiones del usuario.
6. Cifras críticas.
7. Dudas (`- duda: `).
8. Errores propios (`- error propio: `).
9. Notas para el revisor.
10. Estado de cierre.
11. Calidad del encargo: tabla `| tipo | cita del encargo | que_ocurrio | que_debio_decir | escapo_a |`, o `ninguno`.
12. Fricciones (`- friccion: `).
13. Intervenciones y tiempos (`- intervencion: `).

Una salida de más de 30 líneas va a `anexos/50_<fase>_<qué>.txt`, y el log cita la ruta y su md5.

### 10.3 Encabezado del log (FASE 0)

- Meta en una línea, fecha, repo y rama.
- `EXPEDIENTE:` y `ORIGEN:`.
- ENTORNO.
- `EJECUCIÓN:` declarada y modo real de la sesión.
- `AUDITORÍA DE REDACCIÓN:`.
- Grafo: T1 → T2 → T3, con FASE R y FASE L fuera del grafo.
- Plan de concurrencia.
- Topes: 3 intentos, 2 ciclos, 1 reintento.

### 10.4 Ficha (YAML al inicio del log)

```yaml
---
expediente: 50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica
repo: <último segmento de git remote get-url origin, sin .git>
encargo_md5: null
origen: ninguno
inicio: <date -Iseconds>
fin: null
hash_inicial: null
hash_final: null
auditoria_redaccion: {nivel: null, puntaje: null, rondas: null, bloquea: null, corregir: null, menor: null, menor_abiertos: null, completa: null}
resultado_meta: null
tareas: {completadas: null, congeladas: null, no_ejecutadas: null}
fase_r: {veredicto: null, bloquea: null, repara: null, advierte: null, reparados: null}
invariantes: {pasa: null, total: null}
errores_propios: null
defectos_encargo: null
fricciones_entorno: null
dudas_abiertas: null
intervenciones_humanas: null
compactaciones_contexto: {n: null, fases: null}
subagentes: {opus: null, intermedios: null}
push: null
---
```

Van entre comillas los hashes, `encargo_md5`, `push` (`"no"`), `completa` y `fase_r.veredicto`.

## 11. Reporte final

- **Primera línea:** la salida literal de `ls -l <EXPEDIENTE>/50_log.md && wc -l <EXPEDIENTE>/50_log.md`, y el hash de `docs(log)`.
- **Después:** el bloque J, copiado tal cual del log.
- **Luego:**
  - Los hashes.
  - La primera línea de `50_t3_sonda.txt`.
  - El conteo por grupo.
  - Los nombres sin spec.
  - Lo que falló o sorprendió; si nada, se dice.
- **Última línea, literal:**

```text
→ Sesión redactora: lee completo `50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/50_log.md` (commit docs(log) <hash>, <N> líneas) antes de evaluar. Este reporte es un resumen y no reemplaza al log.
```

## Anexo de auditoría de redacción

- Nivel: 2 (puntaje 2: C1; según puntaje. C8 no aplica: el encargo no toca código de la app ni de un pipeline).
- Rondas: 3 de 3.
  - Ronda 1: revisores de conformidad y técnico.
  - Ronda 2: revisor nuevo.
  - Ronda 3: revisor nuevo. Se usó porque la ronda 2 dejó CORREGIR.
- Ronda 1: BLOQUEA 5 · CORREGIR 24 · MENOR 10.
  - Sin deduplicar entre revisores.
  - Conformidad: A1-A4, C1-C10, M1-M5.
  - Técnico: T-A1, T-A2 a T-A15, T-A16 a T-A20.
  - Los principales: autorizaciones faltantes (`node -e`, `/tmp`, `Rscript`, `git fetch`); tope de 150 objetivos sin rama; cruce de nombres que no veía "Vesper Martini" ni "Pisco Sour (IBA)"; sonda sin validar `family` ni `baseSpirit`; siembra de `inventoryFit` que fallaba por diseño.
- Ronda 2: BLOQUEA 0 · CORREGIR 4 · MENOR 7 (N1-N11).
  - Calibraciones que ningún paso ordenaba.
  - La regla 4 frente a T1.
  - La calibración del cruce sin la rama "revisar".
  - El `node -e` de T2 sin autorizar.
- Ronda 3: BLOQUEA 0 · CORREGIR 3 · MENOR 5 (D1-D8).
  - Regla 5 frente a `no_medible`.
  - Ramas de calibración incompletas.
  - Cálculo de la muestra sin comando autorizado.
  - Todos se corrigieron después de la ronda 3. Como el tope es de 3 rondas, la verificación de esas correcciones la hizo el redactor en la capa 1: búsqueda de cada texto corregido y corrida del comando de H3 y del grep de RUT sobre copias.
- Abiertos: BLOQUEA 0 · CORREGIR 0 · MENOR 0.
- MENOR abiertos: ninguno.
- Límite declarado:
  - `md5 -q` (macOS) no se simuló: los revisores corrieron en Linux con `md5sum`. Se mide en FASE 0, paso 8.
  - La carga de los tres sitios se mide en FASE 0, paso 12.
  - La simulación corrió con node v22.22; la versión de la Mac se mide en H3.
- Condición de la sesión: completa (subagentes y carpeta conectada).
