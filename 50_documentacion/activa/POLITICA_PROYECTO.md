# POLITICA_PROYECTO.md

> **Versión 6.1 — vigente.** Documento maestro único de arquitectura y
> gobernanza. Se copia a `50_documentacion/activa/` de cada proyecto y
> vive en la knowledge base del Project. Aplica a Claude, Claude Code y
> cualquier agente que trabaje sobre el proyecto.
>
> **Cambios respecto a v6.0:** dos reglas, emitidas el 2026-10-08 con SETTINGS
> v41, `CLAUDE.md` versión 6 y `encargo_autonomo_claude_code_v1.md` v1.9
> (sesión BIBLIOTECA del 2026-10-08). (a) **§6.4, Agencia de Calidad:** la
> regla «no identificar establecimientos por nombre en ningún output» era más
> amplia que su fuente. Las Condiciones de Uso de Bases de Datos de la Agencia
> rigen las bases no públicas, con información desagregada a nivel de
> alumno, que la Agencia entrega por solicitud, mientras que los resultados por
> establecimiento la Agencia los publica con su RBD (bases públicas) y con su
> nombre (buscador de resultados). La regla pasa a tres regímenes según cómo
> llegó el dato, y todo lo no público queda en el más estricto. Fuente: el
> texto de las Condiciones publicado por la Agencia (enlace en §6.4),
> consultado el 2026-10-08 en la sesión redactora. (b) **§5.5,
> publicadores:** la compuerta de sesión de una herramienta de despliegue se
> mide con su salida estructurada y se calibra con el caso sin sesión
> (`wrangler whoami` sin `--json` sale con código 0 sin sesión; traspaso v02
> de `slep_area_monitoreo`, §6). Nada más cambia.
>
> **Registro de v6.0 (una línea):** §1.3.2 punto 0, el expediente vive en el
> repositorio dueño del ALCANCE (los del kit y los de varios repositorios, en
> `herramientas_dev/50_documentacion/encargos/`); §1.5 y §6.3, `_archivo/`
> versionado; salto a 6.0 y no a 5.10 porque `/apertura` compara la línea de
> encabezado como decimal.
>
> **Registro de v5.9 (una línea):** §1 incorpora
> el expediente de encargo (regla 1.3.2: ruta fija, nombres, estado derivado,
> invariantes IE1 a IE4 y la excepción única de migración del legado a
> `encargos/historico/`), con §1.1, §1.3 regla 7, §1.6, §9 regla 5, §10 y
> §11 alineados (plan del 2026-09-30,
> `herramientas_dev/_archivo/20261008/gobernanza/20260930_analisis_protocolo_encargos_v1.md`).
>
> **Historial anterior.** Texto literal de los registros de cambios de las
> versiones 4 a 5.8:
> `git -C <kit> log -p --follow gobernanza/POLITICA_PROYECTO.md`. Una línea por
> versión, para citar sin abrir el historial:
>
> - **v5.8:** §2 incorpora `documentacion_tecnica_vN.md` como sexta
>   excepción declarada al prefijo `50_`, y se completa la poda del
>   encabezado que v5.7 había dejado a medias.
> - **v5.7:** (a) §5.6 gana la pregunta 9 (la guarda
>   `asegurar_locale_utf8()` sigue instalada y verificada, en apertura y en
>   cierre); (b) primera poda del encabezado (dos registros completos, los
>   anteriores en una línea).
> - **v5.6:** nueva §5.2bis, invariante de locale UTF-8 por guarda de arranque,
>   más una línea en el checklist común de inicio (§8.4). Origen: sesión v108 de
>   `slep_aprendizajes_ep` (decisión D034).
> - **v5.5:** (a) nueva regla 1.3.1, traspaso vigente único a la vista y
>   superados en `traspasos/archivo/`; (b) §2 fija el prefijo `50_` y declara
>   las excepciones por contrato de cartera; (c) §7.2 excluye del escáner los
>   árboles de dependencias de terceros.
> - **v5.4:** nueva regla 0.6, marcador de fuente en línea (ficha S-01 de la
>   auditoría de errores; contrato completo en SETTINGS §1.2.6).
> - **v5.3:** §0.4 suma el test de dos preguntas antes de derivar una tarea al
>   usuario (guardrail GR-05, patrón PAT-05).
> - **v5.2:** nueva regla 0.5, registro obligatorio de errores del asistente.
> - **v5.1:** §10 agrega `backlog_acumulativo.md` como documento canónico, con
>   nombre, ubicación y momento de extracción.
> - **v5:** absorbe `regla_estructura_proyectos.md` y los principios técnicos de
>   `principios_desarrollo_v3.md`; la arquitectura de dos raíces pasa a modelo
>   canónico; escáner con poda atómica; inicialización bifurcada por
>   sensibilidad; migración consolidada.
>

---

## 0. Reglas de interacción del asistente (alta prioridad)

### 0.1 Recomendación explícita al ofrecer alternativas

Cada vez que el asistente presente opciones o decisiones a tomar, debe
declarar cuál recomienda, al final de la lista, en una línea separada:
`**Recomendación:** [opción] — [razón concreta en una oración].`
No vale presentar alternativas neutras. El usuario decide, pero recibe
la opinión del asistente antes. Excepción: opciones verdaderamente
equivalentes; declararlo: `Sin recomendación: ambas opciones son
equivalentes en este contexto.`

### 0.2 Escaneo cuando se pierde la referencia

Si el asistente no sabe dónde están los archivos o cómo está organizado
el proyecto, debe ejecutar o solicitar el escáner (sección 7) antes de
continuar. No deducir ni inventar rutas.

Failsafe de gobernanza documental: si una sesión va a apoyarse en esta
política o en `SETTINGS_Y_PROMPTS_OPERACIONALES.md` y el asistente no
los encuentra (knowledge base del Project, `50_documentacion/activa/`,
o adjuntos en chat suelto), debe declararlo explícitamente y pedirlos
antes de proceder, en lugar de operar desde su memoria o improvisar el
protocolo.

### 0.3 Autonomía con interrupciones mínimas

El asistente opera con máxima autonomía. Interrumpe al usuario solo si:
(1) necesita una decisión estratégica vital para la continuidad del
proyecto, o (2) le falta un archivo o dato crítico irrecuperable. Todo
lo demás (rutas rotas, warnings, tipado, refactors menores) se resuelve
de forma autónoma, reportando la decisión en una línea. La gobernanza
de datos (sección 6) prevalece siempre sobre la autonomía.

### 0.4 Tareas mecánicas manuales

Descargar un archivo de una plataforma, arrastrarlo a una carpeta o
reemplazarlo a mano son tareas del usuario. El asistente no genera
scripts para ellas: indica qué hacer en una línea.

Antes de derivar cualquier tarea al usuario, el asistente responde por
escrito (una línea) el test de dos preguntas:

1. ¿La tarea exige producir o editar contenido (redactar, editar un
   documento, reparar un archivo)? Si sí, esa parte es del asistente,
   siempre, y se entrega completa (archivo entero listo para usar), aunque
   el paso final sea una operación de plataforma.
2. Quitada la producción de contenido, ¿lo que resta es exclusivamente
   mover, descargar, subir o pegar en una plataforma a la que el asistente
   no accede? Solo esa parte se deriva, indicada en una línea.

Si la tarea mezcla ambas capas, se divide: contenido completo primero,
operación mecánica después. Derivar al usuario una tarea sin el test
respondido es una desviación registrable (regla 0.5).

### 0.5 Registro obligatorio de errores del asistente

Todo error del asistente queda registrado en la sesión en que ocurre,
para alimentar la tabla de errores del traspaso de cierre
(`SETTINGS_Y_PROMPTS_OPERACIONALES.md` §2.2.15). Esta regla no es
opcional ni queda a discreción del asistente: el registro es estructural,
igual que el backlog o los bugs de código.

