---
expediente: 50_documentacion/encargos/202612/20261222_recetario_ola_2
repo: barra_autor
protocolo: "v1.18"
encargo_md5: "79a2c004375043be00622f0d6c7e1a8f"
origen: ninguno
inicio: 2026-12-22T15:19:41-03:00
fin: 2026-12-22T17:46:26-03:00
hash_inicial: "f0528f3"
hash_final: "f0528f3"
auditoria_redaccion: {nivel: 3, puntaje: 4, rondas: 1, bloquea: 0, corregir: 21, menor: 16, menor_abiertos: 0, completa: "si"}
resultado_meta: cumplida
tareas: {completadas: 4, congeladas: 0, no_ejecutadas: 0}
fase_r: {veredicto: "APROBADO CON ADVERTENCIAS", bloquea: 0, repara: 0, advierte: 15, reparados: 0}
invariantes: {pasa: 7, total: 7}
errores_por_origen: {ejecucion: 3, encargo: 1, protocolo: 0, entorno: 1}
dudas_abiertas: 9
intervenciones_humanas: 2
compactaciones_contexto: {n: 1, fases: [T4]}
subagentes: {opus: 39, intermedios: 0}
ejecucion: {celda: C-REV, modelo: claude-opus-5-6, esfuerzo: high, orquestacion: secuencial}
tiempos: {estimacion_min: "sin_base", duracion_min: 147, espera_humana_min: "no_medible", duracion_activa_min: "no_medible", desvio_estimacion: "no_medible"}
push: "no"
---

# Log: recetario_ola_2

- Meta: reunir unas doscientas recetas nuevas de fuentes reconocidas, leídas tres veces, con sus pasos revisados y los errores corregidos, listas para cargar; nada se carga en el catálogo
- Fecha: 2026-12-22
- Repo y rama: barra_autor, main
- EXPEDIENTE: 50_documentacion/encargos/202612/20261222_recetario_ola_2
- ORIGEN: ninguno
- ENTORNO: Claude Code en la máquina con macOS de Tomás, lanzado en la raíz de barra_autor
- EJECUCIÓN: celda C-REV; modelo claude-opus-5-6; esfuerzo high; orquestación secuencial; subagentes tope 10 simultáneos (3 o menos que escriben), total 47; orquestación real: secuencial, con subagentes en segundo plano
- ESTIMACIÓN: sin base (n < 5)
- AUDITORÍA DE REDACCIÓN: nivel 3 (puntaje 4: C1, C6, C7); rondas 1; BLOQUEA 0, CORREGIR 21, MENOR 16; abiertos 0
- Plan de concurrencia: en T1 y T2, hasta 3 a la vez, que escriben; en T4 y FASE R, hasta 10 a la vez, que solo leen; las tareas, en serie
- Topes: 3 intentos por bug; 2 ciclos de reparación en FASE R; 1 reintento por comando, página o subagente; 47 subagentes, 3 de ellos reservados para FASE R
- **Grafo:** T2 requiere T1; T3 requiere T2; T4 requiere T3

## J. Juicio

- Meta y resultado: reunir unas doscientas recetas nuevas, leídas tres veces, con sus pasos revisados y los errores corregidos → cumplida, con 210 candidatas.
- Estado por tarea: T1 completada (210 recetas, 10 unidades) · T2 completada (207 coincidencias y 3 arbitradas) · T3 completada (210 candidatas, 0 en dudas) · T4 completada (86 hallazgos: 69 aplicados, 4 descartados, 13 en duda).
- Commits: 0 en f0528f3..f0528f3, de los cuales 0 fix(auditoria).
- Auditoría (FASE R): APROBADO CON ADVERTENCIAS; hallazgos B/R/A = 0/0/15; reparados 5; abiertos 4 (P-03, P-04, P-10, R-22).
- Auditoría de redacción: nivel 3 (puntaje 4); rondas 1; BLOQUEA/CORREGIR/MENOR = 0/21/16; MENOR abiertos 0.
- Invariantes: 7/7 PASA; FALLA: ninguno.
- Cifras críticas: intactas en el catálogo (control igual en las cinco carpetas); en las candidatas, el arbitraje cambió una cantidad cargada, el limón de horsefeather, de 5 a 15 ml.
- Decisiones autónomas de mayor riesgo: anotar en la nota de la spec los pasos que la app no sabe mostrar (alternativa, dejarlos en duda); servir sin hielo cuatro licuados (alternativa, dejar el hielo picado de la primera lectura); extender dos avisos del panel a recetas con el mismo caso (alternativa, corregir solo las señaladas).
- Desviaciones respecto del encargo: comandos de solo lectura fuera de la lista y un `cd` (EP-02); dos lectores abrieron archivos de más (DE-01). Sin efecto en los datos.
- Calidad del encargo: 1 defecto (texto_instalado_impreciso); escapo_a: no_detectable.
- Dudas abiertas: 9; las 3 más bloqueantes: ¿se renombra `water` a «Agua» antes de cargar los tres tragos calientes?; ¿se agregan a la app los pasos de revolver después del gas, precalentar y colar un licuado?; ¿se cargan las nueve recetas casi iguales a otra?
- Errores propios: 3 registrados; costaron más de un turno EP-01 y EP-03, que se corrigieron en la lista siguiente.
- Qué debe verificar el revisor por sí mismo: la lista 3, que ningún lector vio después de aplicada, y los pasos de los tres tragos con agua hirviendo.
- No publicado / queda al usuario: el push de main y la carga de las candidatas, que hace la sesión redactora.
- Ejecución: celda C-REV; modelo claude-opus-5-6; esfuerzo high; orquestación secuencial; subagentes 39 (Opus 39 de 47 declarados; intermedios 0); estimado sin base; duración 02:26 (ficha; activa no_medible); compactaciones de contexto 1.

