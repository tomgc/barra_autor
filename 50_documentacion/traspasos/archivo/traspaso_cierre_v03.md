# Traspaso de cierre v03: barra de autor

## 1. Identificación

| Campo | Valor |
|---|---|
| Proyecto | barra de autor (repo `tomgc/barra_autor`) |
| Versión del traspaso | v03 |
| Fecha | 2026-12-22 |
| Sesión | 3 (CONTINUATION) |
| Foco | Rehacer la arquitectura de datos, duplicar el recetario con 200 recetas auditadas y sumar funcionalidades (Modo Barra paso a paso, Noche en casa, estado de las botellas y compras) |
| Entorno | Claude con la carpeta del proyecto y la del kit conectadas (máquina con macOS); un encargo ejecutado por Claude Code. Modelo al cierre: `claude-opus-5-6` |
| Normativos usados | `POLITICA_PROYECTO.md`: "Versión 6.9 — vigente."; `SETTINGS_Y_PROMPTS_OPERACIONALES.md`: "Versión 57." (del kit, leídos en esta sesión). La copia de `activa/` está en "Versión 56." y la sincroniza `/cierre` |
| Canal de cierre | Delegado (SETTINGS §2.1), `push_autorizado: no`: el push lo hace Tomás |
| `main` | `66a6ead`, previo al commit de cierre (fuente: `git log`, esta sesión) |
| Publicación | El sitio sirve `mba-v15`; `mba-v16` espera el push (fuente: `curl` al sitio y `git status -sb`, esta sesión) |

Archivos principales modificados: `catalogo/` (nuevo, fuente del catálogo), `data/*.js` (generados), `R/10`, `R/11`, `R/30` a `R/34`, `10_utils/20_catalogo.R`, `10_utils/30_color.R`, `10_utils/31_ilustracion.R`, `app.js`, `js/engine/` (`matching`, `steps`, `specs`, `stock`, `night`, `discovery`, `scaling`, `estimates`), `js/storage.js`, `js/backup.js`, `js/units.js`, `js/tests.js`, `service-worker.js`, `assets/cocktails/`, `PLAN.md`, `CLAUDE.md`, `README.md` y el expediente `50_documentacion/encargos/202612/20261222_recetario_ola_1/`.

## 2. Resumen ejecutivo

Tomás pidió repensar el proyecto: un recetario mucho más amplio, una arquitectura de datos que lo soporte y funcionalidades coherentes con la meta. El catálogo pasó a un archivo por receta con un compilador en R que valida todo antes de escribir. Un encargo a Claude Code reunió 200 recetas con doble lectura de su fuente; Tomás decidió cargarlas todas y quitar después la que no le guste, y pidió una auditoría externa, que encontró siete problemas graves ya corregidos. La app ganó el Modo Barra paso a paso, la spec por fuente, la página de ingrediente, Noche en casa, el estado de las botellas y la lista de compras. Un trago al que le falta su ingrediente principal ya no se da por posible. Antes de cerrar se releyeron las 126 specs anteriores sin contrastar y se corrigieron ocho recetas. El estado es funcional: 396 recetas, 175 ingredientes, 119 pruebas sin fallas y ninguna spec con la fuente por confirmar (fuente: `R/30_compilar_catalogo.R` y la sonda de pruebas, esta sesión). Falta el push de Tomás y su revisión visual en el teléfono.

## 3. Estado al cierre

**Funciona** (última ejecución: 2026-12-22):

- Pruebas de la app: 119, 0 fallas (fuente: `50_sonda_pruebas.mjs` en la carpeta del proyecto, esta sesión).
- Compilador: 396 recetas, 403 specs y 175 ingredientes (fuente: `R/30_compilar_catalogo.R`, esta sesión).
- Compositor de ilustraciones: 23 pruebas, 0 fallas; revisor de candidatas: 43 pruebas, 0 fallas y 2 omitidas porque ya no hay specs por confirmar (fuente: `R/33` y `R/32`, esta sesión).
- Cantidades: las 200 recetas nuevas coinciden con una tercera lectura independiente de su página, salvo el agua y los amargos que la nota ya explica (fuente: guion de comparación contra las lecturas de la auditoría, esta sesión).
- Sitio publicado con `mba-v15`: 847 archivos iguales a los del repositorio, 118 pruebas sin fallas, migración desde el esquema 1 y apertura sin red (fuente: comparación por md5 y Chrome, esta sesión).

