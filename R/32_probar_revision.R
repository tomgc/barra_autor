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
dir.create(trabajo)
guardar <- function(x, ...) write_json(x, file.path(trabajo, ...), auto_unbox = TRUE, digits = NA, null = "null")

correr <- function(modo, ...) {
  salida <- suppressWarnings(system2("Rscript", shQuote(c(here("R", "31_revisar_candidatas.R"), paste0("--modo=", modo), paste0("--dir=", trabajo), ...)), stdout = TRUE, stderr = FALSE))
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
    specs = list(list(id = "diffords", source = "diffords", accessed = "2026-12-22", ingredients = lineas, method = "shake", ice = list(serve = "none"), glass = "Coupe", glassId = glassId, garnish = "Sin garnish", garnishItems = list()))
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
), "50_a_u01.json")
guardar(list(
  receta("otro-negroni", "Negroni", base),
  receta("prueba-conversion", "Prueba conversión", list(linea("gin-london-dry", 30, "base", 2), linea("lemon", 22.5, "acid", 0.75))),
  receta("prueba-marca", "Prueba marca", c(base, list(linea("licor-marca", 15, "modifier", 0.5)))),
  receta("prueba-dominio", "Prueba dominio", base, url = "https://blog.example.com/receta"),
  receta("prueba-vaso", "Prueba vaso", base, glassId = "no-existe")
), "50_a_u02.json")
nuevo <- function(id, name, marca) list(id = id, name = name, category = "modifier", spiritFamily = "liqueur", abv = 20, aliases = list(), brands = list(marca), substitutes = list(), inInitialInventory = FALSE)
guardar(list(nuevo("licor-de-prueba", "Licor de prueba", "Ejemplo")), "50_a_u01_ingredientes.json")
guardar(list(nuevo("licor-marca", "Licor Ejemplo", "Ejemplo")), "50_a_u02_ingredientes.json")

dos <- c(0.75, 1.666)
guardar(list(
  lectura("prueba-buena", dos),
  lectura("prueba-jarabe", c(dos, 7.5, 2), c("oz", "oz", "ml", "drop")),
  lectura("prueba-nuevo", c(dos, 0.5)),
  lectura("prueba-cifra", c(0.75, 1.5)),
  lectura("prueba-metodo", dos, method = "stir")
), "50_b_u01.json")
guardar(list(
  lectura("otro-negroni", dos), lectura("prueba-conversion", c(2, 0.75)), lectura("prueba-marca", c(dos, 0.5)),
  lectura("prueba-dominio", dos), lectura("prueba-vaso", dos)
), "50_b_u02.json")

# ---- Pruebas ---------------------------------------------------------------------

preparar <- correr("preparar")
probar("preparar escribe exclusiones y vocabulario", all(file.exists(file.path(trabajo, c("50_excluidos.txt", "50_vocabulario.md")))) && preparar$codigo == 0)
probar("las exclusiones traen el catálogo", "Negroni" %in% readLines(file.path(trabajo, "50_excluidos.txt")))

a <- correr("primera")
probar("primera: resumen", a$resumen == "resumen primera | unidades 2 | recetas 11 | con problemas 5 | mal formadas 0 | ingredientes nuevos 2 | ingredientes con problemas 1")
avisa <- function(x, id, texto) any(grepl(id, x$lineas, fixed = TRUE) & grepl(texto, x$lineas, fixed = TRUE))
probar("primera: nombre del catálogo", avisa(a, "otro-negroni", "el nombre ya está en el catálogo"))
probar("primera: conversión que no sale", avisa(a, "prueba-conversion", "30 ml no sale de 2 oz"))
probar("primera: ingrediente nombrado por su marca", avisa(a, "ingrediente licor-marca", "nombrado por la marca"))
probar("primera: url ajena a la fuente", avisa(a, "prueba-dominio", "la url no es de la fuente"))
probar("primera: vaso desconocido", avisa(a, "prueba-vaso", "no-existe"))
pedido <- readLines(file.path(trabajo, "50_pedido_b_u01.json")) |> paste(collapse = "")
probar("el pedido de la segunda lectura no lleva cantidades", grepl("prueba-buena", pedido) && !grepl("amount", pedido))

