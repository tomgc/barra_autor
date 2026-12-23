# Compila el catálogo: valida las fuentes de catalogo/ y genera los módulos de data/ que lee la app.
#
# Entrada : catalogo/recetas/<id>.json   una receta por archivo, con una o más specs
#           catalogo/propias/<id>.json   las recetas de la casa, sin fuente (D36)
#           catalogo/ingredientes.json, vasos.json, fuentes.json, vocabularios.json
#           catalogo/sinonimos.json      equivalencias del buscador entre idiomas (D37)
# Salida  : data/recipes.js, data/recetas-propias.js, data/ingredients.js, data/collections.js, data/synonyms.js (no se editan a mano)
#
# Si algo no valida, lista todos los errores y no escribe nada. Con la misma entrada, la salida es
# idéntica byte a byte.
#
# Uso (desde la raíz del proyecto):
#   source(here::here("R", "30_compilar_catalogo.R"))

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)

source(here("10_utils", "20_catalogo.R"))

ruta <- list(
  imagenes = here("assets", "cocktails"),
  salida = here("data")
)

# Campos de la spec que la app espera en el primer nivel de la receta.
campos_spec <- c("ingredients", "method", "ice", "glass", "glassId", "garnish", "garnishItems", "batch", "strain", "integrate", "finalStir", "specNote")

# ---- Lectura y validación ----------------------------------------------------

catalogo <- leer_catalogo(here("catalogo"))
recetas <- catalogo$recetas
propias <- catalogo$propias
ingredientes <- catalogo$ingredientes
vasos <- catalogo$vasos
vocab <- catalogo$vocab
sinonimos <- leer_json(here("catalogo", "sinonimos.json"))

revisar_archivo <- function(archivo, r, propia = FALSE) {
  imagenes <- file.path(ruta$imagenes, paste0(archivo, c(".webp", "-256.webp")))
  sin_imagen <- basename(imagenes[!file.exists(imagenes)])
  con_nombre(archivo, c(
    if (!identical(r$id, archivo)) paste0("el id (", r$id, ") no coincide con el nombre del archivo"),
    validar_receta(r, catalogo, propia),
    if (length(sin_imagen) > 0) paste("falta la ilustración", sin_imagen)
  ))
}

revisar_sinonimos <- function(s, ids) {
  corto <- \(grupo) length(unique(unlist(grupo))) < 2
  c(
    fuera_de(names(s), c("terminos", "palabras", "frases", "apodos"), "sección"),
    if (any(vapply(c(s$terminos, s$palabras), corto, logical(1)))) "hay un grupo con menos de dos palabras distintas",
    if (any(grepl("[[:space:]]", unlist(c(s$terminos, s$palabras))))) "un grupo lleva palabras sueltas; una frase va en frases",
    fuera_de(names(s$apodos), ids, "receta de apodos")
  )
}

errores <- c(
  con_nombre("sinonimos.json", revisar_sinonimos(sinonimos, c(names(recetas), names(propias)))),
  if (length(recetas) == 0) "catalogo/recetas: no hay recetas",
  con_nombre("ingredientes.json", repetidos(ids_de(ingredientes))),
  con_nombre("vasos.json", repetidos(ids_de(vasos))),
  con_nombre("fuentes.json", repetidos(ids_de(catalogo$fuentes))),
  unlist(lapply(ingredientes, \(i) con_nombre(paste0("ingredientes.json/", i$id), validar_ingrediente(i, catalogo)))),
  unlist(Map(revisar_archivo, names(recetas), recetas)),
  unlist(Map(revisar_archivo, names(propias), propias, propia = TRUE))
)

if (length(errores) > 0) {
  stop("El catálogo no valida (", length(errores), " errores). No se escribió nada.\n  ", paste(errores, collapse = "\n  "), call. = FALSE)
}

# ---- Transformación ----------------------------------------------------------

nombre_fuente <- vapply(catalogo$fuentes, \(f) f$name, character(1)) |> setNames(ids_de(catalogo$fuentes))

