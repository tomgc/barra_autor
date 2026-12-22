# Propuesta de arquitectura, recetario y funcionalidades

Fecha: 2026-12-22 (sesión 3). Estado: propuesta aprobada por Tomás el 2026-12-22 (opción "una receta, varias specs"). Etapas 1 y 2 aplicadas, con N1, N2 y N3; siguen las etapas 3 a 6.
Las cifras salen de recuentos con node sobre `data/*.js` y de mediciones en Chrome con pantalla de 390 px y procesador frenado 4 veces, hechas en esta sesión sobre el commit `508a14d`.

## 1. Conclusión

La tecnología de la app no es el problema y no conviene migrarla. El límite está en el modelo de datos: un catálogo escrito a mano en un solo archivo, con texto libre donde hacen falta datos. Se propone migrar el catálogo, no la app.

## 2. Auditoría

| # | Hallazgo | Evidencia | Efecto | Estado |
|---|---|---|---|---|
| H1 | La app redibuja todas las tarjetas en cada tecla y rearma los índices por cada nombre de ingrediente | Con 1.000 recetas: hasta 1.057 ms por tecla y 1.914 ms al abrir Inicio | La app se traba si el recetario crece | Corregido (etapa 1) |
| H2 | Las ilustraciones van en la precarga de cada versión | 421 archivos en una sola caché, unos 6 MB; si uno falla, la versión no se instala | Cada versión obliga a bajar todo; con 1.000 recetas serían unos 30 MB (proporcional a las actuales) | Corregido (etapa 1) |
| H3 | Ninguna receta tiene pasos de preparación | 0 de 196 | El Modo Barra solo muestra ingredientes y método | Etapa 2 |
| H4 | La cristalería es texto libre | 38 textos distintos; "Coupe", "Copa coupé", "Copa coupe" y "Copa cóctel" conviven | No se puede filtrar por vaso ni dibujar desde los datos | Etapa 2 |
| H5 | El garnish es texto libre | 103 textos distintos | No entra en compras ni en disponibilidad | Etapa 2 |
| H6 | Una receta guarda una sola spec aunque cite varias fuentes | 127 de 196 citan dos o más fuentes | No se sabe de cuál sale la spec; la otra versión se pierde o queda en una nota | Etapa 2 |
| H7 | Las conversiones no guardan el valor publicado | El jarabe 2:1 convertido a 1:1 (D19) queda, cuando queda, en una nota | No se puede auditar ni rehacer la conversión | Etapa 2 |
| H8 | Los ingredientes no tienen jerarquía | 72 de 141 tienen sustitutos, todos escritos a mano y de un solo nivel | "Tengo un ron" no sirve de forma pareja para todas las recetas con ron | Etapa 2 |
| H9 | Hay botellas de la barra que ninguna receta pide | 7 de 29. Cuatro no entran en ninguna: licor de coco, licor de calafate, jarabe de calafate y mandarina. Tres solo entran como sustituto: gin botánico (52 recetas), aquafaba (11) y licor de flor de saúco (1) | Consecuencia de D20: sus recetas quedaron archivadas | Etapa 3 |
| H10 | El catálogo se edita a mano en un archivo de 3.052 líneas | `data/recipes.js` | Un error de una receta puede romper la app entera | Etapa 2 |
| H11 | El estado del usuario vive en un solo navegador | `localStorage` | El teléfono y el computador no comparten barra ni historial; perder el teléfono sin respaldo es perder todo | Etapa 6 |

Lo que está bien y se conserva: el catálogo separado del estado del usuario (D4), los motores como funciones puras, las migraciones con versión y las pruebas.

## 3. Tecnología: opciones evaluadas

| Opción | Qué resuelve | Qué cuesta | Veredicto |
|---|---|---|---|
| Seguir con módulos ES y GitHub Pages | Todo lo medido, tras la etapa 1 | Nada nuevo que mantener | Se mantiene |
| Migrar a un framework con compilación (Svelte o React, con Vite y TypeScript) | Ningún hallazgo de la tabla | Reescribir la interfaz y mantener dependencias y compilación | No, por ahora |
| Agregar un servidor (Cloudflare Worker con base D1) | Solo H11 | Cuenta, acceso y respaldo | Etapa 6, como pieza aparte |

