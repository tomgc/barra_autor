---
expediente: 50_documentacion/encargos/202612/20261222_recetario_ola_1
repo: barra_autor
protocolo: "v1.18"
encargo_md5: "ab9c8b4c12b387e3478659d46b924bd2"
origen: ninguno
inicio: 2026-12-22T09:57:49-03:00
fin: 2026-12-22T10:53:04-03:00
hash_inicial: "46b24c3"
hash_final: "46b24c3"
auditoria_redaccion: {nivel: 3, puntaje: 4, rondas: 2, bloquea: 7, corregir: 44, menor: 25, menor_abiertos: 0, completa: "si"}
resultado_meta: cumplida
tareas: {completadas: 4, congeladas: 0, no_ejecutadas: 0}
fase_r: {veredicto: "APROBADO CON ADVERTENCIAS", bloquea: 0, repara: 2, advierte: 4, reparados: 0}
invariantes: {pasa: 7, total: 7}
errores_por_origen: {ejecucion: 4, encargo: 4, protocolo: 1, entorno: 4}
dudas_abiertas: 18
intervenciones_humanas: 1
compactaciones_contexto: {n: 0, fases: []}
subagentes: {opus: 31, intermedios: 0}
ejecucion: {celda: C-REV, modelo: claude-opus-5-6, esfuerzo: high, orquestacion: secuencial}
tiempos: {estimacion_min: "sin_base", duracion_min: 55, espera_humana_min: "no_medible", duracion_activa_min: 54, desvio_estimacion: "no_medible"}
push: "no"
---

# Log: recetario_ola_1

- **Meta:** reunir unas doscientas recetas nuevas de fuentes reconocidas, cada una con dos lecturas independientes, listas para que Tomás las valide, y establecer la fuente de las 77 specs por confirmar. Nada se carga en el catálogo.
- **Fecha:** 2026-12-22
- **Repo y rama:** barra_autor, `main`
- **EXPEDIENTE:** `50_documentacion/encargos/202612/20261222_recetario_ola_1`
- **ORIGEN:** `ninguno`
- **ENTORNO:** Claude Code en la máquina con macOS de Tomás, en la raíz del repositorio, con red
- **EJECUCIÓN:** celda C-REV; modelo `claude-opus-5-6`; esfuerzo `high`; orquestación secuencial; subagentes tope 3 simultáneos, total 34; juicio y mecánicos `claude-opus-5-6` high. Orquestación real: por olas que lanza el orquestador
- **ESTIMACIÓN:** sin base (n < 5)
- **AUDITORÍA DE REDACCIÓN:** nivel 3 (puntaje 4: C1, C6, C7); 2 rondas; BLOQUEA 7, CORREGIR 44, MENOR 25; abiertos 0
- Plan de concurrencia: olas de 3 o menos, las tres pueden escribir; las tareas, en serie
- **Topes:** 3 intentos por bug; 2 ciclos de reparación en FASE R; 1 reintento por comando, página o subagente con falla transitoria; 34 subagentes, 3 de ellos reservados para FASE R
- **Grafo:** T1 y T3 son independientes entre sí; T2 requiere T1; T4 requiere T2

## J. Juicio

- Meta y resultado: unas doscientas recetas nuevas con doble lectura, listas para validar, y la fuente de las 77 specs por confirmar → cumplida: 196 candidatas, 4 en dudas y 77 specs revisadas.
- Estado por tarea: T1 completada (200 recetas, 33 ingredientes nuevos) · T2 completada (198 coinciden tras 7 arbitrajes, 2 sin segunda lectura) · T3 completada (64 confirmadas, 1 otra, 6 parciales, 5 ninguna, 1 sin lectura) · T4 completada (196 candidatas y 4 dudas).
- Commits: 0 en 46b24c3..46b24c3, de los cuales 0 fix(auditoria).
- Auditoría (FASE R): APROBADO CON ADVERTENCIAS; hallazgos B/R/A = 0/2/4; reparados 2; abiertos 4 (P-01, P-02, P-03, P-06).
- Auditoría de redacción: nivel 3 (puntaje 4); rondas 2; BLOQUEA/CORREGIR/MENOR = 7/44/25; MENOR abiertos 0.
- Invariantes: 7/7 PASA; FALLA: ninguno.
- Cifras críticas: intactas (los hashes de `catalogo`, `data`, `R` y `10_utils` son los de la redacción).
- Decisiones autónomas de mayor riesgo: Imbibe queda fuera aunque un reintento dio cantidades en un resumen (alternativa: admitirla); las pieles de Search for Delicious van en `omitted` y la receta a dudas (alternativa: cargarlas como cinco limones); el orgeat 2:1 baja de grave a ADVIERTE (alternativa: una nota en cuatro recetas).
- Desviaciones respecto del encargo: el orquestador leyó páginas con tres agentes `web-fetch`, porque no tiene `WebFetch`; Liquor.com y Saveur no se reintentaron; los subagentes corrieron en segundo plano.
- Calidad del encargo: 4 defectos (premisa_refutada, paso_inejecutable, ambiguedad_interpretada, texto_instalado_impreciso); escapo_a: no_detectable, simulacion, simulacion, conformidad.
- Dudas abiertas: 18; las 3 más bloqueantes: ¿se corrige el valor de 30 ml por `unit` antes de cargar rodajas y pieles? ¿Se reemplazan las 5 specs que no calzan con ninguna fuente? ¿Se cargan Japanese Cocktail y Search for Delicious con la piel solo en el garnish?
- Errores propios: 4 registrados; ninguno costó más de un turno.
- Qué debe verificar el revisor por sí mismo: la tabla `50_validacion.md`, las 6 filas «arbitrada» y `50_arbitrajes.md`, y las 12 specs de `50_fuentes.md` que calzan en parte, con otra fuente o con ninguna.
- No publicado / queda al usuario: el push, la validación de las 196 candidatas y la carga al catálogo.
- Ejecución: celda C-REV; modelo claude-opus-5-6; esfuerzo high; orquestación secuencial; subagentes 31 (Opus 31 de 34 declarados; intermedios 0); estimado sin base; duración 00:55 (ficha; activa 54); compactaciones de contexto 0.

