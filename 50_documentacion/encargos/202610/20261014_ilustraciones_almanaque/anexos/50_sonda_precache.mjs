// Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): PRECACHE de ilustraciones.
// Uso, desde la raíz del repo: node <EXPEDIENTE>/anexos/50_sonda_precache.mjs [ruta_service_worker]
// Sin argumento lee service-worker.js. Compara las entradas "./assets/cocktails/*.webp" del archivo
// con las esperadas (<id>.webp y <id>-256.webp por receta de data/recipes.js, más _generica.webp y
// _generica-256.webp) y revisa que cada entrada exista en disco.
// Salida: "precache_webp=N esperadas=E faltan=F sobran=S inexistentes=X cache=<CACHE_VERSION>",
// y una línea "FALTA|SOBRA|INEXISTENTE <ruta>" por diferencia. Código 0 sin diferencias, 1 con diferencias, 2 lectura.
import { readFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join, isAbsolute } from "node:path";

const root = process.cwd();
const arg = process.argv[2];
const swPath = arg ? (isAbsolute(arg) ? arg : join(root, arg)) : join(root, "service-worker.js");
let sw, RECIPES;
try {
  sw = readFileSync(swPath, "utf8");
  ({ RECIPES } = await import(pathToFileURL(join(root, "data/recipes.js")).href));
} catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }

const cache = (sw.match(/const CACHE_VERSION = "([^"]+)"/) ?? [])[1] ?? "NO_ENCONTRADO";
const listadas = [...sw.matchAll(/"\.\/(assets\/cocktails\/[^"]+\.webp)"/g)].map((m) => m[1]);
const esperadas = ["_generica", ...RECIPES.map((r) => r.id)].flatMap((id) => [`assets/cocktails/${id}.webp`, `assets/cocktails/${id}-256.webp`]);
const setL = new Set(listadas), setE = new Set(esperadas);
const faltan = esperadas.filter((p) => !setL.has(p));
const sobran = listadas.filter((p) => !setE.has(p));
const inexistentes = listadas.filter((p) => !existsSync(join(root, p)));
console.log(`precache_webp=${listadas.length} esperadas=${esperadas.length} faltan=${faltan.length} sobran=${sobran.length} inexistentes=${inexistentes.length} cache=${cache}`);
for (const p of faltan) console.log(`FALTA ${p}`);
for (const p of sobran) console.log(`SOBRA ${p}`);
for (const p of inexistentes) console.log(`INEXISTENTE ${p}`);
process.exit(faltan.length || sobran.length || inexistentes.length ? 1 : 0);
