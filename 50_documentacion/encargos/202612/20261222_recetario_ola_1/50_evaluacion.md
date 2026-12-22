# Evaluación: recetario_ola_1

(fuente: `50_documentacion/encargos/202612/20261222_recetario_ola_1/50_log.md` leído completo, 446 líneas)

Sesión redactora del 2026-12-22, la misma que armó y auditó el encargo. La meta se cumplió: 200 recetas con su fuente, 196 candidatas y 4 dudas, 77 specs revisadas, siete invariantes en PASA y FASE R en APROBADO CON ADVERTENCIAS, en 55 minutos (fuente: ficha y bloque J del log).

- **Un arbitraje estaba equivocado, y ninguna capa lo vio.** En `brandy-daisy`, la primera lectura decía "un chorro" de soda y la segunda, 10 ml. La tercera lectura dio la razón a la primera porque "la página no da cifra", y la página trae 1/3 fl oz en la lista (fuente: `https://www.diffordsguide.com/cocktails/recipe/2319/brandy-daisy`, leída dos veces en esta sesión). Se corrigió en `anexos/50_candidatas_ajustadas.json`. Es la única de las siete recetas arbitradas donde las lecturas diferían en una cantidad; las otras seis diferían en cómo se anota la línea (fuente: `anexos/50_arbitrajes.md`).
- **La muestra propia.** Además de la anterior, tres páginas elegidas por el redactor y releídas (`macunaima`, `eeyores-requiem`, `pisco-kid`) coinciden en cantidades y método con lo cargado (fuente: WebFetch, esta sesión).
- **Dos dudas se cerraron con la segunda lectura que faltaba.** `old-friend` y `ernest-rita` coinciden en todas sus cantidades (fuente: WebFetch y `anexos/50_a_u01.json`, esta sesión).
- **Las otras dos entran con la piel en la nota y el garnish.** En `search-for-delicious` y `japanese-cocktail` la piel aporta aceite y no volumen: como ingrediente, falsearía la disponibilidad y el alcohol estimado. Con esto son 200 las que esperan la validación de Tomás.
- **El valor de 30 ml por unidad era un error de la app, anterior al encargo.** Se corrigió antes de cargar nada: una unidad suma solo si es líquida o rinde jugo, y rodaja y gajo son unidades propias (D25 del plan).
- **Las 70 specs que calzan con su página** (64 confirmadas y 6 con una línea de más en la fuente, agua o solución salina) dejan de figurar como fuente por confirmar. Las 7 restantes se resolvieron al cierre de la sesión (`anexos/50_auditoria_externa.md`): 6 eran correctas y Greenpoint se corrigió.
- **Dudas menores, resueltas por la sesión:** los artículos de VinePair valen como referencia; un clásico puede no tener creador; "Coupe" pasa a "Copa coupé"; la piña en trozos usa `unit`; tres textos se corrigieron. El detalle, receta por receta, está en `anexos/50_ajustes.md`.
- **La carga se ensayó completa en una copia:** 200 recetas y 33 ingredientes nuevos, 396 recetas compiladas, 200 ilustraciones compuestas sin avisos y 113 pruebas de la app sin fallas (fuente: `R/34`, `R/11`, `R/10`, `R/30` y la sonda de pruebas, esta sesión).
- **Para la próxima ola:** la tercera lectura debe citar textual la línea en disputa, con todas las unidades que muestra la página; el lector ve un extracto y no la página (FE-03), y "no trae cifra" es justo lo que un extracto puede omitir.

## Tabla de la evaluación

| id | veredicto | origen | tipo | escapo_a | patron | accion | nota |
|---|---|---|---|---|---|---|---|
| DE-01 | confirma | encargo | premisa_refutada | no_detectable | otro | checklist | Declarar los lectores de páginas del orquestador dentro del total de subagentes |
| DE-02 | confirma | encargo | paso_inejecutable | simulacion | otro | checklist | Lo que rige desde el primer paso va en el mensaje de lanzamiento, no solo en el archivo que se abre |
| DE-03 | confirma | encargo | ambiguedad_interpretada | simulacion | otro | checklist | Regla nueva: una piel que solo aporta aceite va en la nota y el garnish |
| DE-04 | confirma | encargo | texto_instalado_impreciso | conformidad | otro | checklist | El mensaje del panel debe limitar la marca de 2:1 a `simple-syrup`, como `R/31` |
| DP-01 | confirma | protocolo | costo_desproporcionado | no_aplica | otro | revision_regla | Quince llamadas de más por medir de a una |
| EV-01 | corrige | ejecucion | otro | no_aplica | otro | checklist | Arbitraje de `brandy-daisy`: la página sí trae la cifra; la fila no estaba en el log |
