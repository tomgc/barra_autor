# barra de autor

## 1. Qué es

Cocktail manager personal que funciona sin servidor: inventario de barra, recetas que puedes preparar hoy, ajustes de spec, Modo Barra, historial, Laboratorio de experimentos, comparador de specs, sugerencias ("¿Qué tomo hoy?", "¿Qué debería comprar?"), costo y ABV estimados. Funciona sin conexión una vez instalada (PWA).

Tecnología: HTML, CSS propio y JavaScript (módulos ES) sin dependencias ni paso de compilación. Se publica tal cual en GitHub Pages.

## 2. Ejecutar localmente

Los módulos ES y el service worker necesitan servirse por `http://`; abrir `index.html` con doble clic no funciona.

En la consola de R (Positron), con el proyecto abierto:

```r
servr::httd(here::here())
```

Abre la dirección que muestra la consola. Las pruebas del catálogo y los motores están en `tests.html` (misma dirección + `/tests.html`).

## 3. Desplegar en GitHub Pages

1. Sube el contenido de esta carpeta a la raíz de un repositorio (por ejemplo `tomgc/barra_autor`).
2. En GitHub: Settings → Pages → Source: rama `main`, carpeta `/ (root)`.
3. La app queda en `https://tomgc.github.io/barra_autor/`.
4. Cada vez que publiques cambios, sube `CACHE_VERSION` en `service-worker.js` (`mba-v1` → `mba-v2`) para que los teléfonos con la app instalada descarguen la versión nueva.

## 4. Modificar o agregar recetas

El catálogo se edita en `catalogo/recetas/`, un archivo JSON por receta (el nombre del archivo es el `id`). La app no lee esa carpeta: lee los módulos de `data/`, que genera un script. Favoritos, ratings, estados y notas se guardan aparte, así que editar una receta nunca borra tu historial.

1. Edita o crea `catalogo/recetas/<id>.json`. La forma más simple de empezar es copiar una parecida.
2. Compila desde la consola de R, con el proyecto abierto:

```r
source(here::here("R", "30_compilar_catalogo.R"))
```

   El script revisa todo el catálogo. Si algo está mal, lista cada error y no escribe nada. Si está bien, regenera `data/recipes.js`, `data/ingredients.js` y `data/collections.js` (no los edites a mano).
3. Sube `CACHE_VERSION` en `service-worker.js` y abre `tests.html`: todas las pruebas deben pasar.

Campos de la receta: `family`, `source` (`classic`, `riff`, `author`), `validation` (siempre `verified`, D20), `parentId` (receta de la que deriva), `collections`, `profile`, `references` (al menos una) y `specs`. `order` conserva el orden histórico y una receta nueva no lo necesita.

Cada receta tiene una o más **specs**, una por fuente. La primera es la que se muestra por defecto. Campos de la spec:

| Campo | Qué es |
|---|---|
| `source` | Fuente de la que sale; debe estar en `references`. `sourceInferred: true` marca las que falta confirmar |
| `ingredients` | Líneas con `ingredientId`, `amount`, `unit` y `role` |
| `published` (en una línea) | Cifra tal como la publica la fuente, si se convirtió |
| `stage` (en una línea) | Momento especial: `rinse` enjuagar el vaso, `muddle` machacar, `float` al final y encima, `layer` en capas y en el orden de la receta (solo con `build`), `side` aparte |
| `top`, `optional`, `alternatives` (en una línea) | Completa el vaso; no se exige; reemplazos con cantidad propia (terrón por jarabe) |
| `method`, `ice`, `glass`, `glassId` | Método, hielo, vaso como lo dice la fuente y su equivalente de `catalogo/vasos.json` |
| `garnish`, `garnishItems` | Texto y versión en datos |
| `strain: false` | Se vierte sin colar |
| `strain: true` en un licuado | Se cuela |
| `ice.warmGlass: true` | Se precalienta el vaso (tragos calientes, con `hot-water`) |
| `finalStir: true` | Se revuelve apenas después de completar el vaso |
| `batch: "sour"` | Habilita la regla de juguera para 5 o más porciones |