## Registro por fase

### FASE −1: permisos ejercidos

dato: inicio 2026-12-22T09:57:49-03:00
dato: lecturas previas al testigo: `CLAUDE.md`, los siete insumos de `anexos`, y `git status`, `git log`, `ls` y `wc` de solo lectura. `50_guiones.sh` y `50_0_entorno_esperado.txt` se leyeron en una misma llamada
dato: paso 1, testigo: esperado `raiz_ok`, obtenido `raiz_ok`
dato: paso 2: `50_permisos.txt` creado, editado y leído; dice `permisos ejercidos`
dato: paso 3: `cuenta a` dio `archivos 0`; la prueba de `medir.R` terminó en `obtenido: 1`
dato: paso 4: `--validar` dio `fichas: 2 | validas: 1 | invalidas: 1 | interrumpidas: 0` y `rc 1` (la inválida es la de 20261014_ilustraciones_almanaque, por `invariantes`); `--resumen` dio `rc 0`; `--escribir` sobre el temporal dio `rc 2`, sin escribir nada
dato: paso 5: `git add --dry-run` dio la línea `add` de `50_permisos.txt`; `git commit --dry-run` dio `rc 1`, sin commit
dato: paso 6, H4: `WebSearch` dio resultados. La sesión principal no tiene `WebFetch`: el entorno indica usar un agente de tipo `web-fetch`, y uno leyó las once páginas
dato: paso 6, fuentes con cantidades: IBA, Difford's (en ml), Punch y VinePair. Imbibe abrió sin cantidades legibles; en el reintento solo aparecieron en un resumen, tras leer la página por tramos. Liquor.com está bloqueado para la herramienta. Saveur respondió 403
dato: paso 6, páginas de T3 con cantidades: Wikipedia (en partes), Kindred Cocktails, Campari Academy (con una pantalla de edad; cantidades vistas en un resumen) e Iannetelli
dato: paso 7: el subagente testigo escribió `50_permiso_subagente.txt`, que trae `7`; tuvo `WebSearch` y `WebFetch` sin rechazos
Estado: completada
Commits: ninguno
Cambios sustantivos: dos archivos de prueba en `anexos`; quedan fuera de la corrida Imbibe, Liquor.com y Saveur (regla 2)
Verificación: los resultados de los siete pasos, arriba como `dato:`
Alcance: solo archivos nuevos de `anexos` y el temporal
Regresión: no tocó código
Subagentes: 1 lector de páginas (`web-fetch`) y 1 testigo (`general-purpose`), `claude-opus-5-6`; cuenta acumulada 2
Bugs: ninguno
Decisiones autónomas: (1) los agentes `web-fetch` del orquestador se cuentan dentro del total de 34; la alternativa era tratarlos como simple herramienta y no contarlos; reversible. (2) Imbibe queda fuera aunque el reintento dio cantidades, porque ninguna lectura directa las muestra; la alternativa era admitirla con lecturas de resúmenes; reversible. (3) Liquor.com y Saveur no se reintentaron: son rechazos permanentes; la alternativa era el reintento de la regla 2, sin efecto posible
Errores propios: EP-01 (dos insumos leídos en una llamada)
Defectos del encargo: DE-01 (supone `WebFetch` en la sesión principal)
Fricciones de entorno: FE-01 (tres fuentes ilegibles), FE-02 (los subagentes corren en segundo plano; se espera su aviso)
Intervenciones humanas: los diálogos de permisos que haya atendido Tomás (conteo no observable)
Dudas: ninguna
dato: fin 2026-12-22T10:00:03-03:00

### FASE 0: log, punto de retorno e hipótesis

