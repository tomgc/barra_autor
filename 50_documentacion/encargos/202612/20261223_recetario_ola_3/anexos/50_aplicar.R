# Aplica una lista de correcciones a las lecturas del encargo, todas o ninguna, y deja constancia.
#
# Uso, desde la raíz del proyecto:
#   Rscript --no-init-file <A>/50_aplicar.R --dir=<A> --lista=<k>
#
# Lee <A>/50_correcciones_<k>.json: una lista de objetos
#   { id, campo, valor | quitar | agregar + valor, decision, lectura, pagina, motivo }
#   decision  solo se aplica "aplicar"; "no" y "duda" quedan como registro.
#   campo     ruta del dato con posiciones desde 0 (specs.0.ingredients.2.note). Vacío, con quitar: la receta entera.
#   lectura   "a" (por omisión), "b" (segunda lectura: lines.0.amount, method, finalStir) o "i" (ingrediente nuevo).
#   unidad    "u04", solo si el mismo id está en dos unidades: dice en cuál se aplica.
#   pagina    obligatoria si el cambio toca una cantidad, una unidad, un ingrediente o una línea: qué dice la página.
# Se aplican en orden. Quitar o agregar una línea corre las posiciones de las siguientes: el guion rechaza la lista si
# después se nombra una posición corrida. Varias líneas se quitan de la mayor a la menor.
# Un campo que la app no conoce se rechaza (falta "specs.0." casi siempre). Un origin que queda vacío se quita.
# Un ingrediente nuevo definido en varias unidades se corrige en todas, salvo que se diga la unidad.
# Si algo no se puede aplicar, lo lista y no escribe nada. Escribe <A>/50_aplicadas_<k>.txt y no corre dos veces.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)

`%||%` <- function(a, b) if (is.null(a)) b else a
args <- commandArgs(trailingOnly = TRUE)
opcion <- function(nombre) sub("^--[a-z]+=", "", grep(paste0("^--", nombre, "="), args, value = TRUE))
dir_trabajo <- here(opcion("dir"))
k <- opcion("lista")
archivo <- file.path(dir_trabajo, paste0("50_correcciones_", k, ".json"))
constancia <- file.path(dir_trabajo, paste0("50_aplicadas_", k, ".txt"))
terminar <- function(..., codigo = 1) { cat(..., "\n", sep = ""); quit(status = codigo) }
if (length(k) != 1 || !file.exists(archivo)) terminar("no existe la lista ", k)
if (file.exists(constancia)) terminar("la lista ", k, " ya se aplicó")

leer <- function(x) read_json(x, simplifyVector = FALSE)
lista <- tryCatch(leer(archivo), error = \(e) terminar("JSON inválido en la lista ", k, ": ", gsub("[\r\n]+", " ", conditionMessage(e))))
if (!is.list(lista) || !is.null(names(lista)) || !all(vapply(lista, \(x) is.list(x) && !is.null(names(x)), logical(1)))) terminar("la lista ", k, " debe ser un arreglo de objetos")
patrones <- c(a = "^50_a_u[0-9]+\\.json$", b = "^50_b_u[0-9]+\\.json$", i = "^50_a_u[0-9]+_ingredientes\\.json$")
archivos <- lapply(patrones, \(p) list.files(dir_trabajo, pattern = p, full.names = TRUE))
datos <- lapply(archivos, \(x) setNames(lapply(x, leer), x))
tocados <- character()

como_paso <- \(p) if (grepl("^[0-9]+$", p)) as.integer(p) + 1L else p
es_lista_sin_nombres <- \(x) is.list(x) && is.null(names(x))

