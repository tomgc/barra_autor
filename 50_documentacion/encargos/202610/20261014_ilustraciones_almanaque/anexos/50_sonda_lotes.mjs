// Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): reparte en lotes las recetas sin SVG.
// Uso, desde la raíz del repo: node <EXPEDIENTE>/anexos/50_sonda_lotes.mjs [modulo_recetas.mjs]
// Sin argumento lee data/recipes.js. Escribe en stdout una línea de resumen y luego el TSV
// "lote<TAB>id<TAB>familia<TAB>glass<TAB>ice<TAB>garnish", ordenado por familia (orden de FAMILIAS) e id.
// Código 0 sin errores; 1 con un vaso sin familia (línea "ERROR <id>: vaso sin familia: <glass>"); 2 uso o lectura.
import { existsSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join, isAbsolute } from "node:path";

const FAMILIAS = {
  "old-fashioned": ["Old Fashioned", "Old Fashioned doble", "Vaso bajo pequeño", "Vaso corto o vaso de terracota"],
  "martini": ["Copa Martini", "Copa cóctel", "Copa cóctel grande", "Copa cóctel delgada"],
  "highball": ["Highball", "Vaso alto", "Old Fashioned doble o Highball"],
  "coupe": ["Coupe", "Copa coupé", "Copa coupe", "Copa de champaña grande"],
  "collins": ["Collins", "Copa sling"],
  "nick-and-nora": ["Copa Nick & Nora", "Nick & Nora"],
  "flauta": ["Flauta", "Copa flauta"],
  "goblet": ["Copa (goblet)", "Copa grande (goblet)", "Copa con pie (copo)", "Copa grande", "Copa de vino"],
  "taza-mule": ["Taza Mule", "Taza de cobre"],
  "tumbler-alto": ["Tumbler alto"],
  "julep": ["Vaso julep", "Copa julep"],
  "hurricane": ["Hurricane", "Copa Hurricane", "Copa grande (hurricane)"],
  "tiki": ["Vaso tiki", "Taza tiki", "Taza tiki o Collins"],
  "irish-coffee": ["Copa Irish Coffee precalentada"]
};
const ORDEN = Object.keys(FAMILIAS);
const familiaDe = (glass) => ORDEN.find((f) => FAMILIAS[f].includes(glass));
const N_LOTES = 9;

const root = process.cwd();
const arg = process.argv[2];
const ruta = arg ? (isAbsolute(arg) ? arg : join(root, arg)) : join(root, "data/recipes.js");
let RECIPES;
try { ({ RECIPES } = await import(pathToFileURL(ruta).href)); } catch (e) { console.log(`ERROR lectura: ${e.message}`); process.exit(2); }
if (!Array.isArray(RECIPES) || RECIPES.length === 0) { console.log("ERROR lectura: RECIPES vacío"); process.exit(2); }

const dirSvg = join(root, "assets/cocktails/src");
const conSvg = (id) => existsSync(join(dirSvg, `${id}.svg`));
const ids = new Set(RECIPES.map((r) => r.id));
const huerfanos = readdirSync(dirSvg).filter((f) => f.endsWith(".svg") && f !== "_generica.svg").map((f) => f.slice(0, -4)).filter((id) => !ids.has(id));

const errores = [];
const sin = RECIPES.filter((r) => !conSvg(r.id)).map((r) => {
  const familia = familiaDe(r.glass);
  if (!familia) errores.push(`ERROR ${r.id}: vaso sin familia: ${r.glass}`);
  return { id: r.id, familia, glass: r.glass, ice: r.ice?.serve ?? "", garnish: r.garnish ?? "" };
});
sin.sort((a, b) => (ORDEN.indexOf(a.familia) - ORDEN.indexOf(b.familia)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
const tam = Math.ceil(sin.length / N_LOTES) || 1;
console.log(`recetas=${RECIPES.length} con_svg=${RECIPES.length - sin.length} sin_svg=${sin.length} lotes=${Math.ceil(sin.length / tam)} huerfanos=${huerfanos.length} errores=${errores.length}`);
for (const e of errores) console.log(e);
sin.forEach((r, i) => console.log([Math.floor(i / tam) + 1, r.id, r.familia ?? "SIN_FAMILIA", r.glass, r.ice, r.garnish].join("\t")));
process.exit(errores.length ? 1 : 0);