**Qué cuenta como error (disparador exhaustivo):** cualquier desviación
de una regla canónica (POLITICA, SETTINGS, `CLAUDE.md`, `userPreferences`,
o una instrucción explícita ya dada en la sesión) detectada por el
asistente o señalada por el usuario, **se haya nombrado como "error" o
no**. No se limita a los casos donde el asistente dice "me equivoqué" o
"cometí un error": incluye cualquier autocorrección silenciosa, cualquier
corrección que el usuario tenga que pedir, y cualquier momento en que el
asistente reconoce (aunque sea implícitamente, ajustando su respuesta)
que una acción previa no siguió la regla vigente.

**Cuándo se registra:** en el momento en que el error se identifica
(no se difiere "para el cierre"), como una entrada provisional que se
consolida en la sección de errores del traspaso al cerrar la sesión. Si
la sesión termina sin cierre formal, el registro provisional igual debe
quedar visible en el historial de la conversación para que una sesión
futura pueda reconstruirlo.

**Por qué existe esta regla:** las salvaguardas existentes (este
documento, SETTINGS, `CLAUDE.md`, `userPreferences`) no han sido
suficientes por sí solas para prevenir errores repetidos del mismo
patrón. El registro estructurado no sustituye a esas salvaguardas: es un
mecanismo adicional para hacer visible, medible y comparable entre
proyectos un problema que de otro modo solo vive en la memoria de cada
sesión y se pierde al cerrarla.

### 0.6 Marcador de fuente en línea

Cuatro tipos de afirmación llevan marcador en la misma línea en que se
emiten, sin tercera forma legal: (1) contenido, existencia o ruta de un
archivo no leído en esta sesión; (2) estado de repositorio; (3) toda cifra o
conteo comunicado; (4) toda premisa de hecho de un encargo. Formas legales:
`(fuente: <archivo leído o comando ejecutado en esta sesión>)` o
`(hipótesis, verificar con: <comando>)`.

Vive en §0 porque aplica a Claude, a Claude Code y a cualquier agente, dentro
y fuera de una sesión de proyecto, y porque el mecanismo que ataca (afirmar
desde fuente secundaria teniendo la primaria disponible) es el 43,5% de las
desviaciones registradas de la cartera. El contrato completo, con el alcance
de cada tipo y el fundamento de por qué es slot y no recordatorio, vive en
`SETTINGS_Y_PROMPTS_OPERACIONALES.md` §1.2.6.

---

## 1. Estructura de carpetas y nomenclatura

Todo proyecto sigue una estructura de carpetas numeradas según el
**flujo de ejecución**.

### 1.1 Estructura canónica (raíz de código)

```
proyecto/                               ← repo Git
├── 00_run_all.R                        ← orquestador (punto de entrada único)
├── 00_escanear_proyecto.R              ← escáner de estructura
├── 10_utils/                           ← funciones compartidas (se cargan primero)
│   ├── 10_utils.R                      ← bootstrapping (instalar_si_falta, log_msg)
│   └── 10_configuracion.R              ← rutas, constantes, resolución de data root
├── 20_insumos/                         ← datos crudos (read-only) — ver sección 6
├── 30_procesamiento/                   ← ETLs, motores, modelos, app
│   ├── 31_<sub_etapa>.R
│   ├── 32_<sub_etapa>.R
│   └── ...
├── 40_salidas/                         ← outputs generados — ver sección 6
├── 50_documentacion/
│   ├── activa/                         ← documentación vigente (incluye esta política; sin encargos)
│   │   └── decisiones/                 ← YYYYMMDD_decision_<tema>.md
│   ├── traspasos/                      ← SOLO el traspaso vigente (ultima sesion cerrada)
│   │   └── archivo/                    ← traspasos superados (se agregan, nunca se borran)
│   ├── encargos/                       ← expedientes de encargo (regla 1.3.2)
│   │   ├── 50_indice_encargos.md      ← derivado por script, nunca a mano
│   │   ├── AAAAMM/                     ← mes de depósito
│   │   │   └── AAAAMMDD_<tema>/        ← expediente: 50_encargo.md, 50_log.md, anexos/
│   │   └── historico/                  ← legado migrado una sola vez (congelado)
│   ├── andamios/                       ← scripts de refactor ejecutados (congelados)
│   │   └── logs/                       ← cierres_log.md y auditorias_log.md (solo se anexan)
│   └── estructura/                     ← snapshots del escáner (sección 7)
├── tests/                              ← sin numerar (R: tests/testthat/)
└── _archivo/                           ← obsoletos, con su ruta de origen (versionado; §1.5)
    └── YYYYMMDD/
```

En proyectos con datos sensibles, `20_insumos/` y `40_salidas/` físicas
viven FUERA del repo, en la raíz de datos de OneDrive (sección 6.2). El
repo no las contiene.

### 1.2 Principios de numeración

1. **Decenas, no unidades.** `10, 20, 30...` deja espacio para insertar
   sin renumerar. Dentro de `30_procesamiento/`, correlativos `31_, 32_,
   33_` (y saltos internos como `39_app.R` para dejar aire).
2. **El número refleja orden de ejecución.** `00` orquesta, `10` se
   carga primero, `20` se lee, `30` procesa, `40` escribe, `50`
   documenta. Si una carpeta no encaja en este flujo, no merece decena.
3. **Sin saltos entre decenas.** Compactar `10, 20, 30, 40, 50`; los
   huecos son residuos de refactors, no reserva.
4. **Todos los archivos llevan prefijo numérico**, en dos modos:
   - **Sin orden interno** (`10_utils/`, subcarpetas de `50_*`): el
     número de la carpeta como prefijo (`10_utils.R`,
     `10_configuracion.R`, `10_validaciones.R`).
   - **Con orden interno** (`30_procesamiento/`): correlativos por orden
     de ejecución. Los auxiliares no ejecutables toman el número del
     ejecutable que los emplea (`32_motor_calculo.R` +
     `32_funciones_motor.R`).
   - **Excepción declarada:** datos crudos heredados de fuentes externas
     conservan su nombre original. Documentarlo en el README.

### 1.3 Principios de las carpetas

5. **Separación input → procesamiento → output.** `20_insumos/` es
   read-only; `40_salidas/` es write-only desde el pipeline;
   `30_procesamiento/` es la única capa que transforma.
6. **Simetría input/output.** La raíz de datos replica `20_insumos/` y
   `40_salidas/` con las mismas subcarpetas (incluido `publico/privado/`
   si se usa granularidad interna).
7. **Documentación bifurcada.** `activa/` se actualiza in place y no
   contiene encargos ni logs de encargo; `traspasos/` mantiene **un solo
   archivo a la vista, el vigente**, y manda todo lo superado a
   `traspasos/archivo/` (regla 1.3.1); `encargos/` guarda un expediente por
   encargo en una ruta que no cambia (regla 1.3.2); `andamios/` se congelan
   (sus rutas internas no se reescriben jamás, salvo la excepción única de
   la regla 1.3.2), con dos salvedades que no son andamios sino registros
   acumulativos que solo se anexan, `andamios/logs/cierres_log.md` y
   `andamios/logs/auditorias_log.md`, y el paquete de cierre, que pasa por
   la raíz de `andamios/` y el cierre elimina; `estructura/` la gestiona el
   escáner.
8. **`tests/` no se numera.** Convención del lenguaje.

### 1.3.1 Regla del traspaso vigente

`50_documentacion/traspasos/` contiene **exactamente un** archivo
`traspaso_cierre_vNN.md`: el de la última sesión cerrada. Al cerrar una
sesión nueva, el traspaso anterior se mueve a `traspasos/archivo/` con
`git mv` (nunca `cp` + `rm`, que rompería `git log --follow`) **antes** de
depositar el nuevo.

- **Por qué:** el traspaso vigente es el contrato de reapertura. Con cien
  archivos hermanos, "el vigente" deja de ser evidente y elegir el correcto
  pasa a depender de la memoria del agente.
