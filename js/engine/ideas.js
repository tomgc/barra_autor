// CONVERSAR SOBRE LA BARRA (N8). Arma el mensaje para pedir ideas y lee la receta que vuelve. Funciones puras:
// la app no se conecta a nada, el mensaje sale y la respuesta entra porque la persona los copia y pega.

import { normalizeText } from "../util.js";
import { newDraft } from "../lab.js";

export const IDEA_GOALS = ["new", "bottle", "variant", "ask"];
export const IDEA_DEFAULTS = { goal: "new", bottle: "", parent: "", extra: "", bar: true, tastes: true };

const METHOD_WORDS = { shake: ["agitar", "agitado", "agita", "shake"], stir: ["revolver", "revuelto", "stir"], blend: ["licuar", "licuado", "blend"], build: ["construir", "construido", "directo", "armar", "build"] };
const UNIT_WORDS = {
  ml: ["ml"], oz: ["oz", "onza", "onzas"], dash: ["dash", "dashes"], barspoon: ["cuchara", "cucharas", "cucharada", "cucharadita", "cucharaditas", "cdta", "barspoon"],
  cube: ["terron", "terrones"], unit: ["unidad", "unidades"], slice: ["rodaja", "rodajas"], wedge: ["gajo", "gajos"], leaf: ["hoja", "hojas"],
  sprig: ["ramita", "ramitas"], drop: ["gota", "gotas"], pinch: ["pizca", "pizcas"]
};
const ROLE_WORDS = { base: ["base"], modifier: ["modificador"], sweetener: ["endulzante", "dulce"], acid: ["acido"], bitters: ["bitters", "bitter", "amargo"], mixer: ["mixer", "completar"], texture: ["textura"] };
const FRACTION = { "½": 0.5, "¼": 0.25, "¾": 0.75 };
// Con gas: van al final, nunca dentro de la coctelera (la misma lista que revisa R/31_revisar_candidatas.R).
const FIZZY = new Set(["soda", "tonic", "ginger-beer", "ginger-ale", "cola", "sparkling-wine", "stout", "grapefruit-soda", "lemon-lime-soda"]);
const METHOD_HELP = "agitar, revolver, construir o licuar";

const words = (text) => normalizeText(text).split(/[^a-z0-9]+/).filter(Boolean);
const wordKey = (table, text) => { const w = words(text); return Object.keys(table).find((k) => table[k].some((x) => w.includes(x))) ?? null; };

// ───────── Ida: el mensaje ─────────

/** Favoritos y mejor calificadas, y las que no gustaron. ratingOf devuelve la calificación general o la de las sesiones. */
export function tastesOf(recipes, userState, ratingOf, max = 15) {
  const rated = recipes
    .map((r) => ({ name: r.name, favorite: !!userState[r.id]?.favorite, rating: ratingOf(r.id) || 0 }))
    .sort((a, b) => b.rating - a.rating || Number(b.favorite) - Number(a.favorite) || a.name.localeCompare(b.name, "es"));
  const text = (x) => {
    const detail = [x.rating ? `${String(Math.round(x.rating * 10) / 10).replace(".", ",")} de 5` : "", x.favorite ? "favorito" : ""].filter(Boolean).join(", ");
    return detail ? `${x.name} (${detail})` : x.name;
  };
  return {
    liked: rated.filter((x) => x.rating >= 4 || (x.favorite && !(x.rating > 0 && x.rating <= 2))).slice(0, max).map(text),
    disliked: rated.filter((x) => x.rating > 0 && x.rating <= 2).slice(-max).map(text)
  };
}

