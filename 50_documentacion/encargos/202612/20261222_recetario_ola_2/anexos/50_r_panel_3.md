# Recetas corregidas, parte 3

## champagne-cobbler
- nombre: Champagne Cobbler
- página: https://punchdrink.com/recipes/champagne-cobbler/
- cargado (posición desde 0):
  0. 120 ml Espumante brut (`sparkling-wine`, base; publicado: 4 oz). Nota: Champaña
  1. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 0.75 oz), momento: muddle
  2. 1 slice Limón (`lemon`, acid; publicado: 1 slice), momento: muddle. Nota: Rodaja entera, machacada con suavidad
  3. 0.5 slice Naranja (`orange`, acid; publicado: 0.5 slice), momento: muddle. Nota: Media rodaja, machacada con suavidad
- servicio: método build; vaso Vaso Highball (`highball`); hielo {"serve":"crushed"}; garnish: Frutos rojos de la estación [{"item":"berries"}]
- pasos que arma la app:
  1. Machaca: En el vaso (Vaso Highball). [Jarabe de Goma, Limón, Naranja]
  2. Arma en el vaso: Vaso Highball, con hielo picado [Espumante brut]
  3. Decora: Frutos rojos de la estación
- ficha: familia Cobbler; base wine; origen classic; colecciones low-abv, verano; perfil low-abv, sparkling, citrus; dificultad 1; deriva de sherry-cobbler
- origin.text: Adaptado del libro de Jerry Thomas de 1862. Cambia el jerez del Sherry Cobbler por champaña.
- origin.year: 1862
- specs.0.specNote: Después de machacar, llena el vaso con hielo picado y completa con la champaña.
- leído: 4 oz Champagne; 0.75 oz simple syrup (1:1, sugar:water); 1 slice lemon wheel; 0.5 slice orange wheel
- corregido (lectura a): specs.0.ingredients.0.top, quitado. u03, medio: con top la app nunca pone el hielo; sin top arma en el vaso con hielo picado y el espumante sigue al final La página: Fill the glass with crushed ice and top with Champagne
- releer en la web: si

## myrtle-bank-special-rum-punch
- nombre: Myrtle Bank Special Rum Punch
- página: https://www.diffordsguide.com/cocktails/recipe/2513/myrtle-bank-special-rum-punch
- cargado (posición desde 0):
  0. 45 ml Licor de café (`coffee-liqueur`, base; publicado: 45 ml). Nota: De alambique, añejo de 4 a 6 años y de alta graduación
  1. 30 ml Lima (`lime`, acid; publicado: 30 ml)
  2. 7.5 ml Licor de cereza (`cherry-liqueur`, modifier; publicado: 7.5 ml)
  3. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 15 ml, jarabe 2:1)
