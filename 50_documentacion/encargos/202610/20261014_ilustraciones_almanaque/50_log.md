---
expediente: 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque
repo: barra_autor
encargo_md5: "03c5bfa99a124fb55986d5cc3b88fd70"
origen: ninguno
inicio: 2026-10-14T17:50:27-03:00
fin: 2026-10-14T18:48:03-03:00
hash_inicial: "dd380dc"
hash_final: "4355d23"
auditoria_redaccion: {nivel: 2, puntaje: 3, rondas: 2, bloquea: 0, corregir: 32, menor: 21, menor_abiertos: 0, completa: "si"}
resultado_meta: cumplida
tareas: {completadas: 5, congeladas: 0, no_ejecutadas: 0}
fase_r: {veredicto: "APROBADO CON ADVERTENCIAS", bloquea: 0, repara: 0, advierte: 6, reparados: 0}
invariantes: {pasa: 4, total: 4}
errores_propios: 4
defectos_encargo: 1
fricciones_entorno: 4
dudas_abiertas: 6
intervenciones_humanas: 1
compactaciones_contexto: {n: 0, fases: []}
subagentes: {opus: 12, intermedios: 0}
push: "no"
---

# Log: ilustraciones del almanaque e íconos de la PWA (barra de autor)

- Meta: dejar ilustrada cada receta del catálogo en el estilo aprobado (SVG fuente y WebP 512 y 256 px), corregir las tres ilustraciones desactualizadas, derivar los íconos de la PWA de El Cardinale y dejar todo en el precache con una caché nueva.
- Fecha: 2026-10-14. Repo: `tomgc/barra_autor`, rama `main`.
- EXPEDIENTE: `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque` · ORIGEN: ninguno.
- ENTORNO: Claude Code en la Mac de Tomás (darwin), raíz del repo `barra_autor`. La sesión no partió con `/clear`: continúa una conversación previa (el encargo anterior del almanaque).
- EJECUCIÓN: declarada `ultracode`, orquestador `claude-opus-5-5`, subagentes con tope de 5 simultáneos (3 o menos Opus), esfuerzo `xhigh`, total Opus 15 o menos. Modo real: orquestador `claude-opus-5-5`; subagentes con la herramienta Agent (modelo opus).
- AUDITORÍA DE REDACCIÓN: nivel 2 (puntaje 3: C6, C7, C8); rondas 2 de 3; abiertos 0.
- Grafo: T1 y T2 independientes; T3 requiere T1 y T2; T4 requiere T1; T5 requiere T3; FASE R y FASE L fuera del grafo.
- Plan de concurrencia: T1 el orquestador; T2 en 3 olas de 3 subagentes Opus de escritura (lotes 1-3, 4-6, 7-9), sin olas solapadas; T3, T4 y T5 el orquestador; FASE R panel de 3 subagentes Opus de lectura.
- Topes: 3 intentos por bug, 2 ciclos de reparación, 1 reintento por comando transitorio.

## J. Juicio
- Meta y resultado: ilustrar las 196 recetas del catálogo (SVG + WebP 512/256), redibujar 3 ilustraciones desactualizadas, íconos PWA desde El Cardinale y precache con caché nueva → cumplida.
- Estado por tarea: T1 completada · T2 completada (9/9 lotes) · T3 completada · T4 completada · T5 completada.
- Commits: 13 en dd380dc..4355d23, de los cuales 0 fix(auditoria).
- Auditoría (FASE R): APROBADO CON ADVERTENCIAS; hallazgos B/R/A = 0/0/6; reparados 0; abiertos 6 (A-01 a A-06, todos ADVIERTE); control positivo detectado.
- Auditoría de redacción: nivel 2 (puntaje 3); rondas 2; BLOQUEA/CORREGIR/MENOR = 0/32/21; MENOR abiertos 0.
- Invariantes: 4/4 PASA; FALLA: ninguno.
- Cifras críticas: SVG nuevos 169/169, redibujados 3/3, WebP nuevos 338/338, precache 394/394, CACHE_VERSION mba-v8, peso de todos los WebP 5978 KB.
- Decisiones autónomas de mayor riesgo: (1) retomar la ola 3 tras el `/clear` esperando el retorno vivo del lote 7 en vez de reintentarlo (alternativa: relanzar el lote 7, que habría gastado un Opus y arriesgado escrituras dobles); (2) piezas de la sección 8 extraídas del encargo con un script en vez de transcribirlas a mano (alternativa: copia manual); (3) clasificar Saturn (Collins dibujado, aria-label "copa sling") como ADVIERTE y no REPARA (alternativa: redibujar una copa sling con pie, fuera de la familia que fija la sonda).
- Desviaciones respecto del encargo: la sesión no partió con `/clear` y tuvo un `/clear` a mitad de la ola 3; un temporal en `/tmp` borrado con `rm -f` en FASE R; esfuerzo de la ola 1 sin fijar en `xhigh`.
- Calidad del encargo: 1 defecto (el `tail -3` de T3 incluye el aviso de magick); escapo_a: simulación de la ronda 1 (Linux, sin el aviso).
- Dudas abiertas: 6; las 3 más bloqueantes: Mexican Mule y Mojito tienen `ice.serve: cubes` y un specNote con hielo picado, ¿se corrige el dato? (Sí/No); Vieux Carré en copa sin hielo, que el subagente del lote 5 marcó como posible error frente a la IBA: ¿se revisa la spec? (Sí/No); Saturn: ¿se dibuja copa sling con pie en vez del Collins? (Sí/No).
- Errores propios: 4 registrados.
- Qué debe verificar el revisor por sí mismo: la hoja de contacto y los íconos, a la vista.
- No publicado / queda al usuario: push de los commits; revisión visual de Tomás, incluida la aprobación de los redibujos de T1 y del ícono.
- Ejecución: modo de sesión ultracode; subagentes 12 (Opus 12 de 15 declarados; intermedios 0); duración 00:58; compactaciones de contexto 0 (un `/clear` en T2, ola 3).

## Registro por fase

### FASE 0: apertura y medición
- Estado: completada.
- Commits: `dd380dc` docs(encargo): ilustraciones_almanaque (`hash_inicial`).
- Cambios sustantivos: log creado; las siete piezas de la sección 8 escritas en `anexos/` (extraídas del encargo con un script, byte a byte); lotes de T2 en `anexos/50_t2_lotes.tsv`.
- Verificación:

H1, estado del árbol.
esperado: ?? <EXPEDIENTE>/50_encargo.md y ?? <EXPEDIENTE>/50_log.md; stash vacío; 1
obtenido: `?? 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/50_encargo.md` / `?? 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/50_log.md` / (stash sin líneas) / `1`

Insumos (paso 3).
esperado: 16 archivos presentes
obtenido: 16 líneas `ok <ruta>`, ninguna `FALTA`.

Encargo (paso 4): `md5 -q` dio `03c5bfa99a124fb55986d5cc3b88fd70`; `git add` y luego `git diff --cached --name-only`.
esperado: <EXPEDIENTE>/50_encargo.md
obtenido: `50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/50_encargo.md`; commit `dd380dc` = `hash_inicial`.

H13.
esperado: existe o no existe (solo se registra)
obtenido: `existe` (`HERRAMIENTAS_DEV_PATH=/Users/tomgc/Projects/herramientas_dev`)

H2.
esperado: ancestro
obtenido: `ancestro` / `0	8` (main 8 commits delante de origin/main; solo se registra)

H3.
esperado: v22 o superior; 196
obtenido: `v26.5.0` / `196`

H4.
esperado: a98336c5ec3607081c4d38f635b09e08 / 4e52c9c57ccf559c417ba604ede94e84 / 8790843f19f3dbb2b28156d4fb6b84fa
obtenido: `a98336c5ec3607081c4d38f635b09e08` / `4e52c9c57ccf559c417ba604ede94e84` / `8790843f19f3dbb2b28156d4fb6b84fa`

Anexos de la sección 8 (paso 9).
esperado: 13 50_sonda_pruebas.mjs / 53 50_sonda_lotes.mjs / 38 50_sonda_svg.R / 25 50_sonda_iconos.R / 32 50_sonda_precache.mjs / 36 50_t5_reescribir_precache.mjs / 43 20_iconos_pwa.R / 240 total
obtenido: `13 50_sonda_pruebas.mjs` / `53 50_sonda_lotes.mjs` / `38 50_sonda_svg.R` / `25 50_sonda_iconos.R` / `32 50_sonda_precache.mjs` / `36 50_t5_reescribir_precache.mjs` / `43 20_iconos_pwa.R` / `240 total`

H5.
esperado: pruebas=87 fallas=0
obtenido: `pruebas=87 fallas=0`

H6.
esperado: here TRUE / rsvg TRUE / webp TRUE / magick TRUE
obtenido: `here TRUE` / `rsvg TRUE` / `webp TRUE` / `magick TRUE`

H7, lotes.
esperado: recetas=196 con_svg=27 sin_svg=169 lotes=9 huerfanos=9 errores=0, código 0.
obtenido: `codigo=0` / `recetas=196 con_svg=27 sin_svg=169 lotes=9 huerfanos=9 errores=0`

H7, TSV.
esperado: 169; lotes 1 a 8 con 19 y lote 9 con 17
obtenido: `169` / `19 1` `19 2` `19 3` `19 4` `19 5` `19 6` `19 7` `19 8` `17 9`

H8, SVG actuales.
esperado: svg=37 errores=0, código 0.
obtenido: `svg=37 errores=0` / `codigo=0`

H9, los tres SVG desactualizados.
esperado: 1 / 1 / 1 y luego el-cardinale|Copa cóctel|Piel de limón, gin-tonic|Collins|Gajo de lima y scotch-highball|Highball|Rueda de limón
obtenido: `1` / `1` / `1` / `el-cardinale|Copa cóctel|Piel de limón` / `gin-tonic|Collins|Gajo de lima` / `scotch-highball|Highball|Rueda de limón`

H10, precache.
esperado: precache_webp=56 esperadas=394 faltan=338 sobran=0 inexistentes=0 cache=mba-v7, código 1
obtenido: `precache_webp=56 esperadas=394 faltan=338 sobran=0 inexistentes=0 cache=mba-v7` / `codigo=1`

H11, íconos actuales.
esperado: icon-192.png 192x192 PNG / icon-512.png 512x512 PNG / icon-maskable-512.png 512x512 PNG / apple-touch-icon.png 180x180 PNG / iconos=4 errores=0
obtenido: `icon-192.png 192x192 PNG` / `icon-512.png 512x512 PNG` / `icon-maskable-512.png 512x512 PNG` / `apple-touch-icon.png 180x180 PNG` / `iconos=4 errores=0`

H12, lectura de WebP.
esperado: la herramienta Read muestra la imagen de assets/cocktails/negroni-256.webp
obtenido: Read mostró la imagen (vaso old fashioned rojo con cubos y rueda de naranja). La revisión visual puede usar WebP; los SVG nuevos se pintan a PNG con rsvg.

Calibración (paso 18). `<TMP>` = `/var/folders/3g/46nk6_2s5q140g74395q6s880000gn/T/tmp.Xff7ITeQXk`. Las salidas largas están en `anexos/50_f0_calibracion.txt` (27 líneas, md5 `8426c5d78fd4f164d32670756dc13a91`); las 19 líneas de la sonda de SVG coinciden con 8.8 (`diff` → `iguales_a_8.8`).

Sonda de SVG, caso malo.
esperado: svg=2 errores=18 y código 1 (las líneas de 8.8)
obtenido: `svg=2 errores=18` más las 18 líneas `ERROR` de 8.8 / `codigo=1`

Sonda de SVG, caso bueno.
esperado: svg=1 errores=0, código 0
obtenido: `svg=1 errores=0` / `codigo=0`

Sonda de SVG, caso bueno con --nuevas.
esperado: svg=1 errores=1 (contiene <metadata), código 1
obtenido: `svg=1 errores=1` / `ERROR bueno: contiene <metadata` / `codigo=1`

Sonda de lotes, caso malo.
esperado: recetas=2 con_svg=0 sin_svg=2 lotes=2 huerfanos=36 errores=1 / ERROR cal-b: vaso sin familia: Vaso imposible / 1 cal-b SIN_FAMILIA ... / 2 cal-a martini ...; código 1
obtenido: `recetas=2 con_svg=0 sin_svg=2 lotes=2 huerfanos=36 errores=1` / `ERROR cal-b: vaso sin familia: Vaso imposible` / `1	cal-b	SIN_FAMILIA	Vaso imposible	cubes	Sin garnish` / `2	cal-a	martini	Copa Martini	none	Piel de limón` / `codigo=1`

