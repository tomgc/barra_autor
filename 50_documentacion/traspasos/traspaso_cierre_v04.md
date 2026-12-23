# Traspaso de cierre v04: barra de autor

## 1. Identificación

| Campo | Valor |
|---|---|
| Proyecto | barra de autor (repo `tomgc/barra_autor`) |
| Versión del traspaso | v04 |
| Fecha | 2026-12-23 |
| Sesión | 4 (CONTINUATION) |
| Foco | Duplicar otra vez el recetario con dos olas auditadas, sumar shots y recetas propias, y hacer que la app ayude a encontrar y elegir (buscador inteligente, familias, ideas y paladar) |
| Entorno | Claude con la carpeta del proyecto y la del kit conectadas (máquina con macOS); dos encargos ejecutados por Claude Code. Modelo al cierre: `claude-opus-5-6` |
| Normativos usados | `POLITICA_PROYECTO.md`: "Versión 6.9 — vigente."; `SETTINGS_Y_PROMPTS_OPERACIONALES.md`: "Versión 57." (del kit, leídos en esta sesión; la copia de `activa/` es idéntica) |
| Canal de cierre | Delegado (SETTINGS §2.1), `push_autorizado: no`: el push lo hace Tomás |
| `main` | `209d46d`, previo al commit de cierre (fuente: `git log`, esta sesión) |
| Publicación | El sitio sirve `mba-v23`, commit `86145bd` (fuente: navegador sobre el sitio y salida del push, esta sesión). `209d46d` solo toca documentos y espera el push |

Archivos principales modificados: `catalogo/` (434 recetas más, `propias/` y `sinonimos.json`), `data/*.js` (generados), `10_utils/20_catalogo.R`, `10_utils/31_ilustracion.R`, `R/10`, `R/11`, `R/30`, `R/31`, `R/32`, `app.js`, `js/engine/` (`families`, `ideas`, `palate`, `search`, `steps`, `specs`, `night`, `discovery`, `compare`), `js/techniques.js`, `js/tests.js`, `service-worker.js`, `styles.css`, `assets/cocktails/`, `PLAN.md`, `CLAUDE.md`, `README.md` y los expedientes `20261222_recetario_ola_2` y `20261223_recetario_ola_3`.

## 2. Resumen ejecutivo

La sesión partió con 396 recetas y terminó con 830 del almanaque, más las 26 propias de Tomás en su sección. Dos encargos a Claude Code trajeron 420 recetas con tres lecturas de su fuente, y la sesión sumó 14 shots y tragos en capas. La app aprendió pasos que no sabía armar: agua caliente, vaso precalentado, revuelto final, colar un licuado, capas y tragos que no se revuelven. Tomás aprobó seis funcionalidades nuevas: técnicas animadas, árbol de familias, pedir ideas, Mis recetas, buscador inteligente y Mi paladar. Los textos de decoración quedaron escritos de una sola manera y "Low ABV" tiene ahora un tope medible. El estado es funcional y publicado: 154 pruebas sin fallas en el sitio (fuente: `tests.html` publicado, esta sesión). Quedan las revisiones en el teléfono, que Tomás postergó, y su pedido de nutrir más la lista de recetas.

## 3. Estado al cierre

**Funciona** (última ejecución: 2026-12-23):

- Pruebas de la app: 154, 0 fallas, en la copia de trabajo y en el sitio publicado (fuente: `tests.html`, esta sesión).
- Compilador: 830 recetas, 26 propias, 837 specs y 213 ingredientes; ninguna spec con la fuente por confirmar (fuente: `R/30_compilar_catalogo.R`, esta sesión).
- Compositor de ilustraciones: 24 pruebas, 0 fallas; revisor de candidatas: 58 pruebas, 0 fallas (fuente: `R/33` y `R/32`, esta sesión).
- Actualización desde la versión publicada antes (`mba-v22`) a `mba-v23`: se conservan favorita, estrellas, nota y receta guardada, y la app abre sin red (fuente: recorrido en Chrome, esta sesión).
- Buscador: el nombre completo de cada una de las recetas la encuentra primera; de 1336 búsquedas con una letra omitida, 8 no llegan a la receta (fuente: prueba masiva con guion, esta sesión).