**No verificado:** la app en el iPhone real (P3) y el gusto de Tomás por las ilustraciones redibujadas y el ícono (P8).

**Delta respecto de v02:** de 196 a 396 recetas; de 141 a 175 ingredientes; de 87 a 119 pruebas; caché de `mba-v8` a `mba-v16`; esquema de datos del usuario de 1 a 2.

## 4. Registro detallado de cambios

La numeración coincide con el backlog (entradas 31 a 43).

31. **Coautoría de la herramienta.** `50_documentacion/activa/50_equivalencia_hashes.md`, `CLAUDE.md`. Publicación y repositorio. Se registraron las equivalencias del historial ya reescrito y la regla de no llevar esas líneas. Verificado: 0 coincidencias en los commits nuevos.
32. **Saturn como copa sling (P7).** `assets/cocktails/`. Identidad visual. Verificado: `R/10` termina en `OK`.
33. **Arquitectura de datos.** `catalogo/`, `10_utils/20_catalogo.R`, `R/30_compilar_catalogo.R`, `js/`, `service-worker.js`. Arquitectura de datos. Un archivo por receta, vocabularios cerrados, specs por fuente, índices en memoria, tarjetas por tandas y caché propia de ilustraciones (D21, D22). Por qué: el archivo único no soportaba cientos de recetas. Verificado: equivalencia receta por receta.
34. **Modo Barra paso a paso, spec por fuente y página de ingrediente (N1 a N3).** `js/engine/steps.js`, `js/engine/specs.js`, `app.js`. Interfaz y experiencia. Verificado: pruebas y recorrido en Chrome.
35. **Primera ola del recetario.** Expediente `20261222_recetario_ola_1`, `R/31_revisar_candidatas.R`, `R/32_probar_revision.R`. Almanaque y fuentes. Encargo auditado en dos rondas; 200 recetas con doble lectura. Verificado: log leído completo y evaluado.
36. **Ilustraciones compuestas desde los datos (D23).** `R/11_componer_ilustraciones.R`, `10_utils/30_color.R`, `10_utils/31_ilustracion.R`, `assets/cocktails/piezas/`. Identidad visual. Verificado: 23 pruebas y estilo aprobado por Tomás.
37. **Noche en casa (N4).** `js/engine/night.js`, `app.js`. Interfaz y experiencia. Carta, cantidades, compras y preparación previa. Verificado: pruebas y recorrido en Chrome.
38. **Estado de las botellas y compras (N5, D24).** `js/engine/stock.js`, `js/storage.js`, `js/backup.js`. Motores de cálculo. Verificado: pruebas de migración y de compras.
39. **Carga completa con auditoría externa (D26, D27).** `R/34_cargar_candidatas.R`, `catalogo/`, `js/engine/matching.js`, `js/units.js`. Almanaque y fuentes. Detalle en `anexos/50_auditoria_externa.md`. Verificado: cuatro pruebas nuevas que impiden que los errores vuelvan.
40. **El ingrediente principal no se reemplaza por otro distinto (D28).** `catalogo/ingredientes.json`, `js/engine/matching.js`. Motores de cálculo. Con la barra inicial, de 74 a 69 recetas posibles.
41. **Dudas resueltas antes de cerrar (D29, D30).** `catalogo/recetas/`, `js/engine/matching.js`. Almanaque y fuentes. Relectura de 126 specs, ocho recetas corregidas y agua siempre disponible. Verificado: comparación con guion y 119 pruebas.
42. **Guía para trabajar con Claude Opus 5.6.** `50_documentacion/activa/50_aprovechar_opus_5_6.md`, `CLAUDE.md`. Planificación y gobernanza.
43. **Aclaración del backlog.** Planificación y gobernanza. Cierra el pendiente 4 de la ruta.

## 5. Backlog acumulativo

Vive en `50_documentacion/activa/backlog_acumulativo.md`. Delta: 13 entradas nuevas (31 a 43) y una categoría nueva, "Arquitectura de datos"; sin reclasificaciones.

