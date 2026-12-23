# Prueba del compositor de ilustraciones (10_utils/31_ilustracion.R). No escribe en el proyecto.
#
# Uso, desde la raíz del proyecto: Rscript R/33_probar_ilustraciones.R
# Termina en "pruebas=<n> fallas=<k>"; código 0 si no hay fallas.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)
source(here("10_utils", "20_catalogo.R"))
source(here("10_utils", "30_color.R"))
source(here("10_utils", "31_ilustracion.R"))

catalogo <- leer_catalogo(here("catalogo"))
colores <- leer_json(here("catalogo", "colores.json"))
piezas <- leer_piezas(here("assets", "cocktails", "piezas"))
componer <- \(r) componer_ilustracion(r, catalogo, piezas, colores)

resultados <- list()
probar <- function(nombre, condicion) {
  resultados[[nombre]] <<- isTRUE(condicion)
  if (!isTRUE(condicion)) cat("FALLA ", nombre, "\n", sep = "")
}
# Píxeles de un SVG: arreglo canal x ancho x alto. Falla si el SVG no es válido.
pixeles <- \(svg, px = 128) tryCatch(rsvg::rsvg_raw(charToRaw(enc2utf8(svg)), width = px, height = px), error = \(e) NULL)

base <- catalogo$recetas[["daiquiri"]]
receta <- function(..., id = "prueba", spec = list()) {
  r <- utils::modifyList(base, list(id = id, ...))
  r$specs[[1]][names(spec)] <- spec
  r
}

# ---- Todo lo que el catálogo puede pedir ----

vasos <- ids_de(catalogo$vasos)
probar("cada vaso del catálogo tiene su pieza", all(vasos %in% names(piezas$vasos)) && all(file.exists(file.path(piezas$dir, "vasos", paste0(vasos, ".svg")))))
probar("cada garnish del índice tiene su archivo, y al revés", setequal(names(piezas$garnish), sub("\\.svg$", "", list.files(file.path(piezas$dir, "garnish")))))
probar("cada ingrediente del catálogo tiene color", all(ids_de(catalogo$ingredientes) %in% names(colores)))

catalogadas <- lapply(catalogo$recetas, componer)
avisos <- unlist(lapply(catalogadas, \(x) x$avisos))
if (length(avisos) > 0) cat(paste0(names(avisos), ": ", avisos, "\n"), sep = "")
probar("las recetas del catálogo se componen sin avisos", length(avisos) == 0)

combinaciones <- expand.grid(vaso = vasos, hielo = unlist(catalogo$vocab$iceServes), stringsAsFactors = FALSE)
validas <- Map(\(v, h) !is.null(pixeles(componer(receta(spec = list(glassId = v, ice = list(serve = h))))$svg, 48)), combinaciones$vaso, combinaciones$hielo)
probar(paste("vasos por hielo:", nrow(combinaciones), "combinaciones válidas"), all(unlist(validas)))

# ---- Cada garnish cambia el dibujo ----

sin_nada <- pixeles(componer(receta(spec = list(garnish = "", garnishItems = list())))$svg)
formas <- unique(unlist(lapply(catalogo$recetas, \(r) lapply(r$specs[[1]]$garnishItems, \(g) paste(g$item, g$form %||% "")))))
cambia <- vapply(formas, \(f) {
  p <- strsplit(f, " ", fixed = TRUE)[[1]]
  g <- Filter(nzchar, list(item = p[1], form = if (length(p) > 1) p[2] else ""))
  mean(pixeles(componer(receta(spec = list(garnish = "", garnishItems = list(g))))$svg) != sin_nada) > 0.0005
}, logical(1))
if (any(!cambia)) cat("sin efecto: ", paste(formas[!cambia], collapse = ", "), "\n", sep = "")
probar(paste("los", length(formas), "garnish del catálogo se ven"), all(cambia))

# ---- Reglas ----

svg <- componer(base)$svg
probar("los mismos datos dan el mismo dibujo", identical(svg, componer(base)$svg))
probar("lleva su marca y su descripción", grepl('data-origen="compuesta"', svg, fixed = TRUE) && grepl('aria-label="Ilustración de Daiquiri', svg, fixed = TRUE))
probar("no quedan marcadores sin reemplazar", !any(vapply(catalogadas, \(x) grepl("{{", x$svg, fixed = TRUE), logical(1))))
probar("un nombre con comillas y signos no rompe el archivo", !is.null(pixeles(componer(receta(name = 'Gin & "Tónico" <x>'))$svg)))
probar("un trago en capas lleva una franja por capa, la primera abajo", {
  capa <- \(id, ml) list(ingredientId = id, amount = ml, unit = "ml", role = "modifier", stage = "layer")
  svg <- componer(receta(spec = list(method = "build", glassId = "shot", ice = list(serve = "none"), ingredients = list(capa("grenadine", 10), capa("cream", 30)))))$svg
  liquido <- regmatches(svg, regexpr('id="liq"[^§]*?</linearGradient>', svg, perl = TRUE))
  paradas <- regmatches(liquido, gregexpr('(?<=<stop offset=")[^"]+', liquido, perl = TRUE))[[1]]
  identical(paradas, c("0", "0.75", "0.75", "1"))
})
probar("un vaso desconocido avisa y no escribe", { x <- componer(receta(spec = list(glassId = "no-existe"))); is.null(x$svg) && grepl("vaso sin pieza", x$avisos) })
probar("un garnish desconocido avisa y se dibuja lo demás", { x <- componer(receta(spec = list(garnishItems = list(list(item = "no-existe"))))); !is.null(x$svg) && any(grepl("garnish sin pieza", x$avisos)) })

