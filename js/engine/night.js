// NOCHE EN CASA (N4). Arma una carta corta para invitados y dice qué comprar y qué dejar listo. Funciones puras.
//
// Todo lo que no sale de la receta es una estimación gruesa y se muestra como tal: cuánto rinde una fruta, cuánto
// hielo se va por trago y cuánto queda en una botella.

import { evaluateRecipe, applyAlternatives, ALWAYS_THERE } from "./matching.js";
import { similarity, seededRandom } from "./discovery.js";
import { effectiveProfile } from "./search.js";
import { estimateAbv, dilutionFor } from "./estimates.js";
import { lineStage } from "./steps.js";
import { nominalMl } from "../units.js";
import { safeMl } from "./stock.js";

export const NIGHT_LIMITS = { guests: [2, 20], perGuest: [1, 4], size: [2, 6] };
export const NIGHT_DEFAULTS = { guests: 6, perGuest: 2, size: 4, maxBuy: 0, profile: [] };

/** Jugo que rinde una pieza al exprimirla, en ml. */
export const JUICE_PER_PIECE = { lime: 30, lemon: 45, mandarin: 40, orange: 75, grapefruit: 150 };
/** Hielo por trago, en gramos: el que se usa al preparar y el que va en el vaso. */
const ICE_PREP_G = { shake: 150, stir: 150, blend: 150, build: 0 };
const ICE_SERVE_G = { none: 0, cubes: 130, "large-cube": 80, crushed: 200 };

const totalServings = (menu) => menu.reduce((n, m) => n + m.servings, 0);

// ───────── Qué clase de trago es ─────────

/** Momento de la noche: para empezar, para seguir, para el final. */
export function nightMoment(recipe, ingredientsById) {
  const profile = effectiveProfile(recipe);
  const ids = recipe.ingredients.map((l) => l.ingredientId);
  if (profile.some((t) => ["dessert", "creamy", "coffee"].includes(t)) || ids.some((id) => ["cream", "coffee", "filter-coffee", "coffee-liqueur", "irish-cream", "coconut-cream"].includes(id))) return "end";
  const abv = estimateAbv(recipe, ingredientsById)?.abv ?? 0;
  if (abv < 14) return "start";
  return "middle";
}
export const MOMENT_LABELS = { start: "Para empezar", middle: "Para seguir", end: "Para el final" };

function style(recipe) {
  const p = effectiveProfile(recipe);
  if (p.includes("spirit-forward")) return "strong";
  if (p.includes("highball") || p.includes("low-abv")) return "light";
  if (p.includes("sour") || p.includes("citrus")) return "sour";
  return "other";
}

// ───────── Preparar por adelantado ─────────

const PERISHABLE = new Set(["fresh"]);
const isFresh = (line, byId) => PERISHABLE.has(byId[line.ingredientId]?.category) || ["cream", "coconut-cream", "egg-yolk"].includes(line.ingredientId);
const isBubbly = (line, byId) => line.top || byId[line.ingredientId]?.category === "mixer" || line.ingredientId === "sparkling-wine";

/**
 * Cómo se adelanta una receta:
 *   bottle   todo se mezcla antes, con el agua que daría el hielo, y se sirve frío de la botella
 *   premix   se deja mezclado lo que no se echa a perder; el resto se agrega al preparar
 *   none     se arma al momento
 */
export function batchPlan(recipe, ingredientsById) {
  const inGlass = recipe.ingredients.filter((l) => ["main", "top"].includes(lineStage(l)));
  const special = recipe.ingredients.filter((l) => !inGlass.includes(l));
  const bubbly = inGlass.filter((l) => isBubbly(l, ingredientsById));
  const fresh = inGlass.filter((l) => isFresh(l, ingredientsById));
  const stable = inGlass.filter((l) => !bubbly.includes(l) && !fresh.includes(l) && nominalMl(l) > 0);
  const later = [...fresh, ...bubbly, ...special];
  if (recipe.method === "stir" && !bubbly.length && !fresh.length && stable.length > 1) return { kind: "bottle", lines: stable, later: special };
  if (stable.length > 1) return { kind: "premix", lines: stable, later };
  return { kind: "none", lines: [], later };
}

