# Encargo: ilustraciones del almanaque e íconos de la PWA (barra de autor)

Modo autónomo, todo en este turno. Protocolo `encargo_autonomo_claude_code_v1.md` (v1.7). FASE R y FASE L están transcritas en las secciones 9 y 10, y los pasos comunes de cada fase en la sección 6.0: el encargo no remite a otro documento para ejecutarse.

## 1. Encabezado de contrato

- **META:** dejar ilustrada cada receta del catálogo de barra de autor en el estilo aprobado (SVG fuente y WebP 512 y 256 px), corregir las tres ilustraciones que ya no coinciden con su spec, derivar los íconos de la PWA de una ilustración del set y dejar todo en el precache offline con una caché nueva.
- **PENDIENTES DE ORIGEN** (fuente: `PLAN.md` líneas 111 a 115, §7, y línea 27, D20, en `a88cbd0`, leídas con `grep -n` en la sesión redactora; ruta acordada con Tomás el 2026-10-14): P2 (ilustraciones de las recetas sin SVG propio) y P6 (íconos PWA definitivos).
- **PENDIENTES EXCLUIDOS, con su razón:**
  - Push de `main`: acto del titular (Tomás hace el push).
  - P5 (proporción del jarabe y graduaciones supuestas): exige leer las etiquetas de las botellas de Tomás; premisa no medible desde el repo.
  - P3 (márgenes en el iPhone real): exige una captura del teléfono; premisa no medible.
  - P4 (encaje en la gobernanza): decisión estratégica del titular.
  - Custom cocktails (`data/recetas-propias.js`): en pausa por decisión de Tomás (D20).
  - Actualización de `PLAN.md`, `CLAUDE.md` y `README.md`, y cierre de sesión: los hace la sesión redactora después de evaluar el log.
- **EXPEDIENTE:** `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque` · **ORIGEN:** ninguno.
- **AUDITORÍA DE REDACCIÓN:** nivel 2 (puntaje 3: C6, C7, C8); anexo al final.
- **EJECUCIÓN:** esfuerzo `ultracode`; orquestador `claude-opus-5-5` (la sesión); subagentes con tope de 5 simultáneos (de ellos 3 o menos en Opus), todos en esfuerzo `xhigh`; total Opus del encargo 15 o menos (9 de escritura en T2, hasta 3 reintentos de T2 y 3 de lectura en el panel de FASE R).
  - T2 son nueve lotes de escritura independientes, con ALCANCE disjunto (un archivo SVG por receta) y base común ya versionada en `HEAD` (las plantillas y referencias de 4.1 y 4.3): protocolo, 2.12, cuarta fila.
  - T1, T3, T4 y T5 escriben en serie y las hace el orquestador, sin subagentes. No se parte el encargo (protocolo, 2.12, mezcla de formas) porque las tareas en serie son cortas y dependen de T2: partirlo obligaría a una segunda sesión solo para convertir y precachear.
  - Llegar a 15 Opus congela la tarea en curso; el panel de FASE R no se repite en los ciclos de reparación (las reparaciones las re-verifica el orquestador).
- **Plan de concurrencia:**
  - T1: el orquestador.
  - T2: ola 1 lotes 1 a 3 · ola 2 lotes 4 a 6 · ola 3 lotes 7 a 9; 3 subagentes Opus de escritura por ola, uno por lote. La ola k+1 se lanza solo después de verificar y commitear (o congelar) todos los lotes de la ola k: nunca olas solapadas.
  - T3, T4 y T5: el orquestador, en ese orden.
  - FASE R: panel de 3 subagentes Opus de lectura, una sola ola.
- **Topes de esfuerzo:**
  1. **3 intentos por bug:** la corrida inicial y hasta 3 arreglos. Si el tercer arreglo falla, la tarea se congela con la evidencia de los tres intentos, y la cadena sigue.
  2. **2 ciclos de reparación en FASE R.** Un hallazgo que sobrevive al segundo ciclo va al log como pendiente.
  3. **1 reintento por comando** que falla por causa transitoria (lock, tiempo). Al segundo fallo se registra como hallazgo.
- **Reglas canónicas heredadas:**
  - En los comandos, rutas completas desde la raíz del repositorio; en el código R, `here::here()` y nunca rutas absolutas.
  - El stack de la app es JavaScript sin dependencias; los scripts persistentes de mantenimiento van en R (`CLAUDE.md`).
  - Textos en español: sin mayúsculas sostenidas (salvo siglas), sin diminutivos; la marca es "barra de autor", en minúsculas.
  - Autor de los commits: `tomgc <10123542+tomgc@users.noreply.github.com>` (la configuración local del repo; no se cambia).
  - **Desviación declarada (protocolo, 2.6, cifras sobre datos en R):** los conteos sobre el catálogo y el precache se hacen con `node`, mediante las sondas `.mjs` de la sección 8, porque los datos son módulos ES de la app, que R no evalúa. Los chequeos de SVG e íconos se hacen en R.
- **Regla de detención (lista medible):**
  1. Si `git status --porcelain --untracked-files=all` en FASE 0 difiere de lo esperado (H1), detén la sesión. FASE R no corre. FASE L commitea solo el log, con `hash_inicial: no_medible`, y el encargo queda sin versionar.
  2. Si `a88cbd0` no es ancestro de `HEAD` (H2), detén la sesión. FASE R corre sin panel y FASE L commitea el log.
  3. Si un md5 de H4 difiere, detén la sesión: el repo cambió desde la redacción.
  4. Si node no importa `data/recipes.js` (H3), detén la sesión: ninguna sonda `.mjs` corre.
  5. Si la sonda de pruebas no da `pruebas=87 fallas=0` (H5), detén la sesión.
  6. Si en H6 falta `here` o `rsvg`, detén la sesión: la sonda de SVG no corre y ningún dibujo es verificable. Si falta `webp`, congela T3 (y T5 por grafo). Si falta `magick`, congela T3 y T4 (y T5 por grafo). T1 y T2 siguen.
  - En las reglas 2 a 6, cuando detienen la sesión, FASE R corre sin panel sobre lo que haya y FASE L commitea el log.
  7. Si la sonda de lotes (H7) no da la línea esperada, congela T2 y, por grafo, T3 y T5.
  8. Si una de las tres etiquetas de H9 no aparece, congela T1 y, por grafo, T3, T4 y T5: la premisa de que esos tres SVG están desactualizados falló.
  9. Si un lote de T2 escribe una ruta fuera de su lote, ese lote se congela (sus archivos no se commitean y quedan como residuo); los demás lotes siguen, y T3 y T5 quedan congeladas por grafo. Una ruta que falta no es esta regla: es un error de la sonda del lote (T2, paso 3).
  - **Residuo.** Al congelar cualquier tarea o lote, sus archivos modificados o sin seguimiento se listan en `<EXPEDIENTE>/anexos/50_residuo.txt`, una ruta desde la raíz por línea, sin prefijo de estado y con salto de línea final (escritas con `printf '%s\n' <rutas> >> <EXPEDIENTE>/anexos/50_residuo.txt`; se agrega, no se reescribe) y quedan excluidos de los chequeos de alcance y de árbol posteriores. No se limpian ni se revierten.
  10. **Cláusula residual:** cualquier estado, conteo o resultado no enumerado en este encargo congela ESTA tarea, se registra como duda (10.2, rótulo Dudas) y se sigue con la próxima tarea independiente.
- **Autorizaciones (lista cerrada):**
  - Crear y escribir archivos dentro del ALCANCE de cada tarea y dentro de `<EXPEDIENTE>/`.
  - Crear directorios temporales con `mktemp -d`, fuera del árbol, y escribir ahí calibraciones, renders de revisión y copias. No se borran.
  - `git fetch` (solo lectura del remoto).
  - `node` sobre las sondas y la herramienta de `<EXPEDIENTE>/anexos/`, y los `node -e` de solo lectura de FASE 0 (H3, H9) y de FASE R (paso 6).
  - `Rscript` sobre las sondas `.R` de `<EXPEDIENTE>/anexos/`; `Rscript -e` de H6; `Rscript -e 'source(here::here("R", "10_ilustraciones_a_webp.R"))'` en T3, en los ciclos de FASE R y, sobre una copia en un directorio temporal, en la calibración de FASE 0; `Rscript -e 'source(here::here("R", "20_iconos_pwa.R"))'` en T4 y en los ciclos de FASE R; `Rscript -e` con `rsvg::rsvg_png()` o `magick` que escribe solo en un directorio temporal (revisión visual de T1, T2, T3 y FASE R).
  - Las llamadas que corren `10_ilustraciones_a_webp.R` se hacen con `timeout` de 600000 ms en la herramienta Bash: el script tarda cerca de 0,5 s por receta (unos 2 minutos en total).
  - `Rscript` del validador del kit, solo en FASE L, pasos 5 y 8, y el commit del índice `50_documentacion/encargos/50_indice_encargos.md` que genere.
  - Los commits de fase de la sección 6 y los implícitos del patrón: `docs(encargo)` en FASE 0, `fix(auditoria)` en FASE R y `docs(log)` en FASE L.
  - **Sin push**: lo hace Tomás.
  - Nada más.

### Contrato de entorno

1. **ENTORNO:** Claude Code en la Mac de Tomás, lanzado con `/clear` en la raíz del repo `barra_autor` (remoto `tomgc/barra_autor`).
2. **INSUMOS:**
   - Este encargo.
   - `data/recipes.js`, `service-worker.js`, `R/10_ilustraciones_a_webp.R`, `js/tests.js`, `CLAUDE.md` y los SVG de referencia de la sección 4.3 (rutas desde la raíz; FASE 0, paso 3, verifica que existan).
   - Las sondas, la herramienta de T5 y el script de T4, incrustados completos en la sección 8.
3. **POSICIÓN:**
   - Todo comando corre desde la raíz del repo, con `bash` explícito: `bash -c '...'`.
   - Las rutas de este encargo son relativas a esa raíz, y no se asume ningún `cd` previo.
   - El `git fetch` va en FASE 0, paso 6, y solo se usa para registrar la comparación con `origin/main`.
4. **EXPEDIENTE:**
   - `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque`, en adelante `<EXPEDIENTE>`.
   - El encargo es `<EXPEDIENTE>/50_encargo.md`, el log es `<EXPEDIENTE>/50_log.md` y la evidencia larga va en `<EXPEDIENTE>/anexos/`.
