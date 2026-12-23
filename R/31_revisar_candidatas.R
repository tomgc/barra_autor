# Revisa las recetas candidatas de un encargo antes de que alguien las valide. No toca catalogo/ ni data/.
#
# Uso, desde la raíz del proyecto:
#   Rscript R/31_revisar_candidatas.R --modo=<modo> --dir=<carpeta de trabajo> [--fuentes=<id>,<id>] [--catalogo=<carpeta>]
#
# Con --fuentes, solo se admiten recetas de esas fuentes. Sin la opción, valen todas las de catalogo/fuentes.json.
# Con --catalogo, se compara con esa carpeta en vez de catalogo/ (lo usa la prueba).
#
# Modos, en orden:
#   preparar    escribe 50_excluidos.txt, 50_vocabulario.md y 50_pedido_f_v<n>.json (specs con fuente por confirmar)
#   primera     valida 50_a_u<nn>.json y escribe 50_pedido_b_u<nn>.json, sin cantidades, para la segunda lectura
#   segunda     compara 50_a_u<nn>.json con 50_b_u<nn>.json, línea por línea
#   fuentes     compara 50_f_v<n>.json con el catálogo, dice de qué fuente sale cada spec y escribe 50_fuentes.md
#   consolidar  escribe 50_candidatas.json, 50_ingredientes_nuevos.json, 50_validacion.md, 50_dudas.md y 50_nombres.md
#
# Cada modo termina en una línea "resumen ...". Código 0 si pudo revisar (aunque haya dudas), 1 si falta
# una lectura o un archivo no se puede leer. Una receta con cualquier problema va a dudas, nunca a candidatas; un
# registro mal formado es un problema de esa receta y no corta la revisión de las demás.
#
# 50_a: [receta con la forma de catalogo/recetas/, una sola spec, cada línea con "published"; "omitted" para
#            lo que la página trae y la spec deja fuera]. Ingredientes nuevos en 50_a_u<nn>_ingredientes.json.
# 50_b: [{ id, method, finalStir, lines: [{ text, amount, unit }] }], con amount null si la página no da cantidad.
#            finalStir (true o false) dice si la página pide revolver después de completar el vaso.
# 50_f: [{ id, readings: [{ source, method, lines }] }]
# 50_arbitrajes.md (opcional): tabla cuya primera columna es el id de cada receta que resolvió una tercera lectura.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)
source(here("10_utils", "20_catalogo.R"))

# ---- Constantes ----------------------------------------------------------------

tolerancia_cifra <- 0.02   # entre dos lecturas de la misma cifra (1/3 leído 0,33 o 0,333)
tolerancia_ml <- 0.5       # al convertir a ml (1 2/3 oz = 50 ml)
tolerancia_relativa <- 0.015 # para volúmenes grandes (1/3 de taza leído 0,33 o 0,333)
tolerancia_taza <- 1.25    # por taza publicada con dos decimales (1/8 leído 0,13)
jugo_por_pieza <- c(lime = 30, lemon = 45, orange = 75)   # ml; las demás piezas, hasta 100
omitido_maximo_ml <- 15    # más que esto fuera de la receta es una duda, también el agua: ya es parte del trago
similitud_minima <- 0.98   # coseno de proporciones para avisar "parecida a"
unidades_ml <- c(ml = 1, cl = 10, oz = 30, tsp = 5, barspoon = 5, tbsp = 15, cup = 240)
recetas_por_pedido_f <- 20
con_gas <- c("soda", "tonic", "ginger-beer", "ginger-ale", "cola", "sparkling-wine", "stout", "grapefruit-soda", "lemon-lime-soda", "hard-cider", "lager")
con_espuma <- c("egg-white", "whole-egg", "egg-yolk", "aquafaba")
modos <- c("preparar", "primera", "segunda", "fuentes", "consolidar")

# ---- Argumentos ----------------------------------------------------------------

args <- commandArgs(trailingOnly = TRUE)
opcion <- function(nombre) {
  valor <- grep(paste0("^--", nombre, "="), args, value = TRUE)
  if (length(valor) == 1) sub("^--[a-z]+=", "", valor) else NA_character_
}
modo <- opcion("modo")
dir_trabajo <- opcion("dir")
fuentes_admitidas <- strsplit(opcion("fuentes"), ",", fixed = TRUE)[[1]]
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

dir_catalogo <- opcion("catalogo")
catalogo <- leer_catalogo(here(if (is.na(dir_catalogo)) "catalogo" else dir_catalogo))
if (anyNA(fuentes_admitidas)) fuentes_admitidas <- ids_de(catalogo$fuentes)
if (!all(fuentes_admitidas %in% ids_de(catalogo$fuentes))) terminar("--fuentes trae un id que no está en catalogo/fuentes.json", codigo = 2)

# Sin tildes por tabla propia: la transliteración de iconv cambia entre macOS y Linux.
normalizar <- function(x) {
  tolower(x) |>
    chartr(old = "àáâãäåçèéêëìíîïñòóôõöùúûüý", new = "aaaaaaceeeeiiiinooooouuuuy") |>
    gsub(pattern = "[^a-z0-9]+", replacement = " ") |>
    trimws()
}
una_linea <- function(x) gsub("[\r\n]+", " ", x)

# ---- Forma de los registros ----------------------------------------------------
# Las lecturas las escriben otros: antes de usar un registro se comprueba que cada campo es del tipo que se espera.

es_objeto <- function(x) is.list(x) && length(x) > 0 && !is.null(names(x))
es_lista <- function(x) is.list(x) && is.null(names(x))
es_texto <- function(x) is.character(x) && length(x) == 1 && !is.na(x) && nzchar(x)
es_cadena <- function(x) is.character(x) && length(x) == 1 && !is.na(x)   # admite vacía
es_numero <- function(x) is.numeric(x) && length(x) == 1 && !is.na(x)
es_logico <- function(x) is.logical(x) && length(x) == 1 && !is.na(x)
o_nada <- function(prueba) \(x) is.null(x) || prueba(x)
lista_de <- function(prueba) \(x) es_lista(x) && all(vapply(x, prueba, logical(1)))

