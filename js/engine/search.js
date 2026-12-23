// BUSCADOR (§10, D37) y filtros de perfil (§9). Motor puro: recibe el catálogo y las equivalencias, no lee estado.
//
// Cómo encuentra:
// - Cada receta se indexa por palabras: nombre, apodos, ingredientes (con alias y marcas), familia, base, perfil,
//   vaso, decoración y origen. Cada campo pesa distinto: el nombre manda.
// - Las equivalencias (catalogo/sinonimos.json) agregan la misma palabra en otros idiomas: "lemon" y "limón" son una.
// - Una palabra a medio escribir calza por el comienzo. Si no existe nada parecido, se corrige la errata.
// - "sin huevo" excluye. Si ninguna receta calza con todas las palabras, se muestran las que calzan con más.
import { normalizeText } from "../util.js";

/** Tags derivados del método, para que "stirred"/"shaken" no se contradigan con recipe.method. */
export function effectiveProfile(recipe) {
  const derived = recipe.method === "stir" ? ["stirred"] : recipe.method === "shake" ? ["shaken"] : [];
  return [...recipe.profile, ...derived];
}

/** Filtro combinado de perfiles: la receta debe tener TODOS los tags seleccionados. */
export function filterByProfile(recipes, tags) {
  if (!tags?.length) return recipes;
  return recipes.filter((r) => {
    const p = effectiveProfile(r);
    return tags.every((t) => p.includes(t));
  });
}

const WEIGHT = { name: 100, nick: 92, nameOther: 84, base: 46, ingredient: 40, alias: 37, family: 32, spirit: 30, tag: 22, glass: 16, garnish: 11, origin: 7 };
const STOP = new Set(["de", "del", "la", "el", "los", "las", "un", "una", "con", "y", "o", "en", "the", "a", "an", "and", "of", "with", "in", "on", "for", "para", "al"]);
// Palabras con que se pide, no lo que se busca: "quiero algo amargo" es "amargo". Solas, se buscan como cualquiera.
const FILLER = new Set(["algo", "quiero", "busco", "dame", "trago", "tragos", "coctel", "cocteles", "cocktail", "cocktails", "drink", "drinks", "bebida", "bebidas", "receta", "recetas", "que", "sea", "lleve", "tenga", "muy", "mas", "me", "hacer", "preparar", "noche", "hoy"]);
const WITHOUT = new Set(["sin", "without"]);
const IN_HISTORY = "En su historia";
const NO_ALCOHOL = "Sin alcohol, mocktail";