Sonda de íconos, caso malo.
esperado: iconos=4 errores=2 y código 1
obtenido: `iconos=4 errores=2` / `ERROR icon-192.png: 512x512, se esperaba 192x192` / `ERROR apple-touch-icon.png: 512x512, se esperaba 180x180` / `codigo=1`

Script de WebP, caso malo (copia en `<TMP>/copia`).
esperado: Convertidas 28 ilustraciones (512 y 256 px). / Error: Faltan ilustraciones. / codigo=1
obtenido: `Convertidas 28 ilustraciones (512 y 256 px).` / `Error: Faltan ilustraciones.` / `codigo=1`

Grep de RUT (sobre `<TMP>/rut.txt`; solo conteo y código).
esperado: 1 / codigo=0
obtenido: `1` / `codigo=0`

Cierre, alcance (cambios fuera del log y de `anexos/`) y md5 del encargo.
esperado: salida vacía (grep código 1); 03c5bfa99a124fb55986d5cc3b88fd70
obtenido: salida vacía, `grep_codigo=1`; `03c5bfa99a124fb55986d5cc3b88fd70`

- Alcance: solo `<EXPEDIENTE>/` (encargo commiteado, log y anexos sin versionar).
- Regresión: no tocó código (la sonda de pruebas corrió como H5).
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: las piezas de la sección 8 se extrajeron del encargo con un script (`node`, en el scratchpad de la sesión) en vez de transcribirlas a mano, para garantizar la copia byte a byte.
- Errores propios: ninguno.
- Defectos del encargo: ninguno.
- Fricciones de entorno: la sesión no se lanzó con `/clear`: es continuación de la conversación del encargo anterior (contexto resumido). No afecta las mediciones.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE T1: redibujo de tres ilustraciones
- Estado: completada.
- Commits: `8514e80` feat(ilustraciones): redibuja El Cardinale, Gin Tonic y Scotch Highball según su spec.
- Cambios sustantivos:
  - `el-cardinale.svg`: copa cóctel con la forma de `dry-martini.svg` (aro rx 92 en y 176, vértice en y 298, tallo y pie iguales), líquido rojo anaranjado (degradé original `#E9603C` → `#C9302A`), sin hielo, piel de limón en el borde (la de `dry-martini.svg`, `#F2CF3A`). Halo sin cambio (`#EE8F78`/`#F4B7A3`).
  - `gin-tonic.svg`: vaso Collins con la forma de `tom-collins.svg` (borde y 128, base y 406), líquido transparente verdoso (degradé original `#E4F2F1` → `#C9E4E4`), burbujas, 4 cubos y gajo de lima en el borde. Sin la espiral de piel de limón dentro del vaso ni la piel del borde.
  - `scotch-highball.svg`: highball con la forma actual, líquido ámbar muy pálido (`#F5E6B8` → `#E8CD88`), burbujas, 3 cubos y rueda de limón en el borde. Sin la espiral de piel interna ni la piel del borde.
  - Los tres conservan sus `<defs>` (los mismos ids, colores y `seed`), sin bloque `<metadata>` y sin `xmlns:c2pa`. El `aria-label` sigue la forma de 4.1, punto 7.
- Revisión visual: los tres pintados a 512 px con `rsvg::rsvg_png()` en `<TMP>` y mirados con Read. El Cardinale salía rosado por un `fill-opacity="0.92"` que agregué al líquido: lo saqué, y quedó con la opacidad de la plantilla. Gin Tonic y Scotch Highball cumplían vaso, hielo y garnish en la primera pasada.
- Verificación:

Sonda de SVG con --nuevas sobre los tres ids.
esperado: svg=3 errores=0, código 0
obtenido: `svg=3 errores=0` / `codigo=0`

Alcance (cambios fuera del log, de `anexos/` y del residuo) y md5 del encargo.
esperado: las tres rutas de T1; 03c5bfa99a124fb55986d5cc3b88fd70
obtenido: `assets/cocktails/src/el-cardinale.svg` / `assets/cocktails/src/gin-tonic.svg` / `assets/cocktails/src/scotch-highball.svg`; `03c5bfa99a124fb55986d5cc3b88fd70`

Commit con rutas explícitas (`anexos/50_t1_commit.txt`).
esperado: iguales
obtenido: `iguales`

- Alcance: las tres rutas de T1, ⊆ ALCANCE.
- Regresión: no tocó código.
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: (1) la copa de El Cardinale toma el contorno de `dry-martini.svg` con trazos rectos (`L`) en vez de la polilínea de 50 puntos de la plantilla: el dibujo es el mismo y el archivo es más corto. (2) El gajo de lima del Gin Tonic es una forma nueva (medio círculo con pulpa y gajos), porque ninguna plantilla trae un gajo de lima.
- Errores propios: el `fill-opacity` agregado al líquido de El Cardinale (lo encontré y lo corregí en la revisión visual, antes del commit).
- Defectos del encargo: ninguno.
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE T2: ilustraciones nuevas por lote
- Contrato común de los subagentes: `anexos/50_t2_prompt_comun.md` (70 líneas, md5 `728ca29d66b0ad2bc5532234885d0c06`), con la sección 4 transcrita (líneas 127 a 171 del encargo). Cada prompt lo lleva incrustado completo, precedido de las filas del lote. Los retornos, resumidos fielmente, están en `anexos/50_t2_l<n>_retorno.md`.
- Ids por lote (paso 1, escritos antes de la ola 1 para los 9 lotes).
esperado: 19 (17 en el lote 9)
obtenido: `19 19 19 19 19 19 19 19 17` (lotes 1 a 9)

#### Ola 1 (lotes 1 a 3)
- Subagentes: 3, de escritura, modelo opus. El esfuerzo no se fijó en `xhigh`: los lancé sin el parámetro, así que corrieron con el esfuerzo por defecto de la definición del agente (error propio; en las olas 2 y 3 sí se fijó). Cuenta de Opus: 3.
- Rutas de la ola (paso 2).
esperado: iguales
obtenido: `iguales`

#### Lote 1
- Estado: completado.
- Commits: `c24db6c` feat(ilustraciones): SVG del lote 1 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `amaretto-sour` (Old Fashioned, cubos, dos cerezas; el twist descartado no está) y `improved-whiskey-cocktail` (Old Fashioned, cubo grande, piel de limón) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l1_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote (verificadas en el paso 2). md5 del encargo `03c5bfa99a124fb55986d5cc3b88fd70`. Regresión: no tocó código.
- Dudas del subagente (en el anexo): Bramble con moras opcionales; Old Fashioned doble con la escala estándar; Grand Margarita en Old Fashioned.

