# barra de autor: plan de proyecto

Versión 40 (2026-12-23). Leyenda: [x] hecho · [~] motor listo, falta UI · [ ] pendiente. Fuente: `mi-barra-de-autor-especificacion.md` (50 secciones).

## 1. Decisiones tomadas

| # | Decisión | Motivo |
|---|----------|--------|
| D1 | CSS propio con variables (sin Tailwind) | Cero dependencias, offline sin trucos, la spec ya fija la paleta. |
| D2 | Entrega por fases; cada fase es desplegable en GitHub Pages | 50 secciones en un bloque son imposibles de verificar. |
| D3 | Specs: Claude investiga clásicos y propone las de la casa; Tomás valida | Solo 2 de 18 obligatorias traen spec. |
| D4 | Catálogo inmutable + capa de usuario separada | La spec mezcla `favorite/rating/notes/status` dentro de RECIPE; eso rompe "spec original intacto" y complica migraciones. |
| D5 | ES modules nativos (`<script type="module">`) | Organización por motores sin build. Exige servidor local (ver §6). |
| D6 | Datos en `data/*.js` (exportan objetos) | Se cargan sin `fetch`, se cachean igual que el código. |
| D7 | Tests en `tests.html` (corre en el navegador) | Sin Node; los motores son funciones puras y se prueban ahí. |
| D9 | Reglas de ajuste v2 aprobadas por Tomás (2026-10-07), en `js/engine/adjust.js` (`RULES`) | Solo vermut rosso es dulce; amargos, vinos aperitivo, clara, mixers y líneas top nunca cambian; si una base es protegida la intensidad no aplica; terrones no se fraccionan. |
| D10 | Terrones y azúcar con alternativa en jarabe (`alternatives` por línea, cantidad propia) | Pedido de Tomás: los terrones no son comunes en casa. Equivalencias desde Difford's (jarabe 2:1) convertidas a jarabe 1:1. |
| D11 | Dilución estimada por método con fuente (Cocktails & Bars, 2018: stir 40-45 %, shake ~30 %, con soda ~20 %); build sin mixer 20 % marcado como supuesto. Se eliminó el campo `dilution` fijo de las recetas | El campo fijo contradecía la fuente (sours marcados "alta" con ~30 %) |
| D12 | Íconos de la PWA provisionales (copa geométrica ámbar) | Se reemplazan con el encargo de iconografía (§8) |
| D13 | Ilustraciones dibujadas como SVG (Claude Design / Claude Code) y servidas como WebP generado en R | Tomás eligió Claude Design y aprobó el estilo del piloto; WebP evita pintar filtros SVG pesados en el teléfono |
| D14 | El nombre del proyecto es "barra de autor", siempre en minúsculas (app, manifest, título, documentos). Respaldo: `barra-de-autor-backup-AAAA-MM-DD.json` | Indicación de Tomás (2026-10-07); los respaldos antiguos con el nombre anterior se siguen importando |
| D15 | Reglas de texto: sin MAYÚSCULAS sostenidas salvo siglas (ABV, IBA, PWA); sin diminutivos (salvo unidades como oz); negritas solo en nombres y cifras clave | Indicación de Tomás (2026-10-07) |
| D16 | Almanaque único: toda receta (clásico, riff, autor, de la casa) es una ficha de `data/recipes.js`; las versiones de Tomás de un clásico son fichas propias con `parentId`. Criterio mixto: en las recetas de la casa manda su spec; en los clásicos se conserva la spec verificada y su versión entra aparte; si los nombres chocan, el clásico lleva la referencia entre paréntesis | Decisión de Tomás (2026-10-07, sesión 2) |
| D17 | Ingredientes nombrados por su tipo, nunca por marca; la marca va en `brands` como recomendación y en `aliases` para la búsqueda | Indicación de Tomás (2026-10-07, sesión 2) |
| D18 | Unidades `leaf` (hoja) y `sprig` (ramita) sin volumen; método `blend` (licuar) con dilución supuesta de 20 % | La unidad `unit` sumaba 30 ml por hoja de menta; Cocktails & Bars no da dilución para licuados |
| D19 | Criterios de carga de candidatas (2026-10-14): jarabe 2:1 convertido ×1,5 y redondeado hacia abajo a múltiplos de 2,5 ml; fuente por nombre exacto cuando la primera fuente titula distinto; recetas con creador desde 1990 son `author` aunque estén en la IBA; unidades `drop` y `pinch`; bases `liqueur`, `mezcal` y `cachaca` | Decisiones de Tomás sobre las dudas del log del encargo |
| D20 | La versión actual solo muestra recetas del almanaque con fuente: todo el catálogo es `verified` y con `references`. Las 22 recetas propias de Tomás y sus specs previas de El Cardinale, Campari & Soda, Gin Tonic y Scotch Highball se archivan en `data/recetas-propias.js`, que la app no importa. El Laboratorio sigue visible. Se elimina la colección "house" y los clásicos vuelven a su nombre sin sufijo. Reemplaza el criterio mixto de D16 | Decisión de Tomás (2026-10-14): los custom cocktails quedan para otro momento |
| D21 | Las ilustraciones viven en una caché propia (`mba-ilustraciones`), fuera de `PRECACHE`; la app manda la lista desde el catálogo. Recetas dibuja 60 tarjetas por tanda e Inicio muestra hasta 6 en "Te falta poco" | Con 1.000 recetas, Inicio tardaba cerca de 2 s en un teléfono lento y cada versión bajaba todas las ilustraciones (`50_documentacion/activa/50_propuesta_arquitectura.md`) |
| D22 | Catálogo v2: la fuente es `catalogo/` (un archivo por receta) y `R/30_compilar_catalogo.R` valida y genera `data/recipes.js`, `data/ingredients.js` y `data/collections.js`, que ya no se editan. Una receta puede tener varias specs, una por fuente; la primera es la que se muestra por defecto | Aprobado por Tomás el 2026-12-22. Permite crecer sin duplicar recetas y sin tocar favoritos, notas ni historial |
| D23 | Las recetas sin ilustración a mano llevan una compuesta desde sus datos (vaso, color de la mezcla, hielo y garnish), con piezas sacadas de las dibujadas. Las 196 a mano se conservan | Estilo aprobado por Tomás el 2026-12-22 con la hoja `hoja_ilustraciones_compuestas` (60 recetas nuevas y 10 pares); con cientos de recetas no se dibuja una por una |
| D24 | El nivel de las botellas es aproximado, en cuatro estados y sin descontar mililitros. Lo que está por acabarse o se acabó entra solo a la lista de compras; lo que nunca fue de la barra, no | Indicación de Tomás (2026-12-22): no usará la app para todo lo que prepara |
| D25 | Unidades `slice` (rodaja) y `wedge` (gajo). Una `unit` suma volumen solo si es líquida o rinde jugo en el vaso (clara, yema, huevo, espresso, lima machacada): `PIECE_ML` en `js/units.js` | Toda `unit` sumaba 30 ml, también un clavo o una rodaja de pepino, y eso bajaba el ABV estimado |
| D26 | Las recetas de una ola se cargan todas, sin validación una por una: las respalda la doble lectura y una auditoría externa. La que no guste se quita después | Decisión de Tomás (2026-12-22); reemplaza la validación previa de D19 y P11 |
| D27 | Un sustituto no vale si la receta ya lleva ese ingrediente, ni se declara si quita el sabor que da nombre al trago | Auditoría externa: la app daba por posibles un Episcopal de un solo licor y un Hibiscus Gin Sour sin hibisco |
| D28 | En el ingrediente principal (`role: "base"`) solo se acepta otra versión de lo mismo, marcada con `base: true` en `substitutes`: gin por gin, whiskey por whiskey americano, ron por ron, jerez por jerez. Tequila por mezcal, ron por cachaça, pisco por grappa o coñac por brandy de manzana ya no: la receta aparece como incompleta | Decisión de Tomás (2026-12-22): "un cocktail al que falta su ingrediente principal ya no es ese cocktail" |
| D29 | Correcciones contra la fuente en recetas anteriores: Greenpoint, Tom Collins, Vodka Martini, Canchánchara, Whiskey Sour, y la sal opcional en El Claridge, Rosita y Martinez | Tomás pidió resolver toda duda antes de cerrar (2026-12-22); detalle en `50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_auditoria_externa.md` |
| D30 | El agua está siempre disponible: no falta, no se compra ni aparece en Mi barra (`ALWAYS_THERE` en `js/engine/matching.js`) | Duchess aparecía incompleta por "Agua fría" |
| D31 | El Modo Barra paso a paso ofrece "Ver cómo se hace" en agitar, agitar sin hielo, revolver, colar y exprimir una piel: un dibujo animado que se abre a pedido y sigue abierto hasta ocultarlo (`js/techniques.js`). La piel se dibuja solo si la receta dice que se exprime | Aprobado por Tomás el 2026-12-22 con maqueta. A pedido, para que las cantidades sigan a la vista; "Piel de limón" a secas no pide exprimirla y no se agrega lo que la fuente no dice |
| D32 | Lo que la preparación pide va como paso y no solo en la nota: vaso precalentado (`ice.warmGlass`), un revuelto después de completar (`finalStir`) y colar un licuado (`strain: true`). El agua caliente es un ingrediente propio (`hot-water`) y nunca falta, igual que el agua fría (D30) | La segunda ola trajo tragos calientes, y el Modo Barra decía "Agua fría" en tres que van con agua hirviendo |
| D33 | Árbol de familias (N7): sale de `parentId` y de los ingredientes, sin datos nuevos. Un ingrediente que entra en el lugar de otro cuenta como un solo cambio, siempre respecto de la madre inmediata, y las líneas opcionales no cuentan. Las 12 familias más grandes van en la tira y las demás en una lista | Maqueta aprobada por Tomás (2026-12-22); las recetas nuevas y las variantes propias entran solas |
| D34 | Pedir ideas (N8): la app arma un mensaje de texto con la barra, los gustos y lo que se busca, y lee la respuesta pegada entre RECETA y FIN. No se conecta a ningún servicio ni guarda claves. Un ingrediente que no conoce se pregunta, nunca se adivina, y lo que no entiende queda en las notas del borrador | Maqueta aprobada por Tomás (2026-12-22). El repositorio es público y la app no tiene servidor: copiar y pegar no expone nada |
| D35 | Shots y tragos en capas: vaso `shot`, momento `layer` (un solo paso, en el orden de la receta, sin mezclar) y una franja de color por capa en la ilustración. En capas y sin hielo no se cuenta dilución, y un shot no se propone solo para una noche en casa | Quedaron fuera de la segunda ola porque la app no sabía armar sus pasos |
| D36 | Las 26 recetas propias vuelven a la app en su sección, "Mis recetas" (`#/mias`), separadas del almanaque: no necesitan fuente y no suman a sus conteos. Las sugerencias, las familias y las noches en casa sí las usan. Su fuente pasa a `catalogo/propias/` y `R/30` genera `data/recetas-propias.js`. Cinco que se llamaban igual que un clásico llevan "de la casa" | Tomás aprobó retomarlas (2026-12-23); completa D20, que las había dejado para otra etapa |
| D37 | El buscador sugiere mientras se escribe y entiende español, inglés y el idioma original: nombre, apodos, ingredientes, marcas, familia, perfil, vaso, decoración y origen, en ese orden de peso. Corrige erratas y dice qué entendió, "sin huevo" excluye, y si nada calza con todo muestra lo más cercano. Las equivalencias viven en `catalogo/sinonimos.json` | Pedido de Tomás (2026-12-23): "con tres letras ya te debería sugerir cosas" y valer "cualquier término del nombre" en cualquier idioma |
| D38 | Mi paladar (N6, `#/paladar`) aprende de calificaciones, favoritos e historial y, para partir sin ellos, de respuestas rápidas sobre 14 clásicos. Con cuatro opiniones sugiere lo que no se ha probado y dice por qué. Las respuestas rápidas viven en las preferencias y no son una calificación. "¿Qué tomo hoy?" también lo usa | N6 esperaba calificaciones que todavía no existen (aprobado por Tomás, 2026-12-23) |
| D39 | "Low ABV" se reserva para recetas con 18 ml de alcohol puro o menos (graduaciones estimadas). Diez la perdieron. Una prueba lo vigila | Quien filtra por bajo alcohol espera un trago liviano (aprobado por Tomás, 2026-12-23) |
| D40 | `integrate: false` quita el paso "Integra con suavidad" en un trago armado en el vaso que no se revuelve nunca, como los que llevan un terrón entero en el fondo; y un trago armado admite `finalStir` sin que nada lo complete | La app integraba siempre, y las páginas de Moonwalk, Champagne Cocktail y Alfonso no revuelven |
| D8 | `validation` en cada receta: owner / verified / approved (desde D20 el catálogo solo admite verified) | Trazabilidad de cada spec: entregada por Tomás, contrastada con la referencia, o propuesta y aprobada. |