const wordsOf = (text) => normalizeText(text).replace(/['’]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
const compact = (text) => wordsOf(text).join("");

/** Distancia de edición con transposición, cortada en `max`. */
export function editDistance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], prev2[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

function equivalences(groups) {
  const map = new Map();
  for (const group of groups ?? []) {
    const words = group.map((label) => ({ word: normalizeText(label), label }));
    for (const { word } of words) map.set(word, [...(map.get(word) ?? []), ...words.filter((x) => x.word !== word)]);
  }
  return map;
}

/** Índice invertido: palabra → [{ doc, weight, why, field }], con la forma en que se escribe para mostrarla. */
function buildIndex() {
  const postings = new Map();
  const shown = new Map();
  return {
    postings, shown,
    add(doc, word, weight, field, why, label) {
      let list = postings.get(word);
      if (!list) { postings.set(word, list = []); shown.set(word, label ?? word); }
      const last = list.at(-1);
      if (last?.doc === doc) { if (weight > last.weight) Object.assign(last, { weight, field, why }); if (field === "ingredient") last.inside = true; }
      else list.push({ doc, weight, field, why, inside: field === "ingredient" });
    }
  };
}

const singular = (w) => (w.length > 5 && w.endsWith("es") ? [w.slice(0, -2), w.slice(0, -1)] : w.length > 3 && w.endsWith("s") ? [w.slice(0, -1)] : []);

/** Palabras a uno o dos errores de lo escrito, contra la palabra entera y contra su comienzo (puede estar a medio escribir). */
function closest(term, words, max) {
  let best = max + 1;
  let close = [];
  for (const w of words) {
    if (w.length < 4) continue;
    const whole = editDistance(term, w, max);
    const start = w.length > term.length ? Math.min(editDistance(term, w.slice(0, term.length), max), editDistance(term, w.slice(0, term.length + 1), max)) + 0.25 : max + 1;
    const d = Math.min(whole, start) + (w[0] === term[0] ? 0 : 0.5);
    if (d < best) { best = d; close = [w]; } else if (d === best) close.push(w);
  }
  return best <= max + 0.5 ? { hits: close.map((word) => ({ word, quality: 0.6 - 0.1 * best })), fix: close } : null;
}

/**
 * Palabras del índice que calzan con lo escrito: [{ word, quality }]. Con `fix`, las que se entendieron tras una errata.
 * strong: palabras de nombres, ingredientes y categorías. weak: las que solo están en la decoración o en la historia,
 * que valen si calzan, pero no impiden corregir una errata ("colins" es Collins aunque un Colin salga en una historia).
 */
function resolve(term, strong, weak = [], finished = false) {
  const startsWith = (t, words) => words.filter((w) => w.startsWith(t)).map((word) => ({ word, quality: word === t ? 1 : 0.7 + 0.2 * (t.length / word.length) }));
  const direct = startsWith(term, strong);
  const faint = startsWith(term, weak);
  const all = [...direct, ...faint];
  // Si la palabra existe tal cual ("gin"), las que solo empiezan igual ("ginger") pesan menos; y si ya se escribió otra después, no cuentan.
  if (all.some((h) => h.quality === 1)) return { hits: finished ? all.filter((h) => h.quality === 1 || singular(h.word).includes(term)) : all.map((h) => (h.quality === 1 ? h : { ...h, quality: 0.55 })) };
  if (direct.length) return { hits: all };
  for (const s of singular(term)) {
    if (strong.includes(s)) return { hits: [{ word: s, quality: 1 }] };
  }
  const typo = term.length >= 4 && !/\d/.test(term);
  const near = typo ? closest(term, strong, 1) : null;
  if (near) return { hits: [...near.hits, ...faint], fix: near.fix };
  if (faint.length) return { hits: faint };
  const inside = term.length >= 4 ? [...strong, ...weak].filter((w) => w.includes(term)) : [];
  if (inside.length) return { hits: inside.map((word) => ({ word, quality: 0.35 })) };
  return (typo && term.length >= 7 && closest(term, strong, 2)) || { hits: [] };
}

/**
 * Buscador sobre un catálogo. Se arma una vez y responde en cada tecla.
 * synonyms: { terminos, palabras, frases, apodos } (data/synonyms.js).
 */
export function createSearch({ recipes, ingredients = [], collectionsById = {}, tagNames = {}, baseNames = {}, synonyms = {} }) {
  const terms = equivalences(synonyms.terminos);
  const nameWords = equivalences([...(synonyms.terminos ?? []), ...(synonyms.palabras ?? [])]);
  const phrases = Object.entries(synonyms.frases ?? {}).map(([k, v]) => [` ${wordsOf(k).join(" ")} `, ` ${wordsOf(v).join(" ")} `]).sort((a, b) => b[0].length - a[0].length);
  const ingredientsById = Object.fromEntries(ingredients.map((i) => [i.id, i]));

  // Palabras con las que se nombra cada ingrediente: [palabra, peso, etiqueta].
  const ingredientWords = {};
  for (const i of ingredients) {
    const list = [];
    const put = (text, weight) => {
      for (const w of wordsOf(text)) {
        if (STOP.has(w)) continue;
        list.push([w, weight]);
        for (const e of terms.get(w) ?? []) list.push([e.word, WEIGHT.alias]);
      }
    };
    put(i.name, WEIGHT.ingredient);
    for (const a of [...(i.aliases ?? []), ...(i.brands ?? [])]) { put(a, WEIGHT.alias); if (wordsOf(a).length > 1) list.push([compact(a), WEIGHT.alias]); }
    if (wordsOf(i.name).length > 1) list.push([compact(i.name), WEIGHT.ingredient]);
    ingredientWords[i.id] = list;
  }

  const index = buildIndex();
  recipes.forEach((r, doc) => {
    const put = (text, field, why, extra = terms) => {
      String(text ?? "").split(/[^\p{L}\p{N}'’]+/u).forEach((raw) => {
        const w = compact(raw);
        if (!w || STOP.has(w)) return;
        index.add(doc, w, WEIGHT[field], field, why, raw);
        for (const e of extra?.get(w) ?? singular(w).flatMap((x) => extra?.get(x) ?? [])) {
          if (field === "name") index.add(doc, e.word, WEIGHT.nameOther, "nameOther", editDistance(w, e.word) <= 2 ? null : `“${raw}” es “${e.label}”`, e.label);
          else index.add(doc, e.word, WEIGHT[field], field, why, e.label);
        }
      });
    };
    put(r.name, "name", null, nameWords);
    if (wordsOf(r.name).length > 1) index.add(doc, compact(r.name), WEIGHT.name, "name", null, r.name);
    for (const nick of synonyms.apodos?.[r.id] ?? []) {
      const why = `También “${nick}”`;
      put(nick, "nick", why, null);
      if (wordsOf(nick).length > 1) index.add(doc, compact(nick), WEIGHT.nick, "nick", why, nick);
    }
    for (const l of r.ingredients) {
      const i = ingredientsById[l.ingredientId];
      if (i) for (const [w, weight] of ingredientWords[i.id]) index.add(doc, w, weight + (l.role === "base" ? 6 : 0), "ingredient", i.name);
    }
    put(r.family, "family", r.family);
    put(r.baseSpirit === "none" ? NO_ALCOHOL : baseNames[r.baseSpirit] ?? r.baseSpirit, "spirit", baseNames[r.baseSpirit]);
    for (const t of effectiveProfile(r)) { put(tagNames[t] ?? t, "tag", tagNames[t]); put(t, "tag", tagNames[t]); }
    for (const c of r.collections) put(collectionsById[c]?.name ?? c, "tag", collectionsById[c]?.name);
    put(r.glass, "glass", r.glass);
    put(r.garnish, "garnish", "En la decoración");
    // Del origen solo las palabras largas y los años: el resto es prosa.
    for (const w of new Set(wordsOf(r.origin?.text).filter((x) => x.length >= 4))) {
      index.add(doc, w, WEIGHT.origin, "origin", IN_HISTORY);
      for (const e of terms.get(w) ?? []) index.add(doc, e.word, WEIGHT.origin, "origin", IN_HISTORY, e.label);
    }
  });
  const strong = [];
  const weak = [];
  for (const [word, list] of index.postings) (list.some((p) => p.weight >= WEIGHT.glass) ? strong : weak).push(word);
  const names = recipes.map((r) => wordsOf(r.name).join(" "));
  // Entre parecidas, primero los clásicos y las que tienen descendencia: con "neg" se busca Negroni antes que Negus.
  const children = {};
  for (const r of recipes) if (r.parentId) children[r.parentId] = (children[r.parentId] ?? 0) + 1;
  const renown = recipes.map((r) => (r.source === "classic" ? 4 : 0) + Math.min(12, 2 * (children[r.id] ?? 0)));

  function parse(query) {
    let text = ` ${wordsOf(query).join(" ")} `;
    for (const [from, to] of phrases) text = text.replaceAll(from, to);
    const raw = text.trim().split(" ").filter(Boolean);
    const wanted = [];
    const unwanted = [];
    // "Sin Cyn" es un nombre, no un pedido sin algo.
    const isName = names.some((n) => n.startsWith(text.trim()));
    raw.forEach((w, k) => {
      if (!isName && WITHOUT.has(w) && raw[k + 1]?.length >= 3) return;
      if (!isName && WITHOUT.has(raw[k - 1]) && w.length >= 3) unwanted.push(w);
      else if (!STOP.has(w) || raw.length === 1) wanted.push(w);
    });
    const said = wanted.filter((w) => !FILLER.has(w));
    return { text: text.trim(), wanted: said.length || unwanted.length ? said : wanted, unwanted };
  }

  /**
   * @returns {{ hits: [{ recipe, score, field, why }], fixes: [{ from, to }], partial: boolean, active: boolean }}
   * field dice por dónde calzó mejor; why, el texto que lo explica (null si calzó por el nombre).
   */
  function search(query) {
    const { text, wanted, unwanted } = parse(query);
    const fixes = [];
    if (!wanted.length && !unwanted.length) return { hits: recipes.map((recipe) => ({ recipe, score: 0, field: null, why: null })), fixes, partial: false, active: false };
    const found = new Map();
    for (const [k, term] of wanted.entries()) {
      const { hits, fix } = resolve(term, strong, weak, k < wanted.length - 1);
      if (fix) fixes.push({ from: term, to: index.shown.get(fix.reduce((a, b) => (index.postings.get(b).length > index.postings.get(a).length ? b : a))) });
      const best = new Map();
      for (const { word, quality } of hits) {
        for (const p of index.postings.get(word)) {
          const score = p.weight * quality;
          if (!(best.get(p.doc)?.score >= score)) best.set(p.doc, { score, field: p.field, why: p.why, word });
        }
      }
      for (const [doc, b] of best) {
        const f = found.get(doc) ?? { matched: 0, score: 0, parts: [] };
        f.matched += 1;
        f.score += b.score;
        f.parts.push(b);
        found.set(doc, f);
      }
    }
    if (!wanted.length) recipes.forEach((_, doc) => found.set(doc, { matched: 0, score: 0, parts: [] }));
    for (const term of unwanted) {
      const { hits } = resolve(term, strong);
      for (const { word, quality } of hits) if (quality >= 0.5) for (const p of index.postings.get(word)) if (p.inside) found.delete(p.doc);
    }
    const most = Math.max(0, ...[...found.values()].map((f) => f.matched));
    const hits = [...found].filter(([, f]) => f.matched === most).map(([doc, f]) => {
      const name = names[doc];
      const bonus = !text ? 0 : name === text ? 150 : `${name} `.startsWith(`${text} `) ? 60 : name.startsWith(text) ? 25 : ` ${name} `.includes(` ${text} `) ? 40 : 0;
      const lead = f.parts.reduce((a, b) => (b.score > (a?.score ?? -1) ? b : a), null);
      const told = f.parts.filter((p) => p.why);
      return {
        recipe: recipes[doc], score: f.score + bonus + (wanted.length ? renown[doc] : 0), field: lead?.field ?? null,
        why: told.length ? [...new Set(told.map((p) => p.why))].join(", ") : null
      };
    });
    hits.sort((a, b) => b.score - a.score || a.recipe.name.localeCompare(b.recipe.name, "es"));
    return { hits, fixes, partial: most < wanted.length, active: true };
  }

  const ingredientVocabulary = [...new Set(Object.values(ingredientWords).flat().map(([w]) => w))];

  /** Ingredientes que calzan con todas las palabras, el más cercano primero. */
  function searchIngredients(query) {
    const { wanted } = parse(query);
    if (!wanted.length) return [];
    const resolved = wanted.map((t) => new Map(resolve(t, ingredientVocabulary).hits.map((h) => [h.word, h.quality])));
    return ingredients.map((ingredient) => {
      const scores = resolved.map((map) => Math.max(0, ...ingredientWords[ingredient.id].map(([w, weight]) => (map.get(w) ?? 0) * weight)));
      return { ingredient, score: scores.every(Boolean) ? scores.reduce((a, b) => a + b, 0) : 0 };
    }).filter((x) => x.score).sort((a, b) => b.score - a.score || a.ingredient.name.length - b.ingredient.name.length).map((x) => x.ingredient);
  }

  return { search, searchIngredients };
}