# Devuelve x con el cambio hecho en la ruta; se detiene con un mensaje si la ruta no existe.
cambiar <- function(x, ruta, accion, valor) {
  p <- ruta[[1]]
  if (is.numeric(p) && !es_lista_sin_nombres(x)) stop("la ruta pide una posición donde no hay una lista")
  if (is.character(p) && es_lista_sin_nombres(x) && length(x) > 0) stop("la ruta pide un campo dentro de una lista")
  if (length(ruta) == 1) {
    existe <- if (is.numeric(p)) p <= length(x) else p %in% names(x)
    if (accion == "agregar") {
      if (!is.numeric(p) || p > length(x) + 1) stop("agregar necesita una posición válida")
      return(append(x, list(valor), after = p - 1))
    }
    if (accion == "quitar") {
      if (!existe) stop("no hay nada que quitar")
      return(x[-(if (is.numeric(p)) p else match(p, names(x)))])
    }
    if (is.numeric(p) && !existe) stop("posición fuera de la lista")
    x[p] <- list(valor)
    return(x)
  }
  hijo <- if (is.numeric(p)) { if (p > length(x)) stop("posición fuera de la lista"); x[[p]] } else x[[p]] %||% stop("no existe ", p)
  x[p] <- list(cambiar(hijo, ruta[-1], accion, valor))
  x
}
# Rutas que existen en una receta, en una segunda lectura y en un ingrediente.
rutas <- c(
  a = paste0("^(id|name|parentId|family|source|validation|collections(\\.N)?|baseSpirit|profile(\\.N)?|difficulty|origin(\\.(text|year))?",
             "|references(\\.N(\\.(source|url))?)?|omitted(\\.N(\\.(text|amount|unit))?)?",
             "|specs\\.0\\.(id|source|accessed|method|glass|glassId|garnish|specNote|batch|strain|finalStir|ice(\\.(serve|chilledGlass|warmGlass|dryShake|dryShakeLast))?",
             "|garnishItems(\\.N(\\.(item|form))?)?",
             "|ingredients\\.N(\\.(ingredientId|amount|unit|role|note|stage|optional|top|published(\\.(amount|unit|as))?|alternatives))?))$"),
  b = "^(method|finalStir|lines\\.N(\\.(text|amount|unit))?)$",
  i = "^(id|name|category|spiritFamily|abv|abvNote|balanceClass|kindOf|inInitialInventory|aliases(\\.N)?|brands(\\.N)?|substitutes(\\.N(\\.(id|note|base))?)?)$"
)
conocida <- \(campo, lectura) grepl(rutas[[lectura]], gsub("(^|\\.)[0-9]+(?=\\.|$)", "\\1N", sub("^specs\\.0\\.", "specs.\u0001.", campo), perl = TRUE) |> sub(pattern = "\u0001", replacement = "0", fixed = TRUE))
# Posiciones corridas: por receta y lista, desde dónde ya no vale nombrar una posición.
corridas <- list()
posicion_corrida <- function(co, lectura, accion) {
  partes <- strsplit(co$campo, ".", fixed = TRUE)[[1]]
  for (n in which(grepl("^[0-9]+$", partes))) {
    clave <- paste(lectura, co$unidad %||% "", co$id, paste(partes[seq_len(n - 1)], collapse = "."))
    desde <- corridas[[clave]]
    if (!is.null(desde) && as.integer(partes[n]) >= desde && !(n == length(partes) && accion == "agregar")) return(TRUE)
    if (n == length(partes) && accion != "poner") corridas[[clave]] <<- min(desde, as.integer(partes[n]))
  }
  FALSE
}
sensible <- function(co) {
  lectura <- co$lectura %||% "a"
  if (lectura == "i") return(FALSE)
  grepl("(^|\\.)(amount|unit|published|ingredientId)($|\\.)", co$campo) || grepl("^(specs\\.0\\.ingredients|lines|omitted)(\\.[0-9]+)?$", co$campo)
}

