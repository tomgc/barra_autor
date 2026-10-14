# Genera los íconos de la PWA desde una ilustración del set (pendiente P6, D12).
#
# Entrada : assets/cocktails/src/el-cardinale.svg (ilustración elegida para el ícono)
# Salida  : assets/icons/icon-192.png, icon-512.png, apple-touch-icon.png (180 px)
#           y icon-maskable-512.png (ilustración al 80 % sobre papel, dentro de la zona segura)
#
# Los nombres de salida son los que ya citan manifest.json, index.html y service-worker.js,
# así que ninguno de esos archivos cambia.
#
# Uso (desde la raíz del proyecto, en la consola de R o con Rscript):
#   source(here::here("R", "20_iconos_pwa.R"))

library(here)
library(rsvg)
library(magick)

fuente <- here("assets", "cocktails", "src", "el-cardinale.svg")
dir_out <- here("assets", "icons")
escala_maskable <- 0.8       # la zona segura del ícono maskable es el círculo central del 80 %

stopifnot(file.exists(fuente), dir.exists(dir_out))

pintar <- function(px) rsvg(fuente, width = px, height = px) |> image_read()

completos <- c("icon-192.png" = 192, "icon-512.png" = 512, "apple-touch-icon.png" = 180)
for (archivo in names(completos)) {
  pintar(completos[[archivo]]) |>
    image_write(file.path(dir_out, archivo), format = "png")
}

# fondo del maskable: el color medio de la esquina de la ilustración (su papel ya pintado),
# para que no se note el borde entre la ilustración reducida y el fondo
lado <- 512
interior <- round(lado * escala_maskable)
margen <- (lado - interior) %/% 2
ilustracion <- pintar(interior)
rgb_papel <- image_crop(ilustracion, "24x24+0+0") |> image_scale("1x1!") |> image_data(channels = "rgb") |> as.integer()
papel <- rgb(rgb_papel[1], rgb_papel[2], rgb_papel[3], maxColorValue = 255)
image_blank(lado, lado, color = papel) |>
  image_composite(ilustracion, offset = sprintf("+%d+%d", margen, margen)) |>
  image_write(file.path(dir_out, "icon-maskable-512.png"), format = "png")

message("Íconos escritos en ", dir_out, ": ", paste(c(names(completos), "icon-maskable-512.png"), collapse = ", "), ".")
