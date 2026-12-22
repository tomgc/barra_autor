# Compila el catálogo: valida las fuentes de catalogo/ y genera los módulos de data/ que lee la app.
#
# Entrada : catalogo/recetas/<id>.json   una receta por archivo, con una o más specs
#           catalogo/ingredientes.json, vasos.json, fuentes.json, vocabularios.json
# Salida  : data/recipes.js, data/ingredients.js, data/collections.js (no se editan a mano)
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

ruta <- list(
  recetas = here("catalogo", "recetas"),
  ingredientes = here("catalogo", "ingredientes.json"),
  vasos = here("catalogo", "vasos.json"),
  fuentes = here("catalogo", "fuentes.json"),
  vocabularios = here("catalogo", "vocabularios.json"),
  imagenes = here("assets", "cocktails"),
  salida = here("data")
)

patron_id <- "^[a-z0-9]+(-[a-z0-9]+)*$"
# Campos de la spec que la app espera en el primer nivel de la receta.
campos_spec <- c("ingredients", "method", "ice", "glass", "glassId", "garnish", "garnishItems", "batch", "strain", "specNote")

`%||%` <- function(a, b) if (is.null(a)) b else a

# ---- Lectura -----------------------------------------------------------------

leer <- function(archivo) {
  tryCatch(
    read_json(archivo, simplifyVector = FALSE),
    error = \(e) stop("JSON inválido en ", basename(archivo), ": ", conditionMessage(e), call. = FALSE)
  )
}
ids_de <- function(lista) vapply(lista, \(x) x$id %||% NA_character_, character(1))

ingredientes <- leer(ruta$ingredientes)
vasos <- leer(ruta$vasos)
fuentes <- leer(ruta$fuentes)
vocab <- leer(ruta$vocabularios)
archivos <- list.files(ruta$recetas, pattern = "\\.json$", full.names = TRUE)
recetas <- lapply(archivos, leer)
names(recetas) <- tools::file_path_sans_ext(basename(archivos))

validos <- list(
  ingrediente = ids_de(ingredientes),
  vaso = ids_de(vasos),
  fuente = ids_de(fuentes),
  receta = names(recetas),
  coleccion = ids_de(vocab$collections),
  tag = ids_de(c(vocab$profileTags$structure, vocab$profileTags$flavor)),
  categoria = ids_de(vocab$ingredientCategories)
)

# ---- Validación --------------------------------------------------------------

errores <- character()
anotar <- function(donde, ...) errores <<- c(errores, paste0(donde, ": ", ...))
exigir <- function(donde, valores, permitidos, que) {
  fuera <- setdiff(unlist(valores), unlist(permitidos))
  if (length(fuera) > 0) anotar(donde, que, " fuera del vocabulario: ", paste(fuera, collapse = ", "))
}
sin_repetir <- function(donde, ids) {
  if (anyDuplicated(ids) > 0) anotar(donde, "id repetido: ", paste(unique(ids[duplicated(ids)]), collapse = ", "))
}

validar_linea <- function(donde, l) {
  exigir(donde, l$ingredientId %||% "(vacío)", validos$ingrediente, "ingrediente")
  exigir(donde, l$unit %||% "(vacía)", vocab$units, "unidad")
  exigir(donde, l$role %||% "(vacío)", vocab$roles, "rol")
  exigir(donde, l$stage, vocab$stages, "momento (stage)")
  if (!is.numeric(l$amount) || l$amount <= 0) anotar(donde, "cantidad inválida en ", l$ingredientId)
  if (!is.null(l$published)) {
    exigir(donde, l$published$unit, vocab$units, "unidad publicada")
    if (!is.numeric(l$published$amount) || l$published$amount <= 0) anotar(donde, "cantidad publicada inválida en ", l$ingredientId)
  }
  for (a in l$alternatives) {
    exigir(donde, a$ingredientId, validos$ingrediente, "ingrediente alternativo")
    exigir(donde, a$unit, vocab$units, "unidad alternativa")
  }
}

validar_spec <- function(donde, s, r) {
  if (!grepl(patron_id, s$id %||% "")) anotar(donde, "id de spec inválido")
  exigir(donde, s$source %||% "(vacía)", vapply(r$references, \(x) x$source, character(1)), "fuente de la spec (debe estar en references)")
  if (length(s$ingredients) == 0) anotar(donde, "sin ingredientes")
  for (l in s$ingredients) validar_linea(donde, l)
  exigir(donde, s$method %||% "(vacío)", vocab$methods, "método")
  exigir(donde, s$ice$serve %||% "(vacío)", vocab$iceServes, "hielo")
  exigir(donde, s$glassId %||% "(vacío)", validos$vaso, "vaso")
  for (g in s$garnishItems) {
    exigir(donde, g$item, vocab$garnishItems, "garnish")
    exigir(donde, g$form, vocab$garnishForms, "forma del garnish")
  }
}

