# Revisa las recetas candidatas de un encargo antes de que alguien las valide. No toca catalogo/ ni data/.
#
# Uso, desde la raíz del proyecto:
#   Rscript R/31_revisar_candidatas.R --modo=<modo> --dir=<carpeta de trabajo>
#
# Modos, en orden:
#   preparar    escribe excluidos.txt, vocabulario.md y pedido_f/V<n>.json (specs con fuente por confirmar)
#   primera     valida lectura_a/U<nn>.json y escribe pedido_b/U<nn>.json, sin cantidades, para la segunda lectura
#   segunda     compara lectura_a con lectura_b, línea por línea
#   fuentes     compara lectura_f con el catálogo y dice de qué fuente sale cada spec
#   consolidar  escribe candidatas.json, ingredientes_nuevos.json, validacion.md, dudas.md y nombres.md
#
# Cada modo termina en una línea "resumen ...". Código 0 si pudo revisar (aunque haya dudas), 1 si falta
# una lectura o un archivo no se puede leer. Una receta con cualquier problema va a dudas, nunca a candidatas.
#
# lectura_a: [receta con la forma de catalogo/recetas/, una sola spec, cada línea con "published"; "omitted" para
#            lo que la página trae y la spec deja fuera]. Ingredientes nuevos en ingredientes_U<nn>.json.
# lectura_b: [{ id, method, lines: [{ text, amount, unit }] }], con amount null si la página no da cantidad.
# lectura_f: [{ id, readings: [{ source, method, lines }] }]

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)
source(here("10_utils", "20_catalogo.R"))

# ---- Constantes ----------------------------------------------------------------

tolerancia_cifra <- 0.02   # entre dos lecturas de la misma cifra (1/3 leído 0,33 o 0,333)
tolerancia_ml <- 0.5       # al convertir a ml (1 2/3 oz = 50 ml)
similitud_minima <- 0.98   # coseno de proporciones para avisar "parecida a"
unidades_ml <- c(ml = 1, cl = 10, oz = 30, tsp = 5, barspoon = 5, tbsp = 15, cup = 240)
recetas_por_pedido_f <- 20
modos <- c("preparar", "primera", "segunda", "fuentes", "consolidar")

# ---- Argumentos ----------------------------------------------------------------

args <- commandArgs(trailingOnly = TRUE)
opcion <- function(nombre) {
  valor <- grep(paste0("^--", nombre, "="), args, value = TRUE)
  if (length(valor) == 1) sub("^--[a-z]+=", "", valor) else NA_character_
}
modo <- opcion("modo")
dir_trabajo <- opcion("dir")
if (!isTRUE(modo %in% modos) || is.na(dir_trabajo) || !dir.exists(here(dir_trabajo))) {
  message("Uso: Rscript R/31_revisar_candidatas.R --modo=<", paste(modos, collapse = " | "), "> --dir=<carpeta existente>")
  quit(status = 2)
}
en <- function(...) here(dir_trabajo, ...)

terminar <- function(..., codigo = 0) {
  cat("resumen ", modo, " | ", ..., "\n", sep = "")
  quit(status = codigo)
}
escribir <- function(x, ...) {
  dir.create(dirname(en(...)), showWarnings = FALSE, recursive = TRUE)
  writeLines(enc2utf8(x), en(...), useBytes = TRUE)
}
escribir_json <- function(x, ...) {
  escribir(as.character(toJSON(x, auto_unbox = TRUE, digits = NA, null = "null", pretty = 2)), ...)
}

catalogo <- leer_catalogo(here("catalogo"))

normalizar <- function(x) {
  iconv(x, "UTF-8", "ASCII//TRANSLIT") |>
    tolower() |>
    gsub(pattern = "[^a-z0-9]+", replacement = " ") |>
    trimws()
}

# Lee todas las unidades de una carpeta. Devuelve una lista con nombre (U01, U02...).
leer_unidades <- function(carpeta) {
  archivos <- list.files(en(carpeta), pattern = "^[UV][0-9]+\\.json$", full.names = TRUE)
  setNames(lapply(archivos, \(a) tryCatch(leer_json(a), error = \(e) {
    cat("ilegible ", carpeta, "/", basename(a), "\n", sep = "")
    NULL
  })), tools::file_path_sans_ext(basename(archivos)))
}
exigir_unidades <- function(lista, carpeta) {
  malas <- vapply(lista, \(x) is.null(x) || !is.null(names(x)), logical(1))
  if (length(lista) == 0 || any(malas)) {
    terminar("lecturas ilegibles o ausentes en ", carpeta, ": ", if (length(lista)) paste(names(lista)[malas], collapse = ", ") else "todas", codigo = 1)
  }
}

