# Guiones del encargo recetario_ola_1. Uso, desde la raíz de barra_autor:
#   bash 50_documentacion/encargos/202612/20261222_recetario_ola_1/anexos/50_guiones.sh <orden> [argumento]
# Compatible con bash 3.2 y con las herramientas de macOS y de Linux. Solo lee, salvo lo que cada orden declara.
X=50_documentacion/encargos/202612/20261222_recetario_ola_1
A="$X/anexos"
T="${TMPDIR:?}/barra_ola1_"
n() { wc -l | tr -d ' '; }
huella() { if command -v md5 > /dev/null 2>&1; then md5 -q "$1"; else md5sum "$1" | cut -d' ' -f1; fi; }
texto() { if command -v md5 > /dev/null 2>&1; then md5 -q; else md5sum | cut -d' ' -f1; fi; }
FUENTES=iba,diffords,punch,imbibe,liquor-com,saveur,vinepair
ultima() { k=1; while [ -e "$A/50_salida_$1_$((k + 1)).txt" ]; do k=$((k + 1)); done; echo "$A/50_salida_$1_$k.txt"; }
igual() { if [ "$2" = "$3" ]; then echo "$1 igual"; else echo "$1 distinto"; fi; }
arboles() {
  igual catalogo "$(git rev-parse HEAD:catalogo)" 090a14f11105a4a5708edfffbd27068e5ef17b60
  igual data "$(git rev-parse HEAD:data)" 474004f88f0e2df56db18925c58cc064ea47ce2f
  igual R "$(git rev-parse HEAD:R)" f072237e911bd2fb7716d0423067770e069c9e1c
  igual utiles "$(git rev-parse HEAD:10_utils)" cb7ef0722308495dcaef0efedbb963807dceb63a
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
cuenta) # archivos de la lectura $2 (a, b o f)
  echo "archivos $(ls "$A" | command grep -cE "^50_$2_[uv][0-9]+\.json\$")"
  ;;
difieren) # ids de las recetas cuyas lecturas no coinciden, sin decir en qué: para arbitrar sin mirar las cifras
  command grep -v -e ': sin segunda lectura$' "$(ultima segunda)" | command grep -oE '^u[0-9]+ [a-z0-9-]+'
  ;;
contar) # los mismos conteos por otra vía: apariciones de un campo en los archivos, no los resúmenes de R/31
  echo "recetas_a $(find "$A" -name '50_a_u[0-9]*.json' ! -name '*_ingredientes.json' -exec cat {} + | command grep -oE '"specs"[[:space:]]*:' | n)"
  echo "recetas_b $(find "$A" -name '50_b_u[0-9]*.json' -exec cat {} + | command grep -oE '"lines"[[:space:]]*:' | n)"
  echo "recetas_f $(find "$A" -name '50_f_v[0-9]*.json' -exec cat {} + | command grep -oE '"readings"[[:space:]]*:' | n)"
  echo "fuentes $(cat "$A/50_fuentes.md" 2> /dev/null | command grep -cE '\| (confirmada|otra|parcial|ninguna|sin lectura) \|')"
  echo "candidatas $(cat "$A/50_candidatas.json" 2> /dev/null | command grep -oE '"specs"[[:space:]]*:' | n)"
  echo "dudas $(cat "$A/50_dudas.md" 2> /dev/null | command grep -cE '^- u[0-9]+, ')"
  ;;
panel) # parte 50_nombres.md en tres y elige las recetas que cada auditor relee en la web: escribe 50_r_panel_<1 a 3>.md.
  # Control positivo: en la parte 3 planta una copia de la primera receta con un ingrediente cargado cambiado.
  if [ ! -s "$A/50_candidatas.json" ] || ! command grep -q '^## ' "$A/50_nombres.md"; then echo "sin candidatas"; exit 0; fi
  t=$(command grep -c '^## ' "$A/50_nombres.md")
  for p in 1 2 3; do : > "$A/50_r_panel_$p.md"; done
  awk -v t="$t" -v b="$A/50_r_panel_" '
    /^## / { i++; p = int((i - 1) * 3 / t) + 1; k[p]++; web = (k[p] % 6 == 1) }
    i == 1 { l = $0; if (l ~ /^- cargado: /) { otro = (l ~ /^[^;]*[Cc]af/) ? "Granadina" : "Licor de café"; resto = ""; j = index(l, ";"); if (j) resto = substr(l, j); split(l, w, " "); l = "- cargado: " w[3] " " w[4] " " otro resto } control = control l "\n" }
    i { f = b p ".md"; print > f; if (/^## / && web) print "- releer en la web: si" > f }
    i && /^$/ && p == 3 && !puesto { printf "%s", control > f; puesto = 1 }
    END { if (!puesto) printf "%s", control > (b "3.md") }' "$A/50_nombres.md"
  for p in 1 2 3; do echo "parte $p recetas $(command grep -c '^## ' "$A/50_r_panel_$p.md") web $(command grep -c 'releer en la web: si' "$A/50_r_panel_$p.md")"; done
  echo "control $(command grep -m 1 '^## ' "$A/50_r_panel_1.md" | cut -c 4-), plantado en la parte 3"
  ;;
alcance) # cierre de cada tarea
  echo "sucio $(sucio | n)"
  igual encargo "$(huella "$X/50_encargo.md")" "$(cat "${T}encargo.txt")"
  ;;
candados) # FASE R y después de docs(log)
  arboles
  igual encargo "$(huella "$X/50_encargo.md")" "$(cat "${T}encargo.txt")"
  igual config "$(git config --global --list | texto)" "$(cat "${T}config.txt")"
  P=$(cat "${T}P.txt")
  echo "publicados $(($(git rev-list "$P..HEAD" | n) - $(git rev-list "$P..HEAD" --not origin/main | n)))"
  echo "fuera de alcance $(git -c core.quotePath=false diff --name-only "$P..HEAD" | ajeno)"
  echo "sucio $(sucio | n)"
  echo "atribucion $(git log --format=%B "$P..HEAD" | awk -v p="$ATRIB" 'tolower($0) ~ p' | n) $(git log --format='%ae%n%ce%n%an%n%cn' "$P..HEAD" | command grep -ciE 'anthropic|claude')"
  ;;
plantados) # control positivo: cada patrón contra un caso que debe disparar
  echo "ajeno $(printf '%s\n' app.js "$X/50_log.md" "$A/50_a_u01.json" | ajeno)"
  echo "rut $(printf '%s%s\n' '12.345.678' '-5' | command grep -cE "$RUT")"
  echo "personal $(printf '/%s/nombre\n' Users | command grep -cE "$PERSONAL")"
  echo "atribucion $(printf 'Co-%s: %s <x>\n' 'Authored-By' 'Claude' | awk -v p="$ATRIB" 'tolower($0) ~ p' | n)"
  igual huella a b
  ;;
privacidad) # T1, FASE R y FASE L: log y anexos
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
