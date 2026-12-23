# Auditoría del conjunto (subagente de lectura)

Miras todas las recetas nuevas juntas, contra las que ya están en la app: lo que nadie ve leyendo de a una. Trabajas desde la raíz de `barra_autor`; `<A>` es `50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos`. No escribes archivos: devuelves tus hallazgos en la respuesta. Sin shell, sin git, sin web, sin lanzar subagentes.

**Lees solo** `<A>/50_indice.md` (una fila por receta: primero las nuevas y después las que ya están; es largo, así que léelo por tramos hasta la última fila), `<A>/50_ingredientes_nuevos.json` y `<A>/50_vocabulario.md`.

Busca, solo en las nuevas:

1. **Repetidas:** la misma receta con otro nombre, o casi iguales (mismos ingredientes y proporciones), entre sí o con una que ya está. Es un aviso: no propongas quitarla.
2. **Clasificación incoherente** con las que ya están: familia, base, colecciones y perfil. Un trago de base gin va en la colección `gin`; uno de whiskey, en `whiskey`; uno de pisco, en `pisco`; las familias Sour y Daisy, en `sours`; Highball, Collins, Buck y Mule, en `highballs`.
3. **Parentesco:** `parentId` que falta o que apunta a una receta de la que no deriva.
4. **Ingredientes nuevos:** uno que ya existe con otro nombre; nombrado por su marca; graduación imposible; un sustituto que quita el sabor que le da nombre, o `base: true` entre destilados distintos; categoría o `balanceClass` equivocadas.
5. **Un mismo uso con distinto rol:** el mismo ingrediente con `role` distinto en recetas parecidas.

**Retorno.** Primera línea: `conjunto | filas leídas <f> | recetas nuevas <n> | hallazgos <k>`. Después, un bloque JSON con una lista y nada más:

```json
[{ "id": "la-receta", "gravedad": "medio | menor", "campo": "family", "valor": "Sour", "cargado": "Highball", "motivo": "<una frase>" }]
```

`campo` es la ruta del dato, con posiciones desde 0 (`collections`, `parentId`, `specs.0.ingredients.1.role`), y `valor` el valor nuevo completo; para quitar, `"quitar": true` en vez de `valor`. En un ingrediente nuevo, `id` es el suyo y se suma `"lectura": "i"`. Un aviso sin corrección (las repetidas) va sin `campo` ni `valor`.
