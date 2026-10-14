# T1: inventario de objetivos

## Lista (a): cruce de la lista IBA vigente contra el catálogo

Salida literal de `node <EXPEDIENTE>/anexos/50_sonda_cruce_catalogo.mjs <EXPEDIENTE>/anexos/50_t1_nombres_iba.txt`:

```text
Alexander | no | 
Americano | sí | americano
Angel Face | no | 
Aviation | no | 
Bee’s Knees | sí | bees-knees
Bellini | sí | bellini
Between the Sheets | no | 
Black Russian | sí | black-russian
Bloody Mary | no | 
Boulevardier | sí | boulevardier
Bramble | no | 
Brandy Crusta | no | 
Caipirinha | no | 
Canchanchara | sí | canchanchara
Cardinale | sí | el-cardinale
Casino | no | 
Champagne Cocktail | no | 
Chartreuse Swizzle | no | 
Clover Club | no | 
Corpse Reviver #2 | sí | corpse-reviver-2
Cosmopolitan | no | 
Cuba Libre | sí | cuba-libre
Daiquiri | sí | daiquiri
Dark ‘N’ Stormy | sí | dark-n-stormy
Don's Special Daiquiri | no | 
Dry Martini | sí | dry-martini
Espresso Martini | no | 
Fernandito | no | 
French 75 | sí | french-75
French Connection | no | 
French Martini | no | 
Garibaldi | sí | garibaldi
Gin Basil Smash | no | 
Gin Fizz | sí | gin-fizz
Grand Margarita | no | 
Grasshopper | no | 
Hanky Panky | no | 
Hemingway Special | no | 
Horse’s Neck | no | 
IBA Tiki | no | 
Illegal | no | 
Irish Coffee | no | 
John Collins | no | 
Jungle Bird | no | 
Kir | revisar | kir-royale
Last Word | no | 
Lemon Drop Martini | sí | lemon-drop-martini
Long Island Iced Tea | no | 
Mai-Tai | no | 
Manhattan | sí | manhattan
Margarita | sí | margarita
Martinez | no | 
Mary Pickford | no | 
Mimosa | sí | mimosa
Mint Julep | sí | mint-julep
Missionary's Downfall | no | 
Mojito | sí | mojito
Monkey Gland | no | 
Moscow Mule | sí | moscow-mule
Naked and Famous | no | 
Negroni | sí | negroni
New York Sour | no | 
Old Cuban | no | 
Old Fashioned | sí | old-fashioned
Paloma | no | 
Paper Plane | sí | paper-plane
Paradise | no | 
Penicillin | no | 
Pina Colada | sí | pina-colada
Pisco Punch | no | 
Pisco Sour | sí | pisco-sour
Planters Punch | no | 
Porn Star Martini | no | 
Porto Flip | no | 
Rabo de Galo | no | 
Ramos Fizz | no | 
Remember the Maine | no | 
Russian Spring Punch | no | 
Rusty Nail | no | 
Sazerac | no | 
Sea Breeze | no | 
Sex on the Beach | no | 
Sherry Cobbler | no | 
Sidecar | sí | sidecar
Singapore Sling | no | 
South Side | sí | south-side
Spicy Fifty | no | 
Spritz | no | 
Stinger | no | 
Suffering Bastard | no | 
Tequila Sunrise | no | 
Three Dots and a Dash | no | 
Tipperary | no | 
Tommy's Margarita | no | 
Trinidad Sour | no | 
Tuxedo | no | 
Ve.N.To | no | 
Vesper | sí | vesper
Vieux Carré | no | 
Whiskey Sour | sí | whiskey-sour
White Lady | sí | white-lady
Zombie | no | 
nombres=102 si=32 revisar=1 no=69
```

Pasan a T2 los 69 "no". El único "revisar" (Kir → kir-royale) va a dudas.

## Lista (b): clásicos y riffs de Difford's Guide o Punch

Salida de la sonda de cruce sobre los 58 nombres de (b): `nombres=58 si=0 revisar=0 no=58` (ningún descarte).

