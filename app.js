// barra de autor · capa de UI y eventos (F1).
// La lógica vive en js/ (motores puros); este archivo solo arma vistas y conecta eventos.

import { INGREDIENTS, INGREDIENT_CATEGORIES } from "./data/ingredients.js";
import { RECIPES } from "./data/recipes.js";
import { RECETAS_PROPIAS } from "./data/recetas-propias.js";
import { COLLECTIONS, PROFILE_TAGS } from "./data/collections.js";
import { SYNONYMS } from "./data/synonyms.js";
import { DEMO_USER_STATE } from "./data/demo-user-state.js";
import { indexById, clone } from "./js/util.js";
import { formatAmount } from "./js/units.js";
import { evaluateAll, evaluateRecipe, filterByAvailability, initialInventory, MATCH, applyAlternatives, isAvailable, ALWAYS_THERE } from "./js/engine/matching.js";
import { compareSpecs, defaultComparison, FACT_LABELS } from "./js/engine/compare.js";
import { estimateAbv, estimateCost, dilutionLevel, DILUTION_SOURCE } from "./js/engine/estimates.js";
import { similarRecipes, whatToDrink, shoppingSuggestions, ingredientReport, daySeed } from "./js/engine/discovery.js";
import { newDraft, duplicateDraft, validateDraft, draftToRecipe, suggestVariantName, UNITS, ROLES, METHODS, ICE_SERVES } from "./js/lab.js";
import { scaleRecipe, SERVING_OPTIONS } from "./js/engine/scaling.js";
import { createSearch, filterByProfile } from "./js/engine/search.js";
import { applySpec } from "./js/engine/specs.js";
import { buildIdeaMessage, ideaToDraft, readIdeas, tastesOf, IDEA_DEFAULTS, IDEA_GOALS } from "./js/engine/ideas.js";
import { familyList, familyRoot, familyTree, FAMILY_STAGES } from "./js/engine/families.js";
import { readPalate, palateSuggestions, opinionOf, TASTE_PROBES, MIN_OPINIONS } from "./js/engine/palate.js";
import { buildSteps } from "./js/engine/steps.js";
import { techniqueFor, techniqueSvg } from "./js/techniques.js";
import { levelsFor, levelLabel, isMine, shoppingList } from "./js/engine/stock.js";
import { planMenu, sortMenu, splitServings, nightNeeds, nightShopping, nightMoment, MOMENT_LABELS, NIGHT_DEFAULTS, NIGHT_LIMITS } from "./js/engine/night.js";
import { emptyState, loadState, saveState, resetState } from "./js/storage.js";
import { exportBackup, backupFileName, validateBackup, applyImport } from "./js/backup.js";
import { createHistoryEntry, historyForRecipe, newId, recentHistory, sessionRatingAverage } from "./js/history.js";
import { Timer } from "./js/timer.js";
import { adjustRecipe, noEffectNotes, INTENSITY_LEVELS, BALANCE_LEVELS } from "./js/engine/adjust.js";
import { practicalAmount } from "./js/units.js";

// ───────── STATE ─────────

const TAG_NAMES = {
  ...Object.fromEntries([...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor].map((t) => [t.id, t.name])),
  stirred: "Stirred",
  shaken: "Shaken"
};
const BASE_LABELS = { gin: "Gin", vodka: "Vodka", whiskey: "Whiskey", pisco: "Pisco", rum: "Ron", vermouth: "Vermut", wine: "Vino", tequila: "Tequila", bitter: "Bitter", brandy: "Brandy", liqueur: "Licor", mezcal: "Mezcal", cachaca: "Cachaça", none: "Sin alcohol" };
const baseLabel = (b) => BASE_LABELS[b] ?? b ?? "";
const SOURCE_LABELS = { classic: "Clásico", riff: "Riff", author: "Autor", personal: "Propia" };
const METHOD_LABELS = { stir: "Revolver (stir)", shake: "Agitar (shake)", build: "Construir en vaso (build)", blend: "Licuar (blend)" };
const ICE_LABELS = { none: "Sin hielo", rocks: "Rocas", cubes: "Cubos", "large-cube": "Cubo grande", crushed: "Picado" };
const DILUTION_LABELS = { low: "Baja", medium: "Media", high: "Alta" };
const STATUS_LABELS = { pending: "Por probar", tested: "Probado" };
const AVAIL_FILTERS = [
  { id: "now", label: "Puedo hacerlo" },
  { id: "missing1", label: "Me falta 1" },
  { id: "missing2", label: "Me faltan 2" },
  { id: "all", label: "Todo" }
];
// Tarjetas por tanda en Recetas y tope en Inicio: dibujar cientos de tarjetas en cada tecla frena el teléfono.
const PAGE_SIZE = 60;
const HOME_LIMIT = 6;

const catalog = { ingredients: INGREDIENTS, recipes: [...RECIPES, ...RECETAS_PROPIAS] };
const collectionsById = indexById(COLLECTIONS);

const app = {
  state: null,
  storageMode: "local",
  ui: { query: "", pendingImport: null, confirmReset: false, bar: null, adjust: {}, confirmDelete: null, labErrors: [], todayProfile: [], todayOffset: 0, todaySeen: [], showPrices: false, recipeLimit: PAGE_SIZE, invQuery: "", night: null, family: null, ideas: null, suggest: false }
};

// Ajustes de intensidad y dulce/seco por receta (efímeros: la spec original nunca cambia).
function adjustmentsFor(recipeId) {
  return app.ui.adjust[recipeId] ?? { intensity: "standard", balance: "balance" };
}
// Receta lista para preparar: aplica alternativas con cantidad propia (p. ej. terrón → jarabe) y luego los ajustes.
function adjusted(recipe, evaluation) {
  return adjustRecipe(applyAlternatives(recipe, evaluation), ingredientsById(), adjustmentsFor(recipe.id));
}

// Specs publicadas de la misma receta (N2). La elegida se recuerda y manda en toda la app.
function specPicker(recipe) {
  if (!(recipe.specs?.length > 1)) return "";
  return `<div class="spec-picker">
      <span class="muted small" id="spec-label">Spec según</span>
      <div class="segmented" role="group" aria-labelledby="spec-label">
        ${recipe.specs.map((s) => `<button data-action="spec" data-id="${esc(recipe.id)}" data-value="${esc(s.id)}" aria-pressed="${s.id === recipe.specId}">${esc(s.label)}</button>`).join("")}
      </div>
    </div>`;
}

function adjustControls(recipe, result) {
  const a = result.adjustments;
  const seg = (levels, kind, current, label) => `
    <div class="segmented adj" role="group" aria-label="${label}">
      ${levels.map((lv) => `<button data-action="adjust" data-kind="${kind}" data-id="${esc(recipe.id)}" data-value="${lv.id}" aria-pressed="${current === lv.id}">${lv.label}</button>`).join("")}
    </div>`;
  const notes = noEffectNotes(result);
  const isAdjusted = result.changes.length > 0;
  return `
    <div class="adj-controls">
      ${seg(INTENSITY_LEVELS, "intensity", a.intensity, "Intensidad")}
      ${seg(BALANCE_LEVELS, "balance", a.balance, "Dulce o seco")}
    </div>
    <p class="small ${isAdjusted ? "st-low" : "muted"}">${isAdjusted ? `Spec ajustado (${result.changes.length} ${result.changes.length === 1 ? "cambio" : "cambios"} sobre el original)` : "Spec original"}${notes.length ? ` · ${notes.join(" ")}` : ""}</p>`;
}

// Estado efímero del Modo Barra (no se persiste): receta, checklist y sesión en curso.
function barSession(recipeId) {
  if (app.ui.bar?.recipeId !== recipeId) app.ui.bar = { recipeId, checked: [], step: 0, how: false, rating: 0, notes: "" };
  return app.ui.bar;
}

const timer = new Timer({
  onTick: (snap) => {
    const d = document.getElementById("timer-display");
    if (d) d.textContent = snap.label;
    const b = document.getElementById("timer-toggle");
    if (b) b.textContent = snap.running ? "Pausar" : "Iniciar";
  },
  onDone: () => {
    toast("Tiempo cumplido.");
    try { navigator.vibrate?.([200, 100, 200]); } catch { /* sin vibración */ }
    beep();
  }
});

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
    osc.onended = () => ctx.close();
  } catch { /* sin audio */ }
}

// Mantener la pantalla encendida en Modo Barra cuando el navegador lo permite.
let wakeLock = null;
async function setWakeLock(on) {
  try {
    if (on && !wakeLock && "wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    } else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch { wakeLock = null; }
}

function defaults() {
  return { ...emptyState(), inventory: initialInventory(INGREDIENTS), userState: clone(DEMO_USER_STATE) };
}

// Catálogo más lo que creó el usuario, con sus índices. Se rearma solo si cambian las listas del usuario
// (otra lista u otro largo) o al elegir otra spec: rearmarlo por cada nombre de ingrediente frenaba la app con catálogos grandes.
// Las listas son de solo lectura: quien quiera ordenarlas, que las copie.
let indexCache = null;
function catalogIndex() {
  const { customIngredients = [], recipes = [], userState } = app.state;
  const key = [customIngredients, customIngredients.length, recipes, recipes.length, userState];
  if (!indexCache || key.some((v, i) => v !== indexCache.key[i])) {
    const allIng = [...INGREDIENTS, ...customIngredients];
    const almanac = RECIPES.map((r) => applySpec(r, userState[r.id]?.specId));
    // Si alguien ya guardó desde el Laboratorio una receta con el mismo id que una de la casa, vale la suya.
    const taken = new Set(recipes.map((r) => r.id));
    const own = [...RECETAS_PROPIAS.filter((r) => !taken.has(r.id)), ...recipes];
    const allRec = [...almanac, ...own];
    indexCache = { key, ingredients: allIng, ingredientsById: indexById(allIng), recipes: allRec, recipesById: indexById(allRec), almanac, own };
  }
  return indexCache;
}
const allIngredients = () => catalogIndex().ingredients;
const ingredientsById = () => catalogIndex().ingredientsById;
const allRecipes = () => catalogIndex().recipes;
const recipesById = () => catalogIndex().recipesById;
// D36: el almanaque (con fuente) y las recetas propias se listan aparte; las sugerencias, las familias y las noches usan todas.
const almanacRecipes = () => catalogIndex().almanac;
const ownRecipes = () => catalogIndex().own;
// El buscador se arma la primera vez que se usa y se rehace solo si cambia el catálogo.
const finder = () => {
  const c = catalogIndex();
  return (c.finder ??= createSearch({ recipes: c.recipes, ingredients: c.ingredients, collectionsById, tagNames: TAG_NAMES, baseNames: BASE_LABELS, synonyms: SYNONYMS }));
};
const isOwn = (recipe) => recipe.source === "personal";
function userEntry(recipeId) {
  return app.state.userState[recipeId] ?? { favorite: false, rating: 0, status: "pending", notes: "" };
}
function ingredientName(id) {
  return ingredientsById()[id]?.name ?? id;
}

function persist() {
  const r = saveState(app.state);
  app.storageMode = r.mode;
  if (!r.ok) toast(r.error);
}

function updateUser(recipeId, patch) {
  app.state.userState[recipeId] = { ...userEntry(recipeId), ...patch };
  persist();
}

// ───────── HELPERS DE VISTA ─────────

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.textContent = ""; }, 3500);
}

// Cuánto queda, como una botella que se llena (N5). Lo fresco y las latas usan palabras: no hay media lima.
const BOTTLE_FILL = { available: 13, half: 7, low: 2.6, empty: 0 };
function bottleIcon(level) {
  const h = BOTTLE_FILL[level] ?? 0;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M8 ${21 - h}h8v${h}H8z"/><path class="line" d="M10 2.5h4V7l2.5 2.6V20a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 20V9.6L10 7z"/>${level === "empty" ? `<path class="line" d="M4 20.5 20 5"/>` : ""}</svg>`;
}
function levelControl(id) {
  const ing = ingredientsById()[id];
  const status = app.state.inventory[id]?.status ?? "out";
  const levels = levelsFor(ing);
  const bottle = levels.length === 4;
  return `<div class="${bottle ? "levels" : "segmented levels-text"}" role="group" aria-label="Cuánto queda de ${esc(ing?.name ?? id)}">
    ${levels.map((l) => `<button data-action="inv" data-id="${esc(id)}" data-status="${l.id}" aria-pressed="${status === l.id}"${bottle ? ` aria-label="${l.label}" title="${l.label}"` : ""}>${bottle ? bottleIcon(l.id) : l.label}</button>`).join("")}
  </div>`;
}
const addButton = (id, label = "Agregar a mi barra") => `<button class="btn small-btn" data-action="inv" data-id="${esc(id)}" data-status="available">${label}</button>`;
const statusClass = (status) => (status === "low" ? "st-low" : status === "empty" ? "st-miss" : "muted");

const STAR_ICON = (filled) => `<svg viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>`;

function availabilityText(ev) {
  if (ev.canMake && ev.usesSubstitutes) {
    return `<span class="st-sub">● Con sustitución: ${ev.substitutions.map((s) => `${esc(ingredientName(s.to))} por ${esc(ingredientName(s.from))}`).join(", ")}</span>`;
  }
  if (ev.canMake) {
    const low = ev.lowStock.length ? ` <span class="st-low">(queda poco: ${ev.lowStock.map((id) => esc(ingredientName(id))).join(", ")})</span>` : "";
    return `<span class="st-ok">● Puedes prepararlo</span>${low}`;
  }
  return `<span class="st-miss">● Falta: ${ev.missingIngredients.map((id) => esc(ingredientName(id))).join(", ")}</span>`;
}

// Ilustraciones (spec §37). Recetas sin imagen (personales, Laboratorio) y archivos que no cargan usan la genérica.
const GENERIC_IMAGE = {
  src: "assets/cocktails/_generica.webp",
  thumb: "assets/cocktails/_generica-256.webp",
  alt: "Ilustración genérica de una copa vacía"
};

function imageOf(recipe) {
  const img = recipe?.image;
  if (!img?.src) return GENERIC_IMAGE;
  return { ...GENERIC_IMAGE, ...img, thumb: img.thumb ?? img.src };
}

// Miniatura de tarjeta: alt vacío porque el nombre de la receta ya está al lado.
function thumbHtml(recipe) {
  return `<img class="thumb" src="${esc(imageOf(recipe).thumb)}" width="56" height="56" alt="" loading="lazy" decoding="async" data-fallback="${GENERIC_IMAGE.thumb}">`;
}

function recipeCard(recipe, ev, { badge = true, why = "" } = {}) {
  const u = userEntry(recipe.id);
  return `
    <a class="card recipe-card has-thumb" href="#/receta/${esc(recipe.id)}">
      ${thumbHtml(recipe)}
      <span class="title">${esc(recipe.name)}${u.favorite ? ` <span class="st-low" aria-label="Favorito">★</span>` : ""}</span>
      ${badge ? `<span class="badge">${esc(SOURCE_LABELS[recipe.source] ?? recipe.source)}</span>` : ""}
      <span class="meta">${esc(recipe.family ?? "")} · ${esc(baseLabel(recipe.baseSpirit))}${u.status === "tested" ? " · Probado" : ""}${u.rating ? ` · ${"★".repeat(u.rating)}` : ""}</span>
      ${why ? `<span class="meta">${esc(why)}</span>` : ""}
      <span class="avail">${availabilityText(ev)}</span>
    </a>`;
}

function storageBanner() {
  return app.storageMode === "memory"
    ? `<p class="banner" role="alert">El navegador no permite guardar datos (¿modo privado?). Los cambios se perderán al cerrar; exporta un respaldo antes de salir.</p>`
    : "";
}

// ───────── VISTAS ─────────

// ───────── MI PALADAR (N6) ─────────

const TASTE_WORDS = {
  "spirit-forward": "lo fuerte", sour: "lo ácido", highball: "los tragos largos", fizz: "los fizz", "low-abv": "lo suave", "ultra-dry": "lo muy seco", dry: "lo seco",
  bitter: "lo amargo", herbal: "lo herbal", citrus: "lo cítrico", sweet: "lo dulce", fruity: "lo frutal", spiced: "lo especiado", sparkling: "las burbujas"
};
const traitText = ({ kind, key }) => (kind === "tag" ? TASTE_WORDS[key] ?? TAG_NAMES[key] ?? key : kind === "family" ? `la familia ${key}` : kind === "base" ? `la base ${baseLabel(key)}` : ingredientName(key));
const reasonText = (reasons) => (reasons.length ? `Por ${reasons.map(traitText).join(" y ")}` : "");
const tasteSignals = () => ({ userState: app.state.userState, history: app.state.history, quick: app.state.preferences.tastes ?? {} });
const palate = () => readPalate(allRecipes(), tasteSignals());

function probesHtml() {
  const quick = app.state.preferences.tastes ?? {};
  const options = [[1, "Me gusta"], [0, "Regular"], [-1, "No"]];
  return TASTE_PROBES.map((id) => recipesById()[id]).filter((r) => r && !["rating", "favorite"].includes(opinionOf(r.id, tasteSignals())?.source)).map((r) => `
    <div class="taste-row">
      <img src="${esc(imageOf(r).thumb)}" width="44" height="44" alt="" loading="lazy" decoding="async" data-fallback="${GENERIC_IMAGE.thumb}">
      <span class="name"><b>${esc(r.name)}</b><span class="muted small">${esc(describe(r))}</span></span>
      <div class="segmented taste" role="group" aria-label="${esc(r.name)}">
        ${options.map(([v, label]) => `<button data-action="taste" data-id="${esc(r.id)}" data-value="${v}" aria-pressed="${quick[r.id] === v}">${label}</button>`).join("")}
      </div>
    </div>`).join("");
}