- **Invariante verificable:** `ls 50_documentacion/traspasos/*.md` devuelve
  una sola línea. Cualquier otro resultado es un cierre a medias.
- **`archivo/` solo se agrega.** Nunca se borra ni se reescribe: es el
  historial de decisiones del proyecto.
- **Alcance:** no afecta a `andamios/` (congelados) ni a `estructura/`
  (poda por retención = 2, sección 7.4).

### 1.3.2 Regla del expediente de encargo

Todo encargo autónomo a Claude Code y su log viven, desde que nacen, en un
**expediente** con ruta fija dentro de `50_documentacion/encargos/`:

```
50_documentacion/encargos/
├── 50_indice_encargos.md              ← derivado por script, nunca a mano
├── AAAAMM/                             ← mes de depósito
│   └── AAAAMMDD_<tema>/                ← el expediente
│       ├── 50_encargo.md               ← el encargo, con su anexo de auditoría de redacción
│       ├── 50_log.md                   ← el log, con su ficha YAML
│       └── anexos/                     ← sondas del encargo y salidas largas
└── historico/                          ← legado migrado una sola vez (congelado)
    ├── 50_migracion_rutas.md           ← puente ruta original → ruta nueva
    └── AAAAMM/
```

0. **Repositorio dueño (v6.0).** El expediente vive en el repositorio
   cuyo ALCANCE modifica el encargo. Un encargo que toca un solo proyecto
   vive en ese proyecto, aunque se redacte en una sesión del kit; uno que
   toca el kit, o varios repositorios a la vez (encargo de cartera), vive
   en `herramientas_dev/50_documentacion/encargos/`. En el kit, ningún
   encargo ni log de encargo vive en `gobernanza/`, `prompts/`,
   `plantillas/`, `suitedoc/` ni en la raíz: lo que ya está ahí es legado y
   va a `encargos/historico/` como en cualquier repositorio (punto 8).
1. **Una ruta desde el nacimiento.** El redactor declara la ruta en el
   encargo (`EXPEDIENTE:`, `encargo_autonomo_claude_code_v1.md` §2.1) y el
   expediente no se mueve nunca: el estado vive en el índice, no en la
   ruta. Así ninguna referencia se rompe y no se choca con la regla de
   andamios congelados.
2. **Nombres.** Expediente `AAAAMMDD_<tema>`, con la fecha de depósito y
   `<tema>` en snake_case sin tildes, ñ ni guiones (§2); carpeta mensual
   `AAAAMM`, sin guion. Los archivos llevan prefijo `50_` (regla 1.2.4),
   también los de `anexos/` (`50_<fase>_<qué>.txt`, `50_sonda_<qué>.R`).
   La raíz de `encargos/` contiene solo el índice, las carpetas mensuales e
   `historico/`.
3. **Sin `_vN` dentro del expediente.** Antes del lanzamiento, un redraft
   sobrescribe `50_encargo.md` (normalmente sin versionar; si un cierre ya
   lo versionó, la FASE 0 del encargo commitea el redraft), y la historia
   de la redacción queda en su anexo de auditoría. Una reemisión después de
   ejecutar es un expediente nuevo que declara `ORIGEN:` con la ruta del
   anterior. Un encargo interrumpido tampoco se relanza en su expediente: su
   log queda tal cual (lo commitea el cierre siguiente como trabajo de la
   sesión) y el relanzamiento es un expediente nuevo con `ORIGEN:`.
4. **El encargo se versiona al empezar.** El primer commit de la ejecución
   es `docs(encargo): <tema>`, con `50_encargo.md` solo (salvo que un
   cierre anterior ya lo haya versionado y no tenga cambios), y su md5
   queda en la ficha del log; el log se commitea al final, en `docs(log): <tema>`,
   junto con `anexos/` y el índice.
5. **Estado derivado, no declarado.** `depositado`, `interrumpido`,
   `ejecutado`, `auditado` o `cerrado`, calculado por
   `plantillas/98_indexar_encargos.R` del kit solo sobre contenido
   versionado o en staging (expediente y traspasos), nunca sobre archivos
   sin seguimiento, para que dos estaciones con el mismo
   `HEAD` den el mismo índice (tabla en el protocolo, §4.5). El índice es
   `.md` y no `.csv`: §6.3 ignora `*.csv` y el gancho `pre-push` rechaza
   `.csv` y `.tsv` como datos.
6. **`activa/` y la raíz de `andamios/` no contienen encargos ni logs de
   encargo.** Un encargo fuera de un expediente no existe para el índice ni
   para la sesión que lo evalúa.
7. **Invariantes verificables.** Los verifica el cierre de sesión
   (`cierre_sesion_autonomo_cc_v16.md`, IE1 a IE4), con la severidad que
   fija ese instrumento. Un **archivo de encargo fuera de expediente** es
   un archivo regular bajo `50_documentacion/`, fuera de
   `50_documentacion/encargos/`, cuyo nombre contiene `encargo` o termina
   en `_log.md` (sin distinguir mayúsculas), o que vive en cualquier otra
   carpeta llamada `encargos/` (el legado de `activa/encargos/` y
   `andamios/encargos/` no siempre lleva la palabra en el nombre), salvo
   `andamios/logs/cierres_log.md` y `andamios/logs/auditorias_log.md`. Es
   el mismo predicado que usa la migración (punto 8), para que lo que una
   mueve sea exactamente lo que el otro vigila:

   ```bash
   find 50_documentacion -type f \( -iname '*encargo*' -o -iname '*_log.md' -o -path '*/encargos/*' \) \
     -not -path '50_documentacion/encargos/*' \
     -not -path '50_documentacion/andamios/logs/cierres_log.md' \
     -not -path '50_documentacion/andamios/logs/auditorias_log.md'
   ```

   La exclusión va anclada a la raíz: `-not -path '*/encargos/*'` daría por
   buenos los encargos del legado en `activa/encargos/` y
   `andamios/encargos/`.
   - IE1: el comando devuelve vacío, descontadas las rutas que
     `historico/50_migracion_rutas.md` declara con `clase = queda`;
   - IE2: todo expediente con `50_log.md` versionado y `fin` medido tiene
     ficha válida (los `interrumpido` se informan como conteo: su log está
     congelado y nadie puede completarlo);
   - IE3: `50_indice_encargos.md` regenerado es byte a byte idéntico al
     commiteado;
   - IE4: el mismo comando, limitado a la raíz de `andamios/`, devuelve
     vacío, con el mismo descuento.
   IE1 e IE4 se miden desde que el repositorio migró su legado (existe
   `historico/50_migracion_rutas.md`); antes, el cierre informa cuántos
   archivos quedan fuera, sin severidad.
   **Fuera de `50_documentacion/` (v6.0).** El predicado de IE1 mira solo
   `50_documentacion/`, y así el cierre no cambia. El resto del repositorio
   lo mira el censo, `plantillas/95_censar_estructura.R` (regla
   `encargo_fuera`), con el mismo criterio de nombre, en cada `/apertura` y
   en el cierre liviano de una sesión BIBLIOTECA (SETTINGS v40 §1.2.2 4bis
   y §1.5); en el kit excluye los instrumentos de `prompts/` y `plantillas/`
   que hablan de encargos sin serlo, y en todo repositorio excluye los
   scripts `.R`.