Razón de inclusión: clásico (anterior a 1990) o moderno clásico reconocido, con ficha en Difford's Guide y/o Punch. La URL con spec completa la confirma y la devuelve el subagente de T2 (ver decisión autónoma en el log); un nombre sin spec verificada queda fuera con su razón.

| Grupo | Nombres (b) |
|---|---|
| F1 Negroni y aperitivos amargos | White Negroni · Kingston Negroni · Mezcal Negroni · Contessa · Unusual Negroni · Bicicletta · Cynar Spritz |
| F2 Martini y estilos con vermut | Gibson · Dirty Martini · Alaska · Bijou · Astoria · Marguerite · Bamboo · Adonis |
| F3 stirred de whiskey o brandy | Brooklyn · Red Hook · Greenpoint · Toronto · Improved Whiskey Cocktail · Oaxaca Old Fashioned · Bobby Burns · Monte Carlo · De La Louisiane · Fanciulli |
| F4 sours y daisies | Jack Rose · Ward Eight · Pink Lady · Final Ward · Amaretto Sour |
| F5 highballs, collins y fizz | Silver Fizz · Morning Glory Fizz · Batanga · Greyhound · Salty Dog · Bloody Maria |
| F6 mules y bucks | Mexican Mule · Kentucky Mule · Gin Buck · Mamie Taylor · Foghorn |
| F7 juleps, smashes y cobblers | Whiskey Smash · Georgia Mint Julep · Prescription Julep · Brandy Smash · Whiskey Cobbler · Port Cobbler |
| F8 tiki y ron | Navy Grog · Painkiller · Hurricane · Queen's Park Swizzle · Saturn · Fog Cutter |
| F9 champagne, flips, digestivos y café | Seelbach · Airmail · Godfather · White Russian · Carajillo |

## Lista (c): búsqueda dirigida (asignada a F9)

Gin Giuseppe · Honey Daniel's · Shogun Dry · Cognac Amaro Sour · Amaro Stinger · Cynar Old Fashioned (cruce: `nombres=6 si=0 revisar=0 no=6`).

## Reparto de (a) por grupo

| Grupo | Objetivos (a) |
|---|---|
| F1 | Fernandito · Rabo de Galo · Spritz |
| F2 | Angel Face · French Martini · Hanky Panky · Martinez · Tuxedo |
| F3 | Remember the Maine · Rusty Nail · Sazerac · Tipperary · Vieux Carré |
| F4 | Aviation · Between the Sheets · Bramble · Brandy Crusta · Caipirinha · Casino · Clover Club · Cosmopolitan · Grand Margarita · Hemingway Special · Illegal · Last Word · Mary Pickford · Monkey Gland · Naked and Famous · New York Sour · Paradise · Penicillin · Porn Star Martini · Spicy Fifty · Tommy's Margarita · Trinidad Sour · Ve.N.To |
| F5 | Bloody Mary · John Collins · Long Island Iced Tea · Paloma · Ramos Fizz · Sea Breeze · Sex on the Beach · Singapore Sling · Tequila Sunrise |
| F6 | Horse’s Neck · Suffering Bastard |
| F7 | Gin Basil Smash · Sherry Cobbler |
| F8 | Chartreuse Swizzle · Don's Special Daiquiri · IBA Tiki · Jungle Bird · Mai-Tai · Missionary's Downfall · Pisco Punch · Planters Punch · Three Dots and a Dash · Zombie |
| F9 | Alexander · Champagne Cocktail · Espresso Martini · French Connection · Grasshopper · Irish Coffee · Old Cuban · Porto Flip · Russian Spring Punch · Stinger |

## Conteo por grupo

| Grupo | (a) | (b) | (c) | Total |
|---|---|---|---|---|
| F1 | 3 | 7 | 0 | 10 |
| F2 | 5 | 8 | 0 | 13 |
| F3 | 5 | 10 | 0 | 15 |
| F4 | 23 | 5 | 0 | 28 |
| F5 | 9 | 6 | 0 | 15 |
| F6 | 2 | 5 | 0 | 7 |
| F7 | 2 | 6 | 0 | 8 |
| F8 | 10 | 6 | 0 | 16 |
| F9 | 10 | 5 | 6 | 21 |
| Total | 69 | 58 | 6 | 133 |
