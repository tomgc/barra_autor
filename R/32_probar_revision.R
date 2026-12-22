# Prueba de R/31_revisar_candidatas.R con lecturas plantadas: cada problema conocido debe aparecer y las recetas
# buenas deben pasar. Trabaja en una carpeta temporal; no toca el catálogo.
#
# Uso, desde la raíz del proyecto: Rscript R/32_probar_revision.R
# Termina en "pruebas=<n> fallas=<k>"; código 0 si no hay fallas.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)

trabajo <- tempfile("revision_")
dir.create(file.path(trabajo, "lectura_a"), recursive = TRUE)
for (d in c("lectura_b", "lectura_f")) dir.create(file.path(trabajo, d))
guardar <- function(x, ...) write_json(x, file.path(trabajo, ...), auto_unbox = TRUE, digits = NA, null = "null")

correr <- function(modo) {
  salida <- suppressWarnings(system2("Rscript", shQuote(c(here("R", "31_revisar_candidatas.R"), paste0("--modo=", modo), paste0("--dir=", trabajo))), stdout = TRUE, stderr = FALSE))
  list(codigo = attr(salida, "status") %||% 0L, lineas = salida, resumen = tail(salida, 1))
}
`%||%` <- function(a, b) if (is.null(a)) b else a

resultados <- list()
probar <- function(nombre, condicion) {
  resultados[[nombre]] <<- isTRUE(condicion)
  if (!isTRUE(condicion)) cat("FALLA ", nombre, "\n", sep = "")
}

# ---- Lecturas plantadas --------------------------------------------------------

linea <- function(id, ml, rol, oz = NULL, ...) c(list(ingredientId = id, amount = ml, unit = "ml", role = rol, published = list(amount = oz %||% ml, unit = if (is.null(oz)) "ml" else "oz")), list(...))
receta <- function(id, name, lineas, ..., url = paste0("https://www.diffordsguide.com/", id), glassId = "coupe") {
  c(list(
    id = id, name = name, family = "Sour", source = "classic", validation = "verified", collections = list("gin"), baseSpirit = "gin",
    profile = list("sour"), difficulty = 1, references = list(list(source = "diffords", url = url)),
    specs = list(list(id = "diffords", source = "diffords", ingredients = lineas, method = "shake", ice = list(serve = "none"), glass = "Coupe", glassId = glassId, garnish = "Sin garnish", garnishItems = list()))
  ), list(...))
}
lectura <- function(id, cantidades, unidades = "oz", method = "shake") {
  list(id = id, method = method, lines = Map(\(a, u) list(text = "x", amount = a, unit = u), cantidades, rep_len(unidades, length(cantidades))) |> unname())
}
base <- list(linea("gin-london-dry", 50, "base", 1.67), linea("lemon", 22.5, "acid", 0.75))
jarabe <- list(ingredientId = "simple-syrup", amount = 10, unit = "ml", role = "sweetener", published = list(amount = 7.5, unit = "ml", as = "jarabe 2:1"))

guardar(list(
  receta("prueba-buena", "Prueba buena", base),
  receta("prueba-jarabe", "Prueba jarabe", c(base, list(jarabe)), omitted = list(list(text = "solución salina", amount = 2, unit = "drop"))),
  receta("prueba-nuevo", "Prueba nuevo", c(base, list(linea("licor-de-prueba", 15, "modifier", 0.5)))),
  receta("prueba-cifra", "Prueba cifra", base),
  receta("prueba-metodo", "Prueba método", base),
  receta("prueba-sin-b", "Prueba sin segunda", base)
), "lectura_a", "U01.json")
guardar(list(
  receta("otro-negroni", "Negroni", base),
  receta("prueba-conversion", "Prueba conversión", list(linea("gin-london-dry", 30, "base", 2), linea("lemon", 22.5, "acid", 0.75))),
  receta("prueba-marca", "Prueba marca", c(base, list(linea("licor-marca", 15, "modifier", 0.5)))),
  receta("prueba-dominio", "Prueba dominio", base, url = "https://blog.example.com/receta"),
  receta("prueba-vaso", "Prueba vaso", base, glassId = "no-existe")
), "lectura_a", "U02.json")
nuevo <- function(id, name, marca) list(id = id, name = name, category = "modifier", spiritFamily = "liqueur", abv = 20, aliases = list(), brands = list(marca), substitutes = list(), inInitialInventory = FALSE)
guardar(list(nuevo("licor-de-prueba", "Licor de prueba", "Ejemplo")), "lectura_a", "ingredientes_U01.json")
guardar(list(nuevo("licor-marca", "Licor Ejemplo", "Ejemplo")), "lectura_a", "ingredientes_U02.json")

dos <- c(0.75, 1.666)
guardar(list(
  lectura("prueba-buena", dos),
  lectura("prueba-jarabe", c(dos, 7.5, 2), c("oz", "oz", "ml", "drop")),
  lectura("prueba-nuevo", c(dos, 0.5)),
  lectura("prueba-cifra", c(0.75, 1.5)),
  lectura("prueba-metodo", dos, method = "stir")
), "lectura_b", "U01.json")
guardar(list(
  lectura("otro-negroni", dos), lectura("prueba-conversion", c(2, 0.75)), lectura("prueba-marca", c(dos, 0.5)),
  lectura("prueba-dominio", dos), lectura("prueba-vaso", dos)
), "lectura_b", "U02.json")

