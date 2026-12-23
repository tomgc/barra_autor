// Arma los documentos de la auditoría con los pasos que la app ejecuta (js/engine/steps.js). Solo escribe en <A>.
// Uso, desde la raíz: node <A>/50_dossier.mjs <A> unidades   -> 50_c_u<nn>.md, uno por unidad, y 50_indice.md
//                     node <A>/50_dossier.mjs <A> panel      -> 50_r_panel_<1 a 3>.md, solo con lo corregido
// "unidades" planta dos errores y "panel" uno, para comprobar que quien audita lee: los informa en su línea "control".
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [, , A, orden] = process.argv;
const json = (f) => JSON.parse(readFileSync(f, "utf8"));
const { buildSteps } = await import(pathToFileURL(join(process.cwd(), "js/engine/steps.js")).href);

const candidatas = json(join(A, "50_candidatas.json"));
const nuevos = json(join(A, "50_ingredientes_nuevos.json"));
const nombre = Object.fromEntries([...json("catalogo/ingredientes.json"), ...nuevos].map((i) => [i.id, i.name]));
const archivos = (patron) => readdirSync(A).filter((f) => patron.test(f)).sort();
const unidadDe = {};
const omitido = {};
for (const f of archivos(/^50_a_u\d+\.json$/)) for (const r of json(join(A, f))) if (r?.id) { unidadDe[r.id] = f.slice(5, 8); omitido[r.id] = r.omitted ?? []; }
const leido = {};
for (const f of archivos(/^50_b_u\d+\.json$/)) for (const r of json(join(A, f))) if (r?.id) leido[r.id] = r;

const cifra = (x) => (x?.amount == null ? "sin cifra" : `${x.amount} ${x.unit}`);
const plano = (r) => { const { specs, ...resto } = r; const { id, source, ...spec } = specs[0]; return { ...resto, ...spec, specSource: source }; };

function ficha(r, extra = []) {
  const p = plano(r);
  const linea = (l, i) => `  ${i}. ${cifra(l)} ${nombre[l.ingredientId] ?? l.ingredientId} (\`${l.ingredientId}\`, ${l.role}; publicado: ${cifra(l.published)}${l.published?.as ? `, ${l.published.as}` : ""})${l.optional ? ", opcional" : ""}${l.top ? ", completa el vaso" : ""}${l.stage ? `, momento: ${l.stage}` : ""}${l.note ? `. Nota: ${l.note}` : ""}`;
  const paso = (s, i) => `  ${i + 1}. ${s.title}${s.text ? `: ${s.text}` : ""}${s.lines.length ? ` [${s.lines.map((n) => nombre[p.ingredients[n].ingredientId] ?? p.ingredients[n].ingredientId).join(", ")}]` : ""}`;
  return [
    `## ${r.id}`, `- nombre: ${r.name}`, `- página: ${r.references[0].url}`, "- cargado (posición desde 0):", ...p.ingredients.map(linea),
    `- servicio: método ${p.method}; vaso ${p.glass} (\`${p.glassId}\`); hielo ${JSON.stringify(p.ice)}; garnish: ${p.garnish} ${JSON.stringify(p.garnishItems)}`,
    "- pasos que arma la app:", ...buildSteps(p).map(paso),
    `- ficha: familia ${r.family}; base ${r.baseSpirit}; origen ${r.source}; colecciones ${r.collections.join(", ") || "ninguna"}; perfil ${r.profile.join(", ") || "ninguno"}; dificultad ${r.difficulty}${r.parentId ? `; deriva de ${r.parentId}` : ""}`,
    ...(r.origin?.text ? [`- origin.text: ${r.origin.text}`] : []), ...(r.origin?.year ? [`- origin.year: ${r.origin.year}`] : []), ...(p.specNote ? [`- specs.0.specNote: ${p.specNote}`] : []),
    ...(omitido[r.id]?.length ? [`- omitido a propósito: ${omitido[r.id].map((o) => `${cifra(o)} ${o.text}`).join("; ")}`] : []),
    ...extra, ""
  ];
}
const copia = (r) => structuredClone(r);
const otro = (id) => (id === "coffee-liqueur" ? "grenadine" : "coffee-liqueur");