dato: inicio 2026-12-22T10:00:03-03:00
dato: P 46b24c3
dato: origin_main 32e0844 (`main` lleva 4 commits sin publicar)
dato: encargo_md5 ab9c8b4c12b387e3478659d46b924bd2
dato: config f9fa123555c0016625da286d190ed2e2
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh estado`
esperado: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / kit 0
obtenido: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / kit 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh entorno`
esperado: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
obtenido: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh pruebas`
esperado: pruebas=94 fallas=0 / pruebas=45 fallas=0
obtenido: pruebas=94 fallas=0 / pruebas=45 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh plantados`
esperado: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
obtenido: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar preparar`
esperado: rc 0 / resumen preparar | excluidos 217 | ingredientes 141 | por confirmar 77 | pedidos 4
obtenido: rc 0 / resumen preparar | excluidos 217 | ingredientes 141 | por confirmar 77 | pedidos 4
dato: páginas citadas en los pedidos de T3 por sitio: Difford's 67, IBA 45, Punch 31, Wikipedia 4, Kindred 2, VinePair 2, Campari Academy 1, Iannetelli 1, Saveur 1
Estado: completada
Commits: ninguno
Cambios sustantivos: log creado; `50_excluidos.txt`, `50_vocabulario.md` y los cuatro `50_pedido_f_v<n>.json` escritos por el guion
Verificación: H1, H2, H3, el control positivo de los candados y los insumos de las lecturas dieron lo esperado (tripletes de arriba)
Alcance: el control `estado` dio `sucio 0`; md5 del encargo ab9c8b4c12b387e3478659d46b924bd2
Regresión: 94 pruebas de la app y 45 del revisor, sin fallas
Subagentes: 0 (sin subagentes); cuenta acumulada 2
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: ninguna
dato: fin 2026-12-22T10:00:51-03:00

### FASE T1: primera lectura

dato: inicio 2026-12-22T10:00:51-03:00
dato: a cada mensaje de lectura se agregó «No uses estas fuentes, porque hoy no se pueden leer: Imbibe, Liquor.com y Saveur.» (regla 2)
dato: ola 1 (u01, u02, u03): `archivos 3`; `git status` no muestra nada fuera de `anexos` y del log. Según sus retornos, 20 recetas cada una y 3, 10 y 4 ingredientes nuevos
dato: retorno u01: el gin botánico quedó casi vacío, porque Difford's publica casi todo con London Dry. Las rodajas de pepino van como `unit` con nota
dato: retorno u02: ninguna receta con calafate en las cuatro fuentes. Dudas: licor de ron de coco de 35 a 40 % cargado como `malibu`; la soda de The Yuzu Fizz, que solo está en los pasos; el azúcar de Mandarin Lemon Drop tratada como borde
dato: retorno u03: un amargo de estilo Boker's cargado como `angostura` con nota; tónica cítrica cargada como `tonic` con nota
dato: los tres subagentes usaron un comando de shell de solo lectura para abrir su mensaje, antes de leer que no debían; u02 leyó además `R/31`, `10_utils/20_catalogo.R` y recetas del catálogo, sin cambiarlos
dato: `WebFetch` entrega lo que extrae un modelo, no el texto crudo de la página
dato: ola 2 (u04, u05, u06): según sus retornos, 20 recetas cada una y 4, 2 y 4 ingredientes nuevos
dato: retorno u04: Shakerato va en la familia Negroni; Teresa quedó como `author` sin año en la página
dato: retorno u05: `blanc-vermouth` está definido en u02 y en u03 de dos maneras; amargo Chuncho cargado como `angostura` con nota; solución salina y gotas opcionales en `omitted`
dato: retorno u06: las 20 son de Difford's; Caneflower y Esmeralda llevan flor de saúco y no quedaron en ninguna unidad. El subagente abrió, solo para leer, archivos de primera lectura de u01, u02 y u03 (no afecta la segunda lectura, que hace otro)
dato: los tres subagentes de la ola 2 usaron uno o dos comandos de shell de solo lectura, contra su mensaje
dato: ola 3 (u07, u08, u09): según sus retornos, 20 recetas cada una y 3, 3 y 1 ingredientes nuevos propios, más copias de los de otras unidades
dato: retorno u07: amaro Meletti cargado como `averna` con nota; amargos de la casa Difford's para margarita y daiquiri en `omitted` en tres recetas; copa toddy cargada como `irish-coffee`
dato: retorno u08: Search for Delicious lista cinco twists de limón como ingrediente y se pusieron en el garnish; falta un vaso de shot en el catálogo (B-52, Ferrari, Banshee)
dato: retorno u09: solución salina en `omitted` en tres recetas; Siesta se cargó con lo que lista la página (15 ml de jarabe 2:1), aunque sus comentarios hablan de 10 ml
dato: los tres subagentes de la ola 3 usaron uno o dos comandos de shell sin efecto, contra su mensaje
dato: ola 4 (u10): según su retorno, 20 recetas, y `armagnac` y `whole-egg` como ingredientes; usó un comando de shell de solo lectura
dato: retorno u10: la soda de Brandy Daisy va como un chorro; las dos tiras de limón de Japanese Cocktail van en `omitted`; Harvard y Star piden goma sin proporción y van como `simple-syrup` con nota; `WebFetch` invirtió dos cantidades en Tantris Sidecar, corregido por el subagente con otra lectura
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar primera`
esperado: rc 0 / resumen primera | unidades 10
obtenido: rc 0 / resumen primera | unidades 10 | recetas 200 | con problemas 8 | mal formadas 0 | ingredientes nuevos 33 | ingredientes con problemas 4
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar primera`
esperado: rc 0 / resumen primera | unidades 10
obtenido: rc 0 / resumen primera | unidades 10 | recetas 200 | con problemas 1 | mal formadas 0 | ingredientes nuevos 33 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh privacidad`
esperado: rut rc 1 / personal rc 1
obtenido: rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: correcciones de forma, una pasada: `blanc-vermouth` tenía otra definición en u03, u05 y u08; quedó la de u02 (unidad de número menor) en los tres archivos de ingredientes
dato: Japanese Cocktail (u10) queda con un problema: deja fuera dos tiras de piel de limón. No se corrige, porque el paso 3 no permite tocar `omitted`; irá a dudas
Estado: completada
Commits: ninguno
Cambios sustantivos: 200 recetas y 33 ingredientes nuevos en los `50_a_u<nn>.json`; pedidos de segunda lectura escritos por el guion
Verificación: `primera` dio `rc 0` y 10 unidades, con 8 recetas con problemas y 1 tras la corrección; `coincide: no` en las dos porque el esperado nombra solo parte de la salida. Privacidad y alcance, como se esperaba
Alcance: `sucio 0`; md5 del encargo ab9c8b4c12b387e3478659d46b924bd2
Regresión: no tocó código
Subagentes: 10 lectores de escritura (u01 a u10), `claude-opus-5-6` high; cuenta acumulada 12
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: DE-02 (`50_prompt_a.md` prohíbe la shell, pero el subagente lo sabe solo después de abrir el archivo; la usaron las diez unidades, sin efecto)
Fricciones de entorno: FE-03 (`WebFetch` entrega lo que extrae un modelo)
Intervenciones humanas: ninguna
Dudas: Japanese Cocktail; vaso de shot; Caneflower y Esmeralda; licor de ron de coco cargado como `malibu`
dato: fin 2026-12-22T10:28:28-03:00

