// Sonda: corre js/tests.js sin navegador. Uso, desde la raíz: node <EXPEDIENTE>/anexos/50_sonda_pruebas.mjs
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const { runTests } = await import(pathToFileURL(join(process.cwd(), "js/tests.js")).href);
const r = runTests();
const f = r.filter((x) => !x.ok);
console.log(`pruebas=${r.length} fallas=${f.length}`);
for (const x of f) console.log(`FALLA ${x.name}: ${x.error}`);
process.exit(f.length ? 1 : 0);
// Fin de la sonda.
// Código 0: sin fallas. Código 1: con fallas.
// Ninguna escritura en disco.