// #/paladar: qué se aprendió, qué probar con eso y las preguntas rápidas para partir sin calificaciones.
function viewPalate() {
  const p = palate();
  const evs = Object.fromEntries(evaluateAll(allRecipes(), app.state.inventory, ingredientsById()).map((e) => [e.recipeId, e]));
  const { now, almost } = palateSuggestions(allRecipes(), p, evs, tasteSignals());
  const cards = (list) => `<div class="recipe-grid">${list.map((x) => recipeCard(x.recipe, evs[x.recipe.id], { why: reasonText(x.reasons) })).join("")}</div>`;
  const traits = (list, verb, count) => list.slice(0, 5).map((t) => `<li><span>${esc(traitText(t).replace(/^./, (c) => c.toUpperCase()))}</span><span class="muted small">${verb} ${count(t)} de ${t.total}</span></li>`).join("");
  const missing = MIN_OPINIONS - p.opinions;
  return `
    ${storageBanner()}
    <p><a href="#/">← Inicio</a></p>
    <h2>Mi paladar</h2>
    ${p.ready ? `
    <p class="muted small">Aprendido de ${p.opinions} tragos que calificaste, marcaste como favoritos o respondiste aquí.</p>
    ${p.likes.length || p.dislikes.length ? `<div class="card">
      ${p.likes.length ? `<h3 style="margin-top:0">Te inclinas por</h3><ul class="taste-list">${traits(p.likes, "te gustó en", (t) => t.liked)}</ul>` : ""}
      ${p.dislikes.length ? `<h3${p.likes.length ? "" : ' style="margin-top:0"'}>No te convence</h3><ul class="taste-list">${traits(p.dislikes, "no te gustó en", (t) => t.disliked)}</ul>` : ""}
    </div>` : `<p class="muted">Todavía no hay un patrón claro: responde algunos clásicos más.</p>`}
    ${now.length ? `<h3>Para probar con tu barra</h3>${cards(now)}` : ""}
    ${almost.length ? `<h3>Te falta un ingrediente</h3>${cards(almost)}` : ""}
    <details id="taste-more" class="card section-gap"><summary>Responder más clásicos</summary>${probesHtml()}</details>`
    : `<p>¿Qué te parecen estos clásicos? Responde solo los que has probado. ${missing === 1 ? "Con una respuesta más" : `Con ${missing} respuestas${p.opinions ? " más" : ""}`} aparecen las sugerencias.</p>
    <div class="card">${probesHtml()}</div>`}
  `;
}

function viewHome() {
  const evs = evaluateAll(allRecipes(), app.state.inventory, ingredientsById());
  const byId = recipesById();
  const inAlmanac = evs.filter((e) => !isOwn(byId[e.recipeId]));
  const now = filterByAvailability(inAlmanac, "now");
  const one = filterByAvailability(inAlmanac, "missing1");
  const ownNow = filterByAvailability(evs, "now").length - now.length;
  const favs = allRecipes().filter((r) => userEntry(r.id).favorite);
  const pending = allRecipes().filter((r) => userEntry(r.id).status !== "tested");
  const availableIngredients = Object.keys(app.state.inventory).filter((id) => !ALWAYS_THERE.has(id) && isAvailable(app.state.inventory, id)).length;
  const evById = Object.fromEntries(evs.map((e) => [e.recipeId, e]));
  const taste = palate();
  const today = whatToDrink({
    recipes: allRecipes(), inventory: app.state.inventory, ingredientsById: ingredientsById(),
    userState: app.state.userState, history: app.state.history, profile: app.ui.todayProfile,
    seed: daySeed(new Date(), app.ui.todayOffset), exclude: app.ui.todaySeen,
    affinity: taste.ready ? taste.score : null
  });
  app.ui.todayShown = today.map((x) => x.recipe.id);
  const newToTry = allRecipes().filter((r) => userEntry(r.id).status !== "tested" && evById[r.id]?.canMake).slice(0, 3);
  const topBuy = shoppingSuggestions(allRecipes(), app.state.inventory, ingredientsById(), allIngredients().map((i) => i.id)).find((x) => x.unlocks.length);
  const todayTags = ["spirit-forward", "sour", "highball", "low-abv", "bitter", "citrus", "dry", "sweet"];
  return `
    ${storageBanner()}
    <h2 class="visually-hidden">Inicio</h2>

    <section class="card today" aria-labelledby="today-title">
      <h3 id="today-title" style="margin-top:0">¿Qué tomo hoy?</h3>
      <div class="chips" role="group" aria-label="Perfil de hoy">
        ${todayTags.map((t) => `<button class="chip" data-action="today-tag" data-value="${t}" aria-pressed="${app.ui.todayProfile.includes(t)}">${esc(TAG_NAMES[t])}</button>`).join("")}
      </div>
      ${today.length
        ? `<ol class="today-list">${today.map((x) => `<li><a href="#/receta/${esc(x.recipe.id)}">${esc(x.recipe.name)}</a>${x.reasons.length ? ` <span class="muted small">${esc(x.reasons.join(" · "))}</span>` : ""}</li>`).join("")}</ol>`
        : `<p class="muted small">${app.ui.todaySeen.length ? "Ya viste todas las opciones disponibles." : "Nada disponible con ese perfil. Quita un filtro o revisa tu barra."}</p>`}
      <div class="btn-row">
        <button class="btn" data-action="today-next"${today.length ? "" : " disabled"}>Otra sugerencia</button>
        ${app.ui.todaySeen.length ? `<button class="btn" data-action="today-reset">Volver a empezar</button>` : ""}
        <a class="btn" href="#/paladar">Mi paladar</a>
      </div>
    </section>
    <div class="stats">
      <a class="stat" href="#/inventario"><div class="n">${availableIngredients}</div><div class="l">Ingredientes en tu barra</div></a>
      <a class="stat" href="#/recetas?f=now"><div class="n">${now.length}</div><div class="l">Cócteles disponibles ahora</div></a>
      <a class="stat" href="#/recetas?f=missing1"><div class="n">${one.length}</div><div class="l">A 1 ingrediente</div></a>
      <div class="stat"><div class="n">${pending.length}</div><div class="l">Por probar</div></div>
      <div class="stat"><div class="n">${favs.length}</div><div class="l">Favoritos</div></div>
    </div>

    <a class="card night-entry" href="#/noche">
      <span class="title">Noche en casa</span>
      <span class="muted small">${nextNight() ? `Próxima: ${esc(nextNight().name)}${nextNight().date ? `, ${esc(fmtDay(nextNight().date).toLowerCase())}` : ""}` : "Arma una carta corta para tus invitados, con compras y preparación previa."}</span>
    </a>

    <a class="card night-entry" href="#/mias">
      <span class="title">Mis recetas</span>
      <span class="muted small">${ownRecipes().length} tragos propios, ${ownNow === 1 ? "1 sale" : `${ownNow} salen`} con tu barra.</span>
    </a>

    <h3>Tus favoritos</h3>
    ${favs.length ? `<div class="recipe-grid">${favs.map((r) => recipeCard(r, evById[r.id])).join("")}</div>` : `<p class="muted">Marca recetas con ★ para verlas aquí.</p>`}

    <h3>Últimas preparaciones</h3>
    ${app.state.history.length ? historyBlock(recentHistory(app.state.history, 5), null) : `<p class="muted">Registra lo que preparas desde el Modo Barra.</p>`}

    <h3>Te falta poco</h3>
    ${one.length ? `<div class="recipe-grid">${one.slice(0, HOME_LIMIT).map((e) => recipeCard(byId[e.recipeId], e)).join("")}</div>${one.length > HOME_LIMIT ? `<p><a href="#/recetas?f=missing1">Ver las ${one.length}</a></p>` : ""}` : `<p class="muted">Ninguna receta está a un solo ingrediente.</p>`}

    <h3>Nuevos para probar</h3>
    ${newToTry.length ? `<div class="recipe-grid">${newToTry.map((r) => recipeCard(r, evById[r.id])).join("")}</div>` : `<p class="muted">Ya probaste todo lo que puedes preparar hoy.</p>`}

    <h3>Ingrediente que más recetas desbloquea</h3>
    ${topBuy
      ? `<a class="card recipe-card" href="#/comprar"><span class="title">${esc(ingredientName(topBuy.ingredientId))}</span><span class="badge house">+${topBuy.unlocks.length}</span><span class="meta">${esc(topBuy.unlocks.map((id) => byId[id]?.name ?? id).join(", "))}</span></a>`
      : `<p class="muted">Ningún ingrediente suelto desbloquea recetas nuevas. <a href="#/comprar">Ver compras</a></p>`}
  `;
}