**No verificado:** la app en el iPhone real (P3), las ilustraciones en el teléfono (P8) y la barra real de Tomás (N9).

**Delta respecto de v03:** de 396 a 830 recetas; de 175 a 213 ingredientes; de 119 a 154 pruebas; caché de `mba-v16` a `mba-v23`; esquema de datos del usuario sin cambios (2).

## 4. Registro detallado de cambios

La numeración coincide con el backlog (entradas 44 a 59).

44. **Revisiones en el teléfono, al final.** `PLAN.md` §7. Planificación y gobernanza. Tomás las postergó dos veces; no se proponen hasta que quede solo eso.
45. **Técnicas animadas en el Modo Barra (P13, D31).** `js/techniques.js`, `app.js`. Interfaz y experiencia. Tomás corrigió la maqueta (colar, exprimir, revolver). Verificado: pruebas y su aprobación.
46. **Mensajes para Claude Code sin bloque de Terminal.** `CLAUDE.md`. Planificación y gobernanza.
47. **Segunda ola (D32).** Expediente `20261222_recetario_ola_2`. Almanaque y fuentes. 210 recetas y 22 ingredientes; agua caliente, vaso precalentado, revuelto final y licuado colado pasan a ser datos. Verificado: evaluación del log y ensayo de carga.
48. **Árbol de familias (N7, D33).** `js/engine/families.js`. Interfaz y experiencia. Verificado: pruebas y maqueta aprobada.
49. **Pedir ideas (N8, D34).** `js/engine/ideas.js`. Experimentación. Escribe el mensaje con la barra y los gustos, y lee la receta que vuelve. Verificado: pruebas; contraste de un botón corregido en `mba-v21`.
50. **Revisiones por cuenta propia.** `catalogo/recetas/`, `R/31`, `.gitignore`, `50_datos_versionados_autorizados.md`. Catálogo de recetas. 113 recetas contrastadas con su página: 37 llevan ahora el revuelto final; además P4 y P17. Detalle en `50_documentacion/activa/50_revision_revuelto_final.md`.
51. **Shots y tragos en capas (D35).** `catalogo/`, `js/engine/steps.js`, `10_utils/31_ilustracion.R`. Catálogo de recetas. 14 recetas y 2 ingredientes, releídas por un lector independiente.
52. **Mis recetas (P9, D36).** `catalogo/propias/`, `R/30`, `app.js`. Catálogo de recetas. Las 26 propias, con sus cantidades intactas (comparado con un guion).
53. **Limpieza de textos (P16).** `catalogo/`, `app.js`. Catálogo de recetas. 150 versiones y 12 notas; "Ramillete" se conserva.
54. **Buscador inteligente (D37).** `js/engine/search.js`, `catalogo/sinonimos.json`, `app.js`. Motores de cálculo. Por qué: buscar en cualquier idioma y desde pocas letras. Verificado: pruebas y prueba masiva.
55. **Mi paladar (N6, D38).** `js/engine/palate.js`, `js/engine/discovery.js`, `app.js`. Motores de cálculo. Parte de 14 preguntas rápidas porque no hay calificaciones. Verificado: pruebas y recorrido en Chrome.
56. **Tope de Low ABV (D39).** `catalogo/recetas/`, `js/tests.js`. Catálogo de recetas. Hasta 18 ml de alcohol puro; una prueba lo vigila.
57. **Dudas de la sesión resueltas sin preguntar.** `js/engine/search.js`, `PLAN.md`. Planificación y gobernanza. Prueba masiva del buscador, actualización de la app con datos y calafate.
58. **Tercera ola (D40).** Expediente `20261223_recetario_ola_3`. Almanaque y fuentes. 210 recetas y 14 ingredientes; un trago puede no revolverse nunca (`integrate: false`). Verificado: 13 páginas abiertas por la sesión, los pasos de las 210 leídos y las ilustraciones miradas.
59. **Más recetas como pendiente.** `PLAN.md` §7. Planificación y gobernanza. Tomás no elige todavía entre las ideas de proyección y pide seguir nutriendo la lista.