/** El mensaje completo. goal: frase de lo que se busca; bar: [{ name, items }] y low: nombres; tastes: { liked, disliked }. */
export function buildIdeaMessage({ goal = "", extra = "", bar = null, low = [], tastes = null }) {
  const out = ["Ayúdame con un cóctel.", "", "LO QUE BUSCO", ...[goal, extra.trim()].filter(Boolean)];
  if (bar?.length) {
    out.push("", "LO QUE HAY EN MI BARRA", ...bar.map((g) => `${g.name}: ${g.items.join(", ")}`));
    if (low.length) out.push(`Queda poco: ${low.join(", ")}`);
  }
  if (tastes && (tastes.liked.length || tastes.disliked.length)) {
    out.push("", "MIS GUSTOS");
    if (tastes.liked.length) out.push(`Me gustan: ${tastes.liked.join(", ")}`);
    if (tastes.disliked.length) out.push(`No me convencieron: ${tastes.disliked.join(", ")}`);
  }
  out.push(
    "", "CÓMO RESPONDER",
    "Propón una o dos recetas. Cuéntame primero la idea en pocas líneas y, si parte de un trago conocido, dime cuál. Después escribe cada receta así, sin cambiar las palabras de la izquierda:",
    "", "RECETA", "Nombre: ", `Método: ${METHOD_HELP}`, "Vaso: ", "Hielo: sin hielo, cubos, cubo grande o picado", "Decoración: ", "Ingredientes:",
    "- 45 ml | Pisco | base", "- 1 dash | Amargo aromático | bitters", "Nota: ", "FIN", "",
    `Para una porción, en ml y con una cantidad en cada línea. Los papeles posibles son base, modificador, endulzante, ácido, bitters, mixer y textura. ${bar?.length ? "Nombra los ingredientes igual que en mi barra; si falta alguno, dilo en la nota." : "Nombra los ingredientes por su tipo, no por la marca."}`
  );
  return out.join("\n");
}

// ───────── Vuelta: la receta ─────────

/** Ingrediente que corresponde a un nombre escrito. Sin coincidencia exacta no adivina: devuelve los parecidos para elegir. */
export function matchIngredient(name, ingredients) {
  const n = normalizeText(name);
  const forms = [n, n.replace(/\s*\(.*?\)/g, ""), n.replace(/^(jugo|zumo) de /, "").replace(/ (fresco|fresca|recien exprimido)$/, "")].map((x) => x.trim());
  for (const form of new Set(forms)) {
    const hit = ingredients.find((i) => normalizeText(i.name) === form)
      ?? ingredients.find((i) => [...(i.aliases ?? []), ...(i.brands ?? [])].some((x) => normalizeText(x) === form));
    if (hit) return { id: hit.id, options: [] };
  }
  const long = (text) => words(text).filter((w) => w.length > 2);
  const mine = long(name);
  const options = ingredients
    .map((i) => { const w = long(i.name); return { id: i.id, score: mine.filter((x) => w.includes(x)).length / Math.max(mine.length, w.length, 1) }; })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.id);
  return { id: null, options };
}

function readAmount(text) {
  const m = text.match(/^(\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?)?\s*([½¼¾])?\s*(.*)$/);
  let amount = 0;
  if (m[1]?.includes("/")) { const [a, b] = m[1].split("/").map(Number); amount = b ? a / b : 0; }
  else if (m[1]) amount = Number(m[1].replace(",", "."));
  amount += FRACTION[m[2]] ?? 0;
  return { amount, rest: m[3].trim() };
}

function readLine(text, ingredients) {
  const parts = text.replace(/^[-•]\s*/, "").split("|").map((x) => x.trim()).filter(Boolean);
  if (parts.length < 2) {
    // Sin barras: "45 ml de Pisco".
    const { amount, rest } = readAmount(parts[0] ?? "");
    const m = rest.match(/^(\S+)\s+(?:de\s+)?(.+)$/);
    if (!amount || !m || !wordKey(UNIT_WORDS, m[1])) return null;
    parts.splice(0, 1, `${amount} ${m[1]}`, m[2]);
  }
  const { amount, rest } = readAmount(parts[0]);
  const cl = words(rest)[0] === "cl";
  const unit = cl ? "ml" : wordKey(UNIT_WORDS, rest);
  const { id, options } = matchIngredient(parts[1], ingredients);
  return {
    amount: amount ? amount * (cl ? 10 : 1) : "",
    unit: unit ?? "unit",
    // Lo escrito, cuando la cantidad no se entendió del todo (sin cifra, un rango, una unidad que la app no usa).
    amountNote: !amount || /\d/.test(rest) || (rest && !unit) ? parts[0] : "",
    written: parts[1],
    ingredientId: id,
    options,
    role: wordKey(ROLE_WORDS, parts[2] ?? "") ?? null
  };
}