5. **ALCANCE por tarea:**
   - T1: `assets/cocktails/src/el-cardinale.svg`, `assets/cocktails/src/gin-tonic.svg` y `assets/cocktails/src/scotch-highball.svg`.
   - T2: `assets/cocktails/src/<id>.svg` de cada `id` de `<EXPEDIENTE>/anexos/50_t2_lotes.tsv` (169 archivos nuevos). Cada subagente, solo los de su lote.
   - T3: `assets/cocktails/<id>.webp` y `assets/cocktails/<id>-256.webp` de cada receta de `data/recipes.js` y de `_generica`, y `assets/cocktails/_hoja_contacto.png`.
   - T4: `R/20_iconos_pwa.R` (nuevo), `assets/icons/icon-192.png`, `assets/icons/icon-512.png`, `assets/icons/icon-maskable-512.png` y `assets/icons/apple-touch-icon.png`.
   - T5: `service-worker.js`.
   - FASE R: la unión de los ALCANCE de T1 a T5 (solo para reparar).
   - FASE L: además, `50_documentacion/encargos/50_indice_encargos.md`, solo vía el validador del kit.
   - `<EXPEDIENTE>/50_log.md` y `<EXPEDIENTE>/anexos/` caben en toda tarea. `50_encargo.md` no cabe en ninguna.
6. **PRUEBAS:** `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs` → `pruebas=87 fallas=0`. Corre en FASE 0, al cierre de T5 (la única que toca código) y en FASE R. Las tareas de assets se verifican con sus sondas (sección 6).
7. **PUNTO DE RETORNO:**
   - FASE 0 mide `git status --porcelain --untracked-files=all` y `git stash list`, commitea el encargo y registra `hash_inicial` (`git rev-parse --short HEAD`) después de ese commit.
   - El encargo no revierte commits: un commit defectuoso se corrige con otro commit (`fix(auditoria)`) o queda como duda para Tomás.

## 2. Estado de partida (premisas marcadas)

- `HEAD` es `a88cbd0` o un descendiente suyo (hipótesis, se mide en FASE 0; H2).
- `main` puede ir por delante de `origin/main`, porque el push es de Tomás (hipótesis, se mide en FASE 0; H2, solo se registra).
- El árbol está limpio, salvo este encargo sin versionar (hipótesis, se mide en FASE 0; H1).
- `.DS_Store` está en `.gitignore` (hipótesis, se mide en FASE 0; H1).
- Node importa `data/recipes.js`, que tiene 196 recetas (hipótesis, se mide en FASE 0; H3).
- Los md5 son `a98336c5ec3607081c4d38f635b09e08` para `data/recipes.js`, `4e52c9c57ccf559c417ba604ede94e84` para `service-worker.js` y `8790843f19f3dbb2b28156d4fb6b84fa` para `R/10_ilustraciones_a_webp.R` (hipótesis, se mide en FASE 0; H4).
- La sonda de pruebas da `pruebas=87 fallas=0` (hipótesis, se mide en FASE 0; H5).
- R tiene instalados `here`, `rsvg`, `webp` y `magick`, que usó el encargo de iconografía del 2026-10-07 (hipótesis, se mide en FASE 0; H6).
- De las 196 recetas, 27 tienen SVG y 169 no; hay 9 SVG de recetas archivadas (huérfanos) que no se tocan (hipótesis, se mide en FASE 0; H7).
- Los 37 SVG actuales de `assets/cocktails/src/` pasan la sonda de SVG (hipótesis, se mide en FASE 0; H8).
- Tres SVG ya no coinciden con su spec (hipótesis, se mide en FASE 0; H9):
  - `el-cardinale.svg` dibuja una copa Nick & Nora con piel de naranja; la spec actual dice "Copa cóctel" y "Piel de limón".
  - `gin-tonic.svg` dibuja un highball con piel de limón; la spec actual dice "Collins" y "Gajo de lima".
  - `scotch-highball.svg` dibuja piel de limón; la spec actual dice "Rueda de limón".
- `service-worker.js` precachea 56 WebP, faltan 338 y `CACHE_VERSION` es `mba-v7` (hipótesis, se mide en FASE 0; H10).
- Los cuatro íconos actuales tienen 192, 512, 512 y 180 px (hipótesis, se mide en FASE 0; H11).
- La herramienta Read de Claude Code abre archivos `.webp` (hipótesis, se mide en FASE 0; H12).
- El validador del kit `plantillas/98_indexar_encargos.R` puede no existir (hipótesis, se mide en FASE 0; H13).

## 3. Contexto mínimo

**La app.** barra de autor es una PWA en JavaScript sin dependencias, publicada en GitHub Pages. `data/recipes.js` es el catálogo (almanaque) y es de solo lectura para este encargo. Cada receta ya tiene su campo `image` con `assets/cocktails/<id>.webp` y `assets/cocktails/<id>-256.webp`; si el archivo no carga, la app cae a la genérica.

**El flujo de ilustraciones** (encargo de iconografía del 2026-10-07, `encargos/2026-10-07_iconografia_claude_code.md`):

- Un SVG fuente por receta en `assets/cocktails/src/<id>.svg`, escrito a mano.
- `R/10_ilustraciones_a_webp.R` pinta cada SVG con librsvg y escribe los WebP de 512 y 256 px y una hoja de contacto. Termina con `stop()` si alguna receta del catálogo no tiene SVG o WebP, y con `message("OK: <n> recetas del catálogo con SVG y WebP ...")` si están todas.
- `service-worker.js` lista los WebP en `PRECACHE`. Al cambiar archivos precacheados se sube `CACHE_VERSION`.

**Cifras desactualizadas en los documentos.** `CLAUDE.md` (sección de estructura) todavía dice 218 recetas: mandan las mediciones de FASE 0 (H3, H7, H10), y la diferencia no es duda. La sesión redactora actualiza esos documentos después de evaluar el log.

**Recetas archivadas.** Las 9 ilustraciones de recetas que salieron del catálogo (D20) se conservan para la etapa de custom cocktails: ni sus SVG ni sus WebP se tocan, y no vuelven al precache.

**Íconos de la PWA.** `manifest.json`, `index.html` y `service-worker.js` ya citan `assets/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` y `apple-touch-icon.png`. El encargo reemplaza esos archivos y no toca ninguno de los tres que los citan. La ilustración elegida para el ícono es El Cardinale, redibujada en T1 (decisión del redactor, reversible: basta cambiar `fuente` en `R/20_iconos_pwa.R` y volver a correrlo).

## 4. Reglas de dibujo (para T1, T2 y las reparaciones de FASE R)

### 4.1 Estilo aprobado (no reinterpretar)

La plantilla de estilo es `assets/cocktails/src/pisco-sour.svg`, del piloto que Tomás aprobó, ya versionada en `HEAD`; las referencias de forma de 4.3 también lo están. Los redibujos de T1 no son plantilla de T2 (las dos tareas son independientes) y quedan para la revisión visual de Tomás. Cada ilustración cumple:

1. Lienzo 512×512, `viewBox="0 0 512 512"`, fondo papel `#F3EBDD` con el filtro `paper`.
2. Halo hachurado detrás del vaso (patrones `hatch` y `hatch2` con el filtro `pencil`), en un tono del cóctel.
3. Sombra hachurada bajo la base (`shadow`).
4. Líquido con degradé vertical y filtro `pencil`; brillo blanco en el lado izquierdo del vaso.
5. Contorno del vaso en `#3B332C`, trazo 2,2 a 2,4, con filtro `line`.
6. Vaso centrado en x = 256, base cerca de y = 404, misma escala entre recetas del mismo tipo de vaso.
7. Sin texto dentro de la imagen. `role="img"` y un `aria-label` en español con la forma `Ilustración de <name>: <vaso> con <líquido>, <hielo> y <garnish>` (se omite la parte que no aplica).
8. Los mismos `<defs>` (filtros y patrones con los ids `paper`, `pencil`, `line`, `hatch`, `hatch2` y `shadow`), cambiando solo colores y `seed`.
9. Sin bloque `<metadata>`: las plantillas traen credenciales de contenido de la imagen piloto, que no corresponden a un dibujo nuevo.

### 4.2 Contenido de cada ilustración

- **Vaso, hielo y garnish** salen de `data/recipes.js` (`glass`, `ice.serve`, `garnish`). La familia de vaso la fija la sonda de lotes (sección 8.2).
- **Hielo:** `none` sin hielo; `cubes` cubos translúcidos; `large-cube` un cubo grande; `crushed` hielo picado (fragmentos pequeños e irregulares, translúcidos, que llenan el vaso hasta el borde).
- **Garnish:**
  - "Sin garnish" no dibuja nada.
  - Lo que la fila marca "descartado" o "descartada" (piel exprimida y descartada) no se dibuja.
  - Lo que la fila marca "opcional", "(opcional)" u "(opcionales)" no se dibuja; el plural aplica a todo lo que lo precede en su segmento ("Apio y gajo de limón (opcionales)" no dibuja nada).
  - "Con pajita" sí se dibuja (una pajita recta, en el estilo del contorno).
  - "A y B", "A, B" o "A; B": se dibujan todos, salvo lo descartado u opcional.
  - "A o B": se dibuja A; en "A o B y C", la alternativa aplica solo a su par (se dibujan A y C).
  - El panel de FASE R aplica estas mismas reglas al comparar.
- **Color del líquido y del halo:** lo propone el dibujante a partir de los ingredientes, sin cambiar la spec. Espuma visible si la receta lleva clara de huevo; capas si la receta flota un ingrediente; burbujas si lleva un mixer con gas.
- Si un dibujo revela un error en `data/recipes.js`, se registra como duda; la receta no se corrige.

### 4.3 Vaso de referencia por familia

| Familia (sonda de lotes) | SVG de referencia (escala y forma) |
|---|---|
| old-fashioned | `assets/cocktails/src/negroni.svg` (cubos) y `assets/cocktails/src/perfect-negroni.svg` (cubo grande) |
| martini | `assets/cocktails/src/dry-martini.svg` |
| highball | `assets/cocktails/src/dark-n-stormy.svg` |
| coupe | `assets/cocktails/src/daiquiri.svg` |
| collins | `assets/cocktails/src/tom-collins.svg` |
| nick-and-nora | `assets/cocktails/src/gimlet.svg` |
| flauta | `assets/cocktails/src/el-alfonso.svg` |
| goblet | `assets/cocktails/src/pisco-sour.svg` |
| taza-mule | `assets/cocktails/src/moscow-mule.svg` |
| julep, hurricane, tiki, irish-coffee | Sin referencia: forma nueva, con la base en y ≈ 404, centrada en x = 256 y la altura del vaso dentro de la del highball de referencia. Todas caen en el lote 9 (fuente: corrida de la sonda de lotes sobre una copia del repo, sesión redactora del 2026-10-14; se vuelve a medir en H7), así que un solo dibujante fija cada forma |

## 5. Invariantes (🔒)