/** Cantidades de la mezcla adelantada para n tragos. En "bottle" suma el agua de la dilución. */
export function batchAmounts(recipe, servings, ingredientsById) {
  const plan = batchPlan(recipe, ingredientsById);
  const lines = plan.lines.map((l) => ({ ingredientId: l.ingredientId, ml: Math.round(nominalMl(l) * servings), dashes: l.unit === "dash" ? l.amount * servings : null }));
  const mix = plan.lines.reduce((s, l) => s + nominalMl(l) * servings, 0);
  const water = plan.kind === "bottle" ? Math.round(mix * dilutionFor(recipe).rate / 5) * 5 : 0;
  return { ...plan, lines, water, totalMl: Math.round(mix + water), perServingMl: servings ? Math.round((mix + water) / servings) : 0 };
}

// ───────── Elegir la carta ─────────

/**
 * Elige la carta: buenos tragos, distintos entre sí y fáciles de sacar para esa cantidad de gente.
 * keep: recetas que se quedan. exclude: las que no se proponen (las cambiadas).
 * maxBuy: cuántos ingredientes que no tienes se aceptan en toda la carta.
 * Devuelve [{ recipeId, reasons: [], missing: [ingredientId] }].
 */
export function planMenu({ recipes, inventory, ingredientsById, userState = {}, history = [], options = {}, keep = [], exclude = [], seed = 1 }) {
  const o = { ...NIGHT_DEFAULTS, ...options };
  const drinks = o.guests * o.perGuest;
  const rand = seededRandom(seed);
  const byId = Object.fromEntries(recipes.map((r) => [r.id, r]));
  const sessions = {};
  for (const h of history) if (h.rating > 0) (sessions[h.recipeId] ??= []).push(h.rating);

  // Un shot no se propone solo para la carta; se puede agregar a mano.
  const scored = recipes.filter((r) => r.glassId !== "shot").map((recipe) => {
    const chance = rand();
    const ev = evaluateRecipe(recipe, inventory, ingredientsById);
    const u = userState[recipe.id] ?? {};
    const own = sessions[recipe.id];
    const rating = u.rating || (own ? own.reduce((a, b) => a + b, 0) / own.length : 0);
    const profile = effectiveProfile(recipe);
    const wanted = o.profile.filter((t) => profile.includes(t)).length;
    const batch = batchPlan(recipe, ingredientsById).kind;
    const muddled = recipe.ingredients.some((l) => l.stage === "muddle");
    const reasons = [];
    let score = 0.15 * chance;
    if (u.favorite) { score += 0.25; reasons.push("favorito"); }
    if (rating) { score += 0.3 * (rating / 5); if (rating >= 4) reasons.push(`le pusiste ${Math.round(rating)}★`); }
    if (u.status === "tested") score += 0.1;
    if (wanted) { score += 0.3 * (wanted / o.profile.length); reasons.push("va con lo que pediste"); }
    score -= 0.12 * ((recipe.difficulty ?? 1) - 1);
    score -= 0.15 * ev.missingCount + 0.03 * ev.substitutions.length + 0.05 * ev.lowStock.length;
    if (drinks >= 8) {
      if (batch === "bottle") { score += 0.2; reasons.push("se deja listo en una botella"); }
      if (batch === "none" && recipe.method !== "build") score -= 0.05;
      if (recipe.method === "blend" || muddled) score -= 0.15;
    }
    if (recipe.method === "build") { score += 0.08; reasons.push("se arma en el vaso"); }
    return { recipe, score, reasons, missing: ev.missingIngredients, rating };
  });
  const pool = Object.fromEntries(scored.map((s) => [s.recipe.id, s]));

  const menu = keep.filter((id) => byId[id]).map((id) => pool[id]);
  const banned = new Set([...exclude, ...keep]);
  while (menu.length < o.size) {
    const buys = new Set(menu.flatMap((m) => m.missing));
    const styles = new Set(menu.map((m) => style(m.recipe)));
    const moments = new Set(menu.map((m) => nightMoment(m.recipe, ingredientsById)));
    const bases = new Set(menu.map((m) => m.recipe.baseSpirit));
    let best = null;
    for (const s of scored) {
      if (banned.has(s.recipe.id) || (s.rating && s.rating <= 2)) continue;
      if (new Set([...buys, ...s.missing]).size > Math.max(o.maxBuy, buys.size)) continue;
      const alike = menu.reduce((m, x) => Math.max(m, similarity(s.recipe, x.recipe, ingredientsById)), 0);
      const value = s.score - 0.9 * alike
        + (bases.has(s.recipe.baseSpirit) ? 0 : 0.15)
        + (styles.has(style(s.recipe)) ? 0 : 0.2)
        // Un trago de cierre alcanza; que haya con qué empezar importa más.
        + (moments.has("start") || nightMoment(s.recipe, ingredientsById) !== "start" ? 0 : 0.15)
        - (moments.has("end") && nightMoment(s.recipe, ingredientsById) === "end" ? 0.4 : 0);
      if (!best || value > best.value) best = { ...s, value };
    }
    if (!best) break;
    menu.push(best);
    banned.add(best.recipe.id);
  }
  return sortMenu(menu.map((m) => ({ recipeId: m.recipe.id, reasons: m.reasons, missing: m.missing })), byId, ingredientsById);
}