#### Lote 2
- Estado: completado.
- Commits: `06e1eda` feat(ilustraciones): SVG del lote 2 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `italian-sidecar` (Old Fashioned, cubos, rodaja de limón) y `ve-n-to` (vaso bajo, cubos, piel de limón y uvas blancas) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l2_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): ve-n-to sin espuma (clara opcional); vasos bajos distintos con el mismo dibujo; espuma mínima del New York Sour; rodajas como media rodaja; agave del Tommy's Margarita (30 ml).

#### Lote 3
- Estado: completado.
- Commits: `0186044` feat(ilustraciones): SVG del lote 3 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `whiskey-smash` (Old Fashioned, cubos, menta y rodaja de limón) y `hanky-panky` (copa cóctel, sin hielo, piel de naranja) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l3_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): French Martini sin piel; Astoria con piel; espuma del Clover Club; twist de limón del Cosmopolitan; copa delgada y grande con la escala estándar.

#### Ola 2 (lotes 4 a 6)
- Subagentes: 3, de escritura, modelo opus, esfuerzo `xhigh`. Cuenta de Opus: 6.
- Rutas de la ola (paso 2).
esperado: iguales
obtenido: `iguales`

#### Lote 4
- Estado: completado.
- Commits: `b8f0268` feat(ilustraciones): SVG del lote 4 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `hemingway-special` (copa cóctel, sin hielo, sin garnish) y `tipperary` (copa cóctel, sin hielo, rodaja de naranja) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l4_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): Illegal sin espuma; Porn Star sin caballito de espumante; copa grande con la escala estándar; Lemon Drop y Sidecar sin corona de azúcar.

#### Lote 5
- Estado: completado.
- Commits: `7d9b04c` feat(ilustraciones): SVG del lote 5 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `trinidad-sour` (copa cóctel, sin hielo, sin garnish) y `piscola` (highball, cubos, burbujas, gajo de lima) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l5_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): Mai-Tai en highball; Vieux Carré en copa sin hielo frente a la IBA (posible error de la receta); burbujas del Gin-Gin Mule; lanza de piña sin hojas.

#### Lote 6
- Estado: completado.
- Commits: `2a39049` feat(ilustraciones): SVG del lote 6 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `ramos-fizz` (highball, sin hielo, corona de espuma, sin garnish) y `de-la-louisiane` (coupe, sin hielo, tres cerezas) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l6_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- El subagente declaró haber corrido `git show --stat` y `git status`, de solo lectura, que su contrato ("sin git") no permitía. No cambió el repo (el paso 2 da `iguales` y los commits de la ola 1 siguen en su lugar). Lo registro como fricción; en la ola 3 el contrato lo dice expresamente ("ni siquiera de lectura").
- Dudas del subagente (en el anexo): almendras del Bamboo en palillo; cerezas del De La Louisiane en palillo; espuma del Ramos Fizz sobre el borde.

#### Ola 3 (lotes 7 a 9)
- Subagentes: 3, de escritura, modelo opus, esfuerzo `xhigh`. Cuenta de Opus: 9.
- La conversación se reinició con `/clear` mientras corría la ola 3 (lotes 8 y 9 ya habían vuelto, con sus retornos en el anexo; el lote 7 seguía). La sesión retomó desde el log y los anexos; el subagente del lote 7 siguió vivo y su retorno llegó a la sesión retomada. Antes de verificar, se esperó su retorno (no se verificó ni commiteó ningún lote con la ola incompleta).
- Rutas de la ola (paso 2).
esperado: iguales
obtenido: `iguales`

#### Lote 7
- Estado: completado.
- Commits: `8a49894` feat(ilustraciones): SVG del lote 7 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `fifty-fifty-martini` (coupe, sin hielo, aceituna en palillo) y `queens-park-swizzle` (Collins, hielo picado, cuña de lima, menta y pajita) cumplen. Miré además `pink-lady` (coupe, espuma, cereza) y `batanga` (Collins, cubos, burbujas, borde de sal): cumplen, aunque el borde de sal se ve tenue a 320 px (queda para el panel).
- Commit con rutas explícitas (`anexos/50_t2_l7_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. md5 del encargo `03c5bfa99a124fb55986d5cc3b88fd70`. Regresión: no tocó código.
- Desvíos menores declarados por el subagente: patrón `foam` extra en los defs de `pink-lady` (de la plantilla); líquido oscuro en dos capas; borde de sal y palillos con filtro `line`.
- Dudas del subagente (en el anexo): angostura del Queen's Park Swizzle; dos cerezas del Final Ward; Mojito con cubos frente al specNote (hielo picado); cereza de la Pink Lady sin palillo.

#### Lote 8
- Estado: completado.
- Commits: `1c4c169` feat(ilustraciones): SVG del lote 8 (19 recetas).
- Sonda del lote (paso 3).
esperado: svg=19 errores=0, código 0
obtenido: `svg=19 errores=0` / `codigo=0`
- Muestra visual (paso 4): `saturn` (Collins, hielo picado, aro de piel de limón y cereza en brocheta) y `missionarys-downfall` (copa grande, hielo picado, menta y rodaja de piña) cumplen.
- Commit con rutas explícitas (`anexos/50_t2_l8_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 19 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): Saturn en Collins y no en copa sling con pie; Black Velvet mezclado o en capas; escala de copa de vino, copo y copa grande.

#### Lote 9
- Estado: completado.
- Commits: `155efd1` feat(ilustraciones): SVG del lote 9 (17 recetas).
- Sonda del lote (paso 3).
esperado: svg=17 errores=0, código 0
obtenido: `svg=17 errores=0` / `codigo=0`
- Muestra visual (paso 4): `pisco-punch` (copa grande, sin hielo, sin garnish) e `irish-coffee` (copa Irish Coffee con asa, sin hielo, capa de crema, sin garnish) cumplen. Miré además las formas nuevas `hurricane`, `iba-tiki` y `mint-julep`: base en y ≈ 404, centradas, altura dentro de la del highball.
- Commit con rutas explícitas (`anexos/50_t2_l9_commit.txt`).
esperado: iguales
obtenido: `iguales`
- Alcance: las 17 rutas del lote. Regresión: no tocó código.
- Dudas del subagente (en el anexo): cítricos de la IBA Tiki; piña del Port Cobbler; piña del Singapore Sling como cuña; Mexican Mule con cubos frente al specNote (hielo picado).