## 6. Bugs de la sesión

| Síntoma | Causa raíz | Solución | Verificación | Patrón aprendido | Estado |
|---|---|---|---|---|---|
| Los pasos mandaban agitar soda, tónica o ginger beer (12 recetas) | La línea con gas no llevaba `top: true` | Dato corregido en `catalogo/recetas/` | Prueba "Lo que tiene gas nunca se agita" | Una receta se da por buena leyendo los pasos que arma la app | Resuelto |
| Los pasos omitían el agitado sin hielo (20 recetas) | La nota lo decía y `ice` no | `dryShake` y `dryShakeLast` | Prueba "Si la nota pide agitar sin hielo" | Lo que ejecuta la app va en datos, no en la nota | Resuelto |
| Un clavo o una rodaja sumaban 30 ml al trago | `NOMINAL_ML.unit` valía 30 para todo | `PIECE_ML` por ingrediente (`js/units.js`) | Prueba de volumen de unidades | Un valor por omisión que afecta un cálculo se declara por caso | Resuelto |
| Media lima se mostraba como una | Redondeo siempre hacia arriba | `js/engine/scaling.js` y `practicalAmount` | Prueba "Media unidad se muestra como media" | Se redondea hacia arriba solo lo que no se puede dividir | Resuelto |
| Duchess aparecía incompleta por "Agua fría" | El agua era un ingrediente más del inventario | `ALWAYS_THERE` | Prueba "El agua nunca falta" | Lo que hay en toda casa no se inventaría | Resuelto |
| El Laboratorio mostraba "undefined" en cuatro unidades | `UNIT_SHORT` incompleto | `app.js` | Prueba "Toda unidad del catálogo tiene nombre" | Un vocabulario nuevo se prueba contra todos los que lo muestran | Resuelto |

## 7. Aprendizajes y restricciones descubiertas

- **La lectura web entrega un extracto.** Puede omitir una línea o su cantidad; una diferencia entre lecturas se cierra citando la línea exacta con todas sus unidades (caso Brandy Daisy).
- **Los lectores no ven lo cargado.** Leer primero la página y comparar después con un guion encontró errores que las revisiones con el dato a la vista no vieron.
- **Un veredicto de guion se mira antes de comunicarlo.** El "ninguna" de `R/31` era falso en cinco de cinco recetas: no reconoce "unas gotas", una mezcla separada en partes ni una miel convertida.
- **La carga se ensaya en una copia** con todos los pasos (`R/34`, `R/11`, `R/10 --solo-nuevas`, `R/30`, pruebas) antes de tocar el repositorio.

## 8. Decisiones de diseño

Viven en `PLAN.md` §1. Nuevas: D21 caché de ilustraciones aparte; D22 catálogo v2; D23 ilustraciones compuestas; D24 botellas en estados a ojo; D25 unidades rodaja y gajo; D26 carga completa y retiro posterior; D27 reemplazos que quitan el sabor central; D28 ingrediente principal; D29 correcciones contra la fuente; D30 agua siempre disponible. La propuesta de arquitectura, con alternativas, está en `50_documentacion/activa/50_propuesta_arquitectura.md`.

## 9. Constantes y parámetros

| Constante | Valor anterior | Valor nuevo | Archivo | Motivo |
|---|---|---|---|---|
| `CACHE_VERSION` | `mba-v8` | `mba-v16` | `service-worker.js` | Cada publicación |
| `SCHEMA_VERSION` | 1 | 2 | `js/storage.js` | Compras y noches |
| `NOMINAL_ML.unit` | 30 | 0, con `PIECE_ML` por ingrediente | `js/units.js` | D25 |
| `ALWAYS_THERE` | no existía | `water` | `js/engine/matching.js` | D30 |
| `base` en `substitutes` | no existía | `true` en las sustituciones que valen como principal | `catalogo/ingredientes.json` | D28 |

Las demás, vigentes en `js/engine/` y `js/units.js`.

## 10. Arquitectura de archivos

1938 archivos versionados (fuente: `git ls-files | wc -l`, esta sesión). Cambio principal: `catalogo/` es la fuente y `data/*.js` se genera; no se edita a mano. El último retrato en disco es del 2026-12-08; `/cierre` lo regenera.