## 2. Modelo de datos (corrección clave de la spec)

```
CATÁLOGO (data/, solo lectura, versionado en git)
  ingredients   id, name, category, abv, aliases[], substitutes[{id, quality}]
  (desde D22, estos módulos se generan desde catalogo/; ver README §4)
  recipes       id, name, family, source, baseSpirit, ingredients[{ingredientId, amount, unit, role}],
                method, ice, glass, garnish, profile[], difficulty, dilution, image?, parentId?
  collections   id, name, recipeIds[]

ESTADO DE USUARIO (localStorage, exportable)
  mba_inventory     { ingredientId: "available" | "low" | "out", price? }
  mba_user_state    { recipeId: { favorite, rating, status, notes } }
  mba_recipes       recetas personales y variantes (parentId apunta al original)
  mba_history       [{ date, recipeId, servings, adjustments, substitutions, rating, notes }]
  mba_lab           borradores experimentales
  mba_preferences   unidad, porciones, filtros
  mba_schema_version
```

Reglas: `role` es obligatorio (base, modifier, acid, sweetener, bitter, mixer, egg, garnish); los motores de ajuste deciden qué tocar según `role`, nunca por nombre. `abv` vive en el ingrediente (necesario para el ABV estimado).

## 3. Fases

### F1. Núcleo usable
- [x] Investigación y normalización de specs (36 recetas; 10 propuestas aprobadas por Tomás el 2026-10-07)
- [x] `ingredients.js`, `recipes.js`, `collections.js` + validador de catálogo (en `js/tests.js`)
- [x] Inventario (disponible / poco / agotado) con persistencia
- [x] Motor de disponibilidad (`canMake`, `missing`, `missingCount`) + filtros 0 / 1 / 2 / todo
- [x] Sustituciones (exacta / aceptable / faltante)
- [x] Buscador sin acentos ni mayúsculas; filtros de perfil combinables
- [x] Ficha de receta: oz/ml, escala 1-15, regla de juguera para sours
- [x] Favoritos, rating, estado, notas
- [x] Exportar / importar backup con validación y resumen previo; `migrateState()` desde v1
- [x] Layout mobile-first, dark mode, accesibilidad base