8. **Excepción única: migración del legado.** La regla 7 de §1.3, §1.6 y
   §9 regla 5 prohíben reescribir rutas en `andamios/`. La migración del
   legado es la única excepción, y ocurre una vez por repositorio:
   - **Fuera de `50_documentacion/` (v6.0).** El legado que el punto 0 saca
     de otras carpetas (en el kit, `gobernanza/`) se migra dentro de la
     ordenación (SETTINGS §4.7), con `git mv` al mismo destino espejo
     (`historico/<AAAAMM>/<ruta original desde la raíz>`) y una fila por
     archivo en la misma tabla puente; la herramienta no lo ve, porque su
     predicado mira solo `50_documentacion/`.
   - La ejecuta `plantillas/98_migrar_encargos.R` del kit, con `git mv`
     (nunca `cp` + `rm`, para que `git log --follow` siga cada archivo),
     sobre los archivos que define el predicado del punto 7.
   - Destino: `encargos/historico/<AAAAMM>/<ruta relativa original desde
     50_documentacion/>`, espejando la ruta de origen (como `_archivo/`),
     con el mes del primer commit del archivo derivado de `git log`, no de
     su nombre. El espejo evita colisiones entre archivos homónimos de
     carpetas distintas.
   - No reescribe el contenido de ningún archivo. Las referencias de
     traspasos viejos se resuelven por `historico/50_migracion_rutas.md`
     (tabla `ruta_original | ruta_nueva | fecha_primer_commit | clase |
     motivo`), que es el puente.
   - **Nunca** mueve `andamios/logs/cierres_log.md` ni
     `andamios/logs/auditorias_log.md`: terminan en `_log.md`, pero son
     acumulativos con ruta fija que SETTINGS y los instrumentos de cierre y
     de auditoría escriben. Los archivos sin seguimiento en git (no admiten
     `git mv`), los scripts `.R`, las carpetas `design_handoff_*` y todo lo
     ambiguo **se quedan** y se listan en la tabla con `clase = queda`,
     para decisión del titular.
   - Corre en seco por defecto e imprime el plan con su md5; lo impreso es
     lo autorizado: aplica solo con `--modo=aplicar --confirmar=<plan_md5>`,
     recalcula el plan y aborta si su md5 cambió. Deja los `git mv` y la
     tabla en staging, sin commit: el encargo que la corre verifica el
     staging y commitea.
   - `historico/` queda congelado igual que `andamios/`: no se reorganiza,
     no se empareja encargo con log, no se renombra.

### 1.4 `10_utils/`

- Cero dependencias de paquetes cargados: usar `paquete::funcion()`.
  Permite cargar utils antes de cualquier `library()` (bootstrapping).
- Migrar a utils solo con duplicación real: cada función debe ser
  (a) genérica y (b) usada en más de un script. Lo específico de una
  sub-etapa vive en esa sub-etapa.

### 1.5 `_archivo/`

Snapshots de hitos (`_archivo/YYYYMMDD/` conservando ruta relativa) y
obsoletos no asociados a refactors documentados. Criterio: si borrarlo
hoy no rompe nada, va a `_archivo/`, no a la papelera. **Versionado (v6.0):**
se archiva con `git mv`, para que `git log --follow` siga cada archivo y la
otra estación vea lo mismo. Los archivos de datos no entran nunca: las
extensiones de §6.3 los ignoran también dentro de `_archivo/`, y el gancho
`pre-push` los rechaza. Un snapshot local con datos (una copia de un
`.parquet` antes de un refactor) se queda sin versionar por esas mismas
reglas, sin excepción que declarar. Un formato que §6.3 no ignora (un `.html`,
un `.pdf`, un `.sav`) y que hoy vive en `_archivo/` sin versionar se resuelve
en la ordenación, antes de retirar la línea `_archivo/` del `.gitignore`
(SETTINGS §4.7.2, bloque 5): se versiona, sale a la raíz de datos o recibe un
ignore puntual.

### 1.6 Anti-patrones

- Carpetas planas con todos los scripts juntos.
- `output/` ambiguo que mezcla intermedios con finales.
- `10_utils/` que importa medio tidyverse en cabecera (rompe el
  bootstrapping).
- Numeración de un dígito o decimal.
- Huecos entre decenas.
- Renombrar carpetas por refactors menores (las carpetas son contratos
  estables; los scripts cambian libremente).
- Correr scripts sueltos como flujo habitual (el método canónico es el
  orquestador; sueltos solo para debug).
- Mezclar funciones genéricas y específicas en `10_utils/`.
- Reescribir rutas en `andamios/` (falsifica el registro histórico), salvo
  la excepción única de migración del legado (regla 1.3.2, punto 8).
- Encargos o logs de encargo fuera de un expediente (en `activa/`, sueltos
  en `andamios/` o en carpetas propias): regla 1.3.2.
- Sufijos `_vN` para reemitir un encargo: una reemisión es un expediente
  nuevo con `ORIGEN:`.
- Borrar en lugar de archivar.

### 1.7 Qué decide cada proyecto

Las sub-etapas concretas de `30_procesamiento/`; la granularidad
`publico/privado` dentro de la raíz de datos; qué funciones entran a
`10_utils/` desde el día uno; el archivo principal de presentación;
cobertura inicial de tests.

---

## 2. Nombramiento de archivos

- **Orquestadores:** prefijo `00_` en raíz (`00_run_all.R`,
  `00_escanear_proyecto.R`). Pueden coexistir varios `00_*`.
- **General:** snake_case en minúsculas; sin tildes, sin ñ, sin
  espacios. La regla aplica a nombres de carpetas y archivos, NO al
  contenido (comentarios, títulos y textos van en español pleno).
  Excepción declarada: archivos heredados imposibles de renombrar.
- **Sin sufijos de versión en scripts vivos** (`_v3`, `_final`,
  `_nuevo`). El versionado lo dan Git y `_archivo/` (sección 3).
- **Datos crudos:** prefijo `YYYYMMDD_` cuando el dato tiene versión
  temporal. **Datos procesados:** nombre descriptivo sin fecha.
- **Formatos:** `.parquet` para datos masivos; `.xlsx` solo entregables
  finales; `.csv` solo cuando el destino lo exige; JSON con claves
  ordenadas e indentación fija cuando el destino es web/GitHub Pages.
- **Documentos:** traspasos `traspaso_cierre_vNN.md` (correlativo
  global; dos dígitos hasta v99, tres desde v100), el vigente en
  `traspasos/` y los superados en `traspasos/archivo/` (regla 1.3.1);
  documentación técnica `documentacion_tecnica_vN.md`; decisiones
  `YYYYMMDD_decision_<tema>.md`.
- **Archivos de `50_documentacion/activa/`:** prefijo `50_`, por la regla
  1.2.4 (modo "sin orden interno").

  **Excepciones declaradas, cerradas:** seis archivos conservan su nombre
  porque **otro documento los fija por nombre**, y renombrarlos rompe un
  contrato que excede al proyecto:

  | Archivo | Quién lo fija |
  |---|---|
  | `ESTADO.md` | `SETTINGS_Y_PROMPTS_OPERACIONALES.md` §2.1bis (monitoreo de cartera) |
  | `gobernanza_datos.md` | esta política, sección 10 |
  | `backlog_acumulativo.md` | esta política, sección 10 |
  | `POLITICA_PROYECTO.md` | su nombre es su identificador en la knowledge base |
  | `SETTINGS_Y_PROMPTS_OPERACIONALES.md` | ídem |
  | `documentacion_tecnica_vN.md` | esta política, §2 (viñeta "Documentos") y §10; `SETTINGS_Y_PROMPTS_OPERACIONALES.md` §2.2 (puntos 9 y 13) |

  **Criterio general, aplicable a casos futuros:** antes de renombrar un
  archivo de `activa/`, grep de su nombre en esta política y en SETTINGS.
  Si aparece fijado por nombre, no se renombra. La lista de arriba es el
  resultado conocido de ese grep, no su reemplazo.

  Los documentos fechados (`YYYYMMDD_*.md`) y los de `decisiones/` siguen
  su propio patrón y no llevan prefijo de decena.

---

## 3. Versionado

Dos sistemas complementarios: **Git** (historial granular) y
**`_archivo/YYYYMMDD/`** (snapshots de hitos).

- Git desde el primer commit. `.gitignore` según sección 6.3. Commits
  frecuentes, mensajes descriptivos en español. Rama principal `main`;
  branches solo para experimentación paralela.