## Registro por fase

### FASE −1: permisos ejercidos

dato: inicio 2026-12-22T15:19:41-03:00
dato: paso 1, testigo: esperado raiz_ok; obtenido raiz_ok
dato: paso 2, escribir, editar y leer anexos/50_permisos.txt: la última lectura da `permisos ejercidos`
dato: paso 3, cuenta a: esperado archivos 0; obtenido archivos 0. medir.R sobre el testigo: rc 0, coincide si, obtenido 1
dato: paso 4, indexador --validar: fichas 3, válidas 2, inválidas 1 (20261014_ilustraciones_almanaque: invariantes), rc 1, dentro de lo admitido. --resumen: rc 0. --repo del temporal --escribir: rc 2 (no es un repositorio git), nada escrito
dato: paso 5, git add --dry-run: `add` de anexos/50_permisos.txt. git commit --dry-run: rc 1, ningún commit
dato: paso 6, H4: `busqueda si`; ingredientes con cantidad: iba-world.com 3, diffordsguide.com 5, punchdrink.com 7, vinepair.com 3. Las cuatro fuentes se pueden leer

Estado: completada
Commits: ninguno
Cambios sustantivos: anexos/50_permisos.txt y anexos/50_permiso_subagente.txt, pruebas de permisos
Verificación: los seis pasos dieron lo esperado (datos de arriba)
Alcance: solo se escribió en anexos y en el temporal; git status muestra únicamente esos dos archivos nuevos
Regresión: no tocó código
Subagentes: 1 testigo (escritura, claude-opus-5-6, high); acumulado 1
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: diálogos de permisos atendidos por Tomás (conteo no observable)
Dudas: ninguna
dato: fin 2026-12-22T15:20:15-03:00

### FASE 0: log, punto de retorno e hipótesis

