# Compone la ilustración de un cóctel desde los datos de su receta. Solo define funciones.
#
# Las piezas (vasos y garnish) salen de las ilustraciones dibujadas a mano y viven en assets/cocktails/piezas/, un SVG
# por pieza, que se puede editar. catalogo/piezas.json dice dónde se apoya cada una. El color sale de 30_color.R.
# Requiere 20_catalogo.R (%||%) y 30_color.R.

# ---- Piezas --------------------------------------------------------------------

# Contenido de cada <g id="..."> de una pieza, con sus atributos.
capas_de_pieza <- function(archivo) {
  texto <- paste(readLines(archivo, warn = FALSE, encoding = "UTF-8"), collapse = "\n")
  capa <- function(id) {
    inicio <- regexpr(paste0('<g id="', id, '"'), texto, fixed = TRUE)
    if (inicio < 0) return("")
    # Las capas van una tras otra: la capa termina donde empieza la siguiente, o al final del archivo.
    resto <- substring(texto, inicio)
    fin <- regexpr("</g>\n(<g id=|</svg>)", resto)
    sub(paste0(' id="', id, '"'), "", substr(resto, 1, fin + 3), fixed = TRUE)
  }
  defs <- regmatches(texto, regexpr('(?s)<defs id="propias">.*?</defs>', texto, perl = TRUE))
  list(capa = capa, defs = if (length(defs) == 1) gsub('<defs id="propias">|</defs>', "", defs) else "")
}

leer_piezas <- function(dir, indice = here::here("catalogo", "piezas.json")) {
  c(leer_json(indice), list(dir = dir))
}
pieza_vaso <- function(piezas, id) capas_de_pieza(file.path(piezas$dir, "vasos", paste0(id, ".svg")))
pieza_garnish <- function(piezas, id) capas_de_pieza(file.path(piezas$dir, "garnish", paste0(id, ".svg")))

# ---- Tonos ---------------------------------------------------------------------

mezclar <- function(a, b, parte_b) a_hex(grDevices::col2rgb(a) * (1 - parte_b) + grDevices::col2rgb(b) * parte_b)
lch_de <- function(hex) {
  lab <- a_lab(hex)[1, ]
  list(l = lab[[1]], c = sqrt(lab[[2]]^2 + lab[[3]]^2), h = atan2(lab[[3]], lab[[2]]))
}
de_lch <- function(l, c, h) {
  a_hex(t(grDevices::convertColor(cbind(l, c * cos(h), c * sin(h)), from = "Lab", to = "sRGB", clip = TRUE)) * 255)
}
# El fondo rayado conserva el tono del líquido, en claro: así se dibujaron las demás.
tonos_de <- function(liquido) {
  x <- lch_de(liquido)
  # Un trago incoloro lleva fondo celeste, como el Gin Tonic; uno pálido, el suyo con más fuerza para que se note.
  if (x$c < 7) { croma <- 22; tono <- 210 * pi / 180 } else { croma <- min(48, max(32, x$c * 0.9)); tono <- x$h }
  list(
    arriba = liquido,
    abajo = de_lch(max(8, x$l - 6 - 6 * (x$l > 60)), x$c * 1.12, x$h),
    trama = de_lch(77, croma, tono), trama2 = de_lch(87, croma * 0.55, tono),
    superficie = mezclar(liquido, "#FFFFFF", 0.22), claro = mezclar(liquido, "#FFFBEF", 0.72),
    borde = de_lch(max(6, x$l * 0.62), x$c * 0.9, x$h)
  )
}

# ---- Geometría -----------------------------------------------------------------

