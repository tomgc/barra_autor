// Pruebas de catálogo y motores. Se ejecutan en el navegador abriendo tests.html.
import { INGREDIENTS } from "../data/ingredients.js";
import { RECIPES } from "../data/recipes.js";
import { RECETAS_PROPIAS } from "../data/recetas-propias.js";
import { COLLECTIONS, GLASSES, PROFILE_TAGS } from "../data/collections.js";
import { SYNONYMS } from "../data/synonyms.js";
import { DEMO_USER_STATE } from "../data/demo-user-state.js";
import { indexById, normalizeText } from "./util.js";
import { toMl, practicalAmount, formatAmount, nominalMl, UNIT_LABELS } from "./units.js";
import { evaluateRecipe, evaluateAll, filterByAvailability, initialInventory, MATCH, applyAlternatives } from "./engine/matching.js";
import { scaleRecipe } from "./engine/scaling.js";
import { createSearch, editDistance, filterByProfile } from "./engine/search.js";
import { emptyState, migrateState, SCHEMA_VERSION } from "./storage.js";
import { exportBackup, validateBackup, applyImport } from "./backup.js";
import { createHistoryEntry, historyForRecipe, sessionRatingAverage } from "./history.js";
import { formatClock } from "./timer.js";
import { adjustRecipe, noEffectNotes } from "./engine/adjust.js";
import { UNITS, newDraft, duplicateDraft, validateDraft, draftToRecipe, suggestVariantName, slugify } from "./lab.js";
import { compareSpecs, cellDiff, defaultComparison } from "./engine/compare.js";
import { estimateAbv, estimateCost, dilutionFor } from "./engine/estimates.js";
import { levelsFor, needsRestock, safeMl, shoppingList } from "./engine/stock.js";
import { batchAmounts, batchPlan, nightMoment, nightNeeds, nightShopping, planMenu, sortMenu, splitServings } from "./engine/night.js";
import { similarRecipes, whatToDrink, shoppingSuggestions, ingredientReport } from "./engine/discovery.js";
import { opinionOf, palateSuggestions, readPalate, TASTE_PROBES } from "./engine/palate.js";
import { applySpec } from "./engine/specs.js";
import { buildIdeaMessage, ideaToDraft, matchIngredient, readIdeas, tastesOf } from "./engine/ideas.js";
import { familyChanges, familyList, familyRoot, familyTree, FAMILY_STAGES } from "./engine/families.js";
import { buildSteps, lineStage } from "./engine/steps.js";
import { TECHNIQUES, techniqueFor, techniqueSvg } from "./techniques.js";

// Spec v1 §4. Desde D20 (2026-10-14) el catálogo solo muestra recetas del almanaque con fuente:
// las 9 obligatorias de la casa viven aparte, en data/recetas-propias.js (ARCHIVED).
const MANDATORY = ["el-cardinale", "dry-martini", "vodka-martini", "lucien-gaudin", "perfect-negroni",
  "vesper", "pisco-sour", "el-claridge", "el-alfonso"];
const ARCHIVED = ["satans-tarde", "negroni-pajarillo", "elderflower-martini", "boulevardier-seco", "paper-plane-casa",
  "calafate-sour", "mandarina-mule", "highland-sauco", "vermut-cooler"];