### F2. Experimentación
- [x] Modo Barra (pantalla simplificada + temporizador)
- [x] Ajuste de intensidad y dulce/seco (spec original vs ajustado)
- [x] Historial de preparaciones (rating de sesión ≠ rating general)
- [x] Variantes versionadas y Laboratorio
- [x] Comparador de specs

### F3. Inteligencia y PWA
- [x] Similitud ("Si te gusta este cóctel…")
- [x] ¿Qué tomo hoy? (con penalización por repetición reciente)
- [x] ¿Qué debería comprar? (recetas desbloqueadas / costo)
- [x] Costo por cóctel, ABV estimado, dilución estimada
- [x] Dashboard completo
- [x] Manifest, iconos, service worker, prueba offline
- [x] README completo y schema de importación documentado

## 4. Recetas obligatorias: clasificación preliminar

Clasificación hipotética, verificar con la investigación de F1. Desde D20, las recetas personales y Elderflower Martini están archivadas en `data/recetas-propias.js`; El Cardinale usa la spec IBA.

| Receta | Tipo probable | Observación |
|--------|---------------|-------------|
| El Cardinale | Clásico | Spec entregada |
| Satan's Tarde | Personal | Spec entregada |
| Dry Martini, Vesper, Pisco Sour | Clásico (IBA) | |
| Vodka Martini, Lucien Gaudin, El Claridge, El Alfonso | Clásico | Claridge y Alfonso usan ingredientes fuera del inventario |
| Perfect Negroni, Elderflower Martini | Riff | |
| Paper Plane Casa | Riff de autor | El original requiere Aperol y amaro, fuera del inventario |
| Negroni Pajarillo, Boulevardier Seco, Calafate Sour, Mandarina Mule, Highland Saúco, Vermut Cooler | Personal | Spec propuesta por Claude, a validar |