## 5. Backlog acumulativo

Vive en `50_documentacion/activa/backlog_acumulativo.md`. Delta: 16 entradas nuevas (44 a 59), sin categorías nuevas ni reclasificaciones.

## 6. Bugs de la sesión

| Síntoma | Causa raíz | Solución | Verificación | Patrón aprendido | Estado |
|---|---|---|---|---|---|
| El Modo Barra decía "Agua fría" en tragos calientes | No existía el agua caliente como ingrediente | `hot-water` e `ice.warmGlass` (D32) | Prueba "El agua caliente es un ingrediente propio" | Lo que la app ejecuta va en datos, no en la nota | Resuelto |
| El revuelto final no cambiaba al elegir otra spec | `finalStir` faltaba en `SPEC_FIELDS` (`js/engine/specs.js`) | Campo agregado | Prueba "Elegir otra spec también cambia el revuelto final" | Un campo nuevo de la spec se agrega en dos lugares: `R/30` y `specs.js` | Resuelto |
| "Copiar mensaje" ilegible en `mba-v20` | Heredaba el fondo de otra clase de botón | `styles.css`, `mba-v21` | Contraste medido | Una vista nueva se mira completa antes de publicarla | Resuelto |
| "Integra con suavidad" en tragos con un terrón entero | `buildSteps` integraba siempre con dos ingredientes o más | `integrate: false` (D40) en Moonwalk, Champagne Cocktail y Alfonso | Prueba "un terrón que queda entero no se integra" | Un paso automático necesita una forma de decir que no | Resuelto |
| El buscador no corregía "colins" | La errata coincidía con una palabra de una historia | Vocabulario fuerte y débil (`js/engine/search.js`) | Prueba "corrige aunque la errata exista en una historia" | La prosa no debe pesar como un nombre | Resuelto |
| Al escribir se perdían acentos y teclado en Recetas | Se redibujaba el campo en cada tecla | Solo se redibujan sugerencias y resultados | Recorrido en Chrome; falta el iPhone | No rehacer un campo mientras se escribe en él | Parcial |

## 7. Aprendizajes y restricciones descubiertas

- **Una pregunta que no se hace, no se responde.** Ningún lector anotó el revuelto final de la segunda ola porque el mensaje no lo preguntaba; al preguntarlo, la tercera lo trajo en las 210.
- **Una lista que se pide aprobar sale del mismo cálculo que la aplica** (caso D39).
- **Un encargo que versiona datos autoriza sus archivos en el mismo commit que lo entrega** (caso tercera ola, detectado por la compuerta I8).
- **La fuente ya no rinde igual en todas partes.** La IBA no aportó recetas a la tercera ola: 202 de 210 son de Difford's (fuente: log de la tercera ola).

## 8. Decisiones de diseño

Viven en `PLAN.md` §1. Nuevas: D31 técnicas animadas; D32 lo que la preparación pide va como paso; D33 familias; D34 ideas; D35 shots y capas; D36 Mis recetas; D37 buscador; D38 paladar; D39 tope de Low ABV; D40 tragos que no se revuelven.

## 9. Constantes y parámetros

| Constante | Valor anterior | Valor nuevo | Archivo | Motivo |
|---|---|---|---|---|
| `CACHE_VERSION` | `mba-v16` | `mba-v23` | `service-worker.js` | Cada publicación |
| `ALWAYS_THERE` | `water` | `water`, `hot-water` | `js/engine/matching.js` | D32 |
| Tope de Low ABV | no existía | 18 ml de alcohol puro | `js/tests.js` | D39 |
| `MIN_OPINIONS` | no existía | 4 | `js/engine/palate.js` | D38 |
| `WEIGHT` del buscador | no existía | nombre 100 a origen 7 | `js/engine/search.js` | D37 |

