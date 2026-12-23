# Guiones del encargo recetario_ola_3. Uso, desde la raíz de barra_autor:
#   bash 50_documentacion/encargos/202612/20261223_recetario_ola_3/anexos/50_guiones.sh <orden> [argumento]
# Compatible con bash 3.2 y con las herramientas de macOS y de Linux. Solo lee, salvo lo que cada orden declara.
X=50_documentacion/encargos/202612/20261223_recetario_ola_3
A="$X/anexos"
T="${TMPDIR:?}/barra_ola3_"
n() { wc -l | tr -d ' '; }
huella() { if command -v md5 > /dev/null 2>&1; then md5 -q "$1"; else md5sum "$1" | cut -d' ' -f1; fi; }
texto() { if command -v md5 > /dev/null 2>&1; then md5 -q; else md5sum | cut -d' ' -f1; fi; }
FUENTES=iba,diffords,punch,vinepair
ultima() { k=1; while [ -e "$A/50_salida_$1_$((k + 1)).txt" ]; do k=$((k + 1)); done; echo "$A/50_salida_$1_$k.txt"; }
igual() { if [ "$2" = "$3" ]; then echo "$1 igual"; else echo "$1 distinto"; fi; }
arboles() {
  igual catalogo "$(git rev-parse HEAD:catalogo)" 1cf2f5a3d25cff4b2c42b831fddbedee4751c3fc
  igual data "$(git rev-parse HEAD:data)" b99bd883b785d1dbf23897f19d3b716dc6f1c24c
  igual R "$(git rev-parse HEAD:R)" 5107bc0de9b256591526ad95145b6207b87ff6b9
  igual utiles "$(git rev-parse HEAD:10_utils)" 668b3f69bd3f6cfd2f63337b54a48365f2bfe03d
  igual js "$(git rev-parse HEAD:js)" 64d130a08ed1bfd334a69c17f0fbc5f85c1f10b6
}
sucio() { git --no-optional-locks -c core.quotePath=false status --porcelain --untracked-files=all | command grep -v -e "^?? $X/50_log.md\$" -e "^?? $A/"; }
ajeno() { command grep -vcE "^($X/50_log\.md|$A/.*|50_documentacion/encargos/50_indice_encargos\.md)\$"; }
RUT='[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]'
PERSONAL="/[U]sers/|/[h]ome/|/[v]ar/folders|/[p]rivate/|[~]/"
ATRIB='^[[:space:]]*(co-authored-by:.*(claude|anthropic)|claude-session:|(🤖[[:space:]]*)?generated with .?claude)'

case "$1" in
estado) # H1
  echo "repo $(basename "$(git remote get-url origin)" .git)"
  echo "rama $(git symbolic-ref --short HEAD)"
  echo "encargo $(git ls-files -- "$X/50_encargo.md" | n)"
  git rev-parse -q --verify MERGE_HEAD > /dev/null; echo "merge $?"
  echo "stash $(git stash list | n)"
  echo "sucio $(sucio | n)"
  arboles
  test -f "${HERRAMIENTAS_DEV_PATH:?}/encargos_autonomos/98_indexar_encargos.R"; echo "kit $?"
  ;;
datos) # escribe en el temporal los valores fijos de la corrida; se corre una sola vez
  git rev-parse --short HEAD > "${T}P.txt"; echo "P $(cat "${T}P.txt")"
  echo "origin_main $(git rev-parse --short origin/main)"
  huella "$X/50_encargo.md" > "${T}encargo.txt"; echo "encargo_md5 $(cat "${T}encargo.txt")"
  git config --global --list | texto > "${T}config.txt"; echo "config $(cat "${T}config.txt")"
  ;;
entorno) # H2; la versión mínima de Claude Code es la de claude-opus-5-6
  S="${T}sonda.txt"
  Rscript --no-init-file "${HERRAMIENTAS_DEV_PATH:?}/encargos_autonomos/sonda_entorno.R" --variables=HERRAMIENTAS_DEV_PATH,CLAUDE_CODE_EFFORT_LEVEL,CLAUDE_CODE_SUBAGENT_MODEL --esperado="$A/50_0_entorno_esperado.txt" > "$S" 2> /dev/null
  echo "sonda rc $?"
  tail -n 1 "$S"
  command grep '^difiere' "$S"
  v=$(command grep '^claude: ' "$S" | head -n 1 | command grep -oE '[0-9]+\.[0-9]+\.[0-9]+' | head -n 1)
  if [ -n "$v" ] && [ "$(printf '%s\n' 2.1.354 "$v" | sort -t. -k1,1n -k2,2n -k3,3n | head -n 1)" = 2.1.354 ]; then echo "claude_minimo si"; else echo "claude_minimo no"; fi
  Rscript --no-init-file -e 'f <- c("here", "jsonlite"); cat("paquetes", sum(vapply(f, requireNamespace, logical(1), quietly = TRUE)), "\n")' 2> /dev/null | command grep '^paquetes' | sed 's/ *$//'
  ;;
pruebas) # H3 y FASE R
  node 50_documentacion/encargos/202610/20261014_ilustraciones_almanaque/anexos/50_sonda_pruebas.mjs
  Rscript --no-init-file R/32_probar_revision.R 2> /dev/null | tail -n 1
  ;;
revisar) # corre R/31 en el modo $2, guarda su salida completa en anexos y muestra la última línea, o el error
  k=1; while [ -e "$A/50_salida_$2_$k.txt" ]; do k=$((k + 1)); done
  Rscript --no-init-file R/31_revisar_candidatas.R --modo="$2" --dir="$A" --fuentes="$FUENTES" > "$A/50_salida_$2_$k.txt" 2> "${T}error.txt"
  rc=$?; echo "rc $rc"; tail -n 1 "$A/50_salida_$2_$k.txt"
  if [ "$rc" -ne 0 ]; then command grep -A 2 '^Error' "${T}error.txt" | sed 's#/[^ ]*/##g'; fi
  ;;