| 🔒 | Por qué | Comando que lo verifica (FASE R) |
|---|---|---|
| I1. La app, los datos y el script de WebP no cambian | El encargo solo agrega assets y el precache; specs y código son otro frente | `bash -c 'git diff --name-only <hash_inicial>..HEAD -- data js app.js index.html styles.css manifest.json tests.html R/10_ilustraciones_a_webp.R CLAUDE.md PLAN.md README.md'` → salida vacía |
| I2. De los SVG que ya existían, solo cambian los tres de T1 | Los otros 24 del catálogo, los 9 archivados y la genérica son trabajo aprobado | `bash -c 'git diff --diff-filter=DMR --name-only <hash_inicial>..HEAD -- assets/cocktails/src'` → subconjunto de las tres rutas de T1 (exactamente las tres si T1 se completó) |
| I3. Ningún archivo se borra | Las ilustraciones archivadas se conservan para custom cocktails | `bash -c 'git diff --diff-filter=D --name-only <hash_inicial>..HEAD'` → salida vacía |
| I4. Sin datos personales en el expediente | El log viaja en git | Grep de RUT de FASE L, paso 6 |

## 6. Tareas y grafo

**Grafo:** T1 y T2 son independientes entre sí (T2 no usa los redibujos de T1). T3 requiere T1 y T2. T4 requiere T1. T5 requiere T3. Orden de ejecución: T1, T2, T3, T4, T5. FASE R y FASE L corren siempre, aunque una tarea quede congelada, y ninguna tarea las tiene por descendiente.

### 6.0 Pasos comunes de toda fase (transcritos)

**Paso 0.** Lee el estado real que la fase va a usar (no modificar sin leer). Abre en el log la sección `### FASE <n>: <título>`.

- Toda tarea lleva su sección, también si queda congelada o no se ejecuta, con `Estado: congelada` o `Estado: no ejecutada`.
- Los títulos son fijos: `### FASE 0: apertura y medición`, `### FASE T1: redibujo de tres ilustraciones`, `### FASE T2: ilustraciones nuevas por lote`, `### FASE T3: WebP y hoja de contacto`, `### FASE T4: íconos de la PWA`, `### FASE T5: precache y caché` y `### FASE R: auditoría y reparación`.

**Formato de las mediciones.** Cada `esperado:` y cada `obtenido:` se escribe una sola vez, al inicio de su propia línea, sin viñeta ni sangría: `esperado:` antes de correr el comando y `obtenido:` después, con la salida literal (recortada con `| head -n` declarado si pasa de 30 líneas, o enviada a `anexos/`).

**Cierre de fase, en cinco pasos y en este orden:**

1. Verificación observable con `esperado:` y `obtenido:`.
2. Regresión: el comando de PRUEBAS si la fase tocó código (solo T5); si no, se escribe "no tocó código".
3. Chequeo de alcance: `git diff --name-only HEAD` más `git ls-files --others --exclude-standard`, menos el log, `anexos/` y las rutas de `50_residuo.txt`, ⊆ ALCANCE de la tarea. En T2, por lote: se comparan las rutas de ese lote y se excluyen las de los otros lotes de la misma ola, que se cierran en su turno. En el mismo paso, el md5 de `<EXPEDIENTE>/50_encargo.md` debe ser igual a `encargo_md5` de la ficha; si no, es BLOQUEA de la tarea.
4. Commit con rutas explícitas: la lista de archivos tocados del paso 3 se escribe en `<EXPEDIENTE>/anexos/50_<fase>_commit.txt` (en T2, `50_t2_l<n>_commit.txt`; en FASE R, `50_r_<R-NN>_commit.txt`), uno por línea; luego `bash -c 'git add -- $(cat <EXPEDIENTE>/anexos/50_<fase>_commit.txt)'`, `bash -c 'diff <(git diff --cached --name-only | sort) <(sort <EXPEDIENTE>/anexos/50_<fase>_commit.txt) && echo iguales'` con `esperado: iguales`, y `bash -c 'git commit -m "<mensaje>" -- $(cat <EXPEDIENTE>/anexos/50_<fase>_commit.txt)'`. Nunca `git add -A` ni `git add .`, y nunca el log ni `anexos/`, que viajan en `docs(log)`.
5. Se cierra la sección del log con el hash del commit, lo verificado, lo decidido, el alcance y la regresión.

### FASE 0: apertura y medición

1. Crea `<EXPEDIENTE>/50_log.md` con:
   - la ficha (10.4) en `null`, salvo `expediente`, `repo`, `origen` e `inicio` (`date -Iseconds`);
   - el encabezado (10.3);
   - el slot `## J. Juicio` con la línea `(lo rellena FASE L)`;
   - el encabezado `## Registro por fase`;
   - la sección `### FASE 0: apertura y medición`, abierta.
2. **H1, estado del árbol.**
   - `esperado: ?? <EXPEDIENTE>/50_encargo.md y ?? <EXPEDIENTE>/50_log.md; stash vacío; 1`
   - Comando: `bash -c 'git status --porcelain --untracked-files=all; git stash list; grep -c "^.DS_Store$" .gitignore'`
   - Otra cosa detiene la sesión (regla 1).
3. **Insumos.**
   - `esperado: 16 archivos presentes`
   - Comando: `bash -c 'for f in data/recipes.js service-worker.js R/10_ilustraciones_a_webp.R js/tests.js CLAUDE.md assets/cocktails/src/pisco-sour.svg assets/cocktails/src/negroni.svg assets/cocktails/src/perfect-negroni.svg assets/cocktails/src/dry-martini.svg assets/cocktails/src/dark-n-stormy.svg assets/cocktails/src/daiquiri.svg assets/cocktails/src/tom-collins.svg assets/cocktails/src/gimlet.svg assets/cocktails/src/el-alfonso.svg assets/cocktails/src/moscow-mule.svg assets/cocktails/src/el-cardinale.svg; do test -f "$f" && echo "ok $f" || echo "FALTA $f"; done'`
   - Si falta uno, rige la cláusula residual.
4. **Encargo.**
   - Mide su md5 con `md5 -q <EXPEDIENTE>/50_encargo.md` y escríbelo en `encargo_md5`.
   - Copia el anexo de auditoría a `auditoria_redaccion`.
   - Commitea:
     1. `git add -- <EXPEDIENTE>/50_encargo.md`
     2. `git diff --cached --name-only`, con `esperado: <EXPEDIENTE>/50_encargo.md`
     3. `git commit -m "docs(encargo): ilustraciones_almanaque" -- <EXPEDIENTE>/50_encargo.md`
   - Registra `hash_inicial`.
5. **H13.**
   - `esperado: existe o no existe (solo se registra)`
   - Comando: `bash -c 'test -f "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" && echo existe || echo no existe'`
6. **H2.**
   - `esperado: ancestro`
   - Comando: `bash -c 'git fetch --quiet; git merge-base --is-ancestor a88cbd0 HEAD && echo ancestro || echo no ancestro; git rev-list --left-right --count origin/main...HEAD'`
   - Un "no ancestro" detiene (regla 2). El conteo contra `origin/main` solo se registra.
7. **H3.**
   - `esperado: v22 o superior; 196`
   - Comandos: `bash -c 'node --version'` y `bash -c 'node -e "import(\"./data/recipes.js\").then(m=>console.log(m.RECIPES.length))"'`.
   - Si el segundo falla, aplica la regla 4.
8. **H4.**
   - `esperado: a98336c5ec3607081c4d38f635b09e08 / 4e52c9c57ccf559c417ba604ede94e84 / 8790843f19f3dbb2b28156d4fb6b84fa`
   - Comando: `bash -c 'md5 -q data/recipes.js; md5 -q service-worker.js; md5 -q R/10_ilustraciones_a_webp.R'`
   - Un md5 distinto detiene (regla 3).
9. **Anexos de la sección 8.**
   - Escribe en `<EXPEDIENTE>/anexos/`, byte a byte, las siete piezas de la sección 8 con los nombres de sus títulos (`20_iconos_pwa.R` se escribe ahí como fuente y T4 lo copia a `R/`).
   - `esperado: 13 50_sonda_pruebas.mjs / 53 50_sonda_lotes.mjs / 38 50_sonda_svg.R / 25 50_sonda_iconos.R / 32 50_sonda_precache.mjs / 36 50_t5_reescribir_precache.mjs / 43 20_iconos_pwa.R / 240 total` (los espacios que `wc` antepone en macOS no cuentan)
   - Comando: `bash -c 'cd <EXPEDIENTE>/anexos && wc -l 50_sonda_pruebas.mjs 50_sonda_lotes.mjs 50_sonda_svg.R 50_sonda_iconos.R 50_sonda_precache.mjs 50_t5_reescribir_precache.mjs 20_iconos_pwa.R'` (uno de los dos `cd` del encargo, ambos dentro de un `bash -c`; el otro va al directorio temporal del paso 18).
   - Un conteo distinto significa que la pieza se transcribió mal: se reescribe una vez; si sigue distinta, la de pruebas detiene la sesión (regla 5), la de lotes congela T2, la de SVG detiene la sesión (regla 6), la de íconos o `20_iconos_pwa.R` congela T4, y la de precache o la herramienta congela T5.
10. **H5.**
    - `esperado: pruebas=87 fallas=0`
    - Comando: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs'`
    - Otro resultado detiene (regla 5).
11. **H6.**
    - `esperado: here TRUE / rsvg TRUE / webp TRUE / magick TRUE`
    - Comando: `bash -c 'Rscript -e "for (p in c(\"here\", \"rsvg\", \"webp\", \"magick\")) cat(p, requireNamespace(p, quietly = TRUE), \"\n\")"'`
    - Un FALSE aplica la regla 6.
12. **H7, lotes.**
    - `esperado: recetas=196 con_svg=27 sin_svg=169 lotes=9 huerfanos=9 errores=0`, código 0.
    - Comando: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_lotes.mjs > <EXPEDIENTE>/anexos/50_t2_lotes_salida.txt; echo codigo=$?; head -1 <EXPEDIENTE>/anexos/50_t2_lotes_salida.txt'`
    - Luego `bash -c 'tail -n +2 <EXPEDIENTE>/anexos/50_t2_lotes_salida.txt > <EXPEDIENTE>/anexos/50_t2_lotes.tsv; wc -l < <EXPEDIENTE>/anexos/50_t2_lotes.tsv | tr -d " "; cut -f1 <EXPEDIENTE>/anexos/50_t2_lotes.tsv | sort -n | uniq -c'`, con `esperado: 169; lotes 1 a 8 con 19 y lote 9 con 17`.
    - Otra salida aplica la regla 7.
