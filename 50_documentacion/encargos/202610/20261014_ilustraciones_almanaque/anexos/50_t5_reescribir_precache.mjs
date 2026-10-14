// Herramienta de T5 del encargo 20261014_ilustraciones_almanaque (barra de autor).
// Reescribe en service-worker.js el bloque contiguo de entradas "./assets/cocktails/*.webp" de PRECACHE
// con <id>.webp y <id>-256.webp de cada receta de data/recipes.js más _generica, en orden de sort() por defecto,
// y cambia CACHE_VERSION de <actual> a <nueva>. Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_t5_reescribir_precache.mjs <actual> <nueva> [--prueba]
// Con --prueba imprime la misma línea de salida y no escribe nada (pasada de impresión previa).
// Salida: "bloque=<inicio>-<fin> antes=<n> despues=<m> cache=<actual>-><nueva>" (más " prueba=sin_escribir" con --prueba).
// Código 0 escrito, o calculado sin escribir con --prueba; 1 sin escribir (bloque no contiguo o CACHE_VERSION distinto
// de <actual>); 2 uso o lectura, incluido un tercer argumento distinto de --prueba.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const [actual, nueva, modo] = process.argv.slice(2);
const prueba = modo === "--prueba";
if (!actual || !nueva || (modo && !prueba)) { console.log("uso: node <herramienta> <cache_actual> <cache_nueva> [--prueba]"); process.exit(2); }
const swPath = join(root, "service-worker.js");
let sw, RECIPES;
try {
  sw = readFileSync(swPath, "utf8");
  ({ RECIPES } = await import(pathToFileURL(join(root, "data/recipes.js")).href));
} catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }
const lineas = sw.split("\n");
const idx = lineas.map((l, i) => (/^  "\.\/assets\/cocktails\/[^"]+\.webp",$/.test(l) ? i : -1)).filter((i) => i >= 0);
if (idx.length === 0 || idx[idx.length - 1] - idx[0] + 1 !== idx.length) { console.log("ERROR bloque de webp vacío o no contiguo"); process.exit(1); }
const decl = `const CACHE_VERSION = "${actual}";`;
if (lineas.filter((l) => l === decl).length !== 1) { console.log(`ERROR CACHE_VERSION distinto de ${actual}`); process.exit(1); }
const nuevas = ["_generica", ...RECIPES.map((r) => r.id)]
  .flatMap((id) => [`assets/cocktails/${id}.webp`, `assets/cocktails/${id}-256.webp`])
  .sort()
  .map((p) => `  "./${p}",`);
const inicio = idx[0], fin = idx[idx.length - 1];
lineas.splice(inicio, idx.length, ...nuevas);
const salida = lineas.map((l) => (l === decl ? `const CACHE_VERSION = "${nueva}";` : l)).join("\n");
if (!prueba) writeFileSync(swPath, salida);
console.log(`bloque=${inicio + 1}-${fin + 1} antes=${idx.length} despues=${nuevas.length} cache=${actual}->${nueva}${prueba ? " prueba=sin_escribir" : ""}`);