dato: inicio 2026-12-22T15:20:15-03:00
dato: lecturas previas al testigo, solo lectura: los once insumos de anexos (50_guiones.sh, 50_aplicar.R, 50_dossier.mjs, 50_unidades.md, los seis mensajes 50_prompt_*.md y 50_0_entorno_esperado.txt), CLAUDE.md (cargado por la herramienta al abrir) y comandos ls, git status y git log
dato: guion datos: P f0528f3; origin_main c0326eb; encargo_md5 79a2c004375043be00622f0d6c7e1a8f; config f9fa123555c0016625da286d190ed2e2
dato: al abrir la sesión HEAD era 8611afa; P incluye además f0528f3, un commit de Tomás fechado 15:19:41, el mismo segundo del inicio, que agrega una línea a CLAUDE.md (cómo entregar encargos) y nada más. No toca premisas, candados ni insumos de lectura; se toma como punto de retorno. main está 3 commits delante de origin/main
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh estado`
esperado: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / js igual / kit 0
obtenido: repo barra_autor / rama main / encargo 1 / merge 1 / stash 0 / sucio 0 / catalogo igual / data igual / R igual / utiles igual / js igual / kit 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh entorno`
esperado: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
obtenido: sonda rc 0 / comparadas: 9 | difieren: 0 / claude_minimo si / paquetes 2
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh pruebas`
esperado: pruebas=122 fallas=0 / pruebas=54 fallas=0
obtenido: pruebas=122 fallas=0 / pruebas=54 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh plantados`
esperado: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
obtenido: ajeno 1 / rut 1 / personal 1 / atribucion 1 / huella distinto
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar preparar`
esperado: rc 0 / resumen preparar | excluidos 417 | ingredientes 175 | por confirmar 0 | pedidos 0
obtenido: rc 0 / resumen preparar | excluidos 417 | ingredientes 175 | por confirmar 0 | pedidos 0

Estado: completada
Commits: ninguno
Cambios sustantivos: log creado; anexos/50_excluidos.txt y anexos/50_vocabulario.md escritos por el guion, para que las lecturas no repitan recetas ni inventen valores
Verificación: H1, H2, H3, los candados plantados y los insumos coinciden con lo esperado (cinco mediciones); H4, en FASE −1
Alcance: sucio 0 y encargo versionado (H1); encargo_md5 79a2c004375043be00622f0d6c7e1a8f
Regresión: pruebas=122 fallas=0 y pruebas=54 fallas=0, contra P
Subagentes: 0 (sin subagentes); acumulado 1
Bugs: ninguno
Decisiones autónomas: tomar f0528f3 como P aunque la sesión se abrió con 8611afa; alternativa descartada, detener: la regla 1 no lo incluye y el commit solo toca CLAUDE.md; reversible
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: diálogos de permisos, si los hubo, atendidos por Tomás (conteo no observable)
Dudas: ninguna
dato: fin 2026-12-22T15:21:09-03:00

### FASE T1: primera lectura

dato: inicio 2026-12-22T15:21:09-03:00
dato: u01 a u06 volvieron con 21 recetas cada una según su retorno (hipótesis hasta medir); sus archivos existen. git status no muestra nada fuera de anexos y del log
dato: pausa por límite de uso: u07 y u08 volvieron sin archivo, cortadas por el límite de 5 horas de la cuenta (renovación 17:10). La hora exacta del corte no se midió; el último archivo escrito es de las 15:32. Se retoma a las 2026-12-22T17:10:23-03:00 con el mismo mensaje (regla 6)
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar primera`
esperado: rc 0 / resumen primera | unidades 10
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 21 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh privacidad`
esperado: rut rc 1 / personal rc 1
obtenido: rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: cuenta a, corrida antes de revisar: archivos 10. Otra vía (grep): 21 recetas en cada unidad, ningún id ni nombre repetido entre unidades; páginas: 200 de Difford's, 8 de Punch, 2 de VinePair, ninguna de la IBA
dato: detalle de la primera corrida (anexos/50_salida_primera_1.txt): solo el resumen, sin recetas con problemas; no hizo falta ninguna lista de correcciones. Los ingredientes propuestos por varias unidades difieren solo en alias; R/31 los une y deja la definición de la unidad menor
dato: supuestos que declararon los lectores y que T2 a T4 tienen que mirar: Rum Cobbler (menta sin cantidad, hielo y proporción del jarabe supuestos); Virgin Mary y Strawberry Daiquiri («grind» de pimienta cargado como unit y como pinch); Screwdriver (50 ml en la lista, 60 ml en un comentario); Death in the Afternoon (la página dice limón y lima); Aku Aku y Banana Daiquiri (licuados en varios pasos); Ti Punch y Treacle No.1 (el orden del hielo va solo en la nota)

Estado: completada
Commits: ninguno
Cambios sustantivos: 210 recetas de primera lectura y 21 ingredientes nuevos propuestos, en anexos; diez pedidos para la segunda lectura
Verificación: revisar primera da rc 0, 10 unidades, 210 recetas y 0 problemas; privacidad sin coincidencias. Criterio de término cumplido: todas las unidades son legibles y no hay problemas de forma sin atender
Alcance: sucio 0; encargo igual (79a2c004375043be00622f0d6c7e1a8f)
Regresión: no tocó código
Subagentes: 12 de primera lectura (escritura, claude-opus-5-6, high): 10 unidades y 2 relanzadas por la pausa; acumulado 13
Bugs: ninguno
Decisiones autónomas: relanzar u07 y u08 con el mismo mensaje tras la pausa, contándolas en el total; alternativa descartada, darlas por perdidas (la regla 6 pide retomar); reversible
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: FE-01 (pausa por límite de uso)
Intervenciones humanas: un mensaje «continue» durante la pausa, sin otra indicación
Dudas: las de los lectores, en el dato de arriba; se resuelven o quedan escritas en T4
dato: fin 2026-12-22T17:23:17-03:00

### FASE T2: segunda lectura y arbitraje

dato: inicio 2026-12-22T17:23:17-03:00
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y más coincidencias que diferencias
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 207 | difieren 3 | sin segunda 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 y difieren 3 o menos
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 210 | difieren 0 | sin segunda 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar primera`
esperado: rc 0 y 0 recetas con problemas
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 21 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: cuenta b, corrida antes de comparar: archivos 10; las diez unidades leyeron 21 de 21. sin segunda 0: no hizo falta la unidad u91
dato: difieren, sin detalle: strawberry-daiquiri (u08), eponine-collins y horsefeather (u09). La columna «página» de anexos/50_arbitrajes.md se escribió antes de abrir anexos/50_salida_segunda_1.txt
dato: aplicar 1 (hora 2026-12-22T17:33, a la terminal): lista 1 | aplicadas 5 | no 0 | dudas 0 | archivos 3, rc 0

Estado: completada
Commits: ninguno
Cambios sustantivos: segunda lectura de 210 recetas; tres arbitrajes: jarabe de Eponine Collins (15 ml, acertó la primera), limón de Horsefeather (un chorro, acertó la segunda; de 5 a 15 ml) y pimienta de Strawberry Daiquiri (misma cifra, unidad anotada como pizca)
Verificación: segunda pasa de 207 coincidencias y 3 diferencias a 210 y 0; primera sigue en 0 problemas. Criterio de término cumplido: toda diferencia fue arbitrada
Alcance: sucio 0; encargo igual (79a2c004375043be00622f0d6c7e1a8f)
Regresión: no tocó código
Subagentes: 10 de segunda lectura (escritura) y 1 de arbitraje (lectura), claude-opus-5-6, high; acumulado 24
Bugs: ninguno
Decisiones autónomas: anotar «grind» como pizca y no como unidad; alternativa descartada, `unit` (la app diría «2 unidades de pimienta»); reversible. No lanzar el tercer lector para el limón de Horsefeather: el árbitro, que preguntó por la línea, ya confirmó una cifra (1 squeeze); reversible
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: Virgin Mary lleva la misma pimienta «grind» como `unit` en las dos lecturas; se revisa en T4
dato: fin 2026-12-22T17:33:20-03:00

### FASE T3: consolidación y expediente de la auditoría