### FASE T2: segunda lectura y arbitraje

dato: inicio 2026-12-22T10:28:28-03:00
dato: ola 1 (u01, u02, u03): según sus retornos, 18, 20 y 20 recetas leídas. Old Friend y Ernest + Rita no abrieron tras el reintento, por un corte de red, y quedan sin segunda lectura; las demás páginas que fallaron al principio abrieron al reintentar (cinco de u02, en un tercer intento)
dato: los tres subagentes usaron un comando de shell de solo lectura para abrir su mensaje; según sus retornos vieron nombres de archivos y ninguno abrió un `50_a_*.json`
dato: ola 2 (u04, u05, u06): según sus retornos, 20 recetas leídas cada una, sin omitir ninguna; el mismo uso de la shell para abrir su mensaje, sin abrir la primera lectura. En u06, cuatro páginas llegaron parafraseadas
dato: ola 3 (u07, u08, u09): según sus retornos, 20 recetas leídas cada una, sin omitir ninguna; el mismo uso de la shell, sin abrir la primera lectura
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y más coincidencias que diferencias
obtenido: rc 0 / resumen segunda | recetas 200 | coinciden 191 | difieren 7 | sin segunda 2
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y difieren 7 o menos
obtenido: rc 0 / resumen segunda | recetas 200 | coinciden 198 | difieren 0 | sin segunda 2
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar primera`
esperado: rc 0 y no más problemas que en T1 (1)
obtenido: rc 0 / resumen primera | unidades 10 | recetas 200 | con problemas 2 | mal formadas 0 | ingredientes nuevos 33 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: ola 4 (u10): según su retorno, 20 recetas leídas, sin omitir ninguna; el mismo uso de la shell, sin abrir la primera lectura
dato: arbitraje de 7 recetas: un agente `web-fetch` leyó las páginas sin saber en qué diferían; la columna «página» se escribió antes de abrir el detalle. En seis acertó la primera lectura (se corrigió la segunda) y en una, Search for Delicious, la segunda
dato: los problemas de `primera` pasan de 1 a 2 porque los cinco twists de Search for Delicious se declararon en `omitted`; el esperado decía que no subieran
Estado: completada
Commits: ninguno
Cambios sustantivos: los diez `50_b_u<nn>.json` y `50_arbitrajes.md`; correcciones de arbitraje en `50_b_u02`, `50_b_u03`, `50_b_u05`, `50_b_u10` y en `50_a_u08`
Verificación: `segunda` dio 191 coincidencias y 7 diferencias, y tras el arbitraje 198 y 0; 2 recetas sin segunda lectura
Alcance: `sucio 0`; md5 del encargo ab9c8b4c12b387e3478659d46b924bd2
Regresión: no tocó código
Subagentes: 10 lectores de escritura (u01 a u10) y 1 lector de páginas (`web-fetch`) para el arbitraje, `claude-opus-5-6` high; cuenta acumulada 23
Bugs: ninguno
Decisiones autónomas: (1) los twists de Search for Delicious van en `omitted` y la receta queda en dudas; la alternativa era cargarlos como 5 `unit` de limón, que la app cuenta como 30 ml cada uno; reversible. (2) la piña de Juicebox Cobbler queda como pieza y no como `cube`, que la app muestra como terrón; reversible
Errores propios: ninguno
Defectos del encargo: DE-03 (no dice qué hacer con una piel de cítrico que la página lista como ingrediente)
Fricciones de entorno: FE-04 (corte de red al empezar la ola 1)
Intervenciones humanas: ninguna
Dudas: Search for Delicious; Old Friend y Ernest + Rita sin segunda lectura; las rodajas y pieles cargadas como `unit` cuentan 30 ml cada una en `js/units.js`
dato: fin 2026-12-22T10:42:59-03:00

### FASE T3: fuente de las specs por confirmar

dato: inicio 2026-12-22T10:42:59-03:00
dato: ola 1 (v1, v2, v3): según sus retornos, 20 recetas cada uno y 40, 39 y 40 páginas; falta la de Saveur de Italian Sidecar, excluida por la regla 2. Batanga en Wikipedia no publica cantidades
dato: los tres subagentes usaron un comando de shell de solo lectura para abrir su mensaje; ninguno abrió `catalogo/` ni `data/`, según sus retornos
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar fuentes`
esperado: rc 0 / resumen fuentes | recetas 77 | y sus cinco conteos suman 77
obtenido: rc 0 / resumen fuentes | recetas 77 | confirmada 64 | otra 1 | parcial 6 | ninguna 5 | sin lectura 1
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: ola 2 (v4): según su retorno, 17 recetas y 34 páginas, sin omitir ninguna; el mismo uso de la shell
dato: otra: gold-rush (calza Punch). Parcial: brooklyn, fanciulli, painkiller, saturn, toronto y white-negroni. Ninguna: clover-club, greenpoint, missionarys-downfall, new-york-sour y zombie. Sin lectura: italian-sidecar (Saveur)
Estado: completada
Commits: ninguno
Cambios sustantivos: los cuatro `50_f_v<n>.json` y `50_fuentes.md`, con una fila por receta
Verificación: 77 recetas; 64 + 1 + 6 + 5 + 1 = 77
Alcance: `sucio 0`; md5 del encargo ab9c8b4c12b387e3478659d46b924bd2
Regresión: no tocó código
Subagentes: 4 lectores de escritura (v1 a v4), `claude-opus-5-6` high; cuenta acumulada 27
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: qué hacer con las 5 recetas cuya spec no calza con ninguna fuente citada
dato: fin 2026-12-22T10:48:21-03:00

### FASE T4: consolidación