Las demás, vigentes en `js/engine/` y `js/units.js`.

## 10. Arquitectura de archivos

3954 archivos versionados (fuente: `git ls-files | wc -l`, esta sesión). Cambios: `catalogo/propias/` y `catalogo/sinonimos.json` son fuente; `data/recetas-propias.js` y `data/synonyms.js` se generan con `R/30`. El retrato en disco es del 2026-12-22; `/cierre` lo regenera.

## 11. Pendientes y ruta sugerida

### Inventario

| # | Descripción | Tipo | Impacto | Dependencias | Complejidad | Precauciones | Enfoque | Criterio de éxito |
|---|---|---|---|---|---|---|---|---|
| P18 | Nutrir más la lista de recetas (pedido de Tomás, 2026-12-23) | Funcionalidad | Alto | Ninguna | Alta | Sin Imbibe, Liquor.com ni Saveur por lectura automática; toda receta con fuente admitida (D20). La mayoría ya es de Difford's | Cuarta ola por encargo, a partir del de la tercera, con temas o fuentes poco cubiertos y los mensajes al día: decoración (P16), D39, D40 y palabras nuevas en `sinonimos.json` | Recetas nuevas con tres lecturas, pasos leídos y sin fallas en las pruebas |
| N9 | Mi barra desde fotos: botellas, nivel a ojo y graduación | Funcionalidad | Alto | Fotos de Tomás y un respaldo exportado de su teléfono | Media | Postergado por Tomás hasta el final. Las fotos no se versionan. "Combinar" no toca el inventario y "Reemplazar todo" borra favoritas e historial si el archivo no los trae | Partir del respaldo exportado y proponer una tabla | Mi barra coincide con su barra real |
| P5 | Proporción del jarabe y graduaciones supuestas | Documentación | Bajo | Fotos de etiquetas (N9) | Baja | Son valores de cálculo | Leer etiquetas | Valores reales en `catalogo/ingredientes.json` |
| P3 | Márgenes e ícono en el iPhone real | Bug activo (sin confirmar) | Medio | Captura del iPhone | Baja | No quitar ni reinstalar la app antes de exportar el respaldo | Captura | Título bajo la barra de estado e ícono correcto |
| P8 | Revisión visual de El Cardinale, Gin Tonic, Scotch Highball y el ícono | Mejora visual | Medio | Capturas de Tomás | Baja | Uno por turno | Capturas con lo que no le gusta marcado | Aprobación o ajustes hechos |
| P19 | Ideas de proyección sin decidir: respaldo de un toque con aviso, "Hecho en casa", carta para invitados con enlace o QR, libro en PDF de las recetas propias y ruta para aprender | Funcionalidad | Medio | Decisión de Tomás | Media | No abordar ninguna hasta que elija | Una maqueta por decisión | La elegida, publicada |
| P20 | El repositorio no tiene `ESTADO.md`: fallan I6 e I9 de la compuerta | Deuda técnica | Bajo | Decisión de Tomás | Baja | Ninguna | Adoptarlo con la ventana `./catalogo`, o declarar la excepción | La compuerta pasa I6 e I9 |

Las recetas casi iguales a otra (3 casos de la primera ola y 9 de cada una de las siguientes, listadas en sus logs) no son un pendiente: se conservan hasta que Tomás nombre alguna (D26).

### Evaluación de deuda técnica

- `app.js` tiene 2359 líneas (fuente: `wc -l`, esta sesión): sigue siendo la zona frágil. Oportunidad: separar vistas en `js/views/`.
- `catalogo/sinonimos.json` se escribió sin una fuente: son equivalencias de idioma y solo sirven para buscar. Crece a mano con cada ola.