const sourceTabs = (current) => `
    <nav class="segmented tabs" aria-label="Recetario">
      ${[["#/recetas", "almanac", "Almanaque", almanacRecipes()], ["#/mias", "own", "Mis recetas", ownRecipes()]].map(([href, id, label, list]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ""}>${label} <span class="small">${list.length}</span></a>`).join("")}
    </nav>`;

// #/mias: creaciones de la casa, versiones propias de clásicos y lo guardado desde el Laboratorio.
function viewOwn() {
  const evs = Object.fromEntries(evaluateAll(ownRecipes(), app.state.inventory, ingredientsById()).map((e) => [e.recipeId, e]));
  const saved = new Set(app.state.recipes.map((r) => r.id));
  const rows = [...ownRecipes()].sort((a, b) => evs[a.id].missingCount - evs[b.id].missingCount || a.name.localeCompare(b.name, "es"));
  const groups = [
    ["Creaciones", "", rows.filter((r) => !saved.has(r.id) && !r.versionOf)],
    ["Versiones de clásicos", "Clásicos del almanaque, a la manera de la casa.", rows.filter((r) => !saved.has(r.id) && r.versionOf)],
    ["Del Laboratorio", "", rows.filter((r) => saved.has(r.id))]
  ].filter(([, , list]) => list.length);
  return `
    ${storageBanner()}
    <h2>Recetas</h2>
    ${sourceTabs("own")}
    ${groups.map(([title, hint, list]) => `<h3>${title}</h3>${hint ? `<p class="muted small">${hint}</p>` : ""}
    <div class="recipe-grid">${list.map((r) => recipeCard(r, evs[r.id], { badge: false })).join("")}</div>`).join("")}
    <a class="btn wide" href="#/lab">Crear otra en el Laboratorio</a>
  `;
}

// Sugerencias mientras se escribe: recetas (también las propias), ingredientes y avisos de lo que se entendió.
const SUGGEST_FROM = 2;
function suggestionsHtml() {
  const q = app.ui.query.trim();
  if (!app.ui.suggest || q.length < SUGGEST_FROM) return "";
  const { hits, fixes, partial } = finder().search(q);
  const ings = finder().searchIngredients(q).slice(0, 3);
  const byName = hits.length && ["name", "nameOther", "nick"].includes(hits[0].field);
  const recipeRow = ({ recipe, why }) => {
    const ev = evaluateRecipe(recipe, app.state.inventory, ingredientsById());
    const state = ev.canMake ? ev.usesSubstitutes ? ["st-sub", "Con sustitución"] : ["st-ok", "Sale con tu barra"] : ["muted", ev.missingCount === 1 ? "Te falta 1" : `Te faltan ${ev.missingCount}`];
    return `<li><a href="#/receta/${esc(recipe.id)}">
      <img src="${esc(imageOf(recipe).thumb)}" width="40" height="40" alt="" decoding="async" data-fallback="${GENERIC_IMAGE.thumb}">
      <span><b>${esc(recipe.name)}</b><span class="muted small">${esc(why ?? [isOwn(recipe) ? SOURCE_LABELS.personal : "", recipe.family, baseLabel(recipe.baseSpirit)].filter(Boolean).join(", "))}</span></span>
      <span class="small ${state[0]}">${state[1]}</span></a></li>`;
  };
  const ingredientRow = (i) => {
    const n = allRecipes().filter((r) => r.ingredients.some((l) => l.ingredientId === i.id)).length;
    return `<li><a href="#/ingrediente/${esc(i.id)}"><span class="sug-icon" aria-hidden="true">${bottleIcon(app.state.inventory[i.id]?.status)}</span>
      <span><b>${esc(i.name)}</b><span class="muted small">Ingrediente, ${n} ${n === 1 ? "receta" : "recetas"}</span></span></a></li>`;
  };
  const recipeRows = hits.slice(0, 5).map(recipeRow);
  const ingredientRows = ings.map(ingredientRow);
  // El teclado tapa media pantalla: el ingrediente más cercano va tercero, no al final.
  const rows = byName ? [...recipeRows.slice(0, 2), ...ingredientRows.slice(0, 1), ...recipeRows.slice(2), ...ingredientRows.slice(1)] : [...ingredientRows, ...recipeRows];
  if (!hits.length && !ings.length) return `<p class="muted small sug-note">Nada parecido a “${esc(q)}”. Prueba con un ingrediente, una familia o el nombre en otro idioma.</p>`;
  return `
    ${fixes.length ? `<p class="small sug-note">Buscando ${fixes.map((f) => `“${esc(f.to)}”`).join(" y ")}</p>` : ""}
    ${partial && hits.length ? `<p class="small sug-note">Nada calza con todo. Esto es lo más cercano:</p>` : ""}
    <ul>${rows.join("")}</ul>
    ${hits.length > 5 ? `<button class="btn plain-btn" data-action="sug-close">Ver las ${hits.length} recetas</button>` : ""}`;
}

function viewRecipes(params) {
  const prefs = app.state.preferences;
  if (params.get("f")) prefs.availabilityFilter = params.get("f");
  const allTags = [...PROFILE_TAGS.structure, { id: "stirred", name: "Stirred" }, { id: "shaken", name: "Shaken" }, ...PROFILE_TAGS.flavor];
  const activeTags = prefs.profileFilter.length;
  return `
    ${storageBanner()}
    <h2>Recetas</h2>
    ${sourceTabs("almanac")}
    <div class="toolbar">
      <label class="visually-hidden" for="q">Buscar recetas</label>
      <input id="q" class="search" type="search" placeholder="Nombre, ingrediente, familia, idioma que quieras…" value="${esc(app.ui.query)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" data-action="search">
      <div id="suggestions" class="suggestions" aria-live="polite">${suggestionsHtml()}</div>
      <div class="chips" role="group" aria-label="Disponibilidad">
        ${AVAIL_FILTERS.map((f) => `<button class="chip" data-action="avail" data-value="${f.id}" aria-pressed="${prefs.availabilityFilter === f.id}">${f.label}</button>`).join("")}
      </div>
      <details class="filters"${activeTags ? " open" : ""}>
        <summary>Perfil${activeTags ? ` (${activeTags})` : ""}</summary>
        <div class="chips" role="group" aria-label="Perfil">
          ${allTags.map((t) => `<button class="chip" data-action="tag" data-value="${t.id}" aria-pressed="${prefs.profileFilter.includes(t.id)}">${esc(t.name)}</button>`).join("")}
        </div>
      </details>
    </div>
    <p><a href="#/familias">Explorar por familias</a></p>
    <div id="recipe-results">${recipeResults()}</div>
  `;
}

// Se redibuja solo al escribir, sin tocar el campo de búsqueda: rehacerlo en cada tecla corta los acentos y esconde el teclado.
function recipeResults() {
  const prefs = app.state.preferences;
  const { hits, partial, active } = finder().search(app.ui.query);
  const rank = Object.fromEntries(hits.map((h, k) => [h.recipe.id, k]));
  const found = hits.map((h) => h.recipe);
  const ownHits = active ? found.filter(isOwn) : [];
  const list = filterByProfile(found.filter((r) => !isOwn(r)), prefs.profileFilter);
  const evs = evaluateAll(list, app.state.inventory, ingredientsById());
  const evById = Object.fromEntries(evs.map((e) => [e.recipeId, e]));
  // Con una búsqueda manda el parecido; sin ella, lo que está más cerca de salir con la barra.
  const shown = filterByAvailability(evs, prefs.availabilityFilter)
    .map((e) => recipesById()[e.recipeId])
    .sort((a, b) => (active ? rank[a.id] - rank[b.id] : evById[a.id].missingCount - evById[b.id].missingCount || a.name.localeCompare(b.name, "es")));
  const visible = shown.slice(0, app.ui.recipeLimit);
  const hidden = active ? found.filter((r) => !isOwn(r)).length - shown.length : 0;
  return `
    <p class="muted small">${shown.length} de ${almanacRecipes().length} recetas${partial && shown.length ? ". Nada calza con todo; esto es lo más cercano" : ""}</p>
    ${ownHits.length ? `<p class="small">También en Mis recetas: ${ownHits.slice(0, 4).map((r) => `<a href="#/receta/${esc(r.id)}">${esc(r.name)}</a>`).join(", ")}${ownHits.length > 4 ? ` y <a href="#/mias">${ownHits.length - 4} más</a>` : ""}.</p>` : ""}
    <div class="recipe-grid">
      ${shown.length ? visible.map((r) => recipeCard(r, evById[r.id])).join("") : `<p class="empty">Sin resultados con estos filtros.</p>`}
    </div>
    ${hidden > 0 && shown.length < 5 ? `<p><button class="btn wide" data-action="show-hidden">Ver ${hidden} más que tus filtros esconden</button></p>` : ""}
    ${shown.length > visible.length ? `<p><button class="btn" data-action="more-recipes" style="width:100%">Mostrar más (quedan ${shown.length - visible.length})</button></p>` : ""}
  `;
}

function viewRecipe(id) {
  const recipe = recipesById()[id];
  if (!recipe) return `<p class="empty">No existe la receta “${esc(id)}”. <a href="#/recetas">Volver a recetas</a></p>`;
  const prefs = app.state.preferences;
  const u = userEntry(recipe.id);
  const ev = evaluateRecipe(recipe, app.state.inventory, ingredientsById());
  const lineById = Object.fromEntries(ev.lines.map((l, i) => [i, l]));
  const adj = adjusted(recipe, ev);
  const scaled = scaleRecipe(adj.recipe, prefs.servings, prefs.unit);
  const abvEst = estimateAbv(adj.recipe, ingredientsById());
  const cost = estimateCost(adj.recipe, app.state.inventory);
  const statusIcon = (l) => {
    if (l.match === MATCH.MISSING) return `<span class="st-miss" aria-label="Falta">✗</span>`;
    if (l.match === MATCH.SUBSTITUTE) return `<span class="st-sub" aria-label="Sustitución">⇄</span>`;
    if (l.low) return `<span class="st-low" aria-label="Queda poco">◐</span>`;
    return `<span class="st-ok" aria-label="Disponible">✓</span>`;
  };
  const ingRows = scaled.lines.map((l, i) => {
    const m = lineById[i];
    const notes = [
      l.top ? "Completar el vaso" : "",
      l.optional ? "Opcional" : "",
      l.note ?? "",
      l.replacedFrom
        ? `En vez de ${formatAmount(practicalAmount(l.replacedFrom.amount * scaled.servings, l.replacedFrom.unit, prefs.unit))} de ${ingredientName(l.replacedFrom.ingredientId)}${l.alternativeNote ? ` (${l.alternativeNote})` : ""}`
        : m.match === MATCH.SUBSTITUTE ? `Usarás ${ingredientName(m.usedId)}${m.substituteNote ? ` (${m.substituteNote})` : ""}` : "",
      l.scaled.approx ? `Exacto: ${formatAmount({ amount: Math.round(l.scaled.exact * 100) / 100, unit: l.scaled.unit }, { fractions: false })}` : "",
      l.originalAmount != null ? `Original: ${formatAmount(practicalAmount(l.originalAmount * scaled.servings, l.unit, prefs.unit))}` : ""
    ].filter(Boolean);
    return `<li${l.originalAmount != null ? ' class="changed"' : ""}>
      <span class="amt">${l.scaled.approx ? "≈ " : ""}${esc(formatAmount(l.scaled))}</span>
      <a class="plain" href="#/ingrediente/${esc(l.ingredientId)}">${esc(ingredientName(l.ingredientId))}</a>
      ${statusIcon(m)}
      ${notes.length ? `<span class="note">${esc(notes.join(" · "))}</span>` : ""}
    </li>`;
  }).join("");
  const ice = recipe.ice ?? {};
  const iceText = [ICE_LABELS[ice.serve] ?? ice.serve, ice.chilledGlass ? "copa helada" : "", ice.warmGlass ? "vaso precalentado" : "", ice.dryShake ? (ice.dryShakeLast ? "dry shake al final" : "dry shake previo") : ""].filter(Boolean).join(", ");
  const parent = recipe.parentId ? recipesById()[recipe.parentId] : null;

  return `
    ${storageBanner()}
    <p><a href="${isOwn(recipe) ? "#/mias" : "#/recetas"}">← ${isOwn(recipe) ? "Mis recetas" : "Recetas"}</a></p>
    <img class="recipe-hero" src="${esc(imageOf(recipe).src)}" width="512" height="512" alt="${esc(imageOf(recipe).alt)}" decoding="async" data-fallback="${GENERIC_IMAGE.src}">
    <div class="recipe-head">
      <h2>${esc(recipe.name)}</h2>
      <button class="icon-btn" data-action="fav" data-id="${esc(recipe.id)}" aria-pressed="${u.favorite}" aria-label="${u.favorite ? "Quitar de favoritos" : "Marcar como favorito"}">${STAR_ICON(u.favorite)}</button>
    </div>
    <div class="chips" style="margin-bottom:8px">
      <span class="badge">${esc(SOURCE_LABELS[recipe.source] ?? recipe.source)}</span>
      ${recipe.family ? `<span class="badge">${esc(recipe.family)}</span>` : ""}
      ${recipe.baseSpirit ? `<span class="badge">${esc(baseLabel(recipe.baseSpirit))}</span>` : ""}
      <span class="badge">Dificultad ${esc(recipe.difficulty ?? "–")}/3</span>
      ${recipe.profile.map((t) => TAG_NAMES[t] ?? t).filter((name) => name !== recipe.family).map((name) => `<span class="badge">${esc(name)}</span>`).join("")}
    </div>
    <p class="small">${availabilityText(ev)}</p>

    <h3>Ingredientes</h3>
    ${specPicker(recipe)}
    <div class="toolbar-row" style="margin-bottom:8px">
      <div class="segmented" role="group" aria-label="Unidad">
        ${["ml", "oz"].map((un) => `<button data-action="unit" data-value="${un}" aria-pressed="${prefs.unit === un}">${un}</button>`).join("")}
      </div>
      <label class="visually-hidden" for="servings">Porciones</label>
      <select id="servings" data-action="servings" style="width:auto">
        ${SERVING_OPTIONS.map((n) => `<option value="${n}"${n === prefs.servings ? " selected" : ""}>${n} ${n === 1 ? "porción" : "porciones"}</option>`).join("")}
      </select>
    </div>
    ${adjustControls(recipe, adj)}
    <div class="card"><ul class="ing-list">${ingRows}</ul></div>
    ${scaled.preparation.text ? `<p class="banner">${esc(scaled.preparation.text)}</p>` : ""}
    <p><a class="btn primary" href="#/barra/${esc(recipe.id)}" style="width:100%">Preparar en Modo Barra</a></p>

    <h3>Preparación</h3>
    <div class="card">
      <dl class="facts">
        <dt>Método</dt><dd>${esc(methodText(recipe))}</dd>
        <dt>Hielo</dt><dd>${esc(iceText || "–")}</dd>
        <dt>Cristalería</dt><dd>${esc(recipe.glass ?? "–")}</dd>
        <dt>Decoración</dt><dd>${esc(recipe.garnish ?? "–")}</dd>
        ${abvEst ? `<dt>ABV estimado</dt><dd>≈ ${String(abvEst.abv).replace(".", ",")} %${abvEst.missingAbv.length ? ` <span class="muted small">(sin graduación: ${esc(abvEst.missingAbv.map(ingredientName).join(", "))})</span>` : ""}</dd>
        <dt>Dilución</dt><dd>${DILUTION_LABELS[dilutionLevel(abvEst.dilution.rate)]}, ≈ ${Math.round(abvEst.dilution.rate * 100)} % de agua${abvEst.dilution.assumed ? " (supuesto)" : ""} · ≈ ${abvEst.volumeMl} ml servido</dd>` : ""}
        ${cost.total != null ? `<dt>Costo</dt><dd>≈ $${cost.total.toLocaleString("es-CL")}${cost.complete ? "" : ` <span class="muted small">(parcial: falta precio de ${esc(cost.missingPrices.map(ingredientName).join(", "))})</span>`}</dd>` : ""}
      </dl>
      <p class="muted small" style="margin:8px 0 0">Estimaciones por porción, no mediciones. Dilución según método: ${esc(DILUTION_SOURCE)}</p>
    </div>

    ${recipe.specNote || recipe.origin || parent || recipe.references?.length ? `
    <h3>Sobre la spec</h3>
    <div class="card small">
      ${recipe.specNote ? `<p>${esc(recipe.specNote)}</p>` : ""}
      ${recipe.origin?.text ? `<p class="muted">Origen: ${esc(recipe.origin.text)}</p>` : ""}
      ${parent ? `<p>${recipe.versionOf === parent.id ? "Versión propia" : "Variación"} de <a href="#/receta/${esc(parent.id)}">${esc(parent.name)}</a>.</p>` : ""}
      ${recipe.references?.length ? `<p class="muted">Referencia: ${recipe.references.map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a>`).join(", ")}</p>` : ""}
    </div>` : ""}

    <h3>Mi registro</h3>
    <div class="card">
      <div class="toolbar-row">
        <span class="muted small">Rating</span>
        <div class="stars" role="group" aria-label="Rating general">
          ${[1, 2, 3, 4, 5].map((n) => `<button class="${n <= u.rating ? "on" : ""}" data-action="rate" data-id="${esc(recipe.id)}" data-value="${n}" aria-label="${n} de 5" aria-pressed="${n === u.rating}">★</button>`).join("")}
        </div>
      </div>
      <div class="toolbar-row" style="margin-top:8px">
        <label class="muted small" for="status">Estado</label>
        <select id="status" data-action="status" data-id="${esc(recipe.id)}" style="width:auto">
          ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}"${u.status === k ? " selected" : ""}>${v}</option>`).join("")}
        </select>
      </div>
      <label class="muted small" for="notes" style="display:block;margin-top:12px">Notas personales</label>
      <textarea id="notes" data-action="notes" data-id="${esc(recipe.id)}" placeholder="Qué ajustarías, con qué marca, a quién le gustó…">${esc(u.notes)}</textarea>
    </div>

    <h3>Si te gusta este cóctel…</h3>
    <div class="recipe-grid">${similarRecipes(recipe, allRecipes(), ingredientsById(), app.state.userState, 4).map((x) => recipeCard(x.recipe, evaluateRecipe(x.recipe, app.state.inventory, ingredientsById()))).join("")}</div>

    <h3>Variantes</h3>
    ${variantsBlock(recipe)}

    <h3>Historial de preparación</h3>
    ${historyBlock(historyForRecipe(app.state.history, recipe.id), sessionRatingAverage(app.state.history, recipe.id))}
  `;
}

function historyBlock(entries, avg) {
  if (!entries.length) return `<p class="muted small">Aún no registras preparaciones. Usa el Modo Barra y registra al terminar.</p>`;
  const rows = entries.map((h) => {
    const date = new Date(h.date).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });
    const subs = h.substitutions.length ? ` · con ${h.substitutions.map((s) => esc(ingredientName(s.to))).join(", ")}` : "";
    const adjLabels = [
      h.adjustments?.intensity && h.adjustments.intensity !== "standard" ? INTENSITY_LEVELS.find((x) => x.id === h.adjustments.intensity)?.label : "",
      h.adjustments?.balance && h.adjustments.balance !== "balance" ? BALANCE_LEVELS.find((x) => x.id === h.adjustments.balance)?.label : ""
    ].filter(Boolean);
    const adjText = adjLabels.length ? ` · ${esc(adjLabels.join(", "))}` : "";
    return `<li class="hist-row">
      <div><a href="#/receta/${esc(h.recipeId)}">${esc(h.recipeName)}</a> <span class="muted small">${date} · ${h.servings} ${h.servings === 1 ? "porción" : "porciones"}${subs}${adjText}</span></div>
      ${h.rating ? `<span class="st-low" aria-label="Rating de la sesión: ${h.rating} de 5">${"★".repeat(h.rating)}</span>` : ""}
      ${h.notes ? `<p class="small">${esc(h.notes)}</p>` : ""}
    </li>`;
  }).join("");
  return `<div class="card">${avg != null ? `<p class="small muted">Promedio de sesiones: ${String(avg).replace(".", ",")} ★ (${entries.length} ${entries.length === 1 ? "preparación" : "preparaciones"})</p>` : ""}<ul class="hist-list">${rows}</ul></div>`;
}

function viewBar(id) {
  const recipe = recipesById()[id];
  if (!recipe) return `<p class="empty">No existe la receta “${esc(id)}”. <a href="#/recetas">Volver a recetas</a></p>`;
  const prefs = app.state.preferences;
  const session = barSession(recipe.id);
  const ev = evaluateRecipe(recipe, app.state.inventory, ingredientsById());
  const adj = adjusted(recipe, ev);
  const scaled = scaleRecipe(adj.recipe, prefs.servings, prefs.unit);
  const isAdjusted = adj.changes.length > 0;
  const ice = recipe.ice ?? {};
  const iceText = [ICE_LABELS[ice.serve] ?? ice.serve, ice.chilledGlass ? "copa helada" : "", ice.warmGlass ? "vaso precalentado" : "", ice.dryShake ? (ice.dryShakeLast ? "dry shake al final" : "dry shake previo") : ""].filter(Boolean).join(", ");
  const lineView = (i) => {
    const l = scaled.lines[i];
    const m = ev.lines[i];
    const name = l.replacedFrom
      ? `${ingredientName(l.ingredientId)} (por ${ingredientName(l.replacedFrom.ingredientId)})`
      : m.match === MATCH.SUBSTITUTE ? `${ingredientName(m.usedId)} (por ${ingredientName(l.ingredientId)})` : ingredientName(l.ingredientId);
    return `<span class="amt">${esc(formatAmount(l.scaled))}</span>
      <span class="name">${esc(name)}${m.match === MATCH.MISSING ? ` <span class="st-miss">(no hay)</span>` : ""}${l.top ? ` <span class="muted">· completar</span>` : ""}${l.optional ? ` <span class="muted">(opcional)</span>` : ""}</span>`;
  };
  const rows = scaled.lines.map((_, i) => `<li><button class="bar-step" data-action="bar-check" data-value="${i}" aria-pressed="${session.checked.includes(i)}">
      ${lineView(i)}
    </button></li>`).join("");
  const snap = timer.snapshot();
  return `
    <div class="bar-top">
      <a class="btn" href="#/receta/${esc(recipe.id)}" aria-label="Salir del Modo Barra">✕ Salir</a>
      <div class="segmented" role="group" aria-label="Unidad">
        ${["ml", "oz"].map((un) => `<button data-action="unit" data-value="${un}" aria-pressed="${prefs.unit === un}">${un}</button>`).join("")}
      </div>
      <label class="visually-hidden" for="servings">Porciones</label>
      <select id="servings" data-action="servings" style="width:auto">
        ${SERVING_OPTIONS.map((n) => `<option value="${n}"${n === prefs.servings ? " selected" : ""}>${n}×</option>`).join("")}
      </select>
    </div>
    <h2 class="bar-title">${esc(recipe.name)}</h2>
    ${isAdjusted ? `<p class="st-low small">Spec ajustado: ${esc([adj.effect.intensity ? INTENSITY_LEVELS.find((x) => x.id === adj.adjustments.intensity).label : "", adj.effect.balance ? BALANCE_LEVELS.find((x) => x.id === adj.adjustments.balance).label : ""].filter(Boolean).join(" · "))}</p>` : ""}
    <div class="segmented adj" role="group" aria-label="Vista del Modo Barra" style="grid-template-columns:1fr 1fr;margin-bottom:12px">
      ${[["list", "Lista"], ["guided", "Paso a paso"]].map(([v, label]) => `<button data-action="bar-view" data-value="${v}" aria-pressed="${prefs.barView === v}">${label}</button>`).join("")}
    </div>
    ${prefs.barView === "guided" ? guidedSteps(recipe, session, lineView) : `<ul class="bar-steps">${rows}</ul>`}
    ${scaled.preparation.text ? `<p class="banner">${esc(scaled.preparation.text)}</p>` : ""}
    <dl class="bar-facts">
      <div><dt>Método</dt><dd>${esc(methodText(recipe))}</dd></div>
      <div><dt>Hielo</dt><dd>${esc(iceText || "–")}</dd></div>
      <div><dt>Vaso</dt><dd>${esc(recipe.glass ?? "–")}</dd></div>
      <div><dt>Garnish</dt><dd>${esc(recipe.garnish ?? "–")}</dd></div>
    </dl>

    <section class="card timer" aria-label="Temporizador">
      <div id="timer-display" class="timer-display" role="timer" aria-live="off">${snap.label}</div>
      <div class="btn-row timer-controls">
        <button class="btn" data-action="timer-add" data-value="15">+15 s</button>
        <button class="btn" data-action="timer-add" data-value="30">+30 s</button>
        <button class="btn" data-action="timer-add" data-value="60">+1 min</button>
        <button class="btn primary" id="timer-toggle" data-action="timer-toggle">${snap.running ? "Pausar" : "Iniciar"}</button>
        <button class="btn" data-action="timer-reset">Reiniciar</button>
      </div>
      <p class="muted small">Sin tiempos predefinidos: elige el que uses para enfriar, reposar o infusionar.</p>
    </section>

    <section class="card" aria-label="Registrar preparación" style="margin-top:12px">
      <div class="toolbar-row">
        <span class="muted small">Rating de esta preparación</span>
        <div class="stars" role="group" aria-label="Rating de esta preparación">
          ${[1, 2, 3, 4, 5].map((n) => `<button class="${n <= session.rating ? "on" : ""}" data-action="session-rate" data-value="${n}" aria-label="${n} de 5" aria-pressed="${n === session.rating}">★</button>`).join("")}
        </div>
      </div>
      <label class="visually-hidden" for="session-notes">Notas de esta preparación</label>
      <textarea id="session-notes" data-action="session-notes" placeholder="Notas de esta preparación (opcional)">${esc(session.notes)}</textarea>
      <details id="bar-levels"><summary>¿Quedó poco de algo?</summary>
        ${[...new Set(ev.lines.map((l) => l.usedId).filter((x) => x && isMine(app.state.inventory, x)))].map((x) => `<div class="inv-row"><span class="name">${esc(ingredientName(x))}</span>${levelControl(x)}</div>`).join("")}
      </details>
      <button class="btn primary" data-action="log" data-id="${esc(recipe.id)}" style="width:100%;margin-top:8px">Registrar preparación</button>
    </section>
  `;
}

// Modo Barra guiado (N1): un paso por pantalla, para leer de lejos y avanzar con un toque.
function guidedSteps(recipe, session, lineView) {
  const steps = buildSteps(recipe);
  const n = Math.min(session.step, steps.length - 1);
  const s = steps[n];
  const last = n === steps.length - 1;
  const technique = techniqueFor(s, recipe);
  return `
    <section class="card guided" aria-live="polite">
      <p class="muted small">Paso ${n + 1} de ${steps.length}</p>
      <h3>${esc(s.title)}</h3>
      ${s.text ? `<p class="guided-text">${esc(s.text)}</p>` : ""}
      ${s.lines.length ? `<ul class="guided-lines">${s.lines.map((i) => `<li>${lineView(i)}</li>`).join("")}</ul>` : ""}
      ${technique ? `<div class="guided-how">
        <button class="btn" data-action="bar-how" aria-expanded="${session.how}">${session.how ? "Ocultar" : "Ver cómo se hace"}</button>
        ${session.how ? techniqueSvg(technique) : ""}
      </div>` : ""}
    </section>
    <div class="btn-row guided-nav">
      <button class="btn" data-action="bar-prev"${n === 0 ? " disabled" : ""}>Atrás</button>
      <button class="btn primary" data-action="bar-next"${last ? " disabled" : ""}>${last ? "Listo, salud" : "Siguiente"}</button>
    </div>
    ${recipe.specNote ? `<p class="muted small">Nota de la spec: ${esc(recipe.specNote)}</p>` : ""}`;
}

// ¿Qué hago con esta botella? (N3)
function viewIngredient(id) {
  const ing = ingredientsById()[id];
  if (!ing) return `<p class="empty">No existe el ingrediente “${esc(id)}”. <a href="#/inventario">Volver a Mi barra</a></p>`;
  const status = app.state.inventory[id]?.status ?? "out";
  const { uses, buyNext, replacedBy, replacedMinor, replaces } = ingredientReport(id, allRecipes(), app.state.inventory, ingredientsById());
  const ready = uses.filter((u) => u.evaluation.canMake);
  const rest = uses.filter((u) => !u.evaluation.canMake);
  const links = (ids) => ids.map((x) => `<a href="#/ingrediente/${esc(x)}">${esc(ingredientName(x))}</a>`).join(", ");
  const cards = (list) => `<div class="recipe-grid">${list.map((u) => recipeCard(u.recipe, u.evaluation)).join("")}</div>`;
  const cond = !isAvailable(app.state.inventory, id) ? "Si lo tuvieras, podrías preparar" : "Puedes preparar";
  return `
    ${storageBanner()}
    <p><a href="#/inventario">← Mi barra</a></p>
    <h2>${esc(ing.name)}</h2>
    ${ing.brands?.length ? `<p class="muted small">Ej.: ${esc(ing.brands.join(", "))}</p>` : ""}
    ${status === "out" ? `<p>${addButton(id)}</p>` : `
    <p class="${statusClass(status)}">${esc(levelLabel(ing, status))}</p>
    <div class="toolbar-row">${levelControl(id)}<button class="btn" data-action="inv" data-id="${esc(id)}" data-status="out">Quitar de mi barra</button></div>`}
    ${uses.length ? `
    <h3>${cond} (${ready.length})</h3>
    ${ready.length ? cards(ready) : `<p class="muted">Todavía nada: a todas las recetas que lo usan les falta algo más.</p>`}
    ${buyNext.length ? `
    <h3>Para aprovecharlo más</h3>
    <ul class="card plain-list">${buyNext.slice(0, 5).map((b) => `<li><a href="#/ingrediente/${esc(b.ingredientId)}">${esc(ingredientName(b.ingredientId))}</a> <span class="muted small">suma ${b.unlocks.length}: ${esc(b.unlocks.map((r) => recipesById()[r]?.name ?? r).join(", "))}</span></li>`).join("")}</ul>` : ""}
    ${rest.length ? `<h3>Otras recetas que lo usan (${rest.length})</h3>${cards(rest)}` : ""}`
    : `<p class="muted">Ninguna receta del almanaque lo usa todavía.</p>`}
    ${replacedBy.length || replacedMinor.length || replaces.length ? `
    <h3>Sustituciones</h3>
    <div class="card small">
      ${replacedBy.length ? `<p>Si no hay, sirve: ${links(replacedBy)}.</p>` : ""}
      ${replacedMinor.length ? `<p>Si no es la base del trago, sirve: ${links(replacedMinor)}.</p>` : ""}
      ${replaces.length ? `<p>Puede reemplazar a: ${links(replaces)}.</p>` : ""}
    </div>` : ""}
  `;
}

function viewInventory() {
  const inv = app.state.inventory;
  const q = app.ui.invQuery.trim();
  const matches = q ? new Set(finder().searchIngredients(q).map((i) => i.id)) : null;
  const found = (i) => !matches || matches.has(i.id);
  const label = (i) => `<a class="plain" href="#/ingrediente/${esc(i.id)}">${esc(i.name)}</a>${i.brands?.length ? ` <span class="muted small">Ej.: ${esc(i.brands.join(", "))}</span>` : ""}`;
  const row = (i) => {
    const it = inv[i.id] ?? {};
    return `<div class="inv-row">
        <span class="name">${label(i)}<br><span class="small ${statusClass(it.status)}">${esc(levelLabel(i, it.status))}</span></span>
        ${levelControl(i.id)}
        ${app.ui.showPrices ? `<div class="inv-price">
          <label>Precio $ <input type="text" inputmode="numeric" value="${it.price ?? ""}" data-action="inv-price" data-id="${esc(i.id)}" data-field="price" aria-label="Precio de ${esc(i.name)} en pesos"></label>
          <label>Contenido ml <input type="text" inputmode="numeric" value="${it.sizeMl ?? ""}" data-action="inv-price" data-id="${esc(i.id)}" data-field="sizeMl" aria-label="Contenido de ${esc(i.name)} en ml"></label>
        </div>` : ""}
      </div>`;
  };
  const byCategory = (list, draw) => INGREDIENT_CATEGORIES.map((cat) => {
    const items = list.filter((i) => i.category === cat.id);
    return items.length ? `<h3>${esc(cat.name)}</h3><div class="card">${items.map(draw).join("")}</div>` : "";
  }).join("");
  const listed = allIngredients().filter((i) => !ALWAYS_THERE.has(i.id));
  const mine = listed.filter((i) => isMine(inv, i.id) && found(i));
  const others = listed.filter((i) => !isMine(inv, i.id) && found(i));
  const restock = shoppingList(inv, app.state.shopping).length;
  const count = listed.filter((i) => isAvailable(inv, i.id)).length;
  return `
    ${storageBanner()}
    <h2>Mi barra</h2>
    <div class="btn-row" style="margin-bottom:8px">
      <a class="btn primary" href="#/comprar">Lista de compras${restock ? ` (${restock})` : ""}</a>
      <button class="btn" data-action="toggle-prices" aria-pressed="${app.ui.showPrices}">${app.ui.showPrices ? "Ocultar precios" : "Precios (opcional)"}</button>
    </div>
    ${app.ui.showPrices ? `<p class="small muted">Precio del envase y su contenido en ml. Para frescos, anota cuánto jugo rinde lo que compras (por ejemplo, el rendimiento en ml de 1 kg de limones). Se usa para el costo por cóctel y para ordenar las compras.</p>` : ""}
    <input id="q" class="search" type="search" placeholder="Buscar un ingrediente" value="${esc(app.ui.invQuery)}" data-action="inv-search" aria-label="Buscar un ingrediente" autocomplete="off">
    <p class="muted small">${count} disponibles. Marca a ojo cuánto queda: lo que está por acabarse o se acabó entra solo a la lista de compras.</p>
    ${mine.length ? byCategory(mine, row) : `<p class="muted">${q ? "Nada de tu barra coincide." : "Tu barra está vacía. Agrega lo que tienes desde la lista de abajo."}</p>`}
    <details id="inv-more" class="card inv-more"${q || !mine.length ? " open" : ""}>
      <summary>Agregar algo que no está en tu barra (${others.length})</summary>
      ${byCategory(others, (i) => `<div class="inv-row"><span class="name">${label(i)}</span>${addButton(i.id, "Agregar")}</div>`) || `<p class="muted">Ningún otro ingrediente coincide.</p>`}
    </details>
  `;
}

function viewSettings() {
  const p = app.ui.pendingImport;
  let importBlock = "";
  if (p) {
    const s = p.validation.summary;
    importBlock = `
      <div class="card import-summary" style="margin-top:12px">
        <p>${esc(p.fileName)}</p>
        ${p.validation.errors.length ? `<p>No se puede importar:</p><ul class="errors">${p.validation.errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
        ${s ? `<ul>
          <li>Recetas nuevas: ${s.recipesNew.length}</li>
          <li>Recetas iguales a las actuales: ${s.recipesSame.length}</li>
          <li>Recetas en conflicto (se guardarán como copia): ${s.recipesConflict.length}</li>
          <li>Favoritos/ratings en conflicto (se conservan los actuales): ${s.userStateConflicts.length}</li>
          <li>Preparaciones nuevas en historial: ${s.historyNew}</li>
          <li>Experimentos nuevos: ${s.labNew}</li>
        </ul>` : ""}
        ${p.validation.warnings.length ? `<p>Advertencias:</p><ul class="warnings">${p.validation.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
        <div class="btn-row">
          ${p.validation.ok ? `<button class="btn primary" data-action="import-merge">Combinar con lo actual</button>
          <button class="btn danger" data-action="import-replace">Reemplazar todo</button>` : ""}
          <button class="btn" data-action="import-cancel">Cancelar</button>
        </div>
      </div>`;
  }
  return `
    ${storageBanner()}
    <h2>Respaldo</h2>
    <div class="card">
      <p>Exporta inventario, favoritos, ratings, notas, recetas propias, historial y laboratorio en un archivo JSON.</p>
      <button class="btn primary" data-action="export">Exportar respaldo</button>
    </div>

    <h3>Importar</h3>
    <div class="card">
      <p class="small muted">Se muestra un resumen antes de aplicar. Nada se sobrescribe sin confirmación.</p>
      <label class="btn" for="import-file">Elegir archivo JSON</label>
      <input id="import-file" class="visually-hidden" type="file" accept="application/json,.json" data-action="import-file">
      ${importBlock}
    </div>

    <h3>Reiniciar</h3>
    <div class="card">
      <p class="small muted">Vuelve al inventario inicial y borra favoritos, notas e historial de este navegador.</p>
      ${app.ui.confirmReset
        ? `<p>¿Seguro? Exporta un respaldo antes si quieres conservar algo.</p>
           <div class="btn-row"><button class="btn danger" data-action="reset-confirm">Sí, reiniciar</button><button class="btn" data-action="reset-cancel">Cancelar</button></div>`
        : `<button class="btn danger" data-action="reset">Reiniciar datos</button>`}
    </div>
    <p class="muted small" style="margin-top:24px">Almacenamiento: ${app.storageMode === "local" ? "este navegador (localStorage)" : "solo memoria"} · schema ${app.state.schemaVersion}</p>
  `;
}

// ───────── VARIANTES Y LABORATORIO ─────────

const METHOD_SHORT = { stir: "Stir", shake: "Shake", build: "Build", blend: "Blend" };
const UNIT_SHORT = { ml: "ml", oz: "oz", dash: "dash", barspoon: "cdta bar", cube: "terrón", unit: "unidad", slice: "rodaja", wedge: "gajo", leaf: "hoja", sprig: "ramita", drop: "gota", pinch: "pizca" };

function fmtDate(iso) {
  try { return new Date(iso).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" }); } catch { return ""; }
}

function variantsBlock(recipe) {
  const children = allRecipes().filter((r) => r.parentId === recipe.id);
  const hasFamily = children.length || recipesById()[recipe.parentId];
  const isPersonal = app.state.recipes.some((r) => r.id === recipe.id);
  const list = children.length
    ? `<ul class="hist-list">${children.map((r) => `<li class="hist-row"><div><a href="#/receta/${esc(r.id)}">${esc(r.name)}</a> <span class="muted small">${esc(SOURCE_LABELS[r.source] ?? r.source)}${r.createdAt ? ` · ${fmtDate(r.createdAt)}` : ""}</span></div>${userEntry(r.id).rating ? `<span class="st-low">${"★".repeat(userEntry(r.id).rating)}</span>` : ""}</li>`).join("")}</ul>`
    : `<p class="muted small">Sin variantes todavía.</p>`;
  const del = isPersonal
    ? (app.ui.confirmDelete === recipe.id
        ? `<p class="small">¿Eliminar “${esc(recipe.name)}”? El historial de preparaciones se conserva.</p><div class="btn-row"><button class="btn danger" data-action="recipe-delete-confirm" data-id="${esc(recipe.id)}">Sí, eliminar</button><button class="btn" data-action="cancel-delete">Cancelar</button></div>`
        : `<button class="btn danger" data-action="recipe-delete" data-id="${esc(recipe.id)}">Eliminar receta personal</button>`)
    : "";
  return `<div class="card">
    ${list}
    <div class="btn-row" style="margin-top:8px">
      ${hasFamily ? `<a class="btn" href="#/familias/${encodeURIComponent(recipe.id)}">Ver su familia</a>` : ""}
      <button class="btn" data-action="variant-create" data-id="${esc(recipe.id)}">Crear variante en el Laboratorio</button>
      <a class="btn" href="#/comparar?ids=${encodeURIComponent(defaultComparison(recipe, allRecipes()).join(","))}">Comparar specs</a>
      ${del}
    </div>
    ${isPersonal && recipe.createdAt ? `<p class="muted small">Receta personal creada el ${fmtDate(recipe.createdAt)}.</p>` : ""}
  </div>`;
}

function viewLab() {
  const drafts = [...app.state.lab].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const mine = [...app.state.recipes].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  return `
    ${storageBanner()}
    <h2>Laboratorio</h2>
    <p class="muted small">Experimenta sin tocar el catálogo. Un borrador pasa a tus recetas solo cuando lo conviertes.</p>
    <button class="btn primary" data-action="lab-new" style="width:100%">Nuevo experimento</button>
    <a class="btn wide" href="#/ideas">Pedir ideas a Claude</a>

    <h3>Borradores</h3>
    ${drafts.length ? drafts.map((d) => `
      <a class="card recipe-card has-thumb" href="#/lab/${esc(d.id)}">
        ${thumbHtml(d)}
        <span class="title">${esc(d.name)}</span>
        <span class="badge">Borrador</span>
        <span class="meta">${d.ingredients.length} ingredientes · ${esc(METHOD_SHORT[d.method] ?? "")} · editado ${fmtDate(d.updatedAt)}${d.parentId ? ` · variante de ${esc(recipesById()[d.parentId]?.name ?? d.parentId)}` : ""}</span>
      </a>`).join("") : `<p class="muted">No hay borradores.</p>`}

    <h3>Guardadas desde el Laboratorio</h3>
    <p class="small"><a href="#/mias">Ver todas mis recetas</a></p>
    ${mine.length ? `<div class="recipe-grid">${mine.map((r) => recipeCard(r, evaluateRecipe(r, app.state.inventory, ingredientsById()))).join("")}</div>` : `<p class="muted">Aún no conviertes borradores en recetas personales.</p>`}
  `;
}

function viewLabEditor(id) {
  const d = app.state.lab.find((x) => x.id === id);
  if (!d) return `<p class="empty">El borrador no existe. <a href="#/lab">Volver al Laboratorio</a></p>`;
  const ingOptions = (selected) => INGREDIENT_CATEGORIES.map((cat) => {
    const items = allIngredients().filter((i) => i.category === cat.id);
    return `<optgroup label="${esc(cat.name)}">${items.map((i) => `<option value="${esc(i.id)}"${i.id === selected ? " selected" : ""}>${esc(i.name)}</option>`).join("")}</optgroup>`;
  }).join("");
  const rows = d.ingredients.map((l, i) => `
    <div class="lab-ing">
      <label class="visually-hidden" for="ing-${i}">Ingrediente ${i + 1}</label>
      <select id="ing-${i}" data-action="lab-ing" data-index="${i}" data-field="ingredientId">
        <option value="">Elegir ingrediente…</option>${ingOptions(l.ingredientId)}
      </select>
      <div class="lab-ing-row">
        <label class="visually-hidden" for="amt-${i}">Cantidad</label>
        <input id="amt-${i}" type="text" inputmode="decimal" value="${esc(String(l.amount ?? "").replace(".", ","))}" data-action="lab-ing" data-index="${i}" data-field="amount" placeholder="Cant.">
        <label class="visually-hidden" for="unit-${i}">Unidad</label>
        <select id="unit-${i}" data-action="lab-ing" data-index="${i}" data-field="unit">${UNITS.map((u) => `<option value="${u}"${u === l.unit ? " selected" : ""}>${UNIT_SHORT[u]}</option>`).join("")}</select>
        <button class="icon-btn" data-action="lab-remove-ing" data-index="${i}" aria-label="Quitar ingrediente ${i + 1}">✕</button>
      </div>
      <div class="lab-ing-row2">
        <label class="visually-hidden" for="role-${i}">Rol</label>
        <select id="role-${i}" data-action="lab-ing" data-index="${i}" data-field="role">${ROLES.map((r) => `<option value="${r.id}"${r.id === l.role ? " selected" : ""}>Rol: ${r.label}</option>`).join("")}</select>
        <label class="small muted lab-check"><input type="checkbox" data-action="lab-ing" data-index="${i}" data-field="top"${l.top ? " checked" : ""}> Completar (top)</label>
      </div>
    </div>`).join("");
  const allTags = [...PROFILE_TAGS.structure, ...PROFILE_TAGS.flavor];
  const field = (name, label, value, placeholder = "") => `
    <label class="lab-label" for="f-${name}">${label}</label>
    <input id="f-${name}" class="search" type="text" value="${esc(value ?? "")}" data-action="lab-field" data-field="${name}" placeholder="${esc(placeholder)}">`;
  const parent = d.parentId ? recipesById()[d.parentId] : null;
  const errors = app.ui.labErrors ?? [];
  return `
    ${storageBanner()}
    <p><a href="#/lab">← Laboratorio</a></p>
    <h2>Borrador</h2>
    ${parent ? `<p class="small muted">Variante de <a href="#/receta/${esc(parent.id)}">${esc(parent.name)}</a>. El original no cambia.</p>` : ""}
    <div class="card lab-form">
      ${field("name", "Nombre", d.name)}
      ${field("family", "Familia", d.family, "Sour, Martini, Highball…")}
      <label class="lab-label" for="f-method">Método</label>
      <select id="f-method" data-action="lab-field" data-field="method">${METHODS.map((m) => `<option value="${m}"${m === d.method ? " selected" : ""}>${esc(METHOD_LABELS[m])}</option>`).join("")}</select>
      <label class="lab-label" for="f-ice">Hielo al servir</label>
      <select id="f-ice" data-action="lab-field" data-field="ice">${ICE_SERVES.map((x) => `<option value="${x}"${x === d.ice?.serve ? " selected" : ""}>${esc(ICE_LABELS[x])}</option>`).join("")}</select>
      ${field("glass", "Cristalería", d.glass, "Coupe, Old Fashioned…")}
      ${field("garnish", "Decoración", d.garnish, "Piel de naranja…")}
    </div>

    <h3>Ingredientes</h3>
    <div class="card">
      ${rows || `<p class="muted small">Sin ingredientes.</p>`}
      <button class="btn" data-action="lab-add-ing" style="width:100%;margin-top:8px">+ Agregar ingrediente</button>
    </div>

    <h3>Perfil</h3>
    <div class="chips" role="group" aria-label="Perfil">
      ${allTags.map((t) => `<button class="chip" data-action="lab-tag" data-value="${t.id}" aria-pressed="${d.profile.includes(t.id)}">${esc(t.name)}</button>`).join("")}
    </div>

    <h3>Notas</h3>
    <label class="visually-hidden" for="f-notes">Notas del experimento</label>
    <textarea id="f-notes" data-action="lab-field" data-field="notes" placeholder="Qué buscas con este experimento, qué cambiaste…">${esc(d.notes)}</textarea>

    ${errors.length ? `<div class="banner" role="alert"><ul>${errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul></div>` : ""}
    <div class="btn-row" style="margin-top:16px">
      <button class="btn primary" data-action="lab-convert" data-id="${esc(d.id)}">Guardar como receta personal</button>
      <button class="btn" data-action="lab-dup" data-id="${esc(d.id)}">Duplicar</button>
      ${app.ui.confirmDelete === d.id
        ? `<button class="btn danger" data-action="lab-delete-confirm" data-id="${esc(d.id)}">Sí, eliminar borrador</button><button class="btn" data-action="cancel-delete">Cancelar</button>`
        : `<button class="btn danger" data-action="lab-delete" data-id="${esc(d.id)}">Eliminar</button>`}
    </div>
    <p class="muted small">Los cambios del borrador se guardan solos. Editado ${fmtDate(d.updatedAt)}.</p>
  `;
}

// ───────── PEDIR IDEAS (N8) ─────────

const IDEA_GOAL_TEXT = {
  new: ["Un trago nuevo con lo que tengo", "Sin comprar nada"],
  bottle: ["Aprovechar una botella", "Eliges cuál y el trago se arma alrededor"],
  variant: ["Una variación de un trago", "Parte de uno que ya te gusta"],
  ask: ["Otra cosa", "Lo escribes con tus palabras"]
};

// Lo elegido se guarda en preferencias: el teléfono puede cerrar la app mientras se conversa en otra.
function ideaPrefs() {
  const p = { ...IDEA_DEFAULTS, ...app.state.preferences.ideas };
  const bottles = ideaBottles();
  if (!IDEA_GOALS.includes(p.goal)) p.goal = "new";
  if (!bottles.some((i) => i.id === p.bottle)) p.bottle = bottles[0]?.id ?? "";
  if (!recipesById()[p.parent]) p.parent = (allRecipes().find((r) => userEntry(r.id).favorite) ?? allRecipes()[0]).id;
  return p;
}
function setIdeaPref(patch) {
  app.state.preferences.ideas = { ...ideaPrefs(), ...patch };
  persist();
}
const inMyBar = () => allIngredients().filter((i) => !ALWAYS_THERE.has(i.id) && isAvailable(app.state.inventory, i.id));
const ideaBottles = () => inMyBar().filter((i) => i.category === "spirit" || i.category === "modifier");

function ideaMessage() {
  const p = ideaPrefs();
  const mine = inMyBar();
  const ratingOf = (id) => userEntry(id).rating || sessionRatingAverage(app.state.history, id);
  return buildIdeaMessage({
    goal: {
      new: "Un trago nuevo que salga con lo que tengo, sin comprar nada.",
      bottle: p.bottle ? `Un trago para aprovechar esta botella: ${ingredientName(p.bottle)}.` : "Un trago nuevo.",
      variant: `Una variación de ${recipesById()[p.parent].name}, que lleva ${recipesById()[p.parent].ingredients.map((l) => `${formatAmount({ amount: l.amount, unit: l.unit })} de ${ingredientName(l.ingredientId)}`).join(", ")}.`,
      ask: ""
    }[p.goal],
    extra: p.extra,
    bar: p.bar ? INGREDIENT_CATEGORIES.map((c) => ({ name: c.name, items: mine.filter((i) => i.category === c.id).map((i) => i.name) })).filter((g) => g.items.length) : null,
    low: mine.filter((i) => app.state.inventory[i.id]?.status === "low").map((i) => i.name),
    tastes: p.tastes ? tastesOf(allRecipes(), app.state.userState, ratingOf) : null
  });
}

function ideaCard(idea, k) {
  const saved = app.ui.ideas.saved[k];
  const parent = ideaParent();
  const pending = idea.lines.some((l) => !l.ingredientId || !l.amount);
  const mine = inMyBar();
  const option = (i) => `<option value="${esc(i.id)}">${esc(i.name)}</option>`;
  const rows = idea.lines.map((l, i) => {
    const ing = ingredientsById()[l.ingredientId];
    const amount = l.amount ? formatAmount({ amount: l.amount, unit: l.unit }) : "Sin cifra";
    const notes = [
      l.chosen ? `En vez de ${l.written}` : "",
      ing && !ALWAYS_THERE.has(ing.id) && !isAvailable(app.state.inventory, ing.id) ? "No está en tu barra" : "",
      l.amountNote ? `Revisa la cantidad: decía "${l.amountNote}"` : ""
    ].filter(Boolean).map((t) => `<small>${esc(t)}</small>`).join("");
    const picker = ing ? "" : `<small>No lo conozco. ¿Cuál uso?</small>
      <select data-action="idea-pick" data-idea="${k}" data-index="${i}" aria-label="Ingrediente para ${esc(l.written)}">
        <option value="">Elegir…</option>
        ${l.options.length ? `<optgroup label="Parecidos">${l.options.map((x) => option(ingredientsById()[x])).join("")}</optgroup>` : ""}
        <optgroup label="En mi barra">${mine.filter((x) => !l.options.includes(x.id)).map(option).join("")}</optgroup>
      </select>`;
    return `<li${ing ? "" : ' class="ask"'}><span class="amt">${esc(amount)}</span><span>${esc(ing?.name ?? l.written)}${notes}${picker}</span></li>`;
  }).join("");
  return `
    <div class="idea-card">
      <h4>${esc(idea.name || "Idea sin nombre")}</h4>
      ${parent ? `<p class="muted small">Variación de ${esc(parent.name)}</p>` : ""}
      <p class="muted small">${[idea.method ? METHOD_LABELS[idea.method] : "Método por revisar", idea.glass, ICE_LABELS[idea.ice]].filter(Boolean).map((t, i) => esc(i ? t.toLowerCase() : t)).join(", ")}</p>
      <ul>${rows}</ul>
      ${idea.unread.length ? `<p class="small st-low">No pude leer: ${esc(idea.unread.join("; "))}. Queda en las notas.</p>` : ""}
      ${idea.garnish ? `<p class="small"><span class="muted">Decoración:</span> ${esc(idea.garnish)}</p>` : ""}
      ${idea.notes ? `<p class="small"><span class="muted">Nota:</span> ${esc(idea.notes)}</p>` : ""}
      ${saved ? `<p class="st-ok">Guardada en el Laboratorio como borrador.</p><a class="btn wide" href="#/lab/${esc(saved)}">Abrir el borrador</a>`
        : `<button class="btn primary wide" data-action="idea-save" data-idea="${k}">Guardar en el Laboratorio</button>
      ${pending ? `<p class="muted small idea-hint">Puedes guardarla igual: lo que falta se completa en el Laboratorio.</p>` : ""}`}
    </div>`;
}

const ideaParent = () => { const p = ideaPrefs(); return p.goal === "variant" ? recipesById()[p.parent] : null; };

// Las capas dependen del orden, y la lista no lo dice por sí sola.
function methodText(recipe) {
  const label = METHOD_LABELS[recipe.method] ?? recipe.method;
  return recipe.ingredients.some((l) => l.stage === "layer") ? `${label}, en capas y en el orden de la lista` : label;
}

function viewIdeas() {
  const p = ideaPrefs();
  const ui = (app.ui.ideas ??= { text: "", list: null, saved: {} });
  const bottles = ideaBottles();
  const pick = (id, label, options, current) => `<select id="idea-${id}" data-action="idea-pref" data-field="${id}" aria-label="${label}">
    ${options.map((o) => `<option value="${esc(o.id)}"${o.id === current ? " selected" : ""}>${esc(o.name)}</option>`).join("")}</select>`;
  const goals = IDEA_GOALS.filter((g) => g !== "bottle" || bottles.length).map((g) => `
    <button class="idea-goal" data-action="idea-goal" data-value="${g}" aria-pressed="${p.goal === g}"><b>${IDEA_GOAL_TEXT[g][0]}</b><span>${IDEA_GOAL_TEXT[g][1]}</span></button>
    ${p.goal === g && g === "bottle" ? pick("bottle", "Botella", bottles, p.bottle) : ""}
    ${p.goal === g && g === "variant" ? pick("parent", "Trago", [...allRecipes()].sort((a, b) => a.name.localeCompare(b.name, "es")), p.parent) : ""}`).join("");
  return `
    ${storageBanner()}
    <p><a href="#/lab">← Laboratorio</a></p>
    <h2>Pedir ideas a Claude</h2>
    <p class="muted">La app escribe el mensaje con tu barra y tus gustos. Tú lo llevas, y la receta que vuelva entra al Laboratorio.</p>

    <h3 class="idea-step">1. Qué buscas</h3>
    <div class="idea-goals" role="group" aria-label="Qué buscas">${goals}</div>
    <label class="idea-label" for="idea-extra">${p.goal === "ask" ? "Qué quieres pedirle" : "Algo más que deba saber (opcional)"}</label>
    <textarea id="idea-extra" rows="2" data-action="idea-extra" placeholder="Seco, para antes de comer, sin huevo…">${esc(p.extra)}</textarea>

    <h3 class="idea-step">2. Lleva el mensaje</h3>
    <label class="idea-check"><input type="checkbox" id="idea-bar" data-action="idea-pref" data-field="bar"${p.bar ? " checked" : ""}> Incluir lo que hay en mi barra (${inMyBar().length})</label>
    <label class="idea-check"><input type="checkbox" id="idea-tastes" data-action="idea-pref" data-field="tastes"${p.tastes ? " checked" : ""}> Incluir mis favoritos y calificaciones</label>
    <details class="idea-msg" id="idea-msg"><summary>Leer el mensaje antes</summary><pre>${esc(ideaMessage())}</pre></details>
    <div class="fam-actions"><button class="btn primary" data-action="idea-copy">Copiar mensaje</button><button class="btn" data-action="idea-share">Compartir</button></div>
    <p class="muted small">La app no envía nada por su cuenta: tú eliges dónde pegarlo.</p>

    <h3 class="idea-step">3. Trae la receta</h3>
    <label class="visually-hidden" for="idea-text">Respuesta de Claude</label>
    <textarea id="idea-text" rows="4" data-action="idea-text" placeholder="Pega aquí la respuesta completa">${esc(ui.text)}</textarea>
    <button class="btn wide" data-action="idea-read">Leer la respuesta</button>
    <div id="idea-list" aria-live="polite">${ui.list
      ? ui.list.length ? ui.list.map(ideaCard).join("") : `<p class="banner">No encontré una receta en ese texto. Pídele a Claude que la repita con el formato del mensaje, desde RECETA hasta FIN.</p>`
      : ""}</div>
  `;
}

function ideaMissingAsk() {
  const p = ideaPrefs();
  if (p.goal !== "ask" || p.extra.trim()) return false;
  toast("Escribe primero qué quieres pedirle.");
  document.getElementById("idea-extra")?.focus();
  return true;
}

async function copyIdeaMessage() {
  try {
    await navigator.clipboard.writeText(ideaMessage());
    toast("Mensaje copiado: pégalo en Claude.");
  } catch {
    document.getElementById("idea-msg")?.setAttribute("open", "");
    toast("No se pudo copiar solo. Selecciona el mensaje y cópialo a mano.");
  }
}

function currentDraft() {
  const { parts } = parseRoute();
  return parts[0] === "lab" ? app.state.lab.find((x) => x.id === decodeURIComponent(parts[1] ?? "")) : null;
}
function touchDraft(d) {
  d.updatedAt = new Date().toISOString();
  clearTimeout(touchDraft.timer);
  touchDraft.timer = setTimeout(persist, 300);
}

// ───────── COMPARADOR ─────────

const DIFF_MARK = {
  same: { sym: "", label: "igual" },
  more: { sym: "▲", label: "más que la referencia" },
  less: { sym: "▼", label: "menos que la referencia" },
  added: { sym: "+", label: "agregado" },
  removed: { sym: "", label: "no lo lleva" },
  unit: { sym: "≠", label: "otra unidad" },
  absent: { sym: "", label: "no lo lleva" }
};

function viewCompare(params) {
  const prefs = app.state.preferences;
  const byId = recipesById();
  const ids = (params.get("ids") ?? "").split(",").filter((id) => byId[id]).slice(0, 3);
  const chosen = ids.map((id) => byId[id]);
  const sorted = [...allRecipes()].sort((a, b) => a.name.localeCompare(b.name, "es"));
  const picker = (i) => `
    <label class="lab-label" for="cmp-${i}">${i === 0 ? "Referencia" : `Comparar ${i}`}</label>
    <select id="cmp-${i}" data-action="compare-pick" data-index="${i}">
      <option value="">${i === 0 ? "Elegir receta…" : "Ninguna"}</option>
      ${sorted.map((r) => `<option value="${esc(r.id)}"${ids[i] === r.id ? " selected" : ""}>${esc(r.name)}</option>`).join("")}
    </select>`;
  let table = `<p class="muted">Elige al menos dos recetas.</p>`;
  if (chosen.length >= 2) {
    const ing = ingredientsById();
    const c = compareSpecs(chosen, ing);
    const cols = chosen.length;
    const head = `<div class="cmp-cell cmp-head"></div>${chosen.map((r, i) => `<div class="cmp-cell cmp-head"><a href="#/receta/${esc(r.id)}">${esc(r.name)}</a>${i === 0 ? `<span class="muted small">referencia</span>` : ""}</div>`).join("")}`;
    const rows = c.rows.map((row) => `
      <div class="cmp-cell cmp-name">${esc(ingredientName(row.ingredientId))}</div>
      ${row.cells.map((cell) => {
        const mark = DIFF_MARK[cell.diff];
        const text = cell.line ? formatAmount(practicalAmount(cell.line.amount, cell.line.unit, prefs.unit)) : "—";
        return `<div class="cmp-cell cmp-val d-${cell.diff}" title="${esc(mark.label)}">${esc(text)}${mark.sym ? ` <span aria-label="${esc(mark.label)}">${mark.sym}</span>` : ""}</div>`;
      }).join("")}`).join("");
    const factText = (key, v) => key === "method" ? (METHOD_SHORT[v] ?? v) : key === "ice" ? (ICE_LABELS[v] ?? v) : v;
    const facts = c.facts.map((f) => `
      <div class="cmp-cell cmp-name">${esc(FACT_LABELS[f.key])}</div>
      ${f.values.map((v, i) => `<div class="cmp-cell cmp-fact${i > 0 && v !== f.values[0] ? " d-more" : ""}">${esc(factText(f.key, v) || "–")}</div>`).join("")}`).join("");
    const summary = chosen.slice(1).map((r, k) => `
      <li>${esc(r.name)}: ${c.summary[k + 1].length ? esc(c.summary[k + 1].join(" · ")) : "mismo spec que la referencia"}</li>`).join("");
    table = `
      <div class="card cmp-grid" style="--cols:${cols}" role="table" aria-label="Comparación de specs">${head}${rows}${facts}</div>
      <p class="muted small">▲ más · ▼ menos · + agregado · — no lo lleva, siempre respecto de la referencia. Cantidades para 1 porción, en ${prefs.unit}.</p>
      <h3>Diferencias</h3>
      <ul class="cmp-summary">${summary}</ul>`;
  }
  return `
    ${storageBanner()}
    <h2>Comparar specs</h2>
    <div class="card lab-form">${picker(0)}${picker(1)}${picker(2)}</div>
    <div class="toolbar-row" style="margin:12px 0">
      <div class="segmented" role="group" aria-label="Unidad">
        ${["ml", "oz"].map((un) => `<button data-action="unit" data-value="${un}" aria-pressed="${prefs.unit === un}">${un}</button>`).join("")}
      </div>
    </div>
    ${table}`;
}

// ───────── FAMILIAS (N7) ─────────

const FAMILY_CHIPS = 12;

function changeText(c) {
  if (c.type === "swap") return `${ingredientName(c.id)} en vez de ${ingredientName(c.from)}`;
  return c.type === "add" ? `Suma ${ingredientName(c.id)}` : `Sin ${ingredientName(c.id)}`;
}

function familySpec(recipe, parent) {
  const known = new Set((parent?.ingredients ?? []).map((l) => l.ingredientId));
  return recipe.ingredients.map((l) => `<li${parent && !known.has(l.ingredientId) ? ' class="new"' : ""}>
    <span class="amt">${esc(formatAmount(practicalAmount(l.amount, l.unit, app.state.preferences.unit)))}</span>
    <span>${esc(ingredientName(l.ingredientId))}</span></li>`).join("");
}

function familyAvailability(recipe) {
  const ev = evaluateRecipe(recipe, app.state.inventory, ingredientsById());
  if (ev.canMake) return ev.usesSubstitutes ? `<span class="fam-av st-sub">Sale con sustitución</span>` : `<span class="fam-av st-ok">Sale con tu barra</span>`;
  return `<span class="fam-av muted">${ev.missingCount === 1 ? "Te falta 1" : `Te faltan ${ev.missingCount}`}</span>`;
}

function familyNode(node, parent) {
  const { recipe, changes, children } = node;
  const open = app.ui.family.open === recipe.id;
  const texts = changes.length ? changes.map(changeText) : ["Mismos ingredientes, otras proporciones"];
  const shown = open ? texts : texts.slice(0, 2);
  const rest = texts.length - shown.length;
  return `
    <div class="fam-node">
      <button class="fam-card" data-action="fam-open" data-id="${esc(recipe.id)}" aria-expanded="${open}">
        <img src="${esc(imageOf(recipe).thumb)}" width="62" height="62" alt="" loading="lazy" decoding="async" data-fallback="${GENERIC_IMAGE.thumb}">
        <span>
          <span class="fam-name"><b>${esc(recipe.name)}</b><span class="muted small">${esc(recipe.origin?.year ?? (isOwn(recipe) ? SOURCE_LABELS.personal : ""))}</span></span>
          ${shown.map((t) => `<span class="fam-change">${esc(t)}</span>`).join("")}
          ${rest ? `<span class="fam-av muted">y ${rest} ${rest === 1 ? "cambio" : "cambios"} más</span>` : ""}
          ${familyAvailability(recipe)}
        </span>
      </button>
      ${open ? `<div class="fam-detail">
        <ul class="fam-spec">${familySpec(recipe, parent)}</ul>
        <div class="fam-actions">
          <a class="btn" href="#/comparar?ids=${encodeURIComponent(`${parent.id},${recipe.id}`)}">Comparar</a>
          <a class="btn" href="#/receta/${encodeURIComponent(recipe.id)}">Ver receta</a>
        </div>
      </div>` : ""}
    </div>
    ${children.length ? `<div class="fam-sub"><p class="muted small">De aquí salen</p>${children.map((c) => familyNode(c, recipe)).join("")}</div>` : ""}`;
}

// #/familias muestra la más grande; #/familias/<receta>, la familia de esa receta con ella abierta.
function viewFamilies(id) {
  const byId = recipesById();
  const list = familyList(allRecipes(), byId);
  const asked = byId[id];
  const root = asked ? familyRoot(asked, byId) : list[0]?.root;
  if (app.ui.family?.route !== (id ?? "")) app.ui.family = { route: id ?? "", open: asked && asked !== root ? asked.id : null };
  const tree = root ? familyTree(root, allRecipes(), ingredientsById()) : null;
  const chips = list.slice(0, FAMILY_CHIPS);
  const more = list.slice(FAMILY_CHIPS).sort((a, b) => a.root.name.localeCompare(b.root.name, "es"));
  const inMore = more.some((f) => f.root.id === root?.id);
  return `
    ${storageBanner()}
    <p><a href="#/recetas">← Recetas</a></p>
    <h2>Familias</h2>
    <p class="muted">De una receta madre a todo lo que salió de ella.</p>
    ${id && !asked ? `<p class="banner">No existe la receta “${esc(id)}”.</p>` : ""}
    <nav class="fam-chips" aria-label="Familias más grandes">
      ${chips.map((f) => `<a class="chip" href="#/familias/${encodeURIComponent(f.root.id)}"${f.root === root ? ' aria-current="true"' : ""}>${esc(f.root.name)} ${f.count}</a>`).join("")}
    </nav>
    ${more.length ? `<label class="visually-hidden" for="fam-more">Más familias</label>
    <select id="fam-more" data-action="family-pick">
      <option value="">Más familias (${more.length})</option>
      ${more.map((f) => `<option value="${esc(f.root.id)}"${inMore && f.root === root ? " selected" : ""}>${esc(f.root.name)} (${f.count})</option>`).join("")}
    </select>` : ""}
    ${tree ? `
    <div class="fam-root">
      <img src="${esc(imageOf(root).thumb)}" width="104" height="104" alt="" decoding="async" data-fallback="${GENERIC_IMAGE.thumb}">
      <div>
        <span class="muted small">Receta madre${root.origin?.year ? `, ${esc(root.origin.year)}` : ""}</span>
        <a class="fam-title" href="#/receta/${encodeURIComponent(root.id)}">${esc(root.name)}</a>
        <ul class="fam-spec">${familySpec(root)}</ul>
        ${familyAvailability(root)}
      </div>
    </div>
    ${tree.children.length ? `<div class="fam-branch">
      ${FAMILY_STAGES.map((s) => {
        const nodes = tree.children.filter((n) => s.test(n.changes.length));
        return nodes.length ? `<h3 class="fam-stage">${s.label}<small>${s.hint}</small></h3>${nodes.map((n) => familyNode(n, root)).join("")}` : "";
      }).join("")}
    </div>` : `<p class="muted">Todavía no hay recetas que salgan de esta.</p>`}` : `<p class="empty">Todavía no hay familias.</p>`}
  `;
}

// La tira queda siempre con la familia actual a la vista; la receta abierta se centra solo al llegar, no al abrirla.
function settleFamily(arriving) {
  const strip = document.querySelector(".fam-chips");
  const chip = strip?.querySelector("[aria-current]");
  if (chip) strip.scrollLeft = chip.offsetLeft - strip.offsetLeft - 16;
  if (arriving) document.querySelector('.fam-card[aria-expanded="true"]')?.scrollIntoView({ block: "center" });
}

// ───────── COMPRAS ─────────

const shopName = (row) => (row.ingredientId ? ingredientName(row.ingredientId) : row.text);

function shoppingBlock() {
  const rows = shoppingList(app.state.inventory, app.state.shopping);
  return `
    ${rows.length ? `<ul class="card plain-list shop-list">${rows.map((r) => {
      const why = [r.auto ? levelLabel(ingredientsById()[r.ingredientId], r.status).toLowerCase() : "", ...new Set(r.reasons)].filter(Boolean).join(", ");
      return `<li>
        <button class="btn shop-got" data-action="shop-got" data-key="${esc(r.key)}" aria-label="Compré ${esc(shopName(r))}">Listo</button>
        <span class="name">${esc(shopName(r))}${r.qty ? ` <strong>${esc(r.qty)}</strong>` : ""}${why ? `<br><span class="small muted">${esc(why)}</span>` : ""}</span>
        <button class="btn plain-btn" data-action="shop-remove" data-key="${esc(r.key)}" aria-label="Quitar ${esc(shopName(r))} de la lista">Quitar</button>
      </li>`;
    }).join("")}</ul>
    <p class="small muted">“Listo” deja el ingrediente en tu barra con la botella llena.</p>` : `<p class="muted">Nada por reponer. Lo que marques como “por acabarse” o “se acabó” aparece aquí.</p>`}
    <div class="shop-add">
      <input id="shop-text" type="text" class="search" placeholder="Agregar otra cosa (hielo, servilletas)" aria-label="Agregar otra cosa a la lista" autocomplete="off" data-action="shop-text">
      <button class="btn" data-action="shop-add">Agregar</button>
    </div>
    ${rows.length ? `<div class="btn-row"><button class="btn" data-action="shop-share">Compartir la lista</button></div>` : ""}`;
}

function shoppingText() {
  return shoppingList(app.state.inventory, app.state.shopping).map((r) => `- ${shopName(r)}${r.qty ? `, ${r.qty}` : ""}`).join("\n");
}

async function share(title, text) {
  try {
    if (navigator.share) { await navigator.share({ title, text }); return; }
    await navigator.clipboard.writeText(text);
    toast("Copiado: ya puedes pegarlo donde quieras.");
  } catch (e) {
    if (e?.name !== "AbortError") toast("No se pudo compartir en este navegador.");
  }
}

// ───────── NOCHE EN CASA (N4) ─────────

const nightById = (id) => app.state.nights.find((n) => n.id === id);
const nightRecipes = (night) => night.menu.filter((m) => recipesById()[m.recipeId]);
function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function fmtDay(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const text = new Date(y, m - 1, d).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
  return text[0].toUpperCase() + text.slice(1);
}
/** La próxima noche con fecha de hoy en adelante; si ninguna tiene fecha, la última creada sin fecha. */
function nextNight() {
  const dated = app.state.nights.filter((n) => n.date && n.date >= todayIso()).sort((a, b) => a.date.localeCompare(b.date));
  return dated[0] ?? app.state.nights.filter((n) => !n.date).at(-1) ?? null;
}
const nightDraft = () => (app.ui.night ??= { ...NIGHT_DEFAULTS, name: "", date: "" });
const nightContext = () => ({ recipes: allRecipes(), inventory: app.state.inventory, ingredientsById: ingredientsById(), userState: app.state.userState, history: app.state.history });

function stepper(label, value, action, data = "", unit = "") {
  return `<div class="stepper" role="group" aria-label="${esc(label)}">
      <button data-action="${action}" data-value="-1" ${data} aria-label="Menos, ${esc(label)}">−</button>
      <span><strong>${value}</strong>${unit ? ` ${unit}` : ""}</span>
      <button data-action="${action}" data-value="1" ${data} aria-label="Más, ${esc(label)}">+</button>
    </div>`;
}

const NIGHT_TAGS = ["sour", "spirit-forward", "bitter", "highball", "low-abv", "citrus", "sweet", "fruity"];

function viewNights() {
  const d = nightDraft();
  const nights = [...app.state.nights].sort((a, b) => (b.date || b.createdAt).localeCompare(a.date || a.createdAt));
  return `
    ${storageBanner()}
    <p><a href="#/">← Inicio</a></p>
    <h2>Noche en casa</h2>
    ${nights.length ? `<div class="card plain-list">${nights.map((n) => `<p class="night-row"><a href="#/noche/${esc(n.id)}">${esc(n.name)}</a> <span class="muted small">${n.date ? `${esc(fmtDay(n.date))}, ` : ""}${n.options.guests} personas, ${n.menu.length} cócteles</span></p>`).join("")}</div>
    <h3>Armar otra</h3>` : `<p class="muted">Dime cuántos son y te propongo una carta corta con lo que hay en tu barra. Después la ajustas a gusto.</p>`}
    <div class="card night-form">
      <label for="night-name">Nombre</label>
      <input id="night-name" class="search" type="text" value="${esc(d.name)}" placeholder="Noche con amigos" data-action="night-draft" data-field="name" autocomplete="off">
      <label for="night-date">Fecha (opcional)</label>
      <input id="night-date" class="search" type="date" value="${esc(d.date)}" data-action="night-draft" data-field="date">
      <div class="night-steps">
        <span>Personas</span>${stepper("Personas", d.guests, "night-set", `data-field="guests"`)}
        <span>Tragos por persona</span>${stepper("Tragos por persona", d.perGuest, "night-set", `data-field="perGuest"`)}
        <span>Cócteles en la carta</span>${stepper("Cócteles en la carta", d.size, "night-set", `data-field="size"`)}
        <span>Ingredientes que comprarías</span>${stepper("Ingredientes que comprarías", d.maxBuy, "night-set", `data-field="maxBuy"`)}
      </div>
      <p class="muted small" id="night-tags">Qué les gusta (opcional)</p>
      <div class="chips" role="group" aria-labelledby="night-tags">
        ${NIGHT_TAGS.map((t) => `<button class="chip" data-action="night-tag" data-value="${t}" aria-pressed="${d.profile.includes(t)}">${esc(TAG_NAMES[t])}</button>`).join("")}
      </div>
      <button class="btn primary wide" data-action="night-create">Proponer una carta</button>
    </div>`;
}

// Con lo que se va a servir de verdad: si la barra usa un sustituto, la carta nombra el sustituto.
function describe(recipe) {
  const lines = evaluateRecipe(recipe, app.state.inventory, ingredientsById()).lines;
  const names = [...new Set(lines.filter((l) => !l.optional).map((l) => ingredientName(l.usedId ?? l.ingredientId)))];
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names.at(-1)}` : names[0] ?? "";
}

function viewNight(id) {
  const night = nightById(id);
  if (!night) return `<p class="empty">No existe esa noche. <a href="#/noche">Volver</a></p>`;
  const byId = recipesById();
  const menu = nightRecipes(night);
  const needs = nightNeeds({ menu, recipesById: byId, inventory: app.state.inventory, ingredientsById: ingredientsById() });
  const o = night.options;
  const inMenu = new Set(menu.map((m) => m.recipeId));
  const evs = evaluateAll(allRecipes(), app.state.inventory, ingredientsById());
  const addable = evs.filter((e) => e.canMake && !inMenu.has(e.recipeId)).map((e) => byId[e.recipeId]).sort((a, b) => a.name.localeCompare(b.name, "es"));
  const ingRow = (x) => `<li><span class="name"><a class="plain" href="#/ingrediente/${esc(x.ingredientId)}">${esc(ingredientName(x.ingredientId))}</a></span> <strong>${esc(x.label)}</strong></li>`;
  const group = (state, title) => {
    const list = needs.ingredients.filter((x) => x.state === state);
    return list.length ? `<h4>${title}</h4><ul class="plain-list need-list">${list.map(ingRow).join("")}</ul>` : "";
  };
  const ok = needs.ingredients.filter((x) => x.state === "ok");
  const pendingBuy = needs.ingredients.some((x) => x.state !== "ok");
  const prepGroup = (when, title) => {
    const list = needs.prep.filter((p) => p.when === when);
    return list.length ? `<h4>${title}</h4>${list.map((p) => {
      const done = night.done.includes(p.id);
      return `<div class="prep${done ? " done" : ""}">
        <button class="check" data-action="night-done" data-id="${esc(id)}" data-value="${esc(p.id)}" aria-pressed="${done}" aria-label="${esc(p.title)}">${done ? "✓" : ""}</button>
        <div><p class="prep-title">${esc(p.title)}</p>
          ${p.lines ? `<ul class="prep-lines">${p.lines.map((l) => `<li><span class="amt">${esc(l.amount)}</span> ${esc(l.name)}</li>`).join("")}</ul>` : ""}
          <p class="small muted">${esc(p.detail)}</p></div>
      </div>`;
    }).join("")}` : "";
  };
  return `
    ${storageBanner()}
    <p><a href="#/noche">← Noche en casa</a></p>
    <h2>${esc(night.name)}</h2>
    <p class="muted">${night.date ? `${esc(fmtDay(night.date))}. ` : ""}${needs.drinks} tragos para ${o.guests} personas.</p>
    <div class="night-steps">
      <span>Personas</span>${stepper("Personas", o.guests, "night-resize", `data-id="${esc(id)}" data-field="guests"`)}
      <span>Tragos por persona</span>${stepper("Tragos por persona", o.perGuest, "night-resize", `data-id="${esc(id)}" data-field="perGuest"`)}
    </div>

    <h3>La carta</h3>
    ${menu.length ? menu.map((m) => {
      const r = byId[m.recipeId];
      const ev = evs.find((e) => e.recipeId === r.id);
      const at = `data-id="${esc(id)}" data-recipe="${esc(r.id)}"`;
      return `<article class="card night-item">
        ${thumbHtml(r)}
        <div class="body">
          <p class="small muted">${MOMENT_LABELS[nightMoment(r, ingredientsById())]}</p>
          <p class="title"><a href="#/receta/${esc(r.id)}">${esc(r.name)}</a></p>
          <p class="small muted">${esc(describe(r))}</p>
          ${m.reasons?.length ? `<p class="small">${esc(m.reasons[0][0].toUpperCase() + m.reasons.join(", ").slice(1))}.</p>` : ""}
          ${ev && !ev.canMake ? `<p class="small st-miss">Falta ${esc(ev.missingIngredients.map(ingredientName).join(", "))}</p>` : ""}
        </div>
        <div class="night-actions">
          ${stepper(`Tragos de ${r.name}`, m.servings, "night-servings", at)}
          <button class="btn" data-action="night-swap" ${at}>Cambiar</button>
          <button class="btn" data-action="night-drop" ${at} aria-label="Quitar ${esc(r.name)} de la carta">Quitar</button>
        </div>
      </article>`;
    }).join("") : `<p class="muted">La carta está vacía.</p>`}
    <div class="night-add">
      ${menu.length < NIGHT_LIMITS.size[1] ? `<button class="btn" data-action="night-more" data-id="${esc(id)}">Proponer uno más</button>
      <select data-action="night-pick" data-id="${esc(id)}" aria-label="Agregar un cóctel que elijas"><option value="">Agregar uno que elijas</option>${addable.map((r) => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join("")}</select>` : ""}
      ${menu.length ? `<a class="btn primary" href="#/noche/${esc(id)}/carta">Ver la carta para mostrar</a>` : ""}
    </div>

    ${menu.length ? `
    <h3>Compras</h3>
    <div class="card">
      ${group("buy", "Falta o no alcanza")}
      ${group("check", "Revisa que tengas")}
      ${pendingBuy ? "" : `<p>Con lo que hay en tu barra alcanza.</p>`}
      ${ok.length ? `<details id="need-ok"><summary>Alcanza (${ok.length})</summary><ul class="plain-list need-list">${ok.map(ingRow).join("")}</ul></details>` : ""}
      <p class="small muted">Calculado a ojo: según cómo marcaste tus botellas, y contando 30 ml de jugo por lima, 45 por limón y 75 por naranja.</p>
      <button class="btn" data-action="night-shop" data-id="${esc(id)}">Pasar a la lista de compras</button>
    </div>

    <h3>Preparación previa</h3>
    <div class="card">
      ${prepGroup("before", "El día antes")}
      ${prepGroup("sameDay", "Ese día")}
    </div>

    <h3>Durante la noche</h3>
    <div class="card">
      <p class="small muted">Copas y vasos: ${esc(Object.entries(needs.glasses).map(([g, n]) => `${g}, ${n}`).join("; "))}. Si no hay tantos, se lavan entre rondas.</p>
      <div class="btn-row">${menu.map((m) => `<a class="btn" href="#/barra/${esc(m.recipeId)}">${esc(byId[m.recipeId].name)}</a>`).join("")}</div>
    </div>` : ""}

    <p class="section-gap">${app.ui.confirmDelete === id
      ? `¿Borrar esta noche? <button class="btn danger" data-action="night-delete-confirm" data-id="${esc(id)}">Sí, borrar</button> <button class="btn" data-action="cancel-delete">Cancelar</button>`
      : `<button class="btn" data-action="lab-delete" data-id="${esc(id)}">Borrar esta noche</button>`}</p>
  `;
}

/** Carta para mostrar a los invitados: papel claro, ilustraciones grandes y sin controles de la app. */
function viewNightMenu(id) {
  const night = nightById(id);
  if (!night) return `<p class="empty">No existe esa noche. <a href="#/noche">Volver</a></p>`;
  const byId = recipesById();
  return `
    <div class="menu-paper">
      <h2>${esc(night.name)}</h2>
      ${night.date ? `<p class="when">${esc(fmtDay(night.date))}</p>` : ""}
      <ul>${nightRecipes(night).map((m) => {
        const r = byId[m.recipeId];
        return `<li><img src="${esc(imageOf(r).src)}" width="512" height="512" alt="" decoding="async" data-fallback="${GENERIC_IMAGE.src}"><div><h3>${esc(r.name)}</h3><p>${esc(describe(r))}</p></div></li>`;
      }).join("")}</ul>
      <div class="menu-tools"><a href="#/noche/${esc(id)}">Volver</a><button data-action="night-share" data-id="${esc(id)}">Compartir</button></div>
    </div>`;
}

function viewShopping() {
  const byId = recipesById();
  const sug = shoppingSuggestions(allRecipes(), app.state.inventory, ingredientsById(), allIngredients().map((i) => i.id));
  const names = (ids) => ids.map((id) => `<a href="#/receta/${esc(id)}">${esc(byId[id]?.name ?? id)}</a>`).join(", ");
  const listed = new Set(shoppingList(app.state.inventory, app.state.shopping).map((x) => x.ingredientId));
  const items = sug.map((x) => `
    <div class="card">
      <div class="toolbar-row"><strong style="flex:1">${esc(ingredientName(x.ingredientId))}</strong>
        ${x.unlocks.length ? `<span class="badge house">+${x.unlocks.length} ${x.unlocks.length === 1 ? "receta" : "recetas"}</span>` : ""}
        ${x.price ? `<span class="badge">$${x.price.toLocaleString("es-CL")}</span>` : ""}
        ${listed.has(x.ingredientId) ? `<span class="muted small">En la lista</span>` : `<button class="btn small-btn" data-action="shop-suggest" data-id="${esc(x.ingredientId)}" data-value="${x.unlocks.length}" aria-label="Agregar ${esc(ingredientName(x.ingredientId))} a la lista">A la lista</button>`}
      </div>
      ${x.unlocks.length ? `<p class="small">Desbloquea: ${names(x.unlocks)}</p>` : ""}
      ${x.upgrades.length ? `<p class="small muted">Hoy con sustituto, pasarían al original: ${names(x.upgrades)}</p>` : ""}
    </div>`).join("");
  const evs = evaluateAll(allRecipes(), app.state.inventory, ingredientsById());
  const pairs = evs.filter((e) => e.missingCount === 2);
  return `
    ${storageBanner()}
    <p><a href="#/inventario">← Mi barra</a></p>
    <h2>Lista de compras</h2>
    ${shoppingBlock()}
    <h2 class="section-gap">¿Qué más conviene comprar?</h2>
    <p class="muted small">Ordenado por recetas nuevas que desbloquea${sug.some((x) => x.price) ? " por peso gastado (si anotaste precio)" : ""}. Anota precios en Mi barra para ordenar por costo.</p>
    ${items || `<p class="muted">Ningún ingrediente suelto desbloquea recetas nuevas.</p>`}
    <h3>A dos ingredientes</h3>
    ${pairs.length ? `<ul class="cmp-summary">${pairs.map((e) => `<li>${names([e.recipeId])}: ${esc(e.missingIngredients.map(ingredientName).join(" + "))}</li>`).join("")}</ul>` : `<p class="muted">Ninguna receta está a dos ingredientes.</p>`}
  `;
}

// ───────── ROUTER ─────────

function parseRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = hash.split("?");
  const parts = path.split("/").filter(Boolean);
  return { parts, params: new URLSearchParams(query) };
}

function render({ focus = false } = {}) {
  const { parts, params } = parseRoute();
  const main = document.getElementById("main");
  let html;
  let nav;
  let title = "barra de autor";
  if (parts[0] === "recetas") { html = viewRecipes(params); nav = "recipes"; title = "Recetas · " + title; }
  else if (parts[0] === "paladar") { html = viewPalate(); nav = "home"; title = "Mi paladar, " + title; }
  else if (parts[0] === "mias") { html = viewOwn(); nav = "recipes"; title = "Mis recetas, " + title; }
  else if (parts[0] === "receta") {
    const id = decodeURIComponent(parts[1] ?? "");
    html = viewRecipe(id); nav = "recipes";
    title = (recipesById()[id]?.name ?? "Receta") + " · barra de autor";
  }
  else if (parts[0] === "barra") {
    const id = decodeURIComponent(parts[1] ?? "");
    html = viewBar(id); nav = "recipes";
    title = "Modo Barra · " + (recipesById()[id]?.name ?? "");
  }
  else if (parts[0] === "familias") {
    const id = parts[1] ? decodeURIComponent(parts[1]) : undefined;
    html = viewFamilies(id); nav = "recipes";
    title = "Familias, " + title;
  }
  else if (parts[0] === "comparar") { html = viewCompare(params); nav = "recipes"; title = "Comparar specs · " + title; }
  else if (parts[0] === "ideas") { html = viewIdeas(); nav = "lab"; title = "Pedir ideas, " + title; }
  else if (parts[0] === "lab" && parts[1]) { html = viewLabEditor(decodeURIComponent(parts[1])); nav = "lab"; title = "Borrador · " + title; }
  else if (parts[0] === "lab") { html = viewLab(); nav = "lab"; title = "Laboratorio · " + title; }
  else if (parts[0] === "noche" && parts[2] === "carta") { const id = decodeURIComponent(parts[1]); html = viewNightMenu(id); nav = "home"; title = nightById(id)?.name ?? "Carta"; }
  else if (parts[0] === "noche" && parts[1]) { const id = decodeURIComponent(parts[1]); html = viewNight(id); nav = "home"; title = `${nightById(id)?.name ?? "Noche en casa"}, ${title}`; }
  else if (parts[0] === "noche") { html = viewNights(); nav = "home"; title = "Noche en casa, " + title; }
  else if (parts[0] === "comprar") { html = viewShopping(); nav = "inventory"; title = "Compras · " + title; }
  else if (parts[0] === "ingrediente") {
    const id = decodeURIComponent(parts[1] ?? "");
    html = viewIngredient(id); nav = "inventory";
    title = (ingredientsById()[id]?.name ?? "Ingrediente") + " · barra de autor";
  }
  else if (parts[0] === "inventario") { html = viewInventory(); nav = "inventory"; title = "Mi barra · " + title; }
  else if (parts[0] === "ajustes") { html = viewSettings(); nav = "settings"; title = "Respaldo · " + title; }
  else { html = viewHome(); nav = "home"; }
  const inBar = parts[0] === "barra";
  document.body.classList.toggle("bar-mode", inBar);
  document.body.classList.toggle("menu-mode", parts[0] === "noche" && parts[2] === "carta");
  setWakeLock(inBar);
  // Al redibujar la misma vista, los bloques que estaban abiertos siguen abiertos.
  const open = focus ? [] : [...main.querySelectorAll("details[id][open]")].map((d) => d.id);
  main.innerHTML = html;
  for (const id of open) document.getElementById(id)?.setAttribute("open", "");
  document.title = title;
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === nav) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (focus) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  if (parts[0] === "familias") settleFamily(focus);
}

