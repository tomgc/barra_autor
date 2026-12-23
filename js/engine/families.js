// ÁRBOL DE FAMILIAS (N7). De una receta madre a todo lo que salió de ella, según `parentId`. Funciones puras.

// Qué lugar ocupa una línea en el trago: lo que sale y lo que entra en el mismo lugar se cuenta como un solo cambio.
const PLACE = { base: "base", modifier: "modifier", bitters: "bitters", sweetener: "sweet", acid: "acid", texture: "rest", mixer: "rest" };
const SWEET_CLASSES = new Set(["syrup", "sweet-liqueur"]);

function placeOf(line, ingredientsById) {
  if (line.role !== "base" && SWEET_CLASSES.has(ingredientsById[line.ingredientId]?.balanceClass)) return "sweet";
  return PLACE[line.role] ?? "rest";
}

const uniqueLines = (recipe) => recipe.ingredients.filter((l, i, all) => all.findIndex((x) => x.ingredientId === l.ingredientId) === i);

/**
 * Cambios de ingredientes entre una receta y su madre. Las líneas opcionales no cuentan.
 * Devuelve [{ type: "swap", id, from } | { type: "add", id } | { type: "remove", id }]. Vacío: mismos ingredientes.
 */
export function familyChanges(parent, child, ingredientsById) {
  const inParent = new Set(parent.ingredients.map((l) => l.ingredientId));
  const inChild = new Set(child.ingredients.map((l) => l.ingredientId));
  let out = uniqueLines(parent).filter((l) => !l.optional && !inChild.has(l.ingredientId));
  let added = uniqueLines(child).filter((l) => !l.optional && !inParent.has(l.ingredientId));
  const swaps = [];
  for (const old of [...out]) {
    const next = added.find((l) => placeOf(l, ingredientsById) === placeOf(old, ingredientsById));
    if (!next) continue;
    swaps.push({ type: "swap", id: next.ingredientId, from: old.ingredientId });
    out = out.filter((l) => l !== old);
    added = added.filter((l) => l !== next);
  }
  return [
    ...swaps,
    ...added.map((l) => ({ type: "add", id: l.ingredientId })),
    ...out.map((l) => ({ type: "remove", id: l.ingredientId }))
  ];
}

/** Receta madre de toda la familia. Una madre que ya no existe (receta personal borrada) o un ciclo cortan la subida. */
export function familyRoot(recipe, recipesById) {
  const seen = new Set([recipe.id]);
  let r = recipe;
  while (r.parentId && recipesById[r.parentId] && !seen.has(r.parentId)) {
    r = recipesById[r.parentId];
    seen.add(r.id);
  }
  return r;
}

/** Familias de dos o más recetas: [{ root, count }], de la más grande a la más chica. */
export function familyList(recipes, recipesById) {
  const count = new Map();
  for (const r of recipes) {
    const root = familyRoot(r, recipesById).id;
    count.set(root, (count.get(root) ?? 0) + 1);
  }
  return [...count]
    .filter(([, n]) => n > 1)
    .map(([id, n]) => ({ root: recipesById[id], count: n }))
    .sort((a, b) => b.count - a.count || a.root.name.localeCompare(b.root.name, "es"));
}

/**
 * Árbol desde una receta: { recipe, changes, children }. Los cambios son siempre respecto de la madre inmediata.
 * Hijas ordenadas de la que menos cambia a la que más; a igual cambio, la más antigua primero.
 */
export function familyTree(root, recipes, ingredientsById) {
  const childrenOf = new Map();
  for (const r of recipes) {
    if (r.parentId) childrenOf.has(r.parentId) ? childrenOf.get(r.parentId).push(r) : childrenOf.set(r.parentId, [r]);
  }
  const build = (recipe, parent, path) => ({
    recipe,
    changes: parent ? familyChanges(parent, recipe, ingredientsById) : [],
    children: (childrenOf.get(recipe.id) ?? [])
      .filter((c) => !path.includes(c.id))
      .map((c) => build(c, recipe, [...path, c.id]))
      .sort((a, b) => a.changes.length - b.changes.length
        || (a.recipe.origin?.year ?? Infinity) - (b.recipe.origin?.year ?? Infinity) || a.recipe.name.localeCompare(b.recipe.name, "es"))
  });
  return build(root, null, [root.id]);
}

/** Tramos del recorrido, de lo más cercano a lo más lejano de la madre. */
export const FAMILY_STAGES = [
  { id: "near", label: "Un solo cambio", hint: "Lo más cercano: empieza por aquí", test: (n) => n <= 1 },
  { id: "mid", label: "Dos cambios", hint: "La idea sigue, el sabor ya es otro", test: (n) => n === 2 },
  { id: "far", label: "Tres o más", hint: "Parientes lejanos", test: (n) => n > 2 }
];
