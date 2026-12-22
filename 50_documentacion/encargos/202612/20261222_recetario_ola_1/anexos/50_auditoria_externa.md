# Auditoría externa de las 200 recetas

Pedida por Tomás el 2026-12-22, que además decidió cargarlas todas y quitar después la que no le guste. Once revisores sin contexto previo: diez releyeron las 200 páginas (20 cada uno, antes de ver lo cargado) y uno revisó el conjunto de las 396 recetas. Los hallazgos completos están en `50_auditoria_externa.json`.

| revisión | hallazgos | graves | medios | menores |
|---|---|---|---|---|
| receta por receta | 148 | 1 | 58 | 89 |
| conjunto | 30 | 6 | 11 | 13 |

Las 200 páginas abrieron. Ninguna cantidad de licor, jugo o jarabe estaba mal; lo que faltaba eran gotas de solución salina y agua fría que la carga omitía sin avisar.

## Graves, todos corregidos

- **Libra:** la nota del jarabe de eneldo decía partes iguales; son dos partes de azúcar por una de agua.
- **Gas en la coctelera (12 recetas):** los pasos mandaban agitar la soda, la tónica, la ginger beer o el espumante. Ahora van al final, y una prueba lo impide.
- **Agitado en seco (20 recetas con huevo o aquafaba):** la nota lo pedía y los pasos no. Ahora está en los pasos, con su prueba.
- **Reemplazos que quitan el sabor central:** jarabe simple por el de eneldo, hibisco, piña, jengibre, limón o grosella espinosa; soda por gaseosa de lima limón; otra fruta por plátano, endrinas o yuzu. Se quitaron, junto con cinco parecidos.
- **Reemplazo que ya está en la receta:** con licor amarillo por el verde, el Episcopal quedaba con el doble del mismo. El motor ya no lo acepta. También se quitó el orgeat como reemplazo del licor de almendra.

## Otros cambios

- La solución salina entra como una pizca de sal opcional (16 recetas) y el agua, como nota.
- Ron de coco de 35 a 40 % como ingrediente propio (5 recetas); el licor de coco queda de reemplazo.
- Copa fría en las 115 que se sirven sin hielo. En 97 la lectura no lo dice: es práctica general, no dato de la fuente.
- Autorías, historias, garnish, familias, colecciones y parentescos, según el detalle.
- Dos cantidades: jarabe de miel de Pisco Bee's Knees, de 22,5 a 20 ml (el del catálogo es más concentrado); pimienta del Vampiro, una pizca.
- Un mismo vaso se muestra con un solo nombre en las 396 recetas (alias en `catalogo/vasos.json`).

## Sin cambiar, a criterio de Tomás

- Reemplazos del destilado base que ya existían (tequila por mezcal, ron por cachaça, pisco por grappa, coñac por brandy de manzana): resuelto el mismo día, ya no valen (D28).
- Recetas casi iguales: Improved Bronx y Bronx, Reverse Martini y Astoria, los dos Fruit Cup.
- Nombres del mismo garnish escritos de varias maneras en las 196 recetas anteriores, y "Orange Bitters" en inglés.
- El papel de la piña, la naranja y el marrasquino en el comparador, y el tope de Low ABV.