Qué haría cambiar el veredicto: varias personas usando la misma barra, fotos propias por preparación o una interfaz con mucha edición simultánea.

## 4. Modelo de catálogo propuesto (etapa 2)

Cada receta pasa a un archivo propio en `catalogo/recetas/`, y un script R valida todo y genera los `data/*.js` que la app ya sabe leer.

```
catalogo/                      fuente, se edita aquí
  recetas/<id>.json            una receta con una o más specs
  ingredientes.json            con jerarquía: ron > ron jamaicano
  vasos.json, garnish.json, tecnicas.json, fuentes.json
R/30_compilar_catalogo.R       valida y genera
data/*.js                      generado, no se edita
```

```json
{
  "id": "negroni", "name": "Negroni", "family": "Negroni", "parentId": null,
  "specs": [
    {
      "id": "iba", "source": "iba", "url": "https://...", "accessed": "2026-12-22", "default": true,
      "glass": "old-fashioned", "method": "build", "ice": "cubes",
      "ingredients": [
        { "ingredientId": "gin-london-dry", "amount": 30, "unit": "ml", "role": "base",
          "published": { "amount": 30, "unit": "ml" } }
      ],
      "garnish": [{ "ingredientId": "orange", "form": "half-slice" }],
      "steps": [{ "action": "build", "in": "glass" }, { "action": "stir" }]
    }
  ]
}
```

Decisiones incluidas:

- **Una receta, varias specs.** El Negroni es uno; la IBA y Difford's son dos specs suyas. Hoy serían dos fichas o una nota.
- **Se guarda lo publicado y lo convertido.** `published` conserva la cifra de la fuente.
- **Pasos como datos, no como texto copiado.** La app arma los pasos desde el método, el hielo, el vaso y el momento de cada línea (`stage`). Evita copiar redacción ajena.
- **Jerarquía de ingredientes.** Con `kindOf`, un tipo específico sirve cuando la receta pide el genérico (ron jamaicano por ron), no al revés. Se descartó el nivel "misma familia": daría por bueno un scotch donde va bourbon.
- **Los id de receta no cambian.** Favoritos, notas e historial siguen valiendo sin migración; el historial suma, desde ahora, qué spec se usó.
- **D20 se mantiene:** toda spec del catálogo lleva fuente.

## 5. Recetario mucho más amplio (etapa 3)

Meta propuesta: cerca de 1.000 recetas, en olas de unas 200, cada una por encargo a Claude Code en su expediente.

