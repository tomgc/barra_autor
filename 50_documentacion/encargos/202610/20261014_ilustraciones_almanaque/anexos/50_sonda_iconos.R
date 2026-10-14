# Sonda del encargo 20261014_ilustraciones_almanaque (barra de autor): íconos de la PWA.
# Uso, desde la raíz del repo: Rscript <EXPEDIENTE>/anexos/50_sonda_iconos.R [--dir=<carpeta>]
# --dir: carpeta de los íconos (por defecto assets/icons, vía here::here()).
# Chequea que cada PNG exista, se lea con magick, sea PNG y tenga el tamaño esperado.
# Salida: una línea "<archivo> <ancho>x<alto> <formato>" por ícono y "iconos=N errores=K";
# una línea "ERROR <archivo>: <motivo>" por error. Código 0 sin errores, 1 con errores.
args <- commandArgs(trailingOnly = TRUE)
dir_ic <- sub("^--dir=", "", grep("^--dir=", args, value = TRUE))
if (length(dir_ic) == 0) dir_ic <- here::here("assets", "icons")
esperado <- c("icon-192.png" = 192, "icon-512.png" = 512, "icon-maskable-512.png" = 512, "apple-touch-icon.png" = 180)
errores <- character()
for (f in names(esperado)) {
  ruta <- file.path(dir_ic, f)
  if (!file.exists(ruta)) { errores <- c(errores, sprintf("ERROR %s: no existe", f)); next }
  info <- tryCatch(magick::image_info(magick::image_read(ruta)), error = function(e) NULL)
  if (is.null(info)) { errores <- c(errores, sprintf("ERROR %s: no se lee", f)); next }
  cat(sprintf("%s %dx%d %s\n", f, info$width, info$height, info$format))
  if (info$format != "PNG") errores <- c(errores, sprintf("ERROR %s: formato %s", f, info$format))
  if (info$width != esperado[[f]] || info$height != esperado[[f]]) {
    errores <- c(errores, sprintf("ERROR %s: %dx%d, se esperaba %dx%d", f, info$width, info$height, esperado[[f]], esperado[[f]]))
  }
}
cat(sprintf("iconos=%d errores=%d\n", length(esperado), length(errores)))
if (length(errores)) cat(errores, sep = "\n")
quit(status = if (length(errores)) 1 else 0)
