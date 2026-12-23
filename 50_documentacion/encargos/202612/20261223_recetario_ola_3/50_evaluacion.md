# Evaluación: recetario_ola_3

(fuente: `50_documentacion/encargos/202612/20261223_recetario_ola_3/50_log.md` leído completo, 441 líneas)

La meta se cumplió: 210 recetas con tres lecturas, ninguna en dudas, 7 de 7 invariantes y los tres errores plantados detectados. FASE R terminó en APROBADO CON ADVERTENCIAS.

- **Muestra propia.** El redactor abrió 13 páginas de las candidatas: las seis del vaso frío, `passion-fruit-caipirinha`, `moonwalk-cocktail`, `spanish-coffee`, `tia-mia`, `silent-third`, `kobra` y `french-125`. Todas las cantidades coinciden con lo cargado (fuente: WebFetch, sesión redactora).
- **Los pasos de las 210** se leyeron uno por uno después de cargarlas, junto con sus ilustraciones.
- **Las dudas, resueltas por la sesión redactora:**
  - Vaso frío: ninguna de las seis páginas lo pide. Quedan como están.
  - Nueve recetas casi iguales a otra: se cargan todas, como dice D26. La lista queda en el log para quien quiera quitar alguna.
  - Oaxacanite: basta la nota, igual que en Mezcal Sour, que agita una piel de lima.
  - Mexican Tricycle: conserva el parentesco con Bicicletta, porque su fuente cuenta esa línea.
  - Parentescos por estructura: se aceptan, porque ordenan el árbol de familias y el origen de cada receta no afirma lo que la página no dice.
  - Blood and Sand y Velasco & Sand: las dos en Manhattan, como Bronx está en Martini (un trago de vermut con jugo), y la segunda como variación de la primera.
  - `buildSteps`: se cambió. `integrate: false` quita el paso de integrar donde nada se revuelve, y un trago armado en el vaso admite `finalStir` sin que algo lo complete (D40).
- **Ajustes antes de cargar:** en `anexos/50_ajustes.md`.
- **La carga:** 830 recetas y 213 ingredientes, 210 ilustraciones compuestas sin avisos, y en las anteriores solo cambió el texto alternativo. 154 pruebas de la app, 24 del compositor y 58 del revisor, sin fallas.
- **Para la próxima ola:** los mensajes de lectura llevan las reglas de decoración de P16, el tope de Low ABV (D39) y la pregunta por lo que no se revuelve nunca (EV-01). Las palabras nuevas de los nombres van a `catalogo/sinonimos.json`.

## Tabla de la evaluación

| id | veredicto | origen | tipo | escapo_a | patron | accion | nota |
|---|---|---|---|---|---|---|---|
| EV-01 | corrige | encargo | texto_instalado_impreciso | tecnico | otro | checklist | Los mensajes no preguntaban si un trago armado en el vaso se revuelve, y la app integraba siempre; también estaba mal en dos recetas anteriores |
