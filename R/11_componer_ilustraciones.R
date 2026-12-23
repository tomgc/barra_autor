# Compone la ilustración de las recetas que no tienen una dibujada a mano, desde los datos de la receta.
#
# Uso, desde la raíz del proyecto:
#   Rscript R/11_componer_ilustraciones.R                  escribe assets/cocktails/src/<id>.svg de las que faltan
#   Rscript R/11_componer_ilustraciones.R --muestra=<png>  no escribe SVG: hoja con cada dibujo a mano y su versión compuesta
#
# Después se corre R/10_ilustraciones_a_webp.R, que las convierte a WebP. Las dibujadas a mano no se tocan nunca; las
# compuestas (llevan data-origen="compuesta") se rehacen en cada corrida, así una mejora de las piezas llega a todas.
# El resultado es siempre el mismo para los mismos datos.

source(here::here("10_utils", "10_locale.R"))
asegurar_locale_utf8()

library(here)
library(jsonlite)
source(here("10_utils", "20_catalogo.R"))
source(here("10_utils", "30_color.R"))
source(here("10_utils", "31_ilustracion.R"))

args <- commandArgs(trailingOnly = TRUE)
muestra <- sub("^--muestra=", "", grep("^--muestra=", args, value = TRUE))
dir_svg <- here("assets", "cocktails", "src")

catalogo <- leer_catalogo(here("catalogo"))
colores <- leer_json(here("catalogo", "colores.json"))
piezas <- leer_piezas(here("assets", "cocktails", "piezas"))
recetas <- c(catalogo$recetas, catalogo$propias)
componer <- \(id) componer_ilustracion(recetas[[id]], catalogo, piezas, colores)

archivo_svg <- \(id) file.path(dir_svg, paste0(id, ".svg"))
a_mano <- \(id) file.exists(archivo_svg(id)) && !any(grepl('data-origen="compuesta"', readLines(archivo_svg(id), n = 5, warn = FALSE), fixed = TRUE))
ids <- names(recetas)
es_a_mano <- vapply(ids, a_mano, logical(1))

if (length(muestra) == 1) {
  library(magick)
  lado <- 200
  pares <- lapply(ids[es_a_mano], \(id) {
    compuesta <- rsvg::rsvg_png(charToRaw(enc2utf8(componer(id)$svg)), width = lado, height = lado) |> image_read()
    a_mano <- rsvg::rsvg_png(archivo_svg(id), width = lado, height = lado) |> image_read()
    c(a_mano, compuesta) |> image_append(stack = TRUE) |> image_border("#FFFFFF", "3x6")
  })
  filas <- split(pares, ceiling(seq_along(pares) / 14)) |> lapply(\(f) do.call(c, f) |> image_append())
  do.call(c, unname(filas)) |> image_append(stack = TRUE) |> image_write(muestra, format = "png")
  cat("muestra de ", length(pares), " pares: arriba a mano, abajo compuesta\n", sep = "")
  quit(status = 0)
}

sin_componer <- character()
for (id in ids[!es_a_mano]) {
  x <- componer(id)
  if (length(x$avisos) > 0) cat(id, ": ", paste(x$avisos, collapse = "; "), "\n", sep = "")
  if (is.null(x$svg)) sin_componer <- c(sin_componer, id) else writeLines(enc2utf8(x$svg), archivo_svg(id), useBytes = TRUE)
}
cat("a mano ", sum(es_a_mano), " | compuestas ", sum(!es_a_mano) - length(sin_componer), " | sin componer ", length(sin_componer), "\n", sep = "")
quit(status = as.integer(length(sin_componer) > 0))