13. **H8, SVG actuales.**
    - `esperado: svg=37 errores=0`, código 0.
    - Comando: `bash -c 'ls assets/cocktails/src/*.svg | xargs -n1 basename | sed "s/\.svg$//" > <EXPEDIENTE>/anexos/50_f0_svg_actuales.txt; Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<EXPEDIENTE>/anexos/50_f0_svg_actuales.txt; echo codigo=$?'`
    - Con errores, congela T1 y T2 y, por grafo, T3, T4 y T5: un SVG actual que no pasa la sonda contradice la premisa de que las referencias sirven.
14. **H9, los tres SVG desactualizados.**
    - `esperado: 1 / 1 / 1` y luego las tres líneas `el-cardinale|Copa cóctel|Piel de limón`, `gin-tonic|Collins|Gajo de lima` y `scotch-highball|Highball|Rueda de limón`.
    - Comandos: `bash -c 'grep -c "copa Nick and Nora con líquido rojo anaranjado y piel de naranja" assets/cocktails/src/el-cardinale.svg; grep -c "vaso highball con hielo, burbujas y piel de limón" assets/cocktails/src/gin-tonic.svg; grep -c "con hielo y piel de limón" assets/cocktails/src/scotch-highball.svg'` y `bash -c 'node -e "import(\"./data/recipes.js\").then(m=>{for (const id of [\"el-cardinale\",\"gin-tonic\",\"scotch-highball\"]) {const r=m.RECIPES.find(x=>x.id===id); console.log([id,r.glass,r.garnish].join(\"|\"))}})"'`.
    - Otra salida aplica la regla 8.
15. **H10, precache.**
    - `esperado: precache_webp=56 esperadas=394 faltan=338 sobran=0 inexistentes=0 cache=mba-v7`, código 1 (la sonda dispara: es el caso malo de su calibración).
    - Comando: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_precache.mjs | head -1; echo codigo=${PIPESTATUS[0]}'`
    - Otra salida congela T5.
16. **H11, íconos actuales.**
    - `esperado: icon-192.png 192x192 PNG / icon-512.png 512x512 PNG / icon-maskable-512.png 512x512 PNG / apple-touch-icon.png 180x180 PNG / iconos=4 errores=0`
    - Comando: `bash -c 'Rscript <EXPEDIENTE>/anexos/50_sonda_iconos.R'`
    - Otra salida se registra y no detiene.
17. **H12, lectura de WebP.**
    - `esperado: la herramienta Read muestra la imagen de assets/cocktails/negroni-256.webp`
    - Si no la muestra, la revisión visual de T1, T2 y FASE R usa PNG: `Rscript -e` con `magick::image_read()` y `image_write(format = "png")` hacia un directorio temporal. Se registra y no detiene.
18. **Calibración (protocolo, 2.6).**
    - Crea un directorio temporal con `mktemp -d` y anota en el log su ruta literal: una variable de shell no sobrevive entre llamadas `bash -c`, así que los comandos siguientes usan esa ruta escrita (`<TMP>`).
    - Escribe ahí los casos de la sección 8.8.
    - Sonda de SVG, caso malo: `bash -c 'Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<TMP>/ids_malo.txt --dir=<TMP>; echo codigo=$?'`, con `esperado: svg=2 errores=18` y código 1 (las líneas de 8.8).
    - Sonda de SVG, caso bueno: `bash -c 'cp assets/cocktails/src/pisco-sour.svg <TMP>/bueno.svg; Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<TMP>/ids_bueno.txt --dir=<TMP>; echo codigo=$?'`, con `esperado: svg=1 errores=0`, código 0; y con `--nuevas`, `esperado: svg=1 errores=1` (`contiene <metadata`), código 1.
    - Sonda de lotes, caso malo: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_lotes.mjs <TMP>/cal_recetas.mjs; echo codigo=$?'`, con `esperado:` las cuatro líneas de 8.8 y código 1. El caso bueno es H7.
    - Sonda de íconos, caso malo: `bash -c 'for f in icon-192.png icon-512.png icon-maskable-512.png apple-touch-icon.png; do cp assets/icons/icon-512.png <TMP>/$f; done; Rscript <EXPEDIENTE>/anexos/50_sonda_iconos.R --dir=<TMP>; echo codigo=$?'`, con `esperado: iconos=4 errores=2` y código 1. El caso bueno es H11.
    - Sonda de precache: el caso malo es H10 (dispara con `faltan=338`); el caso bueno se mide en T5.
    - Script de WebP, caso malo (criterio de T3): `bash -c 'mkdir <TMP>/copia && cp -R data R assets <TMP>/copia/ && touch <TMP>/copia/.here && cd <TMP>/copia && Rscript -e "source(here::here(\"R\", \"10_ilustraciones_a_webp.R\"))" 2>&1 | grep -E "^(Convertidas|Error)"; echo codigo=${PIPESTATUS[0]}'` (el `.here` hace que `here::here()` apunte a la copia y no al repo), con `esperado: Convertidas 28 ilustraciones (512 y 256 px). / Error: Faltan ilustraciones. / codigo=1`. El caso bueno es T3.
    - Grep de RUT: corre `bash -c "grep -cE '[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]' <TMP>/rut.txt; echo codigo=\$?"` sobre el archivo de 8.8, con `esperado: 1 / codigo=0`. En el log se anota solo el conteo y el código, nunca el contenido del archivo.
    - Si una calibración no dispara o no calla: la de SVG detiene la sesión (regla 6); la de lotes congela T2; la de íconos congela T4; la del script de WebP congela T3; la del grep de RUT no congela nada, y FASE L, paso 6, anota "grep no calibrado".
19. Cierra la sección de FASE 0 (6.0, cinco pasos; en el paso 4, el commit es el del encargo).

### FASE T1: redibujo de tres ilustraciones (orquestador)

**Criterio de término:** los tres SVG dibujan el vaso, el hielo y el garnish de su spec actual (H9), y pasan la sonda de SVG con `--nuevas`.

1. Paso 0: lee los tres SVG actuales y las tres recetas en `data/recipes.js`.
2. Redibuja cada uno con las reglas de la sección 4, conservando sus `<defs>` y sacando el bloque `<metadata>`:
   - `el-cardinale.svg`: copa cóctel (forma de `dry-martini.svg`), líquido rojo anaranjado translúcido, sin hielo, piel de limón.
   - `gin-tonic.svg`: vaso Collins (forma de `tom-collins.svg`), líquido transparente con burbujas, cubos, gajo de lima.
   - `scotch-highball.svg`: highball (forma actual), líquido ámbar muy pálido con burbujas, cubos, rueda de limón.
3. Revisión visual: pinta cada uno con `bash -c 'Rscript -e "rsvg::rsvg_png(\"assets/cocktails/src/<id>.svg\", \"<TMP>/<id>.png\", width = 512, height = 512)"'` en un directorio temporal y míralo con Read. Corrige lo que no cumpla la sección 4.
4. Verificación: escribe los tres ids en `<EXPEDIENTE>/anexos/50_t1_ids.txt` y corre `bash -c 'Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<EXPEDIENTE>/anexos/50_t1_ids.txt --nuevas; echo codigo=$?'`, con `esperado: svg=3 errores=0`, código 0.
5. Cierra la fase (6.0). Commit: `feat(ilustraciones): redibuja El Cardinale, Gin Tonic y Scotch Highball según su spec`.

### FASE T2: ilustraciones nuevas por lote (subagentes de escritura, 3 olas)

**Criterio de término:** existen los 169 SVG de `50_t2_lotes.tsv` y pasan la sonda de SVG con `--nuevas`.

**Lo que recibe cada subagente** (protocolo, 2.11, regla 4):

- Su número de lote y sus filas de `50_t2_lotes.tsv` (`lote`, `id`, `familia`, `glass`, `ice`, `garnish`).
- La sección 4 completa, transcrita.
- Su ALCANCE: solo `assets/cocktails/src/<id>.svg` de sus filas.
- Permiso de lectura de `data/recipes.js` (ingredientes de sus recetas, para el color) y de los SVG de referencia de 4.3.
- Permiso de pintar sus SVG en un directorio temporal propio (`mktemp -d`) con `Rscript -e "rsvg::rsvg_png(...)"` y mirarlos con Read, para revisar su trabajo.
- La instrucción: "sin git, sin borrar, sin lanzar subagentes, nada fuera de tu ALCANCE; ante duda, devuelve la duda".
- El formato de retorno: lista de rutas escritas; por receta, el color elegido para líquido y halo; la salida de su propia corrida de la sonda de SVG sobre su lote (`Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<archivo temporal con sus ids> --nuevas`); y las dudas, con pregunta cerrada.

**Verificación del orquestador**, por lote, cuando termina la ola (protocolo, 2.11, regla 5):

1. Ids del lote: `bash -c 'awk -F"\t" "\$1==<n> {print \$2}" <EXPEDIENTE>/anexos/50_t2_lotes.tsv > <EXPEDIENTE>/anexos/50_t2_l<n>_ids.txt; wc -l < <EXPEDIENTE>/anexos/50_t2_l<n>_ids.txt | tr -d " "'`, con `esperado: 19` (17 en el lote 9). Se escriben antes de lanzar la ola, porque cada subagente recibe sus filas desde aquí.
2. Rutas de la ola completa (una vez por ola, antes de cualquier commit de la ola): `bash -c 'diff <(git ls-files --others --exclude-standard -- assets/cocktails/src | grep -vxFf <(cat <EXPEDIENTE>/anexos/50_residuo.txt 2>/dev/null; echo; echo __ninguno__) | sort) <(cat <EXPEDIENTE>/anexos/50_t2_l<a>_ids.txt <EXPEDIENTE>/anexos/50_t2_l<b>_ids.txt <EXPEDIENTE>/anexos/50_t2_l<c>_ids.txt | sed "s#^#assets/cocktails/src/#; s#\$#.svg#" | sort) && echo iguales'`, con `<a>`, `<b>` y `<c>` los tres lotes de la ola (el residuo de lotes congelados antes se resta a la izquierda), y `esperado: iguales`. Una ruta de más se atribuye al lote cuyo subagente la declaró en su retorno y aplica la regla 9 a ese lote; una ruta de más que ningún subagente declaró congela la ola entera. Una ruta de menos no congela: se trata en el paso 3.
3. Sonda: `bash -c 'Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<EXPEDIENTE>/anexos/50_t2_l<n>_ids.txt --nuevas; echo codigo=$?'`, con `esperado: svg=<19 o 17> errores=0`, código 0. Con errores (incluido `no existe`), el orquestador corrige o dibuja él mismo los SVG del lote (tope 1 de la sección 1: 3 intentos) o reintenta el subagente una vez con el mismo contrato (protocolo, 2.11, regla 7; cuenta para el total de 15 Opus). Si el lote agota el tope 1, se congela como en la regla 9 (sus archivos al residuo, sin commit) y T3 y T5 quedan congeladas por grafo: el script de WebP no corre con SVG faltantes.
4. Muestra visual: el orquestador pinta y mira con Read el primer y el último id del lote, y anota si cumplen vaso, hielo y garnish.
5. Commit por lote, en orden de lote: `feat(ilustraciones): SVG del lote <n> (<k> recetas)`.

