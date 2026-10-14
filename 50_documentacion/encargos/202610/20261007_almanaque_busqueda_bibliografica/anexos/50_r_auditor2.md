Auditoría de solo lectura de las 5 fichas de auditor2.json, hecha según prompt_auditor.md. Leí con WebFetch la URL principal (references[0]) de cada ficha y no abrí ningún otro archivo local.

### fanciulli
- URL leída: https://www.diffordsguide.com/cocktails/recipe/25114/fanciulli (carga sí)
- Cantidades: coinciden. La página lista rye de 50 % vol. 22.5 ml, bourbon 22.5 ml, Strucchi Rosso Vermouth 22.5 ml, Fernet Branca 7.5 ml y "3 drop Saline solution (20g sea salt to 80g water) or pinch of salt". La salina se omite y la specNote lo declara, lo que está permitido.
- Método, hielo, vaso, garnish: difiere el hielo.
  - Hielo: la ficha dice `ice.serve: none` y la página dice "STRAIN into ice-filled glass." La misma página también pide "pre-chill a Nick & Nora glass", así que puede ser un error de Difford's, pero tal como está escrita la fuente pide servir con hielo.
  - Método (stir, "STIR all ingredients with ice."), vaso (Nick & Nora) y garnish (piel de naranja exprimida y descartada más cereza Luxardo) coinciden.
- Reglas 4.5 a 4.8:
  - 4.5 no cumple: el hielo de servicio no es el de la fuente citada. Hay que decidir si se sigue a la página o se declara la desviación en specNote.
  - 4.6, 4.7 y 4.8 cumplen. La clasificación classic es correcta: la página dice "Adapted from a recipe published in Albert Stevens Crockett's 1931 Old Waldorf Bar Days".

### greenpoint
- URL leída: https://www.diffordsguide.com/cocktails/recipe/3635/greenpoint (carga sí)
- Cantidades: coinciden. La página lista rye de 50 % vol. 50 ml, "15 ml Yellow Chartreuse (or génépy liqueur)", Strucchi Rosso 15 ml, 1 dash Angostura y 1 dash Orange Bitters.
- Método, hielo, vaso, garnish: coinciden. La página dice "Stir… fine strain into a chilled glass" en copa coupé, y para el garnish "EXPRESS orange zest twist over the cocktail and use as garnish."
- Reglas 4.5 a 4.8: cumple.
  - La specNote concuerda con la página: "Michael's original recipe calls for a lemon zest twist, but we prefer an orange zest twist."
  - author es correcto: McIlroy, Milk & Honey, 2006. No lleva el nombre de un clásico, así que no es riff.
  - Duda 4.6: el id `yellow-chartreuse` es una marca registrada (Chartreuse). No hay tipo genérico exacto; la fuente admite "génépy liqueur" como alternativa.

### monte-carlo
- URL leída: https://www.diffordsguide.com/cocktails/recipe/2506/monte-carlo (carga sí)
- Cantidades: coinciden. La página lista rye de 50 % vol. 60 ml, Bénédictine D.O.M. 15 ml y 1 dash Angostura.
- Método, hielo, vaso, garnish: coinciden.
  - Método: "STIR all ingredients with ice."
  - Hielo: "preferably over a large cube or chunk of block ice."
  - Vaso: old-fashioned enfriado.
  - Garnish: piel de limón exprimida.
- Reglas 4.5 a 4.8: cumple. classic es correcto, de Embury 1948. El origin.text concuerda con lo que dice la página: el original "Shake with cracked ice" y la versión moderna se revuelve. Duda 4.6: el id `benedictine` es una marca (Bénédictine D.O.M.) y no tiene tipo genérico.

### red-hook
- URL leída: https://www.diffordsguide.com/cocktails/recipe/2892/red-hook (carga sí)
- Cantidades: coinciden. La página lista rye de 50 % vol. 50 ml, "15 ml Punt E Mes vermouth amaro" y "10 ml Luxardo Maraschino liqueur". La página indica que la versión anterior a noviembre de 2023 era 60/15/15; la ficha sigue la actual.
- Método, hielo, vaso, garnish: coinciden.
  - Método e hielo: "STIR all ingredients with ice." y "FINE STRAIN into chilled glass."
  - Vaso: Nick & Nora.
  - Garnish: "Garnish with maraschino cherry."
- Reglas 4.5 a 4.8: cumple. Los ids `vermouth-amaro` y `maraschino` son genéricos. author es correcto: Errico, Milk & Honey, "2003-5".

### remember-the-maine
- URL leída: https://iba-world.com/iba-cocktail/remember-the-maine/ (carga sí)
- Cantidades: coinciden. La página lista Rye Whiskey 60 ml, Sweet Vermouth 22.5 ml, "Cherry Brandy Luxardo" 15 ml y Absinthe 7.5 ml para enjuagar la copa y descartar el exceso.
- Método, hielo, vaso, garnish: coinciden. Se revuelve en vaso mezclador y se cuela a una copa coupé enjuagada con absenta, sin hielo de servicio. Garnish: "Lemon zest".
- Reglas 4.5 a 4.8: cumple. Es de la IBA, así que classic es correcto. El id `cherry-liqueur` es genérico. Nota: la página de la IBA no tiene sección de historia, así que el dato de Baker 1939 del origin.text no se pudo verificar en la fuente principal.

fichas=5 con_diferencias=1 (fanciulli)

Dudas aparte que no cuentan como diferencia: si `yellow-chartreuse` y `benedictine` incumplen la regla 4.6 por ser marcas, y que el origin de remember-the-maine no está verificado en la fuente principal.