# Campos de x que no pasan su prueba. pruebas: lista con nombre (campo = función).
campos_malos <- function(x, pruebas, donde = "") {
  if (!es_objeto(x)) return(paste0(donde, "no es un objeto"))
  malos <- names(pruebas)[!vapply(names(pruebas), \(k) isTRUE(pruebas[[k]](x[[k]])), logical(1))]
  if (length(malos) > 0) paste0(donde, malos)
}
forma_linea_leida <- list(text = es_texto, amount = o_nada(es_numero), unit = o_nada(es_texto))
cifra_con_unidad <- \(l) is.null(l$amount) || es_texto(l$unit)

forma_receta <- function(r) {
  malos <- campos_malos(r, list(
    id = es_texto, name = es_texto, family = es_texto, source = es_texto, validation = es_texto, baseSpirit = es_texto,
    collections = lista_de(es_texto), profile = lista_de(es_texto), difficulty = es_numero, parentId = o_nada(es_texto),
    references = \(x) lista_de(es_objeto)(x) && length(x) > 0, specs = \(x) lista_de(es_objeto)(x) && length(x) > 0,
    origin = o_nada(es_objeto), omitted = o_nada(lista_de(es_objeto))
  ))
  if (length(malos) > 0) return(malos)
  s <- r$specs[[1]]
  c(
    unlist(lapply(r$references, campos_malos, list(source = es_texto, url = es_texto), "references.")),
    campos_malos(s, list(
      id = es_texto, source = es_texto, method = es_texto, glass = es_texto, glassId = es_texto, garnish = es_texto,
      garnishItems = lista_de(es_objeto), specNote = o_nada(es_cadena), ice = \(x) es_objeto(x) && es_texto(x$serve),
      ingredients = \(x) lista_de(es_objeto)(x) && length(x) > 0
    ), "specs."),
    if (es_objeto(r$origin)) campos_malos(r$origin, list(text = o_nada(es_texto)), "origin."),
    unlist(lapply(r$omitted, \(o) c(campos_malos(o, forma_linea_leida, "omitted."), if (!cifra_con_unidad(o)) "omitted.unit"))),
    if (lista_de(es_objeto)(s$garnishItems)) unlist(lapply(s$garnishItems, campos_malos, list(item = es_texto, form = o_nada(es_texto)), "garnishItems.")),
    if (lista_de(es_objeto)(s$ingredients)) unlist(lapply(s$ingredients, \(l) c(
      campos_malos(l, list(
        ingredientId = es_texto, unit = es_texto, role = es_texto, amount = es_numero, note = o_nada(es_cadena), stage = o_nada(es_texto),
        optional = o_nada(es_logico), top = o_nada(es_logico), alternatives = o_nada(lista_de(es_objeto))
      ), "ingredients."),
      if (!is.null(l$published)) campos_malos(l$published, list(amount = es_numero, unit = es_texto, as = o_nada(es_texto)), "published."),
      if (lista_de(es_objeto)(l$alternatives %||% list())) unlist(lapply(l$alternatives, campos_malos, list(ingredientId = es_texto, unit = o_nada(es_texto)), "alternatives."))
    )))
  ) |> unique()
}
forma_ingrediente <- function(i) {
  malos <- campos_malos(i, list(
    id = es_texto, name = es_texto, category = es_texto, abv = es_numero, spiritFamily = o_nada(es_texto), balanceClass = o_nada(es_texto),
    kindOf = o_nada(es_texto), aliases = o_nada(lista_de(es_cadena)), brands = o_nada(lista_de(es_cadena)), substitutes = o_nada(lista_de(es_objeto))
  ))
  if (length(malos) > 0) malos else unlist(lapply(i$substitutes, campos_malos, list(id = es_texto), "substitutes."))
}
forma_lectura <- function(x) {
  malos <- campos_malos(x, list(method = o_nada(es_texto), finalStir = o_nada(es_logico), lines = lista_de(es_objeto)))
  if (length(malos) > 0) return(malos)
  unlist(lapply(x$lines, \(l) c(campos_malos(l, forma_linea_leida, "lines."), if (!cifra_con_unidad(l)) "lines.unit"))) |> unique()
}
mal_formado <- function(campos) if (length(campos) > 0) paste("registro mal formado:", paste(campos, collapse = ", "))

# Red de seguridad: un chequeo que falla por algo no previsto es un problema de esa receta, no de la corrida.
con_red <- function(expresion) tryCatch(expresion, error = \(e) paste("no se pudo revisar:", una_linea(conditionMessage(e))))

