# Traspaso de cierre v02: barra de autor

## 1. Identificación

| Campo | Valor |
|---|---|
| Proyecto | barra de autor (repo `tomgc/barra_autor`, carpeta local `~/Projects/barra_autor`) |
| Versión del traspaso | v02 |
| Fecha | 2026-10-14 |
| Sesión | 2 (CONTINUATION, del 2026-10-07 al 2026-10-14) |
| Foco | Convertir el catálogo en un almanaque de recetas con fuente (búsqueda, encargo bibliográfico, carga validada, recetas propias archivadas) e ilustrarlo completo con íconos nuevos de la PWA |
| Entorno | Claude (Cowork) con la carpeta local conectada; dos encargos ejecutados por Claude Code en la Mac de Tomás |
| Normativos usados | `POLITICA_PROYECTO.md`: "Versión 6.1 — vigente." · `SETTINGS_Y_PROMPTS_OPERACIONALES.md`: "Versión 41." (knowledge base, leídos al cierre) · `encargo_autonomo_claude_code_v1.md`: "Encargo autónomo a Claude Code dirigido por meta (v1.7)" (copia de la knowledge base usada en los dos encargos; desde SETTINGS Versión 41 se lee del kit) |
| Canal de cierre | Delegado (SETTINGS §2.1): `paquete_cierre_v02.md` en `50_documentacion/andamios/` y `/cierre` en Claude Code; `push_autorizado: no` (el push lo hace Tomás) |
| `main` | `00b0394` previo al commit de cierre (fuente: `git log -1`, esta sesión) |
| Publicación | https://tomgc.github.io/barra_autor/ sigue en `mba-v4` hasta el push de Tomás (hipótesis, verificar con: `curl -s https://tomgc.github.io/barra_autor/service-worker.js \| grep CACHE_VERSION`) |

Archivos principales modificados: `data/recipes.js`, `data/ingredients.js`, `data/collections.js`, `data/demo-user-state.js`, `data/recetas-propias.js` (nuevo), `js/units.js`, `js/lab.js`, `js/engine/estimates.js`, `js/tests.js`, `app.js`, `service-worker.js`, `R/20_iconos_pwa.R` (nuevo), `assets/cocktails/src/*.svg`, `assets/cocktails/*.webp`, `assets/icons/*.png`, `PLAN.md`, `CLAUDE.md`, `README.md`, `50_documentacion/encargos/` (dos expedientes e índice), `50_documentacion/activa/backlog_acumulativo.md` (extraído del traspaso v01), `00_escanear_proyecto.R` y `10_utils/10_locale.R` (instalados desde el kit al cierre).

## 2. Resumen ejecutivo

La sesión se propuso ampliar el catálogo con recetas verificadas y luego ilustrarlas. Tomás entregó su lista mínima, pidió un almanaque único con ingredientes nombrados por tipo y encargó una búsqueda bibliográfica (IBA y canon) que Claude Code ejecutó con 122 candidatas; tras una entrevista sobre las dudas, el catálogo llegó a 218 recetas. Después Tomás decidió que la versión actual muestre solo recetas del almanaque con fuente: las 22 recetas propias quedaron archivadas en `data/recetas-propias.js` y el catálogo quedó en 196 recetas, todas verificadas y con referencia (fuente: node sobre `data/*.js`, esta sesión). Un segundo encargo autónomo dibujó las 169 ilustraciones faltantes, redibujó 3 que ya no coincidían con su spec, generó los WebP, derivó los íconos de la PWA de El Cardinale y subió la caché a `mba-v8`; su auditoría terminó en `APROBADO CON ADVERTENCIAS`. Las 6 dudas del log se contrastaron con sus fuentes y solo Saturn requiere redibujo. Quedan pendientes el push de Tomás (24 commits, más los de este cierre), el redibujo de Saturn, la revisión visual de los redibujos y del ícono, y los diferidos P3, P4 y P5. El estado general es funcional: 87 de 87 pruebas pasan (fuente: sonda de pruebas, esta sesión).

## 3. Estado al cierre

**Funciona** (última ejecución exitosa: 2026-10-14, carpeta local):

