---
expediente: 50_documentacion/encargos/202612/20261223_recetario_ola_3
repo: barra_autor
protocolo: "v1.18"
encargo_md5: "6b1b6fa0f72c3cb84141f4830def46ab"
origen: ninguno
inicio: 2026-12-23T06:52:20-03:00
fin: 2026-12-23T07:36:12-03:00
hash_inicial: "99ac542"
hash_final: "99ac542"
auditoria_redaccion: {nivel: 3, puntaje: 4, rondas: 1, bloquea: 0, corregir: 14, menor: 9, menor_abiertos: 0, completa: "si"}
resultado_meta: cumplida
tareas: {completadas: 4, congeladas: 0, no_ejecutadas: 0}
fase_r: {veredicto: "APROBADO CON ADVERTENCIAS", bloquea: 0, repara: 0, advierte: 18, reparados: 0}
invariantes: {pasa: 7, total: 7}
errores_por_origen: {ejecucion: 3, encargo: 0, protocolo: 0, entorno: 1}
dudas_abiertas: 14
intervenciones_humanas: 1
compactaciones_contexto: {n: 1, fases: [T4]}
subagentes: {opus: 36, intermedios: 0}
ejecucion: {celda: C-REV, modelo: claude-opus-5-6, esfuerzo: high, orquestacion: secuencial}
tiempos: {estimacion_min: "sin_base", duracion_min: 44, espera_humana_min: "no_medible", duracion_activa_min: 43, desvio_estimacion: "no_medible"}
push: "no"
---

# Log: recetario_ola_3

- Meta: reunir unas doscientas recetas nuevas de fuentes reconocidas, leídas tres veces, con sus pasos revisados y los errores corregidos, listas para cargar. Nada se carga en el catálogo.
- Fecha: 2026-12-23
- Repo y rama: barra_autor, main
- EXPEDIENTE: 50_documentacion/encargos/202612/20261223_recetario_ola_3; ORIGEN: ninguno
- ENTORNO: Claude Code en la máquina con macOS de Tomás, lanzado en la raíz de barra_autor; con red, que usan solo los subagentes
- EJECUCIÓN: celda C-REV; modelo claude-opus-5-6; esfuerzo high; orquestación secuencial; subagentes tope 10 simultáneos (3 o menos que escriben), total 47. ESTIMACIÓN: sin base (n < 5). Orquestación real: la lleva el orquestador, sin flujos automáticos
- AUDITORÍA DE REDACCIÓN: nivel 3 (puntaje 4); 1 ronda; BLOQUEA 0, CORREGIR 14, MENOR 9; abiertos 0
- Plan de concurrencia: en T1 y T2, hasta 3 a la vez, que escriben; en T4 y FASE R, hasta 10 a la vez, que solo leen; las tareas, en serie
- Topes: 3 intentos por bug; 2 ciclos de reparación en FASE R; 1 reintento por fallo transitorio; subagentes, 44 antes de FASE R y 47 en total
- **Grafo:** T2 requiere T1; T3 requiere T2; T4 requiere T3

## J. Juicio

- Meta y resultado: unas doscientas recetas nuevas, leídas tres veces, auditadas y listas para cargar → cumplida: 210 candidatas y 0 en dudas; nada se cargó.
- Estado por tarea: T1 completada (210 recetas en 10 unidades, 14 ingredientes nuevos) · T2 completada (208 coinciden, 2 arbitradas) · T3 completada (210 candidatas) · T4 completada (133 hallazgos: 104 aplicados, 18 descartados, 11 como duda).
- Commits: 0 en 99ac542..99ac542, de los cuales 0 fix(auditoria).
- Auditoría (FASE R): APROBADO CON ADVERTENCIAS; hallazgos B/R/A = 0/0/18; reparados 10; abiertos 2 (R-29, R-37).
- Auditoría de redacción: nivel 3 (puntaje 4); rondas 1; BLOQUEA/CORREGIR/MENOR = 0/14/9; MENOR abiertos 0.
- Invariantes: 7/7 PASA; FALLA: ninguno.
- Cifras críticas: intactas (las dos lecturas coinciden en las 210; solo el arbitraje de T2 tocó dos: los 50 ml de limonada con gas de Pearl Button y la unidad de la piña de Prince of Wales).
- Decisiones autónomas de mayor riesgo: parentescos que la página no declara, puestos por estructura (descartado: solo los declarados); familia de Champino, The Lone Ranger y You've Got Mail igual a la de su gemela (descartado: la de la primera lectura); vaso frío como dato y no como nota (descartado: dejarlo en la nota).
- Desviaciones respecto del encargo: ninguna.
- Calidad del encargo: 0 defectos (ninguno); escapo_a: ninguno.
- Dudas abiertas: 14; ¿se cargan las nueve recetas casi iguales a otra?; ¿la página de seis recetas con hielo pide vaso frío?; ¿se cambia `buildSteps` para Passion Fruit Caipirinha y Moonwalk?
- Errores propios: 3 registrados (EP-01, EP-02, EP-03); ninguno costó más de un turno.
- Qué debe verificar el revisor por sí mismo: el vaso frío de las seis recetas de R-37; los pasos de las 210 en la app, en el ensayo de carga; los parentescos puestos por estructura.
- No publicado / queda al usuario: el push de `docs(log)`; la carga, las ilustraciones y la publicación, en la sesión redactora.
- Ejecución: celda C-REV; modelo claude-opus-5-6; esfuerzo high; orquestación secuencial; subagentes 36 (Opus 36 de 47 declarados; intermedios 0); estimado sin base; duración 00:44 (ficha; activa 43); compactaciones de contexto 1.