1. **Primera ola, por la barra real:** recetas para las 7 botellas que ninguna pide (H9) y para las bases con menos fichas: vermut (1), cachaça (2), mezcal (3), licor (3) y pisco (4).
2. **Siguientes olas, por familia:** punch, flip, cobbler, tiki, café y sin alcohol, que hoy tienen poco o nada.
3. **Fuentes:** las tres principales de hoy (Difford's, IBA y Punch) más libros históricos y bares con spec publicada. Cada spec cita su página.
4. **Control:** dos lecturas independientes de cada spec y comparación automática; lo que no coincide va a una lista de dudas y no al catálogo.
5. **Duplicados:** se comparan ingredientes y proporciones antes de cargar; una versión de algo existente entra como spec, no como receta nueva.
6. **Derechos:** se toman cantidades, vaso y técnica; no se copian textos ni fotos.

## 6. Ilustraciones desde los datos (etapa 4)

Con cientos de recetas no se dibuja una por una. Las ilustraciones actuales ya son composiciones de vaso, color del líquido, hielo y garnish; con H4 y H5 resueltos, un script R puede componerlas con las mismas piezas y el mismo trazo. Las 196 actuales se conservan. Se valida con una hoja de contacto antes de aplicarlo.

## 7. Funcionalidades nuevas

| # | Funcionalidad | Qué permite | Necesita |
|---|---|---|---|
| N1 | Modo Barra guiado | Paso a paso, con las manos ocupadas: agregar, agitar, colar, decorar | Pasos (etapa 2) |
| N2 | Specs por fuente | Ver el mismo cóctel según la IBA, Difford's o Punch, y elegir la propia | Varias specs (etapa 2) |
| N3 | Qué hago con esta botella | Página por ingrediente: recetas, sustitutos y qué más comprar para aprovecharlo | Jerarquía (etapa 2) |
| N4 (hecha) | Noche en casa | Elegir invitados y armar una carta corta, con lista de compras y preparación previa | Etapa 1 |
| N5 (hecha) | Nivel de las botellas | Cuatro estados a ojo, sin descontar mililitros (D24); lo que se acaba entra a la lista de compras | Etapa 1 |
| N6 | Mi paladar | Aprende de las calificaciones qué bases, familias y perfiles gustan más, y explica cada sugerencia | Historial con uso |
| N7 | Árbol de familias | Recorrer de la receta madre a sus variaciones, como ruta de aprendizaje | Hoy 49 recetas con `parentId`; crece con la etapa 3 |
| N8 | Conversar sobre la barra | Exportar un resumen de la barra y los gustos para pedirle ideas a Claude, e importar la receta que resulte al Laboratorio | Etapa 1; la importación ya existe |

Orden sugerido: N1, N2 y N3 con la etapa 2; N4 y N5 después; N6 a N8 al final.

## 8. Etapas

| Etapa | Contenido | Criterio de éxito |
|---|---|---|
| 1. Cimientos (aplicada) | Índices en memoria, tarjetas por tandas, caché de ilustraciones separada | 88 pruebas sin fallas; mismas vistas que antes; sin red funciona |
| 2. Catálogo v2 (aplicada) | Archivos por receta, vocabularios, specs múltiples, pasos, script R | Las 196 recetas sin cambios de cantidades, comprobado receta por receta |
| 3. Recetario | Olas de unas 200 recetas | Cada spec con fuente y doble lectura |
| 4. Ilustraciones compuestas (generador aplicado) | Generador en R | Hoja de contacto aprobada (2026-12-22) |
| 5. Funcionalidades | N1 a N8, en ese orden | Una prueba por motor nuevo |
| 6. Sincronización (opcional) | Worker y D1 | Dos equipos con la misma barra |

## 9. Efecto medido de la etapa 1

Tiempo máximo por tecla en el buscador y tiempo de apertura de Inicio, en milisegundos. El "antes" es la última de las corridas hechas; hubo variación entre ellas.

| Recetas | Tecla antes | Tecla después | Inicio antes | Inicio después |
|---|---|---|---|---|
| 196 | 194 | 135 | 491 | 146 |
| 1.000 | 1.057 | 154 | 1.914 | 225 |
| 2.000 | 1.795 | 242 | 3.311 | 321 |

Al pasar de `mba-v8` a `mba-v9` se descargaron 0 ilustraciones: las 394 guardadas se conservaron.

## 10. Resultado de la etapa 2

- 196 recetas en `catalogo/recetas/`, compiladas por `R/30_compilar_catalogo.R`. Comparadas campo a campo con el catálogo anterior: 0 diferencias en cantidades, textos y orden (solo hay campos nuevos).
- 203 specs: 7 recetas traen una segunda, leída dos veces de su página el 2026-12-22 (El Cardinale, Martinez, Hanky Panky, Vieux Carré y Last Word según Difford's; White Negroni y Mai Tai según Punch). Difford's publicó esas medidas en onzas; se convierten a 30 ml por onza, como en el resto del catálogo.
- 77 recetas citan dos o más fuentes sin que conste de cuál sale su spec: llevan `sourceInferred: true` y se confirman en la etapa 3.
- 38 textos de cristalería quedan en 19 vasos (`glassId`); el texto original se conserva. Los 103 textos de garnish tienen su versión en datos (`garnishItems`).
- Las conversiones de jarabe 2:1 que estaban solo en notas guardan ahora la cifra publicada (`published`).
- El Ramos Fizz mostraba "dry shake previo" y su fuente lo indica al final: corregido con `dryShakeLast`.
- La instalación de una versión nueva podía tomar archivos viejos de la caché del navegador. Ahora la precarga la salta (`cache: "reload"`).