dato: inicio 2026-12-22T10:48:21-03:00
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0 / resumen consolidar | candidatas más dudas igual a recetas
obtenido: rc 0 / resumen consolidar | recetas 200 | candidatas 196 | con dudas 4 | ingredientes nuevos 33 | salen con la barra 24
medir: `grep -cE "^\| [0-9]+ \|" 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_validacion.md`
esperado: 196
obtenido: 196
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: `50_validacion.md` se leyó completa: no hay volúmenes imposibles ni bases contradictorias; 6 candidatas van marcadas «arbitrada»
dato: raro, sin corregir: Pineapple & Mint Caipirinha carga la piña como 4 `cube`, que la app muestra como terrones; The Sun Also Rises y Feeling Bubbly citan un artículo con varias recetas, no una página propia; la copa coupé aparece escrita «Coupe» en u03 y u05 y «Copa coupé» en las demás; Dubonnet Cocktail No.1 cita la página de Difford's sin `www`
Estado: completada
Commits: ninguno
Cambios sustantivos: `50_candidatas.json`, `50_ingredientes_nuevos.json`, `50_validacion.md`, `50_dudas.md` y `50_nombres.md`
Verificación: 196 candidatas + 4 dudas = 200 recetas; 196 filas en la tabla
Alcance: `sucio 0`; md5 del encargo ab9c8b4c12b387e3478659d46b924bd2
Regresión: no tocó código
Subagentes: 0 (sin subagentes); cuenta acumulada 27
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: EP-02 (la consolidación se midió en la misma tanda que una edición del log, y con un `sleep 0` sin efecto)
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: la piña en `cube`; las dos recetas que citan un artículo; la forma del nombre de la copa
dato: fin 2026-12-22T10:48:52-03:00

### FASE R: auditoría y reparación

