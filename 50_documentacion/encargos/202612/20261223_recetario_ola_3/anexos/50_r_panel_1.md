# Recetas corregidas, parte 1

## 747-shot
- nombre: 747 Shot
- página: https://www.diffordsguide.com/cocktails/recipe/36449/747-shot
- cargado (posición desde 0):
  0. 15 ml Licor de café (`coffee-liqueur`, modifier; publicado: 15 ml), momento: layer
  1. 15 ml Licor de avellana (`hazelnut-liqueur`, modifier; publicado: 15 ml), momento: layer
  2. 15 ml Crema irlandesa (`irish-cream`, modifier; publicado: 15 ml), momento: layer
- servicio: método build; vaso Vaso de shot (`shot`); hielo {"serve":"none","chilledGlass":true}; garnish: Sin garnish []
- pasos que arma la app:
  1. Enfría el vaso: Vaso de shot
  2. Vierte en capas: Vaso de shot, de a una y en este orden, lento sobre el dorso de una cuchara para que no se mezclen. [Licor de café, Licor de avellana, Crema irlandesa]
- ficha: familia Shot; base liqueur; origen classic; colecciones ninguna; perfil sweet; dificultad 2; deriva de b-52
- specs.0.specNote: Los ingredientes van fríos, de refrigerador.
- leído: 15 ml Galliano Espresso Coffee liqueur; 15 ml Hazelnut liqueur; 15 ml Irish cream liqueur; método build; revolver después de completar: no
- corregido (lectura a): parentId, "b-52". b-54-shot, el mismo tipo de cambio, declara b-52
- releer en la web: no

## pendennis-club-cocktail
- nombre: Pendennis Club Cocktail
- página: https://www.diffordsguide.com/cocktails/recipe/13877/pendennis-club-cocktail
- cargado (posición desde 0):
  0. 45 ml Gin London Dry (`gin-london-dry`, base; publicado: 45 ml)
  1. 20 ml Licor de damasco (`apricot-liqueur`, modifier; publicado: 20 ml)
  2. 20 ml Vermut Dry (`dry-vermouth`, modifier; publicado: 20 ml)