Un campo nuevo de la spec se agrega en `campos_spec` de `R/30_compilar_catalogo.R` y en `SPEC_FIELDS` de `js/engine/specs.js`.

`parentId` arma el árbol de familias (Recetas, "Explorar por familias"): la app calcula sola qué cambia cada receta respecto de su madre.

Los valores permitidos están en `catalogo/vocabularios.json`; las fuentes, en `catalogo/fuentes.json`.

Para cargas grandes, `R/31_revisar_candidatas.R` revisa recetas candidatas antes de validarlas: les aplica los mismos chequeos del catálogo, compara dos lecturas independientes de cada página, rechaza los datos que darían pasos malos (una bebida con gas en la mezcla, un agitado sin hielo que solo está en la nota), avisa repetidas y arma la tabla de validación. En el modo `fuentes`, "a mano" quiere decir que la página hay que leerla: la diferencia puede ser una línea sin cifra, un rango, una mezcla o un jarabe convertido. Se prueba con `Rscript R/32_probar_revision.R`.

Las validadas se cargan con `R/34_cargar_candidatas.R`: recibe las candidatas, los ingredientes nuevos y la lista de las que quedan fuera, valida todo y escribe solo si no hay errores (`--ensayo` dice qué haría sin escribir). Después se corren `R/11`, `R/10 --solo-nuevas` y `R/30`, y se sube `CACHE_VERSION`.

### Recetas propias

Las de la casa viven en `catalogo/propias/<id>.json` y se ven en "Mis recetas". Tienen la misma forma, con `source: "personal"`, `validation: "owner"` y una spec con id `casa`, sin fuente. `versionOf` dice de qué clásico es la versión. Ni el id ni el nombre pueden repetir los del almanaque. Se compilan e ilustran con los mismos guiones.

### Buscador

Las equivalencias entre idiomas viven en `catalogo/sinonimos.json`: `terminos` (valen en todos los campos), `palabras` (solo en los nombres), `frases` (varias palabras que equivalen a una) y `apodos` (otros nombres de una receta, por `id`). Cada grupo lleva palabras sueltas, con el español primero. Después de editarlo se compila con `R/30`.

## 5. Agregar ingredientes

Agrega el ingrediente en `catalogo/ingredientes.json` y compila igual que una receta. Se nombra por su tipo, nunca por la marca (la marca va en `brands`). `substitutes` lista sustituciones aceptables; con `"base": true` valen también cuando el ingrediente es el principal del trago (rye por bourbon). Sin esa marca, valen solo en las demás líneas: tequila por mezcal cambia el trago. `kindOf` indica que es un tipo de otro más general: un ron jamaicano sirve cuando la receta pide ron, pero no al revés. `abv` es una graduación de referencia y `balanceClass` indica si lo mueve el ajuste dulce/seco.

## 6. Importar y exportar

En la pestaña Respaldo:

- **Exportar** descarga `barra-de-autor-backup-AAAA-MM-DD.json` con inventario, precios, favoritos, ratings, notas, recetas personales y variantes, historial, laboratorio, lista de compras, noches, preferencias y `schemaVersion`.
- **Importar** valida el archivo (JSON, schema, IDs, estructura, duplicados, campos desconocidos) y muestra un resumen antes de aplicar. "Combinar" agrega lo nuevo y, ante un conflicto, conserva lo actual y guarda la receta entrante como copia `-importada`. "Reemplazar todo" exige confirmación.
- Los respaldos de versiones anteriores se migran con `migrateState()` (`js/storage.js`).

## 7. Cómo funciona el inventario

Se marca a ojo cuánto queda: **Más de la mitad**, **Menos de la mitad**, **Por acabarse** o **Se acabó** (en frutas, hierbas y latas: Hay, Queda poco o Se acabó). Mientras quede algo, el ingrediente cuenta como disponible; con "Por acabarse", la receta avisa. Lo que está por acabarse o se acabó entra solo a la lista de compras, y al marcarlo como listo vuelve a la barra. Lo que no es de tu barra no se repone solo: se agrega desde el final de Mi barra. Al registrar una preparación en el Modo Barra se puede ajustar cuánto quedó de lo que se usó. La lógica está en `js/engine/stock.js`. El inventario se guarda en el navegador (`localStorage`, clave `mba_inventory`). Si el navegador bloquea el almacenamiento (modo privado), la app sigue funcionando en memoria y lo avisa.