## 5. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Reglas de intensidad y dulce/seco arbitrarias | Definir tabla de reglas por `role` antes de programar F2; validarla con Tomás |
| Escalar egg sours a 15 porciones | Huevo y aquafaba se redondean a unidades enteras; aviso de juguera |
| `localStorage` bloqueado (modo privado) | Fallback en memoria + aviso visible |
| Backup antiguo tras cambio de modelo | `schemaVersion` desde el día 1 y migraciones encadenadas |

## 6. Ejecución local y despliegue

- Local (ES modules necesitan servidor): en R, `servr::httd(here::here())`.
- Despliegue: repo `tomgc/barra_autor` (público) → Settings → Pages → rama `main`, carpeta raíz.

## 7. Próximo paso

### Para la sesión 5 (2026-12-23)

Tomás decidió seguir con los mismos pendientes y sumar uno:

- [ ] Revisiones en el teléfono, al final: Mi barra desde fotos (N9, con P5), márgenes e ícono (P3) e ilustraciones (P8). Parten por exportar un respaldo.
- [ ] P18: nutrir más la lista de recetas (pedido de Tomás, 2026-12-23). Una cuarta ola por encargo, con los mensajes de lectura al día: decoración (P16), tope de Low ABV (D39), lo que no se revuelve nunca (D40) y palabras nuevas en `catalogo/sinonimos.json`. Las tres primeras olas y los shots suman 634 recetas, casi todas de Difford's: conviene buscar en otras fuentes o temas.

