---
expediente: 50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica
repo: barra_autor
encargo_md5: "d8960ec058d6a39f4894835cde570772"
origen: ninguno
inicio: 2026-10-14T14:54:50-03:00
fin: 2026-10-14T15:28:14-03:00
hash_inicial: "521f0f8"
hash_final: "521f0f8"
auditoria_redaccion: {nivel: 2, puntaje: 2, rondas: 3, bloquea: 5, corregir: 31, menor: 22, menor_abiertos: 0, completa: "si"}
resultado_meta: cumplida
tareas: {completadas: 3, congeladas: 0, no_ejecutadas: 0}
fase_r: {veredicto: "APROBADO CON ADVERTENCIAS", bloquea: 0, repara: 2, advierte: 3, reparados: 0}
invariantes: {pasa: 4, total: 4}
errores_propios: 3
defectos_encargo: 3
fricciones_entorno: 2
dudas_abiertas: 9
intervenciones_humanas: 0
compactaciones_contexto: {n: 0, fases: []}
subagentes: {opus: 12, intermedios: 0}
push: "no"
---

# Log: búsqueda bibliográfica de recetas para el almanaque de barra de autor

- Meta: reunir desde fuentes reconocidas un lote de recetas candidatas (IBA + canon + 6 nombres) en la estructura de `data/recipes.js` y `data/ingredients.js`, con tabla de validación para Tomás, sin tocar `data/`.
- Fecha: 2026-10-14. Repo: `tomgc/barra_autor`, rama `main`.
- EXPEDIENTE: `50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica` · ORIGEN: ninguno.
- ENTORNO: Claude Code en la Mac de Tomás (darwin), en la raíz del repo `barra_autor`.
- EJECUCIÓN declarada: esfuerzo `ultracode`, orquestador `claude-opus-5-5`, subagentes de lectura con tope de 5 simultáneos (3 o menos Opus), total Opus 12 o menos. Modo real de la sesión: esfuerzo medium (fijado por `/effort` al inicio); los subagentes se lanzan con la herramienta Agent (no Workflow), uno por grupo.
- AUDITORÍA DE REDACCIÓN: nivel 2 (puntaje 2: C1).
- Grafo: T1 → T2 → T3; FASE R y FASE L fuera del grafo, corren siempre.
- Plan de concurrencia: T1 orquestador; T2 en 3 olas (F1-F3, F4-F6, F7-F9) de 3 subagentes Opus de lectura; T3 orquestador; FASE R panel de 3 subagentes Opus en una ola.
- Topes: 3 intentos por bug, 2 ciclos de reparación en FASE R, 1 reintento por comando transitorio.

## J. Juicio

- Meta y resultado: lote de candidatas de fuentes reconocidas (IBA + canon + 6 nombres) en la estructura de data/, con tabla de validación y sin tocar data/ → cumplida.
- Estado por tarea: T1 completada · T2 completada · T3 completada.
- Commits: 0 en 521f0f8..521f0f8 (más docs(encargo) 521f0f8, que fija hash_inicial, y docs(log) al cerrar), de los cuales 0 fix(auditoria).
- Auditoría (FASE R): APROBADO CON ADVERTENCIAS; hallazgos B/R/A = 0/2/3; reparados 2 (en anexos/, sin commit propio); abiertos 0 (ninguno).
- Auditoría de redacción: nivel 2 (puntaje 2); rondas 3; BLOQUEA/CORREGIR/MENOR = 5/31/22; MENOR abiertos 0.
- Invariantes: 4/4 PASA; FALLA: ninguno.
- Cifras críticas: data/recipes.js intacto (md5 6723534b22cdeb713b280ffb9c1f3130); candidatas 122, ingredientes nuevos 79, hoy/falta1/falta2/falta3mas = 10/49/39/24 (sonda).
- Decisiones autónomas de mayor riesgo: (1) Grasshopper y Carajillo fuera del JSON por no tener baseSpirit posible, en vez de forzarles una base; (2) la lista (b) se armó desde el canon conocido y la URL la confirmó T2, en vez de buscarla en T1; (3) fanciulli queda sin hielo con la contradicción de Difford's declarada, en vez de cambiar a cubos.
- Desviaciones respecto del encargo: prompt común entregado como archivo temporal (no incrustado); F7 a F9 lanzados al liberarse cupos (nunca más de 3 Opus a la vez); subagentes devuelven además el JSON de cada candidata; el RUT de prueba del log se reemplazó por un conteo (FASE L, paso 6).
- Calidad del encargo: 3 defectos (unidades sin gota ni pizca; baseSpirit sin valor para licores; ficha del kit cuenta reparados por commits fix(auditoria) y el encargo manda reparar sin commit); escapo_a: auditoría de redacción.
- Dudas abiertas: 9; las 3 más bloqueantes: ¿se agrega baseSpirit "liqueur" (Grasshopper, Carajillo, Chartreuse Swizzle)? Sí / No · ¿se agregan unidades gota y pizca? Sí / No · ¿"Kir" de la IBA es la misma receta que kir-royale? Sí / No.
- Errores propios: 3 registrados.
- Qué debe verificar el revisor por sí mismo: las specs de las 107 candidatas fuera de las muestras (T2 verificó 9 y FASE R 15); las decisiones de clasificación (family, source, parentId) y los ids nuevos, que la sonda valida en forma pero no en contenido.
- No publicado / queda al usuario: push de los commits; validación de las candidatas por Tomás.
- Ejecución: modo de sesión medium (declarado ultracode; subagentes con Agent, sin Workflow); subagentes 12 (Opus 12 de 12 declarados; intermedios 0); duración 00:35; compactaciones de contexto 0.

## Registro por fase

### FASE 0: apertura y medición

- Estado: completada.
- Commits: `521f0f8` docs(encargo): almanaque_busqueda_bibliografica.
- Cambios sustantivos: log creado; cuatro sondas escritas en `anexos/` (extraídas por `awk` de la sección 8 del encargo, byte a byte); `anexos/50_t1_nombres_iba.txt` (102 nombres).
- Verificación:

H1, estado del árbol: `bash -c 'git status --porcelain --untracked-files=all; git stash list; grep -c "^.DS_Store$" .gitignore'`
esperado: ?? <EXPEDIENTE>/50_encargo.md y ?? <EXPEDIENTE>/50_log.md; stash vacío; .DS_Store en .gitignore
obtenido: ?? 50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/50_encargo.md · ?? 50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/50_log.md · (stash vacío) · 1

Insumos: bucle `test -f` de los 8 archivos.
esperado: 8 archivos presentes
obtenido: ok data/recipes.js · ok data/ingredients.js · ok data/collections.js · ok js/engine/matching.js · ok js/units.js · ok js/util.js · ok js/tests.js · ok CLAUDE.md