### Auditoría de cierre (POLITICA 5.6)

| # | Pregunta | Respuesta |
|---|---|---|
| 2 | ¿El pipeline corre de cero sin intervención manual? | Sí: `R/11`, `R/10` y `R/30`, en ese orden |
| 5 | ¿Cada transformación crítica tiene validación? | Sí: el compilador no escribe si algo no valida, y hay pruebas de la app, del compositor y del revisor |
| 6 | ¿Outputs reproducibles e idempotentes? | Sí en `data/*.js` y en los SVG; los WebP cambian de bytes entre versiones de la librería, por eso existe `--solo-nuevas` |
| 7 | ¿Decisiones como constantes nombradas? | Sí |
| 8 | ¿Nombres sin tildes, ñ ni espacios? | Sí en lo nuevo; no en el encargo de 2026-10-07, que lleva guiones |
| 9 | ¿Guarda de locale instalada? | Sí en los scripts nuevos; `R/10` y `R/20` no la llaman: no (deuda conocida) |

### Compuerta de dudas

3 dudas registradas.

| supuesto | predicado | medicion |
|---|---|---|
| Escribir en el buscador del iPhone conserva teclado y acentos; se probó en Chrome de escritorio | Al escribir "piña" en Recetas el teclado no se cierra y la ñ queda | Escribir esa palabra en el iPhone, junto con P3 |
| El índice del buscador se arma en un tiempo imperceptible en el teléfono; en la nube tardó cerca de 0,1 segundos | La primera letra escrita responde sin pausa notoria | Abrir Recetas en el iPhone y escribir la primera letra |
| El gancho `pre-push` corre en la máquina con macOS para este repositorio | Un push con un JSON sin autorizar se detiene; el de `86145bd` llevaba 44 y pasó | `git config --get core.hooksPath` en esa máquina, desde la raíz del repositorio |

### Compuerta de repositorio

Medida en un clon (fuente: `95_verificar_cierre.R`, esta sesión): pasan I1, I2, I3, I4, I5 e I8. Fallan I6 e I9 (no hay `ESTADO.md`, P20), I7 (el retrato lo regenera el cierre) e I10, no exigible (bloque 6 pendiente): 2 desvíos, uno propio del clon. En la carpeta de Tomás, I3 depende de su push.

### Ruta sugerida para la próxima sesión

1. **P18, cuarta ola:** es lo que Tomás pidió y no depende de él. Criterio: el de la tabla.
2. **Teléfono (N9, P5, P3 y P8),** cuando Tomás diga que es el momento.
3. **P19,** si Tomás elige una idea.

Diferir: P20.

## 12. Instrucciones específicas para la próxima sesión

- ⚠️ NO proponer las revisiones en el teléfono hasta que no quede otra cosa o Tomás las pida.
- ⚠️ NO editar `data/*.js` a mano: se edita `catalogo/` y se compila con `R/30_compilar_catalogo.R`.
- ⚠️ NO dar por lista una receta sin leer los pasos que arma `buildSteps`.
- ⚠️ NO agregar recetas al almanaque sin `references` ni con `validation` distinta de `verified` (D20), ni nombrar un ingrediente por su marca (D17).
- ⚠️ NO corregir cantidades ni textos de recetas sin aprobación de Tomás; quitar una receta, solo cuando él la nombre.
- ⚠️ NO versionar fotos de la barra ni datos personales: el repositorio es público.
- ⚠️ NO escribir en el repositorio mientras corre un encargo, hasta que llegue su reporte.
- ✅ ANTES de cargar recetas, ensayar la carga completa en una copia.
- ✅ ANTES de entregar un encargo que versiona datos, agregar su línea en `50_datos_versionados_autorizados.md`.
- ✅ ANTES de escribir en la carpeta conectada desde la nube, usar un nombre único y comprobar el md5; pedir permiso de borrado para usar git.
- ✅ ANTES de agregar un campo a la spec, sumarlo en `R/30_compilar_catalogo.R` y en `js/engine/specs.js`.
- 🔒 La marca es "barra de autor", en minúsculas.
- 🔒 Commits con autor `tomgc` y su dirección noreply de GitHub, sin atribución a la herramienta. El push lo hace Tomás.
- 🔒 Al publicar cambios de la app, subir `CACHE_VERSION`.
- 🔒 A Claude Code se le entrega solo modelo, esfuerzo y el mensaje para pegar, sin bloque de Terminal.

