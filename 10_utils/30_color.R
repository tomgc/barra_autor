# Color de un cóctel a partir de sus ingredientes. Solo define funciones.
#
# Cada ingrediente tiene un color en catalogo/colores.json: el que tendría la copa si solo llevara eso. La mezcla se
# calcula como absorbe la luz un líquido: se promedia, por volumen, el logaritmo de cada canal. Así, un poco de café
# oscurece mucho y la soda aclara.

# Volumen aproximado, en ml, de lo que no se mide en ml. Solo cuenta para el color.
ml_por_unidad <- c(ml = 1, oz = 30, dash = 0.9, barspoon = 5, drop = 0.05, cube = 0, pinch = 0, leaf = 0.4, sprig = 4, unit = 25)

absorbancia <- function(hex) {
  -log(pmax(grDevices::col2rgb(hex), 1) / 255)          # matriz: 3 canales por color
}
a_hex <- function(rgb255) {
  rgb255 <- matrix(pmin(255, pmax(0, round(rgb255))), nrow = 3)
  grDevices::rgb(rgb255[1, ], rgb255[2, ], rgb255[3, ], maxColorValue = 255)
}

# Entrada de un ingrediente en colores.json: la suya o la de su tipo. NULL si no se conoce ninguna.
# Es "#RRGGBB", o un objeto con color y, si hace falta, fuerza (cuánto tiñe al diluirse: el Campari, el triple) o
# turbio (cuánto aclara y enturbia: la crema de coco, mucho).
tinte_de <- function(id, colores, ingredientes) {
  visto <- character()
  while (!is.null(id) && !(id %in% visto)) {
    t <- colores[[id]]
    if (!is.null(t)) return(if (is.list(t)) list(color = t$color, fuerza = t$fuerza %||% 1, turbio = t$turbio %||% 0) else list(color = t, fuerza = 1, turbio = 0))
    visto <- c(visto, id)
    id <- ingredientes[[id]]$kindOf
  }
  NULL
}
color_desconocido <- "#EFE0B8"

volumenes <- function(lineas) {
  por_unidad <- ml_por_unidad[vapply(lineas, \(l) l$unit, character(1))]
  vapply(lineas, \(l) as.numeric(l$amount), numeric(1)) * ifelse(is.na(por_unidad), 0, por_unidad) |> unname()
}

blanco_turbio <- "#FCF6E8"

# Color de una lista de líneas y los ingredientes cuyo color no se conoce. Un enjuague deja solo un velo.
color_de_mezcla <- function(lineas, colores, ingredientes) {
  v <- volumenes(lineas) * vapply(lineas, \(l) if (identical(l$stage, "rinse")) 0.1 else 1, numeric(1))
  if (sum(v) == 0) v <- rep(1, length(v))
  tintes <- lapply(lineas, \(l) tinte_de(l$ingredientId, colores, ingredientes))
  sin_color <- vapply(tintes, is.null, logical(1))
  tintes[sin_color] <- list(list(color = color_desconocido, fuerza = 1, turbio = 0))
  parte <- v / sum(v)
  fuerza <- vapply(tintes, \(t) t$fuerza, numeric(1))
  limpio <- 255 * exp(-(absorbancia(vapply(tintes, \(t) t$color, "")) %*% (parte * fuerza)))
  turbio <- min(0.65, sum(parte * vapply(tintes, \(t) t$turbio, numeric(1))))
  list(hex = a_hex(limpio * (1 - turbio) + grDevices::col2rgb(blanco_turbio) * turbio), desconocidos = vapply(lineas[sin_color], \(l) l$ingredientId, ""))
}

# Un flotador va arriba y no se mezcla. Unas gotas de amargo encima no son una capa.
es_flotador <- \(l) identical(l$stage, "float") && volumenes(list(l)) >= 5
separar_capas <- function(lineas) {
  dentro <- Filter(\(l) !(l$stage %||% "" %in% c("float", "side")), lineas)
  list(mezcla = if (length(dentro) > 0) dentro else lineas, flotador = Filter(es_flotador, lineas))
}

# Distancia entre dos colores tal como se ven (CIE76 en Lab): hasta 10 son parientes cercanos; sobre 25, otro color.
a_lab <- function(hex) grDevices::convertColor(t(grDevices::col2rgb(hex)) / 255, from = "sRGB", to = "Lab")
distancia_color <- function(a, b) sqrt(rowSums((a_lab(a) - a_lab(b))^2))