// Re-render conservando el foco del buscador.
function rerenderKeepingSearch() {
  const input = document.getElementById("q");
  const pos = input?.selectionStart;
  render();
  const next = document.getElementById("q");
  if (input && next) { next.focus(); next.setSelectionRange(pos, pos); }
}

// Re-render conservando el foco en el mismo control: los botones de más y menos se pulsan varias veces seguidas.
function rerenderKeepingFocus(el) {
  const key = Object.entries(el.dataset).map(([k, v]) => `[data-${k}="${CSS.escape(v)}"]`).join("");
  const y = window.scrollY;
  render();
  document.querySelector(key)?.focus({ preventScroll: true });
  window.scrollTo(0, y);
}

function respread(night) {
  const servings = splitServings(night.menu.length, night.options.guests * night.options.perGuest);
  night.menu.forEach((m, i) => { m.servings = servings[i]; });
  persist();
}

function addShoppingText() {
  const input = document.getElementById("shop-text");
  const text = input?.value.trim();
  if (!text) return;
  // Si escribe el nombre de un ingrediente conocido, se agrega como tal: al comprarlo pasa a la barra.
  const known = allIngredients().find((i) => normalizeText(i.name) === normalizeText(text));
  app.state.shopping.items.push(known ? { id: newId("s"), ingredientId: known.id } : { id: newId("s"), text });
  if (known) app.state.shopping.skip = app.state.shopping.skip.filter((x) => x !== known.id);
  persist();
  render();
  document.getElementById("shop-text")?.focus();
}