# ---- Comparación de cifras -----------------------------------------------------

# Clave comparable de una cantidad: ml si es volumen; si no, su unidad. NA si no hay cifra.
clave <- function(cantidad, unidad) {
  if (is.null(cantidad) || is.null(unidad) || !is.numeric(cantidad)) return(list(unidad = "sin_cifra", valor = 0))
  if (unidad %in% names(unidades_ml)) return(list(unidad = "ml", valor = cantidad * unidades_ml[[unidad]]))
  list(unidad = unidad, valor = cantidad)
}
textual <- function(cantidad, unidad) if (is.null(cantidad)) "sin cifra" else paste(format(cantidad, digits = 4), unidad %||% "?")

# Empareja dos listas de líneas (cada una, una lista de claves posibles). Devuelve los índices sin pareja.
emparejar <- function(a, b, tolerancia) {
  igual <- function(x, y) x$unidad == y$unidad && abs(x$valor - y$valor) <= tolerancia
  libres <- seq_along(b)
  sin_a <- integer()
  for (i in seq_along(a)) {
    hallada <- Find(\(j) any(outer(seq_along(a[[i]]), seq_along(b[[j]]), Vectorize(\(p, q) igual(a[[i]][[p]], b[[j]][[q]])))), libres)
    if (is.null(hallada)) sin_a <- c(sin_a, i) else libres <- setdiff(libres, hallada)
  }
  list(a = sin_a, b = libres)
}

# ¿La cantidad cargada sale de la publicada? Devuelve el problema, o NULL.
revisar_conversion <- function(l) {
  p <- l$published
  if (is.null(p)) {
    if (!nzchar(l$note %||% "")) return(paste0(l$ingredientId, ": sin published y sin nota que explique la cantidad"))
    return(NULL)
  }
  if (p$unit %in% c("part", "splash")) {
    return(if (!nzchar(l$note %||% "")) paste0(l$ingredientId, ": cantidad en ", p$unit, " sin nota"))
  }
  de <- clave(p$amount, p$unit)
  a <- clave(l$amount, l$unit)
  if (grepl("2:1", p$as %||% "", fixed = TRUE)) de$valor <- floor(de$valor * 1.5 / 2.5) * 2.5   # D19
  else if (!is.null(p$as)) return(NULL)
  tolerancia <- if (de$unidad == "ml") tolerancia_ml else tolerancia_cifra
  if (de$unidad != a$unidad || abs(de$valor - a$valor) > tolerancia) {
    return(paste0(l$ingredientId, ": ", textual(l$amount, l$unit), " no sale de ", textual(p$amount, p$unit)))
  }
  NULL
}

lineas_publicadas <- function(r) {
  c(
    lapply(r$specs[[1]]$ingredients, \(l) list(texto = l$ingredientId, amount = l$published$amount, unit = l$published$unit)),
    lapply(r$omitted, \(o) list(texto = o$text, amount = o$amount, unit = o$unit))
  )
}

# ---- Validación de la primera lectura --------------------------------------------

leer_primera <- function() {
  unidades <- leer_unidades("lectura_a")
  exigir_unidades(unidades, "lectura_a")
  nuevos <- list.files(en("lectura_a"), pattern = "^ingredientes_U[0-9]+\\.json$", full.names = TRUE) |>
    lapply(leer_json) |>
    do.call(what = c)
  recetas <- do.call(c, unname(unidades))
  unidad <- rep(names(unidades), lengths(unidades))
  list(recetas = recetas, unidad = unidad, nuevos = nuevos %||% list(), unidades = unidades)
}

# Catálogo más lo que proponen las lecturas: así una candidata puede usar un ingrediente nuevo o derivar de otra candidata.
ampliar <- function(primera) {
  cat <- catalogo
  nuevos <- primera$nuevos[!duplicated(ids_de(primera$nuevos))]
  cat$ingredientes <- c(cat$ingredientes, Filter(\(i) !(i$id %in% ids_de(cat$ingredientes)), nuevos))
  ids <- ids_de(primera$recetas)
  cat$recetas <- c(cat$recetas, setNames(primera$recetas, ids)[!(ids %in% names(cat$recetas)) & !is.na(ids)])
  cat
}