## Registro por fase

### FASE −1: permisos ejercidos

dato: inicio 2026-12-23T06:52:20-03:00
dato: paso 1, testigo: esperado `raiz_ok`; obtenido `raiz_ok`
dato: paso 2, escritura, edición y lectura de `anexos/50_permisos.txt`: quedó `permisos ejercidos`
dato: paso 3, `50_guiones.sh cuenta a`: esperado `archivos 0`; obtenido `archivos 0`
dato: paso 3, `medir.R` sobre un temporal: esperado un final `obtenido: 1`; obtenido `rc 0 / coincide: si / obtenido: 1`
dato: paso 4, indexador `--validar`: esperado una línea `fichas:` y código 0 o 1; obtenido `fichas: 4 | validas: 3 | invalidas: 1 | interrumpidas: 0 / rc 1` (la inválida es 20261014_ilustraciones_almanaque, por `invariantes`)
dato: paso 4, indexador `--resumen` de 20261014_ilustraciones_almanaque: esperado `rc 0`; obtenido `rc 0`
dato: paso 4, indexador `--repo` del temporal con `--escribir`: esperado `rc 2`; obtenido `ERROR: No es un repositorio git / rc 2`, nada escrito
dato: paso 5, `git add --dry-run`: esperado `add` de `anexos/50_permisos.txt`; obtenido eso mismo, `rc 0`
dato: paso 5, `git commit --dry-run`: esperado un código distinto de 0 y ningún commit; obtenido `rc 1`, ningún commit
dato: paso 6, H4 y subagente testigo: esperado `busqueda si` y al menos una cantidad por página; obtenido `busqueda si / iba-world.com 3 / diffordsguide.com 5 / punchdrink.com 7 / vinepair.com 3`
Estado: completada
Commits: ninguno
Cambios sustantivos: `anexos/50_permisos.txt` y `anexos/50_permiso_subagente.txt`, creados por las formas de prueba
Verificación: los seis pasos dieron lo esperado
Alcance: solo archivos nuevos de anexos y temporales con prefijo
Regresión: no tocó código
Subagentes: testigo de páginas y permisos, claude-opus-5-6, high (heredado de la sesión); cuenta acumulada 1
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: diálogos de permisos (conteo no observable)
Dudas: ninguna
dato: fin 2026-12-23T06:52:55-03:00

### FASE 0: log, punto de retorno e hipótesis