#### Cierre de T2
- Estado: completada (9 de 9 lotes, 169 SVG).
- Subagentes: 9 de escritura, opus; cuenta de Opus 9 de 15. Verificados por el orquestador con el paso 2 por ola, la sonda por lote y la muestra visual.
- Bugs: ninguno. Reintentos: ninguno.
- Errores propios: el esfuerzo de la ola 1 sin fijar en `xhigh` (registrado en la ola 1).
- Fricciones de entorno: el subagente del lote 6 corrió `git` de lectura (registrado en el lote 6); el `/clear` a mitad de la ola 3 (sin efecto sobre el repo).
- Intervenciones humanas: el `/clear` y la orden de retomar el encargo.
- Dudas: las de los retornos, en los anexos `50_t2_l<n>_retorno.md`; las que tocan datos de `data/recipes.js` van a FASE L (Mexican Mule y Mojito: hielo picado en el specNote frente a `cubes`; Vieux Carré en copa sin hielo).

### FASE T3: WebP y hoja de contacto
- Estado: completada.
- Commits: `58b2a9c` feat(ilustraciones): WebP de las 196 recetas y hoja de contacto.
- Cambios sustantivos: 338 WebP nuevos (169 recetas × 512 y 256 px); los 6 WebP de T1 regenerados; hoja de contacto regenerada.
- Verificación:

Script de WebP (18:39:49 a 18:40:33, 44 s).
esperado: una línea que empieza con Convertidas 197 ilustraciones, otra que empieza con OK: 196 recetas del catálogo con SVG y WebP (512 y 256). y código 0
obtenido: `Disabled features: cairo, fontconfig, fftw, ghostscript, pango, raw, rsvg, x11` / `Convertidas 197 ilustraciones (512 y 256 px).` / `OK: 196 recetas del catálogo con SVG y WebP (512 y 256). Peso total de assets/cocktails/*.webp: 5978 KB.` / `codigo=0` (la primera de las tres líneas de `tail -3` es el aviso de carga de magick)

Archivos.
esperado: 338 y un número entre 1 y 57
obtenido: `338` / `7` (los 6 WebP de T1 y `_hoja_contacto.png`; ningún otro WebP previo cambió de bytes)

Peso (solo se registra).
esperado: solo se registra
obtenido: `6.6M	total` (`du -ch`; el script informa 5978 KB)

Hoja de contacto: 1536×8448 px; cortada en 6 franjas de hasta 6 filas (la última de 768 px) y mirada con Read. El set se ve coherente: mismo papel, halo hachurado y contorno; las familias de vaso mantienen escala. Detalle menor: algunas coupes de lotes distintos varían levemente de tamaño de copa (para el panel).

Alcance y md5 del encargo.
esperado: ⊆ ALCANCE de T3; 03c5bfa99a124fb55986d5cc3b88fd70
obtenido: 345 rutas (`anexos/50_t3_commit.txt`), todas `assets/cocktails/<archivo>.webp` salvo `assets/cocktails/_hoja_contacto.png`; `03c5bfa99a124fb55986d5cc3b88fd70`

Commit con rutas explícitas.
esperado: iguales
obtenido: `iguales`

- Alcance: ⊆ ALCANCE de T3.
- Regresión: no tocó código.
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: las franjas se escalaron a 1024 px de ancho para mirarlas con Read.
- Errores propios: ninguno.
- Defectos del encargo: el `tail -3` del paso 1 incluye la línea de aviso de magick, así que la línea `Convertidas` no es la primera de las tres; sin efecto.
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE T4: íconos de la PWA
- Estado: completada.
- Commits: `d153c24` feat(pwa): íconos derivados de la ilustración de El Cardinale.
- Cambios sustantivos: `R/20_iconos_pwa.R` nuevo (copia byte a byte del anexo); los cuatro íconos regenerados desde `el-cardinale.svg`.
- Verificación:

Copia del script.
esperado: iguales
obtenido: `iguales`

Script de íconos.
esperado: una línea que empieza con Íconos escritos en y código 0
obtenido: `Íconos escritos en /Users/tomgc/Projects/barra_autor/assets/icons: icon-192.png, icon-512.png, apple-touch-icon.png, icon-maskable-512.png.` / `codigo=0`

Sonda de íconos y estado.
esperado: iconos=4 errores=0, código 0, y las cuatro rutas de íconos como modificadas
obtenido: `icon-192.png 192x192 PNG` / `icon-512.png 512x512 PNG` / `icon-maskable-512.png 512x512 PNG` / `apple-touch-icon.png 180x180 PNG` / `iconos=4 errores=0` / `codigo=0` / ` M assets/icons/apple-touch-icon.png` / ` M assets/icons/icon-192.png` / ` M assets/icons/icon-512.png` / ` M assets/icons/icon-maskable-512.png`

Revisión visual: `icon-maskable-512.png` muestra la copa entera sobre papel; el punto más alejado del centro (la punta de la piel de limón, cerca de (370, 160)) está a unos 150 px del centro, dentro del círculo seguro de 205 px. `icon-192.png` muestra la copa completa.

Alcance y md5 del encargo.
esperado: ⊆ ALCANCE de T4; 03c5bfa99a124fb55986d5cc3b88fd70
obtenido: `R/20_iconos_pwa.R` y los cuatro íconos (`anexos/50_t4_commit.txt`); `03c5bfa99a124fb55986d5cc3b88fd70`

Commit con rutas explícitas.
esperado: iguales
obtenido: `iguales`

- Alcance: ⊆ ALCANCE de T4.
- Regresión: no tocó código de la app (el script R es de mantenimiento).
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: ninguna.
- Errores propios: ninguno.
- Defectos del encargo: ninguno.
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE T5: precache y caché
- Estado: completada.
- Commits: `4355d23` chore(pwa): precache de las ilustraciones y CACHE_VERSION mba-v8.
- Cambios sustantivos: bloque de WebP de `PRECACHE` reescrito (56 → 394 entradas) y `CACHE_VERSION` de `mba-v7` a `mba-v8`.
- Verificación:

Pasada de impresión.
esperado: bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8 prueba=sin_escribir / codigo=0 / 4e52c9c57ccf559c417ba604ede94e84
obtenido: `bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8 prueba=sin_escribir` / `codigo=0` / `4e52c9c57ccf559c417ba604ede94e84`

Escritura.
esperado: bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8, código 0
obtenido: `bloque=9-64 antes=56 despues=394 cache=mba-v7->mba-v8` / `codigo=0`

Diff.
esperado: 339	1	service-worker.js
obtenido: `339	1	service-worker.js`

Sonda de precache.
esperado: precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8, código 0
obtenido: `precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8` / `codigo=0`

Regresión (PRUEBAS).
esperado: pruebas=87 fallas=0
obtenido: `pruebas=87 fallas=0`

Alcance y md5 del encargo.
esperado: service-worker.js; 03c5bfa99a124fb55986d5cc3b88fd70
obtenido: `service-worker.js` (`anexos/50_t5_commit.txt`); `03c5bfa99a124fb55986d5cc3b88fd70`

Commit con rutas explícitas.
esperado: iguales
obtenido: `iguales`

- Alcance: ⊆ ALCANCE de T5.
- Regresión: `pruebas=87 fallas=0`.
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: ninguna.
- Errores propios: ninguno.
- Defectos del encargo: ninguno.
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE R: auditoría y reparación
- Estado: en curso.

#### Inventario de afirmaciones auditables (anexado antes de auditar)
- R-01: `hash_inicial` = `dd380dc`, commit del encargo, y `a88cbd0` es ancestro (FASE 0).
- R-02: el catálogo tiene 196 recetas (H3).
- R-03: T1 redibujó exactamente 3 SVG (el-cardinale, gin-tonic, scotch-highball), que pasan la sonda con `--nuevas`.
- R-04: T2 agregó 169 SVG nuevos, en 9 commits de lote (19 × 8 + 17).
- R-05: los 196 SVG del catálogo pasan la sonda sin `--nuevas` (`svg=196 errores=0`).
- R-06: los 172 SVG de T1 y T2 pasan la sonda con `--nuevas` (`svg=172 errores=0`).
- R-07: T3 agregó 338 WebP nuevos y modificó solo los 6 de T1 y la hoja de contacto; el script termina con `OK: 196 recetas`.
- R-08: el peso total de los WebP es 5978 KB (script) / 6,6 MB (`du`).
- R-09: los cuatro íconos tienen 192, 512, 512 y 180 px y salen de `R/20_iconos_pwa.R`, igual al anexo.
- R-10: el ícono maskable deja la copa dentro del círculo central del 80 %.
- R-11: el precache tiene 394 WebP, 0 faltantes, 0 sobrantes, 0 inexistentes, `CACHE_VERSION` = `mba-v8`.
- R-12: el diff de `service-worker.js` es `339 1`.
- R-13: las pruebas dan `pruebas=87 fallas=0`.
- R-14: el md5 del encargo sigue siendo `03c5bfa99a124fb55986d5cc3b88fd70`.
- R-15 a R-18: invariantes I1 a I4.
- R-19: alcance global: `git diff --name-only dd380dc..HEAD` ⊆ unión de los ALCANCE; árbol limpio salvo log y anexos.
- R-20: revisión visual de las 172 ilustraciones de T1 y T2 (panel, 3 auditores) con control positivo plantado en el auditor 3.
- R-21: revisión visual de los íconos de T4 (auditor 2).

