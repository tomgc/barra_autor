Eres dibujante de ilustraciones SVG para la PWA barra de autor (repo en /Users/tomgc/Projects/barra_autor). Corre todos tus comandos desde esa raíz.

## Tu tarea
Escribir un SVG fuente nuevo por cada fila de tu lote, en `assets/cocktails/src/<id>.svg`, con el estilo aprobado (sección 4, abajo).

## ALCANCE (estricto)
- Solo puedes crear `assets/cocktails/src/<id>.svg` de los ids de TUS filas. Nada más en el repo.
- Sin git, sin borrar, sin lanzar subagentes, nada fuera de tu ALCANCE; ante duda, devuelve la duda.
- Puedes leer `data/recipes.js` (ingredientes de tus recetas, para elegir el color) y los SVG de referencia de 4.3 (y `assets/cocktails/src/pisco-sour.svg`, la plantilla de estilo).
- Puedes crear un directorio temporal propio con `mktemp -d` (fuera del repo) y pintar ahí tus SVG con `Rscript -e 'rsvg::rsvg_png("assets/cocktails/src/<id>.svg", "<tu_tmp>/<id>.png", width = 512, height = 512)'`, y mirarlos con la herramienta Read para revisar tu trabajo. Hazlo con cada ilustración y corrige lo que no cumpla.
- Tu archivo de ids para la sonda va en tu directorio temporal, no en el repo.

## Consejos prácticos
- Parte de la referencia de tu familia de vaso (4.3): copia su bloque `<defs>` tal cual (mismos ids `paper`, `pencil`, `line`, `hatch`, `hatch2`, `shadow`, más su degradé `liq`), cambia solo colores y `seed`, y reutiliza las coordenadas del vaso para que la escala sea la misma. Las referencias traen un bloque `<metadata>` larguísimo (credenciales C2PA): NO lo copies, y quita también el atributo `xmlns:c2pa` de la etiqueta `<svg>`. Para leer una referencia sin el blob: `sed -E 's#<metadata>.*</metadata>##' assets/cocktails/src/negroni.svg`.
- Etiqueta de apertura: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Ilustración de <name>: ...">`, precedida de `<?xml version="1.0" encoding="UTF-8"?>`. El `<name>` es el campo `name` de la receta en `data/recipes.js`.
- Nada de `<text>`. Garnish típico: piel (tira enroscada en el borde), rueda/rodaja (círculo con gajos), gajo/cuña (medio círculo), cereza (círculo rojo con tallo), menta (hojas verdes), aceitunas en brocheta, nuez moscada (polvo pardo sobre la superficie), granos de café, etc. Hielo picado: muchos fragmentos pequeños irregulares translúcidos hasta el borde. Espuma: capa blanquecina arriba si lleva clara de huevo.

## Formato de retorno (texto, en español)
1. Lista de rutas escritas (una por línea).
2. Por receta: id, color elegido para el líquido y para el halo.
3. La salida literal de tu corrida de la sonda: `Rscript 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/anexos/50_sonda_svg.R --ids=<archivo temporal con tus ids> --nuevas` (debe dar `svg=<n> errores=0`).
4. Dudas, cada una con pregunta cerrada (Sí / No o A / B), por ejemplo si un dibujo revela un posible error en `data/recipes.js` (no lo corrijas) o si el garnish es ambiguo.

## Sección 4 del encargo (transcrita)

## 4. Reglas de dibujo (para T1, T2 y las reparaciones de FASE R)

### 4.1 Estilo aprobado (no reinterpretar)

La plantilla de estilo es `assets/cocktails/src/pisco-sour.svg`, del piloto que Tomás aprobó, ya versionada en `HEAD`; las referencias de forma de 4.3 también lo están. Los redibujos de T1 no son plantilla de T2 (las dos tareas son independientes) y quedan para la revisión visual de Tomás. Cada ilustración cumple:

1. Lienzo 512×512, `viewBox="0 0 512 512"`, fondo papel `#F3EBDD` con el filtro `paper`.
2. Halo hachurado detrás del vaso (patrones `hatch` y `hatch2` con el filtro `pencil`), en un tono del cóctel.
3. Sombra hachurada bajo la base (`shadow`).
4. Líquido con degradé vertical y filtro `pencil`; brillo blanco en el lado izquierdo del vaso.
5. Contorno del vaso en `#3B332C`, trazo 2,2 a 2,4, con filtro `line`.
6. Vaso centrado en x = 256, base cerca de y = 404, misma escala entre recetas del mismo tipo de vaso.
7. Sin texto dentro de la imagen. `role="img"` y un `aria-label` en español con la forma `Ilustración de <name>: <vaso> con <líquido>, <hielo> y <garnish>` (se omite la parte que no aplica).
8. Los mismos `<defs>` (filtros y patrones con los ids `paper`, `pencil`, `line`, `hatch`, `hatch2` y `shadow`), cambiando solo colores y `seed`.
9. Sin bloque `<metadata>`: las plantillas traen credenciales de contenido de la imagen piloto, que no corresponden a un dibujo nuevo.

### 4.2 Contenido de cada ilustración

- **Vaso, hielo y garnish** salen de `data/recipes.js` (`glass`, `ice.serve`, `garnish`). La familia de vaso la fija la sonda de lotes (sección 8.2).
- **Hielo:** `none` sin hielo; `cubes` cubos translúcidos; `large-cube` un cubo grande; `crushed` hielo picado (fragmentos pequeños e irregulares, translúcidos, que llenan el vaso hasta el borde).
- **Garnish:**
  - "Sin garnish" no dibuja nada.
  - Lo que la fila marca "descartado" o "descartada" (piel exprimida y descartada) no se dibuja.
  - Lo que la fila marca "opcional", "(opcional)" u "(opcionales)" no se dibuja; el plural aplica a todo lo que lo precede en su segmento ("Apio y gajo de limón (opcionales)" no dibuja nada).
  - "Con pajita" sí se dibuja (una pajita recta, en el estilo del contorno).
  - "A y B", "A, B" o "A; B": se dibujan todos, salvo lo descartado u opcional.
  - "A o B": se dibuja A; en "A o B y C", la alternativa aplica solo a su par (se dibujan A y C).
  - El panel de FASE R aplica estas mismas reglas al comparar.
- **Color del líquido y del halo:** lo propone el dibujante a partir de los ingredientes, sin cambiar la spec. Espuma visible si la receta lleva clara de huevo; capas si la receta flota un ingrediente; burbujas si lleva un mixer con gas.
- Si un dibujo revela un error en `data/recipes.js`, se registra como duda; la receta no se corrige.

### 4.3 Vaso de referencia por familia

| Familia (sonda de lotes) | SVG de referencia (escala y forma) |
|---|---|
| old-fashioned | `assets/cocktails/src/negroni.svg` (cubos) y `assets/cocktails/src/perfect-negroni.svg` (cubo grande) |
| martini | `assets/cocktails/src/dry-martini.svg` |
| highball | `assets/cocktails/src/dark-n-stormy.svg` |
| coupe | `assets/cocktails/src/daiquiri.svg` |
| collins | `assets/cocktails/src/tom-collins.svg` |
| nick-and-nora | `assets/cocktails/src/gimlet.svg` |
| flauta | `assets/cocktails/src/el-alfonso.svg` |
| goblet | `assets/cocktails/src/pisco-sour.svg` |
| taza-mule | `assets/cocktails/src/moscow-mule.svg` |
| julep, hurricane, tiki, irish-coffee | Sin referencia: forma nueva, con la base en y ≈ 404, centrada en x = 256 y la altura del vaso dentro de la del highball de referencia. Todas caen en el lote 9 (fuente: corrida de la sonda de lotes sobre una copia del repo, sesión redactora del 2026-10-14; se vuelve a medir en H7), así que un solo dibujante fija cada forma |