- servicio: método stir; vaso Copa Nick & Nora (`nick-and-nora`); hielo {"serve":"none","chilledGlass":true}; garnish: Cereza al marrasquino dentro del trago [{"item":"cherry"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa Nick & Nora
  2. Agrega al vaso mezclador [Gin London Dry, Licor de damasco, Vermut Dry]
  3. Revuelve con hielo
  4. Cuela: Copa Nick & Nora, sin hielo
  5. Decora: Cereza al marrasquino dentro del trago
- ficha: familia Martini; base gin; origen classic; colecciones martini-specs, gin; perfil spirit-forward, fruity; dificultad 1
- origin.text: Lleva el nombre del Pendennis Club de Louisville, en Kentucky. La primera referencia que cita la fuente está en el apéndice del libro de William Boothby de 1908.
- origin.year: 1908
- leído: 45 ml Hayman's London Dry Gin; 20 ml Luxardo Apricot Albicocca Liqueur; 20 ml Strucchi Dry Vermouth; método stir; revolver después de completar: no
- corregido (lectura a): collections, ["martini-specs","gin"]. 18 de los 20 Martini de gin del catálogo van en martini-specs
- releer en la web: no

## old-maid
- nombre: Old Maid
- página: https://www.diffordsguide.com/cocktails/recipe/5084/old-maid
- cargado (posición desde 0):
  0. 3 slice Pepino (`cucumber`, texture; publicado: 3 slice), momento: muddle. Nota: Mejor sin piel
  1. 8 leaf Menta (`mint`, texture; publicado: 8 leaf)
  2. 60 ml Gin London Dry (`gin-london-dry`, base; publicado: 60 ml)
  3. 30 ml Lima (`lime`, acid; publicado: 30 ml)
  4. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 15 ml, jarabe 2:1)
- servicio: método shake; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Rodaja de pepino atravesada con una ramita de menta [{"item":"cucumber","form":"wheel"},{"item":"mint","form":"sprig"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Machaca: En el recipiente donde vas a mezclar. [Pepino]
  3. Agrega a la coctelera [Menta, Gin London Dry, Lima, Jarabe de Goma]
  4. Agita con hielo
  5. Cuela: Vaso Old Fashioned, sobre cubos
  6. Decora: Rodaja de pepino atravesada con una ramita de menta
- ficha: familia Sour; base gin; origen author; colecciones gin, sours, verano; perfil sour, citrus, herbal; dificultad 2; deriva de south-side
- origin.text: Creado por Sam Ross en Milk & Honey, Nueva York, en 2004.
- origin.year: 2004
- specs.0.specNote: Solo se machaca el pepino; la menta va entera a la coctelera. Se cuela fino.
- leído: 3 slice Cucumber (fresh); 8 leaf Mint leaves; 60 ml Hayman's London Dry Gin; 30 ml Lime juice (freshly squeezed); 15 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an OLD-FASHIONED GLASS
- corregido (lectura a): parentId, "south-side". eastside-gimlet, casi igual, declara south-side
- corregido (lectura a): specs.0.ingredients.0.role, "texture". el pepino es texture en eastside-gimlet
- corregido (lectura a): specs.0.ingredients.1.role, "texture". la menta es texture en south-side y eastside-gimlet
- releer en la web: si

## poets-dream
- nombre: Poet's Dream
- página: https://www.diffordsguide.com/cocktails/recipe/1576/poets-dream
- cargado (posición desde 0):
  0. 30 ml Gin London Dry (`gin-london-dry`, base; publicado: 30 ml)
  1. 22.5 ml Licor de hierbas con miel (`benedictine`, modifier; publicado: 22.5 ml)
  2. 30 ml Vermut Dry (`dry-vermouth`, modifier; publicado: 30 ml)
- servicio: método stir; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de limón exprimida sobre el trago [{"item":"lemon","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega al vaso mezclador [Gin London Dry, Licor de hierbas con miel, Vermut Dry]
  3. Revuelve con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Piel de limón exprimida sobre el trago
- ficha: familia Martini; base gin; origen classic; colecciones martini-specs, gin; perfil spirit-forward, herbal, sweet; dificultad 1
- origin.text: Trago de la época de la Prohibición, publicado en 1931 en Old Waldorf-Astoria Bar Days, de Albert Stevens Crockett. La fórmula original iba en partes iguales.
- origin.year: 1931
- leído: 30 ml Hayman's London Dry Gin; 22.5 ml Bénédictine D.O.M. liqueur; 30 ml Strucchi Dry Vermouth; método stir; revolver después de completar: no
- corregido (lectura a): collections, ["martini-specs","gin"]. 18 de los 20 Martini de gin del catálogo van en martini-specs
- releer en la web: no

## the-business
- nombre: The Business
- página: https://www.diffordsguide.com/cocktails/recipe/3088/the-business
- cargado (posición desde 0):
  0. 60 ml Gin London Dry (`gin-london-dry`, base; publicado: 60 ml)
  1. 30 ml Lima (`lime`, acid; publicado: 30 ml)
  2. 20 ml Jarabe de miel (3:1) (`honey-syrup`, sweetener; publicado: 20 ml). Nota: Tres partes de miel por una de agua, en peso
- servicio: método shake; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de lima exprimida sobre el trago [{"item":"lime","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega a la coctelera [Gin London Dry, Lima, Jarabe de miel (3:1)]
  3. Agita con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Piel de lima exprimida sobre el trago
- ficha: familia Sour; base gin; origen author; colecciones gin, sours; perfil sour, citrus; dificultad 1; deriva de bees-knees
- origin.text: Adaptado de una receta de Sasha Petraske en Milk & Honey, Nueva York. Es un Bee's Knees con lima en lugar de limón.
- leído: 60 ml Hayman's London Dry Gin; 30 ml Lime juice (freshly squeezed); 20 ml Honey syrup (3 parts honey to 1 water by weight); método shake; revolver después de completar: no
- corregido (lectura a): parentId, "bees-knees". la página declara el origen; lo señalan el lector de la unidad y el del conjunto La página: The Business is a riff on a classic Bee's Knees with lime juice
- releer en la web: no

## fancy-free
- nombre: Fancy Free
- página: https://www.diffordsguide.com/cocktails/recipe/738/fancy-free
- cargado (posición desde 0):
  0. 60 ml Bourbon (`bourbon`, base; publicado: 60 ml)
  1. 12.5 ml Licor marrasquino (`maraschino`, sweetener; publicado: 12.5 ml)
  2. 3 dash Amargo aromático (`angostura`, bitters; publicado: 3 dash)
  3. 2 dash Orange Bitters (`orange-bitters`, bitters; publicado: 2 dash)
- servicio: método stir; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"large-cube","chilledGlass":true}; garnish: Piel de naranja exprimida sobre el trago [{"item":"orange","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Agrega al vaso mezclador [Bourbon, Licor marrasquino, Amargo aromático, Orange Bitters]
  3. Revuelve con hielo
  4. Cuela: Vaso Old Fashioned, sobre un cubo grande
  5. Decora: Piel de naranja exprimida sobre el trago
- ficha: familia Old Fashioned; base whiskey; origen classic; colecciones whiskey; perfil spirit-forward, sweet; dificultad 1; deriva de old-fashioned
- origin.text: La referencia más antigua que cita la fuente es Cocktail Guide and Ladies' Companion, de Crosby Gaige, de 1940, donde se agitaba y se servía en copa con borde de azúcar. La versión actual es un Old Fashioned endulzado con marrasquino.
- origin.year: 1940
- leído: 60 ml Bourbon whiskey; 12.5 ml Luxardo Maraschino liqueur; 3 dash Angostura Aromatic Bitters; 2 dash Orange Bitters by Angostura; método stir; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an OLD-FASHIONED GLASS
- releer en la web: si

## lynchburg-lemonade
- nombre: Lynchburg Lemonade
- página: https://www.diffordsguide.com/cocktails/recipe/1211/lynchburg-lemonade
- cargado (posición desde 0):
  0. 40 ml Whiskey de Tennessee (`jack-daniels`, base; publicado: 40 ml)
  1. 25 ml Triple sec (`cointreau`, modifier; publicado: 25 ml)
  2. 25 ml Limón (`lemon`, acid; publicado: 25 ml)
  3. 50 ml Gaseosa de lima limón (`lemon-lime-soda`, mixer; publicado: 50 ml), completa el vaso
- servicio: método build; vaso Vaso Collins (`collins`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Rodaja de limón [{"item":"lemon","form":"wheel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Arma en el vaso: Vaso Collins, con cubos [Whiskey de Tennessee, Triple sec, Limón]
  3. Integra con suavidad
  4. Completa el vaso [Gaseosa de lima limón]
  5. Decora: Rodaja de limón
- ficha: familia Highball; base whiskey; origen classic; colecciones whiskey, highballs, verano; perfil highball, citrus, sparkling; dificultad 1
- origin.text: Adaptado de una receta creada para una destilería de whiskey de Lynchburg, Tennessee.
- specs.0.specNote: La fuente vierte todos los líquidos en el vaso frío y agrega el hielo al final.
- leído: 40 ml Tennessee whiskey; 25 ml Triple sec liqueur (40% alc./vol.); 25 ml Lemon juice (freshly squeezed); 50 ml Lemon-lime soda (Sprite/7-Up); método build; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill a COLLINS GLASS; POUR all ingredients into chilled glass
- releer en la web: si

## flying-scotsman
- nombre: Flying Scotsman
- página: https://www.diffordsguide.com/cocktails/recipe/776/flying-scotsman
- cargado (posición desde 0):
  0. 50 ml Scotch (`scotch`, base; publicado: 50 ml). Nota: Blended
  1. 45 ml Vermut Rosso (`sweet-vermouth`, modifier; publicado: 45 ml)
  2. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
  3. 2 dash Amargo aromático (`angostura`, bitters; publicado: 2 dash)
- servicio: método stir; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"large-cube","chilledGlass":true}; garnish: Piel de naranja exprimida sobre el trago [{"item":"orange","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Agrega al vaso mezclador [Scotch, Vermut Rosso, Jarabe de Goma, Amargo aromático]
  3. Revuelve con hielo
  4. Cuela: Vaso Old Fashioned, sobre un cubo grande
  5. Decora: Piel de naranja exprimida sobre el trago
- ficha: familia Manhattan; base whiskey; origen classic; colecciones whiskey; perfil spirit-forward, sweet; dificultad 1; deriva de rob-roy
- origin.text: Adaptado de The Savoy Cocktail Book, de Harry Craddock, 1930. Lleva el nombre del tren expreso entre Londres y Edimburgo, donde se dice que se servía en primera clase.
- origin.year: 1930
- leído: 50 ml Blended Scotch whisky; 45 ml Strucchi Rosso Vermouth; 5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; 2 dash Angostura Aromatic Bitters; método stir; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an old-fashioned glass
- corregido (lectura a): parentId, "rob-roy". es un Rob Roy con más vermut y algo de jarabe
- releer en la web: si

## whisky-mac
- nombre: Whisky Mac
- página: https://www.diffordsguide.com/cocktails/recipe/2086/whisky-mac
- cargado (posición desde 0):
  0. 45 ml Scotch (`scotch`, base; publicado: 45 ml). Nota: Blended
  1. 30 ml Vino de jengibre (`ginger-wine`, modifier; publicado: 30 ml)
- servicio: método stir; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"large-cube","chilledGlass":true}; garnish: Jengibre confitado en un palillo [{"item":"candied-ginger","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Agrega al vaso mezclador [Scotch, Vino de jengibre]
  3. Revuelve con hielo
  4. Cuela: Vaso Old Fashioned, sobre un cubo grande
  5. Decora: Jengibre confitado en un palillo
- ficha: familia Old Fashioned; base whiskey; origen classic; colecciones whiskey; perfil spiced, sweet, spirit-forward; dificultad 1
- origin.text: También llamado Whisky Macdonald. La leyenda lo atribuye al general Hector MacDonald, en la India, en 1899, pero la fuente duda de esa historia.
- leído: 45 ml Blended Scotch whisky; 30 ml Ginger wine; método stir; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an old-fashioned glass
- releer en la web: si

## dramble
- nombre: Dramble
- página: https://www.diffordsguide.com/cocktails/recipe/4130/dramble
- cargado (posición desde 0):
  0. 60 ml Scotch (`scotch`, base; publicado: 60 ml). Nota: Blended
  1. 30 ml Limón (`lemon`, acid; publicado: 30 ml)
  2. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 15 ml, jarabe 2:1)
  3. 10 ml Licor de mora (`blackberry-liqueur`, modifier; publicado: 10 ml), momento: float
- servicio: método build; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"crushed","chilledGlass":true}; garnish: Mora [{"item":"blackberry"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Arma en el vaso: Vaso Old Fashioned, con hielo picado [Scotch, Limón, Jarabe de Goma]
  3. Integra con suavidad
  4. Termina encima: Con cuidado, sin mezclar. [Licor de mora]
  5. Decora: Mora
- ficha: familia Sour; base whiskey; origen author; colecciones whiskey, sours; perfil sour, fruity; dificultad 1; deriva de bramble
- origin.text: Jacob Briars, destilería Aberfeldy, Escocia, 2013. Variación del Bramble de Dick Bradsell con whisky escocés.
- origin.year: 2013
- specs.0.specNote: Se revuelve con el hielo picado antes de agregar el licor de mora, que se vierte en hilo por la superficie.
- leído: 60 ml Blended Scotch whisky; 30 ml Lemon juice (freshly squeezed); 15 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; 10 ml Giffard Crème de Mûre liqueur; método build; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an old-fashioned glass
- releer en la web: si

## the-lone-ranger
- nombre: The Lone Ranger
- página: https://www.diffordsguide.com/cocktails/recipe/3287/the-lone-ranger
- cargado (posición desde 0):
  0. 45 ml Tequila (`tequila`, base; publicado: 45 ml). Nota: Blanco
  1. 22.5 ml Limón (`lemon`, acid; publicado: 22.5 ml)
  2. 22.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 15 ml, jarabe 2:1)
  3. 60 ml Espumante brut (`sparkling-wine`, mixer; publicado: 60 ml), completa el vaso. Nota: Champaña rosada, fría
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Piel de limón exprimida sobre el trago [{"item":"lemon","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Agrega a la coctelera [Tequila, Limón, Jarabe de Goma]
  3. Agita con hielo
  4. Cuela: Vaso Collins, sobre cubos
  5. Completa el vaso [Espumante brut]
  6. Decora: Piel de limón exprimida sobre el trago
- ficha: familia Champagne Cocktail; base tequila; origen author; colecciones highballs, verano; perfil fizz, citrus, sparkling; dificultad 1; deriva de french-75
- origin.text: Jeffrey Morgenthaler, Oregón, Estados Unidos, 2012.
- origin.year: 2012
- leído: 45 ml Olmeca Altos Plata tequila; 22.5 ml Lemon juice (freshly squeezed); 15 ml Sugar syrup 'rich' (2 sugar to 1 water); 60 ml Rosé champagne; método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill a COLLINS GLASS
- corregido (lectura a): family, "Champagne Cocktail". mexican-55, casi igual y también en vaso collins con hielo, es Champagne Cocktail
- corregido (lectura a): parentId, "french-75". mexican-55, casi igual, declara french-75
- releer en la web: si

## tnt
- nombre: TNT
- página: https://www.diffordsguide.com/cocktails/recipe/2205/tnt-tequila-n-tonic
- cargado (posición desde 0):
  0. 45 ml Tequila (`tequila`, base; publicado: 45 ml). Nota: Reposado
  1. 7.5 ml Lima (`lime`, acid; publicado: 7.5 ml)
  2. 120 ml Tónica (`tonic`, mixer; publicado: sin cifra), completa el vaso. Nota: La fuente no da la cantidad: se completa el vaso
- servicio: método build; vaso Vaso Collins (`collins`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Gajo de lima [{"item":"lime","form":"wedge"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Arma en el vaso: Vaso Collins, con cubos [Tequila, Lima]
  3. Integra con suavidad
  4. Completa el vaso [Tónica]
  5. Revuelve apenas: Lo justo para integrar.
  6. Decora: Gajo de lima
- ficha: familia Highball; base tequila; origen classic; colecciones highballs, verano; perfil highball, citrus, bitter, sparkling; dificultad 1
- origin.text: Adaptado de la edición revisada de 1972 de la guía de bar de Trader Vic, de Victor Bergeron. El nombre abrevia tequila y tónica en inglés.
- origin.year: 1972
- leído: 45 ml Olmeca Altos Reposado Tequila; 7.5 ml Lime juice (freshly squeezed); sin cifra Thomas Henry Tonic Water (top up with); método build; revolver después de completar: si
- corregido (lectura a): specs.0.ice.chilledGlass, true. mismo caso que the-lone-ranger La página: pide enfriar el vaso (tercera lectura de u05, hallazgo agrupado en the-lone-ranger)
- releer en la web: si

## tia-mia
- nombre: Tia Mia
- página: https://www.diffordsguide.com/cocktails/recipe/9786/tia-mia
- cargado (posición desde 0):
  0. 30 ml Mezcal (`mezcal`, base; publicado: 30 ml)
  1. 30 ml Ron (`rum`, base; publicado: 30 ml). Nota: Mezcla caribeña añejada de 6 a 10 años
  2. 15 ml Triple sec (`cointreau`, modifier; publicado: 15 ml). Nota: Curaçao seco
  3. 15 ml Jarabe de almendra (orgeat) (`orgeat`, sweetener; publicado: 15 ml). Nota: La fuente usa orgeat 2:1
  4. 22.5 ml Lima (`lime`, acid; publicado: 22.5 ml)
- servicio: método shake; vaso Vaso Old Fashioned doble (`old-fashioned-doble`); hielo {"serve":"crushed","chilledGlass":true}; garnish: Media lima exprimida, ramitas de menta, y piña y cereza en un palillo [{"item":"lime","form":"half"},{"item":"mint","form":"sprig"},{"item":"pineapple","form":"skewer"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned doble
  2. Agrega a la coctelera [Mezcal, Ron, Triple sec, Jarabe de almendra (orgeat), Lima]
  3. Agita con hielo
  4. Cuela: Vaso Old Fashioned doble, sobre hielo picado
  5. Decora: Media lima exprimida, ramitas de menta, y piña y cereza en un palillo
- ficha: familia Tiki; base mezcal; origen author; colecciones verano; perfil sour, fruity, citrus; dificultad 2; deriva de mai-tai
- origin.text: Adaptado de una receta de Ivy Mix, Nueva York, hacia 2010. Mai Tai con mezcal y ron por partes iguales.
- origin.year: 2010
- leído: 30 ml Del Maguey Vida Clásico Mezcal; 30 ml Caribbean blended rum aged 6-10 years; 15 ml Ferrand Dry Curaçao liqueur; 15 ml Orgeat (almond) sugar syrup (2:1); 22.5 ml Lime juice (freshly squeezed); método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. mismo caso que the-lone-ranger La página: pide enfriar el vaso (tercera lectura de u05, hallazgo agrupado en the-lone-ranger)
- releer en la web: si

## dead-mans-handle
- nombre: Dead Man's Handle
- página: https://www.diffordsguide.com/cocktails/recipe/10380/dead-mans-handle
- cargado (posición desde 0):
  0. 45 ml Tequila (`tequila`, base; publicado: 45 ml). Nota: Blanco
  1. 15 ml Aperitivo de naranja amargo (`aperol`, modifier; publicado: 15 ml)
  2. 15 ml Lima (`lime`, acid; publicado: 15 ml)
  3. 15 ml Jarabe de almendra (orgeat) (`orgeat`, sweetener; publicado: 15 ml). Nota: La fuente usa orgeat 2:1
- servicio: método shake; vaso Copa Hurricane (`hurricane`); hielo {"serve":"crushed","chilledGlass":true}; garnish: Sazonador de chile, lima y sal espolvoreado encima []
- pasos que arma la app:
  1. Enfría el vaso: Copa Hurricane
  2. Agrega a la coctelera [Tequila, Aperitivo de naranja amargo, Lima, Jarabe de almendra (orgeat)]
  3. Agita con hielo
  4. Cuela: Copa Hurricane, sobre hielo picado
  5. Decora: Sazonador de chile, lima y sal espolvoreado encima
- ficha: familia Daisy; base tequila; origen author; colecciones sours, verano; perfil sour, citrus, bitter; dificultad 1
- origin.text: Adaptado de una receta de Tiffany Kirk, Miss Carousel, Houston, 2019. El nombre alude al dispositivo de seguridad de trenes y máquinas.
- origin.year: 2019
- specs.0.specNote: La fuente nombra una copa poco grande, de forma parecida a la Hurricane.
- leído: 45 ml Olmeca Altos Plata tequila; 15 ml Aperitivo Luxardo (Aperol-style liqueur); 15 ml Lime juice (freshly squeezed); 15 ml Orgeat (almond) sugar syrup (2:1); método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. mismo caso que the-lone-ranger La página: pide enfriar el vaso (tercera lectura de u05, hallazgo agrupado en the-lone-ranger)
- releer en la web: si

## east-india-no-3
- nombre: East India No. 3
- página: https://www.diffordsguide.com/cocktails/recipe/37803/east-india-no-3
- cargado (posición desde 0):
  0. 45 ml Coñac (`cognac`, base; publicado: 45 ml). Nota: VSOP
  1. 5 ml Ron jamaicano (`rum-jamaican`, modifier; publicado: 5 ml)
  2. 15 ml Triple sec (`cointreau`, modifier; publicado: 15 ml). Nota: La fuente pide curaçao seco
  3. 15 ml Piña (`pineapple`, mixer; publicado: 15 ml)
  4. 1 dash Amargo aromático (`angostura`, bitters; publicado: 1 dash)
- servicio: método shake; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de limón exprimida y descartada, y cereza al marrasquino en un palillo [{"item":"lemon","form":"peel"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega a la coctelera [Coñac, Ron jamaicano, Triple sec, Piña, Amargo aromático]
  3. Agita con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Piel de limón exprimida y descartada, y cereza al marrasquino en un palillo
- ficha: familia Daisy; base brandy; origen classic; colecciones sours; perfil spirit-forward, fruity, citrus; dificultad 1
- origin.text: Adaptado de la tercera de las cuatro recetas East India que Victor Bergeron publicó en 1972 en su guía de bar revisada. La fuente solo conoce una versión anterior con ron, de 1939.
- origin.year: 1972
- leído: 45 ml V.S.O.P Cognac (brandy); 5 ml Crossfire Hurricane Jamaican Rum; 15 ml Ferrand Dry Curaçao liqueur; 15 ml Pineapple juice; 1 dash Angostura Aromatic Bitters; método shake; revolver después de completar: no
- corregido (lectura a): origin.text, "Adaptado de la tercera de las cuatro recetas East India que Victor Bergeron publicó en 1972 en su guía de bar revisada. La fuente solo conoce una versión anterior con ron, de 1939.". lo cargado negaba la versión de 1939 que la página exceptúa La página: Apart from the 'East India House' (1939), this is the first published use of rum
- releer en la web: no

## brandy-old-fashioned
- nombre: Brandy Old Fashioned
- página: https://www.diffordsguide.com/cocktails/recipe/5101/brandy-old-fashioned-wisconsin-style
- cargado (posición desde 0):
  0. 1 wedge Naranja (`orange`, modifier; publicado: 1 wedge), momento: muddle. Nota: Fruta fresca, no jugo
  1. 1 unit Cereza al marrasquino (`maraschino-cherry`, modifier; publicado: 1 unit), momento: muddle. Nota: De frasco, en almíbar
  2. 5 ml Jarabe de azúcar demerara (`demerara-syrup`, sweetener; publicado: 5 ml), momento: muddle. Nota: Dos partes de azúcar demerara, mascabado o morena por una de agua
  3. 2 dash Amargo aromático (`angostura`, bitters; publicado: 2 dash), momento: muddle
  4. 60 ml Coñac (`cognac`, base; publicado: 60 ml). Nota: VSOP; en Wisconsin se usa brandy estadounidense
- servicio: método build; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"crushed","chilledGlass":true}; garnish: Rodaja de naranja y cereza al marrasquino en un palillo [{"item":"orange","form":"wheel"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Machaca: En el vaso (Vaso Old Fashioned). [Naranja, Cereza al marrasquino, Jarabe de azúcar demerara, Amargo aromático]
  3. Arma en el vaso: Vaso Old Fashioned, con hielo picado [Coñac]
  4. Decora: Rodaja de naranja y cereza al marrasquino en un palillo
- ficha: familia Old Fashioned; base brandy; origen riff; colecciones ninguna; perfil spirit-forward, fruity, sweet; dificultad 1; deriva de old-fashioned
- origin.text: Versión del Old Fashioned popular en Wisconsin, Estados Unidos, donde es el trago del estado y suele completarse con una gaseosa.
- specs.0.specNote: La naranja, la cereza, el jarabe y el amargo se machacan en el vaso; después van el brandy y el hielo picado.
- leído: 1 wedge Orange (fresh); 1 unit Maraschino cherry (from jar in syrup); 5 ml Demerara/Muscovado/brown sugar syrup (2 sugar to 1 water); 2 dash Angostura Aromatic Bitters; 60 ml V.S.O.P Cognac (brandy); método build; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. la página pide enfriar el vaso La página: Select and pre-chill an OLD-FASHIONED GLASS
- releer en la web: si

## papa-ghirardelli
- nombre: Papa Ghirardelli
- página: https://www.diffordsguide.com/cocktails/recipe/3004/papa-ghirardelli
- cargado (posición desde 0):
  0. 45 ml Pisco (`pisco`, base; publicado: 45 ml)
  1. 15 ml Bitter rojo italiano (`campari`, modifier; publicado: 15 ml)
  2. 22.5 ml Vermut Rosso (`sweet-vermouth`, modifier; publicado: 22.5 ml)
  3. 15 ml Licor de hierbas con miel (`benedictine`, modifier; publicado: 15 ml)
  4. 15 ml Limón (`lemon`, acid; publicado: 15 ml)
  5. 30 ml Soda (`soda`, mixer; publicado: 30 ml), completa el vaso
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Rodaja de naranja [{"item":"orange","form":"wheel"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Pisco, Bitter rojo italiano, Vermut Rosso, Licor de hierbas con miel, Limón]
  2. Agita con hielo
  3. Cuela: Vaso Collins, sobre cubos
  4. Completa el vaso [Soda]
  5. Decora: Rodaja de naranja
- ficha: familia Collins; base pisco; origen classic; colecciones pisco, highballs; perfil highball, bitter, herbal, citrus, sparkling; dificultad 1
- origin.text: Adaptado del trago oficial de la San Francisco Cocktail Week de 2010. Lleva el nombre de Domingo Ghirardelli, confitero italiano que trabajó en Perú antes de instalarse en San Francisco.
- origin.year: 2010
- leído: 45 ml Pisco; 15 ml Strucchi Red Bitter (Campari-style liqueur); 22.5 ml Strucchi Rosso Vermouth; 15 ml Bénédictine D.O.M. liqueur; 15 ml Lemon juice (freshly squeezed); 30 ml Thomas Henry Soda Water; método shake; revolver después de completar: no
- corregido (lectura a): profile, ["highball","bitter","herbal","citrus","sparkling"]. 17 de 19 Collins llevan highball
- releer en la web: no

## batida-de-banana
- nombre: Batida de Banana
- página: https://www.diffordsguide.com/cocktails/recipe/2280/batida-de-banana
- cargado (posición desde 0):
  0. 60 ml Cachaça (`cachaca`, base; publicado: 60 ml). Nota: Sin envejecer
  1. 1 unit Plátano (`banana`, texture; publicado: 1 unit). Nota: Pelado y bien maduro
  2. 30 ml Leche condensada (`condensed-milk`, sweetener; publicado: 30 ml)
- servicio: método blend; vaso Vaso Collins (`collins`); hielo {"serve":"none","chilledGlass":true}; garnish: Trozo de plátano en el borde [{"item":"fruit"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Agrega a la licuadora [Cachaça, Plátano, Leche condensada]
  3. Licúa con hielo
  4. Sirve: Vaso Collins
  5. Decora: Trozo de plátano en el borde
- ficha: familia Tiki; base cachaca; origen classic; colecciones verano; perfil sweet, fruity; dificultad 1
- origin.text: La batida es un trago tradicional de Brasil; su nombre alude a que se bate.
- specs.0.specNote: Se licúa con una medida de 6 oz (unos 180 ml) de hielo triturado y se sirve con pajilla.
- leído: 60 ml Cachaça (unaged); 1 unit Banana (preferably overripe); 30 ml Condensed milk; método blend; revolver después de completar: no
- corregido (lectura a): family, "Tiki". batida-de-coco es Tiki
- corregido (lectura a): specs.0.ingredients.1.role, "texture". el plátano es texture en banana-daiquiri
- releer en la web: si

## pearl-button
- nombre: Pearl Button
- página: https://www.diffordsguide.com/cocktails/recipe/3615/pearl-button
- cargado (posición desde 0):
  0. 50 ml Cachaça (`cachaca`, base; publicado: 50 ml). Nota: Sin envejecer
  1. 20 ml Vino aperitivo blanco (quinquina) (`lillet-blanc`, modifier; publicado: 20 ml)
  2. 15 ml Lima (`lime`, acid; publicado: 15 ml)
  3. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
  4. 50 ml Gaseosa de lima limón (`lemon-lime-soda`, mixer; publicado: 50 ml), completa el vaso. Nota: La fuente pide limonada con gas al estilo inglés
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes"}; garnish: Media rodaja de pomelo [{"item":"grapefruit","form":"half-wheel"}]
- pasos que arma la app:
  1. Agrega a la coctelera [Cachaça, Vino aperitivo blanco (quinquina), Lima, Jarabe de Goma]
  2. Agita con hielo
  3. Cuela: Vaso Collins, sobre cubos
  4. Completa el vaso [Gaseosa de lima limón]
  5. Decora: Media rodaja de pomelo
- ficha: familia Collins; base cachaca; origen author; colecciones highballs, verano; perfil highball, citrus, fruity, sparkling; dificultad 1
- origin.text: Adaptado de una receta de John Deragon, PDT, Nueva York, 2013. La original se completa con una gaseosa italiana de limón.
- origin.year: 2013
- leído: 50 ml Cachaça (unaged); 20 ml Light white aromatised wine (e.g. Lillet Blanc); 15 ml Lime juice (freshly squeezed); 5 ml Sugar syrup 'rich' (2 sugar to 1 water) 65.0°Brix; 50 ml Lemonade (English-style); método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ingredients.4.published, {"amount":50,"unit":"ml"}. la página sí da la cantidad; la primera lectura la dio por ausente La página: 50 ml, Lemonade (English-style)
- corregido (lectura a): specs.0.ingredients.4.amount, 50. cantidad nominal reemplazada por la publicada La página: 50 ml, Lemonade (English-style)
- corregido (lectura a): specs.0.ingredients.4.note, "La fuente pide limonada con gas al estilo inglés". la nota decía que la fuente no da la cantidad La página: 50 ml, Lemonade (English-style)
- corregido (lectura a): profile, ["highball","citrus","fruity","sparkling"]. 17 de 19 Collins llevan highball
- releer en la web: si

## italian-coffee
- nombre: Italian Coffee
- página: https://www.diffordsguide.com/cocktails/recipe/11940/italian-coffee
- cargado (posición desde 0):
  0. 30 ml Licor de café (`coffee-liqueur`, base; publicado: 30 ml)
  1. 80 ml Café de filtro (`filter-coffee`, mixer; publicado: 80 ml), completa el vaso. Nota: Caliente
  2. 15 ml Crema de leche (`cream`, texture; publicado: 15 ml), momento: float. Nota: Tibia y batida o agitada
- servicio: método build; vaso Copa Irish Coffee (`irish-coffee`); hielo {"serve":"none","warmGlass":true}; garnish: Piel de naranja exprimida sobre el trago y descartada, y nuez moscada rallada [{"item":"orange","form":"peel"},{"item":"nutmeg","form":"grated"}]
- pasos que arma la app:
  1. Precalienta el vaso: Copa Irish Coffee, con agua caliente que después se descarta.
  2. Arma en el vaso: Copa Irish Coffee [Licor de café]
  3. Completa el vaso [Café de filtro]
  4. Termina encima: Con cuidado, sin mezclar. [Crema de leche]
  5. Decora: Piel de naranja exprimida sobre el trago y descartada, y nuez moscada rallada
- ficha: familia Café; base liqueur; origen classic; colecciones low-abv; perfil sweet, low-abv; dificultad 2; deriva de irish-coffee
- specs.0.specNote: Se sirve caliente.
- leído: 30 ml Galliano Espresso coffee liqueur; 80 ml Filter coffee (hot); 15 ml Double cream / heavy cream; método build; revolver después de completar: no
- corregido (lectura a): collections, ["low-abv"]. 93 de 93 recetas con ese perfil llevan la colección
- corregido (lectura a): parentId, "irish-coffee". keoke-coffee y mexican-coffee declaran irish-coffee
- corregido (lectura a): specs.0.ingredients.0.role, "base". es el único alcohol del trago
- releer en la web: si

## cafe-gates
- nombre: Café Gates
- página: https://www.diffordsguide.com/cocktails/recipe/353/cafe-gates
- cargado (posición desde 0):
  0. 22.5 ml Licor de naranja con coñac (`orange-cognac-liqueur`, modifier; publicado: 22.5 ml)
  1. 22.5 ml Licor de café (`coffee-liqueur`, modifier; publicado: 22.5 ml)
  2. 22.5 ml Crema de cacao oscura (`creme-de-cacao-dark`, modifier; publicado: 22.5 ml)
  3. 90 ml Café de filtro (`filter-coffee`, mixer; publicado: sin cifra), completa el vaso. Nota: Caliente, hasta completar. La fuente no da la cantidad
  4. 22.5 ml Crema de leche (`cream`, texture; publicado: 22.5 ml), momento: float. Nota: Se vierte sobre el dorso de una cuchara
- servicio: método build; vaso Copa Irish Coffee (`irish-coffee`); hielo {"serve":"none"}; garnish: Granos de café [{"item":"coffee-beans"}]
- pasos que arma la app:
  1. Arma en el vaso: Copa Irish Coffee [Licor de naranja con coñac, Licor de café, Crema de cacao oscura]
  2. Integra con suavidad
  3. Completa el vaso [Café de filtro]
  4. Termina encima: Con cuidado, sin mezclar. [Crema de leche]
  5. Decora: Granos de café
- ficha: familia Café; base liqueur; origen classic; colecciones ninguna; perfil sweet, fruity; dificultad 2; deriva de irish-coffee
- specs.0.specNote: Se sirve caliente.
- leído: 22.5 ml Grand Marnier or other cognac orange liqueur; 22.5 ml Galliano Espresso Coffee liqueur; 22.5 ml Tempus Fugit Brown Crème de Cacao à la Vanille Liqueur; sin cifra Filter coffee (hot); 22.5 ml Whipping cream; método build; revolver después de completar: no
- corregido (lectura a): parentId, "irish-coffee". keoke-coffee, con los mismos licores, declara irish-coffee
- releer en la web: no

## moonwalk-cocktail
- nombre: Moonwalk Cocktail
- página: https://www.diffordsguide.com/cocktails/recipe/3293/moonwalk-cocktail
- cargado (posición desde 0):
  0. 1 cube Azúcar (`sugar`, sweetener; publicado: 1 cube)
  1. 3 dash Amargo de pomelo (`grapefruit-bitters`, bitters; publicado: 3 dash). Nota: Sobre el terrón
  2. 2 dash Agua de azahar (`orange-flower-water`, modifier; publicado: 2 dash). Nota: Sobre el terrón
  3. 25 ml Licor de naranja con coñac (`orange-cognac-liqueur`, modifier; publicado: 25 ml)
  4. 90 ml Espumante brut (`sparkling-wine`, base; publicado: 90 ml), completa el vaso
- servicio: método build; vaso Copa flauta (`flauta`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de naranja, exprimida sobre el trago y descartada, y cuarto de rodaja de naranja en el borde [{"item":"orange","form":"peel"},{"item":"orange","form":"quarter-wheel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa flauta
  2. Arma en el vaso: Copa flauta [Azúcar, Amargo de pomelo, Agua de azahar, Licor de naranja con coñac]
  3. Integra con suavidad
  4. Completa el vaso [Espumante brut]
  5. Decora: Piel de naranja, exprimida sobre el trago y descartada, y cuarto de rodaja de naranja en el borde
- ficha: familia Champagne Cocktail; base wine; origen classic; colecciones ninguna; perfil citrus, sweet, sparkling; dificultad 1
- origin.text: Joe Gilmore lo creó en 1969 en el American Bar del hotel Savoy, en Londres, para conmemorar la llegada del Apolo 11 a la Luna.
- origin.year: 1969
- specs.0.specNote: No se revuelve: el terrón de azúcar queda entero en el fondo, empapado con el amargo y el agua de azahar.
- leído: 1 cube Sugar cube; 3 dash Bob's Grapefruit Bitters; 2 dash Orange flower/blossom water; 25 ml Grand Marnier or other cognac orange liqueur; 90 ml Brut champagne/sparkling wine; método build; revolver después de completar: no
- corregido (lectura a): specs.0.specNote, "No se revuelve: el terrón de azúcar queda entero en el fondo, empapado con el amargo y el agua de azahar.". la app agrega «Integra con suavidad» en todo trago armado en el vaso; la nota lo corrige La página: DROP sugar cube into glass and soak; sin instrucción de revolver
- releer en la web: no

## prince-of-wales
- nombre: Prince of Wales
- página: https://www.diffordsguide.com/cocktails/recipe/3111/prince-of-wales
- cargado (posición desde 0):
  0. 1 unit Piña (trozos) (`pineapple-chunks`, modifier; publicado: 1 unit), momento: muddle. Nota: Un cubo de piña fresca
  1. 45 ml Rye Whiskey (`rye`, base; publicado: 45 ml). Nota: De 50% de alcohol
  2. 5 ml Piña (`pineapple`, mixer; publicado: 5 ml)
  3. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
  4. 2.5 ml Licor marrasquino (`maraschino`, modifier; publicado: 2.5 ml)
  5. 1 dash Amargo aromático (`angostura`, bitters; publicado: 1 dash)
  6. 30 ml Espumante brut (`sparkling-wine`, mixer; publicado: 30 ml), completa el vaso. Nota: Frío
- servicio: método shake; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Cubo de piña y cereza al marrasquino en un palillo [{"item":"pineapple","form":"skewer"},{"item":"cherry","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Machaca: En el recipiente donde vas a mezclar. [Piña (trozos)]
  3. Agrega a la coctelera [Rye Whiskey, Piña, Jarabe de Goma, Licor marrasquino, Amargo aromático]
  4. Agita con hielo
  5. Cuela: Copa coupé, sin hielo
  6. Completa el vaso [Espumante brut]
  7. Decora: Cubo de piña y cereza al marrasquino en un palillo
- ficha: familia Champagne Cocktail; base whiskey; origen classic; colecciones whiskey; perfil spirit-forward, fruity, sparkling; dificultad 2
- origin.text: Se atribuye al príncipe de Gales que después fue el rey Eduardo VII, y se cree que surgió de su viaje a Norteamérica en 1860. La receta figura en una biografía anónima suya de 1901.
- leído: 1 unit Pineapple (fresh); 45 ml Straight rye whiskey (100 proof); 5 ml Pineapple juice; 5 ml Sugar syrup 'rich' (2 sugar to 1 water); 2.5 ml Luxardo Maraschino liqueur; 1 dash Angostura Aromatic Bitters; 30 ml Brut champagne/sparkling wine (chilled); método shake; revolver después de completar: no
- corregido (lectura b): lines.0.unit, "unit". las dos lecturas dicen un cubo de piña; en el catálogo cube es el terrón de azúcar y los trozos de piña van en unit La página: 1 cube, Pineapple (fresh)
- releer en la web: si

## venetian-spritz
- nombre: Venetian Spritz
- página: https://www.diffordsguide.com/cocktails/recipe/1861/spritz-al-bitter-spritz-veneziano
- cargado (posición desde 0):
  0. 60 ml Espumante brut (`sparkling-wine`, base; publicado: 60 ml), completa el vaso. Nota: Prosecco extra dry
  1. 40 ml Bitter rojo italiano (`campari`, modifier; publicado: 40 ml)
  2. 20 ml Soda (`soda`, mixer; publicado: 20 ml), completa el vaso
- servicio: método build; vaso Vaso Old Fashioned (`old-fashioned`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Piel de naranja, exprimida sobre el trago y descartada, y aceituna verde en un palillo [{"item":"orange","form":"peel"},{"item":"olive","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Old Fashioned
  2. Arma en el vaso: Vaso Old Fashioned, con cubos [Bitter rojo italiano]
  3. Completa el vaso [Espumante brut, Soda]
  4. Revuelve apenas: Lo justo para integrar.
  5. Decora: Piel de naranja, exprimida sobre el trago y descartada, y aceituna verde en un palillo
- ficha: familia Highball; base bitter; origen classic; colecciones highballs, low-abv, verano; perfil bitter, dry, low-abv, sparkling; dificultad 1; deriva de spritz
- leído: 60 ml Fiol Extra Dry Prosecco; 40 ml Strucchi Red Bitter (Campari-style liqueur); 20 ml Thomas Henry Soda Water; método build; revolver después de completar: si
- corregido (lectura a): specs.0.ice.chilledGlass, true. reemplaza al hallazgo sobre la nota La página: pide elegir y enfriar antes un vaso old-fashioned
- corregido (lectura a): collections, ["highballs","low-abv","verano"]. regla escrita: la familia Highball va en highballs
- corregido (lectura a): baseSpirit, "bitter". spritz y cynar-spritz tienen base bitter
- corregido (lectura a): parentId, "spritz". cynar-spritz y limoncello-spritz declaran spritz
- releer en la web: si

## millionaires-martini
- nombre: Millionaire's Martini
- página: https://www.diffordsguide.com/cocktails/recipe/4706/millionaires-martini
- cargado (posición desde 0):
  0. 40 ml Gin London Dry (`gin-london-dry`, base; publicado: 40 ml)
  1. 40 ml Vermut Dry (`dry-vermouth`, modifier; publicado: 40 ml)
  2. 20 ml Espumante brut (`sparkling-wine`, mixer; publicado: 20 ml), completa el vaso
- servicio: método stir; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Piel de limón, exprimida sobre el trago [{"item":"lemon","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega al vaso mezclador [Gin London Dry, Vermut Dry]
  3. Revuelve con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Completa el vaso [Espumante brut]
  6. Decora: Piel de limón, exprimida sobre el trago
- ficha: familia Martini; base gin; origen classic; colecciones martini-specs, gin; perfil spirit-forward, dry, sparkling; dificultad 1
- origin.text: La fuente lo describe como un trago de la época de la ley seca, que le presentó el equipo de una destilería de Londres.
- leído: 40 ml Hayman's London Dry Gin; 40 ml Strucchi Dry Vermouth; 20 ml Brut champagne/sparkling wine; método stir; revolver después de completar: no
- corregido (lectura a): collections, ["martini-specs","gin"]. 18 de los 20 Martini de gin del catálogo van en martini-specs
- releer en la web: no

## ginger-snap
- nombre: Ginger Snap
- página: https://www.diffordsguide.com/cocktails/recipe/4347/ginger-snap-fino-sherry-and-ginger-ale
- cargado (posición desde 0):
  0. 60 ml Jerez fino (`fino-sherry`, base; publicado: 60 ml)
  1. 110 ml Ginger Ale (`ginger-ale`, mixer; publicado: 110 ml), completa el vaso
- servicio: método build; vaso Vaso Collins (`collins`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Espiral de piel de limón [{"item":"lemon","form":"peel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Arma en el vaso: Vaso Collins, con cubos [Jerez fino]
  3. Completa el vaso [Ginger Ale]
  4. Revuelve apenas: Lo justo para integrar.
  5. Decora: Espiral de piel de limón
- ficha: familia Highball; base wine; origen author; colecciones highballs, low-abv, verano; perfil highball, low-abv, sparkling, spiced; dificultad 1
- origin.text: Adaptado de una receta de Tony Conigliaro de 2017.
- origin.year: 2017
- leído: 60 ml Lustau Jarana Fino Sherry; 110 ml Thomas Henry Ginger Ale; método build; revolver después de completar: si
- corregido (lectura a): specs.0.ice.chilledGlass, true. mismo caso que enzo La página: pide enfriar el vaso (tercera lectura de u10, hallazgo agrupado en enzo)
- releer en la web: si

## east-indian
- nombre: East Indian
- página: https://www.diffordsguide.com/cocktails/recipe/688/east-indian
- cargado (posición desde 0):
  0. 45 ml Jerez fino (`fino-sherry`, base; publicado: 45 ml)
  1. 45 ml Vermut Dry (`dry-vermouth`, base; publicado: 45 ml)
  2. 7.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 5 ml, jarabe 2:1)
  3. 2 dash Orange Bitters (`orange-bitters`, bitters; publicado: 2 dash)
- servicio: método stir; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Aceitunas verdes en un palillo [{"item":"olive","form":"skewer"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega al vaso mezclador [Jerez fino, Vermut Dry, Jarabe de Goma, Orange Bitters]
  3. Revuelve con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Aceitunas verdes en un palillo
- ficha: familia Martini; base wine; origen classic; colecciones martini-specs, low-abv; perfil low-abv, dry, herbal; dificultad 1
- leído: 45 ml Lustau Jarana Fino Sherry; 45 ml Strucchi Dry Vermouth; 5 ml Sugar syrup 'rich' (2 sugar to 1 water); 2 dash Orange Bitters by Angostura; método stir; revolver después de completar: no
- corregido (lectura a): collections, ["martini-specs","low-abv"]. los Martini de base vino del catálogo van en martini-specs
- releer en la web: no

## greenbriar
- nombre: Greenbriar
- página: https://www.diffordsguide.com/cocktails/recipe/7706/greenbriar
- cargado (posición desde 0):
  0. 60 ml Jerez oloroso (`oloroso-sherry`, base; publicado: 60 ml)
  1. 30 ml Vermut Dry (`dry-vermouth`, modifier; publicado: 30 ml)
  2. 1 dash Amargo de durazno (`peach-bitters`, bitters; publicado: 1 dash)
- servicio: método shake; vaso Copa coupé (`coupe`); hielo {"serve":"none","chilledGlass":true}; garnish: Ramitas de menta [{"item":"mint","form":"sprig"}]
- pasos que arma la app:
  1. Enfría el vaso: Copa coupé
  2. Agrega a la coctelera [Jerez oloroso, Vermut Dry, Amargo de durazno]
  3. Agita con hielo
  4. Cuela: Copa coupé, sin hielo
  5. Decora: Ramitas de menta
- ficha: familia Martini; base wine; origen classic; colecciones martini-specs, low-abv; perfil low-abv, dry, herbal; dificultad 1
- origin.text: Publicado por Harry McElhone en Barflies and Cocktails (1927). El nombre podría aludir al hotel Greenbrier, en Virginia Occidental, aunque no está confirmado.
- origin.year: 1927
- leído: 60 ml Lustau Oloroso Don Nuño Sherry; 30 ml Strucchi Dry Vermouth; 1 dash Fee Brothers Peach Bitters; método shake; revolver después de completar: no
- corregido (lectura a): collections, ["martini-specs","low-abv"]. los Martini de base vino del catálogo van en martini-specs
- releer en la web: no

## astral-plane
- nombre: Astral Plane
- página: https://www.diffordsguide.com/cocktails/recipe/5444/astral-plane
- cargado (posición desde 0):
  0. 30 ml Oporto blanco (`white-port`, base; publicado: 30 ml)
  1. 20 ml Licor de genciana (`gentian-liqueur`, modifier; publicado: 20 ml)
  2. 25 ml Limón (`lemon`, acid; publicado: 25 ml)
  3. 17.5 ml Jarabe de Goma (`simple-syrup`, sweetener; publicado: 12.5 ml, jarabe 2:1)
  4. 2 dash Amargo criollo (`peychauds`, bitters; publicado: 2 dash)
  5. 60 ml Soda (`soda`, mixer; publicado: 60 ml), completa el vaso
- servicio: método shake; vaso Vaso Collins (`collins`); hielo {"serve":"cubes","chilledGlass":true}; garnish: Rodaja de pomelo [{"item":"grapefruit","form":"wheel"}]
- pasos que arma la app:
  1. Enfría el vaso: Vaso Collins
  2. Agrega a la coctelera [Oporto blanco, Licor de genciana, Limón, Jarabe de Goma, Amargo criollo]
  3. Agita con hielo
  4. Cuela: Vaso Collins, sobre cubos
  5. Completa el vaso [Soda]
  6. Decora: Rodaja de pomelo
- ficha: familia Collins; base wine; origen author; colecciones highballs, low-abv, verano; perfil highball, low-abv, bitter, citrus, sparkling; dificultad 1
- origin.text: Adaptado de una receta de Tyson Buhler, Death & Company, Nueva York.
- specs.0.specNote: La fuente vierte la soda al mismo tiempo que cuela la mezcla.
- leído: 30 ml Cockburn's White Heights Port; 20 ml Tempus Fugit Gentiane du Sommet; 25 ml Lemon juice (freshly squeezed); 12.5 ml Sugar syrup 'rich' (2 sugar to 1 water); 2 dash Peychaud's or other Creole-style bitters; 60 ml Thomas Henry Soda Water; método shake; revolver después de completar: no
- corregido (lectura a): specs.0.ice.chilledGlass, true. mismo caso que enzo La página: pide enfriar el vaso (tercera lectura de u10, hallazgo agrupado en enzo)
- releer en la web: si
