# Evaluación: recetario_ola_2

(fuente: `50_documentacion/encargos/202612/20261222_recetario_ola_2/50_log.md` leído completo, 434 líneas)

La meta se cumplió: 210 recetas con tres lecturas, ninguna en dudas, 7 de 7 invariantes y los tres errores plantados detectados. FASE R terminó en APROBADO CON ADVERTENCIAS.

- **Muestra propia.** Seis páginas elegidas por el redactor y releídas (`negus`, `horsefeather`, `rum-barrel`, `good-hope-plantation-rum-punch`, `lemon-lime-bitters` y `treacle-no-1`): todas las cantidades coinciden con lo cargado (fuente: WebFetch, sesión redactora). Falta un paso en dos: Good Hope y Lemon Lime & Bitters se revuelven apenas después de completar, y ninguna lectura lo anotó. Es probable que haya otros casos iguales entre las 61 candidatas que se completan con algo.
- **El origen de los tres hallazgos graves estaba en la app.** No tenía agua caliente ni pasos para precalentar el vaso, revolver después del gas o colar un licuado. Anotarlo en la nota fue correcto para la corrida, y se corrigió antes de cargar: `hot-water` es un ingrediente propio, y `ice.warmGlass`, `finalStir` y `strain: true` en un licuado son pasos (D32 del plan). El detalle por receta está en `anexos/50_ajustes.md`.
- **La lista 3,** que ningún lector vio después de aplicada, se revisó fila por fila: cambia notas, perfiles y vaso frío, y ninguna cantidad.
- **La cuenta de R-22** (20 recetas dichas de 21) no deja un riesgo abierto: las 21 pasaron por tres lecturas de su página.
- **Las dudas, resueltas por la sesión redactora:**
  - Agua caliente y pasos nuevos: en la app, como se dijo.
  - Nueve recetas casi iguales a otra: se cargan todas, como dice D26. La lista queda en el log para quien quiera quitar alguna.
  - Parentescos que la página no afirma: no se declaran.
  - Good Hope: las dos líneas de triple sec se suman en una de 40 ml, con su nota.
  - Supuestos de Rum Cobbler, Screwdriver y Death in the Afternoon: se aceptan, y su nota lo dice.
  - Licuados con o sin hielo de servicio: cada uno sigue a su página.
  - Tajada de durazno: se dibuja con la pieza `fruit`.
- **La carga se ensayó en una copia:** 606 recetas y 197 ingredientes, 210 ilustraciones compuestas sin avisos y sin cambios en las anteriores, 125 pruebas de la app, 23 del compositor y 54 del revisor, sin fallas. Además, un recorrido en tamaño de teléfono con un estado de usuario anterior y sin red.
- **Para la próxima ola:** el mensaje del auditor lleva la lista cerrada de archivos (DE-01) y una pregunta directa por lo que se hace después de completar el vaso (EV-01).

## Tabla de la evaluación

| id | veredicto | origen | tipo | escapo_a | patron | accion | nota |
|---|---|---|---|---|---|---|---|
| DE-01 | confirma | encargo | texto_instalado_impreciso | conformidad | otro | checklist | Era detectable: los otros mensajes de lectura llevaban su lista cerrada y este no |
| EV-01 | corrige | encargo | texto_instalado_impreciso | tecnico | otro | checklist | Ningún mensaje preguntaba por el revuelto después de completar, y la app no tenía cómo guardarlo; faltó en dos de seis páginas releídas |