## 11. Pendientes y ruta sugerida

### Inventario

| # | Descripción | Tipo | Impacto | Dependencias | Complejidad | Precauciones | Enfoque | Criterio de éxito |
|---|---|---|---|---|---|---|---|---|
| N9 | Mi barra desde fotos: identificar botellas, nivel a ojo y graduación, y proponer el inventario | Funcionalidad | Alto | Fotos de Tomás de sus estantes y etiquetas | Media | Nada se guarda sin que él lo confirme; las fotos no se versionan (repositorio público) | Leer las fotos, proponer una tabla y entregar un respaldo importable con `js/backup.js` | Mi barra coincide con su barra real y P5 queda cerrado |
| P8 | Revisión visual de El Cardinale, Gin Tonic, Scotch Highball y el ícono | Mejora visual | Medio | Capturas de Tomás | Baja | Uno por turno | Capturas con lo que no le gusta marcado | Aprobación o ajustes hechos |
| P3 | Márgenes e ícono en el iPhone real | Bug activo (sin confirmar) | Medio | Captura del iPhone | Baja | iOS conserva el ícono hasta reinstalar | Captura tras reinstalar | Título bajo la barra de estado e ícono correcto |
| P5 | Proporción del jarabe y graduaciones supuestas | Documentación | Bajo | Fotos de etiquetas (N9) | Baja | Son valores de cálculo | Leer etiquetas | Valores reales en `catalogo/ingredientes.json` |
| P11 | Segunda ola de recetas | Funcionalidad | Alto | Ninguna | Alta | Sin Imbibe, Liquor.com ni Saveur por lectura automática; la auditoría externa y la revisión de los pasos van dentro del encargo | Encargo a Claude Code con el modelo vigente de su celda | Recetas nuevas con tres lecturas y los pasos revisados |
| P13 | Funcionalidades N6 a N8 y técnicas animadas en el Modo Barra | Funcionalidad | Medio | Decisión de Tomás | Media | Sin dependencias y sin red | Una maqueta por decisión | La elegida, publicada |
| P16 | Limpieza que dejó la auditoría: garnish escritos de varias maneras en las recetas anteriores, "Orange Bitters" en inglés, recetas casi iguales y tope de Low ABV | Deuda técnica | Bajo | Aprobación de Tomás para los textos | Baja | No tocar cantidades | `anexos/50_auditoria_externa.md`, última lista | Un solo nombre por garnish |
| P17 | `R/31` da "ninguna" cuando la fuente trae una línea sin cifra, una mezcla o una miel convertida | Deuda técnica | Bajo | Ninguna | Baja | Tiene su arnés, `R/32` | Informar "revisar a mano" en esos casos | Un caso de prueba por cada uno |
| P4 | Encaje del repositorio en la gobernanza: `ESTADO.md`, bloque 6 de versionado, tres archivos de octubre sin autorización, `index.html` y `tests.html` alcanzados por el `.gitignore` | Deuda técnica | Medio | Decisión de Tomás | Media | Sitio estático: no romper rutas publicadas | Excepción declarada o adaptación mínima | La compuerta de repositorio pasa |
| P9 | Recetas propias (`data/recetas-propias.js`) | Funcionalidad | Medio | Decisión de Tomás (D20) | Media | No mezclar con el almanaque | Etapa propia | Visibles sin romper la prueba de fuentes |

### Evaluación de deuda técnica

- `app.js` tiene 1831 líneas (fuente: `wc -l`, esta sesión): sigue siendo la zona frágil. Oportunidad: separar vistas en `js/views/`.
- Los textos de las 196 recetas anteriores no siguen el vocabulario de garnish de las nuevas (P16).

### Auditoría de cierre (POLITICA 5.6)