problemas_nuevos <- function(primera, cat) {
  del_catalogo <- normalizar(vapply(catalogo$ingredientes, \(i) i$name, character(1)))
  nuevos <- primera$nuevos
  nombres <- normalizar(vapply(nuevos, \(i) i$name %||% "", character(1)))
  repetidos_con_otro_id <- vapply(seq_along(nuevos), \(k) any(nombres == nombres[k] & ids_de(nuevos) != ids_de(nuevos)[k]), logical(1))
  Map(\(i, nombre, repetido) c(
    validar_ingrediente(i, cat),
    if (i$id %in% ids_de(catalogo$ingredientes)) "ya existe ese id en el catálogo",
    if (nombre %in% del_catalogo) "ya existe ese nombre en el catálogo",
    if (repetido) "mismo nombre con otro id en otra unidad",
    if (isTRUE(i$inInitialInventory)) "inInitialInventory debe ser false"
  ), nuevos, nombres, repetidos_con_otro_id) |> setNames(ids_de(nuevos))
}

problemas_primera <- function(primera, cat) {
  recetas <- primera$recetas
  ids <- ids_de(recetas)
  nombres <- normalizar(vapply(recetas, \(r) r$name %||% "", character(1)))
  urls <- vapply(recetas, \(r) r$references[[1]]$url %||% NA_character_, character(1))
  propias <- normalizar(vapply(catalogo$recetas, \(r) r$name, character(1)))
  malos <- Filter(length, problemas_nuevos(primera, cat))
  Map(\(r, nombre, id, url) {
    lineas <- if (length(r$specs) == 1) r$specs[[1]]$ingredients
    usa_malos <- intersect(vapply(lineas, \(l) l$ingredientId %||% "", character(1)), names(malos))
    c(
      validar_receta(r, cat),
      if (length(r$specs) != 1) "debe traer una sola spec",
      if (id %in% names(catalogo$recetas)) "el id ya está en el catálogo",
      if (nombre %in% propias) "el nombre ya está en el catálogo",
      if (sum(ids == id, na.rm = TRUE) > 1) "id repetido entre candidatas",
      if (sum(nombres == nombre) > 1) "nombre repetido entre candidatas",
      if (sum(urls == url, na.rm = TRUE) > 1) "misma página que otra candidata",
      if (length(usa_malos) > 0) paste("usa un ingrediente nuevo con problemas:", paste(usa_malos, collapse = ", ")),
      if (nchar(r$specs[[1]]$specNote %||% "") > 300 || nchar(r$origin$text %||% "") > 300) "texto de más de 300 caracteres",
      unlist(lapply(lineas, revisar_conversion))
    )
  }, recetas, nombres, ids, urls)
}

# ---- Segunda lectura -------------------------------------------------------------

problemas_segunda <- function(primera, b_por_id) {
  lapply(primera$recetas, \(r) {
    b <- b_por_id[[r$id %||% ""]]
    if (is.null(b)) return("sin segunda lectura")
    la <- lineas_publicadas(r)
    como_claves <- \(lineas) lapply(lineas, \(l) list(clave(l$amount, l$unit)))
    sobra <- emparejar(como_claves(la), como_claves(b$lines), tolerancia_cifra * unidades_ml[["oz"]])
    c(
      if (length(sobra$a) > 0) paste("solo en la primera lectura:", paste(vapply(la[sobra$a], \(l) paste(l$texto, textual(l$amount, l$unit)), ""), collapse = "; ")),
      if (length(sobra$b) > 0) paste("solo en la segunda lectura:", paste(vapply(b$lines[sobra$b], \(l) paste(l$text, textual(l$amount, l$unit)), ""), collapse = "; ")),
      if (!identical(b$method, r$specs[[1]]$method)) paste0("método distinto: ", r$specs[[1]]$method, " y ", b$method %||% "sin método")
    )
  })
}

leer_segunda <- function() {
  unidades <- leer_unidades("lectura_b")
  exigir_unidades(unidades, "lectura_b")
  recetas <- do.call(c, unname(unidades))
  setNames(recetas, ids_de(recetas))
}

# ---- Avisos para quien valida -------------------------------------------------------