**Cuenta de Opus:** se anota por ola (3, 6, 9).

**Log:** una sola sección `### FASE T2: ilustraciones nuevas por lote`, con una subsección `#### Lote <n>` por lote. El cierre de 6.0 se aplica a cada lote.

### FASE T3: WebP y hoja de contacto (orquestador)

**Requiere** T1 y T2. **Criterio de término:** el script de R termina con su línea `OK` y sin `stop()`, y aparecen exactamente los 338 WebP nuevos.

1. Corre, con `timeout` de 600000 ms en la herramienta Bash, `bash -c 'Rscript -e "source(here::here(\"R\", \"10_ilustraciones_a_webp.R\"))" 2>&1 | tail -3; echo codigo=${PIPESTATUS[0]}'`, con `esperado:` una línea que empieza con `Convertidas 197 ilustraciones`, otra que empieza con `OK: 196 recetas del catálogo con SVG y WebP (512 y 256).` y código 0.
2. Archivos: `bash -c 'git status --porcelain --untracked-files=all -- assets/cocktails | grep -c "^?? assets/cocktails/[^/]*\.webp$"; git status --porcelain -- assets/cocktails | grep -vc "^??"'`, con `esperado: 338` y un número entre 1 y 57 (los WebP previos que librsvg vuelva a escribir con otros bytes, más la hoja de contacto).
3. La hoja de contacto mide 1536 px de ancho y unos 8448 de alto (33 filas de 6): no se mira entera. Córtala en franjas de 6 filas (1536×1536) con `Rscript -e` y `magick::image_crop()` hacia `<TMP>` y mira cada franja con Read; anota si el set se ve coherente.
4. Peso: `bash -c 'du -ch assets/cocktails/*.webp | tail -1'`, solo se registra (incluye los 18 WebP de recetas archivadas).
5. La hoja de contacto y los íconos maskable se reescriben con otros bytes en cada corrida (PNG con fecha): es esperado y no es hallazgo.
6. Cierra la fase (6.0). Commit: `feat(ilustraciones): WebP de las 196 recetas y hoja de contacto`.

### FASE T4: íconos de la PWA (orquestador)

**Requiere** T1. **Criterio de término:** los cuatro íconos tienen el tamaño esperado y provienen de `R/20_iconos_pwa.R`.

1. Copia `<EXPEDIENTE>/anexos/20_iconos_pwa.R` a `R/20_iconos_pwa.R` y verifica `bash -c 'cmp <EXPEDIENTE>/anexos/20_iconos_pwa.R R/20_iconos_pwa.R && echo iguales'`, con `esperado: iguales`.
2. Corre `bash -c 'Rscript -e "source(here::here(\"R\", \"20_iconos_pwa.R\"))" 2>&1 | tail -1; echo codigo=${PIPESTATUS[0]}'`, con `esperado:` una línea que empieza con `Íconos escritos en` y código 0.
3. Verificación: `bash -c 'Rscript <EXPEDIENTE>/anexos/50_sonda_iconos.R; echo codigo=$?; git status --porcelain -- assets/icons'`, con `esperado: iconos=4 errores=0`, código 0, y las cuatro rutas de íconos como modificadas (` M`).
4. Mira con Read `assets/icons/icon-maskable-512.png` y `assets/icons/icon-192.png`: la copa debe quedar entera dentro del círculo central del 80 % en el maskable.
5. Cierra la fase (6.0). Commit: `feat(pwa): íconos derivados de la ilustración de El Cardinale`.

### FASE T5: precache y caché (orquestador)

**Requiere** T3. **Criterio de término:** la sonda de precache da 0 faltantes, 0 sobrantes, 0 inexistentes y `cache=mba-v8`. Los íconos de T4 ya están en `PRECACHE` con los mismos nombres, así que el cambio de caché los cubre. Si T5 no corre y T4 sí, queda la duda "íconos nuevos sin subir CACHE_VERSION; ¿se sube a mano antes del push?".

1. Pasada de impresión: `bash -c 'node <EXPEDIENTE>/anexos/50_t5_reescribir_precache.mjs mba-v7 mba-v8 --prueba; echo codigo=$?; md5 -q service-worker.js'`, con `esperado: bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8 prueba=sin_escribir / codigo=0 / 4e52c9c57ccf559c417ba604ede94e84`.
2. Escritura: `bash -c 'node <EXPEDIENTE>/anexos/50_t5_reescribir_precache.mjs mba-v7 mba-v8; echo codigo=$?'`, con `esperado: bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8`, código 0.
3. Diff: `bash -c 'git diff --numstat -- service-worker.js'`, con `esperado: 339	1	service-worker.js`.
4. Sonda (caso bueno de su calibración): `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_precache.mjs; echo codigo=$?'`, con `esperado: precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8`, código 0.
5. Regresión: PRUEBAS, con `esperado: pruebas=87 fallas=0`.
6. Cierra la fase (6.0). Commit: `chore(pwa): precache de las ilustraciones y CACHE_VERSION mba-v8`.

## 7. Calibración de criterios

| Criterio | Caso malo (debe disparar) | Caso bueno (debe callar) |
|---|---|---|
| Script de WebP (T3) | Copia del árbol en `<TMP>` con 169 recetas sin SVG → `stop()` "Faltan ilustraciones", código 1 (FASE 0, paso 18) | T3 → línea `OK: 196 recetas`, código 0 |
| Sonda de SVG | `<TMP>/malo.svg` y `<TMP>/roto.svg` → `errores=18` (FASE 0, paso 18) | Copia de `pisco-sour.svg` → `errores=0`; los 37 actuales → `errores=0` (H8) |
| Sonda de SVG, `--nuevas` | Copia de `pisco-sour.svg` (trae `<metadata>`) → `errores=1` | Los tres SVG de T1 y los de T2 → `errores=0` |
| Sonda de lotes | `<TMP>/cal_recetas.mjs` con "Vaso imposible" → código 1 | Catálogo real → código 0 (H7) |
| Sonda de íconos | Cuatro copias de `icon-512.png` → `errores=2` | Íconos actuales (H11) y nuevos (T4) → `errores=0` |
| Sonda de precache | `service-worker.js` actual → `faltan=338` (H10) | Después de T5 → `faltan=0 sobran=0 inexistentes=0` |
| Herramienta de T5 | Con `<actual>` distinto del archivo, no escribe y sale con código 1 (comprobado en la sesión redactora sobre una copia) | `--prueba` no cambia el md5; `mba-v7 mba-v8` → `antes=56 despues=394` |
| Revisión visual (FASE R) | Una fila plantada con garnish alterado debe marcarse (FASE R, paso 6) | Las filas reales sin diferencias no se marcan |
| Grep de RUT (I4) | `<TMP>/rut.txt` (8.8) → `1 / codigo=0` (FASE 0, paso 18) | El expediente real → `codigo=1` (FASE L, paso 6) |

## 8. Sondas, herramienta y script (se escriben en FASE 0 en `<EXPEDIENTE>/anexos/`, byte a byte)

### 8.1 `50_sonda_pruebas.mjs` (13 líneas)

Corre las pruebas de la app sin navegador. Salida esperada: `pruebas=87 fallas=0`. Rama de detención: regla 5.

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

### 8.2 `50_sonda_lotes.mjs` (53 líneas)

Reparte en 9 lotes las recetas sin SVG, ordenadas por familia de vaso e id. Salida esperada (H7): `recetas=196 con_svg=27 sin_svg=169 lotes=9 huerfanos=9 errores=0`. Rama de detención: regla 7.

```js
// Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): reparte en lotes las recetas sin SVG.
// Uso, desde la raíz del repo: node <EXPEDIENTE>/anexos/50_sonda_lotes.mjs [modulo_recetas.mjs]
// Sin argumento lee data/recipes.js. Escribe en stdout una línea de resumen y luego el TSV
// "lote<TAB>id<TAB>familia<TAB>glass<TAB>ice<TAB>garnish", ordenado por familia (orden de FAMILIAS) e id.
// Código 0 sin errores; 1 con un vaso sin familia (línea "ERROR <id>: vaso sin familia: <glass>"); 2 uso o lectura.
import { existsSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join, isAbsolute } from "node:path";

const FAMILIAS = {
  "old-fashioned": ["Old Fashioned", "Old Fashioned doble", "Vaso bajo pequeño", "Vaso corto o vaso de terracota"],
  "martini": ["Copa Martini", "Copa cóctel", "Copa cóctel grande", "Copa cóctel delgada"],
  "highball": ["Highball", "Vaso alto", "Old Fashioned doble o Highball"],
  "coupe": ["Coupe", "Copa coupé", "Copa coupe", "Copa de champaña grande"],
  "collins": ["Collins", "Copa sling"],
  "nick-and-nora": ["Copa Nick & Nora", "Nick & Nora"],
  "flauta": ["Flauta", "Copa flauta"],
  "goblet": ["Copa (goblet)", "Copa grande (goblet)", "Copa con pie (copo)", "Copa grande", "Copa de vino"],
  "taza-mule": ["Taza Mule", "Taza de cobre"],
  "tumbler-alto": ["Tumbler alto"],
  "julep": ["Vaso julep", "Copa julep"],
  "hurricane": ["Hurricane", "Copa Hurricane", "Copa grande (hurricane)"],
  "tiki": ["Vaso tiki", "Taza tiki", "Taza tiki o Collins"],
  "irish-coffee": ["Copa Irish Coffee precalentada"]
};
const ORDEN = Object.keys(FAMILIAS);
const familiaDe = (glass) => ORDEN.find((f) => FAMILIAS[f].includes(glass));
const N_LOTES = 9;

const root = process.cwd();
const arg = process.argv[2];
const ruta = arg ? (isAbsolute(arg) ? arg : join(root, arg)) : join(root, "data/recipes.js");
let RECIPES;
try { ({ RECIPES } = await import(pathToFileURL(ruta).href)); } catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }
if (!Array.isArray(RECIPES) || RECIPES.length === 0) { console.log("ERROR lectura: RECIPES vacío"); process.exit(2); }

const dirSvg = join(root, "assets/cocktails/src");
const conSvg = (id) => existsSync(join(dirSvg, `${id}.svg`));
const ids = new Set(RECIPES.map((r) => r.id));
const huerfanos = readdirSync(dirSvg).filter((f) => f.endsWith(".svg") && f !== "_generica.svg").map((f) => f.slice(0, -4)).filter((id) => !ids.has(id));

const errores = [];
const sin = RECIPES.filter((r) => !conSvg(r.id)).map((r) => {
  const familia = familiaDe(r.glass);
  if (!familia) errores.push(`ERROR ${r.id}: vaso sin familia: ${r.glass}`);
  return { id: r.id, familia, glass: r.glass, ice: r.ice?.serve ?? "", garnish: r.garnish ?? "" };
});
sin.sort((a, b) => (ORDEN.indexOf(a.familia) - ORDEN.indexOf(b.familia)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
const tam = Math.ceil(sin.length / N_LOTES) || 1;
console.log(`recetas=${RECIPES.length} con_svg=${RECIPES.length - sin.length} sin_svg=${sin.length} lotes=${Math.ceil(sin.length / tam)} huerfanos=${huerfanos.length} errores=${errores.length}`);
for (const e of errores) console.log(e);
sin.forEach((r, i) => console.log([Math.floor(i / tam) + 1, r.id, r.familia ?? "SIN_FAMILIA", r.glass, r.ice, r.garnish].join("\t")));
process.exit(errores.length ? 1 : 0);
```