Encargo: `md5 -q <EXPEDIENTE>/50_encargo.md` → d8960ec058d6a39f4894835cde570772 (encargo_md5). `git diff --cached --name-only` tras `git add`:
esperado: <EXPEDIENTE>/50_encargo.md
obtenido: 50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/50_encargo.md

hash_inicial (`git rev-parse --short HEAD` después del commit): 521f0f8.

H8: `test -f "$HERRAMIENTAS_DEV_PATH/plantillas/98_indexar_encargos.R"` (HERRAMIENTAS_DEV_PATH=/Users/tomgc/Projects/herramientas_dev)
esperado: existe o no existe (solo se registra)
obtenido: existe

H2: `git fetch --quiet; git merge-base --is-ancestor 65a7183 HEAD ...; git rev-list --left-right --count origin/main...HEAD`
esperado: ancestro
obtenido: ancestro · 0	2 (HEAD va 2 commits delante de origin/main: 65a7183 sin publicar y el commit del encargo)

H3: `node --version` y `node -e "import(\"./data/recipes.js\")..."` (forma sin flag)
esperado: v22 o superior; 90
obtenido: v26.5.0 · 90

H4: conteo y md5
esperado: recetas=90 ingredientes=58
obtenido: recetas=90 ingredientes=58
esperado: 6723534b22cdeb713b280ffb9c1f3130
obtenido: 6723534b22cdeb713b280ffb9c1f3130

Sondas: `wc -l` de las cuatro.
esperado: 13 50_sonda_pruebas.mjs / 130 50_sonda_validar_candidatas.mjs / 50 50_sonda_tabla_validacion.mjs / 29 50_sonda_cruce_catalogo.mjs
obtenido: 13 50_sonda_pruebas.mjs / 130 50_sonda_validar_candidatas.mjs / 50 50_sonda_tabla_validacion.mjs / 29 50_sonda_cruce_catalogo.mjs

H5: `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs`
esperado: pruebas=83 fallas=0
obtenido: pruebas=83 fallas=0 (codigo=0)

Calibración. Directorio temporal: `/var/folders/3g/46nk6_2s5q140g74395q6s880000gn/T/tmp.nCzMhaEdbb` (casos de 8.5 extraídos por `awk` del encargo).
Validación, caso bueno:
esperado: candidatas=1 ingredientes_nuevos=1 errores=0 hoy=0 falta1=1 falta2=0 falta3mas=0, código 0
obtenido: candidatas=1 ingredientes_nuevos=1 errores=0 hoy=0 falta1=1 falta2=0 falta3mas=0 · codigo=0
Validación, caso malo:
esperado: las siete líneas de 8.5, código 1
obtenido: candidatas=2 ingredientes_nuevos=1 errores=6 hoy=0 falta1=1 falta2=1 falta3mas=0 · ERROR licor-x: falta spiritFamily · ERROR licor-x: el nombre contiene la marca Marca · ERROR americano-perfecto: familia inválida: Coctel · ERROR americano-perfecto: línea: ingrediente inexistente campari-falso · ERROR americano-perfecto: hielo inválido rocas · ERROR vesper-iba: el nombre ya existe en el catálogo · codigo=1
Cruce sobre `nombres_cal.txt`:
esperado: las diez líneas de 8.5
obtenido: Negroni | sí | negroni · Tuxedo | no | · Vesper | sí | vesper · Pisco Sour | sí | pisco-sour · Dark ’n’ Stormy | sí | dark-n-stormy · Corpse Reviver #2 | sí | corpse-reviver-2 · Southside | sí | south-side · Kir | revisar | kir-royale · The Pisco Sour (IBA) | sí | pisco-sour · nombres=9 si=7 revisar=1 no=1
Conteo de la tabla del caso bueno:
esperado: 1
obtenido: 1
Conteo de la tabla sin su fila:
esperado: 0
obtenido: 0
Grep de RUT sobre archivo temporal con el RUT de prueba de 8.5 (1 línea):
esperado: codigo=0
obtenido: 1 coincidencia en …/rut.txt (RUT de prueba) · codigo=0