| # | Pregunta | Respuesta |
|---|---|---|
| 2 | ¿El pipeline corre de cero sin intervención manual? | Sí: `R/11`, `R/10` y `R/30`, en ese orden |
| 5 | ¿Cada transformación crítica tiene validación? | Sí: el compilador no escribe si algo no valida, y hay pruebas de la app, del compositor y del revisor |
| 6 | ¿Outputs reproducibles e idempotentes? | Sí en `data/*.js` y en los SVG; los WebP cambian de bytes entre versiones de la librería, por eso existe `--solo-nuevas` |
| 7 | ¿Decisiones como constantes nombradas? | Sí |
| 8 | ¿Nombres sin tildes, ñ ni espacios? | Sí en lo nuevo; no en el encargo de 2026-10-07, que lleva guiones (P4) |
| 9 | ¿Guarda de locale instalada? | Sí en los scripts nuevos; `R/10` y `R/20` no la llaman: no (P4) |

### Compuerta de dudas

3 dudas registradas.

| supuesto | predicado | medicion |
|---|---|---|
| El estado real de Tomás pasa al esquema 2 sin pérdida; se probó con un estado simulado | Tras abrir la versión `mba-v16`, Mi barra, favoritas, historial y variantes son los de antes | Exportar un respaldo en el teléfono y compararlo con uno anterior |
| Las 396 ilustraciones se guardan en el iPhone para usarlas sin red | En modo avión, una receta nunca abierta muestra su ilustración | Abrir la app con red unos minutos, activar modo avión y abrir recetas nuevas |
| Las ilustraciones compuestas se leen bien en miniatura en el teléfono | Tomás distingue vaso, color y garnish en la lista de recetas | Captura de la lista en el iPhone, junto con P8 |

### Compuerta de repositorio

La corre `/cierre`. Medida en una copia del árbol (fuente: `95_verificar_cierre.R`, esta sesión): pasan I1, I2, I4 e I5. Fallan I6 e I9 (no hay `ESTADO.md`), I7 (el retrato lo regenera el cierre), I8 (tres archivos de datos de octubre, `manifest.json` y `.claude/settings.json` sin autorización) e I10, no exigible. Todo está en P4. I3 depende del push de Tomás.

### Ruta sugerida para la próxima sesión

1. **N9 con P5, P3 y P8:** Tomás adjunta fotos de su barra y capturas de la app. Criterio: los de la tabla.
2. **P11, segunda ola,** en un solo encargo.
3. **P13,** una maqueta de las técnicas animadas para decidir.

Diferir: P4, P9, P16 y P17.

## 12. Instrucciones específicas para la próxima sesión

- ⚠️ NO editar `data/*.js` a mano: se edita `catalogo/` y se compila con `R/30_compilar_catalogo.R`.
- ⚠️ NO dar por lista una receta sin leer los pasos que arma `buildSteps`.
- ⚠️ NO agregar recetas sin `references` ni con `validation` distinta de `verified` (D20), ni nombrar un ingrediente por su marca (D17).
- ⚠️ NO corregir cantidades ni textos de recetas sin aprobación de Tomás; quitar una receta, solo cuando él la nombre.
- ⚠️ NO versionar fotos de la barra ni datos personales: el repositorio es público.
- ✅ ANTES de cargar recetas, ensayar la carga completa en una copia.
- ✅ ANTES de escribir en la carpeta conectada desde la nube, usar un nombre único y comprobar el md5; pedir permiso de borrado para usar git.
- ✅ ANTES de una tarea larga, leer `50_documentacion/activa/50_aprovechar_opus_5_6.md`.
- 🔒 La marca es "barra de autor", en minúsculas.
- 🔒 Commits con autor `tomgc <10123542+tomgc@users.noreply.github.com>`, sin atribución a la herramienta. El push lo hace Tomás.
- 🔒 Al publicar cambios de la app, subir `CACHE_VERSION`.

## 13. Fragmentos de código de referencia

Sin patrones nuevos fuera del código; los estables viven en `README.md`. Orden de una carga, desde la raíz del proyecto (los dos json son un ejemplo de nombre):

```bash
Rscript R/34_cargar_candidatas.R --candidatas=ola_2_candidatas.json --ingredientes=ola_2_ingredientes.json --ensayo
Rscript R/34_cargar_candidatas.R --candidatas=ola_2_candidatas.json --ingredientes=ola_2_ingredientes.json
Rscript R/11_componer_ilustraciones.R
Rscript R/10_ilustraciones_a_webp.R --solo-nuevas
Rscript R/30_compilar_catalogo.R
```

