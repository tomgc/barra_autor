# Backlog acumulativo: barra de autor

Archivo canónico desde el segundo cierre (SETTINGS §2.2.5). Contenido extraído íntegro del traspaso v01 (§5), donde vivía embebido. Ninguna entrada se reescribe ni se renumera.

## Objetivo del proyecto

barra de autor es una aplicación web personal de Tomás, sin backend y publicada en GitHub Pages, que funciona como sistema operativo de una barra doméstica: registra el inventario, calcula qué cócteles se pueden preparar hoy y cuáles están a uno o dos ingredientes, ajusta specs sin perder el original, registra preparaciones, permite experimentar con variantes y sugiere qué tomar y qué comprar. Está hecha en HTML, CSS y JavaScript sin dependencias, con datos en módulos JS, ilustraciones en lápiz de colores generadas como SVG y convertidas a WebP con R. Nace el 2026-10-07.

## Nota metodológica

Un cambio es una solicitud distinguible de Tomás (un pedido, una aprobación que abre trabajo, una corrección), no cada acción técnica que la implementa. No cuentan los errores del asistente corregidos de inmediato sin pedido; sí cuentan las correcciones que Tomás pidió. La clasificación es por intención primaria de la solicitud. Fuentes del conteo: la conversación de la sesión 1 y el historial de git.

## Clasificación temática

| Categoría | N° | % | Descripción |
|---|---|---|---|
| Planificación y gobernanza | 6 | 14 | Plan, fases, pendientes registrados (p. ej. sesión de búsqueda de recetas) |
| Catálogo de recetas | 7 | 16 | Specs, unidades, alternativas de ingredientes, correcciones contra referencia (p. ej. Negroni Pajarillo) |
| Motores de cálculo | 4 | 9 | Lógica pura de disponibilidad, escala, ABV, compras (p. ej. motor de matching) |
| Ajustes de spec | 1 | 2 | Reglas de intensidad y dulce/seco (p. ej. solo vermut rosso es dulce) |
| Interfaz y experiencia | 5 | 12 | Vistas, Modo Barra, márgenes de iPhone |
| Experimentación | 2 | 5 | Laboratorio, variantes, comparador |
| Identidad visual e iconografía | 7 | 16 | Ilustraciones, marca, reglas de texto (p. ej. "barra de autor" en minúsculas) |
| Publicación y repositorio | 3 | 7 | Git, GitHub Pages, descripción del repo |
| Almanaque y fuentes | 7 | 16 | Ampliación del catálogo con recetas de fuente reconocida y criterios de qué entra (p. ej. encargo de búsqueda bibliográfica, catálogo solo con fuente) |
| Arquitectura de datos | 1 | 2 | Cómo se guardan, validan, compilan y cargan los datos de la app (p. ej. catálogo v2 con un archivo por receta) |

Recuento: 43 cambios (fuente: recuento con python sobre el reparto de esta tabla, sesión 3).

## Resumen estadístico por sesión

| Sesión | Traspasos generados | N° de cambios | Modelo | Foco |
|---|---|---|---|---|
| 1 | v01 | 20 | claude-opus-5-5 | App completa, iconografía, publicación |
| 2 | v02 | 10 | no declarado | Almanaque con fuente e ilustraciones |
| 3 | v03 | 13 | claude-opus-5-6 | Catálogo v2, 200 recetas auditadas, Noche en casa y botellas |
| Refinamientos menores no atribuibles | | 0 | | |
| **Total** | | **43** | | |

## Detalle cronológico

**Sesión 1 (2026-10-07)**

1. Planificación inicial del proyecto y decisiones D1 a D7 (`PLAN.md`).
2. Catálogo de 36 recetas y 37 ingredientes, investigado y normalizado.
3. Toda cantidad de spec se comunica con unidad (ml y oz).
4. Motores F1: disponibilidad, sustitución, búsqueda, escala, juguera, persistencia, respaldo.
5. Interfaz F1: Inicio, Recetas, ficha, Mi barra, Respaldo.
6. Modo Barra con temporizador manual e historial de preparaciones.
7. Ajustes de intensidad y dulce/seco con reglas v2 aprobadas.
8. Alternativa en jarabe para terrones y azúcar (Old Fashioned, Alfonso, Daiquiri).
9. Laboratorio y variantes versionadas.
10. Pendiente registrado: sesión dedicada a búsqueda intensa de recetas.
11. Pendiente registrado: iconografía con referencia de estilo.
12. Comparador de specs.
13. Negroni Pajarillo alineado con el IBA; hielo del Negroni y del Old Fashioned corregido.
14. Motores F3 (ABV, dilución, costo, similitud, ¿Qué tomo hoy?, compras), dashboard, PWA y README.
15. Repositorio git y publicación en GitHub Pages.
16. Descripción del repositorio para GitHub.
17. Iconografía: piloto aprobado, encargo a Claude Code y ejecución (36 + genérica + 11 vasos).
18. Corrección de márgenes seguros de iPhone (`mba-v3`).
19. Marca en minúsculas y reglas de texto (sin mayúsculas sostenidas, sin diminutivos, menos negritas) (`mba-v4`).
20. Pendiente registrado: ilustraciones para las recetas nuevas tras la búsqueda.