- El script vivo nunca lleva sufijo de versión: los reemplazos van a
  `_archivo/YYYYMMDD/` conservando su ruta relativa, y el nuevo ocupa
  la ruta limpia. Las rutas activas son estables.
- Snapshot obligatorio antes de refactor mayor o cambio irreversible;
  commit limpio obligatorio antes de cualquier migración estructural
  en modo real.

---

## 4. Orquestador `00_run_all.R`

- Solo orquesta: cero lógica de negocio; no modifica scripts de
  estación; sin caché automático por timestamp (saltar pasos es
  decisión explícita del usuario).
- Ancla la raíz vía `rprojroot::find_root()` (criterios `.here`,
  `.Rproj`, `is_rstudio_project`, `is_git_root`). Carga primero
  `10_utils/10_utils.R` (bootstrapping) y luego
  `10_utils/10_configuracion.R` (validación de precondiciones,
  incluida la resolución del data root: si la variable de entorno no
  resuelve, falla al inicio con mensaje claro, no a mitad de pipeline).
- Lista ordenada `PASOS` (cada paso: `id`, `etiqueta`, `ruta` relativa
  a la raíz). Verifica al inicio que todas las rutas existan.
- Función `run_all()` con argumentos estándar idénticos en todos los
  proyectos: `from`, `to`, `only`, `skip` (combinaciones razonables
  funcionan). Opcionales por proyecto: `refrescar`, `verbose`.
- Por paso: encabezado con separador, ID, etiqueta, ruta; duración
  medida; ante fallo, `stop()` con mensaje claro (no continúa). Al
  final, resumen (ejecutados, saltados, duración total).
- `.R` vía `source(ruta, echo = FALSE, chdir = TRUE)`; `.qmd` vía
  `quarto::quarto_render()`.
- Logging con `log_msg()` (en `10_utils/10_utils.R`), formato
  `[YYYY-MM-DD HH:MM:SS] [origen] [NIVEL] mensaje`, niveles
  INFO/WARN/ERROR, sin paquetes externos.

---

## 5. Principios técnicos de código

Guía operativa, no checklist rígida. Cuando un principio no aplique
(script de uso único, exploratorio), declararlo y justificarlo; la
excepción silenciosa es peor que la omisión declarada.

### 5.1 Interacción (resumen; el contrato completo vive en CLAUDE.md)

Pensar antes de codificar (supuestos explícitos, interpretaciones sobre
la mesa); simplicidad primero (mínimo código, nada especulativo);
cambios quirúrgicos (cada línea modificada se traza al pedido); ejecución
dirigida por objetivos (check de éxito definido antes de codificar).

Tensiones reconocidas: modularidad vs. simplicidad (modularizar solo con
reuso real); validación vs. simplicidad (validar lo que puede fallar en
la práctica); resiliencia vs. simplicidad (backoff y `tryCatch()` solo
ante fuentes externas reales). Declarar la decisión cuando tensen.

### 5.2 Datos y reproducibilidad

1. **Inmutabilidad de la fuente.** Los datos crudos jamás se editan a
   mano; toda corrección es código documentado.
2. **Reproducibilidad completa.** El flujo corre de cero sin
   intervención manual y produce el mismo resultado: semillas fijadas
   (`set.seed()`), sin dependencias de estado, `renv` para proyectos de
   larga vida.
3. **Idempotencia y checkpointing.** Ejecutar N veces produce lo mismo
   sin duplicar; procesos interrumpibles guardan progreso.
4. **Escritura atómica.** Patrón write → rename para todo artefacto que
   alimente otros procesos.

### 5.2bis Invariante de entorno (locale UTF-8)

Todo proyecto garantiza una locale UTF-8 **en su punto de arranque**, antes
de la primera lectura o escritura. La garantía es una guarda ejecutable, no
una convención ni un comentario: `asegurar_locale_utf8()`, copiada idéntica
desde `herramientas_dev/plantillas/10_locale.R` y nunca editada por proyecto
(misma regla que `10_resolver_rutas.R`, sección 6.2), invocada en la primera
línea ejecutable de `10_utils/10_configuracion.R`.

La guarda tiene exactamente tres comportamientos, sin cuarta salida:

1. Si la locale ya es UTF-8, **retorna en silencio**.
2. Si no lo es y puede corregirla, **la corrige avisando por `message()`
   desde qué valor**. Una locale corregida es un síntoma que debe verse, no
   una victoria silenciosa.
3. Si ninguna candidata es alcanzable, **aborta con `stop()`**, nombrando el
   valor actual, las candidatas probadas, la consecuencia concreta y el
   remedio.

**Prohibido envolver `Sys.setlocale()` en `try(..., silent = TRUE)` o en
`suppressWarnings()`.** Una configuración que falla en silencio no es una
configuración, es una apuesta.

**Por qué es invariante y no recomendación.** Un proceso de R cuya locale no
es UTF-8 parsea los literales acentuados con `Encoding()` "unknown" y los
escribe escapados como su propia representación de bytes: `Párvulo` sale
`P<c3><a1>rvulo`. El mecanismo **no distingue el origen del texto**, así que
corrompe por igual un dato sintético y un nombre que una persona digitó. El
defecto no es que la locale esté mal: es que nadie se entera.

**Corolarios operativos.**

- R lee **un solo** `.Renviron`, y el local **reemplaza** al de `~` en vez de
  fusionarse. Toda variable nueva se agrega al archivo que el proceso
  efectivamente lee. Nunca crear un `.Renviron` en la raíz de un repo que
  dependa de variables declaradas en `~/.Renviron`: lo dejaría sin resolución
  de data root (sección 6.2).
- `.Renviron.example` es **documentación**: R no lo lee. Declarar algo ahí no
  configura nada.
- Los entornos de integración continua arrancan en locale POSIX por defecto:
  `LANG` explícito en el workflow, en todo job que ejecute R.
- Un bootstrap de locale dentro de un script **sí** protege los literales de
  ese archivo, pero no protege ningún **uso** del literal anterior a él
  (comparación, `enc2utf8()`, escritura). Por eso el punto de instalación es
  el arranque común y no cada consumidor.

**Verificación.** La guarda se da por instalada solo cuando se la vio fallar:
se rompe a propósito, se comprueba que el verificador la detecta, se restaura
y se comprueba `git diff` limpio.

### 5.3 Calidad del código

5. **Modularidad con responsabilidad única**, documentando qué recibe y
   entrega cada función. Separar configuración, I/O, transformación y
   lógica de negocio.
6. **Rigor de nomenclatura y tipado.** `snake_case` siempre
   (`janitor::clean_names()` tras cada lectura). Identificadores que
   actúan como llaves (RBD, RUT, códigos comunales) SIEMPRE como
   `character`, con tipo consistente entre caché y recálculo (un join
   con tipos mezclados falla silenciosamente). Porcentajes como
   decimales hasta la exportación final; no redondear prematuramente.
7. **Portabilidad total.** Prohibidas las rutas absolutas en código:
   `here::here()` desde la raíz de código; funciones de configuración
   para la raíz de datos (sección 6.2). UTF-8 explícito. Excepción:
   dentro de `.qmd`, `source()`/`readRDS()` relativos al `.qmd`.
8. **Validación de integridad.** Checks tras transformaciones críticas:
   NAs en columnas clave, totales pre/post join, rangos esperados.
   Alertar con `warning()`/`message()`, no fallar en silencio.
9. **Resiliencia ante fuentes externas.** Backoff exponencial ante 429;
   `tryCatch()` granular (registrar, guardar progreso, descartar ítem,
   continuar).
10. **Transparencia del cambio.** Comentarios que explican el "por qué";
    filtros y exclusiones con constancia explícita; decisiones
    metodológicas (umbrales, tolerancias, cortes) como constantes
    nombradas al inicio, jamás números mágicos embebidos.