## 14. Síntesis para la apertura

- **Dónde quedó:** el recetario tiene 396 recetas con fuente, todas ilustradas y auditadas, sobre un catálogo nuevo de un archivo por receta. La app suma Modo Barra paso a paso, Noche en casa, estado de las botellas y compras, y no da por posible un trago sin su ingrediente principal. No quedan dudas abiertas sobre las recetas; falta la revisión de Tomás en su teléfono.
- **Foco propuesto:** pasar la barra real de Tomás a la app desde fotos de sus estantes y etiquetas (N9), y cerrar con capturas la revisión visual (P3, P5 y P8). Criterio de éxito: Mi barra coincide con su barra, las graduaciones salen de las etiquetas y las tres ilustraciones y el ícono quedan aprobados o ajustados.
- **Acciones al abrir:**
  1. Leer `CLAUDE.md`, `PLAN.md` §7 y `50_documentacion/activa/50_aprovechar_opus_5_6.md`.
  2. Comprobar que el sitio publicado sirve `mba-v16`.
  3. Pedir a Tomás las fotos de su barra y las capturas del iPhone.
- **Contingencias:**
  - si Tomás no trae fotos ni capturas, entonces se empieza por la segunda ola de recetas (P11).
  - si el sitio no sirve `mba-v16`, entonces falta el push: se le pide antes de seguir.
  - si Tomás nombra recetas que no le gustan, entonces se quitan primero.
- **Insumos de la próxima sesión:**
  1. *Normativos* (no se adjuntan): `POLITICA_PROYECTO.md`, "Versión 6.9 — vigente."; `SETTINGS_Y_PROMPTS_OPERACIONALES.md`, "Versión 57.".
  2. *Opcionales según el foco:* `encargos_autonomos/encargo_autonomo_claude_code_v1.md` del kit y `encargos_autonomos/modelos_vigentes.md`, si se redacta la segunda ola.
  3. *Específicos:* `traspaso_cierre_v03.md`; `50_documentacion/activa/50_aprovechar_opus_5_6.md`; fotos de la barra y capturas del iPhone, que aporta Tomás.
- **Nota final:** si algún archivo listado cambió entre sesiones, adjuntar la versión más actualizada al abrir y avisarlo debajo del mensaje de apertura.

## 15. Errores del asistente