dato: inicio 2026-12-22T17:33:20-03:00
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0 / resumen consolidar | candidatas más dudas igual a recetas
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 21 | salen con la barra 20
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh dossier unidades`
esperado: unidades 10 | recetas 210 | indice 606 / control: dos recetas / rc 0
obtenido: unidades 10 | recetas 210 | indice 606 / control u03 champagne-julep specs.0.ingredients.0 ; u07 apple-martini specs.0.glassId y specs.0.glass / rc 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: anexos/50_dudas.md dice «Ninguna»: no hizo falta ninguna corrección de forma. cuenta c: archivos 10
dato: controles plantados solo en los documentos: ingrediente 0 de champagne-julep (u03) y vaso de apple-martini (u07). No se le dicen a ningún lector

Estado: completada
Commits: ninguno
Cambios sustantivos: 210 candidatas consolidadas, 21 ingredientes nuevos y diez expedientes de auditoría con los pasos que arma la app
Verificación: 210 candidatas más 0 dudas igual a 210 recetas; índice 606 = 396 + 210; hay un 50_c por cada una de las 10 unidades. Criterio de término cumplido
Alcance: sucio 0; encargo igual (79a2c004375043be00622f0d6c7e1a8f)
Regresión: no tocó código
Subagentes: 0 (sin subagentes); acumulado 24
Bugs: ninguno
Decisiones autónomas: ninguna
Errores propios: ninguno
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: ninguna
dato: fin 2026-12-22T17:33:47-03:00

### FASE T4: tercera lectura, auditoría y correcciones

dato: inicio 2026-12-22T17:33:47-03:00
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh aplicar 2`
esperado: lista 2 | aplicadas 80 | no 4 | dudas 13 | archivos (los tocados) / rc 0
obtenido: lista 2 | aplicadas 80 | no 4 | dudas 13 | archivos 11 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0, candidatas más dudas igual a 210 y candidatas 210 o más
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 21 | salen con la barra 20
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh alcance`
esperado: sucio 0 / encargo igual
obtenido: sucio 0 / encargo igual
dato: retornos: 11 de 11 lectores. Hallazgos reales 86, sin contar los plantados: 3 graves, 22 medios y 61 menores. Por origen: u01 0, u02 0, u03 4, u04 5, u05 5, u06 7, u07 0, u08 1, u09 2, u10 8 y el conjunto 54
dato: control positivo: los dos datos plantados aparecieron, el ingrediente 0 de champagne-julep (u03) y el vaso de apple-martini (u07); se descontaron
dato: los 3 graves son el agua de hot-toddy, hot-tommy y negus: el Modo Barra muestra «Agua fría» y no la nota de la línea, y las tres van con agua hirviendo. Se dejó escrito en la nota de la spec; el arreglo de fondo es de la app
dato: confirmación: ningún hallazgo cambiaba una cantidad, un ingrediente, el método o el número de líneas. Se lanzó igual un lector para el servicio de cinco licuados: jet-pilot, scorpion y temperance-pina-colada se vierten en vaso frío sin más hielo; nui-nui se completa con hielo picado y queda como estaba; rum-barrel no agrega hielo al servir. Las cantidades de las cinco coinciden con lo cargado
dato: lista 2, 97 filas: 80 aplicadas, 4 descartadas y 13 en duda. De las 80, 68 filas vienen de los lectores (69 hallazgos, porque dos de temperance-pina-colada van en una) y 12 son del orquestador, marcadas en su motivo. En `archivos` cuenta 11: diez primeras lecturas y la segunda de u08
dato: desvíos de lectores, sin escritura: el de u01 corrió un `true` en la shell por error; el de u03 abrió 50_a_u03.json; el de u04, después de comparar, abrió este encargo, 50_prompt_a.md y parte de 50_a_u04.json (supo que había datos plantados; su unidad no tenía ninguno)
dato: 50_validacion.md leído completo (240 líneas). Raro: good-hope-plantation-rum-punch muestra dos líneas iguales de triple sec (son triple sec y curaçao seco en la fuente); jet-pilot, ancient-mariner y yellow-bird muestran dos líneas iguales de ron (dos rones distintos en la fuente, un solo tipo en el vocabulario); rum-barrel lleva 120 ml de ron y su nota lo dice. Ninguna sin alcohol tiene base alcohólica

Estado: completada
Commits: ninguno
Cambios sustantivos: 80 correcciones aplicadas a las lecturas: notas de preparación que faltaban, hielo de servicio de los licuados, origen, parentesco, colecciones y perfiles. La única unidad que cambia es la de la pimienta de strawberry-daiquiri (EP-01), con la misma cifra
Verificación: aplicar 2 da rc 0 con 80, 4 y 13; consolidar sigue en 210 candidatas y 0 dudas. Criterio de término cumplido: los 86 hallazgos tienen decisión escrita en 50_correcciones_2.json
Alcance: sucio 0; encargo igual (79a2c004375043be00622f0d6c7e1a8f)
Regresión: no tocó código
Subagentes: 11 de tercera lectura (10 unidades y el conjunto) y 1 de confirmación, lectura, claude-opus-5-6, high; acumulado 36
Bugs: ninguno
Decisiones autónomas: confirmar los licuados aunque ningún hallazgo lo exigía (alternativa, aplicar con un solo lector); escribir en la nota los revueltos finales que la app no muestra (alternativa, dejarlos como duda); cambiar rum-barrel a servicio sin hielo por el mismo criterio de jet-pilot (alternativa, dejarlo). Las tres, reversibles
Errores propios: EP-01, EP-02
Defectos del encargo: DE-01
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: 13 de la lista 2 (nueve recetas casi repetidas, tres parentescos sin respaldo en la página y el colado de aku-aku) y tres de la app (agua caliente, revolver después del gas, colar un licuado); consolidadas en el cierre
dato: fin 2026-12-22T17:41:37-03:00

### FASE R: auditoría y reparación

dato: inicio 2026-12-22T17:41:37-03:00
dato: inventario, escrito antes de auditar:

- R-01: criterio de término de T1, unidades legibles y sin problemas de forma
- R-02: criterio de término de T2, toda diferencia arbitrada o en duda
- R-03: criterio de término de T3, un 50_c por unidad y conteos que cuadran
- R-04: criterio de término de T4, todo hallazgo con decisión y consolidación que cuadra
- R-05: 🔒1, catálogo, datos y código sin cambios
- R-06: 🔒2, nada cambia fuera del expediente y del índice
- R-07: 🔒3, toda candidata pasó la validación y las dos lecturas
- R-08: 🔒4, sin datos personales en el expediente
- R-09: 🔒5, ningún commit publicado
- R-10: 🔒6, sin atribución a la herramienta
- R-11: 🔒7, el encargo y la configuración de git no cambian
- R-12: resumen `preparar` de R/31
- R-13: resumen `primera` de R/31
- R-14: resumen `segunda` de R/31
- R-15: resumen `consolidar` de R/31
- R-16: control plantado de los candados (FASE 0)
- R-17: control plantado en u03, champagne-julep
- R-18: control plantado en u07, apple-martini
- R-19: control plantado en la parte 3 del panel
- R-20: alcance global
- R-21: panel, parte 1
- R-22: panel, parte 2
- R-23: panel, parte 3
- R-24: regresión completa

medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh contar`
esperado: recetas_a 210 / recetas_b 210 / candidatas 210 / dudas 0
obtenido: recetas_a 210 / recetas_b 210 / candidatas 210 / dudas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh dossier panel`
esperado: tres líneas parte, una corregidas y una control, y rc 0
obtenido: parte 1 recetas 21 web 2 / parte 2 recetas 21 web 2 / parte 3 recetas 22 web 3 / corregidas 63 | muestra 0 / control myrtle-bank-special-rum-punch, plantado en la parte 3 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh control`
esperado: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
obtenido: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh pruebas`
esperado: pruebas=122 fallas=0 / pruebas=54 fallas=0
obtenido: pruebas=122 fallas=0 / pruebas=54 fallas=0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh aplicar 3`
esperado: lista 3 | aplicadas 22 | no 4 | dudas 3 | archivos (los tocados) / rc 0
obtenido: lista 3 | aplicadas 22 | no 4 | dudas 3 | archivos 8 / rc 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar primera`
esperado: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 21 | ingredientes con problemas 0
obtenido: rc 0 / resumen primera | unidades 10 | recetas 210 | con problemas 0 | mal formadas 0 | ingredientes nuevos 21 | ingredientes con problemas 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar segunda`
esperado: rc 0 / resumen segunda | recetas 210 | coinciden 210 | difieren 0 | sin segunda 0
obtenido: rc 0 / resumen segunda | recetas 210 | coinciden 210 | difieren 0 | sin segunda 0
medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh revisar consolidar`
esperado: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 21 | salen con la barra 20
obtenido: rc 0 / resumen consolidar | recetas 210 | candidatas 210 | con dudas 0 | ingredientes nuevos 21 | salen con la barra 20
dato: panel, retornos: parte 1, 21 revisadas, 2 releídas, 7 hallazgos; parte 2, 20 revisadas según el lector (su documento trae 21), 2 releídas, 3 hallazgos; parte 3, 22 revisadas, 3 releídas, 3 hallazgos, uno de ellos el plantado. Reales: 12, todos leves
dato: control positivo del panel: la parte 3 devolvió como grave el ingrediente 0 de myrtle-bank-special-rum-punch (licor de café en vez de ron), que es el dato plantado; se descuenta
dato: negus y hot-toddy: dos lectores dejaron el agua en leve si el Modo Barra muestra la nota de la spec. La muestra: el paso a paso la pone bajo cada paso (app.js, función guidedSteps)
dato: precedentes medidos en el catálogo para los avisos: 64 de 72 recetas con gas llevan el perfil sparkling; 121 de 125 de la colección sours llevan el perfil sour; el pomelo es acid en 13 de 17 líneas
dato: ciclo de reparación 1, lista 3, 29 filas: 22 aplicadas (5 responden a hallazgos del panel y 17 son del orquestador: 14 por el mismo motivo en otras recetas, 2 por la regla del vaso frío, EP-03, y 1 de mock-margarita), 4 descartadas y 3 en duda. Ninguna toca cantidades, unidades, ingredientes ni métodos. No hizo falta un segundo ciclo

| id | afirmación | comando de re-derivación | esperado | obtenido | severidad | acción | commit | re-verificación |
|---|---|---|---|---|---|---|---|---|
| R-01 | T1: unidades legibles y sin problemas de forma | revisar primera | 10 unidades, 0 problemas | 10 unidades, 210 recetas, 0 problemas | ninguna | ninguna | ninguno | tras la lista 3, igual |
| R-02 | T2: toda diferencia arbitrada o en duda | revisar segunda | 0 diferencias | coinciden 210, difieren 0 | ninguna | ninguna | ninguno | tras la lista 3, igual |
| R-03 | T3: un 50_c por unidad y conteos que cuadran | contar; cuenta c en T3 | 210 y 10 archivos | 210 y 10 archivos | ninguna | ninguna | ninguno | contar, igual |
| R-04 | T4: todo hallazgo con decisión y consolidación que cuadra | aplicar 2; revisar consolidar | 80, 4 y 13; 210 candidatas | 80, 4 y 13; 210 candidatas | ninguna | ninguna | ninguno | tras la lista 3, 210 |
| R-05 | 🔒1: catálogo, datos y código sin cambios | control | igual en las cinco, sucio 0 | igual en las cinco, sucio 0 | ninguna | ninguna | ninguno | en FASE L |
| R-06 | 🔒2: nada cambia fuera del expediente y del índice | control | 0 y 0 | 0 y 0 | ninguna | ninguna | ninguno | en FASE L |
| R-07 | 🔒3: toda candidata pasó la validación y las dos lecturas | revisar consolidar | 210 más 0 igual a 210 | 210 más 0 igual a 210 | ninguna | ninguna | ninguno | es la última corrida |
| R-08 | 🔒4: sin datos personales | control | rut rc 1, personal rc 1 | rut rc 1, personal rc 1 | ninguna | ninguna | ninguno | en FASE L |
| R-09 | 🔒5: ningún commit publicado | control | publicados 0 | publicados 0 | ninguna | ninguna | ninguno | en FASE L |
| R-10 | 🔒6: sin atribución a la herramienta | control | 0 0 | 0 0 | ninguna | ninguna | ninguno | en FASE L |
| R-11 | 🔒7: encargo y configuración de git sin cambios | control | igual e igual | igual e igual | ninguna | ninguna | ninguno | en FASE L |
| R-12 | resumen preparar | revisar preparar, en FASE 0 | 417 y 175 | 417 y 175 | ninguna | ninguna | ninguno | no se repite: el catálogo no cambió (R-05) |
| R-13 | resumen primera | contar, recetas_a | 210 | 210 | ninguna | ninguna | ninguno | revisar primera, 210 |
| R-14 | resumen segunda | contar, recetas_b | 210 | 210 | ninguna | ninguna | ninguno | revisar segunda, 210 |
| R-15 | resumen consolidar | contar, candidatas y dudas | 210 y 0 | 210 y 0 | ninguna | ninguna | ninguno | revisar consolidar, 210 y 0 |
| R-16 | los candados detectan un caso malo | plantados, en FASE 0 | 1, 1, 1, 1 y distinto | 1, 1, 1, 1 y distinto | ninguna | ninguna | ninguno | no aplica |
| R-17 | la tercera lectura detecta el plantado de champagne-julep | retorno de u03 | aparece | aparece | ninguna | se descuenta | ninguno | no aplica |
| R-18 | la tercera lectura detecta el plantado de apple-martini | retorno de u07 | aparece | aparece | ninguna | se descuenta | ninguno | no aplica |
| R-19 | el panel detecta el plantado de la parte 3 | retorno de la parte 3 | hallazgo grave | hallazgo grave en myrtle-bank-special-rum-punch | ninguna | se descuenta | ninguno | no aplica |
| R-20 | alcance global | control | fuera de alcance 0, sucio 0 | 0 y 0 | ninguna | ninguna | ninguno | en FASE L |
| R-21 | panel, parte 1 | retorno | sin graves | 7 leves | ADVIERTE | filas P-01 a P-07 | ninguno | revisar consolidar |
| R-22 | panel, parte 2 | retorno | sin graves, 21 revisadas | 3 leves; el lector dice 20 revisadas | ADVIERTE | se registra: puede ser un error de cuenta o una receta sin mirar; no se puede saber cuál | ninguno | no aplica |
| R-23 | panel, parte 3 | retorno | sin graves salvo el plantado | 2 leves más el plantado | ADVIERTE | filas P-11 y P-12 | ninguno | revisar consolidar |
| R-24 | regresión completa | pruebas | 122 y 54, 0 fallas | 122 y 54, 0 fallas | ninguna | ninguna | ninguno | no aplica: no se tocó código |
| P-01 | strawberry-basil-caipirinha: falta enfriar el vaso | regla de 50_prompt_a.md | solo sin hielo | va con cubos | ADVIERTE | descartado | ninguno | no aplica |
| P-02 | strawberry-basil-caipirinha: la nota omite el hielo final | página, releída por el lector | se agrega más hielo | no lo decía | ADVIERTE | reparado | ninguno | lista 3 |
| P-03 | negus: el paso dice «Agua fría» | app.js, guidedSteps | nota visible | nota visible en cada paso | ADVIERTE | duda de la app | ninguno | no aplica |
| P-04 | negus: ningún paso precalienta el vaso | pasos de la app | paso o nota | está en la nota | ADVIERTE | duda de la app | ninguno | no aplica |
| P-05 | maple-bourbon-smash: falta la colección sours | composición | cítrico principal | 7,5 ml de limón | ADVIERTE | descartado | ninguno | no aplica |
| P-06 | prohibition-daisy: falta el perfil sour | conteo del catálogo | lo llevan 121 de 125 | no lo llevaba | ADVIERTE | reparado, con otras 3 | ninguno | lista 3 |
| P-07 | rum-barrel: rol del pomelo | conteo del catálogo | acid en 13 de 17 | acid | ADVIERTE | descartado | ninguno | no aplica |
| P-08 | berry-blast: falta enfriar el vaso | regla de 50_prompt_a.md | solo sin hielo | va con cubos | ADVIERTE | descartado | ninguno | no aplica |
| P-09 | ginger-beer-daiquiri: falta el perfil sparkling | conteo del catálogo | lo llevan 64 de 72 | no lo llevaba | ADVIERTE | reparado, con otras 10 | ninguno | lista 3 |
| P-10 | hot-toddy: el paso dice «Agua fría» | app.js, guidedSteps | nota visible | nota visible en cada paso | ADVIERTE | duda de la app | ninguno | no aplica |
| P-11 | red-grape-caipirinha: la nota omite el hielo final | cita de la página en el panel | se agrega más hielo | no lo decía | ADVIERTE | reparado | ninguno | lista 3 |
| P-12 | keoke-coffee: la nota nombra otro vaso | ficha | un solo vaso | nombraba un vaso toddy | ADVIERTE | reparado, con otras 2 | ninguno | lista 3 |

Veredicto global: APROBADO CON ADVERTENCIAS. BLOQUEA 0, REPARA 0, ADVIERTE 13 (los 12 leves del panel y la cuenta de R-22). De los 12 leves: 5 reparados, 4 descartados con su razón y 3 en duda

Estado: completada
Commits: ninguno
Cambios sustantivos: 22 correcciones de notas, perfiles y vaso frío (lista 3), sin tocar cantidades
Verificación: contar, control, pruebas y las tres corridas de R/31 dan lo esperado; el control plantado del panel apareció
Alcance: fuera de alcance 0, sucio 0, encargo igual (79a2c004375043be00622f0d6c7e1a8f)
Regresión: pruebas=122 fallas=0 y pruebas=54 fallas=0, contra P
Subagentes: 3 del panel (lectura, claude-opus-5-6, high); acumulado 39
Bugs: ninguno
Decisiones autónomas: extender dos avisos del panel a las recetas con el mismo caso (alternativa, corregir solo las señaladas y dejar la clasificación dispareja); reversible
Errores propios: EP-03
Defectos del encargo: ninguno
Fricciones de entorno: ninguna
Intervenciones humanas: ninguna
Dudas: P-03, P-04 y P-10, de la app; la cuenta de R-22
dato: fin 2026-12-22T17:45:02-03:00

## Cierre

medir: `bash 50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/50_guiones.sh control`
esperado: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1
obtenido: catalogo igual / data igual / R igual / utiles igual / js igual / encargo igual / config igual / publicados 0 / fuera de alcance 0 / sucio 0 / atribucion 0 0 / rut rc 1 / personal rc 1

1. **Resumen de la sesión:** 210 recetas nuevas y 21 ingredientes nuevos, listos para cargar, en anexos/50_candidatas.json y anexos/50_ingredientes_nuevos.json. Cada receta tiene dos lecturas independientes de su página que coinciden y una tercera que revisó sus pasos; las 63 corregidas en T4 pasaron además por el panel. Fuentes: 200 de Difford's, 8 de Punch y 2 de VinePair. Nada se cargó en el catálogo.
2. **Inventario de commits:** ninguno entre f0528f3 y el cierre; el único de la corrida es `docs(log): recetario_ola_2`, posterior a este texto.
3. **Tabla de auditoría:** la de FASE R, con veredicto APROBADO CON ADVERTENCIAS.
4. **Verificación de invariantes:**
   - 🔒1 PASA: catálogo, datos, R, útiles y js iguales; sucio 0
   - 🔒2 PASA: fuera de alcance 0; sucio 0
   - 🔒3 PASA: última corrida de consolidar, 210 candidatas y 0 dudas de 210 recetas
   - 🔒4 PASA: rut rc 1 y personal rc 1
   - 🔒5 PASA: publicados 0
   - 🔒6 PASA: atribucion 0 0, sin commits todavía; se repite después del commit
   - 🔒7 PASA: encargo igual y config igual
5. **Decisiones del usuario registradas:** ninguna nueva durante la corrida; rigen las de la sección 2 del encargo.
6. **Estado de cifras/datos críticos:** el catálogo no cambió. En las candidatas se corrigieron por arbitraje, en T2, el limón de horsefeather (de 5 a 15 ml, primera lectura) y el jarabe de eponine-collins (15 ml, segunda lectura). La pimienta de strawberry-daiquiri conserva su cifra, 2, como `unit`. Ninguna otra cantidad cambió después de la doble lectura.
7. **Dudas y pendientes consolidados:**

- duda: el paso a paso dice «Agua fría» en hot-toddy, hot-tommy y negus, que van con agua hirviendo; lo aclara la nota de la spec. ¿Se renombra el ingrediente `water` a «Agua»?
- duda: la app no tiene pasos para revolver después de completar con gas, precalentar el vaso ni colar un licuado (aku-aku); por ahora va en la nota. ¿Se agregan antes de cargar esta ola?
- duda: nueve recetas casi iguales a otra: undead-gentleman y jet-pilot, the-coffee-house y revolver, brandy-milk-punch y milk-punch, palmetto-cocktail y rum-manhattan (las dos nuevas); balalaika y lemon-drop-martini, blushin-russian y toasted-almond, aku-aku y missionarys-downfall, menehune-juice y mai-tai, diamond-fizz y french-75 (la segunda ya está). ¿Se cargan todas, como dice D26?
- duda: parentescos probables que la página no afirma: undead-gentleman de jet-pilot, aku-aku de missionarys-downfall, ancient-mariner de navy-grog. ¿Se declaran?
- duda: good-hope-plantation-rum-punch muestra dos líneas iguales de triple sec, porque el vocabulario une triple sec y curaçao seco. ¿Se suman en una de 40 ml?
- duda: supuestos de lectura donde la página no precisa o se contradice: hielo, menta y jarabe de rum-cobbler; 50 ml de vodka en screwdriver, que un comentario de la página da como 60; limón o lima en death-in-the-afternoon. ¿Se aceptan?
- duda: los licuados que ya están en el catálogo se sirven con hielo picado; de los nuevos, solo nui-nui, porque las demás páginas vierten sin agregar más. ¿Se deja la diferencia?
- duda: whiskey-peach-smash lleva tajada de durazno en el garnish, y la lista para ilustrar solo trae la menta: el vocabulario no tiene durazno. ¿Se usa `fruit`?
- duda: el lector de la parte 2 del panel dijo haber revisado 20 recetas y su documento trae 21; no se puede saber si contó mal o se saltó una.

8. **Registro de errores:**

| id | origen | tipo | fase | cita | que_ocurrio | que_debio_decir | costo | escapo_a | patron | gatillo | regla_propuesta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EP-01 | ejecucion | otro | T2 | anexos/50_correcciones_1.json, strawberry-daiquiri | la pimienta en vueltas de molinillo se pasó a `pinch` sin mirar cómo la carga el catálogo | `unit`, como en bloody-mary y bloody-maria | rehecho | no_aplica | otro | arbitrar una unidad sin equivalente evidente | antes de elegir una unidad, buscar cómo carga el catálogo ese ingrediente |
| EP-02 | ejecucion | comando_fuera_de_forma | T4 | §0 POSICIÓN y §0.3, punto 3 | un comando con `cd` a anexos movió el directorio; la primera vuelta a la raíz no quedó y un conteo falló por ruta. Además se usaron comandos de solo lectura que no están en la lista (cat, tail, sed -n, awk, jq) y algún bucle | rutas relativas a la raíz y solo los comandos de la lista | llamadas_extra 2 | no_aplica | otro | querer rutas cortas al revisar muchos anexos | ninguna: la regla ya existe |
| EP-03 | ejecucion | otro | T4 | anexos/50_correcciones_2.json, seapea-fizz y rum-barrel | se quitó o se omitió el vaso frío en dos tragos sin hielo, contra la regla de 50_prompt_a.md | `chilledGlass` verdadero en los dos | rehecho | no_aplica | otro | decidir hallazgos sin releer la regla de carga tras una compactación | antes de escribir la lista de decisiones, releer 50_prompt_a.md |
| DE-01 | encargo | texto_instalado_impreciso | T4 | anexos/50_prompt_c.md | no dice qué archivos puede leer el auditor; dos lectores abrieron otros, y uno supo que había datos plantados | «Lees solo» y la lista, como en 50_prompt_j.md y 50_prompt_r.md | ninguno | no_detectable | otro | un mensaje de lectura sin lista cerrada | todo mensaje de lectura lleva su lista cerrada de archivos |
| FE-01 | entorno | pausa | T1 | dato de la pausa en T1 | el límite de uso de 5 horas cortó u07 y u08 antes de escribir | no aplica | llamadas_extra 2 | no_aplica | otro | varias lecturas con web en paralelo | ninguna: la regla 6 funcionó |

9. **Notas para el revisor:** la lista 3 se aplicó después del panel y ningún otro lector la vio; no toca cantidades. Los lectores leen la página resumida por la herramienta, no el HTML. Las 147 recetas sin correcciones en T4 no pasaron por el panel.
10. **Estado de cierre:** todas las tareas completadas; los archivos, sin publicar.
11. **Calidad del encargo:** un defecto, DE-01. Las reglas que costaron más de una llamada evitaron un riesgo real: la segunda lectura encontró un limón mal cargado, la tercera dio 69 hallazgos aplicados y el panel, 5. Por eso no hay fila de origen `protocolo`.
12. **Fricciones de entorno:** FE-01, la pausa por límite de uso.
13. **Intervenciones y tiempos:** inicio 2026-12-22T15:19:41-03:00; fin 2026-12-22T17:46:26-03:00; duración 02:26 (147 min). Suma de las fases: 8721 s, 145 min, con la pausa de T1 incluida; la duración activa no se puede medir, porque la hora exacta del corte no quedó registrada. Compactaciones de contexto: 1, en T4.

- intervencion: diálogos de FASE −1 atendidos por Tomás (conteo no observable)
- intervencion: un mensaje «continue» durante la pausa de T1, sin otra indicación

dato: ADVIERTE: la línea del veredicto de FASE R dice 13 y la tabla tiene 15 filas con esa severidad, los 12 avisos leves y las tres partes del panel (R-21 a R-23). Valen las 15, y así van en la ficha y en el bloque J; el veredicto no cambia
medir: `Rscript --no-init-file "$HERRAMIENTAS_DEV_PATH/encargos_autonomos/98_indexar_encargos.R" --repo=. --validar=50_documentacion/encargos/202612/20261222_recetario_ola_2/50_log.md; echo "rc $?"`
esperado: valida 50_documentacion/encargos/202612/20261222_recetario_ola_2 / rc 0
obtenido: invalida 50_documentacion/encargos/202612/20261222_recetario_ola_2: fase_r.advierte /   - fase_r.advierte: '13' distinto de la tabla de FASE R (15) / rc 1
medir: `Rscript --no-init-file "$HERRAMIENTAS_DEV_PATH/encargos_autonomos/98_indexar_encargos.R" --repo=. --validar=50_documentacion/encargos/202612/20261222_recetario_ola_2/50_log.md; echo "rc $?"`
esperado: valida 50_documentacion/encargos/202612/20261222_recetario_ola_2 / rc 0
obtenido: valida 50_documentacion/encargos/202612/20261222_recetario_ola_2 / rc 0