proporciones <- function(s) {
  ml <- vapply(s$ingredients, \(l) { k <- clave(l$amount, l$unit); if (k$unidad == "ml") k$valor else 0 }, numeric(1))
  tapply(ml, vapply(s$ingredients, \(l) l$ingredientId, character(1)), sum)
}
coseno <- function(a, b) {
  nombres <- union(names(a), names(b))
  va <- ifelse(is.na(a[nombres]), 0, a[nombres])
  vb <- ifelse(is.na(b[nombres]), 0, b[nombres])
  if (sum(va^2) == 0 || sum(vb^2) == 0) return(0)
  sum(va * vb) / sqrt(sum(va^2) * sum(vb^2))
}
parecidas_a <- function(r) {
  propia <- proporciones(r$specs[[1]])
  Filter(\(o) any(vapply(o$specs, \(s) coseno(propia, proporciones(s)) >= similitud_minima, logical(1))), catalogo$recetas) |>
    vapply(\(o) o$name, character(1)) |>
    unname()
}
# Mismo criterio que js/engine/matching.js: exacto, alternativa, tipo más específico o sustituto.
faltan_con_la_barra <- function(r, cat) {
  barra <- ids_de(Filter(\(i) isTRUE(i$inInitialInventory), cat$ingredientes))
  por_id <- setNames(cat$ingredientes, ids_de(cat$ingredientes))
  sirve <- \(l) any(c(
    l$ingredientId,
    vapply(l$alternatives %||% list(), \(a) a$ingredientId, character(1)),
    ids_de(Filter(\(i) identical(i$kindOf, l$ingredientId), cat$ingredientes)),
    vapply(por_id[[l$ingredientId]]$substitutes %||% list(), \(s) s$id, character(1))
  ) %in% barra)
  sum(vapply(r$specs[[1]]$ingredients, \(l) !isTRUE(l$optional) && !sirve(l), logical(1)))
}

# ---- Modos ---------------------------------------------------------------------------

if (modo == "preparar") {
  propias <- readLines(here("data", "recetas-propias.js"), encoding = "UTF-8")
  archivadas <- regmatches(propias, regexpr('(?<= name: ")[^"]+', propias, perl = TRUE))
  nombres <- c(vapply(catalogo$recetas, \(r) r$name, character(1)), archivadas) |> unique() |> sort(method = "radix")
  escribir(nombres, "excluidos.txt")
  lista <- \(x) paste0("- `", ids_de(x), "`: ", vapply(x, \(i) i$name, character(1)))
  escribir(c(
    "# Vocabulario del catálogo", "", "## Ingredientes", lista(catalogo$ingredientes), "", "## Vasos (glassId)", lista(catalogo$vasos),
    "", "## Fuentes admitidas", paste0("- `", ids_de(catalogo$fuentes), "`: ", vapply(catalogo$fuentes, \(f) paste0(f$name, ", ", f$domain), character(1))),
    "", "## Listas cerradas",
    paste0("- ", c("families", "baseSpirits", "sources", "methods", "iceServes", "units", "publishedUnits", "roles", "stages", "garnishItems", "garnishForms"), ": ",
           vapply(catalogo$vocab[c("families", "baseSpirits", "sources", "methods", "iceServes", "units", "publishedUnits", "roles", "stages", "garnishItems", "garnishForms")], \(v) paste(unlist(v), collapse = ", "), character(1))),
    paste0("- collections: ", paste(ids_de(catalogo$vocab$collections), collapse = ", ")),
    paste0("- profile: ", paste(ids_de(c(catalogo$vocab$profileTags$structure, catalogo$vocab$profileTags$flavor)), collapse = ", ")),
    paste0("- ingredientCategories: ", paste(ids_de(catalogo$vocab$ingredientCategories), collapse = ", "))
  ), "vocabulario.md")
  por_confirmar <- Filter(\(r) isTRUE(r$specs[[1]]$sourceInferred), catalogo$recetas) |> unname()
  tandas <- split(por_confirmar, ceiling(seq_along(por_confirmar) / recetas_por_pedido_f))
  for (k in names(tandas)) {
    escribir_json(lapply(tandas[[k]], \(r) list(id = r$id, name = r$name, references = lapply(r$references, \(x) x[c("source", "url")]))), "pedido_f", paste0("V", k, ".json"))
  }
  terminar("excluidos ", length(nombres), " | ingredientes ", length(catalogo$ingredientes), " | por confirmar ", length(por_confirmar), " | pedidos ", length(tandas))
}