errores <- character()
aplicadas <- 0
for (n in seq_along(lista)) {
  co <- lista[[n]]
  if (!isTRUE(co$decision %in% c("aplicar", "no", "duda"))) { errores <- c(errores, paste0(n, ": decision debe ser aplicar, no o duda")); next }
  if (co$decision != "aplicar") next
  donde <- paste0(n, ", ", co$id %||% "(sin id)", " ", co$campo %||% "")
  lectura <- co$lectura %||% "a"
  accion <- if (isTRUE(co$quitar)) "quitar" else if (isTRUE(co$agregar)) "agregar" else "poner"
  if (!lectura %in% names(patrones)) { errores <- c(errores, paste0(donde, ": lectura desconocida")); next }
  if (accion != "quitar" && !"valor" %in% names(co)) { errores <- c(errores, paste0(donde, ": falta valor")); next }
  if (nzchar(co$campo %||% "") && sensible(co) && !nzchar(co$pagina %||% "")) { errores <- c(errores, paste0(donde, ": falta pagina")); next }
  de_unidad <- \(f) is.null(co$unidad) || grepl(paste0("_", co$unidad, "(_ingredientes)?\\.json$"), f)
  casos <- unlist(lapply(Filter(de_unidad, names(datos[[lectura]])), \(f) { i <- which(vapply(datos[[lectura]][[f]], \(r) is.list(r) && identical(r$id, co$id), logical(1))); if (length(i)) setNames(i, rep(f, length(i))) }))
  if (nzchar(co$campo %||% "") && !conocida(co$campo, lectura)) { errores <- c(errores, paste0(donde, ": campo desconocido; ¿falta specs.0.?")); next }
  if (nzchar(co$campo %||% "") && posicion_corrida(co, lectura, accion)) { errores <- c(errores, paste0(donde, ": esa posición ya se corrió por una línea quitada o agregada antes")); next }
  en_todas <- lectura == "i" && is.null(co$unidad) && nzchar(co$campo %||% "") && length(casos) > 1
  if (length(casos) != 1 && !en_todas) { errores <- c(errores, paste0(donde, ": el id aparece ", length(casos), " veces", if (length(casos) > 1) "; falta unidad")); next }
  r <- tryCatch({
    for (k_caso in seq_along(casos)) {
      f <- names(casos)[k_caso]
      i <- casos[[k_caso]]
      if (!nzchar(co$campo %||% "")) {
        if (accion != "quitar") stop("sin campo solo se puede quitar")
        datos[[lectura]][[f]][i] <- NULL
      } else {
        ruta <- lapply(strsplit(co$campo, ".", fixed = TRUE)[[1]], como_paso)
        nuevo <- cambiar(datos[[lectura]][[f]][[i]], ruta, accion, co$valor)
        if (lectura == "a" && is.list(nuevo$origin) && length(nuevo$origin) == 0) nuevo$origin <- NULL
        datos[[lectura]][[f]][[i]] <- nuevo
      }
      tocados <- union(tocados, f)
    }
    aplicadas <- aplicadas + 1
    NULL
  }, error = \(e) conditionMessage(e))
  if (!is.null(r)) errores <- c(errores, paste0(donde, ": ", r))
}
if (length(errores) > 0) terminar("no se aplicó nada\n  ", paste(errores, collapse = "\n  "), "\nerrores ", length(errores))

texto <- function(x) toJSON(x, auto_unbox = TRUE, digits = NA, null = "null", pretty = 2) |> as.character() |> gsub(pattern = "\\[\\s*\\]", replacement = "[]", perl = TRUE)
for (f in tocados) {
  de <- names(patrones)[vapply(datos, \(d) f %in% names(d), logical(1))]
  writeLines(enc2utf8(texto(datos[[de]][[f]])), f, useBytes = TRUE)
}
decisiones <- vapply(lista, \(co) co$decision, "")
resumen <- paste0("lista ", k, " | aplicadas ", aplicadas, " | no ", sum(decisiones == "no"), " | dudas ", sum(decisiones == "duda"), " | archivos ", length(tocados))
writeLines(resumen, constancia)
terminar(resumen, codigo = 0)