# ---- Pruebas ---------------------------------------------------------------------

preparar <- correr("preparar")
probar("preparar escribe exclusiones y vocabulario", all(file.exists(file.path(trabajo, c("excluidos.txt", "vocabulario.md")))) && preparar$codigo == 0)
probar("las exclusiones traen el catálogo", "Negroni" %in% readLines(file.path(trabajo, "excluidos.txt")))

a <- correr("primera")
probar("primera: resumen", a$resumen == "resumen primera | unidades 2 | recetas 11 | con problemas 5 | ingredientes nuevos 2 | ingredientes con problemas 1")
avisa <- function(x, id, texto) any(grepl(id, x$lineas, fixed = TRUE) & grepl(texto, x$lineas, fixed = TRUE))
probar("primera: nombre del catálogo", avisa(a, "otro-negroni", "el nombre ya está en el catálogo"))
probar("primera: conversión que no sale", avisa(a, "prueba-conversion", "30 ml no sale de 2 oz"))
probar("primera: ingrediente nombrado por su marca", avisa(a, "ingrediente licor-marca", "nombrado por la marca"))
probar("primera: url ajena a la fuente", avisa(a, "prueba-dominio", "la url no es de la fuente"))
probar("primera: vaso desconocido", avisa(a, "prueba-vaso", "no-existe"))
pedido <- readLines(file.path(trabajo, "pedido_b", "U01.json")) |> paste(collapse = "")
probar("el pedido de la segunda lectura no lleva cantidades", grepl("prueba-buena", pedido) && !grepl("amount", pedido))

b <- correr("segunda")
probar("segunda: resumen", b$resumen == "resumen segunda | recetas 11 | coinciden 8 | difieren 3")
probar("segunda: cifra distinta", avisa(b, "prueba-cifra", "1.67 oz") && avisa(b, "prueba-cifra", "1.5 oz"))
probar("segunda: método distinto", avisa(b, "prueba-metodo", "método distinto: shake y stir"))
probar("segunda: receta sin lectura", avisa(b, "prueba-sin-b", "sin segunda lectura"))

fin <- correr("consolidar")
probar("consolidar: resumen", grepl("^resumen consolidar \\| recetas 11 \\| candidatas 3 \\| con dudas 8 \\| ingredientes nuevos 1 \\|", fin$resumen))
candidatas <- read_json(file.path(trabajo, "candidatas.json"))
probar("consolidar: solo pasan las buenas", identical(sort(vapply(candidatas, \(r) r$id, "")), c("prueba-buena", "prueba-jarabe", "prueba-nuevo")))
probar("consolidar: lo omitido no viaja", all(vapply(candidatas, \(r) is.null(r$omitted), logical(1))))
tabla <- readLines(file.path(trabajo, "validacion.md"))
probar("consolidar: una fila por candidata", sum(grepl("^\\| [0-9]+ \\|", tabla)) == 3)
probar("consolidar: los nombres se pueden contrastar", sum(grepl("^- leído: ", readLines(file.path(trabajo, "nombres.md")))) == 3)
probar("consolidar: las dudas quedan escritas", sum(grepl("^- U", readLines(file.path(trabajo, "dudas.md")))) == 8)

# Fuentes: tres recetas del catálogo con lecturas armadas desde su propia spec.
por_confirmar <- list.files(here("catalogo", "recetas"), full.names = TRUE) |>
  lapply(read_json) |>
  Filter(f = \(r) isTRUE(r$specs[[1]]$sourceInferred) && length(r$references) >= 2)
if (length(por_confirmar) >= 3) {
  como_lectura <- \(r, factor = 1) lapply(r$specs[[1]]$ingredients, \(l) { p <- l$published %||% l; list(text = "x", amount = p$amount * factor, unit = p$unit) })
  armar <- function(r, factores) list(id = r$id, readings = Map(\(x, f) list(source = x$source, method = "stir", lines = como_lectura(r, f)), r$references[1:2], factores) |> unname())
  orden <- \(r) if (identical(r$references[[1]]$source, r$specs[[1]]$source)) 1:2 else 2:1
  guardar(list(armar(por_confirmar[[1]], c(1, 3)[orden(por_confirmar[[1]])]), armar(por_confirmar[[2]], c(3, 1)[orden(por_confirmar[[2]])]), armar(por_confirmar[[3]], c(3, 3))), "lectura_f", "V1.json")
  f <- correr("fuentes")
  probar("fuentes: confirmada, otra, ninguna y sin lectura", grepl("| confirmada 1 | otra 1 | ninguna 1 | sin lectura ", f$resumen, fixed = TRUE))
}

writeLines("{ roto", file.path(trabajo, "lectura_a", "U03.json"))
roto <- correr("primera")
probar("una lectura ilegible corta con código 1", roto$codigo == 1 && grepl("U03", roto$resumen))

unlink(trabajo, recursive = TRUE)
fallas <- sum(!unlist(resultados))
cat("pruebas=", length(resultados), " fallas=", fallas, "\n", sep = "")
quit(status = as.integer(fallas > 0))
