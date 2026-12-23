# Unidades de búsqueda

Cada unidad busca hasta 21 recetas. Si no hay 21 buenas, se entregan menos: nunca se rellena con recetas dudosas. Una receta que calza en dos unidades va a la de número menor.

| unidad | tema | qué buscar |
|---|---|---|
| u01 | Shots y tragos en capas | Los que se sirven en vaso de shot y los que se arman en capas, en cualquier vaso. Sin los que se encienden con fuego y sin los que se beben dejando caer un vaso dentro de otro |
| u02 | Gin | Base de gin: clásicos anteriores a 1950 y clásicos modernos, agitados o revueltos |
| u03 | Whiskey americano y canadiense | Base de bourbon, rye, whiskey de Tennessee o canadiense |
| u04 | Whisky escocés e irlandés | Base de scotch, ahumado o no, o de whiskey irlandés |
| u05 | Tequila y mezcal | Base de tequila, de mezcal o de los dos |
| u06 | Brandy | Base de coñac, brandy, brandy de manzana, armañac, grappa o aguardiente de fruta |
| u07 | Pisco y cachaça | Base de pisco, chileno o peruano, o de cachaça |
| u08 | Calientes | Todo trago que se sirve caliente: toddies, ponches calientes, con café, té o vino, con cualquier base |
| u09 | Espumantes | Con champaña u otro espumante, spritz y tragos con cerveza o sidra |
| u10 | Vermut, jerez, oporto y amargos | Base de vino fortificado, vermut, aperitivo o amaro; sobre todo de baja graduación |

## Ingredientes nuevos previsibles

Si una receta los necesita, se proponen exactamente así, para que dos unidades no inventen ids distintos. Todos con `substitutes: []` e `inInitialInventory: false`.

| id | name | category | abv | otros campos |
|---|---|---|---|---|
| green-tea | Té verde | mixer | 0 | |
| cold-brew | Café infusionado en frío | mixer | 0 | |
| guava-juice | Guayaba (jugo) | mixer | 0 | |
| butter | Mantequilla | other | 0 | Un trozo o una nuez es 1 `unit`, con una `note`. Una mezcla de mantequilla para varias porciones se descarta |
| hard-cider | Sidra de manzana con alcohol | mixer | 5 | `spiritFamily: "beer"`, `abvNote: "Supuesto: la graduación varía según la marca"`. Tiene gas |
| lager | Cerveza rubia | mixer | 5 | `spiritFamily: "beer"`, `abvNote: "Supuesto: la graduación varía según la marca"`. Tiene gas. Toda cerveza que no sea stout se carga como `lager`, con una `note` que diga el estilo |
| pedro-ximenez-sherry | Jerez Pedro Ximénez | modifier | 17 | `spiritFamily: "sherry"`, `abvNote: "Supuesto: la graduación varía según la marca"` |
| pear-liqueur | Licor de pera | modifier | 20 | `spiritFamily: "liqueur"`, `balanceClass: "sweet-liqueur"`, `abvNote: "Supuesto: la graduación varía según la marca"` |
| jalapeno | Ají jalapeño | fresh | 0 | |
| rosemary | Romero | fresh | 0 | |
| sage | Salvia | fresh | 0 | |
| thyme | Tomillo | fresh | 0 | |
| cardamom | Cardamomo | other | 0 | |
| cinnamon-stick | Canela en rama | other | 0 | Solo si es ingrediente; si decora, va en `garnishItems` |
| nutmeg | Nuez moscada | other | 0 | Solo si es ingrediente; si decora, va en `garnishItems` |
| star-anise | Anís estrellado | other | 0 | Solo si es ingrediente; si decora, va en `garnishItems` |