## 13. Fragmentos de código de referencia

Sin patrones nuevos fuera del código; los estables viven en `README.md`. El orden de una carga es el del traspaso v03, sección 13, y ahora termina con las palabras nuevas en `catalogo/sinonimos.json` y otra corrida de `R/30`.

## 14. Síntesis para la apertura

- **Dónde quedó:** la app publicada tiene 830 recetas del almanaque y las 26 propias, con buscador en varios idiomas, familias, ideas y paladar, y 154 pruebas sin fallas. No quedan dudas abiertas sobre las recetas. Tomás quiere seguir nutriendo la lista y dejó las revisiones del teléfono para el final.
- **Foco propuesto:** la cuarta ola de recetas (P18), por encargo a Claude Code y con temas o fuentes poco cubiertos. Criterio de éxito: recetas nuevas con tres lecturas, sus pasos leídos en la app y las pruebas sin fallas.
- **Acciones al abrir:**
  1. Leer `CLAUDE.md`, `PLAN.md` §7 y `50_documentacion/activa/50_aprovechar_opus_5_6.md`.
  2. Medir qué familias, bases y fuentes tienen menos recetas, para elegir los temas de la cuarta ola.
  3. Redactar el encargo a partir del de la tercera ola y de su evaluación.
- **Contingencias:**
  - si Tomás trae fotos, capturas o un respaldo, entonces se atienden primero N9, P5, P3 y P8.
  - si Tomás elige una de las ideas de P19, entonces se parte por su maqueta.
  - si Tomás nombra recetas que no le gustan, entonces se quitan primero.
- **Insumos de la próxima sesión:**
  1. *Normativos* (no se adjuntan): `POLITICA_PROYECTO.md`, "Versión 6.9 — vigente."; `SETTINGS_Y_PROMPTS_OPERACIONALES.md`, "Versión 57.".
  2. *Opcionales según el foco:* `encargos_autonomos/encargo_autonomo_claude_code_v1.md` y `encargos_autonomos/modelos_vigentes.md` del kit, para la cuarta ola.
  3. *Específicos:* `traspaso_cierre_v04.md`; el expediente `50_documentacion/encargos/202612/20261223_recetario_ola_3/`, con su encargo, su log y su evaluación.
- **Nota final:** si algún archivo listado cambió entre sesiones, adjuntar la versión más actualizada al abrir y avisarlo debajo del mensaje de apertura.

## 15. Errores del asistente