b <- correr("segunda")
probar("segunda: resumen", b$resumen == "resumen segunda | recetas 11 | coinciden 8 | difieren 2 | sin segunda 1")
probar("segunda: cifra distinta", avisa(b, "prueba-cifra", "1.67 oz") && avisa(b, "prueba-cifra", "1.5 oz"))
probar("segunda: método distinto", avisa(b, "prueba-metodo", "método distinto: shake y stir"))
probar("segunda: receta sin lectura", avisa(b, "prueba-sin-b", "sin segunda lectura"))

fin <- correr("consolidar")
probar("consolidar: resumen", grepl("^resumen consolidar \\| recetas 11 \\| candidatas 3 \\| con dudas 8 \\| ingredientes nuevos 1 \\|", fin$resumen))
candidatas <- read_json(file.path(trabajo, "50_candidatas.json"))
probar("consolidar: solo pasan las buenas", identical(sort(vapply(candidatas, \(r) r$id, "")), c("prueba-buena", "prueba-jarabe", "prueba-nuevo")))
probar("consolidar: lo omitido no viaja", all(vapply(candidatas, \(r) is.null(r$omitted), logical(1))))
tabla <- readLines(file.path(trabajo, "50_validacion.md"))
probar("consolidar: una fila por candidata", sum(grepl("^\\| [0-9]+ \\|", tabla)) == 3)
probar("consolidar: los nombres se pueden contrastar", sum(grepl("^- leído: ", readLines(file.path(trabajo, "50_nombres.md")))) == 3)
probar("consolidar: las dudas quedan escritas", sum(grepl("^- u", readLines(file.path(trabajo, "50_dudas.md")))) == 8)

# Fuentes: en una copia del catálogo se marcan recetas como por confirmar y se les arma una lectura desde su propia spec.
copia <- file.path(trabajo, "catalogo")
file.copy(here("catalogo"), trabajo, recursive = TRUE) |> invisible()
marcar <- function(archivo) {
  r <- read_json(archivo)
  r$specs[[1]]$sourceInferred <- TRUE
  write_json(r, archivo, auto_unbox = TRUE, digits = NA, null = "null")
  r
}
especiales <- c("clover-club", "zombie", "missionarys-downfall", "greenpoint")
con_dos_fuentes <- list.files(file.path(copia, "recetas"), full.names = TRUE) |>
  Filter(f = \(a) !(sub("\\.json$", "", basename(a)) %in% especiales) && length(read_json(a)$references) >= 2)
por_confirmar <- lapply(con_dos_fuentes[1:3], marcar)
especial <- setNames(lapply(file.path(copia, "recetas", paste0(especiales, ".json")), marcar), especiales)
con_copia <- paste0("--catalogo=", copia)

como_lectura <- \(r, factor = 1) lapply(r$specs[[1]]$ingredients, \(l) { p <- l$published %||% l; list(text = "x", amount = p$amount * factor, unit = p$unit) })
armar <- function(r, factores) list(id = r$id, readings = Map(\(x, f) list(source = x$source, method = "stir", lines = como_lectura(r, f)), r$references[1:2], factores) |> unname())
orden <- \(r) if (identical(r$references[[1]]$source, r$specs[[1]]$source)) 1:2 else 2:1
guardar(list(armar(por_confirmar[[1]], c(1, 3)[orden(por_confirmar[[1]])]), armar(por_confirmar[[2]], c(3, 1)[orden(por_confirmar[[2]])]), armar(por_confirmar[[3]], c(3, 3))), "50_f_v1.json")
f <- correr("fuentes", con_copia)
probar("fuentes: confirmada, otra, ninguna y sin lectura", grepl("| confirmada 1 | otra 1 | parcial 0 | a mano 0 | ninguna 1 | sin lectura 4", f$resumen, fixed = TRUE))
una <- armar(por_confirmar[[1]], c(3, 3))
una$readings <- Filter(\(x) !identical(x$source, por_confirmar[[1]]$specs[[1]]$source), una$readings)
guardar(list(una), "50_f_v1.json")
f <- correr("fuentes", con_copia)
fuentes_md <- \() readLines(file.path(trabajo, "50_fuentes.md"))
probar("fuentes: sin leer la atribuida no se dice ninguna", grepl("| ninguna 0 |", f$resumen, fixed = TRUE) && any(grepl("sin leer", fuentes_md(), fixed = TRUE)))

