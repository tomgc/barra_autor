// MATCHING ENGINE + SUBSTITUTION ENGINE (§7, §8, §26).
// Funciones puras: reciben receta, inventario e índice de ingredientes; no leen estado global.
//
// Inventario: { [ingredientId]: { status: "available" | "half" | "low" | "empty" | "out", price?: number } }
// (qué significa cada estado: stock.js). "low" cuenta como disponible (§26) pero se informa con aviso; "empty" no.

export const MATCH = { EXACT: "exact", SUBSTITUTE: "substitute", MISSING: "missing" };

/** Lo que hay en cualquier casa: siempre disponible, y no se lleva en Mi barra. */
export const ALWAYS_THERE = new Set(["water", "hot-water"]);

export function isAvailable(inventory, ingredientId) {
  if (ALWAYS_THERE.has(ingredientId)) return true;
  const status = inventory?.[ingredientId]?.status;
  return status === "available" || status === "half" || status === "low";
}

/** Índice { id: [ingredientes que son un tipo de ese] } (kindOf). Se calcula una vez por catálogo. */
const kindsCache = new WeakMap();
export function kindsOf(ingredientsById) {
  if (!kindsCache.has(ingredientsById)) {
    const kinds = {};
    for (const i of Object.values(ingredientsById)) if (i.kindOf) (kinds[i.kindOf] ??= []).push(i.id);
    kindsCache.set(ingredientsById, kinds);
  }
  return kindsCache.get(ingredientsById);
}

/**
 * Resuelve un ingrediente de receta contra el inventario.
 * taken: los ingredientes que la receta ya pide en otras líneas. Un sustituto no puede ser uno de ellos: con licor
 * amarillo en lugar del verde, un trago mitad y mitad queda con el doble del mismo.
 * En el ingrediente principal (role "base") solo vale otra versión de lo mismo, marcada con base: true en
 * catalogo/ingredientes.json: bourbon por rye sí; tequila por mezcal no, porque ya es otro trago.
 */
export function resolveIngredient(line, inventory, ingredientsById, taken = new Set()) {
  const id = line.ingredientId;
  if (isAvailable(inventory, id)) {
    return { ...line, match: MATCH.EXACT, usedId: id, low: inventory?.[id]?.status === "low" };
  }
  // Alternativas con cantidad propia definidas en la receta (p. ej. terrón → jarabe en ml).
  const alt = (line.alternatives ?? []).find((a) => isAvailable(inventory, a.ingredientId));
  if (alt) {
    return { ...line, match: MATCH.SUBSTITUTE, usedId: alt.ingredientId, alternative: alt, substituteNote: alt.note ?? "", low: inventory[alt.ingredientId].status === "low" };
  }
  // Un tipo más específico sirve cuando la receta pide el genérico (ron jamaicano por ron), no al revés.
  const kind = (kindsOf(ingredientsById)[id] ?? []).find((k) => isAvailable(inventory, k));
  if (kind) {
    return { ...line, match: MATCH.SUBSTITUTE, usedId: kind, substituteNote: `Es un tipo de ${ingredientsById[id].name}`, low: inventory[kind].status === "low" };
  }
  const subs = ingredientsById[id]?.substitutes ?? [];
  const sub = subs.find((s) => (line.role !== "base" || s.base) && !taken.has(s.id) && isAvailable(inventory, s.id));
  if (sub) {
    return { ...line, match: MATCH.SUBSTITUTE, usedId: sub.id, substituteNote: sub.note ?? "", low: inventory[sub.id].status === "low" };
  }
  return { ...line, match: MATCH.MISSING, usedId: null, low: false };
}

/**
 * Evalúa una receta. Los ingredientes opcionales nunca bloquean ni cuentan como faltantes.
 * @param {object} options.allowSubstitutes si es false, una sustitución cuenta como faltante.
 */
export function evaluateRecipe(recipe, inventory, ingredientsById, { allowSubstitutes = true } = {}) {
  const taken = new Set(recipe.ingredients.map((l) => l.ingredientId));
  const lines = recipe.ingredients.map((line) => {
    const r = resolveIngredient(line, inventory, ingredientsById, taken);
    if (!allowSubstitutes && r.match === MATCH.SUBSTITUTE) return { ...r, match: MATCH.MISSING, usedId: null };
    return r;
  });
  const required = lines.filter((l) => !l.optional);
  const missing = required.filter((l) => l.match === MATCH.MISSING);
  const substitutions = lines.filter((l) => l.match === MATCH.SUBSTITUTE);
  return {
    recipeId: recipe.id,
    lines,
    requiredIngredients: required.map((l) => l.ingredientId),
    availableIngredients: required.filter((l) => l.match !== MATCH.MISSING).map((l) => l.ingredientId),
    missingIngredients: missing.map((l) => l.ingredientId),
    missingCount: missing.length,
    canMake: missing.length === 0,
    usesSubstitutes: substitutions.length > 0 && missing.length === 0,
    substitutions: substitutions.map((l) => ({ from: l.ingredientId, to: l.usedId, note: l.substituteNote })),
    lowStock: lines.filter((l) => l.low).map((l) => l.usedId)
  };
}

export function evaluateAll(recipes, inventory, ingredientsById, options) {
  return recipes.map((r) => evaluateRecipe(r, inventory, ingredientsById, options));
}

/** Filtros de disponibilidad (§7): "now" | "missing1" | "missing2" | "all". */
export function filterByAvailability(evaluations, filter) {
  switch (filter) {
    case "now": return evaluations.filter((e) => e.missingCount === 0);
    case "missing1": return evaluations.filter((e) => e.missingCount === 1);
    case "missing2": return evaluations.filter((e) => e.missingCount === 2);
    default: return evaluations;
  }
}

/** Inventario inicial a partir del catálogo (§5). */
export function initialInventory(ingredients) {
  return Object.fromEntries(
    ingredients.map((i) => [i.id, { status: i.inInitialInventory ? "available" : "out" }])
  );
}

/**
 * Receta lista para preparar con el inventario actual: reemplaza las líneas que usan una alternativa
 * con cantidad propia (ingrediente, cantidad y unidad de la alternativa). La receta original no cambia.
 * Las líneas reemplazadas llevan replacedFrom con la línea original.
 */
export function applyAlternatives(recipe, evaluation) {
  return {
    ...recipe,
    ingredients: recipe.ingredients.map((line, i) => {
      const alt = evaluation.lines[i]?.alternative;
      if (!alt) return line;
      const { alternatives, ...rest } = line;
      return { ...rest, ingredientId: alt.ingredientId, amount: alt.amount, unit: alt.unit, replacedFrom: { ingredientId: line.ingredientId, amount: line.amount, unit: line.unit }, alternativeNote: alt.note ?? "" };
    })
  };
}