Ideas propuestas y sin decidir; no se abordan hasta que Tomás elija: aviso y respaldo de un toque; "Hecho en casa" (jarabes, cordiales y purés con fuente); carta para invitados con enlace o QR; libro en PDF de las recetas propias; ruta para aprender con clásicos esenciales.

### Ruta de la sesión 4

Ruta de la sesión 4 (2026-12-22). Tomás postergó para el final todas las revisiones en el teléfono: Mi barra desde fotos (N9, con P5), márgenes e ícono (P3) e ilustraciones (P8). Antes de reinstalar la app para revisar el ícono se exporta un respaldo, y N9 parte de ese respaldo: "Combinar" no toca el inventario y "Reemplazar todo" borra favoritas e historial si el archivo no los trae.

- [x] P17: `R/31` distingue "a mano" de "ninguna" cuando la página trae una línea sin cifra, un rango, una mezcla o un jarabe convertido, y dice qué cantidad no calza. Con las lecturas de la primera ola, las cuatro recetas que daba por malas sin serlo pasan a "a mano" y Greenpoint sigue en "ninguna".
- [x] P13, primera parte: técnicas animadas en el Modo Barra (D31, caché `mba-v17`). Siguen pendientes N6 a N8.
- [x] P11, segunda ola: 210 recetas y 22 ingredientes cargados, 606 recetas en total (`50_documentacion/encargos/202612/20261222_recetario_ola_2/`, con su evaluación; caché `mba-v18`). Fuera: vaso de shot y tragos en capas (la app no sabe armar sus pasos) y calafate (ninguna fuente admitida tiene recetas). Nueve son casi iguales a otra; están listadas en el log, por si Tomás quiere quitar alguna.
- [x] N7, árbol de familias: `js/engine/families.js` y la vista `#/familias`, con entrada desde Recetas y desde cada receta con parientes (D33; caché `mba-v19`).
- [x] N8, pedir ideas: `js/engine/ideas.js` y la vista `#/ideas`, con entrada desde el Laboratorio (D34; caché `mba-v21`).
- [x] Revuelto final: las 113 recetas que se completan y no traían el paso se contrastaron con su página; 37 lo piden, y Bellini sigue ahora a la IBA (`50_documentacion/activa/50_revision_revuelto_final.md`).
- [x] Shots y capas (D35): 14 recetas de Difford's y 2 ingredientes; 620 recetas y 199 ingredientes en total; caché `mba-v22`. Cada página la leyó la sesión y después un lector que no conocía las cantidades cargadas: cantidades y orden coinciden en las 14. Las dos lecturas salieron de copias guardadas de las páginas.
- [x] P9, recetas propias (D36): cantidades, métodos y notas sin cambios respecto del archivo de octubre (comparado con un guion). Cambió el vaso normalizado, el garnish como dato y el momento del amargo del Pisco Sour Clásico, que ahora va sobre la espuma, como dice su nota. 17 ilustraciones nuevas y 6 rehechas, porque el dibujo mostraba otro vaso, otro hielo u otra decoración. 141 pruebas; caché `mba-v23`.
- [x] P16, limpieza de textos: 150 versiones con la decoración escrita de una sola manera, "Amargo de naranja" en vez de "Orange Bitters" y "Decoración" en vez de "Garnish", también en 12 notas. "Ramillete" se conserva: en los tragos tiki la menta abundante es parte del trago. El tope de Low ABV quedó en D39. Las recetas casi iguales se conservan (D26) hasta que Tomás nombre alguna.
- [x] Buscador inteligente (D37). Al cargar una ola se agregan a `catalogo/sinonimos.json` las palabras nuevas de los nombres.
- [x] Calafate: el almanaque sigue sin recetas de calafate, porque las que traen cantidades están en sitios que no son fuente admitida (D20; búsqueda del 2026-12-23). Lo cubren Calafate Sour y El Claridge, en Mis recetas. Se reabre si una fuente admitida publica una.

Ruta aprobada el 2026-12-22 (sesión 3):

1. [x] Coautoría: el historial ya se había reescrito y publicado; equivalencias en `50_documentacion/activa/50_equivalencia_hashes.md`.
2. [x] P7: Saturn redibujado como copa sling, con sus dos WebP. La hoja de contacto se regenera con la próxima tanda de ilustraciones; P10 (última fila en blanco) queda resuelto en el script.
3. [ ] P8: revisión visual de El Cardinale, Gin Tonic, Scotch Highball y el ícono, uno por turno.
4. [x] Backlog: modelo de la sesión 2 y nota metodológica, con una entrada nueva. Aclarado en la entrada 43 del backlog.