# Las diferencias que una comparación de cifras no puede juzgar: así se leyeron estas páginas en la primera ola.
leida <- function(id, ...) {
  r <- especial[[id]]
  cambios <- list(...)
  lineas <- Map(\(l, x) modifyList(x, list(id = l$ingredientId)), r$specs[[1]]$ingredients, como_lectura(r))
  lineas <- Filter(\(l) !(l$id %in% names(cambios)), lineas) |> lapply(\(l) l[setdiff(names(l), "id")]) |> unname()
  list(id = id, readings = list(list(source = r$specs[[1]]$source, method = r$specs[[1]]$method, lines = c(lineas, unname(Filter(is.list, cambios))))))
}
dice <- \(text, amount = NULL, unit = NULL) list(text = text, amount = amount, unit = unit)
fila_de <- \(id, texto) any(grepl(paste0("| ", id, " |"), fuentes_md(), fixed = TRUE) & grepl(texto, fuentes_md(), fixed = TRUE))
guardar(list(
  leida("clover-club", `egg-white` = dice("Few Drops of Egg White")),
  leida("zombie", grapefruit = dice("Donn's Mix", 15, "ml"), `cinnamon-syrup` = NA),
  leida("missionarys-downfall", `honey-syrup` = dice("Honey Mix", 30, "ml"), `pineapple-chunks` = dice("Pineapple Chunks", 3, "unit")),
  leida("greenpoint", rye = dice("Straight rye whiskey", 50, "ml"))
), "50_f_v1.json")
f <- correr("fuentes", con_copia)
probar("fuentes: una línea sin cifra se lee a mano", fila_de("clover-club", "| a mano |") && fila_de("clover-club", "sin cifra en la página"))
probar("fuentes: una mezcla separada en partes se lee a mano", fila_de("zombie", "| a mano |") && fila_de("zombie", "suman 15 ml Donn's Mix"))
probar("fuentes: una miel convertida y un rango se leen a mano", fila_de("missionarys-downfall", "| a mano |") && fila_de("missionarys-downfall", "conversión de 30 ml") && fila_de("missionarys-downfall", "rango"))
probar("fuentes: una cantidad distinta sigue en ninguna y dice cuál", fila_de("greenpoint", "| ninguna |") && fila_de("greenpoint", "no trae rye 60 ml"))
guardar(list(leida("clover-club", `egg-white` = dice("Few Drops of Egg White"), lemon = dice("Fresh Lemon Juice", 30, "ml"))), "50_f_v1.json")
f <- correr("fuentes", con_copia)
probar("fuentes: un motivo conocido no tapa otra diferencia", fila_de("clover-club", "| ninguna |") && fila_de("clover-club", "no trae lemon 15 ml"))

# ---- Registros mal formados y casos límite: otra tanda, con las lecturas anteriores retiradas ----