#### Tabla de auditoría
| id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación |
|---|---|---|---|---|---|---|---|---|
| R-01 | hash_inicial y ancestro | `git log -1 --format='%h %s' dd380dc`; `git merge-base --is-ancestor a88cbd0 dd380dc` | dd380dc docs(encargo); ancestro | `dd380dc docs(encargo): ilustraciones_almanaque`; `ancestro` | — | ninguna | — | — |
| R-02 | 196 recetas | ids únicos con `new Set` en `node -e` | 196 | 196 | — | ninguna | — | — |
| R-03 | 3 SVG redibujados | `git diff --diff-filter=M --name-only dd380dc..HEAD -- assets/cocktails/src` | las 3 de T1 | el-cardinale, gin-tonic, scotch-highball | — | ninguna | — | — |
| R-04 | 169 SVG nuevos en 9 commits | `git diff --diff-filter=A ... -- assets/cocktails/src \| wc -l`; `git log --format=%s \| grep -c 'SVG del lote'` | 169; 9 | 169; 9 | — | ninguna | — | — |
| R-05 | 196 SVG del catálogo pasan la sonda | sonda sin `--nuevas` sobre los ids de `data/recipes.js` | svg=196 errores=0 | `svg=196 errores=0`, código 0 | — | ninguna | — | — |
| R-06 | 172 SVG de T1 y T2 sin metadata | sonda con `--nuevas` sobre los ids de `git diff --diff-filter=AM` | svg=172 errores=0 | `svg=172 errores=0`, código 0 | — | ninguna | — | — |
| R-07 | 338 WebP nuevos; 7 modificados | `git diff --diff-filter=A ... -- assets/cocktails \| grep -c webp`; `--diff-filter=M` | 338; 6 WebP de T1 y la hoja | 338; los 6 de T1 y `_hoja_contacto.png` | — | ninguna | — | — |
| R-08 | peso 5978 KB | suma de bytes con `ls -l \| awk` | 5978 KB | `6121854 bytes 5978 KB` | — | ninguna | — | — |
| R-09 | íconos y script | `git diff --diff-filter=AM -- assets/icons R`; `cmp`; `sips` | 4 íconos + script; iguales; 180/192/512/512 | las 5 rutas; `iguales`; 180, 192, 512, 512 | — | ninguna | — | — |
| R-10 | copa en zona segura | radio máximo de píxeles distintos del papel (`magick`, umbral 40) | < 204,8 | `radio_max=146.6` (auditor 2: 146,6) | — | ninguna | — | — |
| R-11 | precache 394, mba-v8 | `grep -c` de entradas WebP; `grep CACHE_VERSION`; sonda de precache | 394; mba-v8; faltan=0 sobran=0 inexistentes=0 | 394; `mba-v8`; línea de T5, código 0 | — | ninguna | — | — |
| R-12 | diff 339 1 | `git diff --shortstat dd380dc..HEAD -- service-worker.js` | 339 insertions, 1 deletion | `1 file changed, 339 insertions(+), 1 deletion(-)` | — | ninguna | — | — |
| R-13 | pruebas | sonda de pruebas | pruebas=87 fallas=0 | `pruebas=87 fallas=0` | — | ninguna | — | — |
| R-14 | md5 del encargo | `md5 -q`; `git diff --name-only dd380dc..HEAD -- 50_encargo.md \| wc -l` | 03c5bfa...; 0 | `03c5bfa99a124fb55986d5cc3b88fd70`; 0 | — | ninguna | — | — |
| R-15 | I1 | comando de la sección 5 | salida vacía | salida vacía | — | PASA | — | — |
| R-16 | I2 | comando de la sección 5 | exactamente las 3 de T1 | las 3 de T1 | — | PASA | — | — |
| R-17 | I3 | comando de la sección 5 | salida vacía | salida vacía | — | PASA | — | — |
| R-18 | I4 | grep de RUT de FASE L, paso 6 | codigo=1 | se mide en FASE L | — | en FASE L | — | — |
| R-19 | alcance global | `git diff --name-only dd380dc..HEAD` contra regex de la unión de ALCANCE; ids SVG contra lotes + T1; `git status` filtrado | nada fuera; iguales; vacío | `fuera_de_alcance_codigo=1` (nada fuera); `svg_iguales_a_alcance`; vacío, `grep_codigo=1` | — | ninguna | — | — |
| R-20 | 172 ilustraciones según su fila | panel de 3 auditores (`anexos/50_r_panel.md`) | sin DIF salvo la plantada | auditor 1: sin DIF (60); auditor 2: sin DIF (57); auditor 3: solo la fila plantada (55) | — | ninguna | — | — |
| R-21 | íconos | auditor 2 | 4 OK | 4 OK | — | ninguna | — | — |
| A-01 | Saturn: dibujo Collins (familia) y aria-label "copa sling" | auditor 3 | — | difieren texto alternativo y figura | ADVIERTE | registrar (la familia la fija la sonda; "copa sling" es la ficha) | — | — |
| A-02 | cynar-julep: fragmentos de hielo fuera del contorno izquierdo | auditor 1 | — | leve, a 512 px | ADVIERTE | registrar | — | — |
| A-03 | champagne-cocktail: el terrón de azúcar puede leerse como hielo | auditor 2 | — | ambiguo a 256 px; aria-label correcto | ADVIERTE | registrar | — | — |
| A-04 | gajo dibujado como media rueda (cuba-libre, piscola, garibaldi, tennessee-mule, gin-buck, bloody-maria, queens-park-swizzle, canchanchara, foghorn) | auditores 1, 2, 3 | — | coherente con la referencia dark-n-stormy | ADVIERTE | registrar | — | — |
| A-05 | detalles tenues a 256 px (nuez moscada de painkiller y whisky-cobbler, azúcar de porn-star-martini y brandy-crusta, sal de batanga, cubos de bloody-mary, halos de ve-n-to, tommys-margarita, hemingway-special, morning-glory-fizz) | auditores 1, 2, 3 y orquestador | — | presentes, poco visibles | ADVIERTE | registrar | — | — |
| A-06 | maskable: banda lisa de 51 px fuera del círculo seguro (≤ 9 unidades de diferencia) | auditor 2 | — | fuera de la zona segura | ADVIERTE | registrar | — | — |

Control positivo.
esperado: el auditor 3 marca la fila plantada (fifty-fifty-martini con "Rodaja de pepino")
obtenido: `DIF fifty-fifty-martini: la fila pide "Rodaja de pepino" y el dibujo muestra una aceituna verde ensartada en un palillo`; ninguna otra fila marcada.

Regresión completa (pruebas y precache).
esperado: pruebas=87 fallas=0; precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8
obtenido: `pruebas=87 fallas=0`; `precache_webp=394 esperadas=394 faltan=0 sobran=0 inexistentes=0 cache=mba-v8` / `codigo=0`

- Panel visual completo: `anexos/50_r_panel.md` (52 líneas, md5 `319368fede6307d1a303efab1696d8f8`).
- Hallazgos: BLOQUEA 0 · REPARA 0 · ADVIERTE 6 (A-01 a A-06). Ciclos de reparación: 0 (sin REPARA).
- Veredicto global: `APROBADO CON ADVERTENCIAS`.
- Estado: completada.
- Commits: ninguno (sin reparaciones).
- Subagentes: 3 auditores de lectura, opus, esfuerzo `xhigh`; devolvieron el juicio por ilustración (60, 57 y 55), verificado por el orquestador contra el control positivo y, en los íconos, contra su propia medición (146,6 px). Cuenta de Opus del encargo: 12 de 15.
- Bugs: ninguno.
- Decisiones autónomas: la fila plantada se armó con `awk` sobre una copia en un temporal (`mktemp -d`); los auditores recibieron los WebP de 256 px (H12 dio que Read abre WebP).
- Errores propios: en la re-derivación de R-19 usé un archivo temporal en `/tmp` (no creado con `mktemp -d`) y lo borré con `rm -f` al terminar; el encargo pide temporales con `mktemp -d` y no borrarlos. Sin efecto sobre el repo.
- Defectos del encargo: ninguno.
- Fricciones de entorno: el auditor 1 declaró haber leído `data/recipes.js` para confirmar sus filas (lectura, no prohibida en su prompt); no altera el resultado.
- Intervenciones humanas: ninguna.
- Dudas: ninguna nueva (las ADVIERTE quedan para la revisión visual de Tomás).

## Cierre

### 1. Resumen
Las cinco tareas quedaron completadas y no hubo tareas congeladas. Las 196 recetas del catálogo tienen su SVG y sus WebP de 512 y 256 px (169 SVG nuevos en 9 lotes, más 3 redibujos). Los íconos de la PWA salen de El Cardinale con `R/20_iconos_pwa.R`, y el precache cubre los 394 WebP con `CACHE_VERSION` `mba-v8`. FASE R da `APROBADO CON ADVERTENCIAS`, con 6 advertencias de estilo y ninguna reparación; el control positivo se detectó.