### 8.3 `50_sonda_svg.R` (38 líneas)

Valida los SVG de una lista de ids. Salida esperada: `svg=N errores=0`. Rama de detención: regla 6.

```r
# Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): valida SVG de ilustraciones.
# Uso, desde la raíz del repo:
#   Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<archivo con un id por línea> [--dir=<carpeta>] [--nuevas]
# --dir: carpeta de los SVG (por defecto assets/cocktails/src, vía here::here()).
# --nuevas: además exige que el archivo no tenga bloque <metadata> (sin credenciales de otra imagen).
# Chequea por id: existe; librsvg lo pinta a 64 px sin error; viewBox 0 0 512 512; role="img";
# aria-label no vacío; sin <text; define los ids paper, pencil, line, hatch, hatch2 y shadow.
# Salida: "svg=N errores=K" y una línea "ERROR <id>: <motivo>" por error. Código 0 sin errores, 1 con errores, 2 uso.
args <- commandArgs(trailingOnly = TRUE)
valor <- function(clave) sub(paste0("^--", clave, "="), "", grep(paste0("^--", clave, "="), args, value = TRUE))
arch_ids <- valor("ids")
if (length(arch_ids) != 1 || !file.exists(arch_ids)) { cat("uso: --ids=<archivo existente>\n"); quit(status = 2) }
dir_svg <- valor("dir")
if (length(dir_svg) == 0) dir_svg <- here::here("assets", "cocktails", "src")
nuevas <- "--nuevas" %in% args
ids <- trimws(readLines(arch_ids, warn = FALSE, encoding = "UTF-8"))
ids <- ids[nzchar(ids)]
if (length(ids) == 0) { cat("uso: lista de ids vacía\n"); quit(status = 2) }
errores <- character()
err <- function(id, motivo) errores <<- c(errores, sprintf("ERROR %s: %s", id, motivo))
for (id in ids) {
  ruta <- file.path(dir_svg, paste0(id, ".svg"))
  if (!file.exists(ruta)) { err(id, "no existe"); next }
  txt <- paste(readLines(ruta, warn = FALSE, encoding = "UTF-8"), collapse = "\n")
  pinta <- tryCatch({ rsvg::rsvg(ruta, width = 64, height = 64); TRUE }, error = function(e) FALSE)
  if (!pinta) err(id, "librsvg no lo pinta")
  if (!grepl('viewBox="0 0 512 512"', txt, fixed = TRUE)) err(id, "viewBox distinto de 0 0 512 512")
  if (!grepl('role="img"', txt, fixed = TRUE)) err(id, "sin role=img")
  if (!grepl('aria-label="[^"]+"', txt)) err(id, "aria-label vacío o ausente")
  if (grepl("<text", txt, fixed = TRUE)) err(id, "contiene <text")
  for (d in c("paper", "pencil", "line", "hatch", "hatch2", "shadow")) {
    if (!grepl(sprintf('id="%s"', d), txt, fixed = TRUE)) err(id, paste("sin id", d))
  }
  if (nuevas && grepl("<metadata", txt, fixed = TRUE)) err(id, "contiene <metadata")
}
cat(sprintf("svg=%d errores=%d\n", length(ids), length(errores)))
if (length(errores)) cat(errores, sep = "\n")
quit(status = if (length(errores)) 1 else 0)
```

### 8.4 `50_sonda_iconos.R` (25 líneas)

Valida tamaño y formato de los cuatro íconos. Salida esperada: `iconos=4 errores=0`. Rama: congela T4.

```r
# Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): íconos de la PWA.
# Uso, desde la raíz del repo: Rscript <EXPEDIENTE>/anexos/50_sonda_iconos.R [--dir=<carpeta>]
# --dir: carpeta de los íconos (por defecto assets/icons, vía here::here()).
# Chequea que cada PNG exista, se lea con magick, sea PNG y tenga el tamaño esperado.
# Salida: una línea "<archivo> <ancho>x<alto> <formato>" por ícono y "iconos=N errores=K";
# una línea "ERROR <archivo>: <motivo>" por error. Código 0 sin errores, 1 con errores.
args <- commandArgs(trailingOnly = TRUE)
dir_ic <- sub("^--dir=", "", grep("^--dir=", args, value = TRUE))
if (length(dir_ic) == 0) dir_ic <- here::here("assets", "icons")
esperado <- c("icon-192.png" = 192, "icon-512.png" = 512, "icon-maskable-512.png" = 512, "apple-touch-icon.png" = 180)
errores <- character()
for (f in names(esperado)) {
  ruta <- file.path(dir_ic, f)
  if (!file.exists(ruta)) { errores <- c(errores, sprintf("ERROR %s: no existe", f)); next }
  info <- tryCatch(magick::image_info(magick::image_read(ruta)), error = function(e) NULL)
  if (is.null(info)) { errores <- c(errores, sprintf("ERROR %s: no se lee", f)); next }
  cat(sprintf("%s %dx%d %s\n", f, info$width, info$height, info$format))
  if (info$format != "PNG") errores <- c(errores, sprintf("ERROR %s: formato %s", f, info$format))
  if (info$width != esperado[[f]] || info$height != esperado[[f]]) {
    errores <- c(errores, sprintf("ERROR %s: %dx%d, se esperaba %dx%d", f, info$width, info$height, esperado[[f]], esperado[[f]]))
  }
}
cat(sprintf("iconos=%d errores=%d\n", length(esperado), length(errores)))
if (length(errores)) cat(errores, sep = "\n")
quit(status = if (length(errores)) 1 else 0)
```

### 8.5 `50_sonda_precache.mjs` (32 líneas)

Compara el precache de WebP con el catálogo y con el disco. Salida esperada después de T5: `precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8`. Rama: congela T5.

```js
// Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): PRECACHE de ilustraciones.
// Uso, desde la raíz del repo: node <EXPEDIENTE>/anexos/50_sonda_precache.mjs [ruta_service_worker]
// Sin argumento lee service-worker.js. Compara las entradas "./assets/cocktails/*.webp" del archivo
// con las esperadas (<id>.webp y <id>-256.webp por receta de data/recipes.js, más _generica.webp y
// _generica-256.webp) y revisa que cada entrada exista en disco.
// Salida: "precache_webp=N esperadas=E faltan=F sobran=S inexistentes=X cache=<CACHE_VERSION>",
// y una línea "FALTA|SOBRA|INEXISTENTE <ruta>" por diferencia. Código 0 sin diferencias, 1 con diferencias, 2 lectura.
import { readFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join, isAbsolute } from "node:path";

const root = process.cwd();
const arg = process.argv[2];
const swPath = arg ? (isAbsolute(arg) ? arg : join(root, arg)) : join(root, "service-worker.js");
let sw, RECIPES;
try {
  sw = readFileSync(swPath, "utf8");
  ({ RECIPES } = await import(pathToFileURL(join(root, "data/recipes.js")).href));
} catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }

const cache = (sw.match(/const CACHE_VERSION = "([^"]+)"/) ?? [])[1] ?? "NO_ENCONTRADO";
const listadas = [...sw.matchAll(/"\.\/(assets\/cocktails\/[^"]+\.webp)"/g)].map((m) => m[1]);
const esperadas = ["_generica", ...RECIPES.map((r) => r.id)].flatMap((id) => [`assets/cocktails/${id}.webp`, `assets/cocktails/${id}-256.webp`]);
const setL = new Set(listadas), setE = new Set(esperadas);
const faltan = esperadas.filter((p) => !setL.has(p));
const sobran = listadas.filter((p) => !setE.has(p));
const inexistentes = listadas.filter((p) => !existsSync(join(root, p)));
console.log(`precache_webp=${listadas.length} esperadas=${esperadas.length} faltan=${faltan.length} sobran=${sobran.length} inexistentes=${inexistentes.length} cache=${cache}`);
for (const p of faltan) console.log(`FALTA ${p}`);
for (const p of sobran) console.log(`SOBRA ${p}`);
for (const p of inexistentes) console.log(`INEXISTENTE ${p}`);
process.exit(faltan.length || sobran.length || inexistentes.length ? 1 : 0);
```

### 8.6 `50_t5_reescribir_precache.mjs` (36 líneas)

Herramienta de T5 (escribe `service-worker.js`; con `--prueba`, no escribe). Salida esperada: `bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8`. Rama: congela T5.

```js
// Herramienta de T5 del encargo 20261014_ilustraciones_almanaque (barra de autor).
// Reescribe en service-worker.js el bloque contiguo de entradas "./assets/cocktails/*.webp" de PRECACHE
// con <id>.webp y <id>-256.webp de cada receta de data/recipes.js más _generica, en orden de sort() por defecto,
// y cambia CACHE_VERSION de <actual> a <nueva>. Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_t5_reescribir_precache.mjs <actual> <nueva> [--prueba]
// Con --prueba imprime la misma línea de salida y no escribe nada (pasada de impresión previa).
// Salida: "bloque=<inicio>-<fin> antes=<n> despues=<m> cache=<actual>-><nueva>" (más " prueba=sin_escribir" con --prueba).
// Código 0 escrito, o calculado sin escribir con --prueba; 1 sin escribir (bloque no contiguo o CACHE_VERSION distinto
// de <actual>); 2 uso o lectura, incluido un tercer argumento distinto de --prueba.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const [actual, nueva, modo] = process.argv.slice(2);
const prueba = modo === "--prueba";
if (!actual || !nueva || (modo && !prueba)) { console.log("uso: node <herramienta> <cache_actual> <cache_nueva> [--prueba]"); process.exit(2); }
const swPath = join(root, "service-worker.js");
let sw, RECIPES;
try {
  sw = readFileSync(swPath, "utf8");
  ({ RECIPES } = await import(pathToFileURL(join(root, "data/recipes.js")).href));
} catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }
const lineas = sw.split("\n");
const idx = lineas.map((l, i) => (/^  "\.\/assets\/cocktails\/[^"]+\.webp",$/.test(l) ? i : -1)).filter((i) => i >= 0);
if (idx.length === 0 || idx[idx.length - 1] - idx[0] + 1 !== idx.length) { console.log("ERROR bloque de webp vacío o no contiguo"); process.exit(1); }
const decl = `const CACHE_VERSION = "${actual}";`;
if (lineas.filter((l) => l === decl).length !== 1) { console.log(`ERROR CACHE_VERSION distinto de ${actual}`); process.exit(1); }
const nuevas = ["_generica", ...RECIPES.map((r) => r.id)]
  .flatMap((id) => [`assets/cocktails/${id}.webp`, `assets/cocktails/${id}-256.webp`])
  .sort()
  .map((p) => `  "./${p}",`);
const inicio = idx[0], fin = idx[idx.length - 1];
lineas.splice(inicio, idx.length, ...nuevas);
const salida = lineas.map((l) => (l === decl ? `const CACHE_VERSION = "${nueva}";` : l)).join("\n");
if (!prueba) writeFileSync(swPath, salida);
console.log(`bloque=${inicio + 1}-${fin + 1} antes=${idx.length} despues=${nuevas.length} cache=${actual}->${nueva}${prueba ? " prueba=sin_escribir" : ""}`);
```