| momento | disparador | que_paso | regla_violada | causa_raiz | salvaguarda_presente | patron | gatillo_observable | intentos_previos | costo |
|---|---|---|---|---|---|---|---|---|---|
| Sesiones 1 y 2, commits hechos desde la VM (registrado en la sesión 3) | usuario lo corrigió | 18 commits llevaron las líneas `Co-Authored-By` y `Claude-Session` (el aviso inicial contaba 6; la sonda del kit del 2026-11-04 midió 18) | POLITICA §6 y SETTINGS §4.7.3 punto 5 (hoy SETTINGS §1.2.6): sin atribución a la herramienta | Se siguió la instrucción por defecto del entorno, que pide esas líneas, sin contrastarla con la regla del proyecto | POLITICA, SETTINGS | PAT-07, instrucción del entorno por encima de la regla leída | restriccion-no-propagada: mensaje de commit con una línea que cumple el patrón canónico de atribución | 0 | historial reescrito y publicado con push forzado; hashes citados en documentos sin validez |
| Auditoría de arquitectura (H9) y mensaje de propuesta | asistente lo señaló espontáneamente | Se informó que 7 botellas de la barra no aparecían en ninguna receta; el recuento solo miraba la coincidencia exacta. Con sustituciones, 4 no entran en ninguna y 3 entran como sustituto | SETTINGS §1.2.6, marcador de fuente: la cifra debe medir lo que afirma | El recuento buscó el id en las líneas y el texto afirmó algo más amplio, sin pasar por el motor de disponibilidad | SETTINGS, userPreferences | PAT-13, recuento que mide un proxy de lo afirmado | cifras-datos: afirmación sobre uso de ingredientes medida sin `evaluateRecipe` | 0 | una cifra incorrecta comunicada y corregida en el turno siguiente |
| Commit `b2b332e`, revisor de candidatas | asistente lo detectó en la auditoría del encargo | `R/31` se dio por probado con 21 pruebas, pero un solo registro mal formado cortaba la revisión de todas las recetas; además no miraba lo omitido, las partes ni las cantidades cruzadas | Sin regla escrita identificada: la prueba no cubría las entradas que el uso real iba a traer | La prueba se armó con lecturas bien formadas, aunque las lecturas las escriben subagentes | ninguna | PAT-NUEVO-prueba-solo-con-entradas-sanas | codigo-pruebas: lector de archivos escritos por terceros sin un caso de forma rota en su prueba | 0 | un commit local corregido antes de usarse; dos rondas de auditoría |
| Redacción del anexo de auditoría del encargo de la primera ola | el clasificador de permisos lo bloqueó | El anexo se escribió con el resultado de la segunda ronda y de la capa 1 antes de que corrieran | SETTINGS §1.2.6, marcador de fuente: un resultado se escribe después de medirlo | Se adelantó la plantilla completa para ahorrar una pasada | Control automático de permisos del entorno | PAT-NUEVO-resultado-escrito-antes-de-medirlo | cifras-datos: línea de resultado en un anexo sin corrida previa en la sesión | 0 | ninguno: no se guardó; se rehízo con «PENDIENTE» y se completó con lo medido |
| Entrega de las 200 candidatas para validar | la auditoría externa lo detectó | Se dieron por listas recetas cuyos pasos mandaban agitar bebidas con gas (12) y omitían el agitado en seco (20), y con reemplazos que quitaban el sabor central; además, sal y agua de la fuente omitidas sin aviso | Sin regla escrita identificada: se revisaron las cantidades y no los pasos que la app arma con esos datos | `R/31` y las pruebas miran el dato, no la preparación resultante; el ensayo de la carga no leyó los pasos | Pruebas de la app, revisor `R/31` | PAT-13, recuento que mide un proxy de lo afirmado | codigo-pruebas: carga de recetas dada por buena sin leer la salida de `buildSteps` | 0 | ninguna receta publicada con el error; se sumaron cuatro pruebas |
| Mensajes de entrega de las candidatas y de propuesta de cierre | asistente lo señaló espontáneamente al resolver las dudas | Se informó que cinco recetas anteriores no calzaban con ninguna de sus fuentes y que una era ilegible; al leer las lecturas, seis de las siete eran correctas y solo Greenpoint estaba mal | SETTINGS §1.2.6, marcador de fuente: la cifra se citó de la tabla del revisor sin mirar por qué daba "ninguna" | El veredicto mecánico de `R/31` se trató como un hecho; el guion no reconoce "unas gotas", una mezcla separada en sus partes ni una miel convertida | SETTINGS, evaluación del encargo | PAT-13, criterio que mide un proxy | cifras-datos: veredicto de un guion comunicado sin leer los casos | 0 | dos mensajes con una afirmación incorrecta; ninguna receta tocada por ella |

Propuestas para el catálogo de patrones: `PAT-NUEVO-prueba-solo-con-entradas-sanas` (dar por probado un lector de archivos ajenos sin un caso de forma rota) y `PAT-NUEVO-resultado-escrito-antes-de-medirlo` (escribir en un registro el resultado de una corrida que no ha ocurrido).

friccion: validar 200 recetas una por una → carga completa con auditoría externa, y se quita después la que no guste (D26)

## 16. Fuera del repositorio

| qué | dónde quedó | por qué no hace falta, o cómo se vuelve a obtener |
|---|---|---|
| Página "Validar recetas" | Artefacto privado de la cuenta de Tomás | Quedó sin uso con D26; se puede borrar |
| Lecturas completas de los diez lectores de la auditoría externa | Contenedor de la sesión | Sus hallazgos están en `anexos/50_auditoria_externa.json`; se vuelven a obtener leyendo las páginas citadas en cada receta |
| Guiones de comparación y de recorrido en navegador | Contenedor de la sesión | Eran medios desechables; lo que debía quedar como control es prueba en `js/tests.js` |

La sesión no escribió en la base de conocimiento del Project ni en la memoria de la cuenta o del Project.
