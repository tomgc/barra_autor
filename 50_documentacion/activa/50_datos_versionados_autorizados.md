# Datos versionados autorizados (barra de autor)

Lo lee la regla R1 del gancho `pre-push` de la cartera: toma los globs del primer bloque cercado. Autoriza la extensión de esas rutas, no su contenido: las reglas de credenciales y de RUT siguen corriendo en cada push.

```
catalogo/*.json    # fuente del catalogo de cocteles (D22, 2026-12-22): recetas, ingredientes, vasos, fuentes y vocabularios; 200 archivos, sin datos de personas usuarias; patron RUT de R3: 0 coincidencias (grep -rEc sobre catalogo/), con control positivo
50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/*.json    # lecturas y candidatas del encargo de la primera ola (2026-12-22): recetas publicadas y sus cantidades, sin datos de personas usuarias; el encargo mide el patron RUT de R3 sobre el expediente antes de su commit docs(log)
50_documentacion/encargos/202612/20261222_recetario_ola_2/anexos/*.json    # lecturas, correcciones y candidatas del encargo de la segunda ola (2026-12-22): recetas publicadas y sus cantidades, sin datos de personas usuarias; el encargo mide el patron RUT de R3 sobre el expediente antes de su commit docs(log)
```

Pendiente de decisión (P4): los tres anexos de encargos de octubre que informó `/apertura` (`50_candidatas.json`, `50_ingredientes_nuevos.json` y `50_t2_lotes.tsv`), ya publicados.