dato: inicio 2026-12-22T10:48:52-03:00
dato: inventario, escrito antes de auditar
- R-01: T1, todas las unidades legibles y `primera` sin problemas de forma sin atender
- R-02: T2, toda diferencia arbitrada o en dudas
- R-03: T3, una fila por receta en `50_fuentes.md`
- R-04: T4, los cinco archivos existen y sus conteos cuadran
- R-05: 🔒1, catálogo, datos y scripts sin cambios
- R-06: 🔒2, nada fuera del expediente y del índice
- R-07: 🔒3, toda candidata pasó la validación y las dos lecturas
- R-08: 🔒4, sin datos personales
- R-09: 🔒5, ningún commit publicado
- R-10: 🔒6, sin atribución a la herramienta
- R-11: 🔒7, encargo y configuración de git sin cambios
- R-12: resumen de `primera`
- R-13: resumen de `segunda`
- R-14: resumen de `fuentes`
- R-15: resumen de `consolidar`
- R-16: alcance global
- R-17: panel, parte 1
- R-18: panel, parte 2
- R-19: panel, parte 3, con el control plantado
- R-20: regresión completa
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh contar`
esperado: recetas_a 200 / recetas_b 198 / recetas_f 77 / fuentes 77 / candidatas 196 / dudas 4
obtenido: recetas_a 200 / recetas_b 198 / recetas_f 77 / fuentes 77 / candidatas 196 / dudas 4
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh panel`
esperado: tres líneas parte cuyas recetas suman 197, y una línea control
obtenido: parte 1 recetas 66 web 11 / parte 2 recetas 65 web 11 / parte 3 recetas 66 web 11 / control left-bank-martini, plantado en la parte 3
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh candados`
esperado: catalogo igual / data igual / R igual / utiles igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0
obtenido: catalogo igual / data igual / R igual / utiles igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh privacidad`
esperado: rut rc 1 / personal rc 1
obtenido: rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh pruebas`
esperado: pruebas=94 fallas=0 / pruebas=45 fallas=0
obtenido: pruebas=94 fallas=0 / pruebas=45 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0 / resumen consolidar | recetas 200 | candidatas 196 | con dudas 4 | ingredientes nuevos 33 | salen con la barra 24
obtenido: rc 0 / resumen consolidar | recetas 200 | candidatas 196 | con dudas 4 | ingredientes nuevos 33 | salen con la barra 24
dato: panel: parte 1, 66 revisadas, 11 releídas y 2 hallazgos; parte 2, 65, 11 y 1; parte 3, 66, 11 y 4, uno de ellos el control plantado (`left-bank-martini`, grave), que se descuenta
dato: los tres hallazgos graves restantes se confirmaron en su página con un agente `web-fetch`. Ciclo 1 de reparación: Freddy Fudpucker pide Galliano L'Autentico y llevaba `vanilla-citrus-liqueur`, ahora `vanilla-anise-liqueur`; el origen de Picon Punch traducía una frase de la página y se redactó de nuevo. Las dos filas se leyeron otra vez en `50_nombres.md`
dato: Artichoke Hold no se repara: la página pide orgeat 2:1, pero `R/31` admite la marca `jarabe 2:1` solo en `simple-syrup`, y el orgeat es un ingrediente propio con la cantidad de la página. Pasa lo mismo en Orinoco, Dragon Punch y Port of Spain
dato: el panel preguntó por flotados y opcionales de cinco recetas: el JSON los trae (`stage: float` u `optional: true`)

| id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación |
|---|---|---|---|---|---|---|---|---|
| R-01 | T1 legible y sin forma pendiente | `revisar primera` y `contar` | 10 unidades, 200 recetas | 10 y 200 | ninguna | ninguna | ninguno | no aplica |
| R-02 | toda diferencia arbitrada o en dudas | `revisar segunda` y `contar` | difieren 0, recetas_b 198 | 0 y 198 | ninguna | ninguna | ninguno | no aplica |
| R-03 | una fila por receta en `50_fuentes.md` | `contar` | 77 | 77 | ninguna | ninguna | ninguno | no aplica |
| R-04 | los cinco archivos de T4 cuadran | `contar` | 196 y 4 | 196 y 4 | ninguna | ninguna | ninguno | igual tras la reparación |
| R-05 | 🔒1 | `candados` | cuatro `igual` y sucio 0 | lo esperado | ninguna | ninguna | ninguno | no aplica |
| R-06 | 🔒2 | `candados` | 0 y 0 | 0 y 0 | ninguna | ninguna | ninguno | no aplica |
| R-07 | 🔒3 | `revisar consolidar`, última corrida | rc 0 y 196 + 4 = 200 | lo esperado | ninguna | ninguna | ninguno | medido tras la reparación |
| R-08 | 🔒4 | `privacidad` | rc 1 y rc 1 | rc 1 y rc 1 | ninguna | ninguna | ninguno | se repite en el cierre |
| R-09 | 🔒5 | `candados` | publicados 0 | 0 | ninguna | ninguna | ninguno | no aplica |
| R-10 | 🔒6 | `candados` | 0 0 | 0 0 | ninguna | ninguna | ninguno | se repite tras el commit |
| R-11 | 🔒7 | `candados` | igual e igual | igual e igual | ninguna | ninguna | ninguno | no aplica |
| R-12 | resumen de `primera` | `contar` | 200 | 200 | ninguna | ninguna | ninguno | no aplica |
| R-13 | resumen de `segunda` | `contar` | 198 | 198 | ninguna | ninguna | ninguno | no aplica |
| R-14 | resumen de `fuentes` | `contar` | 77 y 77 | 77 y 77 | ninguna | ninguna | ninguno | no aplica |
| R-15 | resumen de `consolidar` | `contar` | 196 y 4 | 196 y 4 | ninguna | ninguna | ninguno | igual tras la reparación |
| R-16 | alcance global | `candados` | 0, 0 y encargo igual | lo esperado | ninguna | ninguna | ninguno | no aplica |
| R-17 | panel, parte 1 | auditor de lectura | hallazgos juzgados | 2 | ver P-01 y P-02 | ninguna | ninguno | no aplica |
| R-18 | panel, parte 2 | auditor de lectura | hallazgos juzgados | 1 | ver P-03 | ninguna | ninguno | no aplica |
| R-19 | panel, parte 3, con control | auditor de lectura | hallazgo grave en `left-bank-martini` | lo encontró, más 3 | ver P-04 a P-06 | ninguna | ninguno | no aplica |
| R-20 | regresión | `pruebas` | 94 y 45, fallas 0 | 94 y 45, fallas 0 | ninguna | ninguna | ninguno | no aplica |
| P-01 | Artichoke Hold: orgeat 2:1 sin marca | página de Difford's | orgeat 2:1, 15 ml | orgeat, 15 ml | ADVIERTE | se registra | ninguno | no aplica |
| P-02 | The Yuzu Fizz: `specNote` cercano a un paso de la página | retorno del auditor | texto propio | reformulado, muy cercano | ADVIERTE | se registra | ninguno | no aplica |
| P-03 | Flor de Jerez: la nota dice «ron dorado» y la página, ron jamaicano | retorno del auditor | nota fiel | nota imprecisa | ADVIERTE | se registra | ninguno | no aplica |
| P-04 | Freddy Fudpucker: licor equivocado | página de Difford's | Galliano L'Autentico | licor de vainilla y cítricos | REPARA | corregido en `50_a_u09.json` | ninguno | la fila calza con lo leído |
| P-05 | Picon Punch: origen traducido de la página | página de Difford's | texto propio | traducción casi literal | REPARA | redactado de nuevo en `50_a_u08.json` | ninguno | texto leído en `50_nombres.md` |
| P-06 | High Noon: el texto asocia el bar con el original de tequila | retorno del auditor | el bar va con la versión de mezcal | ambiguo | ADVIERTE | se registra | ninguno | no aplica |

dato: veredicto global: APROBADO CON ADVERTENCIAS (BLOQUEA 0, REPARA 2 cerrados en un ciclo, ADVIERTE 4)
Estado: completada
Commits: ninguno
Cambios sustantivos: una línea de ingrediente en `50_a_u09.json` y un texto en `50_a_u08.json`; los cinco archivos de T4 escritos de nuevo por el guion
Verificación: los siete tripletes de arriba y la tabla; el control positivo del panel disparó
Alcance: `sucio 0` y `fuera de alcance 0`; encargo igual
Regresión: 94 pruebas de la app y 45 del revisor, sin fallas
Subagentes: 3 auditores de lectura y 1 lector de páginas (`web-fetch`), `claude-opus-5-6` high; cuenta acumulada 31
Bugs: ninguno
Decisiones autónomas: el hallazgo grave de Artichoke Hold baja a ADVIERTE, porque la marca que pide no es válida en ese ingrediente; la alternativa era agregar una nota a las cuatro recetas con orgeat; reversible
Errores propios: ninguno
Defectos del encargo: DE-04 (`50_prompt_r.md` llama grave a todo jarabe 2:1 sin marca, y `R/31` solo la admite en `simple-syrup`)
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: P-01, P-02, P-03 y P-06
dato: fin 2026-12-22T10:51:43-03:00

## Cierre

medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh candados`
esperado: catalogo igual / data igual / R igual / utiles igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0
obtenido: catalogo igual / data igual / R igual / utiles igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh privacidad`
esperado: rut rc 1 / personal rc 1
obtenido: rut rc 1 / personal rc 1
dato: corrección: la línea «Verificación» de FASE R dice siete tripletes y son seis (`contar`, `panel`, `candados`, `privacidad`, `pruebas` y `revisar consolidar`)

1. **Resumen de la sesión:** 200 recetas nuevas con primera lectura y 198 con segunda; 7 diferencias resueltas por una tercera lectura; 196 candidatas para validar, 6 de ellas marcadas «arbitrada», 4 recetas en dudas y 33 ingredientes nuevos. De las 77 specs por confirmar, 64 quedan confirmadas, 1 sale de otra fuente citada, 6 calzan en parte, 5 no calzan con ninguna y 1 quedó sin lectura. El catálogo, los datos y la app no cambiaron.
2. **Inventario de commits:** ninguno entre `46b24c3` y `HEAD` al escribir este punto. El único commit de la corrida es `docs(log): recetario_ola_1`, posterior a este texto.
3. **Tabla de auditoría:** la de FASE R, con 20 filas de inventario y 6 hallazgos del panel.
4. **Verificación de invariantes:**
   - 🔒1: PASA. `candados` da `igual` en `catalogo`, `data`, `R` y `utiles`, y `sucio 0`.
   - 🔒2: PASA. `fuera de alcance 0` y `sucio 0`.
   - 🔒3: PASA. Última corrida de `revisar consolidar`: `rc 0`, 196 candidatas más 4 dudas, 200 recetas.
   - 🔒4: PASA. `privacidad` da `rut rc 1` y `personal rc 1` en T1, en FASE R y en el cierre.
   - 🔒5: PASA. `publicados 0`.
   - 🔒6: PASA. `atribucion 0 0`; se comprueba otra vez tras el commit.
   - 🔒7: PASA. `encargo igual` y `config igual`.
5. **Decisiones del usuario registradas:** las doce del encargo (R1 a R12). Ninguna nueva durante la corrida.
6. **Estado de cifras/datos críticos:** las cantidades de las 196 candidatas coinciden en dos lecturas. Los datos del catálogo están intactos, por los hashes de sus carpetas. Los grados alcohólicos de los ingredientes nuevos son en su mayoría supuestos, y lo dicen en `abvNote`.
7. **Dudas y pendientes consolidados:**

- duda: Old Friend y Ernest + Rita quedaron sin segunda lectura por un corte de red. ¿Se leen otra vez en la próxima ola? (Sí/No)
- duda: Japanese Cocktail y Search for Delicious listan pieles de limón como ingrediente. ¿Se cargan sin esa línea, con la piel en el garnish? (Sí/No)
- duda: `js/units.js` cuenta 30 ml por cada `unit`, y hay candidatas con rodajas de pepino, frambuesas, uvas y pieles en esa unidad. ¿Se corrige ese valor antes de cargarlas? (Sí/No)
- duda: clover-club, greenpoint, missionarys-downfall, new-york-sour y zombie no calzan con ninguna de sus fuentes. ¿Se reemplaza su spec por la de la fuente atribuida? (Sí/No)
- duda: gold-rush calza con Punch y está atribuida a Difford's. ¿Se cambia su fuente? (Sí/No)
- duda: brooklyn, fanciulli, painkiller, saturn, toronto y white-negroni calzan, salvo una línea que el catálogo no tiene (agua, solución salina, amargo opcional o goma xantana). ¿Se dan por confirmadas? (Sí/No)
- duda: italian-sidecar está atribuida a Saveur, que rechaza la lectura automática, y no calza con Iannetelli. ¿La lee Tomás a mano? (Sí/No)
- duda: Imbibe, Liquor.com y Saveur no se pudieron leer. ¿Se dejan fuera de las próximas olas? (Sí/No)
- duda: ninguna receta con licor o jarabe de calafate en las cuatro fuentes leídas. ¿Se busca en otras fuentes, chilenas por ejemplo? (Sí/No)
- duda: cinco recetas piden licor de ron de coco de 35 a 40 % y llevan `malibu`, de 21 %, con nota. ¿Se crea un ingrediente aparte? (Sí/No)
- duda: Artichoke Hold, Orinoco, Dragon Punch y Port of Spain piden orgeat 2:1 y el catálogo no dice la proporción del suyo. ¿Se agrega una nota? (Sí/No)
- duda: tres redacciones por ajustar: el `specNote` de The Yuzu Fizz, la nota del ron de Flor de Jerez y el origen de High Noon. ¿Se corrigen al cargar? (Sí/No)
- duda: Pineapple & Mint Caipirinha carga la piña como 4 `cube`, que la app muestra como terrones. ¿Se cambia a `unit`? (Sí/No)
- duda: la copa coupé aparece como «Coupe» en u03 y u05 y como «Copa coupé» en las demás. ¿Se unifica al cargar? (Sí/No)
- duda: The Sun Also Rises y Feeling Bubbly citan un artículo de VinePair con varias recetas. ¿Vale como referencia? (Sí/No)
- duda: B-52, Ferrari y Banshee se descartaron porque el catálogo no tiene vaso de shot. ¿Se agrega? (Sí/No)
- duda: Caneflower y Esmeralda (cachaça con flor de saúco) no quedaron en ninguna unidad. ¿Van en la próxima ola? (Sí/No)
- duda: varias recetas modernas sin creador en su página quedaron como `classic`, por la regla (Fernando, Floripa, Orange Wine, Madame Mayahuel). ¿Se acepta? (Sí/No)

8. **Registro de errores:** de las reglas que costaron más de una llamada, el arbitraje a ciegas, el panel con control y la privacidad repetida evitan un riesgo real; la de una medición por tanda no lo mostró en esta corrida, y es la fila DP-01.

| id | origen | tipo | fase | cita | que_ocurrio | que_debio_decir | costo | escapo_a | patron | gatillo | regla_propuesta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EP-01 | ejecucion | lectura_agrupada | FASE −1 | §0.4 | dos insumos leídos en una llamada | una llamada por lectura | ninguno | no_aplica | otro | archivos cortos | ninguna |
| EP-02 | ejecucion | medicion_en_tanda | T4 | §0.4 | la consolidación se midió en la misma tanda que una edición del log, con un `sleep 0` sin efecto | medir en otra tanda y sin `sleep` | ninguno | no_aplica | otro | cierre de T3 y apertura de T4 juntos | ninguna |
| EP-03 | ejecucion | cifra_sin_medir | FASE R | «los siete tripletes» | eran seis; se corrigió con un `dato:` en el cierre | seis | ninguno | no_aplica | otro | conteo de memoria | contar los tripletes antes de citarlos |
| EP-04 | ejecucion | comando_fuera_de_forma | T1, T2, FASE R y cierre | §0, POSICIÓN | cuatro consultas de solo lectura con un bucle, y este cierre agregado al log con un heredoc en vez de la herramienta de edición | sin bucles ni heredoc en la shell | ninguno | no_aplica | otro | textos y consultas largas | ninguna |
| DE-01 | encargo | premisa_refutada | FASE −1 | §0.3, punto 1 | la sesión principal no tiene `WebFetch`; se usaron tres agentes `web-fetch`, contados en el total | que el orquestador lee páginas con un agente `web-fetch` | llamadas_extra 3 | no_detectable | otro | versión de la herramienta | declarar los lectores de páginas en el total de subagentes |
| DE-02 | encargo | paso_inejecutable | T1 | `50_prompt_a.md`, «sin comandos de shell» | todos los lectores y auditores usaron la shell para abrir su mensaje, antes de leer que no debían | la prohibición en el mensaje de lanzamiento | ninguno | simulacion | otro | la regla vive en el archivo que hay que abrir | repetir en el mensaje las prohibiciones que rigen desde el primer paso |
| DE-03 | encargo | ambiguedad_interpretada | T2 | `50_prompt_a.md`, garnish e ingredientes | no dice qué hacer con una piel que la página lista como ingrediente; dos recetas van a dudas | una regla para pieles y twists | ninguno | simulacion | otro | pieles en la lista de ingredientes | decidir cómo se cargan las pieles |
| DE-04 | encargo | texto_instalado_impreciso | FASE R | `50_prompt_r.md`, punto 1 | llama grave a todo jarabe 2:1 sin marca, y la marca solo es válida en `simple-syrup` | limitar la regla a `simple-syrup` | ninguno | conformidad | otro | orgeat 2:1 | alinear el mensaje del panel con `R/31` |
| DP-01 | protocolo | costo_desproporcionado | todas | §0.4, una medición por tanda | cada medición costó una llamada propia, sin un riesgo que lo justificara en esta corrida | permitir varias mediciones encadenadas en un comando | llamadas_extra 15 | no_aplica | otro | mediciones seguidas al cierre de cada fase | admitir mediciones en serie dentro de una llamada |
| FE-01 | entorno | fuente_ilegible | FASE −1 | H4 | Imbibe sin cantidades legibles, Liquor.com bloqueado y Saveur con 403 | no aplica | llamadas_extra 1 | no_aplica | otro | sitios que rechazan la lectura automática | probar las fuentes antes de redactar |
| FE-02 | entorno | subagente_en_segundo_plano | todas | §0.4, esperas | los subagentes corren en segundo plano; el orquestador siguió con su aviso | no aplica | ninguno | no_aplica | otro | versión de la herramienta | ninguna |
| FE-03 | entorno | lectura_resumida | T1 | `WebFetch` | entrega lo que extrae un modelo y no la página cruda; invirtió dos cantidades en una receta, corregidas por su lector | no aplica | ninguno | no_aplica | otro | páginas largas | mantener la doble lectura |
| FE-04 | entorno | corte_de_red | T2 | ola 1 | las páginas fallaron al empezar; dos recetas quedaron sin segunda lectura | no aplica | ninguno | no_aplica | otro | corte pasajero | permitir releer al final las páginas que fallaron por red |

9. **Notas para el revisor:** la independencia de la segunda lectura se apoya en lo que declaran sus lectores: vieron los nombres de los archivos de la primera y dicen no haberlos abierto. El panel comprobó el ingrediente en las 196 candidatas, pero releyó en la web solo 33 filas marcadas. Las 11 marcadas de la parte 1 y las demás coincidieron en método, vaso, hielo y garnish.
10. **Estado de cierre:** T1 a T4 completadas, FASE R aprobada con advertencias, árbol sin cambios fuera del expediente y del índice, sin push.
11. **Calidad del encargo:** 4 defectos, ninguno bloqueante (DE-01 a DE-04). Los guiones y el revisor funcionaron sin fallas.
12. **Fricciones de entorno:** FE-01 a FE-04.
13. **Intervenciones y tiempos:** inicio 2026-12-22T09:57:49-03:00; el fin y la duración están en la ficha; las fases suman 54 minutos (2 + 1 + 28 + 14 + 5 + 1 + 3, redondeadas); 0 compactaciones de contexto.

- intervencion: diálogos de FASE −1 atendidos por Tomás (conteo no observable)

dato: última comprobación de privacidad, a la terminal: `rut rc 1` y `personal rc 1`
dato: verificación del archivo antes del commit: primera línea `---`; termina en salto 1; 7 secciones de fase; 27 esperados y 27 obtenidos; un bloque J; sin_medir 0

medir: `Rscript --no-init-file "$HERRAMIENTAS_DEV_PATH/encargos_autonomos/98_indexar_encargos.R" --repo=. --validar=50_documentacion/encargos/202612/20261222_recetario_ola_1/50_log.md; echo "rc $?"`
esperado: valida 50_documentacion/encargos/202612/20261222_recetario_ola_1 / rc 0
obtenido: valida 50_documentacion/encargos/202612/20261222_recetario_ola_1 / rc 0