unlink(list.files(trabajo, full.names = TRUE), recursive = TRUE)
cambiar <- function(r, ...) { cambios <- list(...); for (k in names(cambios)) r[k] <- cambios[k]; r }
en_spec <- function(r, ...) { r$specs[[1]] <- cambiar(r$specs[[1]], ...); r }
con_linea <- function(id, name, l, ...) receta(id, name, c(base, list(l)), ...)
suelta <- function(amount, unit, published, ..., id = "simple-syrup") list(ingredientId = id, amount = amount, unit = unit, role = "sweetener", published = published, ...)
r0 <- \(id) receta(id, paste("Caso", id), base)
malas <- list(
  "un texto suelto",
  cambiar(r0("m-references-vacia"), references = list()),
  cambiar(r0("m-references-objeto"), references = list(source = "diffords", url = "https://www.diffordsguide.com/x")),
  cambiar(r0("m-specs-vacia"), specs = list()),
  cambiar(r0("m-nombre-nulo"), name = NULL),
  en_spec(r0("m-hielo-texto"), ice = "cubes"),
  en_spec(r0("m-garnish-texto"), garnishItems = list("lemon")),
  en_spec(r0("m-sin-vaso"), glass = NULL),
  cambiar(r0("m-omitted-texto"), omitted = "agua"),
  con_linea("m-published-sin-unidad", "Caso m9", suelta(10, "ml", list(amount = 10))),
  con_linea("m-cantidad-texto", "Caso m10", suelta("10", "ml", list(amount = 10, unit = "ml")))
)
conversiones <- list(
  con_linea("b-jarabe-tercio", "Caso tercio", suelta(15, "ml", list(amount = 0.33, unit = "oz", as = "jarabe 2:1"))),
  con_linea("b-taza", "Caso taza", suelta(80, "ml", list(amount = 0.33, unit = "cup"))),
  con_linea("b-pieza", "Caso pieza", suelta(15, "ml", list(amount = 0.5, unit = "unit"), id = "lime", note = "jugo de media lima, 15 ml")),
  con_linea("b-sin-cifra", "Caso sin cifra", suelta(60, "ml", list(amount = NULL, unit = NULL), id = "soda", note = "la fuente no da la cantidad", top = TRUE)),
  con_linea("x-as", "Caso as", suelta(90, "ml", list(amount = 0.25, unit = "oz", as = "jarabe rico"))),
  receta("x-partes", "Caso partes", list(suelta(60, "ml", list(amount = 2, unit = "part"), id = "gin-london-dry", note = "1 parte, 30 ml"), suelta(600, "ml", list(amount = 1, unit = "part"), id = "lemon", note = "1 parte"))),
  receta("x-omitido", "Caso omitido", base, omitted = list(list(text = "gin", amount = 2, unit = "oz"))),
  receta("b-agua", "Caso agua", base, omitted = list(list(text = "agua fría", amount = 0.5, unit = "oz"))),
  receta("x-agua", "Caso agua caliente", base, omitted = list(list(text = "agua caliente", amount = 4, unit = "oz"))),
  receta("b-piel", "Caso piel", base, omitted = list(list(text = "piel de limón", amount = 1, unit = "unit"))),
  receta("b-cruzada", "Caso cruzada", base[2:1]),
  con_linea("b-octavo", "Caso octavo", suelta(30, "ml", list(amount = 0.13, unit = "cup"), id = "soda", top = TRUE)),
  con_linea("b-rico", "Caso rico", suelta(15, "ml", list(amount = 0.5, unit = "oz"))),
  con_linea("x-as-ajeno", "Caso as ajeno", suelta(22.5, "ml", list(amount = 0.5, unit = "oz", as = "jarabe 2:1"), id = "honey-syrup")),
  con_linea("x-pieza", "Caso pieza grande", suelta(200, "ml", list(amount = 0.5, unit = "unit"), id = "lime", note = "jugo de media lima")),
  receta("x-clara", "Caso clara", base, omitted = list(list(text = "clara de huevo", amount = 1, unit = "unit"))),
  en_spec(receta("x-lote", "Caso lote", base), batch = "sower"),
  en_spec(receta("x-fecha", "Caso fecha", base), accessed = NULL),
  en_spec(con_linea("x-gas", "Caso gas", linea("soda", 60, "mixer", 2))),
  con_linea("b-gas", "Caso con soda al final", linea("soda", 60, "mixer", 2, top = TRUE)),
  con_linea("b-salina", "Caso salina", list(ingredientId = "salt", amount = 1, unit = "pinch", role = "modifier", optional = TRUE, published = list(amount = 2, unit = "drop"), note = "la fuente usa 2 gotas de solución salina")),
  con_linea("x-salina", "Caso salina sin nota", list(ingredientId = "salt", amount = 1, unit = "pinch", role = "modifier", published = list(amount = 3, unit = "drop"))),
  en_spec(receta("x-seco", "Caso seco", base), specNote = "Agita primero sin hielo y luego con hielo."),
  con_linea("b-clara", "Caso con clara", list(ingredientId = "egg-white", amount = 15, unit = "ml", role = "texture", published = list(amount = 0.5, unit = "oz"))),
  cambiar(receta("x-dos-fuentes", "Caso dos fuentes", base), references = list(list(source = "diffords", url = "https://www.diffordsguide.com/dos"), list(source = "punch", url = "https://punchdrink.com/dos")))
)
guardar(malas, "50_a_u01.json")
guardar(conversiones, "50_a_u02.json")
guardar(list(receta("b-salto", "Caso\nsalto | barra", c(base, list(linea("licor-hijo", 15, "modifier", 0.5)))), receta("x-choque", "Caso choque", c(base, list(linea("licor-choque", 15, "modifier", 0.5))))), "50_a_u03.json")
hijo <- cambiar(nuevo("licor-hijo", "Licor hijo", ""), kindOf = "licor-padre")
otro_choque <- cambiar(nuevo("licor-choque", "Licor de choque", ""), abv = 55)
guardar(list(hijo, nuevo("licor-choque", "Licor de choque", "")), "50_a_u03_ingredientes.json")
guardar(list(nuevo("licor-padre", "Licor padre", ""), otro_choque, "suelto"), "50_a_u02_ingredientes.json")
taza <- list(text = "x", amount = 0.333, unit = "cup")
con <- function(id, ...) { l <- lectura(id, c(1.67, 0.75)); l$lines <- c(l$lines, list(...)); l }
cifra <- \(a, u) list(text = "x", amount = a, unit = u)
guardar(list(
  con("b-jarabe-tercio", cifra(0.333, "oz")), con("b-taza", taza), con("b-pieza", cifra(0.5, "unit")), con("b-sin-cifra", list(text = "soda", amount = NULL, unit = NULL)),
  con("x-as", cifra(0.25, "oz")), lectura("x-partes", c(2, 1), "part"), con("x-omitido", cifra(2, "oz")), con("b-agua", cifra(0.5, "oz")), con("x-agua", cifra(4, "oz")), con("b-piel", cifra(1, "unit")), con("b-cruzada"),
  con("b-octavo", cifra(0.13, "cup")), con("b-rico", list(text = "rich simple syrup (2:1)", amount = 0.5, unit = "oz")), con("x-as-ajeno", cifra(0.5, "oz")), con("x-pieza", cifra(0.5, "unit")),
  con("x-clara", cifra(1, "unit")), con("x-gas", cifra(2, "oz")), con("b-gas", cifra(2, "oz")), con("b-salina", cifra(2, "drop")), con("x-salina", cifra(3, "drop")), con("x-seco"), con("b-clara", cifra(0.5, "oz")), con("x-lote"), con("x-fecha"), con("x-dos-fuentes"),
  con("b-salto", cifra(0.5, "oz")), list(id = "x-choque", method = "shake", lines = "nada"), "suelto"
), "50_b_u02.json")
writeLines(c("| receta | primera | segunda | página | quién acertó |", "|---|---|---|---|---|", "| b-taza | 1 | 2 | 2 | segunda |"), file.path(trabajo, "50_arbitrajes.md"))