# Lee las unidades de una lectura (a, b o f; o los ingredientes de a). Devuelve una lista con nombre (u01, u02...).
leer_unidades <- function(lectura, sufijo = "") {
  patron <- paste0("^50_", lectura, "_([uv][0-9]+)", sufijo, "\\.json$")
  archivos <- list.files(en(), pattern = patron)
  setNames(lapply(archivos, \(a) tryCatch(leer_json(en(a)), error = \(e) {
    cat("ilegible ", a, "\n", sep = "")
    NULL
  })), sub(patron, "\\1", archivos))
}
exigir_unidades <- function(lista, lectura) {
  malas <- vapply(lista, \(x) is.null(x) || !is.null(names(x)), logical(1))
  if ((length(lista) == 0 && lectura != "a ingredientes") || any(malas)) {
    terminar("lecturas ilegibles o ausentes en 50_", lectura, ": ", if (length(lista)) paste(names(lista)[malas], collapse = ", ") else "todas", codigo = 1)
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

# ¿Dos claves son la misma cantidad? tolerancia_volumen, en ml; las demás unidades se comparan como cifras.
misma_cantidad <- function(x, y, tolerancia_volumen) {
  if (x$unidad != y$unidad) return(FALSE)
  tolerancia <- if (x$unidad == "ml") max(tolerancia_volumen, tolerancia_relativa * x$valor) else tolerancia_cifra
  abs(x$valor - y$valor) <= tolerancia + 1e-9
}

# Empareja dos listas de líneas (cada una, una lista de claves posibles). Devuelve los índices sin pareja.
emparejar <- function(a, b, tolerancia) {
  igual <- function(x, y) misma_cantidad(x, y, tolerancia)
  libres <- seq_along(b)
  sin_a <- integer()
  for (i in seq_along(a)) {
    hallada <- Find(\(j) any(outer(seq_along(a[[i]]), seq_along(b[[j]]), Vectorize(\(p, q) igual(a[[i]][[p]], b[[j]][[q]])))), libres)
    if (is.null(hallada)) sin_a <- c(sin_a, i) else libres <- setdiff(libres, hallada)
  }
  list(a = sin_a, b = libres)
}

# Líneas de la spec que no calzan con la página por un motivo conocido, que una comparación de cifras no puede juzgar.
# faltan: líneas de la spec sin pareja; libres: líneas de la página sin pareja. Devuelve list(motivos, sin_motivo), con
# los índices de faltan que siguen sin explicación. Cada línea de la página explica una sola diferencia.
explicar_diferencias <- function(faltan, libres) {
  es_ml <- \(l) clave(l$amount, l$unit)$unidad == "ml"
  ml_de <- \(l) clave(l$amount, l$unit)$valor
  motivos <- character()
  pendientes <- seq_along(faltan)
  usar <- function(lineas, j, motivo) {
    motivos <<- c(motivos, motivo)
    pendientes <<- setdiff(pendientes, lineas)
    libres <<- libres[-j]
  }
  nombrar <- \(i) paste(vapply(faltan[i], \(l) paste(l$ingredientId, textual(l$amount, l$unit)), ""), collapse = " y ")

  # Un rango: la nota dice "3 a 4" y la lectura trae uno de los dos extremos.
  for (i in pendientes) {
    rango <- regmatches(faltan[[i]]$note %||% "", regexec("([0-9]+) a ([0-9]+)", faltan[[i]]$note %||% ""))[[1]]
    if (length(rango) != 3) next
    j <- Position(\(x) identical(x$unit, faltan[[i]]$unit) && x$amount >= as.numeric(rango[2]) && x$amount <= as.numeric(rango[3]), libres)
    if (!is.na(j)) usar(i, j, paste0(nombrar(i), " está en el rango de la nota"))
  }
  # Un jarabe o una miel con otra concentración: la página nombra un jarabe y los ml no son los mismos.
  for (i in pendientes) {
    if (!es_ml(faltan[[i]]) || !(faltan[[i]]$ingredientId %in% ids_jarabe)) next
    j <- Position(\(x) es_ml(x) && grepl("honey|miel|syrup|jarabe", x$text, ignore.case = TRUE), libres)
    if (!is.na(j)) usar(i, j, paste0(nombrar(i), " puede ser la conversión de ", textual(libres[[j]]$amount, libres[[j]]$unit), " ", una_linea(libres[[j]]$text)))
  }
  # Una mezcla: dos o más líneas de la spec suman una de la página.
  en_ml <- Filter(\(i) es_ml(faltan[[i]]), pendientes)
  if (length(en_ml) >= 2) {
    suma <- list(unidad = "ml", valor = sum(vapply(faltan[en_ml], ml_de, 0)))
    j <- Position(\(x) es_ml(x) && misma_cantidad(suma, clave(x$amount, x$unit), tolerancia_ml), libres)
    if (!is.na(j)) usar(en_ml, j, paste0(nombrar(en_ml), " suman ", textual(libres[[j]]$amount, libres[[j]]$unit), " ", una_linea(libres[[j]]$text)))
  }
  # Una línea sin cifra ("unas gotas"): la página la nombra y la spec le puso una cantidad. Van
  # primero las que no están en ml: son las que suelen venir como "unas gotas".
  for (i in pendientes[order(vapply(faltan[pendientes], es_ml, logical(1)))]) {
    j <- Position(\(x) is.null(x$amount), libres)
    if (!is.na(j)) usar(i, j, paste0(nombrar(i), " puede ser \"", una_linea(libres[[j]]$text), "\", sin cifra en la página"))
  }
  list(motivos = motivos, sin_motivo = pendientes)
}

# ¿La cantidad cargada sale de la publicada? Devuelve el problema, o NULL.
revisar_conversion <- function(l) {
  p <- l$published
  if (is.null(p)) {
    if (!nzchar(l$note %||% "")) return(paste0(l$ingredientId, ": sin published y sin nota que explique la cantidad"))
    return(NULL)
  }
  if (!is.null(p$as) && !identical(p$as, "jarabe 2:1")) return(paste0(l$ingredientId, ": \"as\" solo admite \"jarabe 2:1\""))
  if (!is.null(p$as) && !identical(l$ingredientId, "simple-syrup")) return(paste0(l$ingredientId, ": \"as\" solo vale para simple-syrup"))
  # La solución salina entra como una pizca de sal: la nota dice cuántas gotas pide la fuente.
  if (identical(l$ingredientId, "salt") && identical(l$unit, "pinch") && p$unit %in% c("drop", "dash", "barspoon", "tsp", "ml", "oz")) {
    return(if (!nzchar(l$note %||% "")) "salt: solución salina sin nota")
  }
  # Partes, chorros y piezas no tienen una equivalencia fija en ml: se exige que la nota la diga.
  nominal <- p$unit %in% c("part", "splash") || (p$unit == "unit" && l$unit == "ml")
  if (nominal) {
    if (!nzchar(l$note %||% "")) return(paste0(l$ingredientId, ": cantidad en ", p$unit, " sin nota"))
    if (l$unit != "ml") return(paste0(l$ingredientId, ": cantidad en ", p$unit, " sin convertir a ml"))
    if (p$unit == "splash" && l$amount > 30 * p$amount) return(paste0(l$ingredientId, ": más de 30 ml por chorro"))
    if (p$unit == "unit") {
      por_pieza <- l$amount / p$amount
      esperado <- if (l$ingredientId %in% names(jugo_por_pieza)) jugo_por_pieza[[l$ingredientId]]
      if (por_pieza > 100 || (!is.null(esperado) && abs(por_pieza - esperado) > 1)) return(paste0(l$ingredientId, ": ", format(por_pieza, digits = 3), " ml por pieza"))
    }
    return(NULL)
  }
  de <- clave(p$amount, p$unit)
  a <- clave(l$amount, l$unit)
  # D19: por 1,5 y hacia abajo al múltiplo de 2,5. Antes se llevan los ml a la media unidad: 1/3 oz, leído 0,33, son 10 ml.
  if (!is.null(p$as)) de$valor <- floor(round(de$valor * 2) / 2 * 1.5 / 2.5 + 1e-9) * 2.5
  if (!misma_cantidad(de, a, if (p$unit == "cup") max(tolerancia_taza, tolerancia_ml) else tolerancia_ml)) {
    return(paste0(l$ingredientId, ": ", textual(l$amount, l$unit), " no sale de ", textual(p$amount, p$unit)))
  }
  NULL
}

# Una parte debe valer lo mismo en todas las líneas de la receta, y algo razonable.
revisar_partes <- function(lineas) {
  valor <- unlist(lapply(lineas, \(l) if (identical(l$published$unit, "part")) l$amount / l$published$amount))
  if (length(valor) == 0) return(NULL)
  if (max(valor) - min(valor) > tolerancia_ml * 2) return("una parte no vale lo mismo en todas las líneas")
  if (min(valor) < 5 || max(valor) > 60) "una parte fuera de 5 a 60 ml"
}

revisar_omitidos <- function(r) {
  de_mas <- Filter(\(o) {
    k <- clave(o$amount, o$unit)
    # Una piel aporta aceite y no volumen; un chorro o una parte de agua corrige el hielo.
    pieza <- k$unidad %in% c("part", "unit", "splash") && !grepl("agua|water|piel|cáscara|twist|peel|zest", o$text, ignore.case = TRUE)
    pieza || (k$unidad == "ml" && k$valor > omitido_maximo_ml)
  }, r$omitted)
  if (length(de_mas) > 0) paste("deja fuera una cantidad importante:", paste(vapply(de_mas, \(o) paste(textual(o$amount, o$unit), o$text), ""), collapse = "; "))
}

# La app arma los pasos desde los datos (js/engine/steps.js): lo que la nota dice y los datos no, no se ejecuta.
revisar_pasos <- function(r) {
  s <- r$specs[[1]]
  completa <- any(vapply(s$ingredients, \(l) isTRUE(l$top), logical(1)))
  agitadas <- Filter(\(l) l$ingredientId %in% con_gas && !isTRUE(l$top) && is.null(l$stage) && !grepl("agita", l$note %||% "", ignore.case = TRUE), s$ingredients)
  c(
    if (!identical(s$method, "build") && length(agitadas) > 0) paste("bebida con gas en la mezcla, sin top:", paste(vapply(agitadas, \(l) l$ingredientId, ""), collapse = ", ")),
    if (grepl("agita[^.;]*(sin hielo|en seco)", s$specNote %||% "", ignore.case = TRUE) && !isTRUE(s$ice$dryShake)) "la nota pide agitar sin hielo y ice no trae dryShake",
    if (completa && grepl("revuelv[^.;]*(al final|despu[ée]s|apenas)|(al final|despu[ée]s de completar)[^.;]*revuelv", s$specNote %||% "", ignore.case = TRUE) && !grepl("(no|sin) (se )?(revuelv|revolver)", s$specNote, ignore.case = TRUE) && !isTRUE(s$finalStir)) "la nota pide revolver al final y la spec no trae finalStir",
    if (grepl("(precal[ie]+nt|entibi)[^.;]*(vaso|taza|copa|jarro)|(vaso|taza|copa|jarro)[^.;]*precalentad|calient[ae] (el|la|un|una) (vaso|taza|copa|jarro)", s$specNote %||% "", ignore.case = TRUE) && !isTRUE(s$ice$warmGlass)) "la nota pide precalentar el vaso y ice no trae warmGlass",
    if (any(vapply(s$ingredients, \(l) identical(l$ingredientId, "water") && grepl("calient|hirv", l$note %||% "", ignore.case = TRUE), logical(1)))) "el agua caliente es hot-water, no water",
    if (isTRUE(s$ice$chilledGlass) && any(vapply(s$ingredients, \(l) identical(l$ingredientId, "hot-water"), logical(1)))) "trago caliente con el vaso frío",
    if (identical(s$glassId, "shot") && !identical(s$ice$serve, "none")) "un shot se sirve sin hielo"
  )
}
# Aviso, no problema: hay páginas que no lo piden.
espuma_sin_agitado_en_seco <- function(r) {
  s <- r$specs[[1]]
  identical(s$method, "shake") && !isTRUE(s$ice$dryShake) && any(vapply(s$ingredients, \(l) l$ingredientId %in% con_espuma, logical(1)))
}

lineas_publicadas <- function(r) {
  c(
    lapply(r$specs[[1]]$ingredients, \(l) list(texto = l$ingredientId, amount = l$published$amount, unit = l$published$unit)),
    lapply(r$omitted, \(o) list(texto = o$text, amount = o$amount, unit = o$unit))
  )
}

# Lo que el catálogo no exige pero una candidata de una sola página sí debe cumplir.
revisar_atribucion <- function(r) {
  s <- r$specs[[1]]
  c(
    if (length(r$references) != 1) "debe traer una sola referencia",
    if (!identical(s$id, r$references[[1]]$source) || !identical(s$source, r$references[[1]]$source)) "la spec no lleva el id de su fuente",
    if (!grepl("^20[0-9]{2}-[01][0-9]-[0-3][0-9]$", s$accessed %||% "")) "accessed sin fecha AAAA-MM-DD",
    if (!is.null(s$batch) && !identical(s$batch, "sour")) "batch solo admite sour",
    if (!is.null(s$strain) && !es_logico(s$strain)) "strain debe ser true o false",
    if (any(c("order", "image") %in% names(r))) "no debe traer order ni image"
  )
}

# ---- Validación de la primera lectura --------------------------------------------

leer_primera <- function() {
  unidades <- leer_unidades("a")
  exigir_unidades(unidades, "a")
  de_ingredientes <- leer_unidades("a", "_ingredientes")
  exigir_unidades(de_ingredientes, "a ingredientes")
  todas <- do.call(c, unname(unidades)) %||% list()
  unidad <- rep(names(unidades), lengths(unidades))
  # Un published con cifra y unidad vacías es lo mismo que no traerlo: la página no da la cantidad.
  todas <- lapply(todas, \(r) con_red_original(r, {
    r$specs[[1]]$ingredients <- lapply(r$specs[[1]]$ingredients, \(l) if (is.null(l$published$amount) && is.null(l$published$unit)) l[setdiff(names(l), "published")] else l)
    r
  }))
  forma <- lapply(todas, \(r) con_red(mal_formado(forma_receta(r))))
  sana <- lengths(forma) == 0
  propuestos <- do.call(c, unname(de_ingredientes)) %||% list()
  forma_ing <- lapply(propuestos, \(i) con_red(mal_formado(forma_ingrediente(i))))
  list(
    recetas = todas[sana], unidad = unidad[sana], nuevos = propuestos[lengths(forma_ing) == 0], unidades = unidades,
    malas = list(unidad = unidad[!sana], id = vapply(todas[!sana], id_o_nada, ""), nombre = vapply(todas[!sana], id_o_nada, "", "name"), problema = unlist(forma[!sana])),
    ingredientes_malos = setNames(as.list(unlist(forma_ing)), vapply(propuestos[lengths(forma_ing) > 0], id_o_nada, ""))
  )
}
id_o_nada <- function(x, campo = "id") { v <- if (es_objeto(x)) x[[campo]]; if (es_texto(v)) una_linea(v) else "(sin id)" }
con_red_original <- function(original, expresion) tryCatch(expresion, error = \(e) original)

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
  # Dos unidades pueden proponer el mismo ingrediente; si no lo definen igual, alguien tiene que elegir.
  huella <- vapply(nuevos, \(i) paste(normalizar(i$name), i$category, i$abv, i$kindOf %||% ""), character(1))
  definido_distinto <- vapply(seq_along(nuevos), \(k) any(ids_de(nuevos) == ids_de(nuevos)[k] & huella != huella[k]), logical(1))
  usados <- \(campo) unique(unlist(lapply(catalogo$ingredientes, \(i) i[[campo]])))
  salida <- Map(\(i, nombre, repetido, distinto) con_red(c(
    validar_ingrediente(i, cat),
    fuera_de(i$balanceClass, usados("balanceClass"), "balanceClass"),
    fuera_de(i$spiritFamily, usados("spiritFamily"), "spiritFamily"),
    if (distinto) "mismo id con otra definición en otra unidad",
    if (i$id %in% ids_de(catalogo$ingredientes)) "ya existe ese id en el catálogo",
    if (nombre %in% del_catalogo) "ya existe ese nombre en el catálogo",
    if (repetido) "mismo nombre con otro id en otra unidad",
    if (isTRUE(i$inInitialInventory)) "inInitialInventory debe ser false"
  )), nuevos, nombres, repetidos_con_otro_id, definido_distinto) |> setNames(ids_de(nuevos))
  c(salida, primera$ingredientes_malos)
}

problemas_primera <- function(primera, cat) {
  recetas <- primera$recetas
  ids <- ids_de(recetas)
  nombres <- normalizar(vapply(recetas, \(r) r$name %||% "", character(1)))
  urls <- vapply(recetas, \(r) r$references[[1]]$url, character(1))
  propias <- normalizar(vapply(catalogo$recetas, \(r) r$name, character(1)))
  malos <- Filter(length, problemas_nuevos(primera, cat))
  Map(\(r, nombre, id, url) con_red({
    lineas <- r$specs[[1]]$ingredients
    usa_malos <- intersect(vapply(lineas, \(l) l$ingredientId %||% "", character(1)), names(malos))
    c(
      validar_receta(r, cat),
      if (length(r$specs) != 1) "debe traer una sola spec",
      if (!(r$references[[1]]$source %in% fuentes_admitidas)) paste("fuente no admitida en esta revisión:", r$references[[1]]$source),
      if (id %in% names(catalogo$recetas)) "el id ya está en el catálogo",
      if (nombre %in% propias) "el nombre ya está en el catálogo",
      if (sum(ids == id, na.rm = TRUE) > 1) "id repetido entre candidatas",
      if (sum(nombres == nombre) > 1) "nombre repetido entre candidatas",
      if (sum(urls == url, na.rm = TRUE) > 1) "misma página que otra candidata",
      if (length(usa_malos) > 0) paste("usa un ingrediente nuevo con problemas:", paste(usa_malos, collapse = ", ")),
      if (nchar(r$specs[[1]]$specNote %||% "") > 300 || nchar(r$origin$text %||% "") > 300) "texto de más de 300 caracteres",
      unlist(lapply(lineas, revisar_conversion)),
      revisar_partes(lineas),
      revisar_pasos(r),
      revisar_atribucion(r),
      revisar_omitidos(r)
    )
  }), recetas, nombres, ids, urls)
}

# ---- Segunda lectura -------------------------------------------------------------

sin_segunda <- "sin segunda lectura"

problemas_segunda <- function(primera, b_por_id) {
  lapply(primera$recetas, \(r) con_red({
    b <- b_por_id[[r$id]]
    if (is.null(b)) return(sin_segunda)
    mala <- mal_formado(forma_lectura(b))
    if (!is.null(mala)) return(paste("segunda lectura,", mala))
    la <- lineas_publicadas(r)
    como_claves <- \(lineas) lapply(lineas, \(l) list(clave(l$amount, l$unit)))
    sobra <- emparejar(como_claves(la), como_claves(b$lines), tolerancia_cifra * unidades_ml[["oz"]])
    c(
      if (length(sobra$a) > 0) paste("solo en la primera lectura:", paste(vapply(la[sobra$a], \(l) paste(l$texto, textual(l$amount, l$unit)), ""), collapse = "; ")),
      if (length(sobra$b) > 0) paste("solo en la segunda lectura:", paste(vapply(b$lines[sobra$b], \(l) paste(l$text, textual(l$amount, l$unit)), ""), collapse = "; ")),
      if (!identical(b$method, r$specs[[1]]$method)) paste0("método distinto: ", r$specs[[1]]$method, " y ", b$method %||% "sin método"),
      # Solo se compara si la segunda lectura lo dice y hay algo que completar.
      if (!is.null(b$finalStir) && any(vapply(r$specs[[1]]$ingredients, \(l) isTRUE(l$top), logical(1))) && !identical(b$finalStir, isTRUE(r$specs[[1]]$finalStir))) "revuelto final distinto entre las lecturas"
    )
  }))
}

# Las dos lecturas van en el orden de la página. Si las cifras calzan pero el orden no, dos cantidades pueden estar cruzadas.
orden_distinto <- function(r, b) {
  la <- lapply(r$specs[[1]]$ingredients, \(l) clave(l$published$amount, l$published$unit))
  lb <- lapply(b$lines, \(l) clave(l$amount, l$unit))
  j <- 0
  for (x in la) {
    j <- j + 1
    while (j <= length(lb) && !misma_cantidad(x, lb[[j]], tolerancia_cifra * unidades_ml[["oz"]])) j <- j + 1
    if (j > length(lb)) return(TRUE)
  }
  FALSE
}

leer_segunda <- function() {
  unidades <- leer_unidades("b")
  exigir_unidades(unidades, "b")
  recetas <- Filter(\(x) id_o_nada(x) != "(sin id)", do.call(c, unname(unidades)) %||% list())
  setNames(recetas, vapply(recetas, id_o_nada, ""))
}

# La página nombra un jarabe rico y la receta trae jarabe simple sin marcarlo como 2:1: puede faltar la conversión.
jarabe_sin_marcar <- function(r, b) {
  any(vapply(r$specs[[1]]$ingredients, \(l) l$ingredientId == "simple-syrup" && is.null(l$published$as), logical(1))) &&
    any(vapply(b$lines, \(l) grepl("2 ?(:|to|a) ?1|\\brich\\b|\\brico\\b", l$text, ignore.case = TRUE, perl = TRUE), logical(1)))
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
  escribir(nombres, "50_excluidos.txt")
  lista <- \(x) paste0("- `", ids_de(x), "`: ", vapply(x, \(i) i$name, character(1)))
  escribir(c(
    "# Vocabulario del catálogo", "", "## Ingredientes", lista(catalogo$ingredientes), "", "## Vasos (glassId)", lista(catalogo$vasos),
    "", "## Fuentes admitidas", vapply(Filter(\(f) f$id %in% fuentes_admitidas, catalogo$fuentes), \(f) paste0("- `", f$id, "`: ", f$name, ", ", f$domain), character(1)),
    "", "## Listas cerradas",
    paste0("- ", c("families", "baseSpirits", "sources", "methods", "iceServes", "units", "publishedUnits", "roles", "stages", "garnishItems", "garnishForms"), ": ",
           vapply(catalogo$vocab[c("families", "baseSpirits", "sources", "methods", "iceServes", "units", "publishedUnits", "roles", "stages", "garnishItems", "garnishForms")], \(v) paste(unlist(v), collapse = ", "), character(1))),
    paste0("- collections: ", paste(ids_de(catalogo$vocab$collections), collapse = ", ")),
    "- ice, además de serve: chilledGlass, warmGlass, dryShake, dryShakeLast (true o ausente)",
    paste0("- profile: ", paste(ids_de(c(catalogo$vocab$profileTags$structure, catalogo$vocab$profileTags$flavor)), collapse = ", ")),
    paste0("- spiritFamily: ", paste(sort(unique(unlist(lapply(catalogo$ingredientes, \(i) i$spiritFamily))), method = "radix"), collapse = ", ")),
    paste0("- ingredientCategories: ", paste(ids_de(catalogo$vocab$ingredientCategories), collapse = ", "))
  ), "50_vocabulario.md")
  por_confirmar <- Filter(\(r) isTRUE(r$specs[[1]]$sourceInferred), catalogo$recetas) |> unname()
  tandas <- split(por_confirmar, ceiling(seq_along(por_confirmar) / recetas_por_pedido_f))
  for (k in names(tandas)) {
    escribir_json(lapply(tandas[[k]], \(r) list(id = r$id, name = r$name, references = lapply(r$references, \(x) x[c("source", "url")]))), paste0("50_pedido_f_v", k, ".json"))
  }
  terminar("excluidos ", length(nombres), " | ingredientes ", length(catalogo$ingredientes), " | por confirmar ", length(por_confirmar), " | pedidos ", length(tandas))
}

if (modo == "fuentes") {
  unidades <- leer_unidades("f")
  exigir_unidades(unidades, "f")
  lecturas <- Filter(\(x) id_o_nada(x) != "(sin id)" && lista_de(es_objeto)(x$readings), do.call(c, unname(unidades)) %||% list())
  lecturas <- setNames(lecturas, vapply(lecturas, id_o_nada, ""))
  por_confirmar <- Filter(\(r) isTRUE(r$specs[[1]]$sourceInferred), catalogo$recetas)
  ids_jarabe <- ids_de(Filter(\(i) identical(i$balanceClass, "syrup"), catalogo$ingredientes))
  filas <- lapply(por_confirmar, \(r) {
    s <- r$specs[[1]]
    propias <- lapply(s$ingredients, \(l) list(clave(l$amount, l$unit), clave(l$published$amount, l$published$unit)))
    exigibles <- !vapply(s$ingredients, \(l) isTRUE(l$top) || isTRUE(l$optional), logical(1))
    leidas <- Filter(\(x) es_texto(x$source) && length(forma_lectura(x)) == 0, lecturas[[r$id]]$readings %||% list())
    juicio <- lapply(leidas, \(x) {
      ajenas <- Filter(\(l) !is.null(l$amount), x$lines)
      sobra <- emparejar(propias, lapply(ajenas, \(l) list(clave(l$amount, l$unit))), tolerancia_ml)
      calza <- length(ajenas) > 0 && !any(exigibles[sobra$a])
      de_mas <- if (calza) vapply(ajenas[sobra$b], \(l) paste(textual(l$amount, l$unit), una_linea(l$text)), "")
      faltan <- s$ingredients[sobra$a[exigibles[sobra$a]]]
      dif <- if (calza || length(ajenas) == 0) list(motivos = character(), sin_motivo = seq_along(faltan)) else
        explicar_diferencias(faltan, c(ajenas[sobra$b], Filter(\(l) is.null(l$amount), x$lines)))
      a_mano <- !calza && length(dif$sin_motivo) == 0
      sueltas <- vapply(faltan[dif$sin_motivo], \(l) paste(l$ingredientId, textual(l$amount, l$unit)), "")
      list(fuente = x$source, calza = calza && length(de_mas) == 0, parcial = length(de_mas) > 0, a_mano = a_mano, por_que = c(
        if (a_mano) paste0(x$source, ": ", paste(dif$motivos, collapse = "; ")),
        if (length(sueltas) > 0) paste0(x$source, " no trae ", paste(sueltas, collapse = "; "))
      ), detalle = c(
        if (length(de_mas) > 0) paste0(x$source, " trae además ", paste(de_mas, collapse = "; ")),
        if (calza && !identical(x$method, s$method)) paste0(x$source, " usa ", x$method %||% "un método sin decir", " y el catálogo ", s$method)
      ))
    })
    con <- \(campo) vapply(Filter(\(j) j[[campo]], juicio), \(j) j$fuente, "")
    # Sin leer la fuente atribuida no se puede decir que la spec no sale de ella.
    sin_leer <- setdiff(vapply(r$references, \(x) x$source, ""), vapply(leidas, \(x) x$source, ""))
    estado <- if (length(leidas) == 0) "sin lectura" else if (s$source %in% con("calza")) "confirmada" else if (length(con("calza")) > 0) "otra" else if (length(con("parcial")) > 0) "parcial" else if (s$source %in% sin_leer) "sin lectura" else if (length(con("a_mano")) > 0) "a mano" else "ninguna"
    list(id = r$id, atribuida = s$source, calzan = paste(con("calza"), collapse = ", "), estado = estado, detalle = paste(c(if (estado %in% c("a mano", "ninguna", "sin lectura")) unlist(lapply(juicio, \(j) j$por_que)), unlist(lapply(juicio, \(j) j$detalle)), if (length(sin_leer) > 0) paste(paste(sin_leer, collapse = ", "), "sin leer")), collapse = ". "))
  })
  estados <- vapply(filas, \(f) f$estado, character(1))
  escribir(c(
    "# Fuente de las specs por confirmar", "",
    "Confirmada: las cantidades de la fuente atribuida calzan con el catálogo. Otra: calzan las de otra fuente citada. Parcial: calzan, pero la página trae líneas que el catálogo no tiene. A mano: lo que no calza puede ser una línea sin cifra, un rango, una mezcla separada en sus partes o un jarabe convertido; hay que leer la página. Ninguna: no calza ninguna, y el detalle dice qué falta.", "",
    "| receta | atribuida | calzan | estado | detalle |", "|---|---|---|---|---|",
    vapply(filas, \(f) paste0("| ", f$id, " | ", f$atribuida, " | ", if (nzchar(f$calzan)) f$calzan else "ninguna", " | ", f$estado, " | ", gsub("|", "/", f$detalle, fixed = TRUE), " |"), character(1))
  ), "50_fuentes.md")
  posibles <- c("confirmada", "otra", "parcial", "a mano", "ninguna", "sin lectura")
  terminar("recetas ", length(filas), paste0(" | ", posibles, " ", vapply(posibles, \(e) sum(estados == e), integer(1)), collapse = ""))
}

primera <- leer_primera()
ampliado <- ampliar(primera)
p1 <- problemas_primera(primera, ampliado)

avisar <- function(unidad, id, problemas) cat(unidad, " ", id, ": ", paste(problemas, collapse = "; "), "\n", sep = "")

if (modo == "primera") {
  for (u in names(primera$unidades)) {
    escribir_json(lapply(primera$recetas[primera$unidad == u], \(r) list(id = r$id, name = r$name, url = r$references[[1]]$url)), paste0("50_pedido_b_", u, ".json"))
  }
  con_problemas <- which(lengths(p1) > 0)
  for (i in con_problemas) avisar(primera$unidad[i], primera$recetas[[i]]$id, p1[[i]])
  for (i in seq_along(primera$malas$id)) avisar(primera$malas$unidad[i], primera$malas$id[i], primera$malas$problema[i])
  malos <- Filter(length, problemas_nuevos(primera, ampliado))
  for (i in seq_along(malos)) cat("ingrediente ", names(malos)[i], ": ", paste(malos[[i]], collapse = "; "), "\n", sep = "")
  terminar("unidades ", length(primera$unidades), " | recetas ", length(p1) + length(primera$malas$id), " | con problemas ", length(con_problemas) + length(primera$malas$id),
           " | mal formadas ", length(primera$malas$id), " | ingredientes nuevos ", length(unique(ids_de(primera$nuevos))), " | ingredientes con problemas ", length(malos))
}

b_por_id <- leer_segunda()
p2 <- problemas_segunda(primera, b_por_id)

if (modo == "segunda") {
  sin_b <- vapply(p2, identical, logical(1), sin_segunda)
  for (i in which(lengths(p2) > 0)) avisar(primera$unidad[i], primera$recetas[[i]]$id, p2[[i]])
  terminar("recetas ", length(p2), " | coinciden ", sum(lengths(p2) == 0), " | difieren ", sum(lengths(p2) > 0 & !sin_b), " | sin segunda ", sum(sin_b))
}

# consolidar
problemas <- Map(c, p1, p2)
pasa <- lengths(problemas) == 0
candidatas <- primera$recetas[pasa]
# Un ingrediente nuevo viaja si lo usa una candidata, también como alternativa, tipo o sustituto de otro que viaja.
propuestos <- primera$nuevos[!duplicated(ids_de(primera$nuevos))] |> Filter(f = \(i) !(i$id %in% ids_de(catalogo$ingredientes)))
usados <- unique(unlist(lapply(candidatas, \(r) lapply(r$specs[[1]]$ingredients, \(l) c(l$ingredientId, vapply(l$alternatives %||% list(), \(a) a$ingredientId, ""))))))
repeat {
  referidos <- unlist(lapply(Filter(\(i) i$id %in% usados, propuestos), \(i) c(i$kindOf, vapply(i$substitutes %||% list(), \(x) x$id, ""))))
  if (all(referidos %in% usados)) break
  usados <- union(usados, referidos)
}
nuevos <- Filter(\(i) i$id %in% usados, propuestos)
# Una candidata que deriva de otra que no pasó queda sin padre: se avisa y no se pierde.
padres <- c(names(catalogo$recetas), ids_de(candidatas))
sin_padre <- vapply(candidatas, \(r) !is.null(r$parentId) && !(r$parentId %in% padres), logical(1))
escribir_json(Map(\(r, solo) r[setdiff(names(r), c("omitted", if (solo) "parentId"))], candidatas, sin_padre), "50_candidatas.json")
escribir_json(nuevos, "50_ingredientes_nuevos.json")

arbitradas <- if (file.exists(en("50_arbitrajes.md"))) {
  sub("^\\| *`?([a-z0-9-]+)`? *\\|.*$", "\\1", grep("^\\| *`?[a-z0-9-]+`? *\\|", readLines(en("50_arbitrajes.md"), encoding = "UTF-8"), value = TRUE))
}
nombre_ing <- setNames(vapply(ampliado$ingredientes, \(i) i$name, character(1)), ids_de(ampliado$ingredientes))
celda <- \(x) gsub("|", "/", una_linea(x), fixed = TRUE)
leidas_fuera <- \(r) vapply(r$omitted %||% list(), \(o) una_linea(paste(textual(o$amount, o$unit), o$text)), "")
aviso_orden <- "las cantidades no siguen el orden de la página"
aviso_espuma <- "lleva huevo o aquafaba y no se agita sin hielo"
aviso_jarabe <- "la página nombra un jarabe rico y se cargó sin convertir"
# Lo publicado y, si la conversión no es directa, los ml que se cargan.
cargado <- function(l) {
  convertida <- !is.null(l$published$as) || (!is.null(l$published) && l$published$unit %in% c("part", "splash", "unit") && l$unit == "ml")
  notas <- c(l$published$as, if (convertida) paste(textual(l$amount, l$unit), "cargados"), if (nzchar(l$note %||% "")) l$note)
  paste0(textual(l$published$amount, l$published$unit), " ", nombre_ing[[l$ingredientId]], if (length(notas) > 0) paste0(" [", paste(notas, collapse = ", "), "]"))
}
fila <- function(r, n, sin_padre) {
  s <- r$specs[[1]]
  faltan <- faltan_con_la_barra(r, ampliado)
  aviso <- c(
    if (length(parecidas_a(r)) > 0) paste("parecida a", paste(parecidas_a(r), collapse = ", ")),
    if (any(vapply(s$ingredients, \(l) l$ingredientId, "") %in% ids_de(nuevos))) "ingrediente nuevo",
    if (r$id %in% arbitradas) "arbitrada",
    if (orden_distinto(r, b_por_id[[r$id]])) aviso_orden,
    if (jarabe_sin_marcar(r, b_por_id[[r$id]])) aviso_jarabe,
    if (espuma_sin_agitado_en_seco(r)) aviso_espuma,
    if (length(leidas_fuera(r)) > 0) paste("deja fuera", paste(leidas_fuera(r), collapse = ", ")),
    if (sin_padre) paste("deriva de", r$parentId, "que quedó en dudas"),
    s$specNote
  )
  paste0("| ", n, " | [", celda(r$name), "](", r$references[[1]]$url, ") | ", r$family, " | ", r$baseSpirit, " | ",
         celda(paste(vapply(s$ingredients, \(l) paste(textual(l$amount, l$unit), nombre_ing[[l$ingredientId]]), character(1)), collapse = ", ")),
         " | ", s$method, ", ", celda(s$glass), " | ", if (faltan == 0) "sale" else paste("faltan", faltan), " | ", celda(paste(aviso, collapse = ". ")), " | |")
}
escribir(c(
  "# Recetas candidatas para validar", "",
  "Cada una pasó la validación del catálogo y dos lecturas independientes de su página. En las que dicen \"arbitrada\", las dos lecturas no coincidían y lo resolvió una tercera. En la última columna, anota \"no\" en las que no quieras; las demás se cargan.", "",
  "| n | receta | familia | base | ingredientes | servicio | con la barra inicial | avisos | decisión |", "|---|---|---|---|---|---|---|---|---|",
  unlist(Map(fila, candidatas, seq_along(candidatas), sin_padre)),
  "", "## Ingredientes nuevos", "",
  if (length(nuevos) == 0) "Ninguno." else paste0("- `", ids_de(nuevos), "`: ", vapply(nuevos, \(i) paste0(una_linea(i$name), " (", i$category, ", ", i$abv, " %)"), character(1)))
), "50_validacion.md")
dudas <- c(
  if (any(!pasa)) paste0("- ", primera$unidad[!pasa], ", ", vapply(primera$recetas[!pasa], \(r) una_linea(r$name), ""), ": ", vapply(problemas[!pasa], \(p) una_linea(paste(p, collapse = "; ")), ""), "."),
  if (length(primera$malas$id) > 0) paste0("- ", primera$malas$unidad, ", ", primera$malas$nombre, " (", primera$malas$id, "): ", primera$malas$problema, ".")
)
escribir(c("# Recetas con dudas", "", "No pasaron algún control y no están en la tabla de validación.", "", dudas %||% "Ninguna."), "50_dudas.md")
# El control de cifras no dice si el ingrediente cargado es el que nombra la página: esto se lee, no se calcula.
escribir(c(
  "# Ingredientes cargados y como los nombra la página", "",
  unlist(lapply(candidatas, \(r) una_linea(c(
    paste0("## ", r$id), paste0("- página: ", r$references[[1]]$url),
    paste0("- cargado: ", paste(vapply(r$specs[[1]]$ingredients, cargado, character(1)), collapse = "; ")),
    paste0("- leído: ", paste(vapply(b_por_id[[r$id]]$lines, \(l) paste(textual(l$amount, l$unit), l$text), character(1)), collapse = "; ")),
    if (length(leidas_fuera(r)) > 0) paste0("- omitido: ", paste(leidas_fuera(r), collapse = "; ")),
    if (orden_distinto(r, b_por_id[[r$id]])) paste0("- aviso: ", aviso_orden, "; puede haber dos cruzadas"),
    if (jarabe_sin_marcar(r, b_por_id[[r$id]])) paste0("- aviso: ", aviso_jarabe),
    paste0("- servicio: ", r$specs[[1]]$method, ", ", r$specs[[1]]$glass, ", hielo ", r$specs[[1]]$ice$serve, ", ", r$specs[[1]]$garnish),
    if (!is.null(c(r$origin$text, r$specs[[1]]$specNote))) paste0("- textos: ", paste(c(r$origin$text, r$specs[[1]]$specNote), collapse = " / ")), ""
  ))))
), "50_nombres.md")
terminar("recetas ", length(pasa) + length(primera$malas$id), " | candidatas ", sum(pasa), " | con dudas ", sum(!pasa) + length(primera$malas$id), " | ingredientes nuevos ", length(nuevos),
         " | salen con la barra ", sum(vapply(candidatas, faltan_con_la_barra, numeric(1), cat = ampliado) == 0))