# La primera spec es la que se muestra por defecto: sus campos suben al primer nivel, como espera la app.
# "specs" viaja solo si hay más de una, para no duplicar datos.
# Un mismo vaso se muestra siempre con el mismo nombre: los alias de vasos.json pasan al nombre del catálogo. Un texto
# con más de una opción ("Copa coupé o flauta") queda como está.
nombre_vaso <- function(s) {
  v <- Find(\(x) identical(x$id, s$glassId), vasos)
  if (s$glass %in% unlist(v$aliases)) s$glass <- v$name
  s
}

compilar_receta <- function(r) {
  r$specs <- lapply(r$specs, nombre_vaso)
  principal <- r$specs[[1]]
  salida <- c(
    r[setdiff(names(r), c("order", "references", "specs"))],
    list(image = list(
      src = paste0("assets/cocktails/", r$id, ".webp"),
      thumb = paste0("assets/cocktails/", r$id, "-256.webp"),
      alt = paste("Ilustración de", r$name),
      artist = "barra de autor",
      style = "colored-pencil"
    )),
    principal[intersect(campos_spec, names(principal))],
    list(specId = principal$id),
    if (length(r$references) > 0) list(references = lapply(r$references, \(x) list(label = x$label %||% nombre_fuente[[x$source]], url = x$url)))
  )
  if (length(r$specs) > 1) {
    salida$specs <- lapply(r$specs, \(s) c(
      list(id = s$id, label = nombre_fuente[[s$source]]),
      s[intersect(campos_spec, names(s))]
    ))
  }
  salida
}

# "order" conserva el orden histórico; una receta sin él va al final, por id.
en_orden <- \(x) x[order(vapply(x, \(r) as.numeric(r$order %||% Inf), numeric(1)), names(x), method = "radix")]
compiladas <- lapply(en_orden(recetas), compilar_receta) |> unname()

# ---- Escritura ---------------------------------------------------------------

a_json <- function(x) toJSON(x, auto_unbox = TRUE, digits = NA, null = "null") |> as.character()
lista_js <- function(x) paste0("[\n", paste0("  ", vapply(x, a_json, character(1)), collapse = ",\n"), "\n]")
aviso <- "// Generado por R/30_compilar_catalogo.R desde catalogo/. No editar a mano."

# Se escribe a un temporal y se renombra: la app nunca ve un archivo a medias.
escribir <- function(nombre, ...) {
  destino <- file.path(ruta$salida, nombre)
  temporal <- paste0(destino, ".tmp")
  writeLines(enc2utf8(c(aviso, ...)), temporal, useBytes = TRUE)
  if (!file.rename(temporal, destino)) stop("No se pudo escribir ", nombre, call. = FALSE)
  invisible(destino)
}

escribir("recipes.js", "", paste0("export const RECIPES = ", lista_js(compiladas), ";"))
escribir("recetas-propias.js", "", paste0("export const RECETAS_PROPIAS = ", lista_js(lapply(en_orden(propias), compilar_receta) |> unname()), ";"))
escribir(
  "ingredients.js", "",
  paste0("export const INGREDIENT_CATEGORIES = ", lista_js(vocab$ingredientCategories), ";"), "",
  paste0("export const INGREDIENTS = ", lista_js(ingredientes), ";")
)
escribir(
  "collections.js", "",
  paste0("export const COLLECTIONS = ", lista_js(vocab$collections), ";"), "",
  "// Los tags \"stirred\" y \"shaken\" no se guardan: se derivan de recipe.method.",
  paste0("export const PROFILE_TAGS = ", a_json(vocab$profileTags), ";"), "",
  paste0("export const GLASSES = ", lista_js(lapply(vasos, \(v) v[c("id", "name")])), ";")
)

escribir("synonyms.js", "", paste0("export const SYNONYMS = ", a_json(sinonimos), ";"))

n_specs <- vapply(recetas, \(r) length(r$specs), integer(1))
inferidas <- vapply(recetas, \(r) isTRUE(r$specs[[1]]$sourceInferred), logical(1))
message(
  "OK: ", length(recetas), " recetas, ", length(propias), " propias, ", sum(n_specs), " specs y ", length(ingredientes), " ingredientes compilados. ",
  "Recetas con más de una spec: ", sum(n_specs > 1), ". Specs con fuente por confirmar: ", sum(inferidas), "."
)