Precios (opcionales): en Mi barra → Precios, anota el precio del envase y su contenido en ml. Se usan para el costo por cóctel y para ordenar las compras.

### Noche en casa

Propone una carta corta para un número de personas con lo que hay en la barra: tragos distintos entre sí, algo liviano para empezar y lo de postre al final. Cada cóctel se puede cambiar, quitar o agregar. Calcula cantidades, compras, hielo y qué dejar listo; lo que se revuelve y no lleva frescos se embotella con el agua de su dilución. "Ver la carta para mostrar" abre una versión para los invitados. La lógica está en `js/engine/night.js`.

Lo que no sale de la receta es un supuesto grueso: 30 ml de jugo por lima, 45 por limón, 40 por mandarina, 75 por naranja y 150 por pomelo; hasta 350 g de hielo por trago, más un quinto de margen; y de una botella "más de la mitad" se cuenta con la mitad.

### Pedir ideas

Desde el Laboratorio, "Pedir ideas a Claude" escribe un mensaje con lo que hay en la barra, los gustos y lo que se busca, para pegarlo en una conversación. La respuesta se pega completa: la app lee lo que va de RECETA a FIN y la guarda como borrador. Pregunta por los ingredientes que no conoce, avisa lo que no entendió y pone al final las bebidas con gas. No se conecta a ningún servicio.

## 8. Cómo funciona el motor de disponibilidad

`js/engine/matching.js` evalúa cada ingrediente de la receta contra el inventario, en este orden:

1. **Coincidencia exacta**: el ingrediente está (queda algo).
2. **Alternativa con cantidad propia** definida en la receta (p. ej. 1 terrón → 10 ml de jarabe de goma).
3. **Tipo más específico** (`kindOf`): la receta pide ron y tienes ron jamaicano.
4. **Sustitución aceptable** del ingrediente (p. ej. Rye → Bourbon).
5. **Faltante**.

Con eso calcula `requiredIngredients`, `availableIngredients`, `missingIngredients`, `missingCount` y `canMake`. Los ingredientes `optional` no bloquean. No hay etiquetas manuales de disponibilidad.

Otros motores: escala y regla de juguera (`scaling.js`), ajustes de intensidad y dulce/seco con reglas aprobadas (`adjust.js`), ABV, dilución y costo estimados (`estimates.js`), similitud, sugerencias y compras (`discovery.js`), comparador (`compare.js`).

## 9. Agregar ilustraciones

Cada receta del catálogo tiene una ilustración en lápiz de colores. Las que no tienen una dibujada a mano se componen desde sus datos:

```r
source(here::here("R", "11_componer_ilustraciones.R"))
```

Escribe el SVG de las recetas que no tienen uno a mano (los compuestos llevan `data-origen="compuesta"` y se rehacen en cada corrida; los dibujados a mano no se tocan). El color se calcula mezclando los de `catalogo/colores.json` según el volumen de cada ingrediente; un ingrediente nuevo toma el de su tipo (`kindOf`) o avisa que le falta. Los vasos y garnish son SVG editables en `assets/cocktails/piezas/`, con su índice en `catalogo/piezas.json`. Para comparar el estilo: `Rscript R/11_componer_ilustraciones.R --muestra=muestra.png`. Su prueba es `R/33_probar_ilustraciones.R`.

Para dibujar una a mano, el flujo es SVG → WebP:

1. **Dibuja el SVG** en `assets/cocktails/src/<id-de-la-receta>.svg`. Parte de una de las plantillas aprobadas (`el-cardinale`, `pisco-sour`, `gin-tonic`): lienzo 512×512, mismos `<defs>` (filtros `paper`, `pencil`, `line` y patrones), contorno `#3B332C`, sin texto dentro de la imagen y con `role="img"` y un `aria-label` en español. Vaso, hielo y garnish salen de la receta en `catalogo/recetas/`.
2. **Genera los WebP** desde la consola de R, con el proyecto abierto:

```r
source(here::here("R", "10_ilustraciones_a_webp.R"))
```

   Con `Rscript R/10_ilustraciones_a_webp.R --solo-nuevas` convierte solo las que no tienen WebP.

   El script (paquetes `here`, `rsvg`, `webp` y `magick`) escribe `assets/cocktails/<id>.webp` (512 px) y `<id>-256.webp` (256 px), la hoja de contacto `assets/cocktails/_hoja_contacto.jpg` para revisar la coherencia del set, y **falla con `stop()` si alguna receta del catálogo queda sin SVG o sin WebP**. Los WebP existen porque los filtros SVG son caros de pintar en el teléfono con muchas tarjetas a la vez.
3. **Compila el catálogo** (sección 4): el script conecta la ilustración con su receta y avisa si falta. La app las guarda para usarlas sin red; no van en `PRECACHE`.

Recetas sin imagen (personales, Laboratorio) usan la genérica (`assets/cocktails/src/_generica.svg` → `_generica.webp`), igual que cualquier ilustración que no cargue. El Modo Barra no muestra ilustración. La cristalería vacía está en `assets/glassware/` (SVG, de referencia para dibujar nuevas recetas). La guía de estilo está en `PLAN.md` (§8) y la referencia visual en `assets/reference/`.

Las técnicas animadas del paso a paso ("Ver cómo se hace") están en `js/techniques.js` y su movimiento en `styles.css` (clases `tec-*`). `techniqueFor()` decide qué paso lleva dibujo. Usan solo `transform` y `opacity`, sin filtros SVG; con movimiento reducido queda un cuadro fijo.

## 10. Estructura JSON

Estado guardado en el navegador:

| Clave | Contenido |
|---|---|
| `mba_inventory` | `{ [ingredientId]: { status, price?, sizeMl? } }` |
| `mba_recipes` | recetas personales y variantes |
| `mba_ingredients` | ingredientes creados por el usuario |
| `mba_user_state` | `{ [recipeId]: { favorite, rating, status, notes } }` |
| `mba_preferences` | unidad, porciones, filtros |
| `mba_history` | preparaciones (fecha, receta, porciones, cantidades, ajustes, sustituciones, rating y notas de la sesión) |
| `mba_lab` | borradores del Laboratorio |
| `mba_schema_version` | versión del modelo (hoy `1`) |

### Schema de importación de una receta

Un archivo con una sola receta también se puede importar:

```json
{
  "schemaVersion": 1,
  "recipe": {
    "id": "mi-receta",
    "name": "Mi Receta",
    "family": "Sour",
    "collections": ["sours"],
    "baseSpirit": "gin",
    "ingredients": [
      { "ingredientId": "gin-london-dry", "amount": 2, "unit": "oz", "role": "base" },
      { "ingredientId": "lemon", "amount": 0.75, "unit": "oz", "role": "acid" },
      { "ingredientId": "simple-syrup", "amount": 0.5, "unit": "oz", "role": "sweetener" }
    ],
    "method": "shake",
    "ice": { "serve": "none" },
    "glass": "Coupe",
    "garnish": "Piel de limón",
    "profile": ["sour", "citrus"],
    "difficulty": 2,
    "source": "personal"
  }
}
```

- Obligatorios: `id`, `name`, `ingredients`, `method`.
- `unit`: `ml`, `oz`, `dash`, `barspoon`, `cube`, `unit`. `role`: `base`, `modifier`, `sweetener`, `acid`, `bitters`, `mixer`, `texture`.
- `method`: `stir`, `shake`, `build`. `ice.serve`: `none`, `cubes`, `large-cube`, `crushed`.
- Favorito, rating, estado y notas no van en la receta: se guardan en el estado de usuario.
- Un `ingredientId` desconocido no rompe la importación: la receta lo muestra como faltante.

Los IDs de ingredientes, colecciones y tags disponibles están en `data/ingredients.js` y `data/collections.js`.