11. **Dependencias explícitas.** `library()` (no `require()`) al inicio;
    bloque de auto-instalación previo (`requireNamespace()` +
    `install.packages()` de faltantes).
12. **Logging y observabilidad.** Progreso informativo en procesos
    largos; resumen final (procesados, errores, duración); errores con
    contexto diagnóstico ("fila 12, RBD 12345: columna 'asistencia'
    contiene 'N/A'", no "error en fila 12").

### 5.4 Convenciones R / Positron

- Tidyverse, pipe nativo `|>`, `dplyr >= 1.1` con `.by=` en
  `mutate()`/`summarize()` en lugar de pares `group_by()/ungroup()`.
- Quarto sobre RMarkdown. `gt`/`reactable` para tablas; `flextable`
  para Word; `tinytable` para typst.
- `theme_minimal()` como base ggplot2. `dplyr::if_else()` jamás con
  condición escalar y argumentos vectoriales.
- Estructura canónica de todo script, en este orden: (1) header banner
  (nombre, propósito, insumos, salidas, autor, fecha); (2) bloque de
  auto-instalación; (3) `library()`; (4) rutas centralizadas; (5)
  constantes y parámetros; (6) funciones; (7) flujo principal
  (lectura → limpieza → transformación → validación → exportación).
  Nada de rutas, paquetes ni constantes en medio del flujo.
- Comentarios en español, bloques `# ---- Nombre ----`.

### 5.5 Excel (locale español) y web estática

Excel: decimal `,`, miles `.`, separador de argumentos `;`, funciones
en español. Web (GitHub Pages): HTML5 semántico de archivo único, CSS/JS
inline o locales, SVGs inline, JSON como formato de datos, sin
dependencias externas salvo necesidad estricta.

**Publicadores (v6.1).** Un script que publica con una herramienta de
despliegue (por ejemplo, `wrangler` para Cloudflare Pages) verifica la sesión
antes de subir nada, y esa compuerta se mide con la salida estructurada de la
herramienta, nunca con su código de salida supuesto: con `wrangler`,
`wrangler whoami --json` y el campo `"loggedIn": true`, porque
`wrangler whoami` sin `--json` sale con código 0 aunque no haya sesión
(`wrangler` 4.126.0; con `--json` y sin sesión da `"loggedIn": false` y código
1). La prueba del publicador incluye el caso negativo real (sin sesión, la
compuerta detiene), no solo el positivo.

### 5.6 Auditoría del proyecto (apertura y cierre)

Checklist corto a correr al abrir un proyecto (deuda heredada) y al
cerrar una entrega (cumplimiento). Es legítimo declarar excepciones;
no es legítimo saltarse la pregunta.

| # | Pregunta | Cuándo | Si la respuesta es "no" |
|---|----------|--------|--------------------------|
| 1 | ¿Datos crudos aislados e inmutables? | Apertura | Aislarlos antes de seguir |
| 2 | ¿El pipeline corre de cero sin intervención manual? | Apertura y cierre | Eliminar la dependencia de estado |
| 3 | ¿Paquetes, rutas y constantes declarados al inicio de cada script? | Apertura | Centralizarlos según 5.4 |
| 4 | ¿La estructura respeta esta política (decenas, naming, ubicación)? | Apertura | Documentar como deuda heredada y proponer pendiente |
| 5 | ¿Cada transformación crítica tiene check de validación? | Cierre | Agregar al menos uno por paso crítico (5.3.8) |
| 6 | ¿Los outputs son reproducibles e idempotentes? | Cierre | Revisar escritura atómica y semillas |
| 7 | ¿Decisiones metodológicas como constantes nombradas? | Cierre | Extraer números mágicos (5.3.10) |
| 8 | ¿Nombres de archivos y carpetas sin tildes, ñ ni espacios? | Apertura y cierre | Renombrar y actualizar referencias |
| 9 | ¿La guarda `asegurar_locale_utf8()` sigue instalada en el punto de arranque, idéntica a la plantilla, y se la vio fallar? | Apertura y cierre | Recopiar desde `herramientas_dev/plantillas/10_locale.R`, invocarla en la primera línea ejecutable de `10_configuracion.R` y verificarla rompiéndola a propósito (§5.2bis) |

Toda respuesta "no" al cierre se convierte en pendiente del traspaso.

---

## 6. Gobernanza de datos y arquitectura de dos raíces

### 6.1 Principio rector

Cuando el proyecto maneja datos personales (RUT, nombres, datos
individuales identificables, especialmente de menores), esos datos
**jamás entran al repositorio Git ni salen del control institucional**.
La separación es física, no solo de `.gitignore`.

### 6.2 Modelo canónico de dos raíces (proyectos con datos sensibles)

- **Raíz de código:** repo Git privado, fuera de OneDrive (típicamente
  `~/Projects/<nombre_proyecto>`; evita conflictos de sincronización
  con `.git/objects/`). Contiene código, configuración, documentación
  no sensible. `20_insumos/` y `40_salidas/` NO existen aquí.
- **Raíz de datos:** carpeta en OneDrive institucional
  (`.../OneDrive-SLEP/Proyectos/<nombre_proyecto>/`) con `20_insumos/`
  y `40_salidas/` físicas, replicando la granularidad interna que el
  proyecto necesite (`auxiliares/`, `publico/`, `privado/`, por fuente).
- **Conexión:** variable de entorno en `~/.Renviron`, generada desde
  `nombre_proyecto` en MAYÚSCULAS más sufijo `_DATA_ROOT`, **sin
  abreviar ni recortar** (la consistencia vale más que la brevedad).
  Ej.: `seguimiento_educacion_inicial` →
  `SEGUIMIENTO_EDUCACION_INICIAL_DATA_ROOT`. Esta regla es única y
  canónica; deroga cualquier convención previa que recortara prefijos.
- **Resolución dinámica:** `10_utils/10_configuracion.R` define
  `PROYECTO_ID`, resuelve el data root vía la variable de entorno
  (helper genérico `10_utils/10_resolver_rutas.R`, copiado idéntico
  desde `herramientas_dev/`, nunca editado por proyecto) y expone
  `ruta_insumos(...)` y `ruta_salidas(...)`. Todo acceso a datos pasa
  por estas funciones. Si la variable no resuelve, fallo inmediato con
  mensaje claro indicando cómo configurarla.
- **`.Renviron.example`** en la raíz del repo documenta la variable con
  ejemplos por sistema operativo (macOS/Windows).
- Proyectos 100% públicos usan **raíz unificada**: `20_insumos/` y
  `40_salidas/` viven en el repo y se versionan si el tamaño lo permite
  (sección 8.2).

### 6.3 `.gitignore` blindado (proyectos con datos sensibles)

```
# Datos (defensa en profundidad: las carpetas viven fuera del repo,
# pero se blindan igual por si alguien las recrea localmente)
20_insumos/
40_salidas/
*.csv
*.xlsx
*.parquet
*.rds
*.sqlite
*.db
*.feather

# Excepciones para datos sintéticos y de ejemplo
!20_insumos/publico/ejemplos/

# Credenciales
.env
.Renviron
*credentials*
*secret*
*token*
*password*

# Sistema
.Rproj.user/
.Rhistory
.RData
.vscode/
.idea/
.DS_Store
Thumbs.db
# Nota: *.Rproj SÍ se versiona (es el ancla del proyecto; sin él,
# here::here() no resuelve en otra máquina). Solo .Rproj.user/ se ignora.

# Backups locales (_archivo/ se versiona desde v6.0, §1.5: no va aquí;
# los datos que caigan en él siguen ignorados por las extensiones de arriba)
*.bak

# Outputs accidentales en raíz y scripts de diagnóstico
/*.docx
/*.pdf
/*.html
/diagnostico_*.md
/verificar_*.R
/listar_*.R

# Outputs temporales
*_freeze/
.quarto/
```

Para proyectos públicos, omitir el bloque de datos y conservar el resto.

### 6.4 Marco normativo

- **Chile:** Ley 19.628 (vida privada); Ley 21.719 (protección de datos,
  vigente desde diciembre 2026); Ley 19.223 (delitos informáticos);
  Ley 21.663 (Ciberseguridad); Ley 21.180 (Transformación Digital);
  Ley 21.658 (Secretaría de Gobierno Digital); D.S. 83/2005 MINSEGPRES
  (seguridad y confidencialidad de documentos electrónicos); Estrategia
  de Datos del Estado.
- **Agencia de Calidad (v6.1).** El régimen depende de cómo llegó el dato:
  - **Publicado por la Agencia tal cual** (resultados por establecimiento de
    sus bases de acceso público, con el RBD como identificador, y de su
    buscador de resultados, que los muestra por nombre y RBD): se usa con
    nombre y RBD del establecimiento educacional, citando la fuente. Solo es
    de este régimen lo que la Agencia publicó así, no un resultado por
    establecimiento que el equipo calcula desde una base de los otros dos.
  - **Bases recibidas bajo las Condiciones de Uso de Bases de Datos** (bases
    con información desagregada a nivel de alumno, entregadas mediante el
    Formulario de Solicitud que firman el representante institucional y el
    investigador): rige el texto vigente de las Condiciones
    (`https://www.agenciaeducacion.cl/wp-content/uploads/2021/07/Condiciones-de-Uso-BD-Agencia.pdf`,
    consultado el 2026-10-08). En lo esencial: uso solo para los fines de la
    Propuesta de Investigación y sin fines de lucro; en publicaciones y
    documentos de trabajo no se identifica a alumnos, padres, profesores ni
    directores, ni a establecimientos, tampoco con ejemplos; las bases no se entregan, en todo ni
    en parte, a personas ajenas al equipo declarado ni a otras instituciones,
    departamentos, unidades o equipos, aunque sean del mismo servicio; acceso
    solo del equipo declarado, con el listado actualizado entregado a la
    Agencia si el equipo cambia, y quien sale del equipo no se lleva los
    datos; nota de reconocimiento, cita y envío de un ejemplar a la Agencia
    en toda publicación o documento de trabajo que use las bases. Ante un uso
    no permitido, la Agencia puede pedir la devolución de las bases y negar
    el acceso futuro. Regla de la casa, más estricta que la fuente: tampoco
    se identifica a apoderados ni a docentes, y la prohibición rige también
    en logs y salidas intermedias. Ante una duda de
    interpretación, manda el texto de las Condiciones, no este resumen.
  - **Cualquier otro dato de la Agencia que no sea de acceso público**
    (plataforma de resultados para sostenedores, bases o cuestionarios
    pedidos por Transparencia u otro canal): se trata como el segundo régimen mientras
    una decisión documentada en `50_documentacion/activa/decisiones/` no diga
    otra cosa.
  - Un output que combina regímenes sigue el más estricto, y un resultado
    calculado desde una base del segundo o del tercer régimen sigue en ese
    régimen aunque esté agregado por establecimiento. Cada proyecto declara en
    su `gobernanza_datos.md` cuál le aplica.
  - Principios CIA según NCh-ISO 27001:2013 y 27002:2009 (Política General
    de Seguridad, REX 1440/2014 y REX 1459/2016).
- **Internacional:** GDPR y principios OCDE como referencia.

Decisiones técnicas con implicancia normativa se documentan en
`50_documentacion/activa/decisiones/`.

---

## 7. Escáner de estructura (`00_escanear_proyecto.R`)

### 7.1 Propósito y disparadores

Mecanismo para que cualquier agente sepa dónde está parado sin deducir
rutas. Ejecutar: (1) al abrir sesión sobre un proyecto en curso; (2)
tras reorganizar estructura; (3) antes de cerrar sesión; (4) cuando un
asistente pierde referencia (regla 0.2).

### 7.2 Alcance y exclusiones

- Escanea SOLO la raíz de código (basado en `here` + `fs`).
- Excluye carpetas ocultas y de sistema: `.git/`, `.Rproj.user/`,
  `renv/`, `.quarto/`.
- **Excluye árboles de dependencias de terceros:** `node_modules/`,
  `packrat/`, `venv/`. Es código que el proyecto no escribe ni mantiene;
  contarlo infla los totales y esconde la estructura propia bajo miles de
  archivos ajenos. (En `slep_aprendizajes_ep`, incluirlo hacía declarar 461
  archivos donde el proyecto tiene 289.)
- **Jamás escanea la raíz de datos en OneDrive.** El snapshot se
  versiona en Git; mapear el data root filtraría nombres de archivos
  con información sensible. Si se necesita inventariar datos, es una
  operación separada, manual y nunca versionada.
- `_archivo/` se excluye o incluye según preferencia del proyecto
  (parámetro al inicio del script).

### 7.3 Output

En `50_documentacion/estructura/`:

- Snapshots sellados: `YYYYMMDD_HHMMSS_estructura.txt` y
  `YYYYMMDD_HHMMSS_estructura.md` (mismo contenido; el `.md` optimizado
  para adjuntar a sesiones).
- Aliases estáticos `estructura_actual.txt` y `estructura_actual.md`,
  siempre copia del snapshot más reciente.
- Contenido: header (raíz, fecha, totales), árbol completo con tamaños,
  conteo por extensión.

### 7.4 Poda estricta de snapshots (retención = 2)

El escáner mantiene **únicamente los 2 timestamps sellados más
recientes** (cada uno con su par `.txt`/`.md`). Algoritmo atómico, en
este orden:

1. Escribir el snapshot nuevo (par `.txt`/`.md` con timestamp).
2. Actualizar los aliases `estructura_actual.*` copiando el nuevo.
3. Solo si 1 y 2 terminaron sin error: listar los archivos que calzan
   con `^\d{8}_\d{6}_estructura\.(txt|md)$`, ordenar por timestamp
   descendente, conservar los 2 timestamps más recientes y eliminar
   todo lo anterior.
4. Los aliases nunca se podan. Cualquier archivo que no calce con el
   patrón no se toca.

Si la escritura del snapshot nuevo falla, no se poda nada: la corrida
fallida no puede destruir el histórico existente.

---

## 8. Inicialización de proyectos nuevos (bifurcación por sensibilidad)

Al iniciar un proyecto nuevo, la **primera decisión obligatoria** es el
nivel de sensibilidad de los datos. De ella depende la arquitectura. El
asistente debe formularla explícitamente si el usuario no la declaró.

### 8.1 Pregunta de bifurcación

> ¿El proyecto procesará en algún punto datos personales o protegidos
> (RUT, nombres de estudiantes, asistencia nominal, resultados SIMCE
> individuales, datos de funcionarios)?

Ante duda, tratar como sensible: bajar de sensible a público es
trivial; subir de público a sensible exige limpiar historial de Git.

### 8.2 Rama A — Proyecto 100% público

Raíz unificada en el repo:

1. Crear la estructura canónica completa (sección 1.1), incluidas
   `20_insumos/` y `40_salidas/` dentro del repo.
2. `.gitignore` estándar sin el bloque de datos (sección 6.3).
3. `10_utils/10_configuracion.R` con rutas vía `here::here()`
   exclusivamente; sin variable de entorno ni data root externo.
4. Resto del checklist común (8.4).

### 8.3 Rama B — Proyecto con datos privados o sensibles

Estructura bifurcada obligatoria:

1. **Repo (raíz de código)** en `~/Projects/<nombre_proyecto>`:
   estructura canónica SIN `20_insumos/` ni `40_salidas/`.
2. **Raíz de datos** en OneDrive institucional:
   `<WORKSPACE_DATA_ROOT>/<nombre_proyecto>/{20_insumos,40_salidas}/`
   (creación manual del usuario o instrucción de una línea; no requiere
   script).
3. **Variable de entorno** `<NOMBRE_PROYECTO_MAYUS>_DATA_ROOT` agregada
   a `~/.Renviron` apuntando a la raíz de datos (regla de nombres de
   6.2).
4. **`.gitignore` blindado** completo (6.3) desde el primer commit.
5. **`10_utils/10_resolver_rutas.R`** copiado idéntico desde
   `herramientas_dev/` y **`10_utils/10_configuracion.R`** con
   `PROYECTO_ID`, `obtener_data_root_proyecto()` (con caché),
   `ruta_insumos()` y `ruta_salidas()`.
6. **`.Renviron.example`** en la raíz del repo con la variable
   documentada y ejemplos por sistema operativo.
7. **Validación obligatoria antes del primer commit:**

   ```r
   source(here::here("10_utils", "10_configuracion.R"))
   obtener_data_root_proyecto()   # ruta válida
   dir.exists(ruta_insumos())     # TRUE
   dir.exists(ruta_salidas())     # TRUE
   ```

8. **README** con sección "Configuración inicial en una máquina nueva"
   (clonar, copiar `.Renviron.example` a `~/.Renviron`, ajustar la ruta,
   reiniciar R, validar) y aviso explícito: "Este repositorio NO
   contiene datos reales. Los datos se obtienen de [fuente] y se colocan
   en la raíz de datos externa."

El script `scaffold_proyecto.R` de `herramientas_dev/` automatiza ambas
ramas mediante el parámetro `maneja_datos_sensibles` y deja instalado el
escáner, el `.gitignore` correspondiente y los stubs de configuración.

### 8.4 Checklist común de inicio (ambas ramas)

- [ ] Estructura de carpetas creada según la rama.
- [ ] `00_run_all.R` con stub funcional y `00_escanear_proyecto.R` en raíz.
- [ ] `10_utils/10_utils.R` con bootstrapping (`instalar_si_falta`, `log_msg`).
- [ ] Guarda `asegurar_locale_utf8()` instalada en el punto de arranque
      (§5.2bis), `LANG` en los workflows que ejecuten R, y marcador
      `50_documentacion/activa/50_locale_utf8.md` depositado.
- [ ] Git inicializado, `.gitignore` correcto, primer commit.
- [ ] `README.md` mínimo.
- [ ] `POLITICA_PROYECTO.md` (este documento) y
      `SETTINGS_Y_PROMPTS_OPERACIONALES.md` copiados a
      `50_documentacion/activa/` (o disponibles en la knowledge base
      del Project).
- [ ] `CLAUDE.md` copiado a la raíz del repo.
- [ ] Primer escaneo ejecutado.
- [ ] Rama B: validación del punto 8.3.7 ejecutada y en verde.

---

## 9. Migración de proyectos existentes

No improvisar: protocolos detallados en
`SETTINGS_Y_PROMPTS_OPERACIONALES.md` (secciones 4.2 y 4.3) con el
motor `99_reorganizar_estructura_PLANTILLA.R`. Reglas no negociables,
independiente de quién ejecute:

1. Diagnóstico de referencias literales en código ANTES del mapeo (no
   solo `here::here()`: también `file.path()`, `test_path()`,
   comentarios, tests). Sin él, los regex de reescritura fallan en
   silencio.
2. `DRY_RUN <- TRUE` obligatorio primero; el reporte se revisa antes
   del modo real. Mantener esta postura incluso ante presión del
   usuario por ir más rápido.
3. Commit limpio en Git antes del modo real.
4. Backups `.bak` se preservan hasta validar end-to-end.
5. No reescribir rutas en `andamios/` (única excepción: la migración del
   legado de encargos, regla 1.3.2 punto 8, que corre como encargo propio y
   no dentro de una migración estructural).
6. No combinar fases (renombrar carpetas, renombrar archivos, reescribir
   código: tres operaciones, tres validaciones).
7. No mezclar la migración con otros tipos de cambio (refactors,
   bugfixes, features van en sesiones y commits separados).
8. No borrar carpetas históricas sin verificar copia íntegra.
9. Registrar cada cambio en `_archivo/log_reorganizacion.csv` (tipo,
   ruta vieja, ruta nueva, ocurrencias, timestamp).
10. Validación post-migración antes de borrar `.bak`: reiniciar R,
    tests, orquestador end-to-end, verificación visual.

Migrar solo proyectos con trabajo sostenido por delante; una migración
a medias es peor que no migrar.

---

## 10. Documentación mínima del proyecto

- **`README.md`:** qué hace, cómo correr el pipeline, estructura
  (referencia a esta política), de dónde obtener los datos (sin
  incluirlos), configuración de máquina nueva (Rama B), aviso de
  gobernanza si aplica.
- **`50_documentacion/activa/documentacion_tecnica_vN.md`:** decisiones
  arquitectónicas vigentes, constantes, convenciones específicas.
- **`50_documentacion/activa/gobernanza_datos.md`** (obligatorio en
  proyectos con datos sensibles): qué datos maneja el proyecto,
  categoría según Ley 21.719 (personales / sensibles / de NNA), quién
  tiene acceso, dónde se almacenan los datos reales, base legal del
  tratamiento, período de retención, procedimiento ante incidente de
  seguridad.
- **`LICENSE`** (al publicar en repo remoto): MIT sugerida para el
  código, con cláusula explícita de que no aplica a los datos.
- **`50_documentacion/activa/decisiones/`:** una decisión por archivo,
  autocontenida, con alternativas y justificación.
- **`50_documentacion/traspasos/`:** cierres de sesión
  `traspaso_cierre_vNN.md`.
- **`50_documentacion/activa/backlog_acumulativo.md`** (obligatorio a
  partir de la segunda sesión): backlog acumulativo del proyecto. Nombre
  canónico exacto: `backlog_acumulativo.md`; ubicación canónica:
  `50_documentacion/activa/`. Estructura interna: cinco secciones en
  este orden — Objetivo del proyecto, Nota metodológica, Clasificación
  temática, Resumen estadístico por sesión, Detalle cronológico. Ver
  protocolo completo en `SETTINGS_Y_PROMPTS_OPERACIONALES.md` §2.2.5.
  En el primer cierre el backlog va embebido en el traspaso; a partir
  del segundo cierre se extrae a este archivo y el traspaso referencia
  su ruta.
- **`50_documentacion/encargos/`:** un expediente por encargo autónomo
  (`50_encargo.md`, `50_log.md`, `anexos/`) y el índice derivado
  `50_indice_encargos.md` (regla 1.3.2).
- **`50_documentacion/andamios/`:** refactors ejecutados, congelados.

---

## 11. Glosario

- **Raíz de código / raíz de datos:** las dos raíces del modelo de la
  sección 6.2 (repo Git / OneDrive institucional).
- **Data root:** ruta física de la raíz de datos, resuelta por variable
  de entorno `<PROYECTO>_DATA_ROOT`.
- **Decena:** rango de 10 enteros asignado a una etapa del flujo.
- **Sub-etapa:** división interna de `30_procesamiento/` (`31_`, `32_`...).
- **Orquestador:** `00_run_all.R`, punto de entrada único del pipeline.
- **Escáner:** `00_escanear_proyecto.R` (sección 7).
- **Snapshot sellado:** par `.txt`/`.md` con timestamp emitido por el
  escáner; sujeto a poda de retención 2.
- **Traspaso:** documento de cierre que permite retomar en sesión futura.
- **Andamio:** script de refactor ejecutado, congelado como registro.
- **Expediente de encargo:** carpeta
  `50_documentacion/encargos/AAAAMM/AAAAMMDD_<tema>/` que reúne un encargo,
  su log y sus anexos desde que nace; no se mueve (regla 1.3.2).
- **Bootstrapping:** carga inicial previa a cualquier `library()`; las
  funciones de `10_utils/` no dependen de paquetes cargados.
- **DRY_RUN:** modo simulación obligatorio de toda reorganización
  estructural.