- servicio: método shake; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"cubes"}; garnish: Cereza marrasquino [{"item":"cherry"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Licor de café, Lima, Licor de cereza, Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Vaso Old Fashioned, sobre cubos
  4. Decora: Cereza marrasquino
- ficha: familia Punch; base rum; origen classic; colecciones verano; perfil sour, fruity; dificultad 1
- origin.text: Hotel Myrtle Bank, en Kingston, Jamaica, reconstruido tras el terremoto de 1907 y reabierto en 1918.
- leído: 45 ml Overproof aged pot still rum (high-ester 4-6 years old); 30 ml Lime juice (freshly squeezed); 7.5 ml Cherry (brandy) liqueur; 15 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix
- corregido (lectura a): collections, ["verano"]. Conjunto, menor: los demás punch de ron van en verano
- releer en la web: no

## antonella-basil-smash
- nombre: Antonella Basil Smash
- página: https://www.diffordsguide.com/cocktails/recipe/36377/antonella-basil-smash
- cargado (posición desde 0):
  0. 12 leaf Albahaca (`basil`, modifier; publicado: 12 leaf), momento: muddle. Nota: Con sus tallos
  1. 70 ml Grappa (`grappa`, base; publicado: 70 ml). Nota: De uva moscatel
  2. 30 ml Limón (`lemon`, acid; publicado: 30 ml)
  3. 30 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 20 ml, jarabe 2:1)
  4. 1 pinch Sal (`salt`, modifier; publicado: 3 drop), opcional. Nota: La fuente pide 3 gotas de solución salina o una pizca de sal
- servicio: método shake; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Ramita de albahaca [{"item":"basil","form":"sprig"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Machaca: En el recipiente donde vas a mezclar. [Albahaca]
  3. Agrega a la coctelera [Grappa, Limón, Jarabe de Goma, Sal]
  4. Agita con hielo
  5. Cuela: Vaso Old Fashioned, sobre cubos
  6. Decora: Ramita de albahaca
- ficha: familia Smash; base brandy; origen author; colecciones sours, verano; perfil sour, herbal, citrus; dificultad 2; deriva de gin-basil-smash
- origin.text: Adaptado de una receta que Joerg Meyer creó en 2024 en Bar Convent Berlin. Versión con grappa de su Gin Basil Smash.
- origin.year: 2024
- specs.0.specNote: Se cuela fino. La fuente prepara una ramita de albahaca como garnish, pero en el último paso nombra menta.
- leído: 12 leaf Basil leaves; 70 ml Nonino Il Moscato Grappa Monovitigno; 30 ml Lemon juice (freshly squeezed); 20 ml Sugar syrup 'rich' (2 sugar to 1 water); 3 drop Saline solution (20g sea salt to 80g water) or pinch of salt
- corregido (lectura a): origin.text, "Adaptado de una receta que Joerg Meyer creó en 2024 en Bar Convent Berlin. Versión con grappa de su Gin Basil Smash.". u03, menor: se creó ahí, no se presentó ahí La página: created in 2024 by Joerg Meyer at the Bar Convent Berlin
- corregido (lectura a): collections, ["sours","verano"]. Conjunto, menor: mismo precedente
- releer en la web: no

## whiskey-peach-smash
- nombre: Whiskey Peach Smash
- página: https://punchdrink.com/recipes/whiskey-peach-smash/
- cargado (posición desde 0):
  0. 60 ml Bourbon (`bourbon`, base; publicado: 2 oz)
  1. 30 ml Triple sec (`cointreau`, modifier; publicado: 1 oz), momento: muddle. Nota: La fuente pide curaçao
  2. 2 slice Durazno (`peach`, modifier; publicado: 2 slice), momento: muddle
  3. 3 wedge Limón (`lemon`, acid; publicado: 3 wedge), momento: muddle
  4. 4 leaf Menta (`mint`, modifier; publicado: 4 leaf). Nota: De 4 a 5 hojas
- servicio: método shake; vaso Vaso Old Fashioned doble (`old-fashioned-doble`); hielo {"serve":"cubes"}; garnish: Tajada de durazno y ramita de menta [{"item":"mint","form":"sprig"}]
- pasos que arma la app:
  1. Machaca: En el recipiente donde vas a mezclar. [Triple sec, Durazno, Limón]
  2. Agrega a la coctelera [Bourbon, Menta]
  3. Agita con hielo
  4. Cuela: Vaso Old Fashioned doble, sobre cubos
  5. Decora: Tajada de durazno y ramita de menta
- ficha: familia Smash; base whiskey; origen riff; colecciones whiskey, sours, verano; perfil fruity, citrus, herbal; dificultad 2; deriva de whiskey-smash
- origin.text: Dale DeGroff, Nueva York. Versión de verano de su Whiskey Smash, con durazno fresco.
- leído: 2 oz bourbon; 1 oz Curaçao; 2 slice peach slices; 3 wedge lemon wedges; 4 leaf mint leaves
- corregido (lectura a): collections, ["whiskey","sours","verano"]. Conjunto, menor: mismo precedente
- releer en la web: no

## blue-hawaii
- nombre: Blue Hawaii
- página: https://www.diffordsguide.com/cocktails/recipe/2309/blue-hawaii
- cargado (posición desde 0):
  0. 22.5 ml Ron (`rum`, base; publicado: 22.5 ml). Nota: Ron blanco ligero, filtrado, de 1 a 4 años
  1. 22.5 ml Vodka (`vodka`, base; publicado: 22.5 ml)
  2. 15 ml Curaçao azul (`blue-curacao`, modifier; publicado: 15 ml)
  3. 90 ml Piña (`pineapple`, mixer; publicado: 90 ml)
  4. 10 ml Lima (`lime`, acid; publicado: 10 ml)
  5. 10 ml Limón (`lemon`, acid; publicado: 10 ml)
  6. 15 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 10 ml, jarabe 2:1)
- servicio: método shake; vaso Copa Hurricane (`hurricane`); hielo {"serve":"crushed"}; garnish: Cuña de piña y cereza marrasquino en una sombrilla de papel, con pajita [{"item":"pineapple","form":"wedge"},{"item":"cherry"},{"item":"umbrella"},{"item":"straw"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Ron, Vodka, Curaçao azul, Piña, Lima, Limón, Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Copa Hurricane, sobre hielo picado
  4. Decora: Cuña de piña y cereza marrasquino en una sombrilla de papel, con pajita
- ficha: familia Tiki; base rum; origen classic; colecciones verano; perfil fruity, citrus; dificultad 2
- origin.text: Harry K. Yee, hotel Hawaiian Village, Waikiki, 1957. Fue un encargo de una marca de licores para promover su curaçao azul. El nombre viene de una canción de una película de Bing Crosby de 1937.
- origin.year: 1957
- leído: 22.5 ml Light white rum (charcoal-filtered 1-4 years old); 22.5 ml Ketel One Vodka; 15 ml Bols Blue Curaçao; 90 ml Pineapple juice; 10 ml Lime juice (freshly squeezed); 10 ml Lemon juice (freshly squeezed); 10 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix
- corregido (lectura a): origin.text, "Harry K. Yee, hotel Hawaiian Village, Waikiki, 1957. Fue un encargo de una marca de licores para promover su curaçao azul. El nombre viene de una canción de una película de Bing Crosby de 1937.". u04, menor: la página lo afirma sin dudar La página: created at the behest of Bols to aid sales of their blue curaçao
- releer en la web: no

## honi-honi
- nombre: Honi Honi
- página: https://www.diffordsguide.com/cocktails/recipe/2446/honi-honi
- cargado (posición desde 0):
  0. 50 ml Bourbon (`bourbon`, base; publicado: 50 ml)
  1. 10 ml Triple sec (`cointreau`, modifier; publicado: 10 ml)
  2. 15 ml Lima (`lime`, acid; publicado: 15 ml)
  3. 10 ml Jarabe de almendra (orgeat) (`orgeat`, sweetener; publicado: 10 ml). Nota: La fuente pide orgeat 2:1
  4. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
- servicio: método shake; vaso Vaso Old Fashioned doble (`old-fashioned-doble`); hielo {"serve":"crushed"}; garnish: Cuña de piña, cereza marrasquino y ramillete de menta [{"item":"pineapple","form":"wedge"},{"item":"cherry"},{"item":"mint","form":"sprig"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Bourbon, Triple sec, Lima, Jarabe de almendra (orgeat), Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Vaso Old Fashioned doble, sobre hielo picado
  4. Decora: Cuña de piña, cereza marrasquino y ramillete de menta
- ficha: familia Tiki; base whiskey; origen classic; colecciones whiskey, verano; perfil citrus, spirit-forward; dificultad 1; deriva de mai-tai
- origin.text: Adaptado de la edición de 1972 de Trader Vic's Bartender's Guide, de Victor Bergeron. Según la fuente, el nombre significa «beso beso».
- origin.year: 1972
- leído: 50 ml Bourbon whiskey; 10 ml Triple sec liqueur (40% alc./vol.); 15 ml Lime juice (freshly squeezed); 10 ml Orgeat (almond) sugar syrup (2:1); 5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix
- corregido (lectura a): parentId, "mai-tai". Conjunto, medio: estructura de mai-tai con bourbon, del mismo autor
- releer en la web: no

## western-sour
- nombre: Western Sour
- página: https://www.diffordsguide.com/cocktails/recipe/13347/western-sour
- cargado (posición desde 0):
  0. 50 ml Rye Whiskey (`rye`, base; publicado: 50 ml). Nota: De 50 % de alcohol
  1. 20 ml Pomelo (jugo) (`grapefruit`, acid; publicado: 20 ml). Nota: Pomelo rosado
  2. 15 ml Lima (`lime`, acid; publicado: 15 ml)
  3. 10 ml Falernum (`falernum`, modifier; publicado: 10 ml)
  4. 10 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 7.5 ml, jarabe 2:1)
- servicio: método shake; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"crushed"}; garnish: Rodaja de limón y cereza marrasquino en brocheta [{"item":"lemon","form":"wheel"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Rye Whiskey, Pomelo (jugo), Lima, Falernum, Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Vaso Old Fashioned, sobre hielo picado
  4. Decora: Rodaja de limón y cereza marrasquino en brocheta
- ficha: familia Tiki; base whiskey; origen classic; colecciones whiskey, sours, verano; perfil sour, citrus, spiced; dificultad 1
- origin.text: Adaptado de una receta creada hacia 1960 en los restaurantes Kon-Tiki de Steve Crane.
- origin.year: 1960
- leído: 50 ml Straight rye whiskey (100 proof /50% alc./vol.); 20 ml Pink grapefruit juice (freshly squeezed); 15 ml Lime juice (freshly squeezed); 10 ml Difford's Falernum liqueur; 7.5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix
- corregido (lectura a): collections, ["whiskey","sours","verano"]. Conjunto, menor: cuatro de los cinco tiki de perfil sour del catálogo van en sours
- releer en la web: no

## keoke-coffee
- nombre: Keoke Coffee
- página: https://www.diffordsguide.com/cocktails/recipe/17405/keoke-coffee
- cargado (posición desde 0):
  0. 22.5 ml Coñac (`cognac`, base; publicado: 22.5 ml). Nota: La fuente pide un brandy de 50 a 55 % de alcohol
  1. 22.5 ml Crema de cacao oscura (`creme-de-cacao-dark`, sweetener; publicado: 22.5 ml). Nota: Con vainilla
  2. 15 ml Licor de café (`coffee-liqueur`, modifier; publicado: 15 ml)
  3. 60 ml Café de filtro (`filter-coffee`, mixer; publicado: 60 ml), completa el vaso. Nota: Caliente
  4. 30 ml Crema de leche (`cream`, texture; publicado: 30 ml), momento: float. Nota: Espesa, batida ligeramente y de preferencia tibia
- servicio: método build; vaso Copa Irish Coffee (`irish-coffee`); hielo {"serve":"none"}; garnish: Canela en polvo [{"item":"cinnamon","form":"grated"}]
- pasos que arma la app:
  1. Arma en el vaso: Copa Irish Coffee [Coñac, Crema de cacao oscura, Licor de café]
  2. Integra con suavidad
  3. Completa el vaso [Café de filtro]
  4. Termina encima: Con cuidado, sin mezclar. [Crema de leche]
  5. Decora: Canela en polvo
- ficha: familia Café; base brandy; origen classic; colecciones ninguna; perfil sweet, spiced; dificultad 2; deriva de irish-coffee
- origin.text: Se atribuye a George Bullington, dueño del restaurante Bully's North, Del Mar, California, en 1967.
- origin.year: 1967
- specs.0.specNote: Se sirve caliente, en vaso toddy precalentado.
- leído: 22.5 ml Overproof/bonded brandy (50-55% alc./vol.); 22.5 ml Tempus Fugit Brown Crème de Cacao à la Vanille Liqueur; 15 ml Galliano Espresso Coffee liqueur; 60 ml Filter coffee (hot); 30 ml Double cream / heavy cream
- corregido (lectura a): parentId, "irish-coffee". Conjunto, menor: destilado con café y crema; mexican-coffee lo declara
- releer en la web: no

## hot-tommy
- nombre: Hot Tommy
- página: https://www.diffordsguide.com/cocktails/recipe/2808/hot-tommy
- cargado (posición desde 0):
  0. 60 ml Tequila (`tequila`, base; publicado: 60 ml). Nota: Reposado
  1. 15 ml Lima (`lime`, acid; publicado: 15 ml)
  2. 15 ml Jarabe de agave (`agave-syrup`, sweetener; publicado: 15 ml)
  3. 90 ml Agua fría (`water`, mixer; publicado: sin cifra), completa el vaso. Nota: Hirviendo; la fuente no da la cantidad
- servicio: método build; vaso Copa Irish Coffee (`irish-coffee`); hielo {"serve":"none"}; garnish: Piel de lima [{"item":"lime","form":"peel"}]
- pasos que arma la app:
  1. Arma en el vaso: Copa Irish Coffee [Tequila, Lima, Jarabe de agave]
  2. Integra con suavidad
  3. Completa el vaso [Agua fría]
  4. Decora: Piel de lima
- ficha: familia Digestivo; base tequila; origen author; colecciones ninguna; perfil citrus, sweet; dificultad 1; deriva de tommys-margarita
- origin.text: Creado por Alan Brown, Menzel's Bar, en diciembre de 2009, como guiño al Tommy's Margarita.
- origin.year: 2009
- specs.0.specNote: Se sirve caliente. El agua va hirviendo, no fría, y se revuelve después de sumarla, hasta disolver el agave.
- leído: 60 ml Olmeca Altos Reposado Tequila; 15 ml Lime juice (freshly squeezed); 15 ml Agave syrup (agave nectar); sin cifra Boiling water
- corregido (lectura a): specs.0.specNote, "Se sirve caliente. El agua va hirviendo, no fría, y se revuelve después de sumarla, hasta disolver el agave.". u05, grave: mismo caso que hot-toddy La página: Completar con agua hirviendo y revolver hasta disolver el agave
- releer en la web: no

## vancouver
- nombre: Vancouver
- página: https://www.diffordsguide.com/cocktails/recipe/2759/vancouver
- cargado (posición desde 0):
  0. 50 ml Gin London Dry (`gin-london-dry`, base; publicado: 50 ml)
  1. 20 ml Licor de hierbas con miel (`benedictine`, modifier; publicado: 20 ml)
  2. 15 ml Vermut Dry (`dry-vermouth`, modifier; publicado: 15 ml)
  3. 15 ml Vermut Rosso (`sweet-vermouth`, modifier; publicado: 15 ml)
  4. 1 dash Orange Bitters (`orange-bitters`, bitters; publicado: 1 dash)
- servicio: método stir; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de naranja exprimida sobre el trago; cereza opcional [{"item":"orange","form":"peel"},{"item":"cherry","optional":true}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega al vaso mezclador [Gin London Dry, Licor de hierbas con miel, Vermut Dry, Vermut Rosso, Orange Bitters]
  3. Revuelve con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Piel de naranja exprimida sobre el trago; cereza opcional
- ficha: familia Martini; base gin; origen classic; colecciones martini-specs, gin; perfil spirit-forward, herbal; dificultad 1
- origin.text: Adaptado de una receta de un libro de cócteles publicado en Vancouver en 1925, que lleva solo vermut seco.
- origin.year: 1925
- specs.0.specNote: La fuente reparte el vermut en mitades de seco y rojo, a medio camino entre la receta de 1925 y la versión con vermut rojo que se difundió después.
- leído: 50 ml Hayman's London Dry Gin; 20 ml Bénédictine D.O.M. liqueur; 15 ml Strucchi Dry Vermouth; 15 ml Strucchi Rosso Vermouth; 1 dash Orange Bitters by Angostura
- corregido (lectura a): collections, ["martini-specs","gin"]. Conjunto, menor: 31 de los 34 Martini del catálogo van en martini-specs
- releer en la web: no

## mint-limeade
- nombre: Mint Limeade
- página: https://www.diffordsguide.com/cocktails/recipe/1331/mint-limeade
- cargado (posición desde 0):
  0. 12 leaf Menta (`mint`, texture; publicado: 12 leaf), momento: muddle. Nota: Machacado suave, solo para marcar las hojas
  1. 45 ml Lima (`lime`, acid; publicado: 45 ml)
  2. 30 ml Manzana (jugo) (`apple-juice`, mixer; publicado: 30 ml). Nota: Turbio y sin azúcar
  3. 32.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 22.5 ml, jarabe 2:1)
  4. 60 ml Gaseosa de lima limón (`lemon-lime-soda`, mixer; publicado: sin cifra), completa el vaso. Nota: La fuente no da la cantidad; 60 ml es un volumen nominal
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Ramillete de menta [{"item":"mint","form":"sprig"}]
- pasos que arma la app:
  1. Machaca: En el recipiente donde vas a mezclar. [Menta]
  2. Agrega a la coctelera [Lima, Manzana (jugo), Jarabe de Goma]
  3. Agita con hielo
  4. Cuela: Vaso Collins, sobre cubos
  5. Completa el vaso [Gaseosa de lima limón]
  6. Decora: Ramillete de menta
- ficha: familia Highball; base none; origen author; colecciones highballs, low-abv, verano; perfil highball, citrus, herbal, sparkling, low-abv; dificultad 2
- origin.text: Simon Difford, Londres, 2006.
- origin.year: 2006
- specs.0.specNote: Doble colado para retener la menta. Después de la gaseosa se revuelve un momento. Se sirve con pajita.
- leído: 12 leaf Mint leaves; 45 ml Lime juice (freshly squeezed); 30 ml Apple juice/apple cider (cloudy & unsweetened); 22.5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; sin cifra Lemon-lime soda (Sprite/7-Up)
- corregido (lectura a): specs.0.specNote, "Doble colado para retener la menta. Después de la gaseosa se revuelve un momento. Se sirve con pajita.". u06, medio: falta el revuelto final La página: TOP with lemonade and briefly stir
- corregido (lectura a): profile, ["highball","citrus","herbal","sparkling","low-abv"]. Conjunto, menor: mismo caso
- releer en la web: no

## mock-margarita
- nombre: Mock Margarita
- página: https://www.diffordsguide.com/cocktails/recipe/2822/mock-margarita
- cargado (posición desde 0):
  0. 30 ml Lima (`lime`, acid; publicado: 30 ml)
  1. 15 ml Limón (`lemon`, acid; publicado: 15 ml)
  2. 30 ml Jarabe de agave (`agave-syrup`, sweetener; publicado: 30 ml)
  3. 1 pinch Sal (`salt`, modifier; publicado: 5 drop), opcional. Nota: La fuente pide 5 gotas de solución salina (20 g de sal en 80 g de agua) o una pizca de sal
  4. 40 ml Ginger Beer (`ginger-beer`, mixer; publicado: 40 ml), completa el vaso
- servicio: método shake; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"cubes"}; garnish: Borde de sal y gajo de lima [{"item":"salt","form":"rim"},{"item":"lime","form":"wedge"}]
- pasos que arma la app:
  1. Prepara el borde: Borde de sal y gajo de lima
  2. Agrega a la coctelera [Lima, Limón, Jarabe de agave, Sal]
  3. Agita con hielo
  4. Cuela: Vaso Old Fashioned, sobre cubos
  5. Completa el vaso [Ginger Beer]
  6. Decora: Borde de sal y gajo de lima
- ficha: familia Sour; base none; origen author; colecciones sours, low-abv; perfil sour, citrus, spiced, low-abv; dificultad 1; deriva de margarita
- origin.text: Adaptado de una receta de Cheri Loughlin (The Intoxicologist), Estados Unidos, 2010.
- origin.year: 2010
- specs.0.specNote: La fuente agita también la ginger beer; aquí se agrega al final para conservar el gas.
- leído: 30 ml Lime juice (freshly squeezed); 15 ml Lemon juice (freshly squeezed); 30 ml Agave syrup (agave nectar); 5 drop Saline solution (20g sea salt to 80g water) or pinch of salt; 40 ml Thomas Henry Spicy Ginger Beer
- corregido (lectura a): profile, ["sour","citrus","spiced","low-abv"]. Conjunto, menor: mismo caso
- releer en la web: no

## temperance-pina-colada
- nombre: Temperance Piña Colada
- página: https://www.diffordsguide.com/cocktails/recipe/1527/temperance-pina-colada
- cargado (posición desde 0):
  0. 120 ml Piña (`pineapple`, mixer; publicado: 120 ml)
  1. 45 ml Crema de coco endulzada (`coconut-cream`, sweetener; publicado: 45 ml)
  2. 22.5 ml Crema de leche (`cream`, texture; publicado: 22.5 ml). Nota: Para batir
  3. 22.5 ml Leche entera (`milk`, mixer; publicado: 22.5 ml)
- servicio: método blend; vaso Copa Hurricane (`hurricane`); hielo {"serve":"none","chilledGlass":true}; garnish: Gajo de piña en el borde, con una cereza [{"item":"pineapple","form":"wedge"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa Hurricane
  2. Agrega a la licuadora [Piña, Crema de coco endulzada, Crema de leche, Leche entera]
  3. Licúa con hielo
  4. Sirve: Copa Hurricane
  5. Decora: Gajo de piña en el borde, con una cereza
- ficha: familia Tiki; base none; origen riff; colecciones low-abv, verano; perfil sweet, fruity, low-abv; dificultad 2; deriva de pina-colada
- specs.0.specNote: Se licúa con una medida y media de 7 oz de hielo picado y se sirve sin colar, con pajita.
- leído: 120 ml Pineapple juice; 45 ml Cream of coconut (e.g. Coco Lopez, Re'al etc.); 22.5 ml Whipping cream; 22.5 ml Milk (whole milk/full 3-4% fat)
- corregido (lectura a): specs.0.ice, {"serve":"none","chilledGlass":true}. u06, dos medios (serve y chilledGlass); confirmado con otro lector La página: BLEND all ingredients with crushed ice; POUR into chilled glass
- corregido (lectura a): specs.0.specNote, "Se licúa con una medida y media de 7 oz de hielo picado y se sirve sin colar, con pajita.". Orquestador: el catálogo dice pajita
- corregido (lectura a): specs.0.ingredients.3.role, "mixer". Conjunto, menor: la leche es mixer en las otras 5 líneas
- releer en la web: si

## gypsy-queen
- nombre: Gypsy Queen
- página: https://www.diffordsguide.com/cocktails/recipe/2804/gypsy-queen
- cargado (posición desde 0):
  0. 45 ml Vodka (`vodka`, base; publicado: 45 ml)
  1. 15 ml Licor de hierbas con miel (`benedictine`, modifier; publicado: 15 ml)
  2. 1 dash Amargo aromático (`angostura`, bitters; publicado: 1 dash)
- servicio: método stir; vaso Copa Nick & Nora (`nick-and-nora`); hielo {"serve":"none","chilledGlass":true}; garnish: Twist de piel de naranja, exprimida sobre el trago [{"item":"orange","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa Nick & Nora
  2. Agrega al vaso mezclador [Vodka, Licor de hierbas con miel, Amargo aromático]
  3. Revuelve con hielo
  4. Cuela: Copa Nick & Nora, sin hielo
  5. Decora: Twist de piel de naranja, exprimida sobre el trago
- ficha: familia Martini; base vodka; origen classic; colecciones martini-specs; perfil spirit-forward, herbal; dificultad 1
- origin.text: La referencia más antigua que se conoce es un folleto de 1938 del Russian Tea Room de Nueva York, hallado por David Wondrich.
- origin.year: 1938
- leído: 45 ml Ketel One Vodka; 15 ml Bénédictine D.O.M. liqueur; 1 dash Angostura Aromatic Bitters
- corregido (lectura a): collections, ["martini-specs"]. Conjunto, menor: mismo precedente que vancouver
- releer en la web: no

## apple-martini
- nombre: Apple Martini
- página: https://www.diffordsguide.com/cocktails/recipe/81/apple-martini-simple
- cargado (posición desde 0):
  0. 60 ml Vodka (`vodka`, base; publicado: 60 ml)
  1. 30 ml Gin London Dry (`gin-london-dry`, base; publicado: 30 ml)
  2. 45 ml Manzana (jugo) (`apple-juice`, mixer; publicado: 45 ml). Nota: Turbio y sin azúcar
  3. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
- servicio: método shake; vaso Copa Martini (`martini`); hielo {"serve":"none","chilledGlass":true}; garnish: Cereza marrasquino dentro de la copa [{"item":"cherry"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa Martini
  2. Agrega a la coctelera [Vodka, Gin London Dry, Manzana (jugo), Jarabe de Goma]
  3. Agita con hielo
  4. Cuela: Copa Martini, sin hielo
  5. Decora: Cereza marrasquino dentro de la copa
- ficha: familia Martini; base vodka; origen author; colecciones martini-specs; perfil spirit-forward, fruity; dificultad 1
- origin.text: Versión de Simon Difford, de 2004, con jugo de manzana en lugar de licor.
- origin.year: 2004
- leído: 60 ml Ketel One Vodka; 30 ml Hayman's London Dry Gin; 45 ml Apple juice/apple cider (cloudy & unsweetened); 5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix
- corregido (lectura a): collections, ["martini-specs"]. Conjunto, menor: como french-martini
- releer en la web: no

## green-fizz
- nombre: Green Fizz
- página: https://www.diffordsguide.com/cocktails/recipe/912/green-fizz
- cargado (posición desde 0):
  0. 50 ml Gin London Dry (`gin-london-dry`, base; publicado: 50 ml)
  1. 15 ml Crema de menta verde (`creme-de-menthe-green`, modifier; publicado: 15 ml)
  2. 22.5 ml Limón (`lemon`, acid; publicado: 22.5 ml)
  3. 10 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 7.5 ml, jarabe 2:1)
  4. 60 ml Soda (`soda`, mixer; publicado: 60 ml), completa el vaso. Nota: Bien fría
- servicio: método shake; vaso Vaso Highball (`highball`); hielo {"serve":"none","chilledGlass":true}; garnish: Hoja de menta y rodaja de limón en el borde [{"item":"mint","form":"leaf"},{"item":"lemon","form":"wheel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Highball
  2. Agrega a la coctelera [Gin London Dry, Crema de menta verde, Limón, Jarabe de Goma]
  3. Agita con hielo
  4. Cuela: Vaso Highball, sin hielo
  5. Completa el vaso [Soda]
  6. Decora: Hoja de menta y rodaja de limón en el borde
- ficha: familia Fizz; base gin; origen classic; colecciones gin; perfil fizz, citrus, herbal, sparkling; dificultad 1; deriva de gin-fizz
- origin.text: Clásico atribuido a mediados del siglo XIX. Su primera publicación está en el libro de R. de Fleury de 1934, en una receta que omitía la soda.
- origin.year: 1934
- specs.0.specNote: Se sirve sin hielo, en un vaso frío de 240 a 300 ml.
- leído: 50 ml Hayman's London Dry Gin; 15 ml Giffard Peppermint Pastille crème de menthe; 22.5 ml Lemon juice (freshly squeezed); 7.5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; 60 ml Thomas Henry Soda Water (chilled)
- corregido (lectura a): origin.text, "Clásico atribuido a mediados del siglo XIX. Su primera publicación está en el libro de R. de Fleury de 1934, en una receta que omitía la soda.". u09, menor: el texto hablaba de «la página» La página: A mid-19th-century classic first published in R. de Fleury's 1934 book
- releer en la web: no

## pierre-collins
- nombre: Pierre Collins
- página: https://www.diffordsguide.com/cocktails/recipe/1520/pierre-collins
- cargado (posición desde 0):
  0. 60 ml Coñac (`cognac`, base; publicado: 60 ml). Nota: VSOP
  1. 25 ml Limón (`lemon`, acid; publicado: 25 ml)
  2. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 15 ml, jarabe 2:1)
  3. 50 ml Soda (`soda`, mixer; publicado: 50 ml), completa el vaso
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Rodaja de naranja y cereza marrasquino en brocheta [{"item":"orange","form":"wheel"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Coñac, Limón, Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Vaso Collins, sobre cubos
  4. Completa el vaso [Soda]
  5. Decora: Rodaja de naranja y cereza marrasquino en brocheta
- ficha: familia Collins; base brandy; origen riff; colecciones highballs, verano; perfil highball, citrus, sparkling; dificultad 1; deriva de tom-collins
- origin.text: Versión del Tom Collins con coñac. David A. Embury la nombra en su libro de 1948, entre los parientes del Collins.
- origin.year: 1948
- specs.0.specNote: Después de la soda se revuelve apenas. Se sirve con pajitas.
- leído: 60 ml V.S.O.P Cognac (brandy); 25 ml Lemon juice (freshly squeezed); 15 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; 50 ml Thomas Henry Soda Water
- corregido (lectura a): specs.0.specNote, "Después de la soda se revuelve apenas. Se sirve con pajitas.". Orquestador: el catálogo dice pajita
- releer en la web: no

## horsefeather
- nombre: Horsefeather
- página: https://punchdrink.com/recipes/horsefeather/
- cargado (posición desde 0):
  0. 45 ml Bourbon (`bourbon`, base; publicado: 1.5 oz). Nota: La fuente pide whiskey sin precisar el tipo, de preferencia uno de Kansas City.
  1. 120 ml Ginger Beer (`ginger-beer`, mixer; publicado: 4 oz), completa el vaso
  2. 4 dash Amargo aromático (`angostura`, bitters; publicado: 4 dash). Nota: La fuente da de 4 a 5 dashes
  3. 15 ml Limón (`lemon`, acid; publicado: 1 splash). Nota: La fuente pide exprimir un poco de limón, sin volumen: se carga como un chorro de 15 ml.
- servicio: método build; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Sin garnish []
- pasos que arma la app:
  1. Arma en el vaso: Vaso Collins, con cubos [Bourbon, Amargo aromático, Limón]
  2. Integra con suavidad
  3. Completa el vaso [Ginger Beer]
- ficha: familia Buck; base whiskey; origen classic; colecciones whiskey, highballs; perfil highball, spiced, sparkling; dificultad 1
- origin.text: Versión de Ryan Maybee, bar Manifesto, Kansas City. Él lo creía un clásico y descubrió que casi no se conocía fuera de esa ciudad.
- specs.0.specNote: Se arma directamente en el vaso, sobre hielo.
- leído: 1.5 oz whiskey, preferably Rieger's Kansas City Whiskey; 4 oz ginger beer; 4 dash Angostura bitters; 1 splash squeeze of lemon
- corregido (lectura a): specs.0.ingredients.3.published, {"amount":1,"unit":"splash"}. Arbitraje: la página sí da una cifra, un chorro exprimido La página: Lemon: 1 squeeze
- corregido (lectura a): specs.0.ingredients.3.amount, 15. Un chorro se carga como 15 ml La página: Lemon: 1 squeeze
- corregido (lectura a): specs.0.ingredients.3.note, "La fuente pide exprimir un poco de limón, sin volumen: se carga como un chorro de 15 ml.". La nota anterior decía 5 ml y que no había cantidad
- releer en la web: si

## red-grape-caipirinha
- nombre: Red Grape Caipirinha
- página: https://www.diffordsguide.com/cocktails/recipe/4138/red-grape-caipirinha
- cargado (posición desde 0):
  0. 0.5 unit Lima (`lime`, acid; publicado: 0.5 unit), momento: muddle. Nota: Media lima cortada en ocho medias rodajas finas
  1. 3 barspoon Azúcar (`sugar`, sweetener; publicado: 3 barspoon), momento: muddle. Nota: Azúcar blanca fina
  2. 8 unit Uva roja (`red-grape`, modifier; publicado: 8 unit), momento: muddle. Nota: Sin semillas; se agregan después de machacar la lima con el azúcar
  3. 60 ml Cachaça (`cachaca`, base; publicado: 60 ml). Nota: Sin añejar y sacada del congelador
- servicio: método build; vaso Vaso Highball (`highball`); hielo {"serve":"cubes"}; garnish: Agitador []
- pasos que arma la app:
  1. Machaca: En el vaso (Vaso Highball). [Lima, Azúcar, Uva roja]
  2. Arma en el vaso: Vaso Highball, con cubos [Cachaça]
  3. Decora: Agitador
- ficha: familia Sour; base cachaca; origen riff; colecciones sours, verano; perfil sour, fruity, citrus; dificultad 1; deriva de caipirinha
- specs.0.specNote: La fuente machaca en un vaso corto y firme, pasa todo al vaso alto y enjuaga el primero con la cachaça para no perder nada. Se revuelve antes de poner el hielo y otra vez con el vaso lleno.
- leído: 0.5 unit Lime (fresh) (chopped); 3 barspoon Superfine/Caster/Baker's special sugar (white); 8 unit Red grapes (seedless); 60 ml Cachaça (unaged) (from freezer)
- corregido (lectura a): specs.0.specNote, "La fuente machaca en un vaso corto y firme, pasa todo al vaso alto y enjuaga el primero con la cachaça para no perder nada. Se revuelve antes de poner el hielo y otra vez con el vaso lleno.". u10, medio: ningún paso revuelve La página: STIR to ensure all ingredients are well mixed; briefly STIR before topping with more ice
- releer en la web: no

## puccini
- nombre: Puccini
- página: https://www.diffordsguide.com/cocktails/recipe/1611/puccini
- cargado (posición desde 0):
  0. 8 wedge Mandarina (`mandarin`, modifier; publicado: 8 wedge), momento: muddle. Nota: Gajos naturales de la fruta pelada; sirve cualquier tipo de mandarina
  1. 22.5 ml Licor de mandarina (`mandarin-liqueur`, modifier; publicado: 22.5 ml)
  2. 90 ml Espumante brut (`sparkling-wine`, base; publicado: sin cifra), completa el vaso. Nota: La fuente pide completar con prosecco extra dry y no da la cantidad
- servicio: método shake; vaso Copa flauta (`flauta`); hielo {"serve":"none","chilledGlass":true}; garnish: Gajo de mandarina [{"item":"mandarin","form":"wedge"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa flauta
  2. Machaca: En el recipiente donde vas a mezclar. [Mandarina]
  3. Agrega a la coctelera [Licor de mandarina]
  4. Agita con hielo
  5. Cuela: Copa flauta, sin hielo
  6. Completa el vaso [Espumante brut]
  7. Decora: Gajo de mandarina
- ficha: familia Champagne Cocktail; base wine; origen classic; colecciones low-abv, verano; perfil low-abv, sparkling, citrus; dificultad 2; deriva de bellini
- origin.text: Popular en Venecia y en otras zonas del norte de Italia. Lleva el nombre del compositor de Madame Butterfly.
- specs.0.specNote: Doble colado. Después de completar con el espumante se revuelve con suavidad. Muchas veces se prepara sin el licor de mandarina.
- leído: 8 wedge Tangerine / Mandarin / Clementine (fresh fruit) (segment); 22.5 ml Mandarin liqueur; sin cifra Fiol Extra Dry Prosecco (top up with)
- corregido (lectura a): specs.0.specNote, "Doble colado. Después de completar con el espumante se revuelve con suavidad. Muchas veces se prepara sin el licor de mandarina.". u10, menor: falta el revuelto final La página: Top with prosecco and lightly stir
- releer en la web: no

## nice-one
- nombre: Nice One
- página: https://punchdrink.com/recipes/nice-one/
- cargado (posición desde 0):
  0. 45 ml Vermut Rosso (`sweet-vermouth`, modifier; publicado: 1.5 oz)
  1. 45 ml Jerez amontillado (`amontillado-sherry`, base; publicado: 1.5 oz)
  2. 15 ml Licor de plátano (`banana-liqueur`, modifier; publicado: 0.5 oz). Nota: La fuente pide un poco menos de esta medida
- servicio: método stir; vaso Copa cóctel (`coctel`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de naranja [{"item":"orange","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa cóctel
  2. Agrega al vaso mezclador [Vermut Rosso, Jerez amontillado, Licor de plátano]
  3. Revuelve con hielo
  4. Cuela: Copa cóctel, sin hielo
  5. Decora: Piel de naranja
- ficha: familia Martini; base wine; origen author; colecciones martini-specs, low-abv; perfil low-abv, sweet, fruity; dificultad 1; deriva de adonis
- origin.text: Dan Greenbaum, Diamond Reef, Brooklyn. Es un Adonis en partes iguales con licor de plátano.
- leído: 1.5 oz sweet vermouth, preferably Perucchi; 1.5 oz amontillado sherry, preferably Lustau Amontillado Los Arcos; 0.5 oz banana liqueur, preferably Giffard (shy 1/2 ounce)
- corregido (lectura a): collections, ["martini-specs","low-abv"]. Conjunto, menor: su receta madre, adonis, va en las dos
- releer en la web: no

## spumoni
- nombre: Spumoni
- página: https://www.diffordsguide.com/cocktails/recipe/6857/spumoni
- cargado (posición desde 0):
  0. 30 ml Bitter rojo italiano (`campari`, base; publicado: 30 ml)
  1. 45 ml Pomelo (jugo) (`grapefruit`, mixer; publicado: 45 ml). Nota: La fuente pide pomelo rojo
  2. 90 ml Tónica (`tonic`, mixer; publicado: 90 ml), completa el vaso
- servicio: método build; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Gajo de pomelo [{"item":"grapefruit","form":"wedge"}]
- pasos que arma la app:
  1. Arma en el vaso: Vaso Collins, con cubos [Bitter rojo italiano, Pomelo (jugo)]
  2. Integra con suavidad
  3. Completa el vaso [Tónica]
  4. Decora: Gajo de pomelo
- ficha: familia Highball; base bitter; origen classic; colecciones low-abv, highballs, verano; perfil low-abv, highball, bitter, citrus; dificultad 1
- origin.text: Trago de baja graduación muy popular en Japón, sobre todo en Tokio.
- specs.0.specNote: Después de completar con la tónica se revuelve un momento más.
- leído: 30 ml Strucchi Red Bitter (Campari-style liqueur); 45 ml Ruby red grapefruit; 90 ml Thomas Henry Tonic Water (chilled)
- corregido (lectura a): specs.0.specNote, "Después de completar con la tónica se revuelve un momento más.". u10, menor: falta el segundo revuelto La página: TOP with tonic water and briefly stir
- releer en la web: no