if (orden === "unidades") {
  const unidades = [...new Set(candidatas.map((r) => unidadDe[r.id]))].sort();
  const control = [];
  unidades.forEach((u, n) => {
    const suyas = candidatas.filter((r) => unidadDe[r.id] === u).map(copia);
    // Los errores se plantan solo en el documento: los datos no cambian.
    if (n === Math.min(2, unidades.length - 1)) { const r = suyas[0]; const l = r.specs[0].ingredients[0]; l.ingredientId = otro(l.ingredientId); control.push(`${u} ${r.id} specs.0.ingredients.0`); }
    if (n === Math.min(6, unidades.length - 1)) { const r = suyas.filter((x) => /iba-world|diffords/.test(x.references[0].url)).at(-1) ?? suyas.at(-1); const s = r.specs[0]; [s.glassId, s.glass] = s.glassId === "mule" ? ["flauta", "Copa flauta"] : ["mule", "Taza Mule"]; control.push(`${u} ${r.id} specs.0.glassId y specs.0.glass`); }
    writeFileSync(join(A, `50_c_${u}.md`), [`# Lo cargado, unidad ${u}`, "", ...suyas.flatMap((r) => ficha(r))].join("\n"));
  });
  const fila = (r, estado) => { const p = plano(r); return `| ${r.id} | ${r.name.replaceAll("|", "/")} | ${estado} | ${r.family} | ${r.baseSpirit} | ${r.collections.join(" ")} | ${r.profile.join(" ")} | ${r.parentId ?? ""} | ${p.ingredients.map((l) => `${l.ingredientId}:${l.role} ${l.amount}${l.unit}`).join(", ")} |`; };
  const viejas = readdirSync("catalogo/recetas").filter((f) => f.endsWith(".json")).sort().map((f) => json(join("catalogo/recetas", f)));
  writeFileSync(join(A, "50_indice.md"), ["# Índice de recetas", "", "| id | nombre | estado | familia | base | colecciones | perfil | deriva de | ingredientes |", "|---|---|---|---|---|---|---|---|---|", ...candidatas.map((r) => fila(r, "nueva")), ...viejas.map((r) => fila(r, "ya está")), ""].join("\n"));
  console.log(`unidades ${unidades.length} | recetas ${candidatas.length} | indice ${viejas.length + candidatas.length}`);
  console.log(`control ${control.join(" ; ")}`);
} else if (orden === "panel") {
  const porId = {};
  for (const f of archivos(/^50_correcciones_\d+\.json$/)) {
    if (!existsSync(join(A, f.replace("correcciones", "aplicadas").replace(".json", ".txt")))) continue;
    for (const c of json(join(A, f))) if (c.decision === "aplicar" && c.campo && (c.lectura ?? "a") !== "i") (porId[c.id] ??= []).push(c);
  }
  const corregidas = candidatas.filter((r) => porId[r.id]);
  // Con pocas correcciones se agregan otras recetas, repartidas, para que cada parte tenga qué revisar.
  const faltan = Math.max(0, 12 - corregidas.length);
  const resto = candidatas.filter((r) => !porId[r.id]);
  const salto = Math.max(1, Math.floor(resto.length / Math.max(1, faltan)));
  const muestra = resto.filter((_, i) => i % salto === 0).slice(0, faltan);
  const todas = [...corregidas, ...muestra];
  if (!todas.length) { console.log("sin candidatas"); process.exit(0); }
  const partes = [[], [], []];
  todas.forEach((r, i) => partes[i % 3].push(r));
  const web = (r) => (porId[r.id] ?? [{ campo: "muestra.ingredients" }]).some((c) => /ingredients|method|lines|omitted|finalStir|ice|strain|muestra/.test(c.campo));
  const extra = (r) => [
    `- leído: ${(leido[r.id]?.lines ?? []).map((l) => `${cifra(l)} ${l.text}`).join("; ") || "sin segunda lectura"}${leido[r.id] ? `; método ${leido[r.id].method}; revolver después de completar: ${leido[r.id].finalStir === true ? "si" : leido[r.id].finalStir === false ? "no" : "sin decir"}` : ""}`,
    ...(porId[r.id] ?? []).map((c) => `- corregido (lectura ${c.lectura ?? "a"}): ${c.campo}, ${c.quitar ? "quitado" : `${c.agregar ? "agregado " : ""}${JSON.stringify(c.valor)}`}. ${c.motivo ?? ""}${c.pagina ? ` La página: ${c.pagina}` : ""}`),
    `- releer en la web: ${web(r) ? "si" : "no"}`
  ];
  const plantada = copia(todas[0]);
  const l = plantada.specs[0].ingredients[0];
  l.ingredientId = otro(l.ingredientId);
  partes.forEach((ps, i) => {
    const bloques = ps.map((r) => ficha(r, extra(r)));
    if (i === 2) bloques.splice(Math.min(1, bloques.length), 0, ficha(plantada, extra(plantada)));
    writeFileSync(join(A, `50_r_panel_${i + 1}.md`), [`# Recetas corregidas, parte ${i + 1}`, "", ...bloques.flat()].join("\n"));
    console.log(`parte ${i + 1} recetas ${bloques.length} web ${ps.filter(web).length}`);
  });
  console.log(`corregidas ${corregidas.length} | muestra ${muestra.length}`);
  console.log(`control ${plantada.id}, plantado en la parte 3`);
} else {
  console.log(`orden desconocida: ${orden}`);
  process.exit(2);
}
