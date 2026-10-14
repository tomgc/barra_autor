// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Valida las candidatas contra el modelo de datos del catálogo, sin modificar data/.
// Uso, desde la raíz del repo:
//   node <EXPEDIENTE>/anexos/50_sonda_validar_candidatas.mjs <candidatas.json> <ingredientes_nuevos.json>
// Salida: una línea "candidatas=N ingredientes_nuevos=M errores=K hoy=a falta1=b falta2=c falta3mas=d"
// (disponibilidad con el motor de la app e inventario inicial; cuenta sustitutos y alternativas como disponibles)
// y una línea "ERROR <id>: <motivo>" por cada error. Código 0 sin errores, 1 con errores, 2 uso o lectura.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const imp = (rel) => import(pathToFileURL(join(root, rel)).href);
const [candPath, ingPath] = process.argv.slice(2);
if (!candPath || !ingPath) { console.log("uso: node <sonda> <candidatas.json> <ingredientes_nuevos.json>"); process.exit(2); }

let CANDS, NEWING;
try {
  CANDS = JSON.parse(readFileSync(candPath, "utf8"));
  NEWING = JSON.parse(readFileSync(ingPath, "utf8"));
} catch (e) { console.log("lectura: " + e.message); process.exit(2); }
if (!Array.isArray(CANDS) || !Array.isArray(NEWING)) { console.log("lectura: se esperaban dos arreglos JSON"); process.exit(2); }

const { RECIPES } = await imp("data/recipes.js");
const { INGREDIENTS, INGREDIENT_CATEGORIES } = await imp("data/ingredients.js");
const { COLLECTIONS, PROFILE_TAGS } = await imp("data/collections.js");
const { evaluateRecipe, initialInventory } = await imp("js/engine/matching.js");
const { normalizeText } = await imp("js/util.js");

const SOURCES = new Set(["classic", "riff", "author", "personal"]);
const ROLES = new Set(["base", "modifier", "sweetener", "acid", "bitters", "mixer", "texture"]);
const UNITS = new Set(["ml", "oz", "dash", "barspoon", "cube", "unit", "leaf", "sprig"]);
const METHODS = new Set(["stir", "shake", "build", "blend"]);
const ICE = new Set(["none", "cubes", "large-cube", "crushed"]);
const BALANCE = new Set(["syrup", "sweet-liqueur", "sweet-vermouth", "citrus"]);
const FAMILIES = new Set(["Negroni", "Martini", "Manhattan", "Old Fashioned", "Sour", "Highball", "Collins", "Fizz", "Mule", "Julep", "Cobbler", "Tiki", "Champagne Cocktail",
  "Daisy", "Buck", "Smash", "Flip", "Digestivo", "Café", "Punch"]);
const BASES = new Set(["gin", "vodka", "whiskey", "pisco", "rum", "tequila", "brandy", "vermouth", "bitter", "wine"]);
// Normalización común con 50_sonda_cruce_catalogo.mjs: sin tildes, minúsculas, sin paréntesis, sin artículo inicial, apóstrofos rectos.
const norm = (t) => normalizeText(String(t ?? "").replace(/[\u2018\u2019]/g, "'").replace(/\([^)]*\)/g, " ")).replace(/^(the|el|la|los|las)\s+/, "").replace(/\s+/g, " ").trim().replace(/[\s-]+/g, "");
const TAGS = new Set([...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor].map((t) => t.id));
const COLS = new Set(COLLECTIONS.map((c) => c.id));
const CATS = new Set(INGREDIENT_CATEGORIES.map((c) => c.id));
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const errors = [];
const err = (id, msg) => errors.push(`ERROR ${id}: ${msg}`);

// Ingredientes nuevos
const catIng = new Set(INGREDIENTS.map((i) => i.id));
const newIds = new Set();
for (const i of NEWING) {
  const id = i?.id ?? "(sin id)";
  if (!i || typeof i !== "object") { err(id, "elemento no es objeto"); continue; }
  if (!ID_RE.test(i?.id ?? "")) err(id, "id de ingrediente inválido");
  if (catIng.has(i.id)) err(id, "el ingrediente ya existe en el catálogo");
  if (newIds.has(i.id)) err(id, "ingrediente nuevo duplicado");
  newIds.add(i.id);
  if (!i.name) err(id, "ingrediente sin nombre");
  if (!CATS.has(i.category)) err(id, `categoría inválida: ${i.category}`);
  if (!(typeof i.abv === "number" && i.abv >= 0 && i.abv <= 100)) err(id, "abv inválido");
  if (!Array.isArray(i.aliases) || !Array.isArray(i.substitutes)) err(id, "faltan aliases o substitutes");
  if (i.inInitialInventory !== false) err(id, "inInitialInventory debe ser false");
  if (["spirit", "modifier", "bitters"].includes(i.category) && !i.spiritFamily) err(id, "falta spiritFamily");
  if (i.balanceClass !== undefined && !BALANCE.has(i.balanceClass)) err(id, `balanceClass inválido: ${i.balanceClass}`);
  for (const b of i.brands ?? []) if (normalizeText(i.name).includes(normalizeText(b))) err(id, `el nombre contiene la marca ${b}`);
}
for (const i of NEWING.filter((x) => x && typeof x === "object")) for (const s of i.substitutes ?? []) if (!catIng.has(s.id) && !newIds.has(s.id)) err(i.id, `sustituto inexistente: ${s.id}`);

