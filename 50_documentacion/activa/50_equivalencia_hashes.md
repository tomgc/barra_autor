# Equivalencia de hashes tras quitar la atribución

El historial de `main` se reescribió para quitar las líneas `Co-Authored-By` y `Claude-Session` (instrucción `quitar_atribucion_repo_v1.md` del kit, 2026-11-04) y se publicó. Cambiaron los hashes; los archivos de cada commit, no. Los expedientes, los logs y el traspaso v02 citan los hashes de la columna "Antes" y no se reescriben: esta tabla los traduce.

Cada par tiene el mismo árbol de archivos, la misma fecha de autor y el mismo asunto (fuente: `git log --format='%h|%T|%at|%s'` sobre `1c4bc09` y `main`, 2026-12-22). Los commits de "Antes" solo sobreviven en la copia local y git los borrará con el tiempo.

Modelo de la sesión 2: `claude-opus-5-5`, según la línea de coautoría original de sus commits. El traspaso v02 lo dejó como "no declarado".

| Antes | Ahora | Asunto |
|---|---|---|
| `1c4bc09` | `60d13f7` | docs(cierre): log de cierre v02 |
| `df383ef` | `317e6d3` | docs(cierre): traspaso v02 y backlog de sesion |
| `00b0394` | `b8f4f3c` | chore(estructura): instala el escáner y la guarda de locale del kit (51b3cae) |
| `8f4c851` | `818b8e9` | docs(backlog): extrae el backlog del traspaso v01 a su archivo canónico |
| `a1129de` | `50c45ad` | Revert "docs(cierre): traspaso v02 y backlog acumulativo en su archivo canónico" |
| `2d60116` | `7313af3` | docs(cierre): traspaso v02 y backlog acumulativo en su archivo canónico |
| `0edd844` | `8d4ce1e` | docs(plan): resultado del encargo de ilustraciones y ajuste pendiente de Saturn |
| `b738d4e` | `60bba17` | docs(log): índice de encargos con ilustraciones_almanaque auditado |
| `c124ca1` | `dbe1580` | docs(log): ilustraciones_almanaque |
| `4355d23` | `a0ad6a1` | chore(pwa): precache de las ilustraciones y CACHE_VERSION mba-v8 |
| `d153c24` | `805321d` | feat(pwa): íconos derivados de la ilustración de El Cardinale |
| `58b2a9c` | `083b76e` | feat(ilustraciones): WebP de las 196 recetas y hoja de contacto |
| `155efd1` | `4bdd394` | feat(ilustraciones): SVG del lote 9 (17 recetas) |
| `1c4c169` | `24601bb` | feat(ilustraciones): SVG del lote 8 (19 recetas) |
| `8a49894` | `fc6d729` | feat(ilustraciones): SVG del lote 7 (19 recetas) |
| `2a39049` | `b617369` | feat(ilustraciones): SVG del lote 6 (19 recetas) |
| `7d9b04c` | `802c359` | feat(ilustraciones): SVG del lote 5 (19 recetas) |
| `b8f0268` | `6c7a572` | feat(ilustraciones): SVG del lote 4 (19 recetas) |
| `0186044` | `e0830e4` | feat(ilustraciones): SVG del lote 3 (19 recetas) |
| `06e1eda` | `f73049e` | feat(ilustraciones): SVG del lote 2 (19 recetas) |
| `c24db6c` | `0459fe9` | feat(ilustraciones): SVG del lote 1 (19 recetas) |
| `8514e80` | `4f3748a` | feat(ilustraciones): redibuja El Cardinale, Gin Tonic y Scotch Highball según su spec |
| `dd380dc` | `fba969c` | docs(encargo): ilustraciones_almanaque |
| `a88cbd0` | `e048063` | docs(plan): pendientes al día y ruta recomendada |
| `d47b277` | `7edcd71` | feat(catalogo): solo recetas del almanaque con fuente (D20) |
| `d45a43e` | `4910d1d` | fix(catalogo): referencia del Perfect Negroni (Ruhlman) |
| `bd7ed74` | `5638b52` | feat(almanaque): carga las candidatas validadas y llega a 218 recetas |
| `94e8170` | `7d355e7` | docs(log): almanaque_busqueda_bibliografica |
| `521f0f8` | `94ad121` | docs(encargo): almanaque_busqueda_bibliografica |
| `65a7183` | `fb2a45a` | feat(almanaque): amplía el catálogo a 90 recetas y nombra ingredientes por tipo |
| `1f86c0e` | `38f03f6` | chore(estado): abre sesion en MacBook-Pro-de-Tomas.local |
| `d45a40d` | `2dac94d` | Cierre de sesión v01: traspaso completo (fallback manual) |
| `0a4958a` | `fe2e7c8` | PLAN: pendiente de ilustraciones para las recetas nuevas |
| `fb729a0` | `f3949af` | Marca en minúsculas (barra de autor), sin mayúsculas sostenidas, sin diminutivos, menos negritas; encabezado sólido y barra inferior compacta; caché mba-v4 |
| `723063e` | `091c4da` | Corrige márgenes seguros en iPhone: encabezado bajo la barra de estado, barra inferior y Modo Barra; caché mba-v3 |
| `acc5f0e` | `bd09e64` | Iconografía: integra ilustraciones (image en recetas, miniaturas, ficha, genérica, precache mba-v2, pruebas y README) |
| `ced97ce` | `dee33b9` | Iconografía: script R SVG→WebP, 37×2 WebP (512 y 256 px) y hoja de contacto |
| `0152abf` | `7c14d44` | Iconografía: 33 SVG de recetas, genérica y 11 vasos de cristalería (estilo de las plantillas) |
| `b9a6c5a` | `55a49d7` | Agrega CLAUDE.md del proyecto |
| `f7726aa` | `1525924` | Iconografía: plantillas aprobadas, encargo para Claude Code y PLAN v12 |
| `6586f27` | `7811fc3` | PLAN v11: app publicada en GitHub Pages |
| `ea4ba4a` | `3a4cb55` | PLAN: registro de error (correo de autor) |
| `f586780` | `eeaef0f` | PLAN v10: repositorio creado, pasos de publicación |
| `16bae74` | `903f77f` | Mi Barra de Autor: versión inicial (F1, F2 y F3) |