/** Orden de servicio: de lo más liviano a lo más fuerte, y lo de postre al final. */
export function sortMenu(menu, recipesById, ingredientsById) {
  const rank = { start: 0, middle: 1, end: 2 };
  const key = (m) => {
    const r = recipesById[m.recipeId];
    return r ? rank[nightMoment(r, ingredientsById)] * 100 + (estimateAbv(r, ingredientsById)?.abv ?? 0) : 999;
  };
  return [...menu].sort((a, b) => key(a) - key(b));
}

/** Reparte los tragos de la noche entre la carta, en partes iguales. Lo que sobra va a los primeros. */
export function splitServings(count, drinks) {
  if (!count) return [];
  const each = Math.floor(drinks / count);
  return Array.from({ length: count }, (_, i) => Math.max(1, each + (i < drinks % count ? 1 : 0)));
}

// ───────── Compras y preparación ─────────

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const isPiece = (id) => id in JUICE_PER_PIECE;

/** Cantidad en palabras de compra. Va junto al nombre: "Limón 6", "Ginger Ale 1,5 L", "Clara 2 huevos". */
export function buyLabel(id, need) {
  const garnish = need.garnishPieces ?? 0;
  if (isPiece(id)) return String(Math.max(1, Math.ceil(need.ml / JUICE_PER_PIECE[id] + need.units) + Math.ceil(garnish)));
  if (id === "egg-white") return plural(Math.max(1, Math.ceil(need.ml / 30 + need.units)), "huevo", "huevos");
  if (id === "mint" || id === "basil") return need.leaves + need.sprigs > 25 ? "2 atados" : "1 atado";
  if (need.ml >= 1000) return `${String(Math.ceil(need.ml / 100) / 10).replace(".", ",")} L`;
  if (need.ml >= 1) return `${Math.ceil(need.ml / 5) * 5} ml`;
  return need.units ? plural(Math.ceil(need.units), "unidad", "unidades") : "un poco";
}

// Fruta que se va en garnish: cuántos salen de una pieza.
const GARNISH_PER_PIECE = { peel: 8, wheel: 7, "half-wheel": 14, "quarter-wheel": 24, wedge: 8 };