// ───────── EVENT HANDLERS ─────────

function onClick(e) {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const { action, id, value } = el.dataset;
  const prefs = app.state.preferences;
  switch (action) {
    case "sug-close":
      closeSuggestions();
      document.getElementById("recipe-results").scrollIntoView({ block: "start" });
      break;
    case "show-hidden":
      app.state.preferences.availabilityFilter = "all";
      app.state.preferences.profileFilter = [];
      persist();
      render();
      break;
    case "more-recipes":
      app.ui.recipeLimit += PAGE_SIZE;
      render();
      break;
    case "idea-goal":
      setIdeaPref({ goal: value });
      rerenderKeepingFocus(el);
      break;
    case "idea-copy":
      if (!ideaMissingAsk()) copyIdeaMessage();
      break;
    case "idea-share":
      if (!ideaMissingAsk()) share("Ideas para mi barra", ideaMessage());
      break;
    case "idea-read":
      app.ui.ideas.list = readIdeas(app.ui.ideas.text, allIngredients());
      app.ui.ideas.saved = {};
      rerenderKeepingFocus(el);
      document.getElementById("idea-list")?.scrollIntoView({ block: "start" });
      break;
    case "idea-save": {
      const k = Number(el.dataset.idea);
      const draft = ideaToDraft(app.ui.ideas.list[k], ingredientsById(), ideaParent());
      app.state.lab.push(draft);
      app.ui.ideas.saved[k] = draft.id;
      persist();
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      document.querySelector(`a[href="#/lab/${draft.id}"]`)?.focus({ preventScroll: true });
      break;
    }
    case "fam-open":
      app.ui.family.open = app.ui.family.open === id ? null : id;
      rerenderKeepingFocus(el);
      break;
    case "avail":
      app.ui.recipeLimit = PAGE_SIZE;
      prefs.availabilityFilter = value;
      persist();
      history.replaceState(null, "", "#/recetas");
      render();
      break;
    case "tag":
      app.ui.recipeLimit = PAGE_SIZE;
      prefs.profileFilter = prefs.profileFilter.includes(value) ? prefs.profileFilter.filter((t) => t !== value) : [...prefs.profileFilter, value];
      persist();
      render();
      break;
    case "fav":
      updateUser(id, { favorite: !userEntry(id).favorite });
      render();
      break;
    case "rate": {
      const n = Number(value);
      updateUser(id, { rating: userEntry(id).rating === n ? 0 : n });
      render();
      break;
    }
    case "unit":
      prefs.unit = value;
      persist();
      render();
      break;
    case "inv": {
      app.state.inventory[id] = { ...(app.state.inventory[id] ?? {}), status: el.dataset.status };
      // Si cambió, vuelve a contar para las compras aunque antes se haya quitado de la lista.
      app.state.shopping.skip = app.state.shopping.skip.filter((x) => x !== id);
      persist();
      if (["low", "empty"].includes(el.dataset.status)) toast(`${ingredientName(id)} quedó en la lista de compras.`);
      render();
      document.querySelector(`[data-action="inv"][data-id="${CSS.escape(id)}"][data-status="${el.dataset.status}"]`)?.focus({ preventScroll: true });
      break;
    }
    case "shop-got": {
      const row = shoppingList(app.state.inventory, app.state.shopping).find((r) => r.key === el.dataset.key);
      if (!row) break;
      if (row.ingredientId) app.state.inventory[row.ingredientId] = { ...(app.state.inventory[row.ingredientId] ?? {}), status: "available" };
      app.state.shopping.items = app.state.shopping.items.filter((x) => (x.ingredientId ?? x.id) !== row.key);
      persist();
      toast(row.ingredientId ? `${shopName(row)} está en tu barra.` : `${shopName(row)}: listo.`);
      render();
      break;
    }
    case "shop-remove": {
      const key = el.dataset.key;
      app.state.shopping.items = app.state.shopping.items.filter((x) => (x.ingredientId ?? x.id) !== key);
      if (app.state.inventory[key]) app.state.shopping.skip = [...new Set([...app.state.shopping.skip, key])];
      persist();
      render();
      break;
    }
    case "shop-suggest":
      app.state.shopping.items.push({ id: newId("s"), ingredientId: id, reason: Number(value) ? `suma ${value} ${value === "1" ? "receta" : "recetas"}` : "mejora recetas que hoy salen con sustituto" });
      app.state.shopping.skip = app.state.shopping.skip.filter((x) => x !== id);
      persist();
      render();
      break;
    case "shop-add":
      addShoppingText();
      break;
    case "shop-share":
      share("Lista de compras", shoppingText());
      break;
    case "night-set": {
      const d = nightDraft();
      const [min, max] = { ...NIGHT_LIMITS, maxBuy: [0, 4] }[el.dataset.field];
      d[el.dataset.field] = Math.min(max, Math.max(min, d[el.dataset.field] + Number(value)));
      rerenderKeepingFocus(el);
      break;
    }
    case "night-tag": {
      const d = nightDraft();
      d.profile = d.profile.includes(value) ? d.profile.filter((t) => t !== value) : [...d.profile, value];
      rerenderKeepingFocus(el);
      break;
    }
    case "night-create": {
      const { name, date, ...options } = nightDraft();
      const chosen = planMenu({ ...nightContext(), options, seed: Date.now() % 100000 });
      if (!chosen.length) { toast("Con lo que hay en tu barra no sale ninguna receta. Prueba aceptando comprar algo."); break; }
      const servings = splitServings(chosen.length, options.guests * options.perGuest);
      const night = { id: newId("n"), name: name.trim() || "Noche en casa", date, options, menu: chosen.map((m, i) => ({ recipeId: m.recipeId, servings: servings[i], reasons: m.reasons })), rejected: [], done: [], createdAt: new Date().toISOString() };
      app.state.nights.push(night);
      app.ui.night = null;
      persist();
      if (chosen.length < options.size) toast(`Solo salieron ${chosen.length} que combinen con tu barra.`);
      location.hash = `#/noche/${night.id}`;
      break;
    }
    case "night-resize": {
      const n = nightById(id);
      const [min, max] = NIGHT_LIMITS[el.dataset.field];
      n.options[el.dataset.field] = Math.min(max, Math.max(min, n.options[el.dataset.field] + Number(value)));
      respread(n);
      rerenderKeepingFocus(el);
      break;
    }
    case "night-servings": {
      const m = nightById(id).menu.find((x) => x.recipeId === el.dataset.recipe);
      m.servings = Math.min(60, Math.max(1, m.servings + Number(value)));
      persist();
      rerenderKeepingFocus(el);
      break;
    }
    case "night-swap":
    case "night-more": {
      const n = nightById(id);
      const out = action === "night-swap" ? el.dataset.recipe : null;
      const keep = n.menu.map((m) => m.recipeId).filter((r) => r !== out);
      const rejected = out ? [...new Set([...n.rejected, out])] : n.rejected;
      const next = planMenu({ ...nightContext(), options: { ...n.options, size: keep.length + 1 }, keep, exclude: rejected, seed: Date.now() % 100000 });
      const added = next.find((m) => !keep.includes(m.recipeId));
      if (!added) { toast("No queda otra que combine con esta carta."); break; }
      n.rejected = rejected;
      const spot = n.menu.find((m) => m.recipeId === out);
      n.menu = n.menu.filter((m) => m.recipeId !== out).concat({ recipeId: added.recipeId, servings: spot?.servings ?? 1, reasons: added.reasons });
      n.menu = sortMenu(n.menu, recipesById(), ingredientsById());
      if (!spot) respread(n);
      persist();
      toast(`${recipesById()[added.recipeId].name} entra a la carta.`);
      render();
      break;
    }
    case "night-drop": {
      const n = nightById(id);
      n.menu = n.menu.filter((m) => m.recipeId !== el.dataset.recipe);
      n.rejected = [...new Set([...n.rejected, el.dataset.recipe])];
      respread(n);
      render();
      break;
    }
    case "night-done": {
      const n = nightById(id);
      n.done = n.done.includes(value) ? n.done.filter((x) => x !== value) : [...n.done, value];
      persist();
      rerenderKeepingFocus(el);
      break;
    }
    case "night-shop": {
      const n = nightById(id);
      const needs = nightNeeds({ menu: nightRecipes(n), recipesById: recipesById(), inventory: app.state.inventory, ingredientsById: ingredientsById() });
      // Se reemplaza lo que esta noche haya puesto antes: así no se duplica si la carta cambió.
      app.state.shopping.items = app.state.shopping.items.filter((x) => x.nightId !== id).concat(nightShopping(needs, n.name).map((x) => ({ id: newId("s"), nightId: id, ...x })));
      app.state.shopping.skip = app.state.shopping.skip.filter((x) => !needs.ingredients.some((i) => i.ingredientId === x && i.state !== "ok"));
      persist();
      toast("Agregado a la lista de compras.");
      location.hash = "#/comprar";
      break;
    }
    case "night-share": {
      const n = nightById(id);
      share(n.name, `${n.name}\n\n${nightRecipes(n).map((m) => `${recipesById()[m.recipeId].name}\n${describe(recipesById()[m.recipeId])}`).join("\n\n")}`);
      break;
    }
    case "night-delete-confirm":
      app.state.nights = app.state.nights.filter((n) => n.id !== id);
      app.state.shopping.items = app.state.shopping.items.filter((x) => x.nightId !== id);
      app.ui.confirmDelete = null;
      persist();
      toast("Noche borrada.");
      location.hash = "#/noche";
      break;
    case "variant-create": {
      const parent = recipesById()[id];
      const ev = evaluateRecipe(parent, app.state.inventory, ingredientsById());
      // La variante parte del spec que estás viendo (con ajustes y alternativas aplicados), nunca toca el original.
      const draft = newDraft({ ...adjusted(parent, ev).recipe, id: parent.id }, { name: suggestVariantName(parent, app.state.recipes) });
      app.state.lab.push(draft);
      persist();
      location.hash = `#/lab/${draft.id}`;
      break;
    }
    case "lab-new": {
      const draft = newDraft(null);
      app.state.lab.push(draft);
      persist();
      location.hash = `#/lab/${draft.id}`;
      break;
    }
    case "lab-dup": {
      const d = app.state.lab.find((x) => x.id === id);
      const copy = duplicateDraft(d);
      app.state.lab.push(copy);
      persist();
      toast("Borrador duplicado.");
      location.hash = `#/lab/${copy.id}`;
      break;
    }
    case "lab-delete":
    case "recipe-delete":
      app.ui.confirmDelete = id;
      render();
      break;
    case "cancel-delete":
      app.ui.confirmDelete = null;
      render();
      break;
    case "lab-delete-confirm":
      app.state.lab = app.state.lab.filter((x) => x.id !== id);
      app.ui.confirmDelete = null;
      persist();
      toast("Borrador eliminado.");
      location.hash = "#/lab";
      break;
    case "recipe-delete-confirm":
      app.state.recipes = app.state.recipes.filter((x) => x.id !== id);
      delete app.state.userState[id];
      app.ui.confirmDelete = null;
      persist();
      toast("Receta personal eliminada. Su historial se conserva.");
      location.hash = "#/lab";
      break;
    case "lab-add-ing": {
      const d = currentDraft();
      d.ingredients.push({ ingredientId: "", amount: "", unit: "ml", role: d.ingredients.length ? "modifier" : "base" });
      touchDraft(d);
      render();
      document.getElementById(`ing-${d.ingredients.length - 1}`)?.focus();
      break;
    }
    case "lab-remove-ing": {
      const d = currentDraft();
      d.ingredients.splice(Number(el.dataset.index), 1);
      touchDraft(d);
      render();
      break;
    }
    case "lab-tag": {
      const d = currentDraft();
      d.profile = d.profile.includes(value) ? d.profile.filter((t) => t !== value) : [...d.profile, value];
      touchDraft(d);
      render();
      break;
    }
    case "lab-convert": {
      const d = app.state.lab.find((x) => x.id === id);
      const errors = validateDraft(d, ingredientsById());
      app.ui.labErrors = errors;
      if (errors.length) { render(); break; }
      const taken = new Set(allRecipes().map((r) => r.id));
      const recipe = draftToRecipe(d, taken);
      app.state.recipes.push(recipe);
      app.state.userState[recipe.id] = { favorite: false, rating: 0, status: "pending", notes: d.notes ?? "" };
      persist();
      toast(`“${recipe.name}” guardada en tus recetas. El borrador sigue en el Laboratorio.`);
      location.hash = `#/receta/${recipe.id}`;
      break;
    }
    case "taste": {
      // Tocar de nuevo la misma respuesta la borra: "no lo he probado" es no responder.
      const tastes = { ...(app.state.preferences.tastes ?? {}) };
      if (tastes[id] === Number(value)) delete tastes[id];
      else tastes[id] = Number(value);
      app.state.preferences.tastes = tastes;
      persist();
      rerenderKeepingFocus(el);
      break;
    }
    case "today-tag":
      app.ui.todaySeen = [];
      app.ui.todayProfile = app.ui.todayProfile.includes(value) ? app.ui.todayProfile.filter((t) => t !== value) : [...app.ui.todayProfile, value];
      render();
      break;
    case "today-next":
      app.ui.todayOffset += 1;
      app.ui.todaySeen = [...app.ui.todaySeen, ...(app.ui.todayShown ?? [])];
      render();
      break;
    case "today-reset":
      app.ui.todaySeen = [];
      app.ui.todayOffset = 0;
      render();
      break;
    case "toggle-prices":
      app.ui.showPrices = !app.ui.showPrices;
      render();
      break;
    case "spec":
      updateUser(id, { specId: value });
      indexCache = null;
      app.ui.adjust[id] = undefined;
      app.ui.bar = null;
      render();
      break;
    case "bar-view":
      prefs.barView = value;
      persist();
      render();
      break;
    case "bar-how":
      app.ui.bar.how = !app.ui.bar.how;
      render();
      document.querySelector('[data-action="bar-how"]')?.focus({ preventScroll: true });
      break;
    case "bar-prev":
    case "bar-next":
      app.ui.bar.step = Math.max(0, app.ui.bar.step + (action === "bar-next" ? 1 : -1));
      render();
      // El botón pulsado se vuelve a dibujar: se recupera el foco para seguir avanzando con el teclado.
      (document.querySelector(`[data-action="${action}"]:not([disabled])`) ?? document.querySelector(".guided-nav .btn:not([disabled])"))?.focus({ preventScroll: true });
      break;
    case "adjust":
      app.ui.adjust[id] = { ...adjustmentsFor(id), [el.dataset.kind]: value };
      render();
      break;
    case "bar-check": {
      const s = app.ui.bar;
      const i = Number(value);
      s.checked = s.checked.includes(i) ? s.checked.filter((x) => x !== i) : [...s.checked, i];
      el.setAttribute("aria-pressed", String(s.checked.includes(i)));
      break;
    }
    case "timer-add":
      timer.add(Number(value));
      break;
    case "timer-toggle":
      if (timer.running) timer.pause(); else timer.start();
      break;
    case "timer-reset":
      timer.reset();
      break;
    case "session-rate": {
      const n = Number(value);
      app.ui.bar.rating = app.ui.bar.rating === n ? 0 : n;
      render();
      break;
    }
    case "log": {
      const recipe = recipesById()[id];
      const ev = evaluateRecipe(recipe, app.state.inventory, ingredientsById());
      const adjNow = adjusted(recipe, ev);
      const scaledNow = scaleRecipe(adjNow.recipe, prefs.servings, prefs.unit);
      const entry = createHistoryEntry(recipe, ev, scaledNow, { rating: app.ui.bar.rating, notes: app.ui.bar.notes,
        // Solo se registran los ajustes que efectivamente cambiaron la receta.
        adjustments: {
          intensity: adjNow.effect.intensity ? adjNow.adjustments.intensity : "standard",
          balance: adjNow.effect.balance ? adjNow.adjustments.balance : "balance"
        } });
      app.state.history.push(entry);
      if (userEntry(id).status !== "tested") updateUser(id, { status: "tested" });
      persist();
      app.ui.bar = null;
      timer.reset();
      toast("Preparación registrada.");
      location.hash = `#/receta/${id}`;
      break;
    }
    case "export":
      downloadBackup();
      break;
    case "import-merge":
    case "import-replace": {
      const strategy = action === "import-merge" ? "merge" : "replace";
      try {
        const { state, report } = applyImport(app.state, app.ui.pendingImport.validation, strategy, catalog);
        app.state = state;
        app.ui.pendingImport = null;
        persist();
        toast(report.join(" "));
      } catch (err) {
        toast(err.message);
      }
      render();
      break;
    }
    case "import-cancel":
      app.ui.pendingImport = null;
      render();
      break;
    case "reset":
      app.ui.confirmReset = true;
      render();
      break;
    case "reset-cancel":
      app.ui.confirmReset = false;
      render();
      break;
    case "reset-confirm":
      resetState();
      app.state = defaults();
      app.ui.confirmReset = false;
      persist();
      toast("Datos reiniciados.");
      render();
      break;
  }
}

