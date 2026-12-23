// SPECS POR FUENTE (N2). Una receta puede traer varias specs publicadas (IBA, Difford's, Punch…).
// La primera es la de siempre; elegir otra cambia ingredientes, método y servicio, nunca la identidad de la receta.

const SPEC_FIELDS = ["ingredients", "method", "ice", "glass", "glassId", "garnish", "garnishItems", "batch", "strain", "integrate", "finalStir", "specNote"];

/** Receta con la spec elegida aplicada. Un id desconocido o ausente devuelve la receta tal cual. */
export function applySpec(recipe, specId) {
  if (!specId || specId === recipe.specId) return recipe;
  const spec = recipe.specs?.find((s) => s.id === specId);
  if (!spec) return recipe;
  const out = { ...recipe, specId };
  for (const field of SPEC_FIELDS) {
    if (spec[field] === undefined) delete out[field];
    else out[field] = spec[field];
  }
  return out;
}