| momento | disparador | que_paso | regla_violada | causa_raiz | salvaguarda_presente | patron | gatillo_observable | intentos_previos | costo |
|---|---|---|---|---|---|---|---|---|---|
| Maqueta de técnicas animadas (P13) | usuario lo corrigió | Tres técnicas dibujadas mal: colaba de lado, exprimía lejos de la copa y revolvía por el centro | SETTINGS §1.2.6, afirmar solo con fuente | Se dibujaron de memoria, sin contrastar la técnica | SETTINGS | PAT-01, sobre una técnica dibujada | afirmar-sin-leer: maqueta de una técnica sin una fuente abierta en la sesión | 0 | una maqueta rehecha |
| Commit `f0528f3` | asistente lo señaló espontáneamente | Se commiteó mientras partía el encargo de la segunda ola, que pedía que nadie más escribiera | Encargo de la segunda ola, mensaje de lanzamiento | Se atendió otro pedido sin mirar que el encargo ya estaba enviado | Encargo | PAT-07, restricción propia no aplicada | restriccion-no-propagada: commit con un encargo en curso | 0 | ninguno: solo tocaba `CLAUDE.md` |
| Publicación de `mba-v18` | asistente lo señaló espontáneamente | `finalStir` se publicó sin sumarlo a los campos que cambian con la spec | Sin regla escrita identificada en ese momento; hoy está en `README.md` §4 | Se agregó en el compilador sin buscar dónde más se enumeran los campos de la spec | ninguna | PAT-02, cambio dado por completo sin su segunda mitad | otro: campo nuevo en `R/30` ausente en `js/engine/specs.js` | 0 | ninguna receta afectada; una prueba nueva |
| Publicación de `mba-v20` | asistente lo señaló espontáneamente | El botón "Copiar mensaje" quedó ilegible | Sin regla escrita identificada: la vista se revisó por tramos | Las capturas revisadas no incluían ese tramo | ninguna | PAT-02, publicación sin mirar la vista completa | otro: vista nueva publicada sin captura de toda su altura | 0 | una publicación con un botón ilegible y otra para corregirla |
| Preparación de los shots | el clasificador de permisos lo bloqueó | Se escribieron como hechos cinco cosas sin respaldo (total de pruebas antes de correrlas, doble lectura inexistente, una graduación y un origen de memoria, calafate cerrado con una búsqueda) | SETTINGS §1.2.6, marcador de fuente | Se redactó el registro completo antes de medir, para ahorrar una pasada | SETTINGS, control de permisos del entorno | PAT-01, resultado escrito antes de medirlo | cifras-datos: línea de resultado sin corrida previa en la sesión | 0 | ninguno versionado; 14 páginas releídas y un turno de aprobación |
| Pedido de aprobación de D39 | asistente lo señaló espontáneamente | Se nombró a Midori Sour y se omitió a Milano-Torino en la lista a aprobar | SETTINGS §1.2.6, marcador de fuente: la cifra sale de un conteo programático | La lista se armó a mano desde cifras redondeadas | SETTINGS, userPreferences | PAT-01, lista armada a mano | cifras-datos: lista de casos que no sale del cálculo que los aplica | 0 | una aprobación pedida sobre una lista con un error, avisada en el turno siguiente |
| Entrega del encargo de la tercera ola | la compuerta de cierre lo detectó | Sus 44 JSON se publicaron sin autorizar en la lista de datos versionados, a diferencia de las dos olas anteriores | POLITICA §6 y `50_datos_versionados_autorizados.md` | El encargo se derivó del anterior y la autorización vive fuera de su carpeta | POLITICA, compuerta I8 | PAT-07, requisito leído y no llevado al encargo nuevo | encargos-premisas: encargo que versiona JSON sin su línea en la lista | 0 | un commit posterior; los archivos no llevan datos personales (patrones de RUT y de correo en 0) |

friccion: bloque de Terminal para lanzar Claude Code → se entrega solo modelo, esfuerzo y mensaje
friccion: revisiones del teléfono propuestas de nuevo → quedan al final y no se proponen antes
friccion: respuestas que terminan en una pregunta cuando Tomás pidió autonomía → las dudas se resuelven y se informan resueltas

## 16. Fuera del repositorio

| qué | dónde quedó | por qué no hace falta, o cómo se vuelve a obtener |
|---|---|---|
| Capturas y maquetas mostradas en la conversación | Conversación de la sesión | Lo aprobado está en la app publicada |
| Guiones de comparación, de recorrido en navegador y de prueba masiva del buscador | Contenedor de la sesión | Eran medios desechables; lo que debía quedar como control es prueba en `js/tests.js` |
| Listas de palabras con las que se armó `catalogo/sinonimos.json` | Contenedor de la sesión | El archivo versionado las contiene todas y se edita directo |

La sesión no escribió en la base de conocimiento del Project ni en la memoria de la cuenta o del Project.
