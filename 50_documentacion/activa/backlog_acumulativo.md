# Backlog acumulativo: barra de autor

Archivo canónico desde el segundo cierre (SETTINGS §2.2.5). Contenido extraído íntegro del traspaso v01 (§5), donde vivía embebido. Ninguna entrada se reescribe ni se renumera.

## Objetivo del proyecto

barra de autor es una aplicación web personal de Tomás, sin backend y publicada en GitHub Pages, que funciona como sistema operativo de una barra doméstica: registra el inventario, calcula qué cócteles se pueden preparar hoy y cuáles están a uno o dos ingredientes, ajusta specs sin perder el original, registra preparaciones, permite experimentar con variantes y sugiere qué tomar y qué comprar. Está hecha en HTML, CSS y JavaScript sin dependencias, con datos en módulos JS, ilustraciones en lápiz de colores generadas como SVG y convertidas a WebP con R. Nace el 2026-10-07.

## Nota metodológica

Un cambio es una solicitud distinguible de Tomás (un pedido, una aprobación que abre trabajo, una corrección), no cada acción técnica que la implementa. No cuentan los errores del asistente corregidos de inmediato sin pedido; sí cuentan las correcciones que Tomás pidió. La clasificación es por intención primaria de la solicitud. Fuentes del conteo: la conversación de la sesión 1 y el historial de git.

## Clasificación temática

| Categoría | N° | % | Descripción |
|---|---|---|---|
| Planificación y gobernanza | 3 | 15 | Plan, fases, pendientes registrados (p. ej. sesión de búsqueda de recetas) |
| Catálogo de recetas | 4 | 20 | Specs, unidades, alternativas de ingredientes, correcciones contra referencia (p. ej. Negroni Pajarillo) |
| Motores de cálculo | 2 | 10 | Lógica pura de disponibilidad, escala, ABV, compras (p. ej. motor de matching) |
| Ajustes de spec | 1 | 5 | Reglas de intensidad y dulce/seco (p. ej. solo vermut rosso es dulce) |
| Interfaz y experiencia | 3 | 15 | Vistas, Modo Barra, márgenes de iPhone |
| Experimentación | 2 | 10 | Laboratorio, variantes, comparador |
| Identidad visual e iconografía | 3 | 15 | Ilustraciones, marca, reglas de texto (p. ej. "barra de autor" en minúsculas) |
| Publicación y repositorio | 2 | 10 | Git, GitHub Pages, descripción del repo |

Recuento: 20 cambios (fuente: recuento con python sobre el reparto de esta tabla, sesión 1).

## Resumen estadístico por sesión

| Sesión | Traspasos generados | N° de cambios | Modelo | Foco |
|---|---|---|---|---|
| 1 | v01 | 20 | claude-opus-5-5 | App completa, iconografía, publicación |
| Refinamientos menores no atribuibles | | 0 | | |
| **Total** | | **20** | | |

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


## Delta del backlog

- Sesión 1: 20 entradas nuevas; taxonomía inicial de 8 categorías; sin reclasificaciones.
