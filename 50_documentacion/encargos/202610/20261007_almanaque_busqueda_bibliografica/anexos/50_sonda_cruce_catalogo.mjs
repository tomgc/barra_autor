// Sonda del encargo 20261007_almanaque_busqueda_bibliografica (barra de autor).
// Cruza una lista de nombres (uno por línea) contra el catálogo, por nombre normalizado y por id.
// Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_sonda_cruce_catalogo.mjs <nombres.txt>
// Salida: una línea "nombre | sí | <id>", "nombre | revisar | <id>" o "nombre | no |" por nombre, y al final "nombres=N si=a revisar=b no=c".
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const imp = (rel) => import(pathToFileURL(join(process.cwd(), rel)).href);
const [listPath] = process.argv.slice(2);
if (!listPath) { console.log("uso: node <sonda> <nombres.txt>"); process.exit(2); }
const { RECIPES } = await imp("data/recipes.js");
const { normalizeText } = await imp("js/util.js");
// Misma normalización que 50_sonda_validar_candidatas.mjs.
const norm = (t) => normalizeText(String(t ?? "").replace(/[‘’]/g, "'").replace(/\([^)]*\)/g, " ")).replace(/^(the|el|la|los|las)\s+/, "").replace(/\s+/g, " ").trim();
const slug = (t) => norm(t).replace(/['.#&]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const key = (t) => norm(t).replace(/[\s-]+/g, "");
const cat = RECIPES.map((r) => ({ id: r.id, n: norm(r.name), k: key(r.name) }));
const names = readFileSync(listPath, "utf8").split("\n").map((x) => x.trim()).filter(Boolean);
const c = { si: 0, revisar: 0, no: 0 };
for (const name of names) {
  const n = norm(name), s = slug(name);
  const exact = cat.find((r) => r.k === key(name) || r.id === s);
  const near = exact ? null : cat.find((r) => r.n.startsWith(n + " ") || n.startsWith(r.n + " ") || r.id.startsWith(s + "-"));
  const v = exact ? "sí" : near ? "revisar" : "no";
  c[v === "sí" ? "si" : v]++;
  console.log(`${name} | ${v} | ${(exact ?? near)?.id ?? ""}`);
}
console.log(`nombres=${names.length} si=${c.si} revisar=${c.revisar} no=${c.no}`);