function closeSuggestions() {
  app.ui.suggest = false;
  const box = document.getElementById("suggestions");
  if (box) box.innerHTML = "";
}

function onKeydown(e) {
  if (e.key === "Enter" && e.target.id === "shop-text") addShoppingText();
  // Sugerencias: flechas para recorrerlas, Enter para quedarse con la lista, Escape para cerrarlas.
  if (!document.getElementById("suggestions")?.childElementCount) return;
  const input = document.getElementById("q");
  if (e.key === "Escape") { closeSuggestions(); input.focus(); e.preventDefault(); return; }
  if (e.key === "Enter" && e.target === input) { closeSuggestions(); input.blur(); return; }
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const stops = [input, ...document.querySelectorAll("#suggestions a, #suggestions button")];
  const at = stops.indexOf(e.target);
  if (at < 0) return;
  stops[Math.min(stops.length - 1, Math.max(0, at + (e.key === "ArrowDown" ? 1 : -1)))].focus();
  e.preventDefault();
}

function onInput(e) {
  const el = e.target;
  if (el.dataset.action === "search") {
    app.ui.query = el.value;
    app.ui.recipeLimit = PAGE_SIZE;
    app.ui.suggest = true;
    document.getElementById("suggestions").innerHTML = suggestionsHtml();
    document.getElementById("recipe-results").innerHTML = recipeResults();
  } else if (el.dataset.action === "inv-search") {
    app.ui.invQuery = el.value;
    rerenderKeepingSearch();
  } else if (el.dataset.action === "night-draft") {
    nightDraft()[el.dataset.field] = el.value;
  } else if (el.dataset.action === "lab-field" && el.tagName !== "SELECT") {
    const d = currentDraft();
    if (d) { d[el.dataset.field] = el.value; touchDraft(d); }
  } else if (el.dataset.action === "lab-ing" && el.dataset.field === "amount") {
    const d = currentDraft();
    if (d) {
      const n = Number(el.value.replace(",", "."));
      d.ingredients[Number(el.dataset.index)].amount = el.value.trim() === "" ? "" : (Number.isFinite(n) ? n : el.value);
      touchDraft(d);
    }
  } else if (el.dataset.action === "idea-extra") {
    // Sin re-renderizar, para no perder el cursor; el mensaje de abajo se actualiza solo.
    app.state.preferences.ideas = { ...ideaPrefs(), extra: el.value };
    document.querySelector("#idea-msg pre").textContent = ideaMessage();
    clearTimeout(onInput.timer);
    onInput.timer = setTimeout(persist, 400);
  } else if (el.dataset.action === "idea-text") {
    app.ui.ideas.text = el.value;
  } else if (el.dataset.action === "session-notes") {
    if (app.ui.bar) app.ui.bar.notes = el.value;
  } else if (el.dataset.action === "notes") {
    // Se guarda sin re-renderizar para no perder el cursor.
    app.state.userState[el.dataset.id] = { ...userEntry(el.dataset.id), notes: el.value };
    clearTimeout(onInput.timer);
    onInput.timer = setTimeout(persist, 400);
  }
}