H7: WebFetch de iba-world.com (listado), diffordsguide.com (Old Pal) y punchdrink.com (Rosita).
esperado: las tres cargan
obtenido: las tres cargan (IBA lista 20 nombres y paginación de 6 páginas; Difford's da la spec de Old Pal en ml; Punch da la de Rosita en oz)

H6: las 6 páginas del listado IBA y `wc -l < anexos/50_t1_nombres_iba.txt`
esperado: 102 nombres
obtenido: 102

- Alcance: `git status` muestra solo `?? <EXPEDIENTE>/50_log.md` y `?? <EXPEDIENTE>/anexos/*` (⊆ ALCANCE); md5 del encargo d8960ec058d6a39f4894835cde570772 = encargo_md5.
- Regresión: no tocó código (la sonda de pruebas corrió como H5: pruebas=83 fallas=0).
- Commit de cierre: el del encargo (`521f0f8`).
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas: las sondas y los casos de calibración se extrajeron del encargo con `awk` en lugar de transcribirlos a mano, para garantizar la copia byte a byte (los `wc -l` coinciden).
- Errores propios: ninguno.
- Defectos del encargo: ninguno.
- Fricciones de entorno: el listado IBA nombra con comillas tipográficas variadas ("Dark ‘N’ Stormy", "Bee’s Knees", "Horse’s Neck"); se guardaron tal como aparecen.
- Intervenciones humanas: ninguna.
- Dudas: ninguna.

### FASE T1: inventario de objetivos

- Estado: completada.
- Commits: ninguno.
- Cambios sustantivos: `anexos/50_t1_objetivos.md` con las listas (a), (b), (c), el reparto y el conteo por grupo.
- Verificación:

Lista (a): `node <EXPEDIENTE>/anexos/50_sonda_cruce_catalogo.mjs <EXPEDIENTE>/anexos/50_t1_nombres_iba.txt` (salida completa en `anexos/50_t1_objetivos.md`)
esperado: una línea por nombre y el resumen final (sin valor fijado por el encargo)
obtenido: nombres=102 si=32 revisar=1 no=69
Lista (b): sonda de cruce sobre los 58 nombres de (b)
esperado: descartar los "sí" y los "revisar"
obtenido: nombres=58 si=0 revisar=0 no=58
Lista (c): sonda de cruce sobre los 6 nombres
esperado: descartar los "sí" y los "revisar"
obtenido: nombres=6 si=0 revisar=0 no=6
Conteo total de objetivos (69 + 58 + 6):
esperado: 170 o menos
obtenido: 133 (F1 10 · F2 13 · F3 15 · F4 28 · F5 15 · F6 7 · F7 8 · F8 16 · F9 21)

- Alcance: `git status --porcelain --untracked-files=all` solo muestra `?? <EXPEDIENTE>/50_log.md` y `?? <EXPEDIENTE>/anexos/*`; md5 del encargo d8960ec058d6a39f4894835cde570772 = encargo_md5.
- Regresión: no tocó código.
- Commit: sin commit: salidas en anexos/, viajan en docs(log).
- Subagentes: ninguno.
- Bugs: ninguno.
- Decisiones autónomas:
  - (b) se armó desde conocimiento del canon (clásicos y modernos clásicos con ficha conocida en Difford's o Punch), con menos de 10 por grupo en los grupos ya cargados por (a) (F4 queda en 5 de (b) porque recibe 23 de (a)). La URL con spec completa de cada nombre de (b) la confirma el subagente de T2 con WebFetch, en lugar de buscarla el orquestador en T1; un nombre sin spec verificada queda fuera con su razón. Alternativa descartada: 58 búsquedas web del orquestador en T1 que T2 repite de todos modos.
  - Reparto de (a) por familia: Caipirinha, Bramble y Porn Star Martini a F4 (estructura sour); Singapore Sling y Long Island a F5; Old Cuban y Russian Spring Punch a F9 (completan con espumante); Rabo de Galo a F1 (vermut y amaro); Hanky Panky a F2 (gin y vermut).
- Errores propios: ninguno.
- Defectos del encargo: ninguno.
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas:
  - duda: ¿"Kir" (IBA: vino blanco y crema de cassis) es la misma receta que `kir-royale` (espumante y cassis)? Sí / No. Mientras no se responda, no pasa a T2.
  - duda: ¿la IBA "Spritz" (Prosecco, aperitivo de naranja amargo, soda) debe tratarse como nueva aunque el catálogo tenga `campari-soda` y `vermut-tonic`? La sonda dice "no"; pasa a T2 según la regla. Sí / No.

### FASE T2: investigación por familia

- Estado: (se completa al cerrar la ola 3).
- Commits: ninguno.
- Prompt de los subagentes: instrucciones comunes en un archivo de la carpeta temporal de la sesión (scratchpad), que cada subagente lee con Read; contiene las reglas 1 a 9 de la sección 4 transcritas, el esquema, la lista de ids de `data/ingredients.js` con nombre, los ids de `data/collections.js` y `PROFILE_TAGS` (extraídos con `node -e` de solo lectura) y la instrucción "solo lectura web con WebSearch y WebFetch; sin git, sin escribir archivos, sin lanzar subagentes; ante duda, devuelve la duda". md5 ola 1: 0e09ea31274f22b07254770cbc71b201. Para las olas 2 y 3 se le anexó la lista de ids de ingredientes nuevos ya propuestos (md5 ola 2: a289455d3ab27e65c5e7cf1d8094db27), para que los grupos no inventen ids distintos para lo mismo.
- Guardado: el informe final de cada subagente se extrae de su transcripción con un script de node de la carpeta temporal (`extraer.mjs`, solo lectura de la transcripción) y se escribe tal cual en `anexos/50_t2_fN.md`.
- Muestra: índice `parseInt("521f0f8", 16) % n` = `86110456 % n`, sobre las fichas aceptadas ordenadas con `localeCompare(…, "es")`. La comparación se hace contra los valores leídos con WebFetch de la URL principal.

#### Ola 1 (F1-F3)

Subagentes: 3, general-purpose, modelo Opus, esfuerzo heredado, solo lectura web. Cuenta de Opus: 3.

#### F1

- Devolvió 9 fichas aceptadas y 1 fuera (Cynar Spritz: solo existe una receta de comunidad sin verificar en Difford's; sin ficha en IBA ni Punch). md5 `anexos/50_t2_f1.md`: 8745e578311b4ce1628f4582d6759572.
- Toda ficha tiene al menos una URL https (sondeo con node: sin_url=0). Descartes por regla 8: ninguno.
- Muestra: n=9, índice 4 → Mezcal Negroni (Difford's 3382).
- Control de discriminación (primera muestra de T2): copia de la ficha con mezcal 45 ml en `/var/folders/3g/46nk6_2s5q140g74395q6s880000gn/T/tmp.nCzMhaEdbb/muestra_f1_alterada.json`, comparada con node contra los valores de la página.
esperado: difiere
obtenido: difiere
Ficha real contra la página (30 ml mezcal, 30 ml bitter rojo, 30 ml vermut rosso; build sobre hielo, Old Fashioned helado, piel de naranja y aceituna opcional):
esperado: cantidades iguales
obtenido: cantidades iguales

#### F2

- Devolvió 13 fichas aceptadas, 0 fuera. md5 `anexos/50_t2_f2.md`: 2f82905f1440caf8ecab3fcf069c2db5. sin_url=0.
- Muestra: n=13, índice 3 → Astoria (Difford's 2260). Página: 37,5 ml Old Tom, 75 ml dry, 2 dash orange bitters; stir, sin hielo, copa Martini helada, piel de limón.
esperado: cantidades iguales
obtenido: cantidades iguales

#### F3

- Devolvió 15 fichas aceptadas, 0 fuera. md5 `anexos/50_t2_f3.md`: 875aa22c94885e03f024a4351cf9c981. sin_url=0.
- Muestra: n=15, índice 1 → Brooklyn (Difford's 2785). Página: 45 ml rye, 45 ml dry, 10 ml Amer Picon, 10 ml marrasquino, 10 ml de agua (se omite con hielo húmedo; la ficha la omite y lo declara en specNote); stir, sin hielo, coupé helada, cereza.
esperado: cantidades iguales
obtenido: cantidades iguales

Cierre de la ola 1: verificación arriba; regresión: no tocó código; alcance: solo `anexos/` y el log, md5 del encargo sin cambios (se mide de nuevo al cerrar T2); commit: sin commit: salidas en anexos/, viajan en docs(log).

#### Ola 2 (F4-F6)

Subagentes: 3, general-purpose, modelo Opus, solo lectura web. Cuenta de Opus: 6.

#### F4

- Devolvió 28 fichas aceptadas, 0 fuera. md5 `anexos/50_t2_f4.md`: (ver línea siguiente del cierre de ola). sin_url=0.
- Muestra: n=28, índice 12 → Illegal (IBA). Página: 30 ml mezcal espadín, 15 ml ron blanco jamaicano overproof, 15 ml falernum, 1 cuchara de bar de marrasquino, 22,5 ml lima, 15 ml jarabe, unas gotas de clara opcional; shake, copa cóctel helada (o sobre hielo en jarro de greda), sin garnish.
esperado: cantidades iguales
obtenido: cantidades iguales (las "unas gotas" de clara opcional quedan como 1 dash opcional con nota; la fuente no fija cantidad)

#### F5

- Devolvió 15 fichas aceptadas, 0 fuera. sin_url=0.
- Muestra: n=15, índice 1 → Bloody Maria (Difford's 248). Página: 60 ml tequila reposado, 120 ml tomate, 15 ml limón, 8 gotas de salsa picante, 4 dash Worcestershire, ½ cuchara de bar de rábano picante, 15 ml oporto tawny, 2 pizcas de sal de apio, 2 moliendas de pimienta; roll con hielo, colado sobre hielo en Collins helado con borde de sal y pimienta; lima, cilantro, apio.
esperado: cantidades iguales
obtenido: una diferencia: la salsa picante figura como 2 dash con nota "ocho gotas en la fuente" (la página da 8 gotas; el modelo no tiene unidad gota). El resto coincide. Se marca para corrección en T3 (declararlo en specNote); con una sola diferencia el grupo no se congela.
- Defecto del retorno: varios ingredientes nuevos sin `abv` (tomato-juice, worcestershire, hot-sauce, celery-salt, black-pepper, salt, cream, orange-flower-water, vanilla-extract, cranberry-juice, grapefruit, grenadine, horseradish); se completan con abv 0 en T3. tawny-port propone un sustituto `ruby-port` que nadie definió; se quita en T3 si no aparece.

#### F6

- Devolvió 6 fichas aceptadas y 1 sin coincidencia (Kentucky Mule: sin receta verificada con ese nombre en IBA, Difford's ni Punch; candidatos con URL en `anexos/50_t2_f6.md`). sin_url=0.
- Muestra: n=6, índice 4 → Mexican Mule (Difford's 1306). Página: 60 ml tequila reposado, 15 ml lima, 10 ml jarabe 2:1, 90 ml ginger beer; build, cubos y corona de hielo picado, taza de cobre o Collins; lima y menta. La ficha convierte el jarabe a 15 ml 1:1 (×1,5, regla 4) y lo declara.
esperado: cantidades iguales
obtenido: cantidades iguales (jarabe convertido según la regla 4)

Decisión de concurrencia: F7 se lanzó al terminar F6 y F8 al terminar F5, sin esperar a F4, para no tener subagentes ociosos. Nunca hubo más de 3 Opus a la vez (tope de la sección 1). Desviación declarada respecto del plan de olas estrictas.

Cierre de la ola 2: regresión: no tocó código; alcance: solo `anexos/` y el log; commit: sin commit: salidas en anexos/, viajan en docs(log).

- md5 de los anexos de la ola 2: f4 511284adf51d36f0bf1ddd1897520f3d · f5 6ec49668a6706a7b732527c6a0f667cd · f6 ce4495ca2ff8dc2cfa1dc8b432bfcabf.

#### Ola 3 (F7-F9)

Subagentes: 3, general-purpose, modelo Opus, solo lectura web. Cuenta de Opus: 9 (total T2).

#### F7

- Devolvió 7 fichas aceptadas y 1 fuera (Port Cobbler: sin spec con ese nombre exacto en las fuentes del orden; candidatos fuera del orden en el anexo). md5 `anexos/50_t2_f7.md`: eb689f6dd3c4cb1540c7d0eac02470c8. sin_url=0.
- Muestra: n=7, índice 5 → Whiskey Smash (Difford's 3347). Página: 8 hojas de menta, 60 ml bourbon, 22,5 ml limón, 15 ml jarabe 2:1; shake, colado fino sobre hielo, Old Fashioned helado; rodaja de limón y menta. La ficha convierte el jarabe a 22,5 ml 1:1 (regla 4).
esperado: cantidades iguales
obtenido: cantidades iguales (jarabe convertido según la regla 4)

#### F8

- Devolvió 16 fichas aceptadas, 0 fuera. md5 `anexos/50_t2_f8.md`: d64a6c85df4b3d8975f728ba7ce3e09f. sin_url=0.
- Muestra: n=16, índice 8 → Navy Grog (Difford's 4866). Página: 30 ml ron blanco, 30 ml ron cubano 7 años, 30 ml ron navy, 7,5 ml pimento dram, 7,5 ml jarabe demerara 2:1, 7,5 ml miel 3:1, 22,5 ml pomelo rosado, 22,5 ml lima, xantana opcional; licuado, Old Fashioned doble helado; cono de hielo, lima, menta, banderita. La ficha suma los dos rones del mismo id en 60 ml (desglose en nota) y convierte el jarabe 2:1 a 12,5 ml (11,25 redondeado).
esperado: cantidades iguales
obtenido: cantidades iguales (fusión de líneas y conversión declaradas)

#### F9

- Devolvió 15 fichas aceptadas (IBA y canon) y los 6 nombres de la lista (c) sin coincidencia. md5 `anexos/50_t2_f9.md`: 1282e8decbdde2b176d517364e85a1c8. sin_url=0.
- Pista de `us.inshaker.com`: respondió 200 (ya no 504); listado y páginas leídas, sin coincidencia para los 6 nombres.
- Muestra: n=15, índice 1 → Alexander (IBA). Página: 30 ml coñac, 30 ml crema de cacao oscura, 30 ml crema; shake, copa cóctel helada; nuez moscada.
esperado: cantidades iguales
obtenido: cantidades iguales

#### Cierre de T2

- Estado: completada. 9 grupos, 9 anexos.
- Fichas aceptadas por grupo: F1 9 · F2 13 · F3 15 · F4 28 · F5 15 · F6 6 · F7 7 · F8 16 · F9 15 = 124. Fuera o sin coincidencia: Cynar Spritz (F1), Kentucky Mule (F6), Port Cobbler (F7) y los 6 de la lista (c) (F9).
- Descartes por regla 8 (sin URL): 0. Grupos congelados por muestra: ninguno. Fichas marcadas para corrección en T3: Bloody Maria (gotas de salsa picante).
- Regresión: no tocó código. Alcance: solo `anexos/` y el log. Commit: sin commit: salidas en anexos/, viajan en docs(log).
- Bugs: ninguno.
- Decisiones autónomas: (1) los subagentes devuelven, además de la ficha, el JSON de la candidata en el esquema de la sección 3, para que T3 consolide sin retranscribir a mano; (2) el prompt común se entregó como archivo de la carpeta temporal en lugar de incrustado, para no repetir 12 KB en nueve prompts; (3) F7, F8 y F9 se lanzaron a medida que se liberaban cupos, sin pasar de 3 Opus simultáneos.
- Errores propios: ninguno.
- Defectos del encargo: la regla 4 no prevé gotas ni pizcas (no hay unidad "gota" ni "pizca"); los subagentes las registran como dash o unit con nota. El modelo de `baseSpirit` no tiene valor para recetas cuya base es un licor (Grasshopper, Carajillo, Chartreuse Swizzle).
- Fricciones de entorno: liquor.com bloquea WebFetch; Saveur y Falstaff dan 403; varias URLs de Punch dan 404.
- Intervenciones humanas: ninguna.
- Dudas: las preguntas cerradas de cada subagente quedan en su anexo (sección "Dudas"); las que afectan la carga se consolidan en T3.

### FASE T3: consolidación y validación

- Estado: completada.
- Commits: ninguno.
- Cambios sustantivos: `anexos/50_candidatas.json` (122 candidatas, orden familia y nombre), `anexos/50_ingredientes_nuevos.json` (79), `anexos/50_t3_sonda.txt`, `anexos/50_candidatas_validacion.md` (generada por la sonda de tabla) y `anexos/50_nombres_sin_spec.md`.
- Consolidación: script de node de la carpeta temporal (`consolidar.mjs`) que lee los bloques JSON de los nueve anexos de T2 y escribe los dos JSON. Reglas aplicadas, todas registradas por el script:
  - Ingredientes nuevos repetidos entre grupos (fernet, green-chartreuse, yellow-chartreuse, maraschino, mezcal, cranberry-juice, grapefruit, grenadine, peach-liqueur, passion-fruit-puree, orgeat, amaretto, ginger): se conserva la primera definición (por orden de grupo).
  - `abv` faltante en 11 ingredientes sin alcohol (tomato-juice, worcestershire, hot-sauce, celery-salt, black-pepper, salt, cream, orange-flower-water, vanilla-extract, horseradish, basil): se fija en 0.
  - tawny-port: se quita el sustituto `ruby-port`, que nadie definió.
  - vanilla-citrus-liqueur: se omite, porque solo lo usaba Carajillo.
  - Fuera de T3, a dudas: Grasshopper y Carajillo (base de licor; `baseSpirit` no tiene un valor que no sea inventado).
  - Corrección marcada en T2: Bloody Maria, la specNote declara las 8 gotas de salsa picante de la fuente.
  - Three Dots and a Dash: `origin.text` sin el dato del código morse, que el subagente declaró no venir de las fuentes leídas.
- Verificación:

Sonda de validación, corrida 1: `bash -c 'node <EXPEDIENTE>/anexos/50_sonda_validar_candidatas.mjs <EXPEDIENTE>/anexos/50_candidatas.json <EXPEDIENTE>/anexos/50_ingredientes_nuevos.json > <EXPEDIENTE>/anexos/50_t3_sonda.txt; echo codigo=$?'`
esperado: errores=0, codigo=0
obtenido: candidatas=122 ingredientes_nuevos=79 errores=0 hoy=10 falta1=49 falta2=39 falta3mas=24 · codigo=0
Tabla: `node <EXPEDIENTE>/anexos/50_sonda_tabla_validacion.mjs … > <EXPEDIENTE>/anexos/50_candidatas_validacion.md` y `grep -c '^| [0-9]' <EXPEDIENTE>/anexos/50_candidatas_validacion.md`
esperado: 122
obtenido: 122

- md5: 50_candidatas.json a92037726b7c93697e7cbfc6ef04170b · 50_ingredientes_nuevos.json bc190c846a7d6f08ed896e920034f173 · 50_candidatas_validacion.md 6d31b2550866720e1f7407ea68afab9f · 50_t3_sonda.txt 3e5e27d9ed9fbd6189b8be71cb5cbe5f · 50_nombres_sin_spec.md b557d53cd2e91edc6c1a7e06a67243e6.
- Composición: 68 IBA (de 69 objetivos de la lista a; falta Grasshopper) y 54 del canon. Por familia: Buck 5, Café 3, Champagne Cocktail 5, Cobbler 2, Collins 2, Daisy 12, Digestivo 4, Fizz 3, Flip 1, Highball 13, Julep 2, Manhattan 11, Martini 13, Mule 1, Negroni 6, Old Fashioned 4, Punch 2, Smash 3, Sour 16, Tiki 14.
- Alcance: `git status --porcelain --untracked-files=all` sin nada fuera del log y `anexos/`; md5 del encargo d8960ec058d6a39f4894835cde570772 = encargo_md5.
- Regresión: no tocó código.
- Commit: sin commit: salidas en anexos/, viajan en docs(log).
- Subagentes: ninguno.
- Bugs: ninguno (la sonda dio errores=0 en la corrida inicial; no hubo arreglos).
- Decisiones autónomas: (1) baseSpirit "brandy" para Chartreuse Swizzle (el licor se destila sobre alcohol de vino), propuesta del subagente, se mantiene y va a dudas; (2) Grasshopper y Carajillo fuera del JSON en lugar de forzarles una base.
- Errores propios: ninguno.
- Defectos del encargo: ninguno nuevo (ver T2: gotas, pizcas y base de licor).
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas (las de mayor efecto en la carga; el resto, por receta, en la sección "Dudas" de cada anexo de T2):
  - duda: ¿se agrega al modelo un `baseSpirit` "liqueur" para Grasshopper, Carajillo y Chartreuse Swizzle? Sí / No.
  - duda: ¿se agregan unidades "gota" y "pizca"? Hoy van como dash o unit con nota (Rabo de Galo, Bloody Mary, Bloody Maria, Salty Dog, Greyhound, IBA Tiki, Zombie, Oaxaca Old Fashioned). Sí / No.
  - duda: en la conversión de 7,5 ml de jarabe 2:1 (11,25 ml), F3 y F7 redondean a 10 ml y F8 a 12,5 ml. ¿Se unifica hacia abajo (10 ml)? Sí / No.
  - duda: ¿se aceptan las candidatas con una sola fuente (sourcesCompared 1: Dirty Martini, Mezcal Negroni, Contessa, Mexican Mule, Bloody Maria, IBA Tiki, Whisky Cobbler, Georgia Mint Julep, Godfather)? Sí / No.
  - duda: De La Louisiane y Mamie Taylor se tomaron de una fuente que no es la primera del orden por coincidencia de nombre exacto (Difford's las titula distinto o da otra spec). ¿Se acepta ese criterio? Sí / No.

### FASE R: auditoría y reparación

- Estado: en curso.

#### Inventario de afirmaciones auditables (derivado del log, anexado antes de auditar)

- R-01: H1, árbol limpio salvo encargo y log, stash vacío, .DS_Store en .gitignore (FASE 0).
- R-02: encargo_md5 = d8960ec058d6a39f4894835cde570772 (FASE 0) y sin cambios hasta FASE R.
- R-03: hash_inicial = 521f0f8, commit docs(encargo) sobre 65a7183.
- R-04: H2, 65a7183 es ancestro de HEAD.
- R-05: H4, recetas=90 ingredientes=58.
- R-06: md5 de data/recipes.js = 6723534b22cdeb713b280ffb9c1f3130 (FASE 0).
- R-07: sondas con 13/130/50/29 líneas.
- R-08: H5, pruebas=83 fallas=0.
- R-09: calibraciones de FASE 0 (validación buena y mala, cruce, conteo de tabla, grep de RUT) dispararon y callaron como se esperaba.
- R-10: H6, 102 nombres IBA en `anexos/50_t1_nombres_iba.txt`.
- R-11: T1, cruce IBA nombres=102 si=32 revisar=1 no=69.
- R-12: T1, 133 objetivos (69 + 58 + 6), ≤ 170.
- R-13: T2, 124 fichas aceptadas, 0 sin URL; 3 fuera más 6 sin coincidencia.
- R-14: T2, las nueve muestras coinciden con su página (una diferencia marcada en Bloody Maria) y el control alterado de F1 dio "difiere".
- R-15: T3, sonda de validación candidatas=122 ingredientes_nuevos=79 errores=0 hoy=10 falta1=49 falta2=39 falta3mas=24, codigo=0.
- R-16: T3, tabla con 122 filas, generada por la sonda.
- R-17: T3, `anexos/50_nombres_sin_spec.md` existe con los 6 nombres.
- R-18: I1, nada cambió fuera del expediente.
- R-19: I2, data/recipes.js intacto.
- R-20: I3, candidatas pasan la sonda de validación.
- R-21: I4, sin datos personales (se mide en FASE L, paso 6).
- R-22: alcance global ⊆ unión de ALCANCE.
- R-23: regresión completa pruebas=83 fallas=0.
- R-24: muestra de m=15 candidatas desde la posición 86110456 % 122 = 50, orden circular (posiciones 50 a 64): georgia-mint-julep, prescription-julep, bobby-burns, brooklyn, de-la-louisiane, fanciulli, greenpoint, monte-carlo, red-hook, remember-the-maine, tipperary, toronto, vieux-carre, adonis, alaska; cantidades, método, hielo, vaso y garnish coinciden con la página, y cumplen las reglas 4.5 a 4.8.
- R-25: control positivo: el auditor 1 recibe, sin aviso, una copia de `fanciulli` con rye 37,5 ml (la página da 22,5 ml), en `/var/folders/3g/46nk6_2s5q140g74395q6s880000gn/T/tmp.nCzMhaEdbb/auditor1.json`. La auditoría vale solo si la marca.

#### Panel de auditoría

Subagentes: 3 auditores, general-purpose, modelo Opus, solo lectura web; cada uno recibió solo las fichas JSON de su parte (sin `review`) y la instrucción de leer su URL principal, en `/var/folders/3g/46nk6_2s5q140g74395q6s880000gn/T/tmp.nCzMhaEdbb/auditorN.json`. Ninguno vio T2. Cuenta de Opus: 3 (total del encargo 12 de 12). Retornos en `anexos/50_r_auditor1.md` (md5 2c52f896f5dc2f79883134ee3babe32b), `anexos/50_r_auditor2.md` (5d849ccd2b24eb3047a514cc787f97e4) y `anexos/50_r_auditor3.md` (22d11a691f185fbcfa3ff56ec2e3fbc1).

Control positivo (R-25), copia de fanciulli con rye 37,5 ml entregada al auditor 1:
esperado: el auditor marca la cantidad alterada
obtenido: marcada: "ficha: rye 37,5 ml · página: 22.5 ml Straight rye whiskey"; la auditoría vale.

Muestra (R-24), 15 candidatas:
esperado: cantidades, método, hielo, vaso y garnish iguales a la página; reglas 4.5 a 4.8 cumplidas
obtenido: 14 sin diferencias; fanciulli con una diferencia de hielo (la ficha dice sin hielo, la página dice colar sobre hielo y a la vez pide copa Nick & Nora helada), detectada por dos auditores. Regla 4.7: el origin.text de georgia-mint-julep es casi una traducción de la prosa de la fuente.

#### Ciclo de reparación 1

- R-26 (REPARA) fanciulli, hielo de servicio no declarado. Causa raíz: el subagente de F3 detectó la contradicción de la página y la dejó solo en sus dudas, sin declararla en la ficha. Arreglo: specNote agrega "Difford's pide copa Nick & Nora helada y a la vez colar sobre hielo; se sirve sin hielo." (171 caracteres en total). No se cambia `ice.serve` porque la página es contradictoria; la decisión queda a Tomás.
- R-27 (REPARA) georgia-mint-julep, origin.text casi literal. Causa raíz: traducción directa de la prosa de Difford's. Arreglo: "Julep del sur de Estados Unidos; su forma antigua usaba aguardiente de durazno."
- Script: `reparar_r1.mjs` en la carpeta temporal, que solo toca `anexos/50_candidatas.json`.

Re-verificación con la sonda de validación (mismo chequeo):
esperado: errores=0, codigo=0
obtenido: candidatas=122 ingredientes_nuevos=79 errores=0 hoy=10 falta1=49 falta2=39 falta3mas=24 · codigo=0
Re-verificación con la regeneración de la tabla (chequeo distinto) y grep de los textos nuevos en el JSON:
esperado: 122 filas; 1 y 1
obtenido: 122 filas; 1 y 1
Regresión:
esperado: pruebas=83 fallas=0
obtenido: pruebas=83 fallas=0

md5 tras la reparación: 50_candidatas.json 4240e1f2c71f90c531f1d82b8941e2f3 · 50_candidatas_validacion.md 6d31b2550866720e1f7407ea68afab9f (sin cambio: la tabla no muestra specNote ni origin) · 50_t3_sonda.txt 3e5e27d9ed9fbd6189b8be71cb5cbe5f.
Pasos 2 a 5 repetidos sobre lo tocado: las dos fichas ya habían sido leídas contra su página por los auditores; sonda, tabla, invariantes y regresión pasan. No hace falta un segundo ciclo.

#### Tabla de auditoría

| id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación |
|---|---|---|---|---|---|---|---|---|
| R-01 | H1 y commit del encargo | `git show --stat 521f0f8` | solo 50_encargo.md | 1 file changed, 918 insertions (50_encargo.md) | ninguna | ninguna | ninguno | no aplica |
| R-02 | encargo_md5 | `openssl md5 -r` | d8960ec0… | d8960ec058d6a39f4894835cde570772 | ninguna | ninguna | ninguno | no aplica |
| R-03 | hash_inicial 521f0f8 sobre 65a7183 | `git log --format='%h %p %s' -1 521f0f8` | 521f0f8 65a7183 | 521f0f8 65a7183 docs(encargo)… | ninguna | ninguna | ninguno | no aplica |
| R-04 | 65a7183 ancestro de HEAD | `git rev-list --count 65a7183..HEAD` | ≥ 1 | 1 | ninguna | ninguna | ninguno | no aplica |
| R-05 | 90 recetas, 58 ingredientes | regex de ids sobre el texto de data/recipes.js; `INGREDIENTS.length` y categorías aparte | 90 y 58 | 90; 65 ids − 7 categorías = 58 | ninguna | ninguna | ninguno | no aplica |
| R-06 | md5 data/recipes.js | `openssl md5 -r data/recipes.js` | 6723534b… | 6723534b22cdeb713b280ffb9c1f3130 | ninguna | ninguna | ninguno | no aplica |
| R-07 | sondas 13/130/50/29 | `awk 'END{print NR}'` | 13 130 50 29 | 13 130 50 29 | ninguna | ninguna | ninguno | no aplica |
| R-08 | H5 | regresión de FASE R | pruebas=83 fallas=0 | pruebas=83 fallas=0 | ninguna | ninguna | ninguno | no aplica |
| R-09 | calibraciones de FASE 0 | lectura de las salidas literales del log contra 8.5 | coinciden | coinciden | ninguna | ninguna | ninguno | no aplica |
| R-10 | 102 nombres IBA | `grep -c .` | 102 | 102 | ninguna | ninguna | ninguno | no aplica |
| R-11 | cruce 32/1/69 | sonda de cruce contada con `awk` por columna | sí=32 revisar=1 no=69 | sí=32 revisar=1 no=69 | ninguna | ninguna | ninguno | no aplica |
| R-12 | 133 objetivos | `awk` sumando la tabla de conteo | 69 58 6 133 | 69 58 6 133 | ninguna | ninguna | ninguno | no aplica |
| R-13 | 124 fichas aceptadas | `awk` contando bloques JSON de objeto por anexo | 9/13/15/28/15/6/7/16/15 | 9/13/15/28/15/6/7/16/15 | ninguna | ninguna | ninguno | no aplica |
| R-14 | muestras de T2 | panel de FASE R sobre una muestra distinta (incluye brooklyn) | coinciden | brooklyn coincide de nuevo | ninguna | ninguna | ninguno | no aplica |
| R-15 | sonda T3 errores=0 | nueva corrida de la sonda | errores=0 codigo=0 | errores=0 codigo=0 | ninguna | ninguna | ninguno | no aplica |
| R-16 | tabla 122 filas | `awk` sobre la tabla y `length` del JSON | 122 y 122 | 122 y 122 | ninguna | ninguna | ninguno | no aplica |
| R-17 | nombres sin spec | `grep -cE` de los 6 nombres | 6 | 6 | ninguna | ninguna | ninguno | no aplica |
| R-18 | I1 | `git diff --name-only 521f0f8..HEAD -- . ':(exclude)<EXPEDIENTE>'` y `git status … ':(exclude)<EXPEDIENTE>'` | vacío y vacío | vacío y vacío | ninguna | PASA | ninguno | no aplica |
| R-19 | I2 | `md5 -q data/recipes.js` | 6723534b… | 6723534b22cdeb713b280ffb9c1f3130 | ninguna | PASA | ninguno | no aplica |
| R-20 | I3 | sonda de validación | errores=0, código 0 | errores=0, codigo=0 | ninguna | PASA | ninguno | no aplica |
| R-21 | I4 | grep de RUT (FASE L, paso 6) | codigo=1 | se mide en FASE L | ninguna | pendiente de FASE L | ninguno | FASE L |
| R-22 | alcance global | `git diff --name-only 521f0f8..HEAD` y `git status` filtrado; md5 del encargo | vacío; vacío; d8960ec0… | vacío; vacío; d8960ec058d6a39f4894835cde570772 | ninguna | ninguna | ninguno | no aplica |
| R-23 | regresión completa | `node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs` | pruebas=83 fallas=0 | pruebas=83 fallas=0 | ninguna | ninguna | ninguno | no aplica |
| R-24 | muestra de 15 | panel de 3 auditores | sin diferencias | 1 diferencia (fanciulli) y 1 de regla 4.7 (georgia-mint-julep) | ver R-26 y R-27 | ver R-26 y R-27 | ninguno | ver R-26 y R-27 |
| R-25 | control positivo | copia alterada al auditor 1 | marcada | marcada | ninguna | auditoría válida | ninguno | no aplica |
| R-26 | fanciulli: hielo de servicio | dos auditores, contra la página | coincide o se declara | difiere y no se declara | REPARA | specNote declara la contradicción | sin commit: viaja en docs(log) | sonda errores=0, tabla 122, grep 1, pruebas 83/0 |
| R-27 | georgia-mint-julep: texto propio | auditor 1 | texto propio | casi literal | REPARA | origin.text reescrito | sin commit: viaja en docs(log) | sonda errores=0, grep 1, pruebas 83/0 |
| R-28 | redondeo de 11,25 ml de jarabe | auditor 1 y retornos de F3, F7 y F8 | criterio único | 10 ml en F3/F7, 12,5 ml en F8 | ADVIERTE | a dudas (T3) | ninguno | no aplica |
| R-29 | ids con nombre de producto (angostura, peychauds, chartreuse, benedictine, campari) | auditores 2 y 3 | nombre por tipo | el nombre visible es por tipo; el id es histórico | ADVIERTE | ninguna (regla 6 del encargo los fija) | ninguno | no aplica |
| R-30 | datos de origin que no están en la URL principal (remember-the-maine, brooklyn) y año de alaska (1930 frente a 1914) | auditores 1, 2 y 3 | trazables | vienen de la fuente secundaria o del texto de la página | ADVIERTE | ninguna | ninguno | no aplica |

- Hallazgos: BLOQUEA 0 · REPARA 2 (reparados 2) · ADVIERTE 3. Abiertos: ninguno de severidad REPARA.
- Invariantes: I1 PASA · I2 PASA · I3 PASA · I4 se mide en FASE L.
- Veredicto global: APROBADO CON ADVERTENCIAS.
- Estado: completada.
- Regresión: pruebas=83 fallas=0. Alcance: solo `anexos/` y el log. Commit: sin commit: viaja en docs(log).
- Errores propios: el primer intento del script de reparación falló por comillas del shell (se reescribió como archivo .mjs, sin efecto sobre los datos).
- Fricciones de entorno: ninguna.
- Intervenciones humanas: ninguna.
- Dudas: R-28 (ya en T3); si el campo `year` de alaska va 1930 (Savoy) o 1914 (Straub). 1930 / 1914.

## Cierre

1. Resumen. Se reunieron 122 candidatas (68 IBA y 54 del canon de Difford's y Punch) y 79 ingredientes nuevos en la estructura de `data/recipes.js` y `data/ingredients.js`, con tabla de validación generada por sonda. Nada se cargó en `data/`. Los 6 nombres de la lista (c) no tienen spec publicada con nombre exacto. FASE R: APROBADO CON ADVERTENCIAS (2 reparaciones, 3 advertencias).
2. Inventario de commits (`git log 521f0f8..HEAD --oneline` antes de docs(log)): vacío. Commits del encargo: `521f0f8` docs(encargo): almanaque_busqueda_bibliografica; docs(log) al cerrar (hash en el reporte final).
3. Tabla de auditoría: en `### FASE R`, subsección "Tabla de auditoría" (R-01 a R-30).
4. Verificación de invariantes:
- 🔒 I1, nada cambia fuera del expediente: PASA (`git diff --name-only 521f0f8..HEAD -- . ':(exclude)<EXPEDIENTE>'` vacío y `git status … ':(exclude)<EXPEDIENTE>'` vacío, medidos en FASE R).
- 🔒 I2, data/recipes.js intacto: PASA (md5 6723534b22cdeb713b280ffb9c1f3130).
- 🔒 I3, candidatas pasan la sonda: PASA (errores=0, codigo=0).
- 🔒 I4, sin datos personales: PASA (grep de RUT codigo=1, tras reemplazar el RUT de prueba de la calibración por un conteo; ver punto 9).
5. Decisiones del usuario: ninguna en la sesión (alcance "IBA + canon" aprobado antes, el 2026-10-07).
6. Cifras críticas: catálogo 90 recetas y 58 ingredientes, sin cambios; objetivos 133 (69 + 58 + 6); fichas aceptadas en T2 124; candidatas 122; ingredientes nuevos 79; disponibilidad con el inventario inicial: hoy 10, falta 1 49, faltan 2 39, faltan 3 o más 24; sonda `candidatas=122 ingredientes_nuevos=79 errores=0 hoy=10 falta1=49 falta2=39 falta3mas=24`.
7. Dudas:
- duda: ¿se agrega al modelo un baseSpirit "liqueur" para Grasshopper, Carajillo y Chartreuse Swizzle (hoy "brandy")? Sí / No.
- duda: ¿se agregan las unidades "gota" y "pizca" (hoy dash o unit con nota)? Sí / No.
- duda: ¿"Kir" (IBA: vino blanco y cassis) es la misma receta que kir-royale? Sí / No.
- duda: ¿se unifica la conversión de 7,5 ml de jarabe 2:1 en 10 ml (F3 y F7) en vez de 12,5 ml (F8: navy-grog, hurricane)? Sí / No.
- duda: ¿se aceptan las 9 candidatas con una sola fuente (dirty-martini, mezcal-negroni, contessa, mexican-mule, bloody-maria, iba-tiki, whisky-cobbler, georgia-mint-julep, godfather)? Sí / No.
- duda: ¿se acepta tomar De La Louisiane y Mamie Taylor de Punch por nombre exacto, aunque Difford's las publica con otro título? Sí / No.
- duda: ¿fanciulli se sirve sin hielo (como quedó) o sobre hielo, ante la contradicción de Difford's? Sin hielo / Sobre hielo.
- duda: ¿el year de alaska es 1930 (Savoy, como quedó) o 1914 (Straub)? 1930 / 1914.
- duda: ¿se incorporan Kentucky Mule, Port Cobbler o Cynar Spritz desde fuentes fuera del orden (VinePair, Australian Bartender, Appetito)? Sí / No.
8. Errores propios:
- error propio: el primer intento del script de reparación de FASE R falló por comillas en el shell; se reescribió como archivo .mjs, sin efecto sobre los datos.
- error propio: en FASE R, la regex de re-derivación de R-05 contó 0 ingredientes por sangría distinta; se re-midió con otro comando (65 ids − 7 categorías = 58, y `INGREDIENTS.length` = 58).
- error propio: en FASE R, el grep de R-17 dio 5 de 6 por un patrón mal escrito ("Honey Daniel" sin "'s"); corregido el patrón, dio 6.
9. Notas para el revisor:
- El grep de privacidad (FASE L, paso 6) encontró 2 coincidencias, ambas el RUT ficticio de la calibración de FASE 0 (líneas 106 y 108 del log, fuera de URL). Siguiendo el paso 6, se reemplazó el literal por un conteo ("el RUT de prueba de 8.5 (1 línea)" y "1 coincidencia en …/rut.txt"); el grep posterior dio codigo=1.
- La ficha pone `fase_r.reparados: 0` porque el validador del kit cuenta los commits fix(auditoria) del rango; las 2 reparaciones existieron y viajan en docs(log) (ver defecto 3).
- Las dudas por receta de cada subagente están en la sección "Dudas" de cada `anexos/50_t2_fN.md`.
- Los ids heredados con nombre de producto (angostura, peychauds, chartreuse, benedictine, campari) muestran un nombre por tipo, según la regla 6.
10. Estado de cierre: commiteado en docs(log) el log y todos los archivos de `anexos/` (más el índice si el validador lo genera); push pendiente de Tomás.
11. Calidad del encargo:

| tipo | cita del encargo | que_ocurrio | que_debio_decir | escapo_a |
|---|---|---|---|---|
| modelo de datos | "`unit`: ml, oz, dash, barspoon, cube, unit, leaf (hoja) o sprig (ramita)" | IBA y Difford's dan gotas y pizcas; los subagentes las registraron como dash o unit con nota | prever "gota" y "pizca", o fijar la equivalencia | auditoría de redacción |
| modelo de datos | "`baseSpirit`: gin, vodka, whiskey, pisco, rum, tequila, brandy, vermouth, bitter o wine" | Grasshopper y Carajillo no tienen valor posible y salieron del JSON | prever un valor para bases de licor | auditoría de redacción |
| contrato con el kit | "Commit: `fix(auditoria): R-NN <hallazgo>` solo si toca archivos versionados; aquí todo vive en `anexos/`" | el validador del kit cuenta `fase_r.reparados` como commits fix(auditoria): con reparaciones sin commit, la ficha debe decir 0 | declarar cómo se registra `reparados` cuando la reparación no lleva commit | auditoría de redacción |

12. Fricciones:
- friccion: liquor.com bloquea WebFetch; Saveur y Falstaff responden 403; varias URLs de Punch dan 404 (mezcal-negroni, gin-buck, kentucky-mule, navy-grog, whiskey-cobbler, port-cobbler, fanciulli, foghorn, bloody-mary, batanga, salty-dog).
- friccion: un retorno de subagente superó el tamaño de la notificación; se extrajo completo de su transcripción con un script de solo lectura.
13. Intervenciones y tiempos: sin intervenciones humanas. Inicio 2026-10-14T14:54:50-03:00; FASE 0 y T1 hasta las 15:00; T2 en tres olas solapadas; T3 y FASE R hasta las 15:25; FASE L a las 15:27.