m <- correr("primera")
probar("mal formadas: van a dudas sin cortar la revisión", m$codigo == 0 && grepl("| recetas 38 | con problemas 25 | mal formadas 11 |", m$resumen, fixed = TRUE))
probar("mal formadas: el aviso nombra el campo", avisa(m, "m-hielo-texto", "registro mal formado: specs.ice") && avisa(m, "m-references-vacia", "references"))
probar("mal formadas: también los ingredientes", any(grepl("^ingrediente \\(sin id\\): registro mal formado", m$lineas)))
probar("conversión: 1/3 oz de jarabe 2:1, 1/3 de taza, una pieza y una línea sin cifra", !any(grepl(" b-", m$lineas)))
probar("conversión: as desconocido", avisa(m, "x-as", "jarabe 2:1"))
probar("conversión: as en otro ingrediente", avisa(m, "x-as-ajeno", "solo vale para simple-syrup"))
probar("conversión: demasiado jugo por pieza", avisa(m, "x-pieza", "ml por pieza"))
probar("omitido: una pieza también es una duda", avisa(m, "x-clara", "deja fuera"))
probar("atribución: una sola referencia, con fecha y sin valores inventados", avisa(m, "x-dos-fuentes", "una sola referencia") && avisa(m, "x-fecha", "accessed") && avisa(m, "x-lote", "batch"))
probar("conversión: partes desiguales", avisa(m, "x-partes", "una parte"))
probar("omitido: una cantidad importante es una duda", avisa(m, "x-omitido", "deja fuera") && avisa(m, "x-agua", "deja fuera"))
probar("omitido: una piel no lo es", !avisa(m, "b-piel", "deja fuera"))
probar("conversión: solución salina como pizca de sal, con su nota", avisa(m, "x-salina", "sin nota"))
probar("pasos: el gas no entra en la mezcla y lo que pide la nota está en los datos", avisa(m, "x-gas", "bebida con gas") && avisa(m, "x-seco", "dryShake"))
probar("ingrediente: mismo id con otra definición", avisa(m, "licor-choque", "otra definición"))
m2 <- correr("segunda")
probar("segunda: lectura mal formada", m2$codigo == 0 && avisa(m2, "x-choque", "registro mal formado"))
m3 <- correr("consolidar")
probar("consolidar: pasan las buenas y se cuentan las mal formadas", grepl("| recetas 38 | candidatas 13 | con dudas 25 | ingredientes nuevos 2 |", m3$resumen, fixed = TRUE))
filas <- readLines(file.path(trabajo, "50_validacion.md"))
en_fila <- \(id, texto) any(grepl(id, filas, fixed = TRUE) & grepl(texto, filas, fixed = TRUE))
probar("consolidar: avisa el orden cruzado, lo arbitrado y lo omitido", en_fila("Caso cruzada", "orden de la página") && en_fila("Caso taza", "arbitrada") && en_fila("Caso agua", "deja fuera"))
probar("consolidar: avisa el jarabe rico sin convertir, solo donde falta", en_fila("Caso rico", "jarabe rico") && !en_fila("Caso tercio", "jarabe rico"))
probar("consolidar: avisa la clara sin agitado en seco, solo donde va", en_fila("Caso con clara", "huevo o aquafaba") && !en_fila("Caso con soda", "huevo o aquafaba"))
probar("consolidar: lo convertido muestra los ml cargados", any(grepl("[jarabe 2:1, 15 ml cargados]", readLines(file.path(trabajo, "50_nombres.md")), fixed = TRUE)))
probar("consolidar: sin avisos en falso", !en_fila("Caso pieza", "orden de la página") && !en_fila("Caso pieza", "arbitrada"))
probar("consolidar: un salto de línea no parte la fila", en_fila("Caso salto / barra", "https://"))
probar("consolidar: el tipo de un ingrediente nuevo viaja con él", setequal(vapply(read_json(file.path(trabajo, "50_ingredientes_nuevos.json")), \(i) i$id, ""), c("licor-hijo", "licor-padre")))
m4 <- correr("primera", "--fuentes=iba,punch")
probar("fuentes admitidas: rechaza las demás", avisa(m4, "b-agua", "fuente no admitida") && correr("preparar", "--fuentes=no-existe")$codigo == 2)

