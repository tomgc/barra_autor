// MI PALADAR (N6, D38). Aprende de lo que gustó y explica cada sugerencia. Funciones puras.
//
// Cada receta con opinión vale entre -1 (no gustó) y 1 (encantó): el rating general, o el promedio de las preparaciones,
// o ser favorita, o la respuesta rápida de "¿Te gustan?". Esa opinión se reparte entre los rasgos de la receta
// (familia, base, perfil e ingredientes) y cada rasgo queda con un promedio prudente: con una sola opinión pesa poco.

import { effectiveProfile } from "./search.js";
import { sessionRatingAverage } from "../history.js";

/** Clásicos conocidos y distintos entre sí para partir sin calificaciones. */
export const TASTE_PROBES = ["negroni", "mojito", "pisco-sour", "old-fashioned", "margarita", "dry-martini", "spritz", "espresso-martini", "whiskey-sour", "pina-colada", "moscow-mule", "manhattan", "bloody-mary", "french-75"];
/** Opiniones que hacen falta para sugerir algo. */
export const MIN_OPINIONS = 4;

const DOUBT = 1.5; // opiniones neutras que se suponen de entrada en cada rasgo
const QUICK = 0.8;
const PARTS = { family: 0.3, base: 0.2, tag: 0.3, ingredient: 0.2 };
// Están en demasiadas recetas para decir algo del gusto.
const PLAIN = new Set(["water", "hot-water", "simple-syrup", "sugar", "soda", "salt", "egg-white", "lemon", "lime"]);
const NOT_TASTE = new Set(["stirred", "shaken"]);

/** Opinión sobre una receta: { value, source } o null. quick: { [recipeId]: 1 | 0 | -1 }. */
export function opinionOf(id, { userState = {}, history = [], quick = {} }) {
  const u = userState[id] ?? {};
  const stars = u.rating || sessionRatingAverage(history, id);
  if (stars) return { value: (stars - 3) / 2, source: "rating" };
  if (u.favorite) return { value: QUICK, source: "favorite" };
  if (quick[id] != null) return { value: quick[id] * QUICK, source: "quick" };
  return null;
}

const traitsOf = (r) => [
  ...(r.family ? [`family:${r.family}`] : []),
  ...(r.baseSpirit ? [`base:${r.baseSpirit}`] : []),
  ...effectiveProfile(r).filter((t) => !NOT_TASTE.has(t)).map((t) => `tag:${t}`),
  ...[...new Set(r.ingredients.filter((l) => !l.optional && l.role !== "base" && !PLAIN.has(l.ingredientId)).map((l) => l.ingredientId))].map((i) => `ingredient:${i}`)
];

/**
 * @returns {{ opinions, ready, likes, dislikes, score(recipe), reasons(recipe) }}
 * likes y dislikes: [{ kind, key, value, liked, total }], el más marcado primero, con al menos dos opiniones.
 */
export function readPalate(recipes, signals) {
  const traits = new Map();
  let opinions = 0;
  for (const r of recipes) {
    const o = opinionOf(r.id, signals);
    if (!o) continue;
    opinions += 1;
    for (const t of traitsOf(r)) {
      const x = traits.get(t) ?? { sum: 0, total: 0, liked: 0, disliked: 0 };
      x.sum += o.value;
      x.total += 1;
      if (o.value > 0) x.liked += 1;
      if (o.value < 0) x.disliked += 1;
      traits.set(t, x);
    }
  }
  const value = (t) => { const x = traits.get(t); return x ? x.sum / (x.total + DOUBT) : 0; };
  const known = [...traits].map(([t, x]) => {
    const [kind, ...key] = t.split(":");
    return { kind, key: key.join(":"), value: value(t), liked: x.liked, disliked: x.disliked, total: x.total };
  }).filter((x) => x.total >= 2);
  const by = (sign) => known.filter((x) => x.value * sign >= 0.25).sort((a, b) => sign * (b.value - a.value) || b.total - a.total || a.key.localeCompare(b.key));

  // Promedio de cada parte; una parte sin ningún rasgo conocido no suma ni resta.
  function score(recipe) {
    const parts = {};
    for (const t of traitsOf(recipe)) (parts[t.split(":")[0]] ??= []).push(value(t));
    return Object.entries(parts).reduce((s, [kind, list]) => s + PARTS[kind] * (list.reduce((a, b) => a + b, 0) / list.length), 0);
  }
  /** Los rasgos que más empujan la sugerencia, para decir por qué. */
  const reasons = (recipe, n = 2) => traitsOf(recipe)
    .map((t) => { const [kind, ...key] = t.split(":"); return { kind, key: key.join(":"), value: value(t) * PARTS[kind] }; })
    .filter((x) => x.value > 0.03).sort((a, b) => b.value - a.value).slice(0, n);
  return { opinions, ready: opinions >= MIN_OPINIONS, likes: by(1), dislikes: by(-1), score, reasons };
}

/**
 * Lo que probablemente guste y todavía no se ha probado, de a lo más dos por familia para no repetir el mismo trago.
 * evaluations: { [recipeId]: evaluateRecipe }. Devuelve { now, almost }: lo que sale con la barra y lo que está a un ingrediente.
 * La versión propia de un clásico ya opinado tampoco es una novedad.
 */
export function palateSuggestions(recipes, palate, evaluations, signals, n = 4) {
  if (!palate.ready) return { now: [], almost: [] };
  const fresh = recipes
    .filter((r) => !opinionOf(r.id, signals) && !(r.versionOf && opinionOf(r.versionOf, signals)) && signals.userState?.[r.id]?.status !== "tested")
    .map((recipe) => ({ recipe, score: palate.score(recipe) }))
    .filter((x) => x.score > 0.05)
    .sort((a, b) => b.score - a.score || a.recipe.name.localeCompare(b.recipe.name, "es"));
  const pick = (test) => {
    const perFamily = {};
    return fresh.filter(({ recipe }) => test(evaluations[recipe.id]) && (perFamily[recipe.family] = (perFamily[recipe.family] ?? 0) + 1) <= 2)
      .slice(0, n).map((x) => ({ ...x, reasons: palate.reasons(x.recipe) }));
  };
  return { now: pick((e) => e?.canMake), almost: pick((e) => e && !e.canMake && e.missingCount === 1) };
}