cuenta) # archivos de la lectura $2 (a, b o c)
  echo "archivos $(ls "$A" | command grep -cE "^50_$2_u[0-9]+\.(json|md)\$")"
  ;;
sin_final) # ids de la segunda lectura que no dicen si se revuelve después de completar (finalStir)
  node -e 'const fs = require("node:fs"); const A = process.argv[1]; const ids = fs.readdirSync(A).filter((f) => /^50_b_u\d+\.json$/.test(f)).sort().flatMap((f) => JSON.parse(fs.readFileSync(A + "/" + f, "utf8")).filter((r) => r && r.id && typeof r.finalStir !== "boolean").map((r) => f.slice(5, 8) + " " + r.id)); ids.forEach((x) => console.log(x)); console.log("sin finalStir " + ids.length)' "$A"; echo "rc $?"
  ;;
difieren) # ids de las recetas cuyas lecturas no coinciden, sin decir en qué: para arbitrar sin mirar las cifras
  command grep -v -e ': sin segunda lectura$' "$(ultima segunda)" | command grep -oE '^u[0-9]+ [a-z0-9-]+'
  ;;
contar) # los mismos conteos por otra vía: apariciones de un campo en los archivos, no los resúmenes de R/31
  echo "recetas_a $(find "$A" -name '50_a_u[0-9]*.json' ! -name '*_ingredientes.json' -exec cat {} + | command grep -oE '"specs"[[:space:]]*:' | n)"
  echo "recetas_b $(find "$A" -name '50_b_u[0-9]*.json' -exec cat {} + | command grep -oE '"lines"[[:space:]]*:' | n)"
  echo "candidatas $(cat "$A/50_candidatas.json" 2> /dev/null | command grep -oE '"specs"[[:space:]]*:' | n)"
  echo "dudas $(cat "$A/50_dudas.md" 2> /dev/null | command grep -cE '^- u[0-9]+, ')"
  ;;
aplicar) # aplica <A>/50_correcciones_$2.json a las lecturas; todas o ninguna
  Rscript --no-init-file "$A/50_aplicar.R" --dir="$A" --lista="$2" 2> "${T}error.txt"
  rc=$?; echo "rc $rc"
  if [ "$rc" -ne 0 ]; then command grep -A 2 '^Error' "${T}error.txt" | sed 's#/[^ ]*/##g'; fi
  ;;
dossier) # documentos de la auditoría, con los pasos que arma la app; $2 es unidades o panel
  node "$A/50_dossier.mjs" "$A" "$2"; echo "rc $?"
  ;;
alcance) # cierre de cada tarea
  echo "sucio $(sucio | n)"
  igual encargo "$(huella "$X/50_encargo.md")" "$(cat "${T}encargo.txt")"
  ;;
control) # todos los candados y la privacidad, en una sola medición
  arboles
  igual encargo "$(huella "$X/50_encargo.md")" "$(cat "${T}encargo.txt")"
  igual config "$(git config --global --list | texto)" "$(cat "${T}config.txt")"
  P=$(cat "${T}P.txt")
  echo "publicados $(($(git rev-list "$P..HEAD" | n) - $(git rev-list "$P..HEAD" --not origin/main | n)))"
  echo "fuera de alcance $(git -c core.quotePath=false diff --name-only "$P..HEAD" | ajeno)"
  echo "sucio $(sucio | n)"
  echo "atribucion $(git log --format=%B "$P..HEAD" | awk -v p="$ATRIB" 'tolower($0) ~ p' | n) $(git log --format='%ae%n%ce%n%an%n%cn' "$P..HEAD" | command grep -ciE 'anthropic|claude')"
  command grep -rlE "$RUT" "$X/50_log.md" "$A"; echo "rut rc $?"
  command grep -rlE "$PERSONAL" "$X/50_log.md" "$A"; echo "personal rc $?"
  ;;
plantados) # control positivo: cada patrón contra un caso que debe disparar
  echo "ajeno $(printf '%s\n' app.js "$X/50_log.md" "$A/50_a_u01.json" | ajeno)"
  echo "rut $(printf '%s%s\n' '12.345.678' '-5' | command grep -cE "$RUT")"
  echo "personal $(printf '/%s/nombre\n' Users | command grep -cE "$PERSONAL")"
  echo "atribucion $(printf 'Co-%s: %s <x>\n' 'Authored-By' 'Claude' | awk -v p="$ATRIB" 'tolower($0) ~ p' | n)"
  igual huella a b
  ;;
privacidad) # T1 y antes del commit: log y anexos
  command grep -rlE "$RUT" "$X/50_log.md" "$A"; echo "rut rc $?"
  command grep -rlE "$PERSONAL" "$X/50_log.md" "$A"; echo "personal rc $?"
  ;;
verificar_log) # FASE L paso 7
  L="$X/50_log.md"
  echo "lineas $(n < "$L")"
  echo "primera $(head -n 1 "$L")"
  echo "termina_en_salto $(tail -c 1 "$L" | n)"
  for p in '^### FASE' '^esperado:' '^- faltante: esperado de' '^obtenido:' '^## J'; do echo "$p: $(command grep -c -e "$p" "$L")"; done
  Rscript --no-init-file "${HERRAMIENTAS_DEV_PATH:?}/encargos_autonomos/medir.R" --revisar="$L" 2> /dev/null | command grep '^esperado:'
  ;;
*) echo "orden desconocida: $1"; exit 2 ;;
esac