n <- function(x) format(round(x, 1), trim = TRUE, nsmall = 0, scientific = FALSE)
semiancho <- function(perfil, y) {
  p <- matrix(unlist(perfil), ncol = 2, byrow = TRUE)
  stats::approx(p[, 1], p[, 2], xout = y, rule = 2)$y
}
rango_y <- function(perfil) range(vapply(perfil, \(p) p[[1]], numeric(1)))
# Franja del líquido entre dos alturas, siguiendo la pared del vaso.
franja <- function(perfil, y0, y1) {
  y <- seq(y0, y1, length.out = 9)
  x <- semiancho(perfil, y)
  paste0("M", n(256 - x[1]), " ", n(y[1]), " Q256 ", n(y[1]), " ", n(256 + x[1]), " ", n(y[1]), " ",
         paste0("L", n(256 + x[-1]), " ", n(y[-1]), collapse = " "), " Q256 ", n(y1 + 5), " ", n(256 - x[9]), " ", n(y1), " ",
         paste0("L", n(256 - rev(x)[-1]), " ", n(rev(y)[-1]), collapse = " "), " Z")
}

# ---- Hielo, burbujas y motas -----------------------------------------------------

cuadro <- function(x, y, lado, giro, atributos) {
  sprintf('<rect x="%s" y="%s" width="%s" height="%s" rx="7" transform="rotate(%s %s %s)" %s></rect>',
          n(x), n(y), n(lado), n(lado - 2), n(giro), n(x + lado / 2), n(y + lado / 2 - 1), atributos)
}
tinta_hielo <- \(opacidad) sprintf('fill="#F4FBFB" fill-opacity="%s"', opacidad)
trazo_hielo <- 'stroke="#7FB3B6" stroke-width="1.6"'

# Cubos para un vaso sin posiciones propias: una pila en zigzag que se adapta al ancho de la pared.
cubos_en_perfil <- function(perfil) {
  y <- rango_y(perfil)
  salida <- list()
  alto <- y[1] + 8
  while (length(salida) < 4) {
    ancho <- semiancho(perfil, alto + 32)
    lado <- min(36, 1.15 * ancho)
    if (lado < 22 || alto + lado > y[2] - 4) break
    corre <- max(0, ancho - lado / 2 - 5) * if (length(salida) %% 2 == 0) -1 else 1
    salida[[length(salida) + 1]] <- c(256 + corre - lado / 2, alto, lado, if (corre < 0) -8 else 10)
    alto <- alto + lado * if (ancho > lado) 0.8 else 1.08
  }
  salida
}

poligono <- function(cx, cy, radio) {
  k <- sample(4:6, 1)
  angulo <- sort(stats::runif(k, 0, 2 * pi / k) + seq(0, 2 * pi, length.out = k + 1)[-1])
  r <- radio * stats::runif(k, 0.8, 1.15)
  paste0("M", paste(n(cx + r * cos(angulo)), n(cy + r * sin(angulo)), collapse = " L"), " Z")
}
# Hielo molido: trozos en una grilla con desorden. dentro(x, y) dice si un punto cabe.
hielo_molido <- function(x, y, dentro, paso = 14) {
  puntos <- expand.grid(x = seq(x[1], x[2], by = paso), y = seq(y[1], y[2], by = paso * 0.86))
  puntos$x <- puntos$x + ((round((puntos$y - y[1]) / (paso * 0.86)) %% 2) * paso / 2) + stats::runif(nrow(puntos), -2, 2)
  puntos$y <- puntos$y + stats::runif(nrow(puntos), -2, 2)
  puntos <- puntos[dentro(puntos$x, puntos$y), ]
  trozos <- unlist(Map(\(a, b) poligono(a, b, stats::runif(1, 4.4, 6.3)), puntos$x, puntos$y))
  list(tinta = paste0('<path d="', paste(trozos, collapse = " "), '" ', tinta_hielo(0.42), "></path>"),
       linea = paste0('<path d="', paste(trozos, collapse = " "), '" stroke="#7FB3B6" stroke-width="1.2" stroke-opacity="0.75"></path>'))
}
domo <- function(boca, alto = 38) {
  w <- boca$rx - 2; x <- boca$cx; y <- boca$y
  sprintf("M%s %s C%s %s %s %s %s %s C%s %s %s %s %s %s Q%s %s %s %s Z", n(x - w), n(y + 2), n(x - w), n(y - alto * 0.62), n(x - w / 2), n(y - alto), n(x), n(y - alto - 1),
          n(x + w / 2), n(y - alto), n(x + w), n(y - alto * 0.62), n(x + w), n(y + 2), n(x), n(y + 12), n(x - w), n(y + 2))
}