### 8.7 `20_iconos_pwa.R` (43 líneas)

Script persistente de T4 (va a `R/20_iconos_pwa.R`). Probado en la sesión redactora sobre una copia del repo: escribió los cuatro íconos y la sonda de íconos dio `iconos=4 errores=0`.

```r
# Genera los íconos de la PWA desde una ilustración del set (pendiente P6, D12).
#
# Entrada : assets/cocktails/src/el-cardinale.svg (ilustración elegida para el ícono)
# Salida  : assets/icons/icon-192.png, icon-512.png, apple-touch-icon.png (180 px)
#           y icon-maskable-512.png (ilustración al 80 % sobre papel, dentro de la zona segura)
#
# Los nombres de salida son los que ya citan manifest.json, index.html y service-worker.js,
# así que ninguno de esos archivos cambia.
#
# Uso (desde la raíz del proyecto, en la consola de R o con Rscript):
#   source(here::here("R", "20_iconos_pwa.R"))

library(here)
library(rsvg)
library(magick)

fuente <- here("assets", "cocktails", "src", "el-cardinale.svg")
dir_out <- here("assets", "icons")
escala_maskable <- 0.8       # la zona segura del ícono maskable es el círculo central del 80 %

stopifnot(file.exists(fuente), dir.exists(dir_out))

pintar <- function(px) rsvg(fuente, width = px, height = px) |> image_read()

completos <- c("icon-192.png" = 192, "icon-512.png" = 512, "apple-touch-icon.png" = 180)
for (archivo in names(completos)) {
  pintar(completos[[archivo]]) |>
    image_write(file.path(dir_out, archivo), format = "png")
}

# fondo del maskable: el color medio de la esquina de la ilustración (su papel ya pintado),
# para que no se note el borde entre la ilustración reducida y el fondo
lado <- 512
interior <- round(lado * escala_maskable)
margen <- (lado - interior) %/% 2
ilustracion <- pintar(interior)
rgb_papel <- image_crop(ilustracion, "24x24+0+0") |> image_scale("1x1!") |> image_data(channels = "rgb") |> as.integer()
papel <- rgb(rgb_papel[1], rgb_papel[2], rgb_papel[3], maxColorValue = 255)
image_blank(lado, lado, color = papel) |>
  image_composite(ilustracion, offset = sprintf("+%d+%d", margen, margen)) |>
  image_write(file.path(dir_out, "icon-maskable-512.png"), format = "png")

message("Íconos escritos en ", dir_out, ": ", paste(c(names(completos), "icon-maskable-512.png"), collapse = ", "), ".")
```

### 8.8 Casos de calibración (se escriben en `<TMP>`, fuera del árbol)

`<TMP>/malo.svg` (una línea):

```text
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="x"><text>hola</text></svg>
```

`<TMP>/roto.svg` (una línea):

```text
<svg xmlns="http://www.w3.org/2000/svg"
```

`<TMP>/ids_malo.txt`: dos líneas, `malo` y `roto`. `<TMP>/ids_bueno.txt`: una línea, `bueno`.

Salida esperada de la sonda de SVG sobre el caso malo (19 líneas, código 1):

```text
svg=2 errores=18
ERROR malo: viewBox distinto de 0 0 512 512
ERROR malo: contiene <text
ERROR malo: sin id paper
ERROR malo: sin id pencil
ERROR malo: sin id line
ERROR malo: sin id hatch
ERROR malo: sin id hatch2
ERROR malo: sin id shadow
ERROR roto: librsvg no lo pinta
ERROR roto: viewBox distinto de 0 0 512 512
ERROR roto: sin role=img
ERROR roto: aria-label vacío o ausente
ERROR roto: sin id paper
ERROR roto: sin id pencil
ERROR roto: sin id line
ERROR roto: sin id hatch
ERROR roto: sin id hatch2
ERROR roto: sin id shadow
```

`<TMP>/cal_recetas.mjs` (4 líneas):

```js
export const RECIPES = [
  { id: "cal-a", glass: "Copa Martini", ice: { serve: "none" }, garnish: "Piel de limón" },
  { id: "cal-b", glass: "Vaso imposible", ice: { serve: "cubes" }, garnish: "Sin garnish" }
];
```

Salida esperada de la sonda de lotes sobre `cal_recetas.mjs` (código 1):

```text
recetas=2 con_svg=0 sin_svg=2 lotes=2 huerfanos=36 errores=1
ERROR cal-b: vaso sin familia: Vaso imposible
1	cal-b	SIN_FAMILIA	Vaso imposible	cubes	Sin garnish
2	cal-a	martini	Copa Martini	none	Piel de limón
```

`<TMP>/rut.txt`: una línea con un RUT de prueba, escrita con `bash -c "printf '%s.%s.%s-%s\n' 12 345 678 9 > <TMP>/rut.txt"` para que el literal no aparezca ni en este encargo ni en el log.

## 9. FASE R: auditoría y reparación (penúltima, obligatoria)

Corre siempre, después de la última tarea (incluidas las congeladas) y antes de FASE L, salvo que la sesión se haya detenido antes del commit del encargo (regla 1); en ese caso, su sección se abre igual con `Estado: no ejecutada`. Regla de oro: **la reparación cambia el trabajo, nunca el criterio, la tolerancia, el valor esperado ni la meta**.

1. **Inventario de afirmaciones auditables.**
   - Se deriva del log, no de la memoria: cada línea `obtenido:` y cada cifra de las secciones por fase, cada 🔒 con su comando y el alcance global.
   - Se numera (`R-01`, `R-02`, ...) y se anexa al log **antes** de auditar.
   - Incluye la revisión visual de todas las ilustraciones de T1 y T2 que se commitearon, más los íconos de T4.
2. **Re-derivación independiente:** cada afirmación se re-deriva con un comando distinto del que la produjo.
   - Ejemplos: el conteo de SVG nuevos con `git diff --diff-filter=A --name-only <hash_inicial>..HEAD -- assets/cocktails/src | wc -l` (`esperado: 169`); el de WebP nuevos con `git diff --diff-filter=A --name-only <hash_inicial>..HEAD -- assets/cocktails | grep -c "\.webp$"` (`esperado: 338`); la sonda de SVG sin `--nuevas` sobre los 196 ids del catálogo (`esperado: svg=196 errores=0`) y con `--nuevas` solo sobre los 3 de T1 y los 169 de T2 (`esperado: svg=172 errores=0`).
   - **Panel visual:** 3 subagentes Opus de lectura. El auditor 1 recibe los lotes 1 a 3 y T1; el 2, los lotes 4 a 6 y T4; el 3, los lotes 7 a 9. Cada auditor recibe solo sus filas de `50_t2_lotes.tsv` (y, para T1, las tres filas `id | glass | ice | garnish` de `data/recipes.js`), la sección 4 del encargo y las rutas `assets/cocktails/<id>-256.webp`. Si H12 dio que Read no abre WebP, o si T3 no se completó, el orquestador pinta antes de lanzar el panel cada SVG commiteado a PNG de 256 px en `<TMP>` (`rsvg::rsvg_png()`) y entrega esas rutas. No recibe los retornos de T2 ni el razonamiento del orquestador.
   - Devuelve, por ilustración: si el vaso corresponde a la familia, si el hielo y el garnish coinciden con la fila, si hay texto o fallas de estilo (sin papel, sin halo, contorno distinto), y cada diferencia en una línea. El auditor 2 revisa además que la copa quede dentro del círculo central del 80 % en `icon-maskable-512.png`.
3. **Invariantes 🔒:** el comando de cada uno (sección 5), PASA o FALLA, con salida literal.
4. **Chequeo global de alcance:**
   - `git diff --name-only <hash_inicial>..HEAD` ⊆ la unión de los ALCANCE.
   - `git status --porcelain --untracked-files=all | grep -v -e '^?? <EXPEDIENTE>/50_log.md$' -e '^?? <EXPEDIENTE>/anexos/'`, juzgado por su salida, que debe ser vacía salvo el residuo declarado (el código 1 de `grep -v` sin coincidencias es el resultado correcto).
   - md5 de `<EXPEDIENTE>/50_encargo.md` igual a `encargo_md5`; si no, BLOQUEA.
5. **Regresión completa:** `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs`, con `esperado: pruebas=87 fallas=0`; y la sonda de precache, con `esperado:` la línea de T5.
6. **Control positivo:**
   - Al auditor 3 se le entrega su lista con una fila plantada: la primera fila de su lote 7 con el garnish cambiado a "Rodaja de pepino" (o a "Cereza de cóctel" si el garnish real ya es de pepino), sin decirle cuál. El orquestador la arma con un `node -e` de solo lectura o con `awk` sobre una copia en un directorio temporal.
   - La auditoría vale solo si el auditor marca esa fila. Si no la marca, el panel no discrimina: el veredicto global no puede ser `APROBADO` y se registra.
7. **Veredicto por hallazgo:**
   - **BLOQUEA:** un 🔒 en FALLA, alcance violado o historia divergente. No se repara: se congela la tarea de origen, se registra como duda con pregunta cerrada y, si compromete el repositorio completo, se detiene la sesión y se pasa a FASE L.
   - **REPARA:** una ilustración con vaso, hielo o garnish distinto de su fila, con texto, o que no pasa la sonda; un ícono con la copa fuera de la zona segura; un conteo distinto del esperado por un defecto del propio trabajo.
   - **ADVIERTE:** una diferencia de estilo discutible (color, grosor del halo) sin efecto sobre la spec, o algo que esta sesión no puede medir.
   - Sin hallazgos, "0 hallazgos" se declara junto con el control positivo, o no se declara.
