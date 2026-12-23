# Datos versionados autorizados (barra de autor)

Lo lee la regla R1 del gancho `pre-push` de la cartera: toma los globs del primer bloque cercado. Autoriza la extensión de esas rutas, no su contenido: las reglas de credenciales y de RUT siguen corriendo en cada push.

```
catalogo/*.json    # fuente del catalogo de cocteles (D22, 2026-12-22): recetas, ingredientes, vasos, fuentes y vocabularios; 200 archivos, sin datos de personas usuarias; patron RUT de R3: 0 coincidencias (grep -rEc sobre catalogo/), con control positivo
50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/*.json    # lecturas y candidatas del encargo de la primera ola (2026-12-22): recetas publicadas y sus cantidades, sin datos de personas usuarias; el encargo mide el patron RUT de R3 sobre el expediente antes de su commit docs(log)
50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/*.json    # lecturas, correcciones y candidatas del encargo de la segunda ola (2026-12-22): recetas publicadas y sus cantidades, sin datos de personas usuarias; el encargo mide el patron RUT de R3 sobre el expediente antes de su commit docs(log)
50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/*.json    # lecturas, correcciones y candidatas del encargo de la tercera ola (2026-12-23): recetas publicadas y sus cantidades, sin datos de personas usuarias; patron RUT y correos: 0 coincidencias, con control positivo
.claude/settings.json    # configuracion de Claude Code del proyecto, no es un archivo de datos
manifest.json    # manifiesto de la PWA (nombre, iconos y colores de la app), no es un archivo de datos
50_documentacion/encargos/202610/20261007_almanaque_busqueda_bibliografica/anexos/*.json    # candidatas e ingredientes del encargo de busqueda bibliografica (2026-10-07): recetas publicadas y sus cantidades, sin datos de personas usuarias; patron RUT y correos: 0 coincidencias (2026-12-22)
50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/anexos/*.tsv    # lotes del encargo de ilustraciones (2026-10-14): id, vaso, hielo y garnish de cada receta, sin datos de personas usuarias; patron RUT y correos: 0 coincidencias (2026-12-22)
```