burbujas <- function(perfil, cuantas = 14) {
  y <- rango_y(perfil)
  cy <- stats::runif(cuantas, y[1] + 12, y[2] - 10)
  cx <- 256 + stats::runif(cuantas, -0.75, 0.75) * semiancho(perfil, cy)
  paste0(sprintf('<circle cx="%s" cy="%s" r="%s" fill="#FFFFFF" stroke="#9C8F7E" stroke-width="0.7" stroke-opacity="0.5"></circle>', n(cx), n(cy), n(stats::runif(cuantas, 1.4, 2.6))), collapse = "\n")
}
motas <- function(cx, cy, rx, ry, color, cuantas = 34) {
  a <- stats::runif(cuantas, 0, 2 * pi); r <- sqrt(stats::runif(cuantas)) * 0.82
  paste0(sprintf('<circle cx="%s" cy="%s" r="%s" fill="%s" fill-opacity="%s"></circle>', n(cx + rx * r * cos(a)), n(cy + ry * r * sin(a)), n(stats::runif(cuantas, 1, 2)), color, round(stats::runif(cuantas, 0.6, 0.9), 2)), collapse = "\n")
}
# Escarcha en el borde: granos sobre la elipse de la boca.
escarcha <- function(boca, color, cuantos = 120) {
  a <- seq(0, 2 * pi, length.out = cuantos) + stats::runif(cuantos, -0.05, 0.05)
  lado <- stats::runif(cuantos, 1.8, 3.2)
  x <- boca$cx + (boca$rx + stats::runif(cuantos, -1, 1.6)) * cos(a)
  y <- boca$y + (boca$ry + 0.8) * sin(a) + stats::runif(cuantos, -1.2, 3)
  paste0(sprintf('<rect x="%s" y="%s" width="%s" height="%s" transform="rotate(%s %s %s)" fill="%s" stroke="#8E8270" stroke-width="0.6"></rect>', n(x), n(y), n(lado), n(lado), n(stats::runif(cuantos, 0, 90)), n(x), n(y), color), collapse = "\n")
}

# ---- Garnish -------------------------------------------------------------------

espolvoreados <- c(nutmeg = "#6B4226", `black-pepper` = "#2E2620", cinnamon = "#8A4A22", cocoa = "#4A2414", sugar = "#FFFDF6", chocolate = "#4A2414", coconut = "#FFFDF6")
granos <- c(salt = "#FBFAF5", sugar = "#FFFDF6", `celery-salt` = "#E4DFC8", `chili-salt` = "#D98A5E")

# Pieza de un garnish: la de su forma, la suelta, o la forma más parecida que exista.
clave_garnish <- function(g, piezas) {
  formas <- c(g$form, switch(g$form %||% "", skewer = , `half-wheel` = c("wheel", "quarter-wheel"), `quarter-wheel` = c("half-wheel", "wheel"), wheel = "half-wheel", wedge = "half-wheel", slice = "half-wheel", twist = "peel", leaf = "sprig", sprig = "leaf"))
  opciones <- c(if (length(formas) > 0) paste0(g$item, "__", formas), g$item, paste0(g$item, "__", c("wedge", "wheel", "peel", "half", "sprig")))
  opciones[opciones %in% names(piezas$garnish)][1]
}