linea <- \(id, ml, ...) list(ingredientId = id, amount = ml, unit = "ml", role = "base", ...)
con_ingredientes <- \(...) receta(spec = list(ingredients = list(...)))
probar("un ingrediente sin color avisa", any(grepl("sin color: no-existe", componer(con_ingredientes(linea("no-existe", 30)))$avisos)))
con_tipo <- catalogo
con_tipo$ingredientes <- c(con_tipo$ingredientes, list(list(id = "campari-raro", kindOf = "campari")))
probar("un ingrediente nuevo toma el color de su tipo", identical(tinte_de("campari-raro", colores, setNames(con_tipo$ingredientes, ids_de(con_tipo$ingredientes)))$color, tinte_de("campari", colores, list())$color))

visibles <- \(id) vapply(garnish_visible(catalogo$recetas[[id]]$specs[[1]]), \(g) g$item, "")
probar("lo opcional y lo descartado no se dibujan", length(visibles("campari-soda")) == 0 && identical(visibles("bobby-burns"), "cherry") && identical(visibles("mezcal-negroni"), "orange") && identical(visibles("amaretto-sour"), "cherry") && length(visibles("bloody-mary")) == 0)
probar("lo que solo se exprime sí se dibuja", identical(visibles("alaska"), "orange"))
probar("de dos garnish alternativos se dibuja el primero", identical(visibles("dry-martini"), "lemon"))

# ---- Color ----

ingredientes <- setNames(catalogo$ingredientes, ids_de(catalogo$ingredientes))
tono <- \(...) color_de_mezcla(list(...), colores, ingredientes)$hex
claridad <- \(hex) lch_de(hex)$l
probar("la soda aclara", claridad(tono(linea("campari", 30), linea("soda", 90))) > claridad(tono(linea("campari", 30))))
probar("un poco de café oscurece mucho", claridad(tono(linea("vodka", 50), linea("coffee", 25))) < 50)
probar("la crema aclara", claridad(tono(linea("coffee-liqueur", 30), linea("cream", 30))) > claridad(tono(linea("coffee-liqueur", 30))) + 15)
probar("unas gotas de amargo encima no son una capa", length(separar_capas(list(linea("pisco", 60), list(ingredientId = "angostura", amount = 3, unit = "dash", stage = "float")))$flotador) == 0)
grad <- \(id) regmatches(componer(catalogo$recetas[[id]])$svg, gregexpr('stop-color="#[0-9A-F]{6}"', componer(catalogo$recetas[[id]])$svg))[[1]]
rojo <- \(x) { v <- grDevices::col2rgb(sub('.*(#[0-9A-F]{6}).*', "\\1", x)); v[1] - v[2] }
probar("la granadina del Tequila Sunrise se hunde", { g <- grad("tequila-sunrise"); rojo(g[4]) > rojo(g[1]) + 60 })

# Contra las ilustraciones a mano: el color calculado se parece al que se dibujó.
dibujado <- Filter(Negate(is.null), lapply(setNames(nm = names(catalogo$recetas)), \(id) {
  archivo <- here("assets", "cocktails", "src", paste0(id, ".svg"))
  if (!file.exists(archivo)) return(NULL)
  texto <- paste(readLines(archivo, warn = FALSE, encoding = "UTF-8"), collapse = "\n")
  if (grepl('data-origen="compuesta"', texto, fixed = TRUE)) return(NULL)
  hallado <- regmatches(texto, regexpr('id="liq"[^>]*>\\s*<stop[^>]*stop-color="#[0-9A-Fa-f]{6}', texto, perl = TRUE))
  if (length(hallado) == 1) sub(".*(#[0-9A-Fa-f]{6})$", "\\1", hallado)
}))
calculado <- vapply(names(dibujado), \(id) color_de_mezcla(separar_capas(catalogo$recetas[[id]]$specs[[1]]$ingredients)$mezcla, colores, ingredientes)$hex, "")
distancia <- distancia_color(unname(calculado), unlist(dibujado))
cat("color contra ", length(distancia), " dibujadas a mano: distancia mediana ", round(median(distancia), 1), ", muy distintas ", sum(distancia > 25), "\n", sep = "")
probar("el color calculado se parece al dibujado (mediana bajo 13)", median(distancia) < 13)

fallas <- sum(!unlist(resultados))
cat("pruebas=", length(resultados), " fallas=", fallas, "\n", sep = "")
quit(status = as.integer(fallas > 0))
