# Unidades de búsqueda

Cada unidad busca hasta 21 recetas. Si no hay 21 buenas, se entregan menos: nunca se rellena con recetas dudosas. Una receta que calza en dos unidades va a la de número menor.

| unidad | tema | qué buscar |
|---|---|---|
| u01 | Punch | Punch y milk punch con cantidades para una porción. Una ponchera para muchas personas no sirve |
| u02 | Flip y cremosos | Flip, ponche de huevo, y tragos con crema o de postre |
| u03 | Cobbler, julep y smash | Las tres familias, con cualquier base |
| u04 | Tiki | Clásicos tiki y tiki modernos, sobre todo de ron |
| u05 | Café y digestivos | Tragos con café o licor de café, calientes y fríos, y tragos de sobremesa |
| u06 | Sin alcohol | Cócteles sin alcohol con nombre propio (`baseSpirit`: `none`), con ingredientes que se consigan. Sin destilados sin alcohol de una marca específica |
| u07 | Vodka | Base de vodka |
| u08 | Ron | Base de ron, salvo tiki y punch: daiquiris, highballs y tragos cortos |
| u09 | Fizz, collins, buck y mule | Las cuatro familias, con cualquier base |
| u10 | Licor, vino y cachaça | Base de licor, de vino o de cachaça. Buscar además, por nombre, Caneflower y Esmeralda (cachaça con flor de saúco) |

Los tragos en capas y los que van en vaso de shot quedan fuera: la app todavía no sabe armar sus pasos.

## Ingredientes nuevos previsibles

Si una receta los necesita, se proponen exactamente así, para que dos unidades no inventen ids distintos. Todos con `substitutes: []` e `inInitialInventory: false`.

| id | name | category | abv | otros campos |
|---|---|---|---|---|
| milk | Leche entera | other | 0 | |
| black-tea | Té negro | mixer | 0 | |
| green-tea | Té verde | mixer | 0 | |
| demerara-syrup | Jarabe de azúcar demerara | sweetener | 0 | `balanceClass: "syrup"`; la proporción, en la `note` de la línea |
| vanilla-syrup | Jarabe de vainilla | sweetener | 0 | `balanceClass: "syrup"` |
| guava-juice | Guayaba (jugo) | mixer | 0 | |
| cold-brew | Café infusionado en frío | mixer | 0 | |
| irish-cream | Crema irlandesa de whiskey | modifier | 17 | `spiritFamily: "liqueur"`, `balanceClass: "sweet-liqueur"` |
| strawberry | Frutilla | fresh | 0 | |
