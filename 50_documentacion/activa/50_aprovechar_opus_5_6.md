# Cómo aprovechar Claude Opus 5.6 en este proyecto

Leído el 2026-12-22 en la documentación oficial (enlaces al final). Es una guía de trabajo, no una norma: si el modelo de la sesión es otro, no aplica.

## Qué trae

| dato | valor |
|---|---|
| Contexto y salida máxima | 1 millón de tokens y 128 mil tokens |
| Conocimiento | hasta octubre de 2026 |
| Esfuerzo por defecto | `medium`; el mismo nivel no rinde igual que en Opus 5.5 |
| Para qué lo recomiendan | trabajo largo de programación y de conocimiento, tareas visuales y uso de aplicaciones |
| Cuándo conviene Fable 5.2 | equipos grandes de agentes o trabajo desatendido de varios días |

## Lo que cambia nuestra forma de pedir

1. **Tareas grandes con su criterio de éxito, no listas de pasos.** Para la próxima ola: la meta, las reglas del catálogo y las pruebas que deben pasar, en un solo pedido.
2. **Mostrar en vez de describir.** Lee bien fotos, planos y capturas, y señala lo que no calza si se le pide.
3. **Primera versión, crítica de un agente nuevo y segunda versión, con un máximo de dos rondas.** Es lo que funcionó en esta sesión: la auditoría con lectores sin contexto encontró siete problemas graves que las revisiones internas no vieron.
4. **Lo visual sale simple si no se pide más.** En el primer pedido de una pantalla o ilustración conviene pedir de forma expresa un acabado mejor; en las revisiones, cambios concretos.
5. **Decir qué no debe cambiar.** "Lo que no está marcado queda como está."
6. **Una duración aproximada** acelera los trabajos largos, aunque alguno puede quedar a medias: se combina con el criterio de éxito.

## Conductas que hay que vigilar

- Repite pruebas y lee de más. La regla está en `CLAUDE.md`.
- Puede frenarse por la objeción de otro agente aunque esté equivocada, o aceptarla. En esta sesión, un arbitraje dio por buena una lectura incompleta (Brandy Daisy).
- Con esfuerzo bajo o medio, una cifra pedida sola puede salir sin cálculo: las cifras salen de un guion.
- Lo que devuelve la lectura web es un extracto y puede omitir líneas.

## Ideas para la próxima sesión

1. **Mi barra desde una foto.** Tomás adjunta fotos de sus estantes y etiquetas; el modelo identifica las botellas, su nivel a ojo y su graduación, y propone el inventario para que él lo confirme. Resuelve P5 (graduaciones y jarabe) y deja la app con su barra real.
2. **Revisión visual con capturas.** Capturas de la app en su iPhone, con lo que no le gusta marcado encima. Resuelve P3 y P8.
3. **Técnicas animadas en el Modo Barra.** Animaciones cortas en código para agitar, agitar sin hielo, revolver, colar y exprimir una piel, dentro del estilo actual y sin red.
4. **Segunda ola de recetas** en un solo encargo, con la auditoría externa como parte del encargo y no después, y con la revisión de los pasos que arma la app.

## Fuentes

- https://platform.claude.com/docs/en/models/opus-5-6/overview
- https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6
- https://claude.dev/blog/getting-the-most-out-of-opus-5-6/