**Sesión 2 (2026-10-14)**

21. Búsqueda intensa de recetas (resuelve #10) con la lista mínima de Tomás (25 specs y 33 nombres): almanaque único de la app, ampliado a 90 recetas.
22. Ingredientes nombrados por tipo y nunca por marca; la marca va en `brands` como recomendación (D17).
23. Specs de la casa de Tomás reescritas y versiones propias de clásicos con criterio mixto (D16); unidades hoja y ramita, método licuado (D18).
24. Encargo de búsqueda bibliográfica (IBA y canon) en su expediente `20261007_almanaque_busqueda_bibliografica`.
25. Validación de las candidatas tras la entrevista con Tomás y carga: 218 recetas; criterios D19 (jarabe 2:1, autor desde 1990, unidades gota y pizca, bases licor, mezcal y cachaça); 6 nombres sin spec fuera.
26. Sin recetas de la casa por ahora: el Perfect Negroni gana su referencia (Ruhlman) en vez de pasar a receta propia.
27. La versión actual solo muestra recetas del almanaque con fuente (D20): 196 recetas verificadas; 22 propias archivadas en `data/recetas-propias.js`; Laboratorio visible; caché `mba-v7`.
28. Pendientes listados y ruta recomendada en `PLAN.md` §7.
29. Encargo autónomo de ilustraciones e íconos (resuelve #20, P2 y P6) en su expediente `20261014_ilustraciones_almanaque`: 169 SVG nuevos, 3 redibujos, WebP, íconos desde El Cardinale, caché `mba-v8`.
30. Evaluación del log y de sus 6 dudas contra las fuentes: solo Saturn requiere redibujo (copa sling); queda registrado como ajuste pendiente.

**Sesión 3 (2026-12-22)**

31. Coautoría de la herramienta fuera del historial: equivalencias de hashes registradas y regla para que ningún commit nuevo la lleve.
32. Ruta de la sesión aprobada y Saturn redibujado como copa sling (resuelve el ajuste pendiente de #30).
33. Arquitectura de datos auditada y rehecha: catálogo con un archivo por receta y compilador en R, specs por fuente, índices en memoria y caché propia de ilustraciones (D21, D22).
34. Funcionalidades coherentes con la meta: Modo Barra paso a paso, spec por fuente y página de ingrediente (N1 a N3).
35. Recetario muchísimo más amplio: encargo de la primera ola en su expediente `20261222_recetario_ola_1`, con 200 recetas de doble lectura.
36. Ilustraciones compuestas desde los datos de cada receta, con el estilo aprobado por Tomás (D23).
37. Noche en casa: carta para una reunión, con cantidades, compras y preparación previa (N4).
38. Estado aproximado de cada botella y lista de compras automática con lo que está por acabarse (N5, D24).
39. Carga de las 200 recetas sin validarlas una por una, con una auditoría externa previa y sus correcciones; la que no guste se quita después (D26, D27).
40. Un trago sin su ingrediente principal ya no se da por posible (D28).
41. Toda duda resuelta antes de cerrar: 7 fuentes aclaradas, 126 specs anteriores releídas, 8 recetas corregidas y el agua siempre disponible (D29, D30).
42. Guía de trabajo para aprovechar Claude Opus 5.6 en la próxima sesión, desde su documentación oficial.
43. Aclaración de este backlog: el modelo de la sesión 2 no quedó declarado y no se puede reconstruir; las fuentes del conteo son la conversación de cada sesión y el historial de git, no solo las de la sesión 1.


## Delta del backlog

- Sesión 1: 20 entradas nuevas; taxonomía inicial de 8 categorías; sin reclasificaciones.
- Sesión 2: 10 entradas nuevas; 1 categoría nueva (Almanaque y fuentes); sin reclasificaciones. Lectura: La sesión se concentró en el contenido del catálogo; la categoría nueva evita que Catálogo de recetas supere el 25 %. La iconografía vuelve a crecer por el encargo de ilustraciones.
- Sesión 3: 13 entradas nuevas; 1 categoría nueva (Arquitectura de datos); sin reclasificaciones. Lectura: La sesión duplicó el almanaque y cambió su base de datos; crecen Almanaque y fuentes, Interfaz y Motores, y nace Arquitectura de datos.