- `js/tests.js`: 87 pruebas, 0 fallas (fuente: `node .../50_sonda_pruebas.mjs`, esta sesión).
- Catálogo: 196 recetas y 141 ingredientes; 26 recetas archivadas en `data/recetas-propias.js` (fuente: node sobre `data/*.js`, esta sesión).
- Ilustraciones: 206 SVG fuente y 412 WebP (incluye las 9 recetas archivadas y la genérica) (fuente: `ls | wc -l`, esta sesión); `R/10_ilustraciones_a_webp.R` termina con `OK: 196 recetas` (fuente: log del encargo `20261014_ilustraciones_almanaque`, leído completo en esta sesión).
- Precache de 394 WebP con `CACHE_VERSION` `mba-v8` (fuente: sonda de precache, log del encargo).
- Navegación local sin errores de consola salvo las ilustraciones que faltaban antes del encargo (fuente: Playwright sobre una copia, esta sesión, previo al encargo).

**No verificado o no funciona del todo:**

- Saturn está dibujado como vaso Collins; su ficha (Difford's) pide copa sling.
- Los redibujos de El Cardinale, Gin Tonic y Scotch Highball y el ícono nuevo no tienen la aprobación visual de Tomás.
- El sitio publicado no tiene nada de esta sesión hasta el push.
- La última fila de la hoja de contacto termina en blanco y no en papel (cosmético).

**Delta respecto de v01:** de 36 a 196 recetas, todas con fuente; de 37 a 141 ingredientes, nombrados por tipo; 196 de 196 recetas ilustradas; íconos de la PWA definitivos; de 80 a 87 pruebas; caché de `mba-v4` a `mba-v8`.

## 4. Registro detallado de cambios

La numeración coincide con el backlog (entradas 21 a 30).

21. **Búsqueda de recetas con la lista mínima** · `data/recipes.js`, `data/ingredients.js` · Almanaque y fuentes. Tomás entregó 25 specs y 33 nombres como mínimo y pidió un almanaque único. Se investigaron en IBA, Difford's y Punch y se cargaron en lotes A y B (90 recetas). Por qué: la biblioteca de 36 no cubría su uso. Verificado: `tests.html` sin fallas en cada carga.
22. **Ingredientes por tipo, no por marca** · `data/ingredients.js`, `app.js` · Catálogo de recetas. Renombres (por ejemplo `campari` → "Bitter rojo italiano", `jack-daniels` → "Whiskey de Tennessee") con la marca en `brands` y en `aliases`; Mi barra muestra "Ej.: <marca>". D17. Verificado: prueba "ingredientes no nombrados por marca".
23. **Specs de la casa y criterio mixto** · `data/recipes.js`, `js/units.js`, `js/lab.js`, `js/engine/estimates.js` · Catálogo de recetas. 10 recetas de la casa reescritas con las specs de Tomás; sus versiones de clásicos como fichas propias (D16, hoy reemplazado por D20). Unidades hoja y ramita sin volumen y método licuado con dilución supuesta de 20 % (D18). Verificado: pruebas de unidades y de menta sin volumen.
24. **Encargo de búsqueda bibliográfica** · `50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/` · Almanaque y fuentes. Encargo auditado en 3 rondas; Claude Code entregó 122 candidatas y 79 ingredientes nuevos, con `data/` intacto. Verificado: sonda de validación `errores=0` y lectura completa del log (484 líneas).
25. **Validación y carga de candidatas** · `data/recipes.js`, `data/ingredients.js`, `js/units.js`, `app.js` · Almanaque y fuentes. Entrevista con Tomás: 6 nombres sin spec fuera; Monkey Gland según la IBA con nota; Bamboo según Savoy; Adonis según Punch; hielo con cubos y nota donde la IBA no lo fija. Criterios D19 (jarabe 2:1 × 1,5 redondeado hacia abajo, autor desde 1990, unidades gota y pizca, bases licor, mezcal y cachaça). Catálogo en 218 recetas. Verificado: 85 pruebas en ese momento y prueba en navegador.
26. **Sin recetas de la casa por ahora** · `data/recipes.js` · Catálogo de recetas. El Perfect Negroni, verificado sin referencia, recibió la de Ruhlman en vez de pasar a receta propia. Verificado: prueba "toda receta verificada tiene referencia".
27. **Catálogo solo con fuente (D20)** · `data/recipes.js`, `data/recetas-propias.js`, `data/collections.js`, `data/demo-user-state.js`, `app.js`, `js/tests.js`, `service-worker.js` · Almanaque y fuentes. 22 recetas propias y las specs previas de El Cardinale, Campari & Soda, Gin Tonic y Scotch Highball archivadas sin importar; esos cuatro clásicos con spec de IBA, Punch o Difford's; clásicos sin sufijo; sin colección "house"; Laboratorio visible; `mba-v7`. Verificado: 87 pruebas, incluida la nueva "catálogo solo con recetas verificadas y con fuente".
28. **Pendientes y ruta** · `PLAN.md` §7 y §8 · Planificación y gobernanza. Lista de pendientes y ruta recomendada (push, P2, P6, P5, P3, P4, custom cocktails).
29. **Encargo de ilustraciones e íconos** · `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/`, `assets/cocktails/`, `assets/icons/`, `R/20_iconos_pwa.R`, `service-worker.js` · Identidad visual e iconografía. Encargo auditado en 2 rondas (nivel 2); Claude Code completó las 5 tareas en 13 commits; FASE R `APROBADO CON ADVERTENCIAS` con control positivo detectado. Verificado: lectura completa del log (643 líneas), recuentos de estructura del log y revisión de la hoja de contacto y del ícono maskable en esta sesión.
30. **Evaluación de las dudas del log** · `PLAN.md`, `CLAUDE.md` · Identidad visual e iconografía. 6 agentes contrastaron cada duda con su fuente: Mexican Mule, Mojito, Vieux Carré y Queen's Park Swizzle quedan como están; IBA Tiki no es verificable (la IBA dice "cítricos" sin detallar); Saturn debe dibujarse como copa sling. Registrado en `PLAN.md` §7 (commit `0edd844`).

## 5. Backlog acumulativo

Vive en su archivo canónico `50_documentacion/activa/backlog_acumulativo.md`, extraído del traspaso v01 en el commit `8f4c851` (SETTINGS §2.2.5, segundo cierre). Las entradas de esta sesión viajan en el paquete de cierre. Delta: 10 entradas nuevas (21 a 30); categoría nueva "Almanaque y fuentes", porque Catálogo de recetas habría superado el 25 %; sin reclasificaciones. Total 30 cambios (fuente: recuento con python sobre el reparto, esta sesión).

## 6. Bugs de la sesión

| Síntoma | Causa raíz | Solución | Verificación | Patrón aprendido | Estado |
|---|---|---|---|---|---|
| Perfect Negroni con `validation: "verified"` y sin `references` | Receta cargada en la sesión 1 antes de que existiera la regla "verificada exige referencia" | Referencia de Ruhlman, que coincide con la spec (`data/recipes.js`) | Prueba nueva "toda receta verificada tiene referencia" | Toda regla de catálogo nueva se acompaña de una prueba que recorre el catálogo entero | Resuelto |
| Tres pruebas dependían de recetas que salieron del catálogo (Satan's Tarde, Pajarillo, specs de la casa del Cardinale) | Pruebas de motor escritas sobre datos del catálogo y no sobre casos propios | Reescritas sobre Tom Collins, Sidecar, Negroni Sbagliato y una variante sintética (`js/tests.js`) | 87 de 87 | Una prueba de motor que necesita un caso estable lo construye en la prueba | Resuelto |
| Ilustración de Saturn como vaso Collins | La sonda de lotes del encargo mapeó "Copa sling" a la familia Collins | Pendiente: redibujar como copa sling | Panel de FASE R (A-01) y contraste con Difford's | Una familia de vaso sin referencia propia se dibuja desde la ficha, no desde la familia de la sonda | Pendiente (P7) |

## 7. Aprendizajes y restricciones descubiertas

- **Copia de revisión desde el estado vigente.** Los revisores de un encargo reciben una copia hecha en el mismo turno desde `HEAD`, con su md5 comparado; una copia vieja produce hallazgos falsos (ver §15).
- **Nombre único para cada archivo que se escribe en la carpeta conectada.** Reutilizar un nombre en las salidas hace que se escriba la versión anterior; se verifica siempre el md5 después de escribir (ver §15).
- **El esperado de un encargo no depende de la posición de una línea.** Las salidas que cambian según el entorno (avisos de magick en la Mac) se verifican por patrón (`grep -E`), no por `tail -n`.
- **Recetas propias fuera del catálogo.** Mientras rija D20, toda receta del catálogo es `verified` y con `references`; lo propio vive en `data/recetas-propias.js` y la prueba lo hace cumplir.
- **Ilustraciones: la ficha manda.** Vaso, hielo y garnish salen de `data/recipes.js`; si la ficha parece contradecir la fuente, se contrasta con la fuente antes de corregir (Vieux Carré resultó correcto).

## 8. Decisiones de diseño

Las decisiones vigentes D1 a D20 viven en `PLAN.md` §1 (fuente: `PLAN.md` leído en esta sesión). Nuevas en esta sesión: D16 almanaque único con criterio mixto (reemplazado por D20); D17 ingredientes por tipo; D18 unidades hoja y ramita y método licuado; D19 criterios de carga de candidatas; D20 catálogo solo con recetas con fuente y propias archivadas. Además, decisión del redactor dentro del encargo de ilustraciones: el ícono de la PWA sale de El Cardinale (reversible cambiando `fuente` en `R/20_iconos_pwa.R`). No se replicaron como archivos en `50_documentacion/activa/decisiones/` porque el repo no tiene esa estructura (deuda P4).

## 9. Constantes y parámetros

| Constante | Valor anterior | Valor nuevo | Archivo | Motivo |
|---|---|---|---|---|
| `CACHE_VERSION` | `mba-v4` | `mba-v8` (pasando por v5, v6 y v7) | `service-worker.js` | Cada carga de catálogo o de assets precacheados |
| `NOMINAL_ML` | sin hoja, ramita, gota ni pizca | `leaf: 0`, `sprig: 0`, `drop: 0.05`, `pinch: 0` | `js/units.js` | La menta sumaba 30 ml como `unit` (D18, D19) |
| Dilución de `blend` | no existía | `0.2`, supuesto | `js/engine/estimates.js` | Cocktails & Bars no da dilución para licuados (D18) |
| `METHODS` | stir, shake, build | más `blend` | `js/lab.js` | Recetas licuadas del almanaque |
| `BASE_LABELS` | 10 bases | más licor, mezcal y cachaça | `app.js` | Recetas con base de licor (D19) |

Las demás siguen vigentes en `js/engine/adjust.js`, `js/engine/estimates.js`, `js/engine/scaling.js` y `js/units.js`.

## 10. Arquitectura de archivos

Escáner instalado al cierre: `00_escanear_proyecto.R` (v4) y su guarda `10_utils/10_locale.R`, copiados byte a byte de `plantillas/` del kit en `51b3cae` (fuente: `cmp`, esta sesión; commit `00b0394`); probado sobre una copia del repo, escribió sus cuatro archivos en `50_documentacion/estructura/` (fuente: corrida con Rscript en la sesión redactora). El retrato al cierre lo regenera `/cierre` y queda en `50_documentacion/estructura/estructura_actual.md`. Antes del cierre: 745 archivos versionados, 635 de ellos en `assets/` (fuente: `git ls-files | wc -l`, esta sesión). Cambios de estructura de esta sesión: `50_documentacion/encargos/AAAAMM/AAAAMMDD_<tema>/` con dos expedientes y `50_indice_encargos.md`; `50_documentacion/activa/` con normativos y backlog; `10_utils/`; `R/20_iconos_pwa.R`; `data/recetas-propias.js`. La estructura sigue sin la forma canónica de POLITICA §1.1 (sitio estático): deuda heredada declarada en P4.

## 11. Pendientes y ruta sugerida

### Inventario

| # | Descripción | Tipo | Impacto | Dependencias | Complejidad | Precauciones | Enfoque | Criterio de éxito |
|---|---|---|---|---|---|---|---|---|
| P7 | Redibujar Saturn como copa sling (cuerpo alto acampanado, pie corto, hielo picado, aro de limón con cereza en brocheta) | Mejora visual | Bajo | Ninguna | Baja | Mismos `<defs>` y reglas del encargo de ilustraciones; sin `<metadata>` | Redibujo puntual, `R/10_ilustraciones_a_webp.R`, subir `CACHE_VERSION` | `saturn.svg` con copa con pie, sonda de SVG con `--nuevas` sin errores, WebP regenerados, `mba-v9` |
| P8 | Revisión visual de Tomás de los redibujos de El Cardinale, Gin Tonic y Scotch Highball y del ícono | Mejora visual | Medio | Push | Baja | El Cardinale y Gin Tonic eran plantillas aprobadas | Mirar la hoja de contacto y la app instalada | Aprobación registrada o lista de ajustes |
| P3 | Confirmar en el iPhone real los márgenes y el ícono nuevo | Bug activo (sin confirmar) | Medio | Push y reinstalar la app | Baja | iOS conserva nombre e ícono hasta reinstalar | Captura tras reinstalar | Título bajo la barra de estado, franja inferior ≤ 20 px e ícono de El Cardinale |
| P4 | Decidir el encaje del repo en la gobernanza (estructura canónica, `ESTADO.md`, `10_configuracion.R` con la guarda de locale, cartera, expediente del encargo de iconografía de 2026-10-07); el escáner ya quedó instalado | Deuda técnica | Medio | Decisión de Tomás | Media | Sitio estático en GitHub Pages: no romper rutas publicadas | Proponer adaptación mínima o excepción declarada | Decisión registrada y aplicada; cierre siguiente por el canal que corresponda |
| P5 | Confirmar proporción del jarabe de goma y graduaciones supuestas | Documentación | Bajo | Etiquetas de las botellas | Baja | Son valores de cálculo, no de spec | Leer etiquetas y ajustar `data/` | `abvNote` y notas de jarabe con valores reales |
| P9 | Custom cocktails: reactivar `data/recetas-propias.js` | Funcionalidad | Medio | Decisión de Tomás (D20) | Media | No mezclar con el almanaque con fuente | Etapa propia, con vista separada | Recetas propias visibles sin romper la prueba de catálogo con fuente |
| P10 | Hoja de contacto: la última fila incompleta termina en blanco | Mejora visual | Bajo | Ninguna | Baja | `R/10_ilustraciones_a_webp.R` es el script estable | Rellenar con papel los huecos de la última fila | Hoja sin zonas blancas |

### Evaluación de deuda técnica

- `app.js` concentra la interfaz en 1276 líneas (fuente: `wc -l app.js`, esta sesión); zona frágil para cambios (C.5). Oportunidad: separar vistas en `js/views/`.
- Estructura no canónica, sin escáner ni `ESTADO.md` (P4).
- La precarga de 394 WebP (unos 6 MB) se hace en la primera visita; puede pesar en una red móvil lenta.

### Auditoría de cierre (POLITICA 5.6, preguntas "Cierre")

| # | Pregunta | Respuesta |
|---|---|---|
| 2 | ¿El pipeline corre de cero sin intervención manual? | Sí para la app (estática); los dos scripts R corren solos con `source(here::here("R", ...))` |
| 5 | ¿Cada transformación crítica tiene check de validación? | Sí: 87 pruebas, chequeo de faltantes en el script de WebP y sondas del encargo |
| 6 | ¿Outputs reproducibles e idempotentes? | Sí para los WebP; la hoja de contacto y el ícono maskable cambian de bytes en cada corrida (PNG con fecha), sin cambio visible |
| 7 | ¿Decisiones metodológicas como constantes nombradas? | Sí (`RULES`, dilución, `NOMINAL_ML`, `escala_maskable`) |
| 8 | ¿Nombres sin tildes, ñ ni espacios? | Sí en lo nuevo; sigue el expediente de 2026-10-07 con guiones (`encargos/2026-10-07_iconografia_claude_code.md`): no → P4 |
| 9 | ¿Guarda `asegurar_locale_utf8()` instalada? | No aplica estructura R canónica; los scripts R no la tienen → P4 |

### Compuerta de dudas

3 dudas registradas.

| supuesto | predicado | medicion |
|---|---|---|
| La app publicada con `mba-v8` instala y funciona sin conexión pese a precargar unos 6 MB | Tras el push, la caché `mba-v8` existe con 394 WebP y la app abre sin red | Abrir el sitio publicado, revisar Cache Storage en las herramientas del navegador y recargar sin red |
| librsvg pinta las 172 ilustraciones nuevas o redibujadas igual que el navegador | Ninguna WebP difiere visiblemente de su SVG abierto en Chrome | Comparar en Chrome una muestra de 10 SVG contra sus WebP |
| Un respaldo exportado antes de esta sesión se importa sin advertencias nuevas, aunque traiga estado de recetas archivadas | La importación de un respaldo antiguo da su resumen sin errores y las recetas archivadas no aparecen en el catálogo | Importar un respaldo antiguo en la app publicada |

### Compuerta de repositorio

La ejecuta `/cierre` con el instrumento vigente; su resultado viaja en el eco del cierre. Estado previo medido en esta sesión (fuente: comandos git en la carpeta local): árbol limpio, sin stash, rama `main`, 28 commits por delante de `origin/main` (falta el push de Tomás), 0 archivos de datos versionados. Escáner instalado en `00b0394`; sin `ESTADO.md` (P4). Encargos: `/cierre` informó en su primera corrida que la ficha del log `20261014_ilustraciones_almanaque` es inválida en `invariantes` (IE2, ADVIERTE); el log está congelado y no se edita.

### Ruta sugerida para la próxima sesión

1. **Push** (Tomás), antes de abrir. Criterio: `git rev-list --count origin/main..main` = 0.
2. **P7, Saturn**, ajuste corto al inicio. Criterio: el de la tabla.
3. **P8 y P3**, revisión visual y captura del iPhone, si Tomás las trae. Criterio: aprobación o lista de ajustes.
4. **P4**, decisión de gobernanza, si Tomás quiere que los cierres pasen por `/cierre`.

Diferir: P5 (requiere las etiquetas), P9 (en pausa por D20), P10 (cosmético).

## 12. Instrucciones específicas para la próxima sesión

- ⚠️ NO agregar al catálogo recetas sin `references` ni con `validation` distinta de `verified` mientras rija D20.
- ⚠️ NO nombrar un ingrediente por su marca: la marca va en `brands`.
- ⚠️ NO usar mayúsculas sostenidas (salvo siglas), diminutivos ni negritas en exceso en textos de la app.
- ✅ ANTES de tocar el repo desde la VM de Cowork, pedir permiso de borrado en la carpeta.
- ✅ ANTES de escribir un archivo en la carpeta conectada desde la nube, usar un nombre de salida único y verificar el md5 después.
- ✅ ANTES de lanzar revisores de un encargo, armar su copia del repo desde `HEAD` en el mismo turno.
- 🔒 La marca es "barra de autor", en minúsculas, en todo texto visible.
- 🔒 El catálogo es inmutable: el estado del usuario vive en localStorage (`mba_*`).
- 🔒 Autor de commits: `tomgc <10123542+tomgc@users.noreply.github.com>`. El push lo hace Tomás.
- 🔒 Al publicar cambios de la app, subir `CACHE_VERSION` en `service-worker.js`.

## 13. Fragmentos de código de referencia

Sin patrones nuevos fuera del código: los estables viven en `README.md` y `CLAUDE.md`; los nuevos de esta sesión están versionados y comentados en `R/20_iconos_pwa.R` y en las sondas de los dos expedientes de `50_documentacion/encargos/202610/`.

## 14. Reapertura

**Mensaje de apertura pre-armado:**

> Sesión CONTINUATION de barra de autor. El protocolo (`POLITICA_PROYECTO.md`, `SETTINGS_Y_PROMPTS_OPERACIONALES.md`, `encargo_autonomo_claude_code_v1.md`) vive en la knowledge base del Project y se lee desde ahí. Adjunto `traspaso_cierre_v02.md`. Estado: catálogo de 196 recetas con fuente, todas ilustradas, íconos nuevos de la PWA, 87 pruebas en verde y caché `mba-v8`; cierre v02 por `/cierre`. Foco propuesto: P7, redibujar Saturn como copa sling, y luego la revisión visual de los redibujos y del ícono (P8).

**Documentos para la próxima sesión:**

1. *Protocolo en knowledge base (no se adjuntan):* `POLITICA_PROYECTO.md`, `SETTINGS_Y_PROMPTS_OPERACIONALES.md`.
2. *Opcionales:* `encargo_autonomo_claude_code_v1.md` (knowledge base) si P7 se hace por encargo; `CLAUDE.md` si la sesión corre en Claude Code.
3. *Específicos (se adjuntan):* `50_documentacion/traspasos/traspaso_cierre_v02.md`. La carpeta local `barra_autor` conectada basta para leer `data/recipes.js`, `PLAN.md` y el backlog.

**Nota final:** si algún archivo listado cambió entre sesiones, adjuntar la versión más actualizada y avisarlo en el mensaje de apertura.

## 15. Errores del asistente

| momento | disparador | que_paso | regla_violada | causa_raiz | salvaguarda_presente | patron | gatillo_observable | intentos_previos | costo |
|---|---|---|---|---|---|---|---|---|---|
| Acuse de apertura | asistente lo señaló espontáneamente | Se comunicó "29 ingredientes marcados inInitialInventory" con marcador "(fuente: recuento sobre data/*.js, esta sesión)" antes de correr el recuento; el recuento posterior dio 29 (30 coincidencias menos la línea de comentario) | SETTINGS §1.2.6, marcador de fuente: las cifras solo admiten un recuento programático del mismo turno | Se contó a la vista sobre el archivo leído y se escribió el marcador como si el comando ya hubiera corrido | SETTINGS, POLITICA §0.6, userPreferences | PAT-01, cifra con marcador de un comando aún no ejecutado | cifras-datos: cifra emitida sin recuento previo en el turno | 0 | ninguno (la cifra resultó correcta) |
| Redacción del encargo de búsqueda bibliográfica | asistente lo señaló espontáneamente (capa 1 de la auditoría de redacción) | El borrador declaró 14, 146 y 56 líneas para las tres sondas antes de contarlas; `wc -l` dio 13, 124 y 45 | SETTINGS §1.2.6, marcador de fuente: toda cifra sale de un recuento programático del mismo turno | Se estimó el largo de las sondas al escribir el borrador, en vez de contarlo después de incrustarlas | SETTINGS, encargo_autonomo v1.7 §2.13.2 capa 1 | PAT-01, cifra de encargo sin recuento | encargos-premisas: cifra del encargo escrita antes de medirla | 0 | ninguno (corregido antes de entregar) |
| Evaluación del log del encargo de búsqueda (defecto 1 de «Calidad del encargo») | Claude Code lo registró en el log | El encargo fijó las unidades sin gota ni pizca, aunque IBA y Difford's las usan; los subagentes las cargaron como dash o unit con nota | encargo_autonomo v1.7 §2.13.2, capa 2: el revisor técnico busca los estados que el encargo no prevé | El modelo de unidades se copió del catálogo actual sin contrastarlo con las fuentes que se iban a leer | encargo_autonomo v1.7 | PAT-07, restricción leída no propagada | encargos-premisas: enum cerrado de unidades sin medir contra las fuentes | 0 | 8 recetas con nota de equivalencia; 1 duda abierta |
| Evaluación del log (defecto 2) | Claude Code lo registró en el log | El enum de baseSpirit no tenía valor para bases de licor; Grasshopper y Carajillo salieron del JSON | encargo_autonomo v1.7 §2.13.2, capa 2 | El enum se tomó de BASE_LABELS de la app sin preguntar qué recetas del canon lo rompen | encargo_autonomo v1.7 | PAT-07, restricción leída no propagada | encargos-premisas: enum cerrado sin caso de calibración con base de licor | 0 | 2 recetas fuera; 1 duda abierta |
| Evaluación del log (defecto 3) | Claude Code lo registró en el log | El encargo mandó reparar sin commit en anexos/, pero la ficha del kit cuenta `reparados` por commits fix(auditoria): la ficha dice 0 con 2 reparaciones reales | encargo_autonomo v1.7 §4.4 (correspondencias del validador) | No se cruzó la decisión de no commitear anexos con la tabla de correspondencias de la ficha | encargo_autonomo v1.7 | PAT-13, criterio que mide un proxy | encargos-premisas: campo de ficha derivado de commits que el encargo prohíbe | 0 | ficha con un conteo que no refleja el log |
| Entrega del encargo de ilustraciones al repo | asistente lo señaló espontáneamente (md5 de verificación posterior) | `device_commit_files` escribió en el expediente nuevo el encargo anterior (md5 d8960ec…) porque se reutilizó el nombre `/mnt/user-data/outputs/50_encargo.md`, ya usado para el encargo de búsqueda; se corrigió copiando a un nombre único y verificando md5 03c5bfa… | SETTINGS §1.2.6: nada se reporta sin chequeo observable intermedio | El mismo defecto ya se había corregido antes en esta sesión y no se convirtió en regla (nombre único por entrega) | Verificación de md5 tras escribir | PAT-01, afirmación sin medición previa del artefacto | entrega-archivos: escritura a la carpeta del titular desde una ruta de salida reutilizada | 1 | un ciclo de escritura; sin efecto en el repo (archivo sin versionar) |
| Auditoría de redacción, ronda 2 | revisor de la ronda 2 (N-03) | Los revisores recibieron una copia del repo anterior al commit `a88cbd0` (sin D20 ni la ruta de §7 en `PLAN.md`), lo que produjo un hallazgo falso sobre la fuente de P2, P6 y D20 | encargo_autonomo v1.7 §2.13.2, capa 2: los revisores reciben copias de los archivos que el encargo toca | La copia se armó desde un tar previo de la sesión en vez de rehacerla desde el estado vigente | Hallazgo resuelto midiendo `PLAN.md` en el repo | PAT-01, insumo no vigente tomado como actual | encargos-premisas: copia de revisión sin md5 contra HEAD | 0 | un hallazgo falso; ningún cambio de fondo en el encargo |
| Evaluación del log del encargo de ilustraciones (defecto 1 de «Calidad del encargo») | Claude Code lo registró en el log | T3 paso 1 esperaba las líneas `Convertidas` y `OK` en un `tail -3`; en la Mac la primera de las tres es el aviso de carga de magick (`Disabled features: ...`), sin efecto en la ejecución | encargo_autonomo v1.7 §2.13.2, capa 2: predicciones de salida que no se cumplirían | La simulación se corrió en Linux, donde magick no imprime ese aviso, y el esperado se fijó por línea de posición y no por patrón | Revisor técnico con simulación | PAT-07, restricción leída no propagada (entorno de simulación distinto del de ejecución) | encargos-premisas: esperado posicional sobre una salida que depende del entorno | 0 | ninguno (Claude Code lo interpretó bien) |
| Cierre de la sesión 2 | usuario lo corrigió | Se cerró por fallback manual (traspaso escrito y commiteado por el asistente, v01 archivado a mano) en vez de entregar el paquete de cierre para `/cierre`, con el argumento de que el repo está fuera de la cartera, aunque `/apertura` ya había corrido en este repo | SETTINGS §2.1, ejecución delegada del cierre: canal por defecto; el fallback solo con Claude Code no disponible, repo fuera de la cartera o emergencia, y `/apertura` demostró que el canal delegado opera aquí | Se copió el canal del cierre v01 sin volver a evaluar sus condiciones con el estado actual del repo | SETTINGS, userPreferences | PAT-07, restricción leída no propagada | restriccion-no-propagada: el eco de `/apertura` de esta sesión mostraba el canal delegado operativo en el repo | 0 | un commit de cierre revertido y el cierre rehecho como paquete |
| Paquete de cierre v02, primera corrida de `/cierre` | herramienta lo detectó (F0.6, BLOQUEA) | `settings_version` transcribió la línea de encabezado de SETTINGS Versión 39 (knowledge base y `activa/`), mientras el kit sincronizado está en Versión 41 | SETTINGS §2.1, traza obligatoria `settings_version` y repropagación: el paquete se redacta contra el normativo vigente del kit | Se tomó la knowledge base como fuente de la versión sin medir la del kit, que no estaba montado en la sesión | SETTINGS | PAT-01, versión afirmada desde una copia y no desde la fuente que la gobierna | afirmar-sin-leer: encabezado de SETTINGS del kit no leído antes de emitir el paquete | 0 | un `/cierre` detenido y el paquete reemitido |
| Paquete de cierre v02, primera corrida de `/cierre` | herramienta lo detectó (matriz §2, BLOQUEA) | El front matter declaró `escaner: 00_escanear_proyecto.R` con `sello_escaner: regenerar`, aunque el propio traspaso (§10) declaraba que el repo no tiene escáner | SETTINGS §2.1, esquema del paquete: `sello_escaner` lleva el sello real o `regenerar` de un escáner que exista | Se copiaron los valores por defecto del esquema sin contrastarlos con el estado del repo ya medido en la misma sesión | SETTINGS | PAT-07, restricción leída no propagada | restriccion-no-propagada: traspaso §10 con "sin escáner" y front matter que pide regenerarlo | 0 | un `/cierre` detenido |

Registro llevado en el momento de cada error (fuente: `errores_sesion_02.md`, esta sesión); 11 filas.

**Fricciones:**

- Ninguna fricción expresada por Tomás quedó registrada en esta sesión.
