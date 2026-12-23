// PASOS DE PREPARACIÓN (N1). Función pura: arma los pasos desde los datos de la receta (método, hielo, vaso,
// garnish y el momento de cada línea). No reproduce el texto de ninguna fuente ni propone tiempos.
//
// Momento de una línea (stage): rinse (enjuagar el vaso), muddle (machacar), float (al final, encima),
// layer (en capas, en el orden de la receta), side (se sirve aparte). Sin stage: las líneas top completan el vaso y el resto entra en la mezcla.

const ICE_ON = { cubes: "sobre cubos", "large-cube": "sobre un cubo grande", crushed: "sobre hielo picado" };
const ICE_IN = { cubes: "con cubos", "large-cube": "con un cubo grande", crushed: "con hielo picado" };

export function lineStage(line) {
  return line.stage ?? (line.top ? "top" : "main");
}

/**
 * @returns {Array<{ action, title, text, lines: number[] }>} lines son índices de recipe.ingredients.
 * Cada línea de la receta aparece en un paso y solo en uno.
 */
export function buildSteps(recipe) {
  const at = (stage) => recipe.ingredients.flatMap((l, i) => (lineStage(l) === stage ? [i] : []));
  const { serve = "none", chilledGlass = false, dryShake = false, dryShakeLast = false, warmGlass = false } = recipe.ice ?? {};
  const glass = recipe.glass || "el vaso";
  const garnish = recipe.garnish ?? "";
  const items = recipe.garnishItems ?? [];
  const hasRim = items.some((g) => g.form === "rim");
  const inGlass = recipe.method === "build";
  const steps = [];
  const add = (action, title, text = "", lines = []) => steps.push({ action, title, text, lines });

  if (chilledGlass) add("chill", "Enfría el vaso", glass);
  if (warmGlass) add("warm", "Precalienta el vaso", `${glass}, con agua caliente que después se descarta.`);
  if (hasRim) add("rim", "Prepara el borde", garnish);
  if (at("rinse").length) add("rinse", "Enjuaga el vaso", "Cubre el interior y descarta el exceso.", at("rinse"));
  if (at("muddle").length) add("muddle", "Machaca", inGlass ? (recipe.strain === false ? "En la coctelera o en otro vaso; después vuelca todo al de servir, sin colar." : `En el vaso (${glass}).`) : "En el recipiente donde vas a mezclar.", at("muddle"));

  const main = at("main");
  if (inGlass) {
    // integrate: false cuando la receta no se revuelve nunca, como un terrón que queda entero en el fondo.
    if (main.length) add("build", "Arma en el vaso", [glass, ICE_IN[serve]].filter(Boolean).join(", "), main);
    if (main.length > 1 && recipe.integrate !== false) add("integrate", "Integra con suavidad");
    // En capas: lo más denso primero, cada línea sobre la anterior.
    if (at("layer").length) add("layer", "Vierte en capas", `${glass}, de a una y en este orden, lento sobre el dorso de una cuchara para que no se mezclen.`, at("layer"));
  } else if (recipe.method === "blend") {
    if (main.length) add("add", "Agrega a la licuadora", "", main);
    add("blend", "Licúa con hielo");
    // Un licuado se vierte tal cual, salvo que la receta pida colarlo.
    if (recipe.strain === true) add("strain", "Cuela", [glass, ICE_ON[serve] ?? "sin hielo"].join(", "));
    else add("pour", "Sirve", [glass, ICE_ON[serve]].filter(Boolean).join(", "));
  } else {
    const stir = recipe.method === "stir";
    if (main.length) add("add", stir ? "Agrega al vaso mezclador" : "Agrega a la coctelera", "", main);
    if (dryShake && !dryShakeLast) add("dry-shake", "Agita sin hielo");
    add(stir ? "stir" : "shake", stir ? "Revuelve con hielo" : "Agita con hielo");
    if (dryShake && dryShakeLast) add("dry-shake", "Retira el hielo y agita de nuevo");
    if (recipe.strain === false) add("pour", "Vierte sin colar", glass);
    else add("strain", "Cuela", [glass, ICE_ON[serve] ?? "sin hielo"].join(", "));
  }

  if (at("top").length) add("top", "Completa el vaso", "", at("top"));
  if (recipe.finalStir) add("final-stir", "Revuelve apenas", "Lo justo para integrar.");
  if (at("float").length) add("float", "Termina encima", "Con cuidado, sin mezclar.", at("float"));
  if (garnish && !/^sin (garnish|decoración)( \(.*\))?$/i.test(garnish) && !(hasRim && items.every((g) => g.form === "rim"))) add("garnish", "Decora", garnish);
  if (at("side").length) add("side", "Sirve aparte", "", at("side"));
  return steps;
}
