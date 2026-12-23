# Lectura y validación del catálogo v2 (catalogo/). La usan R/30_compilar_catalogo.R y R/31_revisar_candidatas.R,
# para que una receta candidata pase exactamente los mismos chequeos que una del catálogo.
# Solo define funciones: no lee ni escribe nada al cargarse.

`%||%` <- function(a, b) if (is.null(a)) b else a

patron_id <- "^[a-z0-9]+(-[a-z0-9]+)*$"

leer_json <- function(archivo) {
  tryCatch(
    jsonlite::read_json(archivo, simplifyVector = FALSE),
    error = \(e) stop("JSON inválido en ", basename(archivo), ": ", conditionMessage(e), call. = FALSE)
  )
}

ids_de <- function(lista) vapply(lista, \(x) x$id %||% NA_character_, character(1))

leer_recetas <- function(dir) {
  archivos <- list.files(dir, pattern = "\\.json$", full.names = TRUE)
  lapply(archivos, leer_json) |> setNames(tools::file_path_sans_ext(basename(archivos)))
}

# recetas: el almanaque, con fuente. propias: las recetas de la casa (D36), que no necesitan una.
leer_catalogo <- function(dir) {
  list(
    recetas = leer_recetas(file.path(dir, "recetas")),
    propias = leer_recetas(file.path(dir, "propias")),
    ingredientes = leer_json(file.path(dir, "ingredientes.json")),
    vasos = leer_json(file.path(dir, "vasos.json")),
    fuentes = leer_json(file.path(dir, "fuentes.json")),
    vocab = leer_json(file.path(dir, "vocabularios.json"))
  )
}

# ---- Chequeos: cada función devuelve un vector de errores, vacío si no hay ----

fuera_de <- function(valores, permitidos, que) {
  fuera <- setdiff(unlist(valores), unlist(permitidos))
  if (length(fuera) == 0) return(character())
  paste0(que, " fuera del vocabulario: ", paste(fuera, collapse = ", "))
}

repetidos <- function(ids) {
  if (anyDuplicated(ids) == 0) return(character())
  paste0("id repetido: ", paste(unique(ids[duplicated(ids)]), collapse = ", "))
}

cantidad_valida <- function(x) is.numeric(x) && length(x) == 1 && x > 0

validar_linea <- function(l, cat) {
  ids <- ids_de(cat$ingredientes)
  c(
    fuera_de(l$ingredientId %||% "(vacío)", ids, "ingrediente"),
    fuera_de(l$unit %||% "(vacía)", cat$vocab$units, "unidad"),
    fuera_de(l$role %||% "(vacío)", cat$vocab$roles, "rol"),
    fuera_de(l$stage, cat$vocab$stages, "momento (stage)"),
    if (!cantidad_valida(l$amount)) paste("cantidad inválida en", l$ingredientId),
    if (!is.null(l$published)) c(
      fuera_de(l$published$unit %||% "(vacía)", cat$vocab$publishedUnits, "unidad publicada"),
      if (!cantidad_valida(l$published$amount)) paste("cantidad publicada inválida en", l$ingredientId)
    ),
    unlist(lapply(l$alternatives, \(a) c(
      fuera_de(a$ingredientId, ids, "ingrediente alternativo"),
      fuera_de(a$unit, cat$vocab$units, "unidad alternativa")
    )))
  )
}

es_propia <- function(r) identical(r$source, "personal")

validar_spec <- function(s, r, cat) {
  errores <- c(
    if (!grepl(patron_id, s$id %||% "")) "id de spec inválido",
    if (!es_propia(r)) fuera_de(s$source %||% "(vacía)", lapply(r$references, \(x) x$source), "fuente de la spec (debe estar en references)"),
    if (length(s$ingredients) == 0) "sin ingredientes",
    unlist(lapply(s$ingredients, validar_linea, cat = cat)),
    fuera_de(s$method %||% "(vacío)", cat$vocab$methods, "método"),
    fuera_de(s$ice$serve %||% "(vacío)", cat$vocab$iceServes, "hielo"),
    fuera_de(names(s$ice), c("serve", "chilledGlass", "warmGlass", "dryShake", "dryShakeLast"), "campo de hielo"),
    if (isTRUE(s$ice$chilledGlass) && isTRUE(s$ice$warmGlass)) "vaso frío y precalentado a la vez",
    if (!is.null(s$finalStir) && !is.logical(s$finalStir)) "finalStir debe ser true o false",
    # Armado en el vaso, el revuelto final vale también sin nada que complete: es el que integra el trago.
    if (isTRUE(s$finalStir) && !identical(s$method, "build") && !any(vapply(s$ingredients, \(l) isTRUE(l$top), logical(1)))) "finalStir sin nada que complete el vaso",
    if (!is.null(s$integrate) && !(identical(s$integrate, FALSE) && identical(s$method, "build"))) "integrate solo admite false, y en un trago armado en el vaso",
    if (sum(vapply(s$ingredients, \(l) identical(l$stage, "layer"), logical(1))) == 1) "una sola línea en capas",
    if (any(vapply(s$ingredients, \(l) identical(l$stage, "layer"), logical(1))) && !identical(s$method, "build")) "las capas se arman en el vaso (method build)",
    fuera_de(s$glassId %||% "(vacío)", ids_de(cat$vasos), "vaso"),
    unlist(lapply(s$garnishItems, \(g) c(
      fuera_de(g$item, cat$vocab$garnishItems, "garnish"),
      fuera_de(g$form, cat$vocab$garnishForms, "forma del garnish")
    )))
  )
  if (length(errores) == 0) character() else paste0(s$id %||% "(sin id)", ": ", errores)
}