### 2. Inventario de commits
```text
4355d23 chore(pwa): precache de las ilustraciones y CACHE_VERSION mba-v8
d153c24 feat(pwa): íconos derivados de la ilustración de El Cardinale
58b2a9c feat(ilustraciones): WebP de las 196 recetas y hoja de contacto
155efd1 feat(ilustraciones): SVG del lote 9 (17 recetas)
1c4c169 feat(ilustraciones): SVG del lote 8 (19 recetas)
8a49894 feat(ilustraciones): SVG del lote 7 (19 recetas)
2a39049 feat(ilustraciones): SVG del lote 6 (19 recetas)
7d9b04c feat(ilustraciones): SVG del lote 5 (19 recetas)
b8f0268 feat(ilustraciones): SVG del lote 4 (19 recetas)
0186044 feat(ilustraciones): SVG del lote 3 (19 recetas)
06e1eda feat(ilustraciones): SVG del lote 2 (19 recetas)
c24db6c feat(ilustraciones): SVG del lote 1 (19 recetas)
8514e80 feat(ilustraciones): redibuja El Cardinale, Gin Tonic y Scotch Highball según su spec
```
(más `dd380dc docs(encargo): ilustraciones_almanaque`, el `hash_inicial`; y el `docs(log)` de esta fase).

### 3. Tabla de auditoría
La de FASE R (R-01 a R-21 y A-01 a A-06); el panel completo está en `anexos/50_r_panel.md` (md5 `319368fede6307d1a303efab1696d8f8`).

### 4. Verificación de invariantes
- I1 PASA (salida vacía).
- I2 PASA (exactamente las 3 rutas de T1).
- I3 PASA (salida vacía).
- I4 PASA (el grep de privacidad de FASE L da `codigo=1`).

### 5. Decisiones del usuario
- Ninguna en esta sesión, salvo el `/clear` y la orden de ejecutar el encargo, que retomó la ejecución en curso.

### 6. Cifras críticas
- SVG nuevos 169/169; redibujados 3/3.
- WebP nuevos 338/338.
- Precache 394/394; `CACHE_VERSION` `mba-v8`.
- Peso de los WebP: 5978 KB (6121854 bytes; `du -ch`: 6,6M).
- Pruebas: `pruebas=87 fallas=0`.

### 7. Dudas
- duda: Mexican Mule: `ice.serve` es `cubes` y el specNote corona con hielo picado. ¿Se revisa el dato en `data/recipes.js`? (Sí/No)
- duda: Mojito: `ice.serve` es `cubes` y el specNote cita hielo picado (Difford's). ¿Se revisa el dato? (Sí/No)
- duda: Vieux Carré en copa sin hielo, que el subagente del lote 5 marcó como posible error frente a la IBA. ¿Se revisa la spec? (Sí/No)
- duda: Saturn: la ficha dice "Copa sling" y la sonda lo pone en la familia Collins; se dibujó como Collins y el aria-label dice "copa sling". ¿Se redibuja como copa sling con pie? (Sí/No)
- duda: Queen's Park Swizzle sin la capa roja de angostura arriba (la ficha no la marca como flotada). ¿Se agrega? (Sí/No)
- duda: IBA Tiki "Cítricos": se dibujaron lima y naranja. ¿Se deja así, o solo lima? (Sí/No a "así")
- Las demás dudas de estilo de los subagentes están en `anexos/50_t2_l<n>_retorno.md` y no bloquean.

### 8. Errores propios
- error propio: el esfuerzo de la ola 1 de T2 no se fijó en `xhigh` (corrió con el de la definición del agente).
- error propio: `fill-opacity` agregado al líquido de El Cardinale en T1, corregido antes del commit.
- error propio: en FASE R usé un archivo temporal en `/tmp` sin `mktemp -d` y lo borré con `rm -f`.
- error propio: en FASE L, un `perl` mal invocado dejó vacía la línea del slot J; lo detecté al revisarla y la reemplacé por el bloque J antes del commit. No se tocó ninguna otra evidencia.

### 9. Notas para el revisor
- Mirar la hoja de contacto (`assets/cocktails/_hoja_contacto.png`, 1536×8448) y los cuatro íconos.
- Las advertencias A-01 a A-06 son de legibilidad a 256 px (detalles finos, gajo y media rodaja con la misma forma, terrón del Champagne Cocktail parecido a un cubo) y de la banda lisa del maskable fuera de la zona segura.
- Las tres familias sin referencia (julep, hurricane, tiki) y el Irish Coffee las fijó un solo dibujante (lote 9).

### 10. Estado de cierre
- Commiteado en `main`: el encargo (`dd380dc`), 13 commits de trabajo (`8514e80` a `4355d23`) y el `docs(log)` de este cierre.
- No publicado: sin push (lo hace Tomás). `main` va por delante de `origin/main`.

### 11. Calidad del encargo
| tipo | cita del encargo | que_ocurrio | que_debio_decir | escapo_a |
|---|---|---|---|---|
| esperado incompleto | T3, paso 1: `... 2>&1 \| tail -3` con `esperado:` una línea `Convertidas 197 ...` y otra `OK: 196 ...` | la primera de las tres líneas es el aviso de carga de magick (`Disabled features: ...`), que en la Mac sale por stderr | `tail -2`, o `grep -E "^(Convertidas\|OK)"` como en la calibración | simulación de la ronda 1 (corrió en Linux) |

### 12. Fricciones
- friccion: la sesión original no partió con `/clear` (continuaba la conversación del encargo anterior).
- friccion: el subagente del lote 6 corrió `git` de lectura, que su contrato no permitía; sin cambios en el repo.
- friccion: `/clear` a mitad de la ola 3; el subagente del lote 7 siguió vivo y su retorno llegó a la sesión retomada.
- friccion: el auditor 1 leyó `data/recipes.js` para confirmar sus filas (lectura, no prohibida en su prompt).

### 13. Intervenciones y tiempos
- intervencion: `/clear` de Tomás y la orden "Ejecuta el encargo" durante la ola 3 de T2 (≈18:38); la ejecución retomó desde el log y los anexos.
- Inicio 17:50:27; T1 cerrada antes de las 17:55; T2 entre 17:55 y 18:39; T3 18:39:49 a 18:40:33; T4 y T5 antes de las 18:42; FASE R 18:42 a 18:47; fin 18:48:03 (≈00:58).

### Validación de la ficha
- ficha: no validada (la primera corrida del validador dio código 1 por `compactaciones_contexto.fases`, que debía ser una lista; la corrida de reintento dio código 1 por `auditoria_redaccion.completa` (`sí` frente a `si` del anexo) y por el título del punto 4 de `## Cierre`. Las tres cosas se corrigieron desde el detalle, pero no hubo una tercera validación porque el tope es de 1 reintento.)