function onChange(e) {
  const el = e.target;
  const { action, id } = el.dataset;
  if (action === "lab-field" && el.tagName === "SELECT") {
    const d = currentDraft();
    if (el.dataset.field === "ice") d.ice = { serve: el.value }; else d[el.dataset.field] = el.value;
    touchDraft(d);
    return;
  }
  if (action === "lab-ing" && el.dataset.field !== "amount") {
    const d = currentDraft();
    const line = d.ingredients[Number(el.dataset.index)];
    if (el.dataset.field === "top") line.top = el.checked || undefined;
    else line[el.dataset.field] = el.value;
    touchDraft(d);
    return;
  }
  if (action === "idea-pref") {
    setIdeaPref({ [el.dataset.field]: el.type === "checkbox" ? el.checked : el.value });
    rerenderKeepingFocus(el);
    return;
  }
  if (action === "idea-pick") {
    if (!el.value) return;
    const line = app.ui.ideas.list[Number(el.dataset.idea)].lines[Number(el.dataset.index)];
    line.ingredientId = el.value;
    line.chosen = true;
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    document.querySelector(`[data-action="idea-save"][data-idea="${el.dataset.idea}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === "family-pick") {
    if (el.value) location.hash = `#/familias/${encodeURIComponent(el.value)}`;
    return;
  }
  if (action === "compare-pick") {
    const { params } = parseRoute();
    const ids = (params.get("ids") ?? "").split(",");
    ids[Number(el.dataset.index)] = el.value;
    const clean = ids.filter(Boolean);
    history.replaceState(null, "", `#/comparar?ids=${encodeURIComponent(clean.join(","))}`);
    render();
    document.getElementById(`cmp-${el.dataset.index}`)?.focus();
    return;
  }
  if (action === "inv-price") {
    const raw = el.value.replace(/[^\d]/g, "");
    const item = { ...(app.state.inventory[id] ?? { status: "out" }) };
    if (raw) item[el.dataset.field] = Number(raw); else delete item[el.dataset.field];
    app.state.inventory[id] = item;
    persist();
    return;
  }
  if (action === "night-pick" && el.value) {
    const n = nightById(id);
    n.menu = sortMenu([...n.menu, { recipeId: el.value, servings: 1, reasons: [] }], recipesById(), ingredientsById());
    respread(n);
    render();
    return;
  }
  if (action === "servings") {
    app.state.preferences.servings = Number(el.value);
    persist();
    render();
  } else if (action === "status") {
    updateUser(id, { status: el.value });
    toast(`Estado: ${STATUS_LABELS[el.value]}.`);
  } else if (action === "notes") {
    persist();
  } else if (action === "import-file" && el.files?.[0]) {
    readImportFile(el.files[0]);
  }
}

function downloadBackup() {
  try {
    const data = JSON.stringify(exportBackup(app.state), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = backupFileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Respaldo exportado.");
  } catch {
    toast("No se pudo generar el respaldo.");
  }
}

function readImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const validation = validateBackup(String(reader.result), app.state, catalog);
    app.ui.pendingImport = { fileName: file.name, validation };
    render();
  };
  reader.onerror = () => toast("No se pudo leer el archivo.");
  reader.readAsText(file);
}