# La url debe ser del sitio de la fuente (con o sin www).
url_de_fuente <- function(url, fuente, fuentes) {
  dominio <- unlist(lapply(fuentes, \(f) if (identical(f$id, fuente)) f$domain))
  sitio <- sub("^https?://(www\\.)?([^/]+)/.*$", "\\2", paste0(url, "/"))
  length(dominio) == 1 && grepl("^https?://", url) && identical(sitio, dominio)
}

# propia: la receta viene de catalogo/propias/. Pasa los mismos chequeos, salvo los de la fuente.
validar_receta <- function(r, cat, propia = FALSE) {
  campos <- c("id", "name", "family", "source", "validation", "collections", "baseSpirit", "profile", "difficulty", if (!propia) "references", "specs")
  faltan <- setdiff(campos, names(r))
  c(
    if (!grepl(patron_id, r$id %||% "")) "id con formato inválido",
    if (length(faltan) > 0) paste0("faltan campos: ", paste(faltan, collapse = ", ")),
    fuera_de(r$family, cat$vocab$families, "familia"),
    if (!propia) fuera_de(r$source, cat$vocab$sources, "origen"),
    if (propia && !es_propia(r)) "una receta propia lleva source personal (D36)",
    if (propia && !identical(r$validation, "owner")) "una receta propia lleva validation owner (D36)",
    if (propia && r$id %in% names(cat$recetas)) "id repetido en el almanaque",
    if (propia && r$name %in% vapply(cat$recetas, \(x) x$name, character(1))) "nombre repetido en el almanaque",
    fuera_de(r$versionOf, names(cat$recetas), "versionOf"),
    fuera_de(r$baseSpirit, cat$vocab$baseSpirits, "base"),
    fuera_de(r$collections, ids_de(cat$vocab$collections), "colección"),
    fuera_de(r$profile, ids_de(c(cat$vocab$profileTags$structure, cat$vocab$profileTags$flavor)), "perfil"),
    fuera_de(r$parentId, names(cat$recetas), "parentId"),
    if (!isTRUE(r$difficulty %in% 1:3)) "difficulty fuera de 1 a 3",
    # D20: solo recetas verificadas y con fuente.
    if (!propia && !identical(r$validation, "verified")) "validation distinta de verified (D20)",
    if (!propia && length(r$references) == 0) "sin references (D20)",
    unlist(lapply(r$references, \(x) c(
      fuera_de(x$source %||% "(vacía)", ids_de(cat$fuentes), "fuente"),
      if (!url_de_fuente(x$url %||% "", x$source, cat$fuentes)) paste("la url no es de la fuente", x$source)
    ))),
    if (length(r$specs) == 0) "sin specs",
    repetidos(ids_de(r$specs)),
    unlist(lapply(r$specs, validar_spec, r = r, cat = cat))
  )
}

validar_ingrediente <- function(i, cat) {
  ids <- ids_de(cat$ingredientes)
  marcas <- Filter(\(b) nzchar(b) && grepl(tolower(b), tolower(i$name %||% ""), fixed = TRUE), unlist(i$brands))
  c(
    if (!grepl(patron_id, i$id %||% "")) "id con formato inválido",
    if (!nzchar(i$name %||% "")) "sin nombre",
    fuera_de(i$category %||% "(vacía)", ids_de(cat$vocab$ingredientCategories), "categoría"),
    if (!is.numeric(i$abv)) "sin abv",
    fuera_de(lapply(i$substitutes, \(s) s$id), ids, "sustituto"),
    if (any(vapply(i$substitutes, \(s) !is.null(s$base) && !is.logical(s$base), logical(1)))) "sustituto con base distinta de true o false",
    fuera_de(i$kindOf, ids, "kindOf"),
    if (identical(i$kindOf, i$id)) "kindOf apunta a sí mismo",
    # D17: el ingrediente se nombra por su tipo; la marca va en brands.
    if (length(marcas) > 0) paste("nombrado por la marca:", paste(marcas, collapse = ", "))
  )
}

con_nombre <- function(donde, errores) if (length(errores) == 0) character() else paste0(donde, ": ", errores)