if (modo == "fuentes") {
  unidades <- leer_unidades("lectura_f")
  exigir_unidades(unidades, "lectura_f")
  lecturas <- do.call(c, unname(unidades))
  lecturas <- setNames(lecturas, ids_de(lecturas))
  por_confirmar <- Filter(\(r) isTRUE(r$specs[[1]]$sourceInferred), catalogo$recetas)
  filas <- lapply(por_confirmar, \(r) {
    s <- r$specs[[1]]
    propias <- lapply(s$ingredients, \(l) list(clave(l$amount, l$unit), clave(l$published$amount, l$published$unit)))
    exigibles <- !vapply(s$ingredients, \(l) isTRUE(l$top) || isTRUE(l$optional), logical(1))
    calza <- vapply(lecturas[[r$id]]$readings %||% list(), \(x) {
      ajenas <- Filter(\(l) !is.null(l$amount), x$lines)
      sobra <- emparejar(propias, lapply(ajenas, \(l) list(clave(l$amount, l$unit))), tolerancia_ml)
      length(ajenas) > 0 && !any(exigibles[sobra$a])
    }, logical(1))
    calzan <- vapply(lecturas[[r$id]]$readings %||% list(), \(x) x$source %||% "", character(1))[calza]
    estado <- if (length(calza) == 0) "sin lectura" else if (length(calzan) == 0) "ninguna" else if (s$source %in% calzan) "confirmada" else "otra"
    list(id = r$id, atribuida = s$source, calzan = paste(calzan, collapse = ", "), estado = estado)
  })
  estados <- vapply(filas, \(f) f$estado, character(1))
  escribir(c(
    "# Fuente de las specs por confirmar", "",
    "Confirmada: las cantidades de la fuente atribuida calzan con el catálogo. Otra: calzan las de otra fuente citada. Ninguna: no calza ninguna.", "",
    "| receta | atribuida | calzan | estado |", "|---|---|---|---|",
    vapply(filas, \(f) paste0("| ", f$id, " | ", f$atribuida, " | ", if (nzchar(f$calzan)) f$calzan else "ninguna", " | ", f$estado, " |"), character(1))
  ), "fuentes.md")
  terminar("recetas ", length(filas), " | confirmada ", sum(estados == "confirmada"), " | otra ", sum(estados == "otra"),
           " | ninguna ", sum(estados == "ninguna"), " | sin lectura ", sum(estados == "sin lectura"))
}

primera <- leer_primera()
ampliado <- ampliar(primera)
p1 <- problemas_primera(primera, ampliado)

if (modo == "primera") {
  for (u in names(primera$unidades)) {
    escribir_json(lapply(primera$unidades[[u]], \(r) list(id = r$id, name = r$name, url = r$references[[1]]$url)), "pedido_b", paste0(u, ".json"))
  }
  con_problemas <- which(lengths(p1) > 0)
  for (i in con_problemas) cat(primera$unidad[i], " ", primera$recetas[[i]]$id %||% "(sin id)", ": ", paste(p1[[i]], collapse = "; "), "\n", sep = "")
  malos <- Filter(length, problemas_nuevos(primera, ampliado))
  for (i in names(malos)) cat("ingrediente ", i, ": ", paste(malos[[i]], collapse = "; "), "\n", sep = "")
  terminar("unidades ", length(primera$unidades), " | recetas ", length(p1), " | con problemas ", length(con_problemas),
           " | ingredientes nuevos ", length(unique(ids_de(primera$nuevos))), " | ingredientes con problemas ", length(malos))
}

p2 <- problemas_segunda(primera, leer_segunda())

if (modo == "segunda") {
  difieren <- which(lengths(p2) > 0)
  for (i in difieren) cat(primera$unidad[i], " ", primera$recetas[[i]]$id %||% "(sin id)", ": ", paste(p2[[i]], collapse = "; "), "\n", sep = "")
  terminar("recetas ", length(p2), " | coinciden ", sum(lengths(p2) == 0), " | difieren ", length(difieren))
}