dato: inicio 2026-12-23T06:52:58-03:00
dato: lecturas previas al testigo: CLAUDE.md del repositorio (cargado por la sesión), los tres guiones de anexos (`50_guiones.sh`, `50_aplicar.R`, `50_dossier.mjs`), `50_0_entorno_esperado.txt`, `50_unidades.md` y los seis mensajes; comandos de solo lectura `git status`, `git log`, `ls` y `date`
dato: `50_guiones.sh datos`: P 99ac542 / origin_main f7168b0 / encargo_md5 6b1b6fa0f72c3cb84141f4830def46ab / config f9fa123555c0016625da286d190ed2e2
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh estado`
esperado: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / js igual / kit 0
obtenido: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / js igual / kit 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh entorno`
esperado: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
obtenido: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh pruebas`
esperado: pruebas=139 fallas=0 / pruebas=58 fallas=0
obtenido: pruebas=139 fallas=0 / pruebas=58 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh plantados`
esperado: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
obtenido: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar preparar`
esperado: rc 0 / resumen preparar | excluidos 641 | ingredientes 199 | por confirmar 0 | pedidos 0
obtenido: rc 0 / resumen preparar | excluidos 641 | ingredientes 199 | por confirmar 0 | pedidos 0
Estado: completada
Commits: ninguno
Cambios sustantivos: log creado; `50_excluidos.txt`, `50_vocabulario.md` y `50_salida_preparar_1.txt` escritos por el guion
Verificación: H1, H2, H3, control positivo de los candados e insumos de las lecturas, los cinco con lo esperado
Alcance: `git status --porcelain` muestra solo el log y archivos nuevos de anexos
Regresión: `pruebas=139 fallas=0` y `pruebas=58 fallas=0`, contra lo esperado
Subagentes: 0 (sin subagentes); cuenta acumulada 1
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: ninguna
dato: fin 2026-12-23T06:53:44-03:00

### FASE T1: primera lectura

dato: inicio 2026-12-23T06:53:44-03:00
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar primera`
esperado: rc 0 / resumen primera | unidades 10
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 14 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh privacidad`
esperado: rut rc 1 / personal rc 1
obtenido: rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: el esperado de `revisar primera` nombra solo parte de la salida; esa parte calza. Son 210 recetas (150 o más) y ninguna unidad perdida
dato: `50_guiones.sh cuenta a` = `archivos 10`; `git status --porcelain` sin nada fuera de anexos y del log en cada retorno
dato: cada unidad entregó 21 recetas; ingredientes nuevos: u02 2, u04 3, u05 2, u06 1, u08 3, u09 2, u10 1; u01, u03 y u07 ninguno
Estado: completada
Commits: ninguno
Cambios sustantivos: `50_a_u01.json` a `50_a_u10.json`, siete `50_a_u<nn>_ingredientes.json`, diez `50_pedido_b_u<nn>.json` y `50_salida_primera_1.txt`
Verificación: `revisar primera` con las diez unidades legibles y 0 con problemas; `privacidad` limpia; no hicieron falta listas de correcciones de forma
Alcance: `sucio 0 / encargo igual`
Regresión: no tocó código
Subagentes: 10 lectores de escritura (u01 a u10), claude-opus-5-6, high; cuenta acumulada 11
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: FE-01 (`WebFetch` entrega un extracto hecho por otro modelo, no el texto de la página)
Intervenciones humanas: ninguna
Dudas: las que declararon los lectores se deciden en T4 contra la página; ninguna bloquea
dato: fin 2026-12-23T07:16:29-03:00

### FASE T2: segunda lectura y arbitraje

dato: inicio 2026-12-23T07:16:29-03:00
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y más coincidencias que diferencias
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 208 | difieren 2 | sin segunda 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh sin_final`
esperado: sin finalStir 0 / rc 0
obtenido: sin finalStir 0 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y difieren 2 o menos
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 210 | difieren 0 | sin segunda 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar primera`
esperado: rc 0 y 0 con problemas
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 14 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: `50_guiones.sh cuenta b` = `archivos 10`; `50_guiones.sh difieren` = u07 pearl-button, u09 prince-of-wales
dato: `50_guiones.sh aplicar 1` = `lista 1 | aplicadas 4 | no 0 | dudas 0 | archivos 2 / rc 0`
dato: arbitraje con un lector que no supo qué difería; la columna «página» de `50_arbitrajes.md` se escribió antes de abrir el detalle
Estado: completada
Commits: ninguno
Cambios sustantivos: `50_b_u01.json` a `50_b_u10.json`; `50_arbitrajes.md`; lista 1. Pearl Button toma los 50 ml de limonada con gas que da la página (la primera lectura los dio por ausentes); en Prince of Wales la segunda lectura pasa de `cube` a `unit`
Verificación: 208 coincidencias y 2 diferencias antes del arbitraje, 210 y 0 después; toda segunda lectura dice `finalStir`; `revisar primera` sigue con 0 problemas
Alcance: `sucio 0 / encargo igual`
Regresión: no tocó código
Subagentes: 10 lectores de escritura (u01 a u10) y 1 de lectura para el arbitraje, claude-opus-5-6, high; cuenta acumulada 22
Bugs: ninguno
Decisiones autónomas: en Prince of Wales la página dice «1 cube» y la segunda lectura lo copió; en la app `cube` es el terrón de azúcar y cinco de seis recetas del catálogo no usan `cube` para la piña en trozos, así que se alineó la segunda a `unit`. Alternativa descartada: cargar `cube` en la primera, que la app mostraría como «1 terrón» de piña. Reversible con otra lista
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna nueva
Intervenciones humanas: ninguna
Dudas: ninguna
dato: corrección (EP-01): donde «Decisiones autónomas» dice «cinco de seis recetas», lo medido con `grep` es que ninguna de las seis recetas del catálogo con piña en trozos usa `cube`; cuatro usan `unit`, una `slice` y una `wedge`
dato: fin 2026-12-23T07:23:50-03:00

### FASE T3: consolidación y expediente de la auditoría

dato: inicio 2026-12-23T07:23:50-03:00
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0 / resumen consolidar | candidatas más dudas igual a recetas
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 14 | salen con la barra 15
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh dossier unidades`
esperado: unidades 10 | recetas 210 | indice 830 / control: dos recetas / rc 0
obtenido: unidades 10 | recetas 210 | indice 830 / control u03 scofflaw specs.0.ingredients.0 ; u07 cachaca-sour specs.0.glassId y specs.0.glass / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: `50_dudas.md` dice «Ninguna.»: no hubo correcciones de forma
Estado: completada
Commits: ninguno
Cambios sustantivos: `50_candidatas.json`, `50_ingredientes_nuevos.json`, `50_validacion.md`, `50_dudas.md`, `50_nombres.md`, `50_c_u01.md` a `50_c_u10.md` y `50_indice.md`, por los guiones
Verificación: 210 candidatas más 0 dudas = 210 recetas; un `50_c_u<nn>.md` por cada una de las diez unidades; índice de 830 filas (620 y 210); dos controles plantados en los documentos, no en los datos
Alcance: `sucio 0 / encargo igual`
Regresión: no tocó código
Subagentes: 0 (sin subagentes); cuenta acumulada 22
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: ninguna
dato: fin 2026-12-23T07:24:14-03:00