# Lo opcional, lo que se exprime y se descarta y la segunda opción de un "o" no se dibujan, igual que en las ilustraciones
# a mano.
nombre_garnish <- c(
  lemon = "lim..?n", lime = "lima", orange = "naranja", grapefruit = "pomelo|toronja", pineapple = "pi..?a", mint = "menta", cherry = "cereza|guinda",
  olive = "aceituna", nutmeg = "nuez moscada", salt = "sal", sugar = "az..?car", celery = "apio", blackberry = "mora", raspberry = "frambuesa",
  cilantro = "cilantro", straw = "pajita|bombilla", cucumber = "pepino", umbrella = "sombrilla", flower = "flor", basil = "albahaca"
)
garnish_visible <- function(s) {
  texto <- gsub("exprimid([oa]s?) y descartad", "descartad", tolower(s$garnish %||% ""))
  tramos <- strsplit(texto, ";", fixed = TRUE)[[1]]
  partes <- unlist(lapply(tramos, \(t) if (grepl("opcional", t)) t else strsplit(t, " y ", fixed = TRUE)[[1]]))
  fuera <- grepl("opcional|descartad|aceite de", partes)
  nombrado <- \(patron, donde) any(grepl(paste0("\\b(", patron, ")"), partes[donde], perl = TRUE))
  Filter(\(g) {
    if (isTRUE(g$or)) return(FALSE)
    patron <- nombre_garnish[g$item]
    is.na(patron) || !nombrado(patron, fuera) || nombrado(patron, !fuera)
  }, s$garnishItems)
}

colocar <- function(capas, x, y, espejo = FALSE) {
  t <- sprintf('<g transform="translate(%s %s)%s">', n(x), n(y), if (espejo) " scale(-1 1)" else "")
  list(tinta = paste0(t, "\n", capas$capa("tinta"), "\n</g>"), linea = paste0(t, "\n", capas$capa("linea"), "\n</g>"))
}

# Devuelve las capas del garnish y avisos de lo que no se pudo dibujar.
dibujar_garnish <- function(items, vaso, piezas, con_hielo, y_superficie, sube = 0) {
  boca <- vaso$boca
  tinta <- linea <- sobre_boca <- avisos <- character()
  en_borde <- en_centro <- 0
  # Con más de una pieza al centro, la pajita va a la derecha y las demás se reparten desde la izquierda.
  al_centro <- vapply(items, \(g) identical(piezas$garnish[[clave_garnish(g, piezas)]] %||% "", "centro"), logical(1))
  corrido <- if (sum(al_centro) > 1) c(-24, 30, 4) else 0
  # Una copa sin hielo lleva la cereza en el fondo; con hielo, en un palillo.
  copa <- !isTRUE(vaso$opaco) && !con_hielo && semiancho(vaso$perfil, rango_y(vaso$perfil)[2]) < 5
  for (g in items) {
    color_grano <- granos[g$item]
    if (identical(g$form, "rim") && !is.na(color_grano)) { sobre_boca <- c(sobre_boca, escarcha(boca, color_grano)); next }
    polvo <- espolvoreados[g$item]
    if (!is.na(polvo)) { tinta <- c(tinta, motas(boca$cx, y_superficie, boca$rx * 0.85, boca$ry * 0.8, polvo)); next }
    if (g$item == "angostura") {
      x <- boca$cx + c(-20, 2, 23) * boca$rx / 74
      tinta <- c(tinta, paste0(sprintf('<ellipse cx="%s" cy="%s" rx="4.6" ry="2.8" fill="#8A2A1E"></ellipse>', n(x), n(y_superficie + c(-1, 2, -2))), collapse = ""))
      next
    }
    if (g$item == "mint" && con_hielo) g$form <- "sprig"   # sobre el hielo la menta va parada, no plana
    clave <- if (g$item == "cherry" && copa) "cherry__hundida" else clave_garnish(g, piezas)
    if (is.na(clave)) { avisos <- c(avisos, paste0("garnish sin pieza: ", g$item, if (!is.null(g$form)) paste0(" (", g$form, ")"))); next }
    ancla <- piezas$garnish[[clave]]
    capas <- pieza_garnish(piezas, clave)
    p <- switch(ancla,
      borde = {
        en_borde <- en_borde + 1
        if (en_borde > 2) { avisos <- c(avisos, paste0("sin lugar en el borde: ", g$item)); NULL }
        else if (en_borde == 1) colocar(capas, boca$cx + boca$rx, boca$y) else colocar(capas, boca$cx - boca$rx, boca$y, espejo = TRUE)
      },
      superficie = colocar(capas, boca$cx, if (clave == "raspberry" || clave == "coffee-beans") boca$y else y_superficie),
      fondo = colocar(capas, boca$cx, rango_y(vaso$perfil)[2] - 18),
      {
        en_centro <- en_centro + 1
        lugar <- if (clave == "straw" && sum(al_centro) > 1) 22 else corrido[min(en_centro, length(corrido))]
        if (clave == "straw") en_centro <- en_centro - 1
        colocar(capas, boca$cx + lugar, boca$y - sube)
      }
    )
    tinta <- c(tinta, p$tinta); linea <- c(linea, p$linea)
  }
  list(tinta = tinta, linea = linea, boca = sobre_boca, avisos = avisos)
}