/**
 * Todo lo que necesita la noche. menu: [{ recipeId, servings }].
 * Devuelve { drinks, ingredients, glasses, iceKg, prep }.
 *   ingredients: [{ ingredientId, need, label, state: "buy" | "check" | "ok", fresh }]
 *     buy: no lo tienes o no alcanza a ojo. check: fresco o justo, conviene mirar. ok: alcanza.
 */
export function nightNeeds({ menu, recipesById, inventory, ingredientsById }) {
  const needs = {};
  const add = (id, patch) => {
    const n = (needs[id] ??= { ml: 0, units: 0, leaves: 0, sprigs: 0, garnishPieces: 0, forRecipes: new Set() });
    for (const [k, v] of Object.entries(patch)) if (k !== "recipe") n[k] += v;
    if (patch.recipe) n.forRecipes.add(patch.recipe);
  };
  const glasses = {};
  let ice = 0;
  const ready = [];
  for (const m of menu) {
    const base = recipesById[m.recipeId];
    if (!base) continue;
    const ev = evaluateRecipe(base, inventory, ingredientsById);
    // Con lo que de verdad se va a usar: alternativas y sustitutos de la barra.
    const applied = applyAlternatives(base, ev);
    const recipe = { ...applied, ingredients: applied.ingredients.map((l, i) => (l.replacedFrom ? l : { ...l, ingredientId: ev.lines[i].usedId ?? l.ingredientId })) };
    ready.push({ recipe, servings: m.servings });
    for (const l of recipe.ingredients) {
      if (l.optional && !inventory[l.ingredientId]) continue;
      const n = l.amount * m.servings;
      if (l.unit === "leaf") add(l.ingredientId, { leaves: n, recipe: base.id });
      else if (l.unit === "sprig") add(l.ingredientId, { sprigs: n, recipe: base.id });
      else if (l.unit === "unit" || l.unit === "cube") add(l.ingredientId, { units: n, recipe: base.id });
      else if (l.unit === "slice" || l.unit === "wedge") add(l.ingredientId, { units: n / 8, recipe: base.id });
      else add(l.ingredientId, { ml: nominalMl(l) * m.servings, recipe: base.id });
    }
    for (const g of recipe.garnishItems ?? []) {
      if (g.or) continue;   // "piel de limón o aceituna": cuenta la primera opción
      if (GARNISH_PER_PIECE[g.form] && isPiece(g.item)) add(g.item, { garnishPieces: m.servings / GARNISH_PER_PIECE[g.form], recipe: base.id });
      else if (g.item === "mint") add("mint", { sprigs: m.servings, recipe: base.id });
    }
    glasses[recipe.glass] = (glasses[recipe.glass] ?? 0) + m.servings;
    ice += m.servings * ((ICE_PREP_G[recipe.method] ?? 0) + (ICE_SERVE_G[recipe.ice?.serve] ?? 0));
  }
  const ingredients = Object.entries(needs).map(([id, need]) => {
    const ing = ingredientsById[id];
    const status = inventory[id]?.status;
    if (ALWAYS_THERE.has(id)) return { ingredientId: id, need: { ...need, forRecipes: [...need.forRecipes] }, label: buyLabel(id, need), state: "ok", fresh: false };
    const have = ["available", "half", "low"].includes(status);
    const fresh = ["fresh", "mixer"].includes(ing?.category);
    const enough = safeMl(inventory, id) >= need.ml;
    const state = !have ? "buy" : fresh ? "check" : enough ? "ok" : status === "available" ? "check" : "buy";
    return { ingredientId: id, need: { ...need, forRecipes: [...need.forRecipes] }, label: buyLabel(id, need), state, fresh };
  });
  const order = { buy: 0, check: 1, ok: 2 };
  ingredients.sort((a, b) => order[a.state] - order[b.state] || (ingredientsById[a.ingredientId]?.name ?? "").localeCompare(ingredientsById[b.ingredientId]?.name ?? "", "es"));
  const iceKg = ice ? Math.ceil((ice * 1.2) / 500) / 2 : 0;
  return { drinks: totalServings(menu), ingredients, glasses, iceKg, prep: prepList({ ready, ingredients, iceKg, ingredientsById }) };
}