# consolidar
problemas <- Map(c, p1, p2)
pasa <- lengths(problemas) == 0
candidatas <- lapply(primera$recetas[pasa], \(r) r[setdiff(names(r), "omitted")])
usados <- unique(unlist(lapply(candidatas, \(r) lapply(r$specs[[1]]$ingredients, \(l) l$ingredientId))))
nuevos <- primera$nuevos[!duplicated(ids_de(primera$nuevos))] |> Filter(f = \(i) i$id %in% setdiff(usados, ids_de(catalogo$ingredientes)))
# Una candidata que deriva de otra que no pasó queda sin padre: se avisa y no se pierde.
padres <- c(names(catalogo$recetas), ids_de(candidatas))
candidatas <- lapply(candidatas, \(r) if (is.null(r$parentId) || r$parentId %in% padres) r else r[setdiff(names(r), "parentId")])
escribir_json(candidatas, "candidatas.json")
escribir_json(nuevos, "ingredientes_nuevos.json")

nombre_ing <- setNames(vapply(ampliado$ingredientes, \(i) i$name, character(1)), ids_de(ampliado$ingredientes))
celda <- \(x) gsub("|", "/", x, fixed = TRUE)
fila <- function(r, n) {
  s <- r$specs[[1]]
  faltan <- faltan_con_la_barra(r, ampliado)
  aviso <- c(
    if (length(parecidas_a(r)) > 0) paste("parecida a", paste(parecidas_a(r), collapse = ", ")),
    if (any(vapply(s$ingredients, \(l) l$ingredientId, "") %in% ids_de(nuevos))) "ingrediente nuevo",
    s$specNote
  )
  paste0("| ", n, " | [", celda(r$name), "](", r$references[[1]]$url, ") | ", r$family, " | ", r$baseSpirit, " | ",
         celda(paste(vapply(s$ingredients, \(l) paste(textual(l$amount, l$unit), nombre_ing[[l$ingredientId]]), character(1)), collapse = ", ")),
         " | ", s$method, ", ", celda(s$glass), " | ", if (faltan == 0) "sale" else paste("faltan", faltan), " | ", celda(paste(aviso, collapse = ". ")), " | |")
}
escribir(c(
  "# Recetas candidatas para validar", "",
  "Cada una pasó la validación del catálogo y dos lecturas independientes de su página. En la última columna, anota \"no\" en las que no quieras; las demás se cargan.", "",
  "| n | receta | familia | base | ingredientes | servicio | con la barra inicial | avisos | decisión |", "|---|---|---|---|---|---|---|---|---|",
  unlist(Map(fila, candidatas, seq_along(candidatas))),
  "", "## Ingredientes nuevos", "",
  if (length(nuevos) == 0) "Ninguno." else paste0("- `", ids_de(nuevos), "`: ", vapply(nuevos, \(i) paste0(i$name, " (", i$category, ", ", i$abv, " %)"), character(1)))
), "validacion.md")
escribir(c(
  "# Recetas con dudas", "", "No pasaron algún control y no están en la tabla de validación.", "",
  if (all(pasa)) "Ninguna." else paste0("- ", primera$unidad[!pasa], ", ", vapply(primera$recetas[!pasa], \(r) r$name %||% "(sin nombre)", character(1)), ": ",
                                       vapply(problemas[!pasa], paste, character(1), collapse = "; "), ".")
), "dudas.md")
# El control de cifras no dice si el ingrediente cargado es el que nombra la página: esto se lee, no se calcula.
b_por_id <- leer_segunda()
escribir(c(
  "# Ingredientes cargados y como los nombra la página", "",
  unlist(lapply(candidatas, \(r) c(
    paste0("## ", r$id), paste0("- página: ", r$references[[1]]$url),
    paste0("- cargado: ", paste(vapply(r$specs[[1]]$ingredients, \(l) paste0(textual(l$published$amount, l$published$unit), " ", nombre_ing[[l$ingredientId]], if (!is.null(l$note)) paste0(" [", l$note, "]")), character(1)), collapse = "; ")),
    paste0("- leído: ", paste(vapply(b_por_id[[r$id]]$lines, \(l) paste(textual(l$amount, l$unit), l$text), character(1)), collapse = "; ")),
    paste0("- servicio: ", r$specs[[1]]$method, ", ", r$specs[[1]]$glass, ", hielo ", r$specs[[1]]$ice$serve, ", ", r$specs[[1]]$garnish), ""
  )))
), "nombres.md")
terminar("recetas ", length(pasa), " | candidatas ", sum(pasa), " | con dudas ", sum(!pasa), " | ingredientes nuevos ", length(nuevos),
         " | salen con la barra ", sum(vapply(candidatas, faltan_con_la_barra, numeric(1), cat = ampliado) == 0))