Pedidos de Tomás del 2026-12-22, desarrollados en `50_documentacion/activa/50_propuesta_arquitectura.md`:

- [x] P11, tercera ola: 210 recetas y 14 ingredientes cargados, 830 recetas y 213 ingredientes en total (`50_documentacion/encargos/202612/20261223_recetario_ola_3/`, con su evaluación; caché `mba-v23`). Nueve son casi iguales a otra; están listadas en el log.
- [~] P11: revisión web de recetas nuevas para un recetario muchísimo más amplio (etapa 3 de la propuesta). Primera ola cargada: 200 recetas, 396 en total (`50_documentacion/encargos/202612/20261222_recetario_ola_1/`). Tomás decidió cargarlas todas y quitar después la que no le guste; antes pasaron una auditoría externa (`anexos/50_auditoria_externa.md`, con lo que queda a su criterio). Para la próxima ola: vaso de shot, Caneflower, Esmeralda y calafate en otras fuentes; sin Imbibe, Liquor.com ni Saveur, que no se dejan leer.
- [x] P12: arquitectura de datos auditada y mejorada (etapas 1 y 2 de la propuesta; caché `mba-v10`).
- [x] P13: funcionalidades nuevas. Hechas: N1 Modo Barra paso a paso, N2 spec por fuente, N3 página de ingrediente, N4 Noche en casa y N5 estado de las botellas (D24). También N7 (D33) y N8 (D34). Y N6, Mi paladar (D38): 154 pruebas, caché `mba-v23`.
- [x] P15: ilustraciones compuestas desde los datos (etapa 4, D23). Los colores de los ingredientes nuevos y los garnish que faltaban para la primera ola ya están.
- [x] P14: ninguna spec queda con la fuente por confirmar. Además se releyeron las 126 specs anteriores que nadie había contrastado en la sesión 3; con Greenpoint, 8 se corrigieron (D29).
- [x] P4: los tres archivos de datos de octubre quedaron autorizados, y `index.html` y `tests.html` salen de la regla `/*.html` en el bloque local del `.gitignore`.

### Ruta anterior

Ruta acordada el 2026-10-14 (después de D20):