8. **Ciclo de reparación (máximo 2 ciclos).** Por cada REPARA:
   1. Causa raíz.
   2. Arreglo quirúrgico dentro del ALCANCE (el orquestador redibuja el SVG o corrige el script; nunca un subagente sin verificación).
   3. Re-verificación con el mismo chequeo (mirar la ilustración pintada) y con uno distinto (la sonda de SVG con `--nuevas` sobre ese id).
   4. Regeneración: el script de WebP (con `timeout` de 600000 ms; su línea `OK`) y, si se tocó El Cardinale, el de íconos (su línea `Íconos escritos en`).
   5. Regresión.
   6. Commit `fix(auditoria): R-NN <hallazgo>` con rutas explícitas (6.0, paso 4).
   7. Fila en la tabla.

   Cerrado el ciclo, se repiten los pasos 2 a 5 sobre lo tocado; la re-verificación visual la hace el orquestador, sin volver a lanzar el panel. Un hallazgo que sobrevive al segundo ciclo se congela y se registra como pendiente.
9. **Prohibiciones:**
   - Ajustar un criterio, una tolerancia o un valor esperado.
   - Ampliar un ALCANCE.
   - Tocar un 🔒.
   - Borrar o editar evidencia ya escrita en el log.
   - Reparar un BLOQUEA.
   - Delegar una reparación sin verificarla.
10. **Salida:**
    - Tabla `id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación` en el log; la revisión visual completa va a `anexos/50_r_panel.md` y el log cita su md5.
    - Veredicto global, que va al bloque J: `APROBADO`, `APROBADO CON ADVERTENCIAS`, `OBSERVADO` o `BLOQUEADO`.

## 10. FASE L: cierre del log (última, obligatoria)

Corre siempre, también con tareas congeladas, con FASE R en `BLOQUEADO` o con la sesión detenida. FASE L no lleva sección `###`: su contenido es `## Cierre`.

1. **Estado del árbol:** `git status --porcelain --untracked-files=all | grep -v -e '^?? <EXPEDIENTE>/50_log.md$' -e '^?? <EXPEDIENTE>/anexos/'`, juzgado por su salida, que debe ser vacía salvo el residuo declarado y, si rigió la regla 1, `?? <EXPEDIENTE>/50_encargo.md`. Otra cosa se anota en `## Cierre` y no se limpia.
2. **Cierre del log (10.2):** se anexa `## Cierre`. Las secciones por fase no se reescriben.
3. **Bloque J (10.1):** se rellena desde el detalle (hashes de `git log`, conteos de la tabla de auditoría), nunca de memoria.
4. **Ficha (10.4):** `fin` con `date -Iseconds` y `hash_final` con `git rev-parse --short HEAD`. Las demás claves se copian del detalle; ninguna queda `null`, y lo que no se puede medir se escribe `no_medible`.
5. **Validación de la ficha.** Si H13 dio "existe", corre `Rscript "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" --repo=. --validar=<EXPEDIENTE>/50_log.md`, con `esperado: código 0`.
   - Con código 1, corrige desde el detalle y valida otra vez (1 reintento).
   - Si el script falta, la variable no está definida o da código 2, escribe `ficha: no validada (<causa>)` en `## Cierre` y sigue.
6. **Grep de privacidad:**
   - Comando: `bash -c "grep -rnE '[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]' <EXPEDIENTE>/50_log.md <EXPEDIENTE>/anexos; echo codigo=\$?"`, con `esperado: codigo=1`.
   - Con coincidencias, primero se listan, sin tocar nada.
   - Una coincidencia dentro de un hash o de un md5 se registra como falso positivo y no se toca. El RUT de prueba de la calibración no debe aparecer (FASE 0 anota solo el conteo); si aparece, es error propio.
   - Cualquier otra se reemplaza por un conteo antes del commit, y se declara.
7. **Verificación del archivo** (exenta de pre-registro):
   - `ls -l <LOG> && wc -l <LOG>`.
   - `head -1 <LOG>` = `---`.
   - El archivo termina en salto de línea: `[ "$(tail -c 1 <LOG> | wc -l)" -eq 1 ]`.
   - `grep -c '^### FASE' <LOG>` = 7, por los siete títulos fijos de 6.0.
   - `grep -c '^esperado:' <LOG>` = `grep -c '^obtenido:' <LOG>`.
   - `grep -c '^## J' <LOG>` = 1.
   - Lo que falte se anexa en `## Cierre` como `- faltante: <FASE o línea>`.
8. **Índice y commit:**
   - `git add --` del log y de cada archivo de `anexos/`, con la lista armada por `git ls-files --others --exclude-standard -- <EXPEDIENTE>` (así no entra un `.DS_Store`), sin `<EXPEDIENTE>/50_encargo.md` si rigió la regla 1 (el encargo queda sin versionar).
   - Si H13 dio "existe": `Rscript "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R" --repo=. --escribir`, y `git add -- 50_documentacion/encargos/50_indice_encargos.md` si cambió o es nuevo.
   - `git diff --cached --name-only` igual a esa lista.
   - `git commit -m "docs(log): ilustraciones_almanaque" -- <lista>`.
   - Sin push.
9. **Estado de cierre:** qué quedó commiteado, qué no se publica (el push es de Tomás) y el hash de `docs(log)` (`git log -1 --format=%h`).

### 10.1 Bloque J (quince campos, una línea cada uno)

```markdown
## J. Juicio
- Meta y resultado: <qué se pidió> → <cumplida | parcial | no cumplida>.
- Estado por tarea: T1 <estado> · T2 <estado> · T3 <estado> · T4 <estado> · T5 <estado>.
- Commits: <N> en <hash_inicial>..<hash_final>, de los cuales <k> fix(auditoria).
- Auditoría (FASE R): <veredicto>; hallazgos B/R/A = <b>/<r>/<a>; reparados <n>; abiertos <m> (<ids>).
- Auditoría de redacción: nivel 2 (puntaje 3); rondas <r>; BLOQUEA/CORREGIR/MENOR = <b>/<c>/<m>; MENOR abiertos <k>.
- Invariantes: <n>/4 PASA; FALLA: <nombres o ninguno>.
- Cifras críticas: SVG nuevos <n>/169, redibujados <n>/3, WebP nuevos <n>/338, precache <n>/394, CACHE_VERSION <valor>, peso de todos los WebP <KB>.
- Decisiones autónomas de mayor riesgo: hasta 3, con la alternativa descartada.
- Desviaciones respecto del encargo: <dónde | ninguna>.
- Calidad del encargo: <N> defectos (<tipos>); escapo_a: <capa o revisor> | ninguno.
- Dudas abiertas: <N>; las 3 más bloqueantes con su pregunta cerrada.
- Errores propios: <N> registrados.
- Qué debe verificar el revisor por sí mismo: la hoja de contacto y los íconos, a la vista.
- No publicado / queda al usuario: push de los commits; revisión visual de Tomás, incluida la aprobación de los redibujos de T1 y del ícono.
- Ejecución: modo de sesión <xhigh | ultracode>; subagentes <N> (Opus <k> de 15 declarados; intermedios <j>); duración <hh:mm>; compactaciones de contexto <n>.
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
- Grafo: T1 y T2 independientes; T3 requiere T1 y T2; T4 requiere T1; T5 requiere T3; FASE R y FASE L fuera del grafo.
- Plan de concurrencia.
- Topes: 3 intentos, 2 ciclos, 1 reintento.

### 10.4 Ficha (YAML al inicio del log)

```yaml
---
expediente: 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque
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
  - La línea `OK` del script de WebP y el peso total.
  - La línea final de la sonda de precache.
  - Lo que falló o sorprendió; si nada, se dice.
- **Última línea, literal:**

```text
→ Sesión redactora: lee completo `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/50_log.md` (commit docs(log) <hash>, <N> líneas) antes de evaluar. Este reporte es un resumen y no reemplaza al log.
```

## Anexo de auditoría de redacción

- Nivel: 2 (puntaje 3: C6, C7, C8; según puntaje. C8 por `R/20_iconos_pwa.R` y `service-worker.js`).
- Rondas: 2 de 3.
  - Ronda 1: revisores de conformidad y técnico, con simulación de todas las sondas, T3 completo, T4 y T5 sobre copias del repo.
  - Ronda 2: revisor nuevo, con simulación de los comandos cambiados.
- Ronda 1: BLOQUEA 0 · CORREGIR 28 · MENOR 17 (sin deduplicar entre revisores; conformidad C-01 a C-16 y M-01 a M-07, técnico H1 a H22).
  - Los principales: commit por lote que se llevaba la ola entera; residuo de tareas congeladas sin regla; T2 apoyada en plantillas que T1 redibujaba; tiempo del script de WebP (unos 2 minutos) frente al límite de la herramienta Bash; hoja de contacto demasiado alta para mirarla entera; RUT de calibración que llegaba al log; reglas de garnish con "descartado" y "opcional".
- Ronda 2: BLOQUEA 0 · CORREGIR 4 · MENOR 4 (N-01 a N-08).
  - Formato del residuo y borde de `grep -vxFf`; encargo sin versionar bajo la regla 1 en la lista de FASE L; congelamiento de un lote que agota el tope; fuente de P2, P6 y D20.
  - N-03 se resolvió midiendo: la copia que recibieron los revisores era anterior al commit `a88cbd0`, y `PLAN.md` en `a88cbd0` sí trae D20 (línea 27) y la ruta con P2 y P6 (líneas 111 a 115). El marcador cita ahora esas líneas.
  - Las demás correcciones de la ronda 2 las verificó el redactor en la capa 1: recuento de las piezas de la sección 8 (240 líneas, byte a byte), la herramienta de T5 con argumento mal escrito (código 2), `--prueba` (md5 sin cambio) y escritura (`339 1`), y el diff de ola con un residuo sin salto de línea final.
- Abiertos: BLOQUEA 0 · CORREGIR 0 · MENOR 0.
- MENOR abiertos: ninguno.
- Límite declarado:
  - `md5 -q` (macOS) no se simuló: los revisores usaron `md5sum`. Se mide en FASE 0, paso 8.
  - Que Read de Claude Code abra WebP se mide en H12, con rama a PNG.
  - El tiempo del script de WebP en la Mac no se midió (unos 2 minutos en Linux); el `timeout` de 600000 ms lo cubre.
  - La calidad visual de los dibujos no se puede auditar al redactar: la audita el panel de FASE R y, al final, Tomás.
- Condición de la sesión: completa (subagentes y carpeta conectada).