### FASE T4: tercera lectura, auditoría y correcciones

dato: inicio 2026-12-23T07:24:14-03:00
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh aplicar 2`
esperado: lista 2 | aplicadas: las que dicen aplicar | no | dudas | archivos / rc 0
obtenido: lista 2 | aplicadas 121 | no 18 | dudas 12 | archivos 12 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0, candidatas más dudas igual a recetas y 210 candidatas
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 209 | con dudas 1 | ingredientes nuevos 14 | salen con la barra 15
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh aplicar 3`
esperado: lista 3 | aplicadas 3 | no 0 | dudas 0 | archivos 2 / rc 0
obtenido: lista 3 | aplicadas 3 | no 0 | dudas 0 | archivos 2 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0, recetas 210, candidatas 210 y con dudas 0
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 14 | salen con la barra 15
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: retornos: conjunto 83 hallazgos en 830 filas; u01 3, u02 5, u03 5, u04 7, u05 3, u06 6, u07 8, u08 4, u09 7, u10 5; cada lector de unidad leyó 21 páginas y revisó 21 recetas
dato: control positivo: scofflaw `specs.0.ingredients.0` apareció en u03 como grave; cachaca-sour `glassId` y `glass` aparecieron en u07. Las tres filas se descontaron
dato: hallazgos reales 133: graves 0, medios 28, menores 105. Decisión: 104 aplicados, 18 descartados, 11 como duda. La lista 2 tiene además 19 filas propias (18 de aplicar y 1 duda) que completan hallazgos agrupados o los llevan de la nota al dato, y junta en una fila las dos que piden el origen de The Business
dato: confirmación (paso 3): ningún hallazgo cambia una cantidad, una unidad, el método ni un ingrediente. El único que toca líneas es el de Oaxacanite y no trae valor, porque el vocabulario no tiene piel de pomelo: va como duda. No se lanzaron lectores de confirmación
dato: vaso frío con hielo: medido en el catálogo, 64 specs con hielo llevan `chilledGlass`, así que se aplicó donde la página lo pide
dato: lectura completa de `50_validacion.md`: nada raro. El aviso de orden de Pisco Bell Ringer es solo de orden (el licor de damasco que enjuaga la copa va primero en la página): las seis cantidades calzan
Estado: completada
Commits: ninguno
Cambios sustantivos: listas 2 y 3 aplicadas a las lecturas; `50_candidatas.json` y los documentos de la consolidación, reescritos
Verificación: los dos controles plantados aparecieron; las 133 decisiones están escritas en `50_correcciones_2.json`; consolidación final con 210 candidatas más 0 dudas = 210 recetas, igual que en T3
Alcance: `sucio 0 / encargo igual`
Regresión: no tocó código
Subagentes: 10 lectores de unidad y 1 del conjunto, de lectura, claude-opus-5-6, high; cuenta acumulada 33
Bugs: `finalStir` en Passion Fruit Caipirinha dejó la receta en dudas, porque el catálogo solo lo admite si algo completa el vaso; resuelto en el primer intento con la lista 3, que lleva el revuelto a la nota
Decisiones autónomas: (1) parentescos que la página no declara: se aplicaron donde la estructura es la de una receta del catálogo con un cambio o una receta casi igual ya lo declara; alternativa descartada, dejar solo los declarados. (2) Champino, The Lone Ranger y You've Got Mail toman la familia de su receta gemela del catálogo; alternativa descartada, la de la primera lectura. (3) El enfriado pasa a `chilledGlass` y no a la nota. Las tres se revierten con otra lista
Errores propios: EP-02
Defectos del encargo: ninguno
Fricciones de entorno: ninguna nueva
Intervenciones humanas: ninguna
Dudas: nueve recetas casi iguales a otra; piel de pomelo de Oaxacanite; familia de Blood and Sand; origen de Mexican Tricycle
dato: fin 2026-12-23T07:31:26-03:00

### FASE R: auditoría y reparación

dato: inicio 2026-12-23T07:31:26-03:00

Inventario, escrito antes de auditar:

- R-01: criterio de término de T1: todas las unidades legibles y sin problemas de forma sin atender
- R-02: criterio de término de T2: toda receta con diferencia fue arbitrada o quedó como duda
- R-03: criterio de término de T3: un `50_c_u<nn>.md` por unidad con candidatas y conteos que cuadran
- R-04: criterio de término de T4: todo hallazgo tiene una decisión escrita y la consolidación final cuadra
- R-05: 🔒1, catálogo, datos y código sin cambios
- R-06: 🔒2, nada cambia fuera del expediente y del índice
- R-07: 🔒3, toda candidata pasó la validación y las dos lecturas
- R-08: 🔒4, sin datos personales en el expediente
- R-09: 🔒5, ningún commit de esta corrida se publicó
- R-10: 🔒6, sin atribución a la herramienta
- R-11: 🔒7, encargo y configuración de git sin cambios
- R-12: resumen de `R/31` primera
- R-13: resumen de `R/31` segunda
- R-14: resumen de `R/31` consolidar
- R-15: control plantado de los candados (FASE 0)
- R-16: controles plantados de la tercera lectura (T4)
- R-17: control plantado del panel (parte 3)
- R-18: alcance global
- R-19: regresión completa
- R-20: panel, parte 1
- R-21: panel, parte 2
- R-22: panel, parte 3

medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh contar`
esperado: recetas_a 210 / recetas_b 210 / candidatas 210 / dudas 0
obtenido: recetas_a 210 / recetas_b 210 / candidatas 210 / dudas 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh dossier panel`
esperado: tres líneas parte, una corregidas y una control / rc 0
obtenido: parte 1 recetas 29 web 18 / parte 2 recetas 29 web 18 / parte 3 recetas 30 web 14 / corregidas 87 | muestra 0 / control 747-shot, plantado en la parte 3 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh pruebas`
esperado: pruebas=139 fallas=0 / pruebas=58 fallas=0
obtenido: pruebas=139 fallas=0 / pruebas=58 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh control`
esperado: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
obtenido: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh aplicar 4`
esperado: lista 4 | aplicadas 13 | no 3 | dudas 1 | archivos / rc 0
obtenido: lista 4 | aplicadas 13 | no 3 | dudas 1 | archivos 5 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0, recetas 210, candidatas 210 y con dudas 0
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 14 | salen con la barra 15
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar primera`
esperado: rc 0, recetas 210, con problemas 0 y mal formadas 0
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 14 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh revisar segunda`
esperado: rc 0, coinciden 210, difieren 0 y sin segunda 0
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 210 | difieren 0 | sin segunda 0
dato: retornos del panel: parte 1, 29 revisadas, 18 releídas, 5 hallazgos; parte 2, 29, 18 y 5; parte 3, 30, 14 y 5 (uno es el plantado). Reales 14, todos leves; graves 0
dato: control positivo del panel: 747-shot `specs.0.ingredients.0` apareció en la parte 3 como grave; se descontó. En los datos esa receta lleva `coffee-liqueur`, como la página
dato: «leve» del panel equivale a ADVIERTE. De los 14: 10 reparados en el ciclo 1, 3 descartados con su razón y 1 queda como duda. La lista 4 tiene 13 filas de aplicar: 10 de hallazgos y 3 de casos iguales que aparecieron al medir (Cobble Hill, Stone Fence y Amalfi Spritz). No hizo falta un ciclo 2
dato: medido en el catálogo para decidir: pepino, 5 de 5 líneas con rol `texture`; colección low-abv, 93 de 101 con ese perfil; familia Champagne Cocktail, ninguna con perfil `fizz`; Spritz y Cynar Spritz, base bitter con el espumante en rol `base`
dato: corrección (EP-03): en la fila de Stone Fence de `50_correcciones_4.json`, `pagina` dice «chilled pint glass»: no es una cita, es una paráfrasis de lo que anotó la primera lectura y confirmó la tercera. El cambio solo quita de la nota lo que ya es un paso

| id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación |
|---|---|---|---|---|---|---|---|---|
| R-01 | T1: diez unidades legibles y sin problemas de forma | `revisar primera` | 10 unidades, 0 problemas | 10 y 0 | ninguna | ninguna | docs(log) | repetida tras la lista 4: igual |
| R-02 | T2: toda diferencia arbitrada | `revisar segunda` | 0 difieren | 210 coinciden, 0 difieren | ninguna | ninguna | docs(log) | repetida tras la lista 4: igual |
| R-03 | T3: un documento por unidad y conteos que cuadran | `dossier unidades`, `contar` | 10 unidades, 210 recetas | 10 y 210 | ninguna | ninguna | docs(log) | `contar`: 210, 210, 210 y 0 |
| R-04 | T4: todo hallazgo con decisión y consolidación que cuadra | `aplicar 2`, `aplicar 3`, `revisar consolidar` | 210 candidatas más dudas | 210 y 0 | ninguna | ninguna | docs(log) | consolidación tras la lista 4: igual |
| R-05 | 🔒1 | `control` | cinco `igual` y `sucio 0` | eso mismo | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-06 | 🔒2 | `control` | 0 y 0 | 0 y 0 | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-07 | 🔒3 | `revisar consolidar`, última corrida | rc 0, 210 recetas, candidatas más dudas 210 | rc 0, 210, 210 más 0 | ninguna | ninguna | docs(log) | es la corrida posterior a la lista 4 |
| R-08 | 🔒4 | `control` | rc 1 y rc 1 | rc 1 y rc 1 | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-09 | 🔒5 | `control` | publicados 0 | 0 | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-10 | 🔒6 | `control` | 0 0 | 0 0 | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-11 | 🔒7 | `control` | igual, igual | igual, igual | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-12 | Resumen de primera | `contar` | recetas_a 210 | 210 | ninguna | ninguna | docs(log) | sí |
| R-13 | Resumen de segunda | `contar` | recetas_b 210 | 210 | ninguna | ninguna | docs(log) | sí |
| R-14 | Resumen de consolidar | `contar` | 210 y 0 | 210 y 0 | ninguna | ninguna | docs(log) | sí |
| R-15 | Control plantado de los candados | `plantados` (FASE 0) | los cinco se detectan | los cinco | ninguna | ninguna | docs(log) | no aplica |
| R-16 | Controles plantados de la tercera lectura | retornos de u03 y u07 | dos recetas | dos recetas | ninguna | ninguna | docs(log) | no aplica |
| R-17 | Control plantado del panel | retorno de la parte 3 | un grave en 747-shot | un grave en 747-shot | ninguna | ninguna | docs(log) | no aplica |
| R-18 | Alcance global | `control` | fuera 0, sucio 0, encargo igual | eso mismo | ninguna | ninguna | docs(log) | se repite en Cierre |
| R-19 | Regresión completa | `pruebas` | 139 y 58, 0 fallas | 139 y 58, 0 fallas | ninguna | ninguna | docs(log) | no aplica: no se tocó código |
| R-20 | Panel, parte 1 | subagente | sin graves | 5 leves | ADVIERTE | filas R-23 a R-27 | docs(log) | ver sus filas |
| R-21 | Panel, parte 2 | subagente | sin graves | 5 leves | ADVIERTE | filas R-28 a R-32 | docs(log) | ver sus filas |
| R-22 | Panel, parte 3 | subagente | solo el grave plantado | el plantado y 4 leves | ADVIERTE | filas R-33 a R-36 | docs(log) | ver sus filas |
| R-23 | moonwalk-cocktail: un paso pide integrar y la nota dice que no | pasos de la app | sin contradicción | la app agrega el paso siempre | ADVIERTE | reparada en la nota, que dice que ese paso no se hace; el paso sigue (duda) | docs(log) | consolidación, 0 problemas |
| R-24 | venetian-spritz: roles y base | catálogo | como sus gemelas | igual que Spritz y Cynar Spritz | ADVIERTE | descartada | docs(log) | no aplica |
| R-25 | prince-of-wales: falta el colado fino | página | nota que lo diga | faltaba | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-26 | the-lone-ranger: perfil de la familia anterior | catálogo | como Mexican 55 | llevaba `fizz` | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-27 | old-maid: una ramita o varias | página | cita literal | solo un extracto | ADVIERTE | descartada | docs(log) | no aplica |
| R-28 | passion-fruit-margarita: falta el colado fino | página | nota que lo diga | faltaba | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-29 | passion-fruit-caipirinha: el revuelto está solo en la nota | pasos de la app | un paso | la app no lo tiene | ADVIERTE | abierta, como duda | docs(log) | no aplica |
| R-30 | spanish-coffee: origen classic | regla de lectura | classic sin creador identificado | classic | ADVIERTE | descartada | docs(log) | no aplica |
| R-31 | roman-highball: colección low-abv sin ese perfil | catálogo | con el perfil | faltaba | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-32 | archangel: rol del pepino | catálogo | texture | modifier | ADVIERTE | reparada, y también Cobble Hill | docs(log) | consolidación, 0 problemas |
| R-33 | michelada: el garnish se repite en dos pasos | pasos de la app | texto que sirva en los dos | mandaba exprimir antes de servir | ADVIERTE | reparada | docs(log) | pasos leídos: bien |
| R-34 | michelada: la nota repite el vaso frío | pasos de la app | una sola vez | dos | ADVIERTE | reparada, y también Stone Fence y Amalfi Spritz | docs(log) | consolidación, 0 problemas |
| R-35 | champino: rol del espumante | catálogo | como Negroni Sbagliato | base | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-36 | valencia-cocktail-no-2: falta el año | texto de origen | 1930 | faltaba | ADVIERTE | reparada | docs(log) | consolidación, 0 problemas |
| R-37 | vaso frío en seis recetas con hielo de Difford's que no lo llevan (high-king, papa-ghirardelli, extradition, doheny-pisco-punch, youve-got-mail, cherry-bomb-no-1) | sin medir: el panel no abrió esas páginas para eso | lo que pida la página | tres de ellas señaladas como sin comprobar | ADVIERTE | abierta, como duda | docs(log) | no aplica |

Veredicto global: APROBADO CON ADVERTENCIAS. BLOQUEA 0, REPARA 0, ADVIERTE 15 (R-23 a R-37): 10 reparadas, 3 descartadas y 2 abiertas (R-29 y R-37)

Estado: completada
Commits: ninguno
Cambios sustantivos: `50_r_panel_1.md` a `50_r_panel_3.md`; lista 4 aplicada, solo notas, perfiles, roles, un garnish y un año; ninguna cantidad, unidad, ingrediente ni método
Verificación: conteos re-derivados por otra vía, invariantes, regresión, control plantado del panel y las tres revisiones de `R/31` repetidas después de la reparación
Alcance: `fuera de alcance 0`, `sucio 0`, `encargo igual`
Regresión: `pruebas=139 fallas=0` y `pruebas=58 fallas=0`, igual que en FASE 0
Subagentes: 3 auditores de lectura, claude-opus-5-6, high; cuenta acumulada 36
Bugs: ninguno
Decisiones autónomas: reparar también tres casos iguales que el panel no nombró; alternativa descartada, dejarlos distintos de sus gemelos. Reversible con otra lista
Errores propios: EP-03
Defectos del encargo: ninguno
Fricciones de entorno: FE-01, otra vez: varias páginas llegaron resumidas y no literales
Intervenciones humanas: ninguna
Dudas: los pasos de Passion Fruit Caipirinha y Moonwalk en la app; el vaso frío de seis recetas
dato: fin 2026-12-23T07:34:53-03:00

## Cierre

medir: `bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh control`
esperado: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
obtenido: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1

1. **Resumen de la sesión:** 210 recetas nuevas en diez unidades (202 de Difford's, 7 de Punch y 1 de VinePair; ninguna de la IBA) y 14 ingredientes nuevos. Las dos primeras lecturas coincidieron en 208 y las otras 2 se arbitraron. La tercera lectura abrió las 210 páginas. Quedan 210 candidatas y 0 recetas en dudas. Nada se cargó en el catálogo.
2. **Inventario de commits:** ninguno en `99ac542..HEAD` antes de `docs(log)`. El único commit de la corrida es `docs(log): recetario_ola_3`, sin publicar.
3. **Tabla de auditoría:** la de FASE R, con 37 filas; veredicto APROBADO CON ADVERTENCIAS.
4. **Verificación de invariantes:**
   - 🔒1: PASA. `catalogo`, `data`, `R`, `utiles` y `js` iguales; `sucio 0`
   - 🔒2: PASA. `fuera de alcance 0`; `sucio 0`
   - 🔒3: PASA. Última `revisar consolidar`: rc 0, 210 recetas, 210 candidatas y 0 dudas
   - 🔒4: PASA. `rut rc 1` y `personal rc 1`, en FASE R y en este cierre
   - 🔒5: PASA. `publicados 0`
   - 🔒6: PASA. `atribucion 0 0`
   - 🔒7: PASA. `encargo igual` y `config igual`
5. **Decisiones del usuario registradas:** ninguna durante la corrida. Rigen las del encargo, R1 a R21.
6. **Estado de cifras/datos críticos:** las cantidades de las 210 recetas coinciden en las dos lecturas. En toda la corrida se tocaron dos cifras o unidades, las dos en el arbitraje de T2: la limonada con gas de Pearl Button (50 ml, que la primera lectura dio por ausente) y la unidad de la piña de Prince of Wales en la segunda lectura. Las listas 2, 3 y 4 no tocan cantidades, unidades, ingredientes ni métodos.
7. **Dudas y pendientes consolidados:** catorce.

- duda: Champino lleva lo mismo que Negroni Sbagliato y en las mismas cantidades; cambian la copa y el hielo. ¿Se carga?
- duda: The Lone Ranger es casi igual a Mexican 55. ¿Se carga?
- duda: El Burro es casi igual a Mexican Mule. ¿Se carga?
- duda: Bennett Cocktail es casi igual a Gimlet, con amargo y gin Old Tom. ¿Se carga?
- duda: Apple Blossom Cocktail es casi igual a Star. ¿Se carga?
- duda: Juliet & Romeo es casi igual a Eastside Gimlet. ¿Se carga?
- duda: Old Maid es casi igual a Juliet & Romeo y a Eastside Gimlet. ¿Se carga?
- duda: Left Hand es casi igual a Boulevardier, con amargo de cacao. ¿Se carga?
- duda: East Indian es casi igual a Coronation. ¿Se carga?
- duda: Oaxacanite agita una piel de pomelo con el resto y el vocabulario no la tiene como ingrediente. ¿Se crea, o basta la nota?
- duda: Mexican Tricycle deriva de Bicicletta solo a través del Broken Bike, que no está en el catálogo. ¿Se deja el parentesco?
- duda: Blood and Sand está como Manhattan; Velasco and Sand, la misma con mezcal, es Daisy, pero no lleva cítrico ácido. ¿Cuál de las dos familias?
- duda: la app no tiene un paso para revolver al final sin algo que complete el vaso (Passion Fruit Caipirinha) y agrega «Integra con suavidad» en todo trago armado en el vaso (Moonwalk Cocktail). Lo dice la nota. ¿Se cambia `buildSteps`?
- duda: High King, Papa Ghirardelli, Extradition, Doheny Pisco Punch, You've Got Mail y Cherry Bomb No. 1 van con hielo y sin vaso frío, a diferencia de las demás de Difford's. ¿Su página lo pide?

8. **Registro de errores:**

| id | origen | tipo | fase | cita | que_ocurrio | que_debio_decir | costo | escapo_a | patron | gatillo | regla_propuesta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EP-01 | ejecucion | cifra_sin_medir | T2 | «cinco de seis recetas» | escribí un conteo sin medirlo | ninguna de las seis usa `cube` | ninguno | no_aplica | otro | citar el catálogo de memoria | medir con `grep` antes de escribir un conteo |
| EP-02 | ejecucion | otro | T4 | «finalStir sin nada que complete el vaso» | agregué `finalStir` a Passion Fruit Caipirinha sin mirar la regla del catálogo, y la receta cayó en dudas | el revuelto en la nota | llamadas_extra 2 | no_aplica | otro | llevar a un campo lo que dice la página | leer la validación del campo antes de agregarlo |
| EP-03 | ejecucion | otro | R | «chilled pint glass» | puse como cita de la página una paráfrasis | «vaso de pinta enfriado antes», según las lecturas | ninguno | no_aplica | otro | completar `pagina` de memoria | copiar `pagina` de una lectura o decir que es paráfrasis |
| FE-01 | entorno | extracto_no_literal | T1 | «WebFetch entrega un extracto» | la herramienta entrega un resumen de otro modelo, no el texto de la página | no_aplica | ninguno | no_aplica | otro | páginas largas | pedir la frase literal en el dato en disputa |

   - Reglas que costaron más de una llamada: la doble lectura (sí evitó un riesgo: una bebida que faltaba en Pearl Button); la tercera lectura (sí: 133 hallazgos, casi todos de pasos, vaso frío y clasificación); los controles plantados (sí: sin ellos, «0 graves» no se podría afirmar); el panel (sí: 10 arreglos menores y una contradicción entre un paso y su nota).
9. **Notas para el revisor:** Passion Fruit Caipirinha: la página machaca en otro vaso y traspasa, mientras la app machaca en el highball (`strain: false` lo resolvería; no se aplicó). El jerez Pedro Ximénez va sin `balanceClass`, como manda la tabla del encargo. Flutter es Martini de tequila y no está en `martini-specs`, como 4 de 42 del catálogo. Cobble Hill, Stone Fence, Amalfi Spritz, Valencia No. 2 y Enzo están en el mismo caso que alguna receta reparada: las tres primeras se igualaron; Valencia No. 2 y Enzo siguen en la colección low-abv sin ese perfil, como 8 de 101 del catálogo.
10. **Estado de cierre:** cuatro tareas completadas; árbol con archivos nuevos solo en el expediente; el hash de `docs(log)` va en el reporte.
11. **Calidad del encargo:** 0 defectos. Todos los esperados medibles calzaron.
12. **Fricciones de entorno:** FE-01.
13. **Intervenciones y tiempos:** inicio 2026-12-23T06:52:20-03:00; el fin y la duración están en la ficha; suma de las fases, 2550 segundos (35, 46, 1365, 441, 24, 432 y 207), 43 minutos; una compactación de contexto, en T4; sin pausas.

- intervencion: diálogos de FASE −1 atendidos por Tomás (conteo no observable)
medir: `Rscript --no-init-file "$HERRAMIENTAS_DEV_PATH/encargos_autonomos/98_indexar_encargos.R" --repo=. --validar=50_documentacion/encargos/202612/20261223_recetario_ola_3/50_log.md; echo "rc $?"`
esperado: valida 50_documentacion/encargos/202612/20261223_recetario_ola_3 / rc 0
obtenido: invalida 50_documentacion/encargos/202612/20261223_recetario_ola_3: fase_r.advierte /   - fase_r.advierte: '15' distinto de la tabla de FASE R (18) / rc 1
dato: corrección: la tabla de FASE R tiene 18 filas ADVIERTE: las 3 de las partes del panel (R-20 a R-22) y los 15 hallazgos (R-23 a R-37). El veredicto de FASE R contó solo los hallazgos; la ficha y el J pasan a 18, como la tabla
dato: precisión de la duda del vaso frío: las seis se comparan con las demás recetas con hielo de Difford's; Pearl Button tampoco lo lleva, y ahí el panel confirmó que su página no lo pide
medir: `Rscript --no-init-file "$HERRAMIENTAS_DEV_PATH/encargos_autonomos/98_indexar_encargos.R" --repo=. --validar=50_documentacion/encargos/202612/20261223_recetario_ola_3/50_log.md; echo "rc $?"`
esperado: valida 50_documentacion/encargos/202612/20261223_recetario_ola_3 / rc 0
obtenido: valida 50_documentacion/encargos/202612/20261223_recetario_ola_3 / rc 0
dato: `50_guiones.sh privacidad`, última comprobación: `rut rc 1 / personal rc 1`
dato: `50_guiones.sh verificar_log`: primera línea `---`; termina en salto 1; `^### FASE` 7; `esperado:` 32 y `obtenido:` 32; `^## J` 1; sin_medir 0. Sin faltantes