1. Push de `main` (Tomás).
2. [x] P2 y P6 ejecutados por encargo (`50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/`, FASE R `APROBADO CON ADVERTENCIAS`): 196 recetas con SVG y WebP, íconos desde El Cardinale (`R/20_iconos_pwa.R`), caché `mba-v8`.
3. Ajuste corto: redibujar Saturn como copa sling (su ficha sigue a Difford's; se dibujó como Collins) y regenerar sus WebP. Revisión visual de Tomás de los redibujos de El Cardinale, Gin Tonic y Scotch Highball y del ícono.
4. P5: proporción del jarabe y graduaciones supuestas.
5. P3: márgenes en el iPhone real, cuando Tomás traiga la captura.
6. P4: encaje en la gobernanza (decide Tomás).
7. [x] Custom cocktails: hecho como "Mis recetas" (D36).

## 8. Pendientes fuera de fase

- [x] Sesión 2 (2026-10-07): almanaque ampliado de 36 a 90 recetas (specs de la casa de Tomás, 23 investigadas, 17 de su lista mínima). Quedan 6 nombres sin spec publicada: Gin Giuseppe, Honey Daniel's, Shogun Dry, Cognac Amaro Sour, Amaro Stinger y Cynar Old Fashioned. La ampliación sistemática va por encargo de búsqueda bibliográfica.
- [x] 2026-10-14: encargo de búsqueda ejecutado (122 candidatas) y cargado tras la validación de Tomás, más Grasshopper, Carajillo, Kir, Kentucky Mule, Port Cobbler y Cynar Spritz: 218 recetas. Los 6 nombres sin spec se descartan por decisión de Tomás. perfect-negroni gana su referencia (Ruhlman), que coincide con la spec cargada; por indicación de Tomás no se crean recetas de la casa por ahora.
- [x] 2026-10-14 (D20): catálogo solo con recetas del almanaque con fuente, 196 recetas; 22 propias archivadas en `data/recetas-propias.js`; El Cardinale (IBA), Campari & Soda (Punch), Gin Tonic y Scotch Highball (Difford's) con spec y referencia; caché `mba-v7`; 87 pruebas.
- [x] Sesión dedicada a búsqueda intensa en internet de recetas para ampliar la biblioteca de cócteles (pedido de Tomás, 2026-10-07). Mantener criterios §3 de la spec: verificar specs con fuentes reconocidas, distinguir clásico / riff / autor / personal, no copiar texto.
- [x] (Resuelto con la composición desde los datos, D23.) Después de la búsqueda de recetas: crear las ilustraciones de cada receta nueva con el mismo estilo y flujo del encargo de iconografía (SVG en `assets/cocktails/src/` → WebP vía `R/10_ilustraciones_a_webp.R`, campo `image`, precache). Pedido de Tomás, 2026-10-07.

- [x] Encargo a Claude Code: generación de la iconografía del proyecto (pedido de Tomás, 2026-10-07). **Ejecutado el 2026-10-07 (pendiente de push y de revisión visual de Tomás):** 36 SVG + genérica en `assets/cocktails/src/`, 11 vasos en `assets/glassware/`, WebP 512/256 px vía `R/10_ilustraciones_a_webp.R` (hoja de contacto en `assets/cocktails/_hoja_contacto.png`), campo `image` en las 36 recetas, miniaturas en tarjetas, ilustración en la ficha, precache `mba-v2`. Lo de abajo es el diseño original; el encargo prevalece donde difieran. **Estado previo:** estilo aprobado por Tomás sobre un piloto de 3 ilustraciones hecho en Claude Design (SVG con textura de lápiz simulada); plantillas en `assets/cocktails/src/`; encargo redactado en `encargos/2026-10-07_iconografia_claude_code.md` (SVG fuente → WebP vía R). Lo que sigue en este punto queda como diseño original, reemplazado por el encargo donde difieran. Referencia de estilo: `assets/reference/estilo-iconos-referencia.png`.
  - **Estilo:** ilustración a mano en lápiz de colores, con trazo visible y sombreado por hachurado; papel color crema con textura; un halo suave de color detrás de cada vaso, del tono del cóctel; contorno del vaso fino y oscuro, con brillos blancos; líquido con degradé; hielo translúcido; garnish detallado (piel de cítrico, cereza, menta, rodaja); colores cálidos y saturados sin ser chillones; elegante, no infantil (spec §37).
  - **Qué tomar de la referencia y qué no:** solo el estilo. Su contenido tiene errores ("Negroni" repetido y dibujado como shot en capas, "Chemones" mal escrito), así que cada dibujo debe partir de la ficha real de la receta: vaso (`glass`), color del líquido según ingredientes, hielo (`ice.serve`) y `garnish`.
  - **Sin texto dentro de la imagen:** el nombre lo pone la app (accesibilidad, sin errores de tipeo como en la referencia).
  - **Alcance:** (1) una ilustración por receta del catálogo, en `assets/cocktails/<id>.webp`, con el campo `image` de cada receta (§37); (2) un set de cristalería (coupe, Nick & Nora, copa Martini, Old Fashioned, Highball/Collins, flauta, taza Mule, copa goblet, copa balón) en `assets/glassware/`; (3) placeholder genérico para recetas sin ilustración. Los íconos de navegación siguen como SVG de línea.
  - **Formato:** cuadrado 1:1, webp, con fondo de papel crema incluido (funciona como tarjeta sobre el dark mode); tamaños 512 y 256 px; mismo encuadre y escala de vaso en todo el set.
  - **Restricción técnica a resolver en el encargo:** Claude Code escribe código y no genera imágenes rasterizadas en lápiz de colores. El encargo debe definir la herramienta de generación de imágenes (fuera de Claude Code) y dejar a Claude Code el pipeline: prompts por receta generados desde `data/recipes.js`, nombres de archivo, conversión a webp y tamaños, campo `image` en el catálogo y verificación de que no falte ninguna. El pipeline va en R (política de entregables).

## 9. Registro de errores del asistente

| Fecha | Error | Corrección |
|-------|-------|------------|
| 2026-10-07 | Tabla de spec propuestas sin unidad de medida en cada cantidad | Toda cantidad se expresa con unidad (ml y oz) |
| 2026-10-07 | Regla dulce/seco trataba "vermut" como un solo ingrediente: subía vermut dry en "Dulce" y lo bajaba en el ejemplo del Cardinale | Solo el vermut rosso es componente dulce; el vermut dry no se toca en el ajuste dulce/seco |
| 2026-10-07 | Negroni (IBA) cargado con "cubo grande"; la IBA indica vaso lleno de cubos. Negroni Pajarillo, descrito como "Negroni IBA con gin botánico", tenía stir y piel de naranja | Negroni y Negroni Pajarillo: build, cubos, media rodaja de naranja (aprobado por Tomás) |
| 2026-10-07 | Old Fashioned (IBA) cargado con "cubo grande"; la IBA indica llenar el vaso con cubos. Detectado al revisar método, hielo, vaso y garnish de las 24 recetas verificadas | Old Fashioned: cubos. Resto de recetas verificadas coincide con su referencia |
| 2026-10-07 | Se subió el README al documento `claude/PLAN.md` del proyecto en claude.ai (ruta de origen equivocada) | Se reescribió `claude/PLAN.md` con el contenido del plan |
| 2026-10-07 | Repo local configurado con el correo personal como autor de los commits; GitHub rechazó el push (GH007, correo privado) | Correo de autor cambiado a la dirección noreply de GitHub (`10123542+tomgc@users.noreply.github.com`) y commits reescritos antes del primer push |
| 2026-12-22 | La primera maqueta de técnicas animadas (P13) dibujó mal tres: colaba de lado, exprimía la piel lejos de la copa y revolvía por el centro. Se dibujaron sin contrastar la técnica | Tomás lo corrigió: se cuela desde arriba hacia abajo, la piel se exprime tocando el borde o muy cerca, y la cuchara recorre el borde del vaso mezclador |
| 2026-12-22 | Se commiteó `f0528f3` en el mismo segundo en que partía el encargo de la segunda ola, que pedía que nadie más escribiera en el repositorio. No tuvo efecto, porque solo tocaba `CLAUDE.md` | Con un encargo ya entregado, no se escribe en el repositorio hasta que llegue su reporte |
| 2026-12-22 | `finalStir` se publicó en `mba-v18` sin agregarlo a los campos que cambian al elegir otra spec (`SPEC_FIELDS`): el paso se habría arrastrado a una spec que no lo pide. Ninguna receta con dos specs lo usa todavía | Agregado, con una prueba. Un campo nuevo de la spec se agrega en `R/30_compilar_catalogo.R` y también en `js/engine/specs.js` |
| 2026-12-22 | "Copiar mensaje" (N8) se publicó en `mba-v20` con letra oscura sobre fondo oscuro: heredó el fondo de los botones del árbol de familias, y las capturas revisadas no incluían ese tramo de la pantalla | Corregido en `mba-v21`. Antes de entregar una vista nueva se mira la captura completa y se mide el contraste de sus botones |
| 2026-12-23 | Al preparar los shots se escribieron como hechos cosas sin respaldo: el total de pruebas antes de correrlas, "leídas dos veces" sin una lectura independiente, la graduación de Baileys de memoria, el origen del nombre del Green Tea Shot y el calafate como cerrado con una sola búsqueda. Nada llegó a versionarse | Se releyeron las 14 páginas con un lector independiente y se verificó o quitó cada afirmación; la relectura corrigió además el color de la menta del Pousse-Café. Las cifras se escriben después de medirlas, y un "no existe" necesita más de una búsqueda |
| 2026-12-23 | El encargo de la tercera ola no autorizó sus JSON en `50_datos_versionados_autorizados.md`, como sí se había hecho con las dos anteriores, y se publicaron así. Se detectó al correr la compuerta de cierre | Autorizados, con el patrón de RUT y de correos en 0. Un encargo que versiona datos agrega su línea en el mismo commit que lo entrega |
| 2026-12-23 | Al pedir la aprobación de D39 se nombró a Midori Sour y se omitió a Milano-Torino: la lista se escribió a mano desde cifras redondeadas (las dos decían 18) | Se aplicó el criterio exacto y se le avisó a Tomás. Una lista que se pide aprobar sale del mismo cálculo que después la aplica |

## 10. Validación final (§49 de la spec), 2026-10-07

| Bloque | Resultado |
|---|---|
| Datos | 36 recetas, 18/18 obligatorias, IDs únicos, ingredientes normalizados, cantidades válidas (pruebas en `tests.html`) |
| Motor | Matching, faltantes, sustituciones, alternativas, escala, oz/ml, intensidad, dulce/seco, juguera, ABV, dilución, similitud, recomendaciones, compras: 79 pruebas sin fallas |
| Usuario | Favoritos, ratings, notas, historial, variantes, laboratorio: probados en navegador |
| Persistencia | Inventario, recetas, historial, favoritos, ratings, notas, laboratorio: persisten al recargar; sin localStorage funciona en memoria con aviso |
| Respaldo | Exportar, importar con resumen, JSON inválido, receta incompleta, duplicados, campos desconocidos, migraciones |
| UI | Móvil 390 px sin desborde, escritorio, Modo Barra, foco visible y navegación por teclado nativa, offline verificado con red cortada |
| Código | 0 errores de consola en 6 recorridos de navegador; 0 archivos inexistentes en el precache; sin secretos ni dependencias externas; rutas relativas compatibles con GitHub Pages |