# ---- Documento -----------------------------------------------------------------

con_gas <- c("soda", "tonic", "ginger-beer", "ginger-ale", "cola", "sparkling-wine", "stout", "grapefruit-soda")
con_espuma <- c("egg-white", "aquafaba")

semilla_de <- function(id) sum(utf8ToInt(id) * seq_len(nchar(id))) %% 9973 + 1

# Con franjas (tragos en capas), cada color ocupa su alto y no se mezcla con el vecino.
paradas_en_capas <- function(franjas) {
  alto <- rev(franjas$parte)
  hasta <- cumsum(alto) / sum(alto)
  desde <- c(0, hasta[-length(hasta)])
  color <- rev(franjas$hex)
  paste(sprintf('<stop offset="%s" stop-color="%s"></stop>\n<stop offset="%s" stop-color="%s"></stop>', round(desde, 3), color, round(hasta, 3), color), collapse = "\n")
}
# Un jarabe servido al final se hunde (la granadina del Tequila Sunrise); lo demás flota.
defs_de <- function(semilla, tonos, flotador, se_hunde, propias, espuma, franjas = NULL) {
  s <- semilla %% 90 + 8
  paradas <- if (!is.null(franjas)) {
    paradas_en_capas(franjas)
  } else if (is.null(flotador)) {
    sprintf('<stop offset="0" stop-color="%s"></stop>\n<stop offset="1" stop-color="%s"></stop>', tonos$arriba, tonos$abajo)
  } else {
    capa <- c(flotador, flotador, tonos$arriba, tonos$abajo)
    donde <- c(0, 0.16, 0.42, 1)
    if (se_hunde) { capa <- c(tonos$arriba, tonos$abajo, flotador, flotador); donde <- c(0, 0.5, 0.82, 1) }
    paste(sprintf('<stop offset="%s" stop-color="%s"></stop>', donde, capa), collapse = "\n")
  }
  paste0('<defs>
<filter id="paper" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="', s, '" result="n"></feTurbulence>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.25  0 0 0 0.22 -0.06" result="speck"></feColorMatrix>
<feComposite in="speck" in2="SourceGraphic" operator="over"></feComposite>
</filter>
<filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="', s - 7, '" result="grain"></feTurbulence>
<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" result="mask"></feColorMatrix>
<feComposite in="SourceGraphic" in2="mask" operator="in" result="tex"></feComposite>
<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="', s - 2, '" result="warp"></feTurbulence>
<feDisplacementMap in="tex" in2="warp" scale="3.5" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
</filter>
<filter id="line" x="-10%" y="-10%" width="120%" height="120%">
<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="', s - 5, '" result="w"></feTurbulence>
<feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
</filter>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
<line x1="0" y1="0" x2="0" y2="7" stroke="', tonos$trama, '" stroke-width="3.2" stroke-opacity="0.75"></line>
</pattern>
<pattern id="hatch2" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(52)">
<line x1="0" y1="0" x2="0" y2="11" stroke="', tonos$trama2, '" stroke-width="2" stroke-opacity="0.6"></line>
</pattern>
<linearGradient id="liq" x1="0" y1="0" x2="0" y2="1">
', paradas, '
</linearGradient>
<pattern id="foam" width="5" height="5" patternUnits="userSpaceOnUse">
<rect width="5" height="5" fill="', espuma, '"></rect>
<circle cx="1.5" cy="1.5" r="0.9" fill="', mezclar(espuma, "#8A7A5E", 0.16), '"></circle>
</pattern>
<pattern id="shadow" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
<line x1="0" y1="0" x2="0" y2="6" stroke="#9C8F7E" stroke-width="2" stroke-opacity="0.5"></line>
</pattern>', propias, "</defs>")
}

escapar <- \(x) gsub('"', "&quot;", gsub("<", "&lt;", gsub("&", "&amp;", x, fixed = TRUE), fixed = TRUE), fixed = TRUE)

# Compone el SVG de una receta (su primera spec). Devuelve list(svg, avisos).
componer_ilustracion <- function(r, catalogo, piezas, colores) {
  s <- r$specs[[1]]
  vaso <- piezas$vasos[[s$glassId]]
  if (is.null(vaso)) return(list(svg = NULL, avisos = paste0("vaso sin pieza: ", s$glassId)))
  semilla <- semilla_de(r$id)
  set.seed(semilla)
  ingredientes <- setNames(catalogo$ingredientes, ids_de(catalogo$ingredientes))
  capas <- separar_capas(s$ingredients)
  mezcla <- color_de_mezcla(capas$mezcla, colores, ingredientes)
  flota <- if (length(capas$flotador) > 0) color_de_mezcla(capas$flotador, colores, ingredientes)
  se_hunde <- length(capas$flotador) > 0 && all(vapply(capas$flotador, \(l) identical(ingredientes[[l$ingredientId]]$balanceClass, "syrup"), logical(1)))
  # De abajo hacia arriba, en el orden en que se vierten.
  en_capas <- Filter(\(l) identical(l$stage, "layer"), s$ingredients)
  franjas <- if (length(en_capas) > 1) list(
    hex = vapply(en_capas, \(l) color_de_mezcla(list(l), colores, ingredientes)$hex, ""),
    parte = volumenes(en_capas)
  )
  if (!is.null(franjas)) { mezcla$hex <- franjas$hex[[1]]; flota <- list(hex = franjas$hex[[length(franjas$hex)]]) }
  tonos <- tonos_de(mezcla$hex)
  ids <- vapply(s$ingredients, \(l) l$ingredientId, "")
  espuma <- any(ids %in% con_espuma) || identical(s$batch, "sour")
  cafe <- identical(s$method, "shake") && any(ids %in% c("coffee", "filter-coffee"))
  crema <- any(vapply(capas$flotador, \(l) l$ingredientId == "cream", logical(1)))
  hielo <- s$ice$serve
  opaco <- isTRUE(vaso$opaco)
  pieza <- pieza_vaso(piezas, s$glassId)
  y_arriba <- if (opaco) vaso$boca$y else rango_y(vaso$perfil)[1]

  liquido <- pieza$capa("liquido")
  contorno <- pieza$capa("contorno")
  extra <- borde <- character()

  if (opaco) {
    # El domo de hielo molido del julep viene en la pieza; sin hielo molido, solo se ve la superficie.
    if (hielo != "crushed") liquido <- gsub('<path d="M198 232 C199 207[^>]*></path>\n?', "", liquido)
    if (hielo == "crushed") {
      d <- domo(vaso$boca)
      b <- vaso$boca
      m <- hielo_molido(c(b$cx - b$rx, b$cx + b$rx), c(b$y - 38, b$y + 4), \(x, y) ((x - b$cx) / (b$rx - 3))^2 + pmax(0, (b$y - y) / 36)^2 < 1, paso = 11.5)
      extra <- c(paste0('<path d="', d, '" fill="url(#liq)"></path><path d="', d, '" fill="#FFFFFF" fill-opacity="0.4"></path>'), m$tinta)
      borde <- m$linea
    }
    if (hielo %in% c("cubes", "large-cube")) {
      cubos <- vaso$cubos %||% list(list(vaso$boca$cx - 32, vaso$boca$y - 12, 26, -8), list(vaso$boca$cx + 8, vaso$boca$y - 9, 28, 10))
      extra <- vapply(cubos, \(k) cuadro(k[[1]], k[[2]], k[[3]], k[[4]], tinta_hielo(0.78)), "")
      borde <- vapply(cubos, \(k) cuadro(k[[1]], k[[2]], k[[3]], k[[4]], trazo_hielo), "")
    }
  } else {
    y <- rango_y(vaso$perfil)
    if (any(ids %in% con_gas)) extra <- c(extra, burbujas(vaso$perfil))
    opacidad <- if (lch_de(mezcla$hex)$l > 75) 0.78 else 0.55
    if (hielo == "crushed") {
      m <- hielo_molido(c(256 - 90, 256 + 90), c(y[1] + 4, y[2] - 6), \(px, py) abs(px - 256) < semiancho(vaso$perfil, py) - 6)
      extra <- c(extra, m$tinta); borde <- c(borde, m$linea)
    }
    cubos <- if (hielo == "large-cube") list(vaso$cubo_grande %||% { l <- min(70, 1.4 * semiancho(vaso$perfil, mean(y))); list(256 - l / 2, y[1] + 12, l, -4) })
             else if (hielo == "cubes") vaso$cubos %||% cubos_en_perfil(vaso$perfil)
    extra <- c(extra, vapply(cubos, \(k) cuadro(k[[1]], k[[2]], k[[3]], k[[4]], tinta_hielo(opacidad)), ""))
    borde <- c(borde, vapply(cubos, \(k) cuadro(k[[1]], k[[2]], k[[3]], k[[4]], trazo_hielo), ""))
    if (espuma || crema || cafe) {
      alto <- if (crema) 0.2 * diff(y) else min(18, 0.17 * diff(y) + 4)
      extra <- c(extra, paste0('<path d="', franja(vaso$perfil, y[1], y[1] + alto), '" fill="url(#foam)"></path>',
                               '<ellipse cx="256" cy="', n(y[1]), '" rx="', n(semiancho(vaso$perfil, y[1])), '" ry="', n(vaso$boca$ry * 0.85), '" fill="url(#foam)"></ellipse>'))
    }
  }

  tinta_espuma <- if (crema) "#FFFBF0" else if (cafe) "#D9B98E" else mezclar("#FBF7EA", mezcla$hex, 0.14)
  con_hielo <- hielo != "none"
  g <- dibujar_garnish(garnish_visible(s), vaso, piezas, con_hielo, y_arriba, sube = if (opaco && hielo == "crushed") 26 else 0)
  pintar <- function(x) {
    x <- gsub("{{superficie}}", if (is.null(flota) || se_hunde) tonos$superficie else flota$hex, x, fixed = TRUE)
    x <- gsub("{{liquido}}", tonos$arriba, x, fixed = TRUE)
    x <- gsub("{{claro}}", tonos$claro, x, fixed = TRUE)
    gsub("{{borde}}", tonos$borde, x, fixed = TRUE)
  }
  svg <- c(
    '<?xml version="1.0" encoding="UTF-8"?>',
    paste0('<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" data-origen="compuesta" aria-label="', escapar(paste0("Ilustración de ", r$name, ": ", s$glass, if (nzchar(s$garnish %||% "")) paste0(", ", s$garnish))), '">'),
    defs_de(semilla, tonos, if (!crema) flota$hex, se_hunde, pieza$defs, tinta_espuma, franjas),
    '<rect width="512" height="512" fill="#F3EBDD" filter="url(#paper)"></rect>',
    '<g filter="url(#pencil)">', pieza$capa("fondo"), "</g>",
    '<g filter="url(#pencil)">', liquido, extra, "</g>",
    '<g filter="url(#line)">', contorno, pieza$capa("brillo"),
    if (length(borde) > 0) paste0('<g fill="none" stroke-linejoin="round">', paste(borde, collapse = "\n"), "</g>"),
    g$boca, "</g>",
    if (length(g$tinta) > 0) c('<g filter="url(#pencil)">', g$tinta, "</g>"),
    if (length(g$linea) > 0) c('<g filter="url(#line)">', g$linea, "</g>"),
    "</svg>"
  )
  desconocidos <- unique(c(mezcla$desconocidos, flota$desconocidos))
  list(svg = pintar(paste(svg, collapse = "\n")), avisos = c(g$avisos, if (length(desconocidos) > 0) paste("ingrediente sin color:", paste(desconocidos, collapse = ", "))))
}
