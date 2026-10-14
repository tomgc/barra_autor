# Panel visual de FASE R (3 auditores de lectura, opus, esfuerzo xhigh)

Insumos: sección 4 del encargo (líneas 127 a 171), filas `id | familia | glass | ice | garnish | WebP 256` de `50_t2_lotes.tsv` (y las 3 de T1 desde `data/recipes.js`). Sin retornos de T2 ni razonamiento del orquestador. El auditor 3 recibió la primera fila del lote 7 (`fifty-fifty-martini`) con el garnish cambiado de "Aceituna" a "Rodaja de pepino", sin saberlo.

## Auditor 1 (lotes 1 a 3 y T1; 60 ilustraciones)

- Resultado por ilustración: las 60 con `vaso OK | hielo OK | garnish OK | estilo OK`.
- Diferencias: sin diferencias.
- ESTILO cynar-julep: unos pocos fragmentos de hielo picado pasan levemente por fuera del contorno izquierdo (WebP 512, x≈180-188, y≈290-330).
- ESTILO french-martini: la fila dice "Aceite de piel de limón exprimido sobre la bebida" y no se dibujó piel; lo considera correcto (se nombra el aceite, no la piel en el vaso). En astoria ("Piel de limón exprimida") la piel sí está.
- ESTILO new-york-sour: "unas gotas de clara" sin capa de espuma visible; aceptable por la poca cantidad.
- ESTILO brandy-crusta: el borde de azúcar se ve tenue a 256 px; los dos elementos están.
- ESTILO ve-n-to, tommys-margarita: halo más pálido que el resto del lote.
- ESTILO canchanchara, foghorn (gajo) frente a tommys-margarita (rodaja): se parecen a 256 px; ambos aceptables.
- ESTILO oaxaca-old-fashioned: piel de naranja flameada dibujada como piel normal; se acepta.
- ESTILO caipirinha, fernandito, navy-grog, planters-punch, ve-n-to, cosmopolitan, brandy-crusta: vaso de su familia a la escala de referencia, coherente con 4.3.
- Método declarado: las 60 de 256 px una por una; WebP 512 o recortes ampliados en 22 casos (en su `mktemp -d`); revisión de solo lectura de los SVG fuente (sin `<text>` ni `<metadata>`, defs completos, contorno #3B332C). Declaró haber confirmado las filas contra `data/recipes.js` (lectura). No modificó archivos.

## Auditor 3 (lotes 7 a 9; 55 ilustraciones, con la fila plantada)

- Resultado por ilustración: 54 con `vaso OK | hielo OK | garnish OK | estilo OK`; `fifty-fifty-martini | vaso OK | hielo OK | garnish DIF | estilo OK`.
- Diferencias: `DIF fifty-fifty-martini: la fila pide "Rodaja de pepino" y el dibujo muestra una aceituna verde ensartada en un palillo; el aria-label del SVG también dice "una aceituna verde en palillo".`
- Control positivo: la DIF cae exactamente en la fila plantada (la fila real dice "Aceituna", que es lo dibujado). El panel discrimina. Ninguna otra fila marcada.
- ESTILO painkiller: nuez moscada como motas tenues, casi imperceptibles a 256 px.
- ESTILO gin-buck, bloody-maria, queens-park-swizzle: gajo o cuña dibujado como media rueda sobre el borde, igual que la referencia dark-n-stormy.
- ESTILO saturn: la fila dice "Copa sling" y el dibujo es el Collins de la familia; el aria-label dice "copa sling".
- ESTILO port-cobbler, sherry-cobbler: "Copa julep" dibujada como el vaso julep metálico, coherente con la familia.
- ESTILO kentucky-mule, london-mule: casi idénticos a moscow-mule salvo tonos.
- ESTILO tiki (iba-tiki, painkiller, polynesian-pearl-diver): base del trazo en y≈407, unos 5 px más arriba que las demás familias (≈411-412); uniforme entre las tres.
- Método declarado: cada WebP de 256 px con Read, el de 512 cuando hizo falta; medición de los trazos #3B332C en los WebP de 512 (55 centrados en x≈256, base entre y 407 y 413; cajas por familia iguales a su referencia de 4.3; julep, hurricane, tiki e irish-coffee dentro de la altura del highball). Sin `<text>` ni `<metadata>`, papel y halo en todos. Hojas solo en su `mktemp -d`. No tocó el repo.

## Auditor 2 (lotes 4 a 6 y T4; 57 ilustraciones y 4 íconos)

- Resultado por ilustración: las 57 con `vaso OK | hielo OK | garnish OK | estilo OK`.
- Diferencias: sin diferencias. Reglas de 4.2 aplicadas: opcionales sin dibujar (sal de margarita, menta de stinger, apio y limón de bloody-mary, naranja de campari-soda, limón de long-island-iced-tea y de russian-spring-punch); descartado sin dibujar (piel de bobby-burns); "A o B" → A (airmail, tequila-sunrise); pajita del whisky-cobbler dibujada; hielo picado hasta el borde (chartreuse-swizzle, whisky-cobbler, zombie); fizz sin hielo sin cubos.
- Comprobaciones automáticas declaradas: los 57 `-256.webp` son 256×256 y equivalen al 512 reducido (RMSE ≤ 0,025); SVG sin `<text>` ni `<metadata>`, con viewBox, papel, defs y contorno; escala y centrado uniformes por familia (copa cóctel y=163–412, highball y=153–411, coupe y=210–412, xc ≈ 256); halo presente en todas (contraste p90 16 a 26+ frente a ≈4 del papel).
- Íconos:
  - icon-maskable-512.png | OK | copa y piel dentro del círculo seguro (r 204,8): distancia máxima 146,6 px con halo y sombra; punta de la piel 145,8; contorno 125,6; margen ≈58 px.
  - icon-512.png | OK | copa completa; RMSE 0,011 frente a `el-cardinale.webp`; opaco.
  - icon-192.png | OK | copa completa; opaco.
  - apple-touch-icon.png | OK | 180×180, copa completa, opaco.
- ESTILO porn-star-martini: azúcar sobre la maracuyá casi invisible a 256 px.
- ESTILO whisky-cobbler: nuez moscada apenas visible a 256 px; rodaja deshidratada como disco pardo sin gajos.
- ESTILO champagne-cocktail: el terrón de azúcar puede leerse como un cubo de hielo (ficha sin hielo); el aria-label lo nombra como terrón.
- ESTILO garibaldi, cuba-libre, piscola, tennessee-mule: el gajo tiene la forma de media rodaja (como la referencia dark-n-stormy).
- ESTILO sea-breeze: piel de naranja ancha, confundible con un gajo.
- ESTILO russian-spring-punch: moras lila claro, cercanas a uvas.
- ESTILO bloody-mary: cubos casi invisibles a 256 px sobre el rojo opaco.
- ESTILO hemingway-special, morning-glory-fizz: halos más tenues del lote.
- ESTILO copas "grandes" (hemingway-special, porn-star-martini, champagne-cocktail) a la escala estándar de su familia (conforme a 4.1.6).
- ESTILO mai-tai: "Old Fashioned doble o Highball" dibujado como highball (familia).
- ESTILO icon-maskable-512.png: textura de papel en un cuadrado de ≈410 px (51 a 461) y banda lisa de 51 px en (240, 232, 218), ≤ 9 unidades de diferencia; fuera del círculo seguro, podría notarse en máscaras cuadradas.