validar_receta <- function(archivo, r) {
  if (!identical(r$id, archivo)) anotar(archivo, "el id (", r$id, ") no coincide con el nombre del archivo")
  if (!grepl(patron_id, archivo)) anotar(archivo, "id con formato inválido")
  faltan <- setdiff(c("name", "family", "source", "validation", "collections", "baseSpirit", "profile", "difficulty", "references", "specs"), names(r))
  if (length(faltan) > 0) anotar(archivo, "faltan campos: ", paste(faltan, collapse = ", "))
  exigir(archivo, r$source, vocab$sources, "origen")
  exigir(archivo, r$collections, validos$coleccion, "colección")
  exigir(archivo, r$profile, validos$tag, "perfil")
  exigir(archivo, r$parentId, validos$receta, "parentId")
  # D20: solo recetas verificadas y con fuente.
  if (!identical(r$validation, "verified")) anotar(archivo, "validation distinta de verified (D20)")
  if (length(r$references) == 0) anotar(archivo, "sin references (D20)")
  for (ref in r$references) {
    exigir(archivo, ref$source, validos$fuente, "fuente")
    if (!grepl("^https?://", ref$url %||% "")) anotar(archivo, "referencia sin url: ", ref$source)
  }
  if (length(r$specs) == 0) anotar(archivo, "sin specs")
  sin_repetir(paste0(archivo, "/specs"), ids_de(r$specs))
  for (s in r$specs) validar_spec(paste0(archivo, "/", s$id), s, r)
  for (sufijo in c(".webp", "-256.webp")) {
    if (!file.exists(file.path(ruta$imagenes, paste0(archivo, sufijo)))) anotar(archivo, "falta la ilustración ", archivo, sufijo)
  }
}

if (length(recetas) == 0) anotar("catalogo/recetas", "no hay recetas")
sin_repetir("ingredientes.json", validos$ingrediente)
sin_repetir("vasos.json", validos$vaso)
sin_repetir("fuentes.json", validos$fuente)
for (i in ingredientes) {
  donde <- paste0("ingredientes.json/", i$id)
  exigir(donde, i$category, validos$categoria, "categoría")
  exigir(donde, lapply(i$substitutes, \(s) s$id), validos$ingrediente, "sustituto")
  exigir(donde, i$kindOf, validos$ingrediente, "kindOf")
  if (identical(i$kindOf, i$id)) anotar(donde, "kindOf apunta a sí mismo")
}
for (archivo in names(recetas)) validar_receta(archivo, recetas[[archivo]])

if (length(errores) > 0) {
  stop("El catálogo no valida (", length(errores), " errores). No se escribió nada.\n  ", paste(errores, collapse = "\n  "), call. = FALSE)
}

# ---- Transformación ----------------------------------------------------------

nombre_fuente <- vapply(fuentes, \(f) f$name, character(1)) |> setNames(validos$fuente)

# La primera spec es la que se muestra por defecto: sus campos suben al primer nivel, como espera la app.
# "specs" viaja solo si hay más de una, para no duplicar datos.
compilar_receta <- function(r) {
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
    list(
      specId = principal$id,
      references = lapply(r$references, \(x) list(label = x$label %||% nombre_fuente[[x$source]], url = x$url))
    )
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
orden <- order(vapply(recetas, \(r) as.numeric(r$order %||% Inf), numeric(1)), names(recetas), method = "radix")
compiladas <- lapply(recetas[orden], compilar_receta) |> unname()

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
  paste0("export const GLASSES = ", lista_js(vasos), ";")
)

n_specs <- vapply(recetas, \(r) length(r$specs), integer(1))
inferidas <- vapply(recetas, \(r) isTRUE(r$specs[[1]]$sourceInferred), logical(1))
message(
  "OK: ", length(recetas), " recetas, ", sum(n_specs), " specs y ", length(ingredientes), " ingredientes compilados. ",
  "Recetas con más de una spec: ", sum(n_specs > 1), ". Specs con fuente por confirmar: ", sum(inferidas), "."
)