// ───────── INIT ─────────

function init() {
  try {
    const { state, mode, warnings } = loadState(defaults());
    app.state = state;
    app.storageMode = mode;
    if (warnings.length) toast(warnings.join(" "));
  } catch (err) {
    app.state = defaults();
    app.storageMode = "memory";
    toast(`No se pudieron leer los datos guardados (${err.message}). Se usa el estado inicial.`);
  }
  persist();
  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);
  document.addEventListener("change", onChange);
  document.addEventListener("keydown", onKeydown);
  // Si una ilustración no carga, se cae a la genérica. Los eventos error no burbujean: se captura.
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (el instanceof HTMLImageElement && el.dataset.fallback && !el.src.endsWith(el.dataset.fallback)) el.src = el.dataset.fallback;
  }, true);
  window.addEventListener("hashchange", () => { app.ui.suggest = false; app.ui.confirmReset = false; app.ui.confirmDelete = null; app.ui.labErrors = []; render({ focus: true }); });
  render();
  settleFamily(true);
  registerServiceWorker();
}

// PWA (§33): solo en http(s); en file:// el navegador no permite service workers.
function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
  navigator.serviceWorker.register("service-worker.js").catch(() => { /* sin modo offline */ });
  // Las ilustraciones se guardan aparte y en segundo plano: no bloquean la instalación ni se bajan de nuevo en cada versión.
  const urls = [GENERIC_IMAGE, ...catalog.recipes.map((r) => r.image).filter(Boolean)].flatMap((img) => [img.thumb, img.src]);
  navigator.serviceWorker.ready
    .then((reg) => reg.active?.postMessage({ type: "guardar-ilustraciones", urls }))
    .catch(() => { /* sin modo offline */ });
}

init();