export function runTests() {
  const results = [];
  const test = (name, fn) => {
    try {
      fn();
      results.push({ name, ok: true });
    } catch (e) {
      results.push({ name, ok: false, error: e.message });
    }
  };
  const assert = (cond, msg) => { if (!cond) throw new Error(msg); };
  const eq = (a, b, msg) => assert(JSON.stringify(a) === JSON.stringify(b), `${msg}: esperado ${JSON.stringify(b)}, obtenido ${JSON.stringify(a)}`);

  const ingById = indexById(INGREDIENTS);
  const recById = indexById(RECIPES);
  const inv0 = initialInventory(INGREDIENTS);
  const catalog = { ingredients: INGREDIENTS, recipes: RECIPES };

  // ── Datos
  test("≥30 recetas", () => assert(RECIPES.length >= 30, `hay ${RECIPES.length}`));
  test("Recetas obligatorias del almanaque presentes", () => {
    const missing = MANDATORY.filter((id) => !recById[id]);
    eq(missing, [], "faltan");
  });
  test("Catálogo solo con recetas verificadas y con fuente (D20)", () => {
    const mal = RECIPES.filter((r) => r.source === "personal" || r.validation !== "verified" || !r.references?.length).map((r) => r.id);
    eq(mal, [], "sin fuente");
  });
  test("Recetas propias: ids y nombres que no chocan con el almanaque, datos completos y clásico de origen (D36)", () => {
    const names = new Set(RECIPES.map((r) => normalizeText(r.name)));
    const glasses = new Set(GLASSES.map((g) => g.id));
    const mal = RECETAS_PROPIAS.filter((r) => recById[r.id] || names.has(normalizeText(r.name)) || r.source !== "personal" || r.validation !== "owner"
      || !glasses.has(r.glassId) || !r.image?.src?.endsWith(`/${r.id}.webp`)
      || (r.versionOf && (!recById[r.versionOf] || r.parentId !== r.versionOf)) || (r.parentId && !recById[r.parentId])
      || r.ingredients.some((l) => !ingById[l.ingredientId] || !(l.amount > 0))).map((r) => r.id);
    eq(mal, [], "propias con problemas");
    eq([RECETAS_PROPIAS.length, new Set(RECETAS_PROPIAS.map((r) => r.id)).size], [26, 26], "cantidad");
  });
  test("Recetas propias: cada línea aparece en un paso y solo en uno, y el amargo de la espuma va al final", () => {
    const mal = RECETAS_PROPIAS.filter((r) => {
      const used = buildSteps(r).flatMap((s) => s.lines).sort((a, b) => a - b);
      return JSON.stringify(used) !== JSON.stringify(r.ingredients.map((_, i) => i));
    }).map((r) => r.id);
    eq(mal, [], "líneas fuera de los pasos");
    const sour = RECETAS_PROPIAS.find((r) => r.id === "pisco-sour-casa");
    const shaken = buildSteps(sour).find((s) => s.action === "add").lines.map((i) => sour.ingredients[i].ingredientId);
    eq(shaken.includes("angostura"), false, "amargo en la coctelera");
  });
  test("Recetas de la casa fuera del almanaque (D20)", () => {
    const propias = new Set(RECETAS_PROPIAS.map((r) => r.id));
    eq(ARCHIVED.filter((id) => !propias.has(id)), [], "no están entre las propias");
    eq(ARCHIVED.filter((id) => recById[id]), [], "aún en catálogo");
  });
  test("IDs únicos (recetas e ingredientes)", () => {
    eq(new Set(RECIPES.map((r) => r.id)).size, RECIPES.length, "recetas");
    eq(new Set(INGREDIENTS.map((i) => i.id)).size, INGREDIENTS.length, "ingredientes");
  });
  test("Toda receta del catálogo tiene image.src e image.thumb con la ruta esperada", () => {
    // La existencia real de los archivos la verifica R/10_ilustraciones_a_webp.R.
    const mal = RECIPES.filter((r) => r.image?.src !== `assets/cocktails/${r.id}.webp` || r.image?.thumb !== `assets/cocktails/${r.id}-256.webp`
      || !r.image?.alt || r.image?.style !== "colored-pencil").map((r) => r.id);
    eq(mal, [], "sin image válida");
  });
  test("Ingredientes, colecciones, tags y parentId existen", () => {
    const cols = new Set(COLLECTIONS.map((c) => c.id));
    const tags = new Set([...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor].map((t) => t.id));
    const bad = [];
    for (const r of RECIPES) {
      r.ingredients.forEach((l) => { if (!ingById[l.ingredientId]) bad.push(`${r.id}:${l.ingredientId}`); });
      r.collections.forEach((c) => { if (!cols.has(c)) bad.push(`${r.id}:${c}`); });
      r.profile.forEach((t) => { if (!tags.has(t)) bad.push(`${r.id}:${t}`); });
      if (r.parentId && !recById[r.parentId]) bad.push(`${r.id}:parent`);
    }
    INGREDIENTS.forEach((i) => i.substitutes.forEach((s) => { if (!ingById[s.id]) bad.push(`${i.id}:sub:${s.id}`); }));
    Object.keys(DEMO_USER_STATE).forEach((id) => { if (!recById[id]) bad.push(`demo:${id}`); });
    eq(bad, [], "referencias rotas");
  });
  test("Cantidades válidas", () => {
    const bad = RECIPES.flatMap((r) => r.ingredients.filter((l) => !(l.amount > 0)).map((l) => `${r.id}:${l.ingredientId}`));
    eq(bad, [], "cantidades");
  });
  test("Ningún ingrediente se nombra por su marca (la marca va en brands)", () => {
    const bad = INGREDIENTS.filter((i) => (i.brands ?? []).some((b) => normalizeText(i.name).includes(normalizeText(b)))).map((i) => i.id);
    eq(bad, [], "nombres con marca");
  });
  test("Low ABV: ninguna receta con esa etiqueta pasa de 18 ml de alcohol puro (D39)", () => {
    const pure = (r) => r.ingredients.reduce((sum, l) => sum + (toMl(l.amount, l.unit) ?? 0) * (ingById[l.ingredientId].abv ?? 0) / 100, 0);
    eq([...RECIPES, ...RECETAS_PROPIAS].filter((r) => r.profile.includes("low-abv") && pure(r) > 18).map((r) => r.id), [], "con más alcohol");
  });
  test("Hojas y ramitas de menta no suman volumen", () => {
    eq([toMl(6, "leaf"), formatAmount({ amount: 6, unit: "leaf" }), formatAmount({ amount: 1, unit: "sprig" })], [null, "6 hojas", "1 ramita"], "menta");
  });
  test("Gotas y pizcas no suman volumen apreciable", () => {
    eq([formatAmount({ amount: 2, unit: "drop" }), formatAmount({ amount: 1, unit: "pinch" }), toMl(1, "pinch")], ["2 gotas", "1 pizca", null], "unidades");
  });
  test("Toda base tiene etiqueta y toda receta no personal cita una referencia", () => {
    const bases = new Set(["gin", "vodka", "whiskey", "pisco", "rum", "tequila", "brandy", "vermouth", "bitter", "wine", "liqueur", "mezcal", "cachaca", "none"]);
    eq(RECIPES.filter((r) => !bases.has(r.baseSpirit)).map((r) => r.id), [], "bases sin etiqueta");
    eq(RECIPES.filter((r) => r.validation === "verified" && !(r.references?.length)).map((r) => r.id), [], "sin referencia");
  });
  test("Toda línea usa una unidad conocida", () => {
    const ok = new Set(["ml", "oz", "dash", "barspoon", "cube", "unit", "slice", "wedge", "leaf", "sprig", "drop", "pinch"]);
    const bad = RECIPES.flatMap((r) => r.ingredients.flatMap((l) => [l, ...(l.alternatives ?? [])]).filter((l) => !ok.has(l.unit)).map((l) => `${r.id}:${l.ingredientId}`));
    eq(bad, [], "unidades");
  });

  // ── Unidades y escala
  test("1 oz = 29,5735 ml", () => eq(toMl(1, "oz"), 29.5735, "oz→ml"));
  test("Cantidad práctica: 45 ml → 1 ½ oz", () => {
    const p = practicalAmount(45, "ml", "oz");
    eq(p.amount, 1.5, "oz");
    eq(formatAmount(p), "1 ½ oz", "texto");
  });
  test("Cantidad práctica: 1,5 oz → 45 ml", () => eq(practicalAmount(1.5, "oz", "ml").amount, 45, "ml"));
  test("Escala x4 del Cardinale parte de la base", () => {
    const s = scaleRecipe(recById["el-cardinale"], 4, "ml");
    eq(s.lines.map((l) => l.scaled.amount), [160, 80, 40], "cantidades");
  });
  test("Claras se redondean hacia arriba", () => {
    const s = scaleRecipe(recById["pisco-sour"], 3, "ml");
    eq(s.lines.find((l) => l.ingredientId === "egg-white").scaled.amount, 3, "claras");
  });
  test("Regla de juguera solo en sours y desde 5 porciones", () => {
    eq(scaleRecipe(recById["pisco-sour"], 4).preparation.mode, "individual-shake", "4 porciones");
    eq(scaleRecipe(recById["pisco-sour"], 6).preparation.mode, "blender-batch", "6 porciones");
    eq(scaleRecipe(recById["negroni"], 12).preparation.mode, "standard", "negroni");
  });

  // ── Disponibilidad y sustituciones
  test("Cardinale disponible con inventario inicial", () => assert(evaluateRecipe(recById["el-cardinale"], inv0, ingById).canMake, "no disponible"));
  test("Vesper: falta Lillet (sin sustituto disponible exacto)", () => {
    const inv = { ...inv0, "dry-vermouth": { status: "out" } };
    const e = evaluateRecipe(recById["vesper"], inv, ingById);
    eq(e.missingIngredients, ["lillet-blanc"], "faltantes");
  });
  test("Sustitución: Manhattan usa bourbon en lugar de rye", () => {
    const e = evaluateRecipe(recById["manhattan"], inv0, ingById);
    assert(e.canMake && e.usesSubstitutes, "debería poder con sustitución");
    eq(e.substitutions[0].to, "bourbon", "sustituto");
  });
  test("Sin sustituciones: Manhattan pasa a faltante", () => {
    const e = evaluateRecipe(recById["manhattan"], inv0, ingById, { allowSubstitutes: false });
    eq(e.missingCount, 1, "faltantes");
  });
  test("\"Poco\" cuenta como disponible y avisa", () => {
    const inv = { ...inv0, campari: { status: "low" } };
    const e = evaluateRecipe(recById["negroni"], inv, ingById);
    assert(e.canMake, "debería poder");
    eq(e.lowStock, ["campari"], "aviso");
  });
  test("Agotado no cuenta", () => {
    const inv = { ...inv0, campari: { status: "out" } };
    eq(evaluateRecipe(recById["negroni"], inv, ingById).missingIngredients, ["campari"], "faltante");
  });
  test("Opcional no bloquea (clara en Whiskey Sour)", () => {
    const inv = { ...inv0, "egg-white": { status: "out" }, aquafaba: { status: "out" } };
    assert(evaluateRecipe(recById["whiskey-sour"], inv, ingById).canMake, "bloqueó");
  });
  test("Filtros 0/1/2 suman correctamente", () => {
    const ev = evaluateAll(RECIPES, inv0, ingById);
    const n = ["now", "missing1", "missing2"].map((f) => filterByAvailability(ev, f).length);
    const rest = ev.filter((e) => e.missingCount > 2).length;
    eq(n[0] + n[1] + n[2] + rest, RECIPES.length, "suma");
  });
  test("Inventario vacío: nada disponible", () => {
    const empty = Object.fromEntries(INGREDIENTS.map((i) => [i.id, { status: "out" }]));
    eq(filterByAvailability(evaluateAll(RECIPES, empty, ingById), "now").length, 0, "disponibles");
  });
  test("Inventario con ingrediente inexistente no rompe", () => {
    const r = { ...recById["negroni"], ingredients: [...recById["negroni"].ingredients, { ingredientId: "fantasma", amount: 1, unit: "ml", role: "modifier" }] };
    eq(evaluateRecipe(r, inv0, ingById).missingIngredients, ["fantasma"], "faltante");
  });

  // ── Búsqueda
  const finder = createSearch({
    recipes: [...RECIPES, ...RECETAS_PROPIAS], ingredients: INGREDIENTS, collectionsById: indexById(COLLECTIONS), synonyms: SYNONYMS, baseNames: { none: "Sin alcohol", rum: "Ron", gin: "Gin" },
    tagNames: Object.fromEntries([...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor].map((t) => [t.id, t.name]))
  });
  const ids = (q) => finder.search(q).hits.map((h) => h.recipe.id);
  const first = (pairs) => eq(pairs.map(([q]) => ids(q)[0]), pairs.map(([, id]) => id), "primera de la lista");
  test("Buscador: con tres letras ya sugiere", () => first([["neg", "negroni"], ["moj", "mojito"], ["dai", "daiquiri"], ["boul", "boulevardier"]]));
  test("Buscador: sin acentos, sin espacios y con ñ", () => first([["vieux carre", "vieux-carre"], ["pinacolada", "pina-colada"], ["PIÑA COLADA", "pina-colada"], ["gintonic", "gin-tonic"]]));
  test("Buscador: el nombre en otro idioma encuentra la receta", () => {
    first([["cuello de caballo", "horses-neck"], ["dama blanca", "white-lady"], ["clavo oxidado", "rusty-nail"], ["roncola", "cuba-libre"], ["last word", "last-word"]]);
    assert(ids("palabra").includes("last-word") && ids("saltamontes")[0] === "grasshopper", "por palabra suelta");
  });
  test("Buscador: el ingrediente vale en español, en inglés y por su marca", () => {
    const has = (q, ing) => ids(q).some((id) => [...RECIPES, ...RECETAS_PROPIAS].find((r) => r.id === id).ingredients.some((l) => l.ingredientId === ing));
    assert(has("strawberry", "strawberry") && has("fresa", "strawberry") && has("kahlua", "coffee-liqueur") && has("toronja", "grapefruit"), "equivalencias");
    eq(finder.searchIngredients("lemon")[0].id, "lemon", "lemon es limón");
    eq(finder.searchIngredients("campari")[0].id, "campari", "marca");
    assert(ids("TRIPLE SEC").includes("white-lady") && ids("martini specs").length >= 5, "alias y colección");
  });
  test("Buscador: corrige erratas y dice qué entendió", () => {
    first([["negrni", "negroni"], ["daikiri", "daiquiri"], ["mojto", "mojito"]].map(([q, id]) => [q, id]));
    eq(finder.search("mojto").fixes, [{ from: "mojto", to: "Mojito" }], "aviso");
    eq(finder.search("mojito").fixes, [], "sin errata no hay aviso");
  });
  test("Buscador: \"sin\" excluye un ingrediente y \"sin alcohol\" es una categoría", () => {
    const all = indexById([...RECIPES, ...RECETAS_PROPIAS]);
    const r = ids("pisco sin huevo");
    assert(r.length > 5 && r.every((id) => !all[id].ingredients.some((l) => /egg/.test(l.ingredientId))), "huevo");
    assert(ids("sin alcohol").length > 10 && ids("sin alcohol").every((id) => all[id].baseSpirit === "none"), "sin alcohol");
    eq(ids("sin cyn")[0], "sin-cyn", "un nombre que empieza con Sin no es un pedido");
    assert(ids("sin").some((id) => id === "singapore-sling"), "\"sin\" solo es el comienzo de una palabra");
  });
  test("Buscador: una palabra terminada no arrastra las que empiezan igual", () => {
    const all = indexById([...RECIPES, ...RECETAS_PROPIAS]);
    assert(ids("gin limon").every((id) => all[id].ingredients.some((l) => /gin/.test(l.ingredientId) && !/^ginger/.test(l.ingredientId)) || all[id].baseSpirit === "gin"), "gin no es ginger");
  });
  test("Buscador: si nada calza con todo, da lo más cercano; si nada se parece, vacío", () => {
    const p = finder.search("negroni unicornio");
    eq([p.partial, p.hits[0].recipe.id], [true, "negroni"], "parcial");
    eq(finder.search("xyzxyz").hits, [], "vacío");
    eq([finder.search("  ").active, finder.search("").hits.length], [false, RECIPES.length + RECETAS_PROPIAS.length], "consulta vacía devuelve todo");
  });
  test("Buscador: corrige aunque la errata exista en una historia, y entiende un pedido escrito como se habla", () => {
    const names = indexById([...RECIPES, ...RECETAS_PROPIAS]);
    assert(ids("colins").slice(0, 5).every((id) => /Collins/.test(names[id].name)), "colins");
    assert(ids("quiero algo amargo").length > 20 && ids("tragos con ron").every((id) => ids("ron").includes(id)), "pedido");
    eq(RECIPES.filter((r) => ids(r.name)[0] !== r.id).map((r) => r.id), [], "el nombre completo va primero");
  });
  test("Pasos: un terrón que queda entero no se integra, y un trago armado puede revolverse sin completar", () => {
    const actions = (id) => buildSteps(recById[id]).map((s) => s.action);
    assert(["champagne-cocktail", "el-alfonso", "moonwalk-cocktail"].every((id) => !actions(id).includes("integrate") && actions(id).includes("top")), "terrón");
    eq(actions("passion-fruit-caipirinha"), ["chill", "muddle", "build", "final-stir"], "caipirinha de maracuyá");
  });
  test("Distancia de edición", () => eq([editDistance("mojto", "mojito"), editDistance("ngeroni", "negroni"), editDistance("gin", "vodka")], [1, 1, 3], "distancias"));
  test("Filtro de perfil combinado (amargo + seco)", () => {
    const r = filterByProfile(RECIPES, ["bitter", "dry"]);
    assert(r.length > 0 && r.every((x) => x.profile.includes("bitter") && x.profile.includes("dry")), "filtro");
  });
  // ── Mi paladar (N6)
  const tastes = (quick, extra = {}) => ({ quick, userState: {}, history: [], ...extra });
  const evAll = Object.fromEntries(evaluateAll(RECIPES, inv0, ingById).map((e) => [e.recipeId, e]));
  test("Paladar: las preguntas rápidas existen en el almanaque", () => eq(TASTE_PROBES.filter((id) => !recById[id]), [], "faltan"));
  test("Paladar: con pocas opiniones no sugiere", () => {
    const s = tastes({ negroni: 1, manhattan: 1 });
    const p = readPalate(RECIPES, s);
    eq([p.ready, palateSuggestions(RECIPES, p, evAll, s)], [false, { now: [], almost: [] }], "sin base");
  });
  test("Paladar: quien prefiere lo amargo y fuerte recibe eso, con el motivo, y nada que ya opinó", () => {
    const s = tastes({ negroni: 1, "old-fashioned": 1, manhattan: 1, "pina-colada": -1, "espresso-martini": -1 });
    const p = readPalate(RECIPES, s);
    assert(p.likes.some((t) => t.key === "spirit-forward") && p.score(recById["boulevardier"]) > p.score(recById["mojito"]), "gustos");
    const { now, almost } = palateSuggestions(RECIPES, p, evAll, s);
    assert(now.length && now.every((x) => evAll[x.recipe.id].canMake && x.reasons.length && s.quick[x.recipe.id] == null), "sugerencias");
    assert(almost.every((x) => evAll[x.recipe.id].missingCount === 1), "a una botella");
  });
  test("Paladar: la calificación manda sobre la respuesta rápida, y 3 estrellas es neutral", () => {
    const s = tastes({ negroni: 1 }, { userState: { negroni: { rating: 1 }, mojito: { rating: 3 }, bramble: { favorite: true } } });
    eq([opinionOf("negroni", s).value, opinionOf("mojito", s).value, opinionOf("bramble", s).source, opinionOf("bronx", s)], [-1, 0, "favorite", null], "opiniones");
  });
  test("normalizeText", () => eq(normalizeText("  Satán's TARDE "), "satan's tarde", "texto"));

  // ── Persistencia, migraciones y respaldo
  test("migrateState completa campos faltantes", () => {
    const { state } = migrateState({ schemaVersion: 1, recipes: [] });
    eq(Object.keys(emptyState()).every((k) => k in state), true, "campos");
  });
  test("migrateState rechaza versión futura", () => {
    let threw = false;
    try { migrateState({ schemaVersion: SCHEMA_VERSION + 1 }); } catch { threw = true; }
    assert(threw, "no lanzó");
  });
  const current = { ...emptyState(), inventory: inv0, userState: { negroni: { favorite: true, rating: 4, status: "tested", notes: "" } } };
  test("Exportar → validar → sin cambios", () => {
    const v = validateBackup(JSON.stringify(exportBackup(current)), current, catalog);
    assert(v.ok, v.errors.join("; "));
    eq(v.summary.recipesNew.length, 0, "nuevas");
  });
  test("JSON inválido no rompe", () => {
    const v = validateBackup("{no es json", current, catalog);
    assert(!v.ok && v.errors.length === 1, "debería fallar con un error");
  });
  test("Receta incompleta se rechaza", () => {
    const v = validateBackup({ schemaVersion: 1, recipe: { id: "x", name: "X" } }, current, catalog);
    assert(!v.ok, "aceptó receta incompleta");
  });
  test("Receta duplicada con el catálogo se importa como copia", () => {
    const r = { ...recById["negroni"], name: "Negroni" };
    const v = validateBackup({ schemaVersion: 1, recipe: r }, current, catalog);
    assert(v.ok, v.errors.join("; "));
    const { state } = applyImport(current, v, "merge", catalog);
    eq(state.recipes.map((x) => x.id), ["negroni-importada"], "ids");
  });
  test("Campo desconocido: advierte y no rompe", () => {
    const v = validateBackup({ schemaVersion: 1, recipe: { id: "mi-receta", name: "Mi Receta", method: "shake", ingredients: [{ ingredientId: "gin-london-dry", amount: 2, unit: "oz", role: "base" }], color: "rojo" } }, current, catalog);
    assert(v.ok && v.warnings.some((w) => w.includes("color")), "sin advertencia");
  });
  test("Merge no sobrescribe favoritos existentes", () => {
    const other = { ...current, userState: { negroni: { favorite: false, rating: 1, status: "tested", notes: "" } } };
    const v = validateBackup(exportBackup(other), current, catalog);
    const { state } = applyImport(current, v, "merge", catalog);
    eq(state.userState.negroni.rating, 4, "rating");
  });

  // ── Historial y temporizador
  test("Historial guarda porciones, cantidades y sustituciones reales", () => {
    const r = recById["manhattan"];
    const h = createHistoryEntry(r, evaluateRecipe(r, inv0, ingById), scaleRecipe(r, 2, "ml"), { rating: 4, notes: " ok " });
    eq([h.servings, h.amounts[0].amount, h.amounts[0].usedId, h.substitutions[0].to, h.rating, h.notes], [2, 100, "bourbon", "bourbon", 4, "ok"], "registro");
  });
  test("Rating de sesión fuera de rango queda en 0", () => {
    const r = recById["negroni"];
    eq(createHistoryEntry(r, evaluateRecipe(r, inv0, ingById), scaleRecipe(r, 1), { rating: 9 }).rating, 0, "rating");
  });
  test("Promedio de sesiones ignora preparaciones sin rating", () => {
    const hist = [{ recipeId: "negroni", rating: 4, date: "2026-10-01" }, { recipeId: "negroni", rating: 0, date: "2026-10-02" }, { recipeId: "negroni", rating: 5, date: "2026-10-03" }];
    eq(sessionRatingAverage(hist, "negroni"), 4.5, "promedio");
    eq(historyForRecipe(hist, "negroni")[0].date, "2026-10-03", "orden");
  });
  test("Rating de sesión no modifica el rating general", () => {
    const r = recById["negroni"];
    const before = JSON.stringify(current.userState);
    createHistoryEntry(r, evaluateRecipe(r, inv0, ingById), scaleRecipe(r, 1), { rating: 1 });
    eq(JSON.stringify(current.userState), before, "userState");
  });
  test("Reloj del temporizador", () => eq([formatClock(0), formatClock(15000), formatClock(61000)], ["0:00", "0:15", "1:01"], "formato"));

  // ── Ajustes de intensidad y dulce/seco (reglas v2 aprobadas)
  const amounts = (res) => res.recipe.ingredients.map((l) => l.amount);
  test("Original intacto tras ajustar", () => {
    const before = JSON.stringify(recById["pisco-sour"]);
    adjustRecipe(recById["pisco-sour"], ingById, { intensity: "strong", balance: "dry" });
    eq(JSON.stringify(recById["pisco-sour"]), before, "receta");
  });
  test("Pisco Sour seco: jarabe 15, limón 34,5, pisco y clara iguales", () => {
    eq(amounts(adjustRecipe(recById["pisco-sour"], ingById, { balance: "dry" })), [60, 34.5, 15, 1, 3], "cantidades");
  });
  test("Pisco Sour fuerte: solo pisco +25 %", () => {
    eq(amounts(adjustRecipe(recById["pisco-sour"], ingById, { intensity: "strong" })), [75, 30, 20, 1, 3], "cantidades");
  });
  test("Cardinale seco: sin efecto (vermut dry y Campari no se tocan)", () => {
    const r = adjustRecipe(recById["el-cardinale"], ingById, { balance: "dry" });
    eq(amounts(r), [40, 20, 10], "cantidades");
    eq(noEffectNotes(r), ["Dulce/seco sin efecto en esta receta."], "aviso");
  });
  test("Cardinale dulce: sin efecto (no tiene vermut rosso)", () => {
    eq(amounts(adjustRecipe(recById["el-cardinale"], ingById, { balance: "sweet" })), [40, 20, 10], "cantidades");
  });
  test("Negroni dulce: solo vermut rosso +33 %", () => {
    eq(amounts(adjustRecipe(recById["negroni"], ingById, { balance: "sweet" })), [30, 30, 39.9], "cantidades");
  });
  test("Perfect Negroni seco: rosso −33 %, dry igual", () => {
    eq(amounts(adjustRecipe(recById["perfect-negroni"], ingById, { balance: "dry" })), [30, 30, 10.05, 15], "cantidades");
  });
  test("Tom Collins suave: gin −25 %, soda (top) igual", () => {
    eq(amounts(adjustRecipe(recById["tom-collins"], ingById, { intensity: "soft" })), [39.375, 22.5, 22.5, 52.5], "cantidades");
  });
  test("Sidecar dulce: triple sec +25 %", () => {
    eq(amounts(adjustRecipe(recById["sidecar"], ingById, { balance: "sweet" })), [50, 25, 20], "cantidades");
  });
  test("Americano: intensidad sin efecto (Campari es base protegida)", () => {
    const r = adjustRecipe(recById["americano"], ingById, { intensity: "soft" });
    eq(amounts(r), [30, 30, 30], "cantidades");
    eq(noEffectNotes(r), ["Intensidad sin efecto en esta receta."], "aviso");
  });
  test("Alfonso: espumante (top) nunca cambia; terrón no se fracciona", () => {
    eq(amounts(adjustRecipe(recById["el-alfonso"], ingById, { intensity: "strong", balance: "sweet" })), [1, 4, 15, 100], "cantidades");
  });
  test("Daiquiri seco: azúcar en cucharas de bar −25 %, lima +15 %", () => {
    eq(amounts(adjustRecipe(recById["daiquiri"], ingById, { balance: "dry" })), [60, 23, 1.5], "cantidades");
  });

  // ── Alternativas con cantidad propia (terrón → jarabe)
  test("Old Fashioned sin azúcar: usa 10 ml de jarabe de goma", () => {
    const r = recById["old-fashioned"];
    const ev = evaluateRecipe(r, inv0, ingById);
    assert(ev.canMake && ev.usesSubstitutes, "debería poder con alternativa");
    const ready = applyAlternatives(r, ev);
    const line = ready.ingredients[1];
    eq([line.ingredientId, line.amount, line.unit, line.replacedFrom.unit], ["simple-syrup", 10, "ml", "cube"], "línea");
    eq(r.ingredients[1].ingredientId, "sugar", "original intacto");
  });
  test("Con azúcar disponible se usa el terrón original", () => {
    const inv = { ...inv0, sugar: { status: "available" } };
    const r = recById["old-fashioned"];
    eq(applyAlternatives(r, evaluateRecipe(r, inv, ingById)).ingredients[1].unit, "cube", "unidad");
  });
  test("Alternativa en jarabe sí se ajusta en dulce/seco (Old Fashioned dulce: 12,5 ml)", () => {
    const r = recById["old-fashioned"];
    const ready = applyAlternatives(r, evaluateRecipe(r, inv0, ingById));
    eq(adjustRecipe(ready, ingById, { balance: "sweet" }).recipe.ingredients[1].amount, 12.5, "jarabe");
  });
  test("Daiquiri sin azúcar: 15 ml de jarabe", () => {
    const r = recById["daiquiri"];
    eq(applyAlternatives(r, evaluateRecipe(r, inv0, ingById)).ingredients[2].amount, 15, "jarabe");
  });

  // ── Laboratorio y variantes
  test("Variante: borrador copia el spec y apunta al original", () => {
    const d = newDraft(recById["el-cardinale"], { name: suggestVariantName(recById["el-cardinale"], []) });
    eq([d.name, d.parentId, d.ingredients.length], ["El Cardinale v2", "el-cardinale", 3], "borrador");
    d.ingredients[0].amount = 2;
    eq(recById["el-cardinale"].ingredients[0].amount, 40, "original intacto");
  });
  test("Nombre sugerido cuenta solo tus variantes personales", () => {
    eq(suggestVariantName(recById["negroni"], []), "Negroni v2", "sin variantes");
    eq(suggestVariantName(recById["negroni"], [{ id: "x", parentId: "negroni" }]), "Negroni v3", "con una");
  });
  test("Borrador vacío no es válido", () => assert(validateDraft(newDraft(null), ingById).length > 0, "validó vacío"));
  test("Cantidad con coma no válida si no se convirtió a número", () => {
    const d = { ...newDraft(null, { name: "X" }), ingredients: [{ ingredientId: "gin-london-dry", amount: "dos", unit: "ml", role: "base" }] };
    assert(validateDraft(d, ingById).some((e) => e.includes("cantidad")), "aceptó cantidad inválida");
  });
  test("Convertir: id único, fuente personal, parentId y receta válida para respaldo", () => {
    const d = newDraft(recById["negroni"], { name: "Negroni" });
    const r = draftToRecipe(d, new Set(RECIPES.map((x) => x.id)));
    eq([r.id, r.source, r.parentId], ["negroni-2", "personal", "negroni"], "receta");
    const v = validateBackup({ schemaVersion: 1, recipe: r }, current, catalog);
    assert(v.ok && !v.warnings.some((w) => w.includes("desconocidos")), [...v.errors, ...v.warnings].join("; "));
  });
  test("Duplicar borrador crea id nuevo", () => {
    const d = newDraft(recById["negroni"]);
    const c = duplicateDraft(d);
    assert(c.id !== d.id && c.name.endsWith("(copia)"), "duplicado");
  });
  test("slugify sin acentos", () => eq(slugify("Satán's Tarde v2"), "satan-s-tarde-v2", "slug"));

  // ── Comparador de specs
  test("Negroni vs Perfect vs Sbagliato: filas y diferencias", () => {
    const c = compareSpecs([recById["negroni"], recById["perfect-negroni"], recById["negroni-sbagliato"]], ingById);
    eq(c.rows.map((r) => r.ingredientId), ["gin-london-dry", "campari", "sweet-vermouth", "dry-vermouth", "sparkling-wine"], "orden");
    const row = (id) => c.rows.find((r) => r.ingredientId === id).cells.map((x) => x.diff);
    eq(row("sweet-vermouth"), ["same", "less", "same"], "rosso");
    eq(row("dry-vermouth"), ["absent", "added", "absent"], "dry");
    eq(row("gin-london-dry"), ["same", "same", "removed"], "gin");
    // Negroni IBA: build, cubos, media rodaja. Perfect Negroni: stir, cubo grande, piel de naranja.
    eq(c.summary[1], ["Menos Vermut Rosso (-50 %)", "Agrega Vermut Dry", "Cambia método", "Cambia hielo", "Cambia decoración"], "resumen");
    // Sbagliato (IBA): espumante en lugar de gin; mismo método y hielo que el Negroni.
    eq(c.summary[2], ["Sin Gin London Dry", "Agrega Espumante brut", "Cambia decoración"], "Sbagliato");
  });
  test("Compara oz contra ml normalizando (1,5 oz > 30 ml)", () => {
    eq(cellDiff({ amount: 30, unit: "ml" }, { amount: 1.5, unit: "oz" }), "more", "gin");
    eq(cellDiff({ amount: 30, unit: "ml" }, { amount: 1, unit: "oz" }), "same", "1 oz ≈ 30 ml");
  });
  test("Gin intercambiable se resume como cambio", () => {
    // Variante sintética: mismo Negroni con gin botánico (el catálogo ya no trae una).
    const n = recById["negroni"];
    const botanico = { ...n, id: "negroni-botanico", ingredients: n.ingredients.map((l) => l.ingredientId === "gin-london-dry" ? { ...l, ingredientId: "gin-pajarillo" } : l) };
    const c = compareSpecs([n, botanico], ingById);
    eq(c.summary[1][0], "Cambia Gin London Dry por Gin botánico", "resumen");
  });
  test("Unidades no convertibles distintas se marcan como otra unidad", () => eq(cellDiff({ amount: 1, unit: "cube" }, { amount: 10, unit: "ml" }), "unit", "diff"));
  test("Selección inicial: desde una variante incluye el original", () => {
    eq(defaultComparison(recById["perfect-negroni"], RECIPES), ["negroni", "perfect-negroni", "negroni-sbagliato"], "ids");
    eq(defaultComparison(recById["dry-martini"], RECIPES)[0], "dry-martini", "raíz");
  });

  // ── ABV, dilución y costo (estimados)
  test("Dry Martini: ABV estimado coherente (stir 42,5 %)", () => {
    const e = estimateAbv(recById["dry-martini"], ingById);
    // (60*0,42 + 10*0,18) / (70*1,425) = 27,0 / 99,75 = 27,1 %
    eq([e.abv, e.dilution.rate, e.volumeMl], [27.1, 0.425, 100], "abv");
  });
  test("Una unidad que no es líquida no suma volumen; una clara o una lima machacada, sí", () => {
    eq(["cucumber", "clove", "orange"].map((ingredientId) => nominalMl({ amount: 3, unit: "unit", ingredientId })), [0, 0, 0], "sin volumen");
    eq([nominalMl({ amount: 1, unit: "unit", ingredientId: "egg-white" }), nominalMl({ amount: 0.5, unit: "unit", ingredientId: "lime" })], [30, 15], "clara y lima");
    eq(nominalMl({ amount: 6, unit: "slice", ingredientId: "cucumber" }), 0, "rodajas");
  });
  test("Media unidad se muestra como media y las claras siguen enteras", () => {
    const r = (amount, ingredientId) => ({ id: "x", ingredients: [{ ingredientId, amount, unit: "unit" }] });
    const text = (rec, n) => formatAmount(scaleRecipe(rec, n).lines[0].scaled);
    eq([text(r(0.5, "lime"), 1), text(r(0.5, "lime"), 3), text(r(1, "egg-white"), 3)], ["½ unidad", "1 ½ unidades", "3 unidades"], "texto");
  });
  test("Lo que tiene gas nunca se agita ni se revuelve con hielo", () => {
    const gas = new Set(["soda", "tonic", "ginger-beer", "ginger-ale", "cola", "sparkling-wine", "stout", "grapefruit-soda", "lemon-lime-soda"]);
    // Gin Gin Mule: la fuente la agita con el resto. Bellini: la IBA lo revuelve apenas con el puré en el vaso mezclador.
    const allowed = ["gin-gin-mule", "bellini"];
    const bad = RECIPES.flatMap((r) => [r, ...(r.specs ?? [])].filter((s) => s.method !== "build" && s.ingredients.some((l) => gas.has(l.ingredientId) && lineStage(l) === "main")).map(() => r.id));
    eq([...new Set(bad)].filter((id) => !allowed.includes(id)), [], "gas en la coctelera");
  });
  test("Si la nota pide agitar sin hielo, los pasos también", () => {
    const bad = RECIPES.filter((r) => /agita[^.;]*(sin hielo|en seco)/i.test(r.specNote ?? "") && !r.ice?.dryShake).map((r) => r.id);
    eq(bad, [], "sin paso");
  });
  test("El agua nunca falta ni se compra", () => {
    const inv = { ...inv0, water: { status: "out" } };
    const needs = RECIPES.filter((r) => r.ingredients.some((l) => l.ingredientId === "water"));
    assert(needs.length > 0, "hay recetas con agua");
    eq(needs.filter((r) => evaluateRecipe(r, inv, ingById).missingIngredients.includes("water")).map((r) => r.id), [], "faltantes");
    const night = nightNeeds({ menu: [{ recipeId: "canchanchara", servings: 4 }], recipesById: recById, inventory: inv, ingredientsById: ingById });
    assert(!nightShopping(night, "Prueba").some((x) => x.ingredientId === "water"), "compras");
  });
  test("Sin su ingrediente principal, un trago no se puede preparar", () => {
    const inv = { ...inv0, tequila: { status: "available" }, mezcal: { status: "out" }, bourbon: { status: "available" }, rye: { status: "out" } };
    const missing = (id) => evaluateRecipe(recById[id], inv, ingById).missingIngredients;
    assert(missing("mezcal-margarita").includes("mezcal"), "tequila por mezcal");
    assert(missing("caipirinha").includes("cachaca"), "ron por cachaça");
    assert(!missing("manhattan").includes("rye"), "bourbon por rye sigue valiendo");
  });
  test("Un sustituto no vale si la receta ya lleva ese ingrediente", () => {
    const by = indexById([{ id: "a", name: "A", substitutes: [{ id: "b" }] }, { id: "b", name: "B" }]);
    const inv = { b: { status: "available" } };
    const can = (...ids) => evaluateRecipe({ id: "x", ingredients: ids.map((ingredientId) => ({ ingredientId, amount: 30, unit: "ml" })) }, inv, by).canMake;
    eq([can("a"), can("a", "b")], [true, false], "sustituto repetido");
  });
  test("Cada vaso se escribe de una sola manera", () => {
    const names = Object.fromEntries(GLASSES.map((g) => [g.id, g.name]));
    const plain = new Set(["Highball", "Coupe", "Copa coupe", "Flauta", "Old Fashioned", "Old Fashioned doble", "Nick & Nora", "Collins", "Hurricane"]);
    eq(RECIPES.filter((r) => plain.has(r.glass) || !names[r.glassId]).map((r) => r.id), [], "vasos");
  });
  test("Toda unidad del catálogo tiene nombre, y el Laboratorio las ofrece todas", () => {
    const used = [...new Set(RECIPES.flatMap((r) => r.ingredients.map((l) => l.unit)))];
    eq(used.filter((u) => !UNIT_LABELS[u] || !UNITS.includes(u)), [], "unidades");
  });
  test("Highball baja ABV (Gin Tonic < 20 %)", () => assert(estimateAbv(recById["gin-tonic"], ingById).abv < 20, "abv alto"));
  test("Build sin mixer marca la dilución como supuesto", () => eq(dilutionFor(recById["negroni"]).assumed, true, "supuesto"));
  test("Costo: solo con precios; parcial si faltan", () => {
    const inv = { ...inv0, "gin-london-dry": { status: "available", price: 20000, sizeMl: 750 } };
    const c = estimateCost(recById["dry-martini"], inv);
    eq([c.total, c.complete, c.missingPrices], [1600, false, ["dry-vermouth"]], "costo");
    eq(estimateCost(recById["dry-martini"], inv0).total, null, "sin precios");
  });

  // ── Similitud, ¿Qué tomo hoy? y compras
  test("Similares al Negroni: Perfect Negroni y El Cardinale están entre los primeros", () => {
    const top = similarRecipes(recById["negroni"], RECIPES, ingById, {}, 8).map((x) => x.recipe.id);
    eq(["el-cardinale", "perfect-negroni"].filter((id) => !top.includes(id)), [], "top 8");
  });
  test("¿Qué tomo hoy? solo sugiere lo que se puede preparar", () => {
    const s = whatToDrink({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: {}, history: [], seed: 1 });
    const ev = Object.fromEntries(evaluateAll(RECIPES, inv0, ingById).map((e) => [e.recipeId, e.canMake]));
    assert(s.length === 3 && s.every((x) => ev[x.recipe.id]), "sugerencias");
  });
  test("¿Qué tomo hoy? penaliza lo preparado ayer", () => {
    const now = new Date("2026-10-07T20:00:00");
    const us = { "el-cardinale": { favorite: true, rating: 5, status: "tested" } };
    const base = whatToDrink({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: us, history: [], seed: 3, now, n: RECIPES.length });
    const after = whatToDrink({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: us, history: [{ recipeId: "el-cardinale", date: "2026-10-06T21:00:00", rating: 5 }], seed: 3, now, n: RECIPES.length });
    const pos = (l) => l.findIndex((x) => x.recipe.id === "el-cardinale");
    assert(pos(after) > pos(base), `posición ${pos(base)} → ${pos(after)}`);
  });
  test("¿Qué tomo hoy? cambia con la semilla (variedad)", () => {
    const ids = (seed) => whatToDrink({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: {}, history: [], seed }).map((x) => x.recipe.id).join();
    assert(new Set([1, 2, 3, 4, 5].map(ids)).size > 1, "siempre igual");
  });
  test("\"Otra sugerencia\" no repite lo ya mostrado", () => {
    const args = { recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: { "el-cardinale": { favorite: true, rating: 5, status: "tested" } }, history: [], seed: 1 };
    const first = whatToDrink(args).map((x) => x.recipe.id);
    const second = whatToDrink({ ...args, seed: 2, exclude: first }).map((x) => x.recipe.id);
    assert(second.length === 3 && second.every((id) => !first.includes(id)), `${first} / ${second}`);
  });
  test("Filtro de perfil en ¿Qué tomo hoy?", () => {
    const s = whatToDrink({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, userState: {}, history: [], profile: ["sour"], seed: 1 });
    assert(s.length > 0 && s.every((x) => x.recipe.profile.includes("sour")), "perfil");
  });
  test("Compras: Lillet mejora el Vesper (hoy con sustituto); ingredientes en barra no aparecen", () => {
    const sug = shoppingSuggestions(RECIPES, inv0, ingById, INGREDIENTS.map((i) => i.id));
    const lillet = sug.find((x) => x.ingredientId === "lillet-blanc");
    // El Vesper ya sale con vermut dry como sustituto: Lillet no lo desbloquea, lo mejora.
    assert(lillet && !lillet.unlocks.includes("vesper") && lillet.upgrades.includes("vesper"), "lillet");
    assert(!sug.some((x) => inv0[x.ingredientId].status === "available"), "sugiere algo que ya hay");
  });
  test("Compras: sacar Campari y sugerirlo desbloquea varias recetas", () => {
    const inv = { ...inv0, campari: { status: "out" } };
    const top = shoppingSuggestions(RECIPES, inv, ingById, INGREDIENTS.map((i) => i.id))[0];
    assert(top.ingredientId === "campari" && top.unlocks.length >= 8, `${top.ingredientId} ${top.unlocks.length}`);
  });
  test("Compras: reevaluar solo las recetas afectadas da lo mismo que reevaluar todo", () => {
    const before = new Set(evaluateAll(RECIPES, inv0, ingById).filter((e) => e.canMake).map((e) => e.recipeId));
    const sug = shoppingSuggestions(RECIPES, inv0, ingById, INGREDIENTS.map((i) => i.id));
    for (const i of INGREDIENTS.filter((x) => inv0[x.id].status === "out")) {
      const after = evaluateAll(RECIPES, { ...inv0, [i.id]: { status: "available" } }, ingById);
      const unlocks = after.filter((e) => e.canMake && !before.has(e.recipeId)).map((e) => e.recipeId);
      eq(sug.find((x) => x.ingredientId === i.id)?.unlocks ?? [], unlocks, i.id);
    }
  });

  // ── Catálogo v2: specs por fuente, pasos e ingrediente
  const allSpecs = RECIPES.flatMap((r) => [r, ...(r.specs ?? []).map((s) => applySpec(r, s.id))]);
  test("Specs por fuente: la primera es la de siempre y elegir otra no toca la original", () => {
    const multi = RECIPES.filter((r) => r.specs);
    assert(multi.length >= 1 && multi.every((r) => r.specs[0].id === r.specId && r.specs.length > 1), "specs");
    const r = recById["el-cardinale"];
    const before = JSON.stringify(r);
    const d = applySpec(r, "diffords");
    eq([d.id, d.specId, d.glassId, d.ingredients.map((l) => l.amount)], ["el-cardinale", "diffords", "old-fashioned", [30, 30, 30]], "Difford's");
    eq(JSON.stringify(r), before, "original intacta");
    assert(applySpec(r, "no-existe") === r && applySpec(r, undefined) === r, "id desconocido");
  });
  test("Pasos: cada línea de cada spec aparece una vez y solo una", () => {
    const bad = allSpecs.filter((r) => {
      const used = buildSteps(r).flatMap((s) => s.lines).sort((a, b) => a - b);
      return JSON.stringify(used) !== JSON.stringify(r.ingredients.map((_, i) => i));
    }).map((r) => `${r.id}/${r.specId}`);
    eq(bad, [], "líneas");
  });
  test("Pasos: orden de casos conocidos", () => {
    const actions = (id) => buildSteps(recById[id]).map((s) => s.action);
    eq(actions("negroni"), ["build", "integrate", "garnish"], "negroni");
    eq(actions("sazerac"), ["chill", "rinse", "add", "stir", "strain", "garnish"], "sazerac");
    eq(actions("penicillin"), ["chill", "muddle", "add", "shake", "strain", "float", "garnish"], "penicillin");
    eq(actions("suffering-bastard").includes("strain"), false, "se vierte sin colar");
    eq(actions("ramos-fizz").slice(0, 3), ["add", "shake", "dry-shake"], "ramos: el dry shake va al final");
    eq(actions("porn-star-martini").at(-1), "side", "espumante aparte");
  });
  test("Pasos: precalentar el vaso, colar un licuado y revolver después de completar", () => {
    const r = (x) => buildSteps({ glass: "Vaso", garnish: "", ingredients: [{ ingredientId: "rum", amount: 60, unit: "ml" }, { ingredientId: "soda", amount: 60, unit: "ml", top: true }, { ingredientId: "angostura", amount: 1, unit: "dash", stage: "float" }], ...x }).map((s) => s.action);
    eq(r({ method: "build", ice: { serve: "none", warmGlass: true } }), ["warm", "build", "top", "float"], "precalentar");
    eq(r({ method: "blend", strain: true, ice: { serve: "none" } }), ["add", "blend", "strain", "top", "float"], "licuado colado");
    eq(r({ method: "blend", ice: { serve: "none" } })[2], "pour", "licuado sin colar");
    eq(r({ method: "shake", finalStir: true, ice: { serve: "cubes" } }), ["add", "shake", "strain", "top", "final-stir", "float"], "revolver antes de lo que flota");
  });
  test("El agua caliente es un ingrediente propio y nunca falta", () => {
    const hot = RECIPES.filter((r) => r.ingredients.some((l) => l.ingredientId === "hot-water"));
    assert(hot.length >= 3, "hay recetas");
    eq(hot.filter((r) => evaluateRecipe(r, {}, ingById).missingIngredients.includes("hot-water")).map((r) => r.id), [], "faltantes");
    const cold = RECIPES.filter((r) => r.ingredients.some((l) => l.ingredientId === "water" && /hirviendo|caliente/i.test(l.note ?? ""))).map((r) => r.id);
    eq(cold, [], "agua caliente cargada como fría");
  });
  test("Lo que la nota pide como último revuelto está en los pasos", () => {
    const bad = RECIPES.filter((r) => /(después de|tras) (la|el|agregar|completar)[^.]*(soda|gaseosa|ginger|espumante|cola|tónica)[^.]*revuelve/i.test(r.specNote ?? "") && !r.finalStir).map((r) => r.id);
    eq(bad, [], "finalStir");
  });
  test("Un tipo específico sirve por el genérico, no al revés", () => {
    const line = (id) => ({ id: "x", ingredients: [{ ingredientId: id, amount: 60, unit: "ml", role: "base" }] });
    const only = (id) => ({ [id]: { status: "available" } });
    const a = evaluateRecipe(line("rum"), only("rhum-agricole"), ingById);
    eq([a.canMake, a.usesSubstitutes, a.substitutions[0].to], [true, true, "rhum-agricole"], "ron");
    eq(evaluateRecipe(line("rum-demerara"), only("rum-jamaican"), ingById).canMake, false, "demerara");
  });
  test("Página de ingrediente: usos, siguiente compra y sustituciones", () => {
    const c = ingredientReport("campari", RECIPES, inv0, ingById);
    assert(c.uses.some((u) => u.recipe.id === "negroni" && u.evaluation.canMake), "negroni");
    const t = ingredientReport("tequila", RECIPES, inv0, ingById);
    const sug = shoppingSuggestions(RECIPES, inv0, ingById, ["tequila"])[0];
    assert(sug.unlocks.every((id) => t.uses.some((u) => u.recipe.id === id && u.evaluation.canMake)), "tequila");
    assert(t.buyNext.every((b) => b.ingredientId !== "tequila" && b.unlocks.length > 0), "siguiente compra");
    assert(ingredientReport("rum", RECIPES, inv0, ingById).replacedBy.includes("rum-jamaican"), "sustitutos");
    eq(ingredientReport("aquafaba", RECIPES, inv0, ingById).replaces, ["egg-white"], "reemplaza");
  });
  test("El historial guarda con qué spec se preparó", () => {
    const r = applySpec(recById["el-cardinale"], "diffords");
    const h = createHistoryEntry(r, evaluateRecipe(r, inv0, ingById), scaleRecipe(r, 1), {});
    eq(h.specId, "diffords", "specId");
  });

  // ── N5: cuánto queda y lista de compras
  const withStatus = (patch) => ({ ...inv0, ...Object.fromEntries(Object.entries(patch).map(([id, status]) => [id, { status }])) });
  test("Botella a la mitad cuenta como disponible; la que se acabó, no", () => {
    const ev = (status) => evaluateRecipe(recById.negroni, withStatus({ campari: status }), ingById);
    assert(ev("half").canMake && ev("low").canMake, "mitad y poco");
    eq(ev("half").lowStock.includes("campari"), false, "la mitad no avisa");
    assert(!ev("empty").availableIngredients.includes("campari"), "se acabó");
  });
  test("Compras: entra lo que está por acabarse o se acabó, nunca lo que no es de la barra", () => {
    const rows = shoppingList(withStatus({ campari: "low", vodka: "empty", "sweet-vermouth": "half" }), { items: [], skip: [] });
    eq(rows.map((r) => r.ingredientId), ["vodka", "campari"], "lista");
    eq(needsRestock(inv0, "absinthe"), false, "lo que no tienes");
  });
  test("Compras: quitar de la lista se respeta y lo agregado a mano se junta con lo automático", () => {
    const inv = withStatus({ campari: "low", vodka: "empty" });
    eq(shoppingList(inv, { items: [], skip: ["campari"] }).map((r) => r.ingredientId), ["vodka"], "quitado");
    const rows = shoppingList(inv, { items: [{ id: "a", ingredientId: "campari", qty: "1", reason: "Noche" }, { id: "b", text: "Hielo" }], skip: [] });
    eq(rows.length, 3, "sin duplicar");
    eq([rows[1].qty, rows[1].reasons[0]], ["1", "Noche"], "motivo");
  });
  test("Lo fresco no se mide en mitades", () => {
    eq(levelsFor(ingById.lemon).map((l) => l.id), ["available", "low", "empty"], "limón");
    eq(levelsFor(ingById.campari).length, 4, "botella");
    assert(safeMl(withStatus({ vodka: "available" }), "vodka") > safeMl(withStatus({ vodka: "half" }), "vodka"), "orden");
  });
  test("Migración desde el esquema 1: la barra queda igual y aparecen compras y noches", () => {
    const { state, warnings } = migrateState({ schemaVersion: 1, inventory: { campari: { status: "low", price: 9990 }, vodka: { status: "out" } }, recipes: [] });
    eq(state.inventory, { campari: { status: "low", price: 9990 }, vodka: { status: "out" } }, "inventario");
    eq([state.shopping, state.nights, warnings.length], [{ items: [], skip: [] }, [], 1], "campos nuevos");
  });

  // ── N4: noche en casa
  const night = (options, extra = {}) => planMenu({ recipes: RECIPES, inventory: inv0, ingredientsById: ingById, options, seed: 7, ...extra });
  const missingOf = (menu) => new Set(menu.flatMap((m) => evaluateRecipe(recById[m.recipeId], inv0, ingById).missingIngredients));
  test("Noche: la carta sale con la barra, sin repetir y del tamaño pedido", () => {
    for (let seed = 1; seed <= 12; seed++) {
      const menu = night({ size: 5 }, { seed });
      eq(menu.length, 5, "tamaño");
      eq(new Set(menu.map((m) => m.recipeId)).size, 5, "repetidas");
      eq(missingOf(menu).size, 0, "faltan ingredientes");
    }
  });
  test("Noche: respeta cuántos ingredientes se aceptan comprar", () => {
    for (let seed = 1; seed <= 12; seed++) assert(missingOf(night({ size: 6, maxBuy: 2 }, { seed })).size <= 2, `semilla ${seed}`);
  });
  test("Noche: hay variedad de bases y algo liviano para empezar", () => {
    const menu = night({ size: 4 });
    assert(new Set(menu.map((m) => recById[m.recipeId].baseSpirit)).size >= 3, "bases");
    eq(nightMoment(recById[menu[0].recipeId], ingById), "start", "primero");
  });
  test("Noche: lo mal calificado no se propone; lo que se deja, se queda", () => {
    const first = night({ size: 4 })[0].recipeId;
    assert(!night({ size: 4 }, { userState: { [first]: { rating: 1 } } }).some((m) => m.recipeId === first), "1 estrella");
    const menu = night({ size: 4 }, { keep: ["negroni"], exclude: [first] });
    assert(menu.some((m) => m.recipeId === "negroni") && !menu.some((m) => m.recipeId === first), "dejar y cambiar");
  });
  test("Noche: con la barra vacía no hay carta y no se cae", () => eq(planMenu({ recipes: RECIPES, inventory: {}, ingredientsById: ingById, options: {} }), [], "vacía"));
  test("Noche: el orden va de liviano a fuerte y el postre al final", () => {
    const ids = ["espresso-martini", "dry-martini", "campari-soda"].map((recipeId) => ({ recipeId }));
    eq(sortMenu(ids, recById, ingById).map((m) => m.recipeId), ["campari-soda", "dry-martini", "espresso-martini"], "orden");
  });
  test("Noche: los tragos se reparten completos", () => {
    eq(splitServings(4, 14), [4, 4, 3, 3], "14 entre 4");
    eq(splitServings(3, 2), [1, 1, 1], "al menos uno de cada uno");
  });
  test("Embotellar: solo lo revuelto sin frescos ni burbujas, con el agua de la dilución", () => {
    const b = batchAmounts(recById["el-cardinale"], 10, ingById);
    eq([b.kind, b.lines.map((l) => l.ml), b.water, b.totalMl, b.perServingMl], ["bottle", [400, 200, 100], 300, 1000, 100], "10 Cardinale");
    eq(batchPlan(recById.daiquiri, ingById).kind, "premix", "Daiquiri");
    assert(batchPlan(recById.daiquiri, ingById).lines.every((l) => ingById[l.ingredientId].category !== "fresh"), "sin limón en la premezcla");
    eq(batchPlan(recById["gin-tonic"], ingById).kind, "none", "Gin Tonic");
  });
  test("Noche: suma bien las cantidades y separa lo que falta", () => {
    const menu = [{ recipeId: "negroni", servings: 6 }, { recipeId: "daiquiri", servings: 6 }];
    const needs = nightNeeds({ menu, recipesById: recById, inventory: withStatus({ campari: "low", "sweet-vermouth": "empty" }), ingredientsById: ingById });
    const of = (id) => needs.ingredients.find((x) => x.ingredientId === id);
    eq(needs.drinks, 12, "tragos");
    eq(of("campari").need.ml, 6 * recById.negroni.ingredients.find((l) => l.ingredientId === "campari").amount, "Campari");
    eq(of("campari").state, "buy", "queda poco y no alcanza");
    eq(of("rum").state, "ok", "ron");
    const limes = 6 * recById.daiquiri.ingredients.find((l) => l.ingredientId === "lime").amount;
    assert(Number.parseInt(of("lime").label) >= Math.ceil(limes / 30), "limas");
    assert(needs.iceKg > 0 && needs.prep.some((p) => p.id === "botella-negroni" || p.id === "premezcla-negroni"), "preparación");
  });
  test("Noche: a compras pasa lo que falta y lo que hay que revisar, no lo que alcanza", () => {
    const needs = nightNeeds({ menu: [{ recipeId: "daiquiri", servings: 4 }], recipesById: recById, inventory: inv0, ingredientsById: ingById });
    const items = nightShopping(needs, "Prueba");
    assert(items.some((x) => x.ingredientId === "lime") && !items.some((x) => x.ingredientId === "rum") && items.some((x) => x.text === "Hielo"), "artículos");
  });
  test("El respaldo lleva compras y noches, y al combinar no las duplica", () => {
    const n = { id: "n-1", name: "Prueba", options: {}, menu: [], rejected: [], done: [], createdAt: "" };
    const full = { ...emptyState(), inventory: inv0, nights: [n], shopping: { items: [{ id: "s", text: "Hielo" }], skip: [] } };
    const v = validateBackup(JSON.stringify(exportBackup(full)), current, catalog);
    eq([v.ok, v.summary.nightsNew], [true, 1], "resumen");
    const merged = applyImport(current, v, "merge", catalog).state;
    eq(applyImport(merged, validateBackup(JSON.stringify(exportBackup(full)), merged, catalog), "merge", catalog).state.nights.length, 1, "una sola");
    eq(applyImport(current, v, "replace", catalog).state.shopping.items.length, 1, "reemplazar");
  });
  test("Técnicas: agitar, agitar sin hielo, revolver y colar tienen dibujo; los demás pasos, no", () => {
    const withArt = new Set(["shake", "dry-shake", "stir", "strain"]);
    for (const r of RECIPES) for (const s of buildSteps(r)) {
      if (s.action === "garnish") continue;
      eq(techniqueFor(s, r), withArt.has(s.action) ? s.action : null, `${r.id}: ${s.action}`);
    }
  });
  test("Técnicas: la piel se dibuja solo si la receta dice que se exprime", () => {
    const step = { action: "garnish" };
    const peel = [{ item: "lemon", form: "peel" }];
    eq(techniqueFor(step, { garnish: "Piel de limón exprimida sobre el trago", garnishItems: peel }), "peel", "exprimida");
    eq(techniqueFor(step, { garnish: "Piel de limón", garnishItems: peel }), null, "a secas");
    eq(techniqueFor(step, { garnish: "Rodaja de limón", garnishItems: [{ item: "lemon", form: "wheel" }] }), null, "rodaja");
  });
  test("Técnicas: cada dibujo trae su descripción y no usa filtros", () => {
    eq(TECHNIQUES.length, 5, "técnicas");
    for (const t of TECHNIQUES) {
      const svg = techniqueSvg(t);
      assert(/role="img" aria-label="[^"]{20,}"/.test(svg) && !/filter|undefined|@@/.test(svg), t);
    }
    eq(techniqueSvg("otra"), "", "desconocida");
  });

  test("Familias: lo que sale y lo que entra en el mismo lugar es un solo cambio", () => {
    const mk = (lines) => ({ ingredients: lines.map(([ingredientId, role, optional]) => ({ ingredientId, role, optional })) });
    const negroni = mk([["gin", "base"], ["campari", "modifier"], ["sweet-vermouth", "modifier"]]);
    const text = (c) => c.map((x) => [x.type, x.id, x.from].filter(Boolean).join(" "));
    eq(text(familyChanges(negroni, mk([["mezcal", "base"], ["campari", "modifier"], ["sweet-vermouth", "modifier"]]), ingById)), ["swap mezcal gin"], "cambia la base");
    eq(text(familyChanges(negroni, mk([["gin", "base"], ["campari", "modifier"]]), ingById)), ["remove sweet-vermouth"], "quita");
    eq(text(familyChanges(negroni, mk([["gin", "base"], ["campari", "modifier"], ["sweet-vermouth", "modifier"], ["soda", "mixer"], ["water", "mixer", true]]), ingById)), ["add soda"], "suma, sin contar lo opcional");
    eq(familyChanges(negroni, negroni, ingById), [], "iguales");
  });
  test("Familias: cada receta con madre está una sola vez en el árbol de su familia", () => {
    const list = familyList(RECIPES, recById);
    const seen = [];
    const walk = (n) => { seen.push(n.recipe.id); n.children.forEach(walk); };
    for (const f of list) {
      const before = seen.length;
      walk(familyTree(f.root, RECIPES, ingById));
      eq(seen.length - before, f.count, f.root.id);
      assert(!f.root.parentId, `${f.root.id}: la raíz no tiene madre`);
    }
    eq(new Set(seen).size, seen.length, "sin repetidas");
    eq(RECIPES.filter((r) => r.parentId && !seen.includes(r.id)).map((r) => r.id), [], "ninguna queda fuera");
  });
  test("Familias: las hijas van de la que menos cambia a la que más, y todas caen en un tramo", () => {
    for (const f of familyList(RECIPES, recById)) {
      const n = familyTree(f.root, RECIPES, ingById).children.map((c) => c.changes.length);
      eq(n, [...n].sort((a, b) => a - b), f.root.id);
      for (const x of n) eq(FAMILY_STAGES.filter((s) => s.test(x)).length, 1, `${f.root.id}: ${x} cambios`);
    }
  });
  test("Familias: una madre borrada o un ciclo entre recetas personales no cuelga la app", () => {
    const base = { ingredients: [{ ingredientId: "gin", role: "base" }] };
    const mine = [{ ...base, id: "a", name: "A", parentId: "b" }, { ...base, id: "b", name: "B", parentId: "a" }, { ...base, id: "c", name: "C", parentId: "borrada" }];
    const byId = indexById(mine);
    eq(familyRoot(byId.c, byId).id, "c", "madre borrada");
    familyList(mine, byId);
    eq(familyTree(familyRoot(byId.a, byId), mine, ingById).children.length, 1, "ciclo");
  });
  test("Elegir otra spec también cambia el revuelto final", () => {
    const r = { id: "x", specId: "a", finalStir: true, specs: [{ id: "a", finalStir: true }, { id: "b", ingredients: [] }] };
    eq(applySpec(r, "b").finalStir, undefined, "no se arrastra");
  });

  // ── N8: pedir ideas ──
  const reply = `Una idea seca y aromática.

**RECETA**
**Nombre:** Tarde de prueba
**Método:** agitar
**Vaso:** copa coupé
**Hielo:** sin hielo
**Decoración:** piel de limón
**Ingredientes:**
- 50 ml | Pisco | base
- 7,5 ml | Jarabe de romero | endulzante
- 2 cl | Jugo de limón | ácido
- 60 ml | Soda | mixer
- 1/2 | Huevo (clara) | textura
- Completar | Ginger Ale | mixer
**Nota:** Si no haces el jarabe, usa Jarabe de Goma.
FIN

Dime si la quieres más seca.`;
  test("Ideas: lee la receta de una respuesta entera, con negritas y texto alrededor", () => {
    const [r, ...rest] = readIdeas(reply, INGREDIENTS);
    eq(rest.length, 0, "una receta");
    eq([r.name, r.method, r.glass, r.ice, r.garnish], ["Tarde de prueba", "shake", "copa coupé", "none", "piel de limón"], "datos");
    eq(r.lines.map((l) => [l.amount, l.unit, l.ingredientId, l.role]), [[50, "ml", "pisco", "base"], [7.5, "ml", null, "sweetener"], [20, "ml", "lemon", "acid"], [60, "ml", "soda", "mixer"], [0.5, "unit", "egg-white", "texture"], ["", "unit", "ginger-ale", "mixer"]], "líneas");
    eq(r.notes, "Si no haces el jarabe, usa Jarabe de Goma.", "la nota termina en FIN");
  });
  test("Ideas: un ingrediente desconocido no se adivina, se ofrecen parecidos", () => {
    const m = matchIngredient("Jarabe de romero", INGREDIENTS);
    eq(m.id, null, "sin adivinar");
    assert(m.options.length > 0 && m.options.every((id) => ingById[id]), "parecidos");
  });
  test("Ideas: lo que no se entiende se avisa y queda en las notas del borrador", () => {
    const [r] = readIdeas("RECETA\nNombre: X\nMétodo: flotar\nIngredientes:\n- 45 ml de Pisco\n- un toque de humo\n- 2 trozos | Piña | textura\nFIN", INGREDIENTS);
    eq([r.method, r.lines[0].ingredientId, r.unread], [null, "pisco", ["un toque de humo"]], "lectura");
    const d = ideaToDraft(r, ingById);
    for (const t of ["un toque de humo", "2 trozos", "flotar"]) assert(d.notes.includes(t), t);
  });
  test("Ideas: el borrador se convierte en receta con pasos correctos y el gas al final", () => {
    const [r] = readIdeas(reply, INGREDIENTS);
    r.lines[1].ingredientId = "simple-syrup"; r.lines[1].chosen = true;
    r.lines[5].amount = 30;
    const d = ideaToDraft(r, ingById, recById["pisco-sour"]);
    eq(validateDraft(d, ingById), [], "válido");
    const rec = draftToRecipe(d, new Set());
    eq([rec.parentId, rec.baseSpirit], ["pisco-sour", "pisco"], "variante");
    assert(rec.specNote.includes("en vez de Jarabe de romero"), "el cambio queda anotado");
    const top = buildSteps(rec).find((s) => s.action === "top");
    eq(top.lines.map((i) => rec.ingredients[i].ingredientId), ["soda", "ginger-ale"], "con gas al final");
  });
  test("Ideas: el mensaje lleva lo pedido y pegarlo por error no crea una receta", () => {
    const m = buildIdeaMessage({ goal: "Algo seco.", extra: " Sin huevo ", bar: [{ name: "Destilados", items: ["Pisco", "Ron"] }], low: ["Ron"], tastes: { liked: ["Negroni (5 de 5)"], disliked: [] } });
    for (const t of ["Algo seco.", "Sin huevo", "Destilados: Pisco, Ron", "Queda poco: Ron", "Me gustan: Negroni (5 de 5)"]) assert(m.includes(t), t);
    assert(!m.includes("No me convencieron"), "sin líneas vacías");
    assert(!buildIdeaMessage({ goal: "X" }).includes("MI BARRA"), "sin la barra si no se incluye");
    eq(readIdeas(m, INGREDIENTS), [], "la plantilla no es una receta");
    eq(readIdeas(`${m}\n\n${reply}`, INGREDIENTS).length, 1, "conversación completa");
    eq(readIdeas("", INGREDIENTS), [], "vacío");
  });
  test("Ideas: los gustos salen de favoritos y calificaciones", () => {
    const rate = { negroni: 5, daiquiri: 2, "mai-tai": 3 };
    const t = tastesOf(RECIPES, { negroni: { favorite: true }, manhattan: { favorite: true } }, (id) => rate[id]);
    eq(t, { liked: ["Negroni (5 de 5, favorito)", "Manhattan (favorito)"], disliked: ["Daiquiri (2 de 5)"] }, "gustos");
  });

  // ── Shots y tragos en capas ──
  test("En capas: un solo paso, en el orden de la receta y sin revolver", () => {
    const layered = RECIPES.filter((r) => r.ingredients.some((l) => l.stage === "layer"));
    assert(layered.length > 0, "hay recetas en capas");
    for (const r of layered) {
      const steps = buildSteps(r);
      const s = steps.filter((x) => x.action === "layer");
      eq(s.length, 1, `${r.id}: un paso`);
      eq(s[0].lines, r.ingredients.flatMap((l, i) => (l.stage === "layer" ? [i] : [])), `${r.id}: orden`);
      assert(!steps.some((x) => ["integrate", "stir", "shake", "final-stir"].includes(x.action)), `${r.id}: no se mezcla`);
    }
  });
  test("En capas y sin hielo no entra agua", () => {
    const { dilution, volumeMl } = estimateAbv(recById["b-52"], ingById);
    eq([dilution.rate, volumeMl], [0, 45], "B-52");
  });
  test("Noche: un shot no se propone solo", () => {
    const all = Object.fromEntries(INGREDIENTS.map((i) => [i.id, { status: "available" }]));
    for (let seed = 1; seed <= 6; seed += 1) {
      const menu = planMenu({ recipes: RECIPES, inventory: all, ingredientsById: ingById, options: { size: 5 }, seed });
      assert(menu.length > 0, "hay carta");
      eq(menu.filter((m) => recById[m.recipeId].glassId === "shot").map((m) => m.recipeId), [], `semilla ${seed}`);
    }
  });

  return results;
}