// Candidatas
const allIng = [...INGREDIENTS, ...NEWING];
const ingById = Object.fromEntries(allIng.map((i) => [i.id, i]));
const catRec = new Set(RECIPES.map((r) => r.id));
const catNames = new Set(RECIPES.map((r) => norm(r.name)));
const candIds = new Set(CANDS.map((r) => r?.id));
const seenIds = new Set(), seenNames = new Set();
const checkLine = (rid, l, where) => {
  if (!ingById[l?.ingredientId]) err(rid, `${where}: ingrediente inexistente ${l?.ingredientId}`);
  if (!(typeof l?.amount === "number" && l.amount > 0)) err(rid, `${where}: cantidad inválida (${l?.ingredientId})`);
  if (!UNITS.has(l?.unit)) err(rid, `${where}: unidad inválida ${l?.unit}`);
};
for (const r of CANDS) {
  const id = r?.id ?? "(sin id)";
  if (!r || typeof r !== "object") { err(id, "elemento no es objeto"); continue; }
  if (!ID_RE.test(r?.id ?? "")) err(id, "id inválido");
  if (catRec.has(r.id)) err(id, "el id ya existe en el catálogo");
  if (seenIds.has(r.id)) err(id, "id duplicado entre candidatas");
  seenIds.add(r.id);
  const nn = norm(r.name);
  if (!nn) err(id, "sin nombre");
  if (catNames.has(nn)) err(id, "el nombre ya existe en el catálogo");
  if (seenNames.has(nn)) err(id, "nombre duplicado entre candidatas");
  seenNames.add(nn);
  if (!SOURCES.has(r.source)) err(id, `source inválido: ${r.source}`);
  if (r.validation !== "verified") err(id, "validation debe ser verified");
  if (r.image?.src !== `assets/cocktails/${r.id}.webp` || r.image?.thumb !== `assets/cocktails/${r.id}-256.webp` || !r.image?.alt || r.image?.style !== "colored-pencil") err(id, "image inválida");
  if (!Array.isArray(r.collections) || r.collections.some((c) => !COLS.has(c))) err(id, "colección inexistente");
  if (!FAMILIES.has(r.family)) err(id, `familia inválida: ${r.family}`);
  if (!BASES.has(r.baseSpirit)) err(id, `baseSpirit inválido: ${r.baseSpirit}`);
  if (r.parentId && !catRec.has(r.parentId) && !candIds.has(r.parentId)) err(id, `parentId inexistente: ${r.parentId}`);
  if (!Array.isArray(r.ingredients) || r.ingredients.length === 0) err(id, "sin ingredientes");
  for (const l of r.ingredients ?? []) {
    checkLine(id, l, "línea");
    if (!ROLES.has(l?.role)) err(id, `rol inválido ${l?.role}`);
    for (const a of l?.alternatives ?? []) checkLine(id, a, "alternativa");
  }
  if (!METHODS.has(r.method)) err(id, `método inválido ${r.method}`);
  if (!ICE.has(r.ice?.serve)) err(id, `hielo inválido ${r.ice?.serve}`);
  if (!r.glass || !r.garnish) err(id, "falta vaso o garnish");
  if (!Array.isArray(r.profile) || r.profile.length === 0 || r.profile.some((t) => !TAGS.has(t))) err(id, "perfil inválido");
  if (![1, 2, 3].includes(r.difficulty)) err(id, "difficulty fuera de 1 a 3");
  if (!Array.isArray(r.references) || r.references.length === 0 || r.references.some((x) => !x?.label || !/^https:\/\//.test(x?.url ?? ""))) err(id, "referencias inválidas");
  if ((r.specNote ?? "").length > 300) err(id, "specNote supera 300 caracteres");
  if ((r.origin?.text ?? "").length > 300) err(id, "origin.text supera 300 caracteres");
  if (/cucharita/i.test(JSON.stringify(r))) err(id, "diminutivo: usar cuchara de bar");
  if (!(Number.isInteger(r.review?.sourcesCompared) && r.review.sourcesCompared >= 1)) err(id, "review.sourcesCompared inválido");
}

// Disponibilidad con el inventario inicial del catálogo (motor de la app)
const inv = initialInventory(allIng);
const fit = { hoy: 0, falta1: 0, falta2: 0, falta3mas: 0 };
for (const r of CANDS.filter((x) => x && typeof x === "object")) {
  try {
    const n = evaluateRecipe(r, inv, ingById).missingCount;
    const k = n === 0 ? "hoy" : n === 1 ? "falta1" : n === 2 ? "falta2" : "falta3mas";
    fit[k]++;
  } catch (e) { err(r?.id ?? "(sin id)", "el motor no pudo evaluarla: " + e.message); }
}
console.log(`candidatas=${CANDS.length} ingredientes_nuevos=${NEWING.length} errores=${errors.length} hoy=${fit.hoy} falta1=${fit.falta1} falta2=${fit.falta2} falta3mas=${fit.falta3mas}`);
errors.forEach((e) => console.log(e));
process.exit(errors.length ? 1 : 0);