/**
 * Recetas de una respuesta pegada entera. Solo lee lo que va de RECETA a FIN, y tolera negritas, viñetas y citas.
 * Nada se descarta en silencio: una línea de ingrediente que no se entiende queda en `unread`.
 */
export function readIdeas(text, ingredients) {
  const out = [];
  let r = null;
  let part = "";
  for (const raw of String(text ?? "").split(/\r?\n/)) {
    const line = raw.replace(/[*_`#>]/g, "").trim();
    const key = normalizeText(line);
    if (/^receta( \d+)?:?$/.test(key)) {
      r = { name: "", method: null, methodText: "", ice: "none", glass: "", garnish: "", notes: "", lines: [], unread: [] };
      out.push(r);
      part = "";
      continue;
    }
    if (!r) continue;
    if (/^fin\.?$/.test(key)) { r = null; continue; }
    if (!line) { if (part === "nota") part = ""; continue; }
    const field = line.match(/^(nombre|método|metodo|vaso|hielo|decoración|decoracion|ingredientes|nota|notas)\s*:\s*(.*)$/i);
    if (field) {
      part = normalizeText(field[1]).replace("notas", "nota");
      const v = field[2].trim();
      if (part === "nombre") r.name = v;
      else if (part === "metodo") { r.methodText = v; r.method = wordKey(METHOD_WORDS, v); }
      else if (part === "vaso") r.glass = v;
      else if (part === "hielo") r.ice = /sin hielo|ningun/.test(normalizeText(v)) ? "none" : /grande/i.test(v) ? "large-cube" : /picado|frappe/.test(normalizeText(v)) ? "crushed" : /cubo/i.test(v) ? "cubes" : "none";
      else if (part === "decoracion") r.garnish = v;
      else if (part === "nota") r.notes = v;
      continue;
    }
    if (part === "nota") r.notes = `${r.notes} ${line}`.trim();
    else if (part === "ingredientes") {
      const l = readLine(line, ingredients);
      if (l) r.lines.push(l); else r.unread.push(line.replace(/^[-•]\s*/, ""));
    }
  }
  // El propio mensaje, pegado por error, trae la plantilla vacía: no es una receta.
  return out.filter((x) => (x.lines.length || x.unread.length) && !(!x.name && x.methodText === METHOD_HELP));
}

/** Borrador del Laboratorio desde una idea. Lo que quedó sin resolver va escrito en las notas, para no perderlo. */
export function ideaToDraft(idea, ingredientsById, parent = null, now = new Date()) {
  const base = idea.lines.find((l) => l.role === "base") ?? idea.lines[0];
  const notes = [
    idea.notes,
    ...idea.lines.filter((l) => !l.ingredientId).map((l) => `Por elegir: ${l.written}.`),
    ...idea.lines.filter((l) => l.chosen).map((l) => `${ingredientsById[l.ingredientId]?.name ?? l.ingredientId} en vez de ${l.written}.`),
    ...idea.lines.filter((l) => l.amountNote).map((l) => `Cantidad por revisar, ${l.written}: ${l.amountNote}.`),
    ...idea.unread.map((t) => `Sin leer: ${t}.`),
    idea.method ? "" : `Método por revisar${idea.methodText ? `: ${idea.methodText}` : ""}.`
  ].filter(Boolean);
  const family = ingredientsById[base?.ingredientId]?.spiritFamily;
  return {
    ...newDraft(null, { name: idea.name || "Idea sin nombre" }, now),
    parentId: parent?.id ?? null,
    family: parent?.family ?? "",
    baseSpirit: parent?.baseSpirit ?? family ?? "",
    method: idea.method ?? "stir",
    ice: { serve: idea.ice },
    glass: idea.glass,
    garnish: idea.garnish,
    notes: notes.join("\n"),
    ingredients: idea.lines.map((l, i) => ({
      ingredientId: l.ingredientId ?? "",
      amount: l.amount,
      unit: l.unit,
      role: l.role ?? (i === 0 ? "base" : "modifier"),
      ...(FIZZY.has(l.ingredientId) && idea.method !== "blend" ? { top: true } : {})
    }))
  };
}