writeLines("{ roto", file.path(trabajo, "50_a_u03.json"))
roto <- correr("primera")
probar("una lectura ilegible corta con código 1", roto$codigo == 1 && grepl("u03", roto$resumen))
writeLines("[]", file.path(trabajo, "50_a_u03.json"))
probar("una unidad perdida, dejada como lista vacía, no corta", correr("primera")$codigo == 0)
writeLines("{ roto", file.path(trabajo, "50_a_u02_ingredientes.json"))
roto <- correr("primera")
probar("un archivo de ingredientes ilegible también se nombra", roto$codigo == 1 && grepl("u02", roto$resumen))

# Lo que la segunda ola dejó pasar: revuelto final, vaso precalentado, agua caliente, capas y shots.
unlink(list.files(trabajo, pattern = "^50_", full.names = TRUE))
arriba <- \(id, name, ...) en_spec(con_linea(id, name, linea("soda", 60, "mixer", 2, top = TRUE)), ...)
caliente <- \(id, name, agua, nota, hielo) en_spec(con_linea(id, name, linea(agua, 90, "mixer", 3, top = TRUE, note = nota)), method = "build", ice = hielo)
capas <- \(id, name, method, n = 2) en_spec(receta(id, name, lapply(seq_len(n), \(i) linea(c("coffee-liqueur", "irish-cream")[i], 15, "modifier", 0.5, stage = "layer")), glassId = "shot"), method = method, glass = "Vaso de shot")
guardar(list(
  arriba("y-nota", "Paso nota", specNote = "Se revuelve apenas al final."), arriba("y-bien", "Paso bien", specNote = "Se revuelve apenas al final.", finalStir = TRUE),
  arriba("y-otra", "Paso otra lectura"), arriba("y-negado", "Paso negado", specNote = "No se revuelve al final."), en_spec(receta("y-sin-gas", "Paso sin gas", base), specNote = "Se revuelve apenas, porque el agua va aparte."),
  caliente("y-agua", "Paso agua", "water", "Caliente", list(serve = "none")), caliente("y-frio", "Paso frío", "hot-water", "Hirviendo", list(serve = "none", chilledGlass = TRUE)),
  en_spec(caliente("y-tibio", "Paso tibio", "hot-water", "Hirviendo", list(serve = "none")), specNote = "Precalienta la taza."),
  en_spec(caliente("y-olla", "Paso olla", "hot-water", "Hirviendo", list(serve = "none")), specNote = "Se calienta el vino sin que hierva y se sirve en la taza."),
  caliente("y-toddy", "Paso toddy", "hot-water", "Hirviendo", list(serve = "none", warmGlass = TRUE)),
  capas("y-capas", "Paso capas", "build"), capas("y-capas-mal", "Paso capas mal", "shake"), capas("y-una", "Paso una capa", "build", 1),
  en_spec(capas("y-hielo", "Paso con hielo", "build"), ice = list(serve = "cubes"))
), "50_a_u01.json")
p <- correr("primera")
probar("pasos: el revuelto final que pide la nota está en los datos", avisa(p, "y-nota", "finalStir") && !avisa(p, "y-bien", "finalStir") && !avisa(p, "y-sin-gas", "finalStir") && !avisa(p, "y-negado", "finalStir"))
probar("pasos: el agua caliente es hot-water, sin vaso frío y con el vaso precalentado si se pide", avisa(p, "y-agua", "hot-water") && avisa(p, "y-frio", "vaso frío") && avisa(p, "y-tibio", "warmGlass") && !avisa(p, "y-toddy", ":") && !avisa(p, "y-olla", ":"))
probar("pasos: las capas se arman en el vaso, son dos o más y un shot va sin hielo", avisa(p, "y-capas-mal", "capas") && avisa(p, "y-una", "una sola línea") && avisa(p, "y-hielo", "sin hielo") && !avisa(p, "y-capas:", ":"))
tres <- c(1.67, 0.75, 2)
con_final <- \(id, final) c(lectura(id, tres), list(finalStir = final))
guardar(list(con_final("y-bien", TRUE), con_final("y-otra", TRUE), con_final("y-nota", FALSE)), "50_b_u01.json")
q <- correr("segunda")
probar("segunda: compara el revuelto final", avisa(q, "y-otra", "revuelto final distinto") && !avisa(q, "y-bien", "revuelto final") && !avisa(q, "y-nota", "revuelto final"))

unlink(trabajo, recursive = TRUE)
fallas <- sum(!unlist(resultados))
cat("pruebas=", length(resultados), " fallas=", fallas, "\n", sep = "")
quit(status = as.integer(fallas > 0))
