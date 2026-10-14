// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Genera la tabla de validación para Tomás desde las candidatas (nunca se escribe a mano).
// Uso, desde la raíz del repo:
//   node <EXPEDIENTE>/anexos/50_sonda_tabla_validacion.mjs <candidatas.json> <ingredientes_nuevos.json> > <salida.md>
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const imp = (rel) => import(pathToFileURL(join(root, rel)).href);
const [candPath, ingPath] = process.argv.slice(2);
if (!candPath || !ingPath) { console.error("uso: node <sonda> <candidatas.json> <ingredientes_nuevos.json>"); process.exit(2); }
const CANDS = JSON.parse(readFileSync(candPath, "utf8"));
const NEWING = JSON.parse(readFileSync(ingPath, "utf8"));
const { INGREDIENTS } = await imp("data/ingredients.js");
const { practicalAmount, formatAmount, VOLUME_UNITS } = await imp("js/units.js");
const { evaluateRecipe, initialInventory } = await imp("js/engine/matching.js");
const ingById = Object.fromEntries([...INGREDIENTS, ...NEWING].map((i) => [i.id, i]));
const inv = initialInventory([...INGREDIENTS, ...NEWING]);
const candIds = new Set(CANDS.map((r) => r.id));
// Disponibilidad con el motor de la app (cuenta sustitutos y alternativas como disponibles).
const fitOf = (r) => { const n = evaluateRecipe(r, inv, ingById).missingCount; return n === 0 ? "now" : n >= 3 ? "3+" : String(n); };

const SOURCE = { classic: "clásico", riff: "riff", author: "autor", personal: "personal" };
const FIT = { now: "hoy", "1": "falta 1", "2": "faltan 2", "3+": "faltan 3 o más" };
const ORDER = { now: 0, "1": 1, "2": 2, "3+": 3 };
const METHOD = { stir: "stir", shake: "shake", build: "build", blend: "licuado" };
const ICE = { none: "sin hielo", cubes: "cubos", "large-cube": "cubo grande", crushed: "picado" };
const cell = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
const qty = (l) => {
  const base = formatAmount({ amount: l.amount, unit: l.unit }, { fractions: false });
  if (!VOLUME_UNITS.has(l.unit)) return base;
  const other = practicalAmount(l.amount, l.unit, l.unit === "ml" ? "oz" : "ml");
  return `${base} (${formatAmount(other)})`;
};
const line = (l) => `${ingById[l.ingredientId]?.name ?? l.ingredientId} ${qty(l)}${l.top ? ", completa el vaso" : ""}${l.optional ? ", opcional" : ""}`;

const rows = CANDS.map((r) => ({ ...r, fit: fitOf(r) })).sort((a, b) => ORDER[a.fit] - ORDER[b.fit] || (a.family ?? "").localeCompare(b.family ?? "", "es") || (a.name ?? "").localeCompare(b.name ?? "", "es"));
const out = [];
out.push(`# Candidatas al almanaque: tabla de validación`, ``, `Generada por \`50_sonda_tabla_validacion.mjs\` desde \`50_candidatas.json\` (${CANDS.length} candidatas, ${NEWING.length} ingredientes nuevos). Orden: disponibilidad con el inventario inicial, familia, nombre.`, ``);
out.push(`| # | Receta | id | Tipo | Familia | Disponibilidad | Spec | Método · hielo · vaso · garnish | Referencias | Discrepancias entre fuentes |`, `|---|---|---|---|---|---|---|---|---|---|`);
rows.forEach((r, i) => {
  const spec = r.ingredients.map(line).join(" · ");
  const prep = [METHOD[r.method] ?? r.method, ICE[r.ice?.serve] ?? r.ice?.serve, r.glass, r.garnish].join(" · ");
  const refs = r.references.map((x) => `[${x.label}](${x.url})`).join(", ");
  out.push(`| ${i + 1} | ${cell(r.name)} | \`${r.id}\` | ${SOURCE[r.source] ?? r.source} | ${cell(r.family)} | ${FIT[r.fit]} | ${cell(spec)} | ${cell(prep)} | ${cell(refs)} | ${cell(r.review?.discrepancies ?? "ninguna")}${r.parentId && candIds.has(r.parentId) ? ` (depende de ${r.parentId})` : ""} |`);
});
out.push(``, `## Ingredientes nuevos`, ``, `| id | Nombre | Categoría | ABV | Marcas de referencia |`, `|---|---|---|---|---|`);
for (const n of NEWING) out.push(`| \`${n.id}\` | ${cell(n.name)} | ${n.category} | ${n.abv} | ${cell((n.brands ?? []).join(", ") || "ninguna")} |`);
console.log(out.join("\n"));
