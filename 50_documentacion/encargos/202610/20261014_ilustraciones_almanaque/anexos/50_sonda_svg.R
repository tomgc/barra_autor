# Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): valida SVG de ilustraciones.
# Uso, desde la raíz del repo:
#   Rscript <EXPEDIENTE>/anexos/50_sonda_svg.R --ids=<archivo con un id por línea> [--dir=<carpeta>] [--nuevas]
# --dir: carpeta de los SVG (por defecto assets/cocktails/src, vía here::here()).
# --nuevas: además exige que el archivo no tenga bloque <metadata> (sin credenciales de otra imagen).
# Chequea por id: existe; librsvg lo pinta a 64 px sin error; viewBox 0 0 512 512; role="img";
# aria-label no vacío; sin <text; define los ids paper, pencil, line, hatch, hatch2 y shadow.
# Salida: "svg=N errores=K" y una línea "ERROR <id>: <motivo>" por error. Código 0 sin errores, 1 con errores, 2 uso.
args <- commandArgs(trailingOnly = TRUE)
valor <- function(clave) sub(paste0("^--", clave, "="), "", grep(paste0("^--", clave, "="), args, value = TRUE))
arch_ids <- valor("ids")
if (length(arch_ids) != 1 || !file.exists(arch_ids)) { cat("uso: --ids=<archivo existente>\n"); quit(status = 2) }
dir_svg <- valor("dir")
if (length(dir_svg) == 0) dir_svg <- here::here("assets", "cocktails", "src")
nuevas <- "--nuevas" %in% args
ids <- trimws(readLines(arch_ids, warn = FALSE, encoding = "UTF-8"))
ids <- ids[nzchar(ids)]
if (length(ids) == 0) { cat("uso: lista de ids vacía\n"); quit(status = 2) }
errores <- character()
err <- function(id, motivo) errores <<- c(errores, sprintf("ERROR %s: %s", id, motivo))
for (id in ids) {
  ruta <- file.path(dir_svg, paste0(id, ".svg"))
  if (!file.exists(ruta)) { err(id, "no existe"); next }
  txt <- paste(readLines(ruta, warn = FALSE, encoding = "UTF-8"), collapse = "\n")
  pinta <- tryCatch({ rsvg::rsvg(ruta, width = 64, height = 64); TRUE }, error = function(e) FALSE)
  if (!pinta) err(id, "librsvg no lo pinta")
  if (!grepl('viewBox="0 0 512 512"', txt, fixed = TRUE)) err(id, "viewBox distinto de 0 0 512 512")
  if (!grepl('role="img"', txt, fixed = TRUE)) err(id, "sin role=img")
  if (!grepl('aria-label="[^"]+"', txt)) err(id, "aria-label vacío o ausente")
  if (grepl("<text", txt, fixed = TRUE)) err(id, "contiene <text")
  for (d in c("paper", "pencil", "line", "hatch", "hatch2", "shadow")) {
    if (!grepl(sprintf('id="%s"', d), txt, fixed = TRUE)) err(id, paste("sin id", d))
  }
  if (nuevas && grepl("<metadata", txt, fixed = TRUE)) err(id, "contiene <metadata")
}
cat(sprintf("svg=%d errores=%d\n", length(ids), length(errores)))
if (length(errores)) cat(errores, sep = "\n")
quit(status = if (length(errores)) 1 else 0)
