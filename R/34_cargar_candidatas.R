# Carga al catálogo las recetas candidatas que Tomás validó.
#
# Uso, desde la raíz del proyecto:
#   Rscript R/34_cargar_candidatas.R --candidatas=<json> --ingredientes=<json> [--fuera=<txt>] [--ensayo]
#
# --fuera   archivo con los ids que no se cargan, uno por línea (lo que sigue a # es comentario).
# --ensayo  dice qué haría y no escribe.
#
# Escribe catalogo/recetas/<id>.json por receta y agrega a catalogo/ingredientes.json solo los ingredientes que usan las
# recetas cargadas. Si algo no valida, lo lista y no escribe nada. Nunca pisa una receta ni un ingrediente que ya existe.
# Después: R/11 (componer), R/10 (WebP), R/30 (compilar) y subir CACHE_VERSION.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)
source(here("10_utils", "20_catalogo.R"))

args <- commandArgs(trailingOnly = TRUE)
opcion <- function(nombre) {
  valor <- sub(paste0("^--", nombre, "="), "", grep(paste0("^--", nombre, "="), args, value = TRUE))
  if (length(valor) == 1) valor
}
fallar <- function(...) { cat("no se cargó nada: ", ..., "\n", sep = ""); quit(status = 1) }

if (is.null(opcion("candidatas")) || is.null(opcion("ingredientes"))) fallar("faltan --candidatas o --ingredientes")

catalogo <- leer_catalogo(here("catalogo"))
candidatas <- leer_json(here(opcion("candidatas")))
nuevos <- leer_json(here(opcion("ingredientes")))
names(candidatas) <- ids_de(candidatas)
fuera <- if (is.null(opcion("fuera"))) character() else readLines(here(opcion("fuera")), encoding = "UTF-8", warn = FALSE)
fuera <- trimws(sub("#.*$", "", fuera))
fuera <- fuera[nzchar(fuera)]

desconocidas <- setdiff(fuera, names(candidatas))
if (length(desconocidas) > 0) fallar("en --fuera hay ids que no son candidatas: ", paste(desconocidas, collapse = ", "))
entran <- candidatas[setdiff(names(candidatas), fuera)]
if (length(entran) == 0) fallar("no queda ninguna receta por cargar")
ya_estan <- intersect(names(entran), names(catalogo$recetas))
if (length(ya_estan) > 0) fallar("ya están en el catálogo: ", paste(ya_estan, collapse = ", "))

# ---- Recetas -------------------------------------------------------------------

ultimo <- max(vapply(catalogo$recetas, \(r) as.numeric(r$order %||% 0), numeric(1)))
conocidas <- c(names(catalogo$recetas), names(entran))
preparar <- function(r, i) {
  r$omitted <- NULL
  # Si la receta de la que deriva quedó fuera, el parentesco se pierde y la receta se conserva.
  if (!is.null(r$parentId) && !r$parentId %in% conocidas) r$parentId <- NULL
  donde <- match("validation", names(r))
  append(r, list(order = ultimo + i), after = donde)
}
entran <- Map(preparar, entran, seq_along(entran))

# ---- Ingredientes --------------------------------------------------------------

usados <- unique(unlist(lapply(entran, \(r) lapply(r$specs, \(s) lapply(s$ingredients, \(l) c(l$ingredientId, vapply(l$alternatives, \(a) a$ingredientId, "")))))))
agregar <- Filter(\(i) i$id %in% usados && !i$id %in% ids_de(catalogo$ingredientes), nuevos)
todos <- c(ids_de(catalogo$ingredientes), ids_de(agregar))
agregar <- lapply(agregar, \(i) {
  i$substitutes <- Filter(\(s) s$id %in% todos, i$substitutes)
  if (!is.null(i$kindOf) && !i$kindOf %in% todos) i$kindOf <- NULL
  Filter(\(x) !is.null(x), i)
})

# ---- Validación ----------------------------------------------------------------

con_todo <- catalogo
con_todo$ingredientes <- c(catalogo$ingredientes, agregar)
con_todo$recetas <- c(catalogo$recetas, entran)
errores <- c(
  repetidos(names(entran)),
  repetidos(ids_de(con_todo$ingredientes)),
  unlist(lapply(agregar, \(i) con_nombre(paste0("ingrediente ", i$id), validar_ingrediente(i, con_todo)))),
  unlist(lapply(entran, \(r) con_nombre(r$id, validar_receta(r, con_todo))))
)
if (length(errores) > 0) fallar(length(errores), " errores\n  ", paste(errores, collapse = "\n  "))

resumen <- paste0(length(entran), " recetas y ", length(agregar), " ingredientes nuevos | fuera ", length(fuera), " | quedarían ", length(con_todo$recetas), " recetas y ", length(con_todo$ingredientes), " ingredientes")
if ("--ensayo" %in% args) { cat("ensayo: ", resumen, "\n", sep = ""); quit(status = 0) }

# ---- Escritura -----------------------------------------------------------------

# Mismo formato que los archivos que ya están: listas vacías como [] y sin línea vacía al final.
a_texto <- function(x) {
  toJSON(x, auto_unbox = TRUE, digits = NA, null = "null", pretty = 2) |>
    as.character() |>
    enc2utf8() |>
    gsub(pattern = "\\[\\s*\\]", replacement = "[]", perl = TRUE) |>
    trimws(which = "right")
}
for (r in entran) writeLines(a_texto(r), here("catalogo", "recetas", paste0(r$id, ".json")), useBytes = TRUE)
if (length(agregar) > 0) writeLines(a_texto(con_todo$ingredientes), here("catalogo", "ingredientes.json"), useBytes = TRUE)
cat("cargadas: ", resumen, "\n", sep = "")