/** Lo que se puede dejar listo, en orden de cuándo hacerlo. [{ id, when, title, detail, lines? }] */
export function prepList({ ready, ingredients, iceKg, ingredientsById }) {
  const name = (id) => ingredientsById[id]?.name ?? id;
  const out = [];
  for (const { recipe, servings } of ready) {
    const b = batchAmounts(recipe, servings, ingredientsById);
    const lines = b.lines.map((l) => ({ amount: l.dashes ? plural(l.dashes, "dash", "dashes") : `${l.ml} ml`, name: name(l.ingredientId) }));
    if (b.kind === "bottle") {
      out.push({
        id: `botella-${recipe.id}`, when: "before", title: `Embotellar ${recipe.name}, ${plural(servings, "trago", "tragos")}`,
        detail: `Con el agua ya incluida: a la nevera, y se sirve directo, ${b.perServingMl} ml por copa.`,
        lines: [...lines, { amount: `${b.water} ml`, name: "Agua" }]
      });
    } else if (b.kind === "premix" && servings >= 3) {
      out.push({
        id: `premezcla-${recipe.id}`, when: "before", title: `Premezclar ${recipe.name}, ${plural(servings, "trago", "tragos")}`,
        detail: `${b.perServingMl} ml por trago. ${b.later.length ? `Al preparar se agrega: ${b.later.map((l) => name(l.ingredientId).toLowerCase()).join(", ")}.` : "Se sirve sobre hielo y se revuelve en el vaso."}`, lines
      });
    }
  }
  const has = (id) => ingredients.find((x) => x.ingredientId === id);
  if (has("simple-syrup")) out.push({ id: "jarabe", when: "before", title: `Tener jarabe simple, ${has("simple-syrup").label}`, detail: "Partes iguales de azúcar y agua caliente. Dura unas semanas en la nevera." });
  if (iceKg) out.push({ id: "hielo", when: "before", title: `Hielo, unos ${String(iceKg).replace(".", ",")} kg`, detail: "Estimado para preparar y servir, con algo de margen." });
  const juices = ingredients.filter((x) => isPiece(x.ingredientId) && x.need.ml > 0);
  if (juices.length) out.push({ id: "jugos", when: "sameDay", title: `Exprimir ${juices.map((j) => `${Math.ceil(j.need.ml / 5) * 5} ml de ${name(j.ingredientId).toLowerCase()}`).join(", ")}`, detail: "El mismo día, unas horas antes, y a la nevera." });
  const garnish = [...new Set(ready.map(({ recipe, servings }) => recipe.garnish && !/^sin garnish/i.test(recipe.garnish) ? `${recipe.name}: ${recipe.garnish.toLowerCase()} (${servings})` : null).filter(Boolean))];
  if (garnish.length) out.push({ id: "garnish", when: "sameDay", title: "Cortar las decoraciones", detail: `${garnish.join("; ")}.` });
  const chilled = ready.filter(({ recipe }) => recipe.ice?.serve === "none").map(({ recipe }) => recipe.name);
  if (chilled.length) out.push({ id: "copas", when: "sameDay", title: "Enfriar las copas", detail: `Para ${chilled.join(", ")}.` });
  out.push({ id: "agua", when: "sameDay", title: "Agua y algo para comer a mano", detail: "Un vaso de agua por trago hace la noche más larga y mejor." });
  return out;
}

/** Artículos para la lista de compras: lo que falta y lo que conviene revisar. */
export function nightShopping(needs, reason) {
  const items = needs.ingredients.filter((x) => x.state !== "ok").map((x) => ({ ingredientId: x.ingredientId, qty: x.label, reason }));
  if (needs.iceKg) items.push({ text: "Hielo", qty: `${String(needs.iceKg).replace(".", ",")} kg`, reason });
  return items;
}
