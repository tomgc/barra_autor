// Catálogo oficial de recetas (solo lectura). Favoritos, ratings, estado y notas NO van aquí:
// viven en el estado de usuario (ver data/demo-user-state.js y PLAN.md §2).
//
// source:      classic | riff | author | personal
// validation:  verified (spec contrastada con la referencia citada)
//              approved (spec propuesta por Claude y aprobada por Tomás, 2026-10-07)
//              owner    (spec entregada por Tomás)
// roles:       base | modifier | sweetener | acid | bitters | mixer | texture
// units:       ml | oz | dash | barspoon | cube | unit
// top: true    el mixer completa el vaso; amount es el volumen nominal usado para ABV y escala.
// optional:    el motor de disponibilidad no lo exige.
// alternatives: reemplazos con cantidad propia (p. ej. terrón → ml de jarabe), preferidos sobre los sustitutos genéricos.
//               Equivalencias de jarabe asumen jarabe de goma 1:1; con jarabe 2:1 usar ~2/3.
// batch:       "sour" habilita la regla de juguera para 5+ porciones (§15).
// image:       ilustración (spec §37). src 512 px y thumb 256 px en assets/cocktails/ (WebP generados por R/10_ilustraciones_a_webp.R
//              desde assets/cocktails/src/<id>.svg). Sin image, la app usa la genérica.

export const RECIPES = [
  // ───────── Recetas obligatorias (§4) ─────────
  {
    id: "el-cardinale", name: "El Cardinale", family: "Negroni", source: "classic", validation: "owner",
    image: { src: "assets/cocktails/el-cardinale.webp", thumb: "assets/cocktails/el-cardinale-256.webp", alt: "Ilustración de El Cardinale", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "negroni-variations", "gin", "house"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "campari", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 1, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["spirit-forward", "ultra-dry", "bitter"], difficulty: 1,
    origin: { text: "Roma, Hotel Excelsior, años 50 (Giovanni Raimondo).", year: 1950 },
    specNote: "Spec de la casa: 30 segundos en vaso mezclador. Difford's usa partes iguales; la IBA (2024), 40 gin, 20 vermut y 10 bitter.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/572/cardinale" }]
  },
  {
    id: "satans-tarde", name: "Satan's Tarde", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/satans-tarde.webp", thumb: "assets/cocktails/satans-tarde-256.webp", alt: "Ilustración de Satan's Tarde", artist: "barra de autor", style: "colored-pencil" },
    collections: ["house", "low-abv", "verano"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "sweet-vermouth", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "cointreau", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "mandarin", amount: 0.5, unit: "oz", role: "acid" },
      { ingredientId: "tonic", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja o piel de mandarina",
    profile: ["highball", "low-abv", "citrus", "sparkling", "bitter"], difficulty: 1,
    specNote: "Top de tónica: 3 oz como volumen nominal."
  },
  {
    id: "dry-martini", name: "Dry Martini", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/dry-martini.webp", thumb: "assets/cocktails/dry-martini-256.webp", alt: "Ilustración de Dry Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "dry-vermouth", amount: 10, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de limón o aceituna",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/dry-martini/" }]
  },
  {
    id: "vodka-martini", name: "Vodka Martini (Difford's)", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/vodka-martini.webp", thumb: "assets/cocktails/vodka-martini-256.webp", alt: "Ilustración de Vodka Martini (Difford's)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka", amount: 75, unit: "ml", role: "base" },
      { ingredientId: "dry-vermouth", amount: 15, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de limón o aceituna",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    specNote: "Vodka desde el congelador.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/2054/vodka-martini" }]
  },
  {
    id: "lucien-gaudin", name: "Lucien Gaudin", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/lucien-gaudin.webp", thumb: "assets/cocktails/lucien-gaudin-256.webp", alt: "Ilustración de Lucien Gaudin", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "negroni-variations", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "campari", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 15, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "citrus"], difficulty: 1,
    origin: { text: "París, 1929; nombrado por el esgrimista Lucien Gaudin.", year: 1929 },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/2709/lucien-gaudin" }]
  },
  {
    id: "perfect-negroni", name: "Perfect Negroni (clásico)", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/perfect-negroni.webp", thumb: "assets/cocktails/perfect-negroni-256.webp", alt: "Ilustración de Perfect Negroni (clásico)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "gin"], baseSpirit: "gin", parentId: "negroni",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "campari", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 15, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter"], difficulty: 1,
    specNote: "\"Perfect\" = vermut dividido en partes iguales (convención de barra). Ruhlman lo sirve sobre un cubo grande y piel de naranja; también admite revolverlo y servirlo en coupe.",
    references: [{ label: "Ruhlman", url: "https://ruhlman.com/perfect-negroni/" }]
  },
  {
    id: "negroni-pajarillo", name: "Negroni Pajarillo", family: "Negroni", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/negroni-pajarillo.webp", thumb: "assets/cocktails/negroni-pajarillo-256.webp", alt: "Ilustración de Negroni Pajarillo", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "gin", "house"], baseSpirit: "gin", parentId: "negroni",
    ingredients: [
      { ingredientId: "gin-pajarillo", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "campari", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 0.75, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de mandarina",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 1,
    specNote: "Spec de la casa: más gin y menos vermut que el Negroni IBA."
  },
  {
    id: "vesper", name: "Vesper Martini", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/vesper.webp", thumb: "assets/cocktails/vesper-256.webp", alt: "Ilustración de Vesper Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "vodka", amount: 15, unit: "ml", role: "base" },
      { ingredientId: "lillet-blanc", amount: 7.5, unit: "ml", role: "modifier" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de limón",
    profile: ["spirit-forward", "dry"], difficulty: 1,
    origin: { text: "Ian Fleming, Casino Royale.", year: 1953 },
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/vesper/" }]
  },
  {
    id: "elderflower-martini", name: "Elderflower Martini", family: "Martini", source: "riff", validation: "owner",
    image: { src: "assets/cocktails/elderflower-martini.webp", thumb: "assets/cocktails/elderflower-martini-256.webp", alt: "Ilustración de Elderflower Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin", parentId: "dry-martini",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "st-germain", amount: 0.75, unit: "oz", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón expresada",
    profile: ["spirit-forward", "herbal"], difficulty: 1,
    specNote: "Spec de la casa: 30 segundos en vaso mezclador. Inspirada en el Floral Martini de Difford's.",
    references: [{ label: "Difford's Guide (Floral Martini)", url: "https://www.diffordsguide.com/cocktails/recipe/765/floral-martini" }]
  },
  {
    id: "boulevardier-seco", name: "Boulevardier Seco", family: "Negroni", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/boulevardier-seco.webp", thumb: "assets/cocktails/boulevardier-seco-256.webp", alt: "Ilustración de Boulevardier Seco", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "whiskey", "house"], baseSpirit: "whiskey", parentId: "boulevardier",
    ingredients: [
      { ingredientId: "jack-daniels", amount: 1.5, unit: "oz", role: "base",
        alternatives: [{ ingredientId: "scotch", amount: 1.5, unit: "oz", note: "Blended malt escocés" }] },
      { ingredientId: "campari", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 1, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de mandarina",
    profile: ["spirit-forward", "bitter", "dry"], difficulty: 1,
    specNote: "Spec de la casa. Whisky de Tennessee o blended malt escocés (recomendados: Jack Daniel's, Johnnie Walker Green Label)."
  },
  {
    id: "paper-plane-casa", name: "Paper Plane Casa", family: "Sour", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/paper-plane-casa.webp", thumb: "assets/cocktails/paper-plane-casa-256.webp", alt: "Ilustración de Paper Plane Casa", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey", "sours", "house"], baseSpirit: "whiskey", parentId: "paper-plane",
    ingredients: [
      { ingredientId: "jack-daniels", amount: 1, unit: "oz", role: "base" },
      { ingredientId: "campari", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "cointreau", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "mandarin", amount: 1, unit: "oz", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de mandarina",
    profile: ["sour", "bitter", "citrus"], difficulty: 1,
    specNote: "Spec de la casa en partes iguales, como el Paper Plane: bitter rojo en lugar del aperitivo de naranja, triple sec en lugar del amaro y mandarina en lugar del limón. También se sirve en vaso corto con hielo."
  },
  {
    id: "calafate-sour", name: "Calafate Sour", family: "Sour", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/calafate-sour.webp", thumb: "assets/cocktails/calafate-sour-256.webp", alt: "Ilustración de Calafate Sour", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "pisco", "house"], baseSpirit: "pisco", parentId: "pisco-sour", batch: "sour",
    ingredients: [
      { ingredientId: "pisco", amount: 3, unit: "oz", role: "base" },
      { ingredientId: "lime", amount: 1, unit: "oz", role: "acid", note: "Limón sutil" },
      { ingredientId: "calafate-liqueur", amount: 0.75, unit: "oz", role: "modifier",
        alternatives: [{ ingredientId: "calafate-syrup", amount: 0.75, unit: "oz" }] },
      { ingredientId: "simple-syrup", amount: 0.25, unit: "oz", role: "sweetener" },
      { ingredientId: "egg-white", amount: 1, unit: "unit", role: "texture" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true, dryShake: true }, glass: "Copa sour", garnish: "Gotas de amargo aromático sobre la espuma",
    profile: ["sour", "fruity", "citrus"], difficulty: 2,
    specNote: "Spec de la casa: dry shake vigoroso y luego shake con hielo macizo."
  },
  {
    id: "pisco-sour", name: "Pisco Sour (IBA)", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/pisco-sour.webp", thumb: "assets/cocktails/pisco-sour-256.webp", alt: "Ilustración de Pisco Sour (IBA)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "pisco"], baseSpirit: "pisco", batch: "sour",
    ingredients: [
      { ingredientId: "pisco", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 20, unit: "ml", role: "sweetener" },
      { ingredientId: "egg-white", amount: 1, unit: "unit", role: "texture" },
      { ingredientId: "angostura", amount: 3, unit: "dash", role: "bitters", note: "Sobre la espuma" }
    ],
    method: "shake", ice: { serve: "none", dryShake: true }, glass: "Copa (goblet)", garnish: "Gotas de amargo sobre la espuma",
    profile: ["sour", "citrus"], difficulty: 2,
    specNote: "IBA indica amargo peruano (Amargo Chuncho); se usa amargo aromático.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/pisco-sour" }]
  },
  {
    id: "mandarina-mule", name: "Mandarina Mule", family: "Mule", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/mandarina-mule.webp", thumb: "assets/cocktails/mandarina-mule-256.webp", alt: "Ilustración de Mandarina Mule", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "house", "verano"], baseSpirit: "vodka", parentId: "moscow-mule",
    ingredients: [
      { ingredientId: "vodka", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "mandarin", amount: 1, unit: "oz", role: "acid" },
      { ingredientId: "simple-syrup", amount: 0.5, unit: "oz", role: "sweetener" },
      { ingredientId: "ginger-beer", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "shake", ice: { serve: "crushed" }, glass: "Highball o taza Mule", garnish: "Rodaja de mandarina",
    profile: ["highball", "citrus", "fruity", "spiced", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa: la base se bate con hielo, se sirve sobre hielo picado y se completa con ginger beer (3 oz nominales)."
  },
  {
    id: "highland-sauco", name: "Highland Saúco", family: "Martini", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/highland-sauco.webp", thumb: "assets/cocktails/highland-sauco-256.webp", alt: "Ilustración de Highland Saúco", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey", "house"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "st-germain", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal", "dry"], difficulty: 1,
    specNote: "Spec de la casa: 30 segundos en vaso mezclador. Recomendado: blended malt escocés (p. ej. Johnnie Walker Green Label)."
  },
  {
    id: "el-claridge", name: "Claridge (Difford's)", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/el-claridge.webp", thumb: "assets/cocktails/el-claridge-256.webp", alt: "Ilustración de Claridge (Difford's)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "dry-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "cointreau", amount: 10, unit: "ml", role: "modifier" },
      { ingredientId: "apricot-liqueur", amount: 10, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Nick & Nora", garnish: "Piel de limón",
    profile: ["spirit-forward", "fruity"], difficulty: 1,
    origin: { text: "Claridge's Hotel, París; publicado por Harry McElhone en 1922.", year: 1922 },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/440/claridge-cocktail" }]
  },
  {
    id: "el-alfonso", name: "Alfonso (Difford's)", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/el-alfonso.webp", thumb: "assets/cocktails/el-alfonso-256.webp", alt: "Ilustración de Alfonso (Difford's)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "sugar", amount: 1, unit: "cube", role: "sweetener",
        alternatives: [{ ingredientId: "simple-syrup", amount: 10, unit: "ml", note: "Misma equivalencia que el Old Fashioned: 1 terrón ≈ 10 ml de jarabe 1:1" }] },
      { ingredientId: "angostura", amount: 4, unit: "dash", role: "bitters" },
      { ingredientId: "dubonnet", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "sparkling-wine", amount: 100, unit: "ml", role: "base", top: true }
    ],
    method: "build", ice: { serve: "none", chilledGlass: true }, glass: "Flauta", garnish: "Piel de limón",
    profile: ["low-abv", "sparkling", "bitter"], difficulty: 1,
    origin: { text: "Nombrado por Alfonso XIII, exiliado en Francia." },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/40/alfonso" }]
  },
  {
    id: "vermut-cooler", name: "Vermut Cooler", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/vermut-cooler.webp", thumb: "assets/cocktails/vermut-cooler-256.webp", alt: "Ilustración de Vermut Cooler", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "highballs", "house"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "dry-vermouth", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "st-germain", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "ginger-ale", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Piel de limón",
    profile: ["highball", "low-abv", "herbal", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa. Top de ginger ale: 3 oz como volumen nominal."
  },

  // ───────── Clásicos y referencias adicionales ─────────
  {
    id: "negroni", name: "Negroni", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/negroni.webp", thumb: "assets/cocktails/negroni-256.webp", alt: "Ilustración de Negroni", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "campari", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Media rodaja de naranja",
    profile: ["spirit-forward", "bitter"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/negroni/" }]
  },
  {
    id: "boulevardier", name: "Boulevardier", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/boulevardier.webp", thumb: "assets/cocktails/boulevardier-256.webp", alt: "Ilustración de Boulevardier", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "campari", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "sweet"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/boulevardier/" }]
  },
  {
    id: "americano", name: "Americano", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/americano.webp", thumb: "assets/cocktails/americano-256.webp", alt: "Ilustración de Americano", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "low-abv"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "campari", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "soda", amount: 30, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Media rodaja de naranja y piel de limón",
    profile: ["low-abv", "bitter", "sparkling"], difficulty: 1,
    specNote: "IBA: \"un chorro\" de soda; 30 ml como volumen nominal.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/americano/" }]
  },
  {
    id: "manhattan", name: "Manhattan", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/manhattan.webp", thumb: "assets/cocktails/manhattan-256.webp", alt: "Ilustración de Manhattan", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "rye", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 20, unit: "ml", role: "modifier" },
      { ingredientId: "angostura", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Cereza de cóctel",
    profile: ["spirit-forward", "sweet", "spiced"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/manhattan/" }]
  },
  {
    id: "rob-roy", name: "Rob Roy", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/rob-roy.webp", thumb: "assets/cocktails/rob-roy-256.webp", alt: "Ilustración de Rob Roy", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "scotch", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "angostura", amount: 2, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja y cereza",
    profile: ["spirit-forward", "sweet"], difficulty: 1,
    specNote: "Difford's usa bitters Abbott's; se normaliza a amargo aromático.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/1681/rob-roy-cocktail" }]
  },
  {
    id: "old-fashioned", name: "Old Fashioned", family: "Old Fashioned", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/old-fashioned.webp", thumb: "assets/cocktails/old-fashioned-256.webp", alt: "Ilustración de Old Fashioned", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "sugar", amount: 1, unit: "cube", role: "sweetener",
        alternatives: [{ ingredientId: "simple-syrup", amount: 10, unit: "ml", note: "Difford's usa 7,5 ml de jarabe 2:1 ≈ 10 ml de jarabe 1:1" }] },
      { ingredientId: "angostura", amount: 3, unit: "dash", role: "bitters" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Piel de naranja y cereza",
    profile: ["spirit-forward", "sweet", "spiced"], difficulty: 2,
    specNote: "IBA: terrón empapado en bitters y unas gotas de agua, macerado.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/old-fashioned/" }]
  },
  {
    id: "whiskey-sour", name: "Whiskey Sour", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/whiskey-sour.webp", thumb: "assets/cocktails/whiskey-sour-256.webp", alt: "Ilustración de Whiskey Sour", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", batch: "sour",
    ingredients: [
      { ingredientId: "bourbon", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 25, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 20, unit: "ml", role: "sweetener" },
      { ingredientId: "egg-white", amount: 1, unit: "unit", role: "texture", optional: true }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Media rodaja de naranja y cereza",
    profile: ["sour", "citrus"], difficulty: 2,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/whiskey-sour/" }]
  },
  {
    id: "moscow-mule", name: "Moscow Mule", family: "Mule", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/moscow-mule.webp", thumb: "assets/cocktails/moscow-mule-256.webp", alt: "Ilustración de Moscow Mule", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 10, unit: "ml", role: "acid" },
      { ingredientId: "ginger-beer", amount: 120, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Taza Mule", garnish: "Rodaja de lima",
    profile: ["highball", "spiced", "citrus", "sparkling"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/moscow-mule/" }]
  },
  {
    id: "dark-n-stormy", name: "Dark 'n' Stormy", family: "Mule", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/dark-n-stormy.webp", thumb: "assets/cocktails/dark-n-stormy-256.webp", alt: "Ilustración de Dark 'n' Stormy", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "ginger-beer", amount: 100, unit: "ml", role: "mixer" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Gajo de lima",
    profile: ["highball", "spiced", "sparkling"], difficulty: 1,
    specNote: "IBA pide ron oscuro (Goslings) flotando sobre la ginger beer.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/dark-n-stormy/" }]
  },
  {
    id: "daiquiri", name: "Daiquiri", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/daiquiri.webp", thumb: "assets/cocktails/daiquiri-256.webp", alt: "Ilustración de Daiquiri", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 20, unit: "ml", role: "acid" },
      { ingredientId: "sugar", amount: 2, unit: "barspoon", role: "sweetener",
        alternatives: [{ ingredientId: "simple-syrup", amount: 15, unit: "ml", note: "Difford's usa 10 ml de jarabe 2:1 ≈ 15 ml de jarabe 1:1" }] }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Sin garnish",
    profile: ["sour", "citrus", "dry"], difficulty: 1,
    specNote: "IBA: azúcar flor disuelta antes de agitar.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/daiquiri/" }]
  },
  {
    id: "white-lady", name: "White Lady", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/white-lady.webp", thumb: "assets/cocktails/white-lady-256.webp", alt: "Ilustración de White Lady", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 40, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 20, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Sin garnish",
    profile: ["sour", "citrus"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/white-lady/" }]
  },
  {
    id: "tom-collins", name: "Tom Collins", family: "Collins", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/tom-collins.webp", thumb: "assets/cocktails/tom-collins-256.webp", alt: "Ilustración de Tom Collins", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 25, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 20, unit: "ml", role: "sweetener" },
      { ingredientId: "soda", amount: 50, unit: "ml", role: "mixer", top: true }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Collins", garnish: "Rodaja de naranja y cereza",
    profile: ["highball", "fizz", "citrus", "sparkling"], difficulty: 1,
    specNote: "Difford's usa Old Tom gin y 15 ml de jarabe 2:1; normalizado a London Dry y 20 ml de jarabe 1:1.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/1972/tom-collins" }]
  },
  {
    id: "gin-fizz", name: "Gin Fizz", family: "Fizz", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/gin-fizz.webp", thumb: "assets/cocktails/gin-fizz-256.webp", alt: "Ilustración de Gin Fizz", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 10, unit: "ml", role: "sweetener" },
      { ingredientId: "soda", amount: 30, unit: "ml", role: "mixer", top: true }
    ],
    method: "shake", ice: { serve: "none" }, glass: "Tumbler alto", garnish: "Rodaja de limón",
    profile: ["fizz", "citrus", "sparkling"], difficulty: 1,
    specNote: "IBA: se sirve sin hielo.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/gin-fizz/" }]
  },
  {
    id: "gimlet", name: "Gimlet", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/gimlet.webp", thumb: "assets/cocktails/gimlet-256.webp", alt: "Ilustración de Gimlet", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 22.5, unit: "ml", role: "sweetener" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Nick & Nora", garnish: "Piel de lima",
    profile: ["sour", "citrus"], difficulty: 1,
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/27563/gimlet-sour-classic" }]
  },
  {
    id: "chilcano", name: "Chilcano de Pisco", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/chilcano.webp", thumb: "assets/cocktails/chilcano-256.webp", alt: "Ilustración de Chilcano de Pisco", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "pisco"], baseSpirit: "pisco",
    ingredients: [
      { ingredientId: "pisco", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 7.5, unit: "ml", role: "acid" },
      { ingredientId: "angostura", amount: 3, unit: "dash", role: "bitters" },
      { ingredientId: "ginger-ale", amount: 105, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Collins", garnish: "Gajo de lima",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    specNote: "Difford's pide amargo peruano (Amargo Chuncho); se usa amargo aromático.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/3490/chilcano-de-pisco" }]
  },
  {
    id: "paper-plane", name: "Paper Plane", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/paper-plane.webp", thumb: "assets/cocktails/paper-plane-256.webp", alt: "Ilustración de Paper Plane", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey", "sours"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "amaro-nonino", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "aperol", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 30, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Sin garnish",
    profile: ["sour", "bitter", "citrus"], difficulty: 1,
    origin: { text: "Sam Ross, 2008; servido por primera vez en The Violet Hour, Chicago.", year: 2008 },
    references: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Paper_plane_(cocktail)" }]
  },
  {
    id: "gin-tonic", name: "Gin Tonic", family: "Highball", source: "classic", validation: "approved",
    image: { src: "assets/cocktails/gin-tonic.webp", thumb: "assets/cocktails/gin-tonic-256.webp", alt: "Ilustración de Gin Tonic", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "tonic", amount: 150, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Copa balón o Highball", garnish: "Piel de limón",
    profile: ["highball", "bitter", "sparkling", "dry"], difficulty: 1,
    specNote: "Proporción 1:3 de uso común; sin spec IBA."
  },
  {
    id: "scotch-highball", name: "Scotch Highball", family: "Highball", source: "classic", validation: "approved",
    image: { src: "assets/cocktails/scotch-highball.webp", thumb: "assets/cocktails/scotch-highball-256.webp", alt: "Ilustración de Scotch Highball", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "soda", amount: 150, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Piel de limón",
    profile: ["highball", "dry", "sparkling"], difficulty: 1,
    specNote: "Proporción 1:3 de uso común; sin spec IBA."
  },

  // ───────── Ampliación del almanaque (sesión 2, 2026-10-07) ─────────
  {
    id: "dry-martini-clasico", name: "Dry Martini Clásico", family: "Martini", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/dry-martini-clasico.webp", thumb: "assets/cocktails/dry-martini-clasico-256.webp", alt: "Ilustración de Dry Martini Clásico", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin", "house"], baseSpirit: "gin", parentId: "dry-martini",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 2.5, unit: "oz", role: "base" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    specNote: "Spec de la casa: 30 segundos en vaso mezclador."
  },
  {
    id: "vodka-martini-casa", name: "Vodka Martini", family: "Martini", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/vodka-martini-casa.webp", thumb: "assets/cocktails/vodka-martini-casa-256.webp", alt: "Ilustración de Vodka Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "house"], baseSpirit: "vodka", parentId: "vodka-martini",
    ingredients: [
      { ingredientId: "vodka", amount: 2.5, unit: "oz", role: "base" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    specNote: "Spec de la casa."
  },
  {
    id: "vesper-casa", name: "Vesper Martini (adaptación casa)", family: "Martini", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/vesper-casa.webp", thumb: "assets/cocktails/vesper-casa-256.webp", alt: "Ilustración de Vesper Martini (adaptación casa)", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin", "house"], baseSpirit: "gin", parentId: "vesper",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "vodka", amount: 1, unit: "oz", role: "base" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón larga",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    specNote: "Spec de la casa: vermut dry en lugar del vino aperitivo blanco. Se puede batir en vez de revolver."
  },
  {
    id: "pisco-sour-casa", name: "Pisco Sour Clásico", family: "Sour", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/pisco-sour-casa.webp", thumb: "assets/cocktails/pisco-sour-casa-256.webp", alt: "Ilustración de Pisco Sour Clásico", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "pisco", "house"], baseSpirit: "pisco", parentId: "pisco-sour", batch: "sour",
    ingredients: [
      { ingredientId: "pisco", amount: 3, unit: "oz", role: "base" },
      { ingredientId: "lime", amount: 1, unit: "oz", role: "acid", note: "Limón sutil" },
      { ingredientId: "simple-syrup", amount: 1, unit: "oz", role: "sweetener" },
      { ingredientId: "egg-white", amount: 1, unit: "unit", role: "texture" },
      { ingredientId: "angostura", amount: 2, unit: "dash", role: "bitters", note: "2 a 3 gotas sobre la espuma" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true, dryShake: true }, glass: "Copa sour", garnish: "Gotas de amargo aromático sobre la espuma",
    profile: ["sour", "citrus"], difficulty: 2,
    specNote: "Spec de la casa: dry shake 15 segundos y shake con hielo 15 segundos. Se adapta a juguera por tandas."
  },
  {
    id: "perfect-negroni-casa", name: "Perfect Negroni", family: "Negroni", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/perfect-negroni-casa.webp", thumb: "assets/cocktails/perfect-negroni-casa-256.webp", alt: "Ilustración de Perfect Negroni", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "gin", "house"], baseSpirit: "gin", parentId: "perfect-negroni",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "campari", amount: 1, unit: "oz", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 0.5, unit: "oz", role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 1,
    specNote: "Spec de la casa."
  },
  {
    id: "el-claridge-casa", name: "El Claridge", family: "Martini", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/el-claridge-casa.webp", thumb: "assets/cocktails/el-claridge-casa-256.webp", alt: "Ilustración de El Claridge", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin", "house"], baseSpirit: "gin", parentId: "el-claridge",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "dry-vermouth", amount: 1.5, unit: "oz", role: "modifier" },
      { ingredientId: "cointreau", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "calafate-liqueur", amount: 0.5, unit: "oz", role: "modifier",
        alternatives: [{ ingredientId: "calafate-syrup", amount: 0.5, unit: "oz" }] }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de mandarina",
    profile: ["spirit-forward", "fruity", "dry"], difficulty: 1,
    specNote: "Spec de la casa: calafate en lugar del licor de damasco del Claridge."
  },
  {
    id: "el-alfonso-casa", name: "El Alfonso", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/el-alfonso-casa.webp", thumb: "assets/cocktails/el-alfonso-casa-256.webp", alt: "Ilustración de El Alfonso", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "house"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "sweet-vermouth", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "ginger-beer", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned o Highball", garnish: "Piel de mandarina expresada",
    profile: ["low-abv", "spiced", "sweet", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa. Top de ginger beer: 3 oz como volumen nominal."
  },
  {
    id: "mandarina-sour", name: "Mandarina Sour", family: "Sour", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/mandarina-sour.webp", thumb: "assets/cocktails/mandarina-sour-256.webp", alt: "Ilustración de Mandarina Sour", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours", "pisco", "house"], baseSpirit: "pisco", parentId: "pisco-sour", batch: "sour",
    ingredients: [
      { ingredientId: "pisco", amount: 2.5, unit: "oz", role: "base",
        alternatives: [{ ingredientId: "gin-london-dry", amount: 2.5, unit: "oz" }] },
      { ingredientId: "mandarin", amount: 1.5, unit: "oz", role: "acid" },
      { ingredientId: "lime", amount: 0.5, unit: "oz", role: "acid", note: "Limón sutil" },
      { ingredientId: "simple-syrup", amount: 0.5, unit: "oz", role: "sweetener" },
      { ingredientId: "egg-white", amount: 1, unit: "unit", role: "texture" },
      { ingredientId: "orange-bitters", amount: 2, unit: "dash", role: "bitters" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true, dryShake: true }, glass: "Copa sour", garnish: "Piel de mandarina expresada",
    profile: ["sour", "citrus", "fruity"], difficulty: 2,
    specNote: "Spec de la casa: dry shake sin hielo y luego shake con hielo."
  },
  {
    id: "lynchburg-ginger", name: "Lynchburg & Ginger", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/lynchburg-ginger.webp", thumb: "assets/cocktails/lynchburg-ginger-256.webp", alt: "Ilustración de Lynchburg & Ginger", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "whiskey", "verano"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "jack-daniels", amount: 1.5, unit: "oz", role: "base" },
      { ingredientId: "cointreau", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "mandarin", amount: 0.5, unit: "oz", role: "acid" },
      { ingredientId: "ginger-ale", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de mandarina",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa. Top de ginger ale: 3 oz como volumen nominal."
  },
  {
    id: "mandarina-cobbler", name: "Mandarina Cobbler", family: "Cobbler", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/mandarina-cobbler.webp", thumb: "assets/cocktails/mandarina-cobbler-256.webp", alt: "Ilustración de Mandarina Cobbler", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "verano"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "sweet-vermouth", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "mandarin", amount: 1, unit: "oz", role: "acid" },
      { ingredientId: "cointreau", amount: 0.5, unit: "oz", role: "modifier" }
    ],
    method: "shake", ice: { serve: "crushed" }, glass: "Old Fashioned", garnish: "Gajos de mandarina",
    profile: ["low-abv", "citrus", "fruity"], difficulty: 1,
    specNote: "Spec de la casa: se cuela sobre vaso lleno de hielo picado."
  },
  {
    id: "vermut-tonic", name: "Vermut & Tonic", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/vermut-tonic.webp", thumb: "assets/cocktails/vermut-tonic-256.webp", alt: "Ilustración de Vermut & Tonic", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "highballs"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "sweet-vermouth", amount: 2, unit: "oz", role: "base",
        alternatives: [{ ingredientId: "dry-vermouth", amount: 2, unit: "oz" }] },
      { ingredientId: "tonic", amount: 3, unit: "oz", role: "mixer", top: true },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball o copa balón", garnish: "Piel cítrica",
    profile: ["highball", "low-abv", "bitter", "herbal", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa: vermut rosso o dry. Top de tónica: 3 oz como volumen nominal."
  },
  {
    id: "vermut-de-la-huerta", name: "Vermut de la Huerta", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/vermut-de-la-huerta.webp", thumb: "assets/cocktails/vermut-de-la-huerta-256.webp", alt: "Ilustración de Vermut de la Huerta", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "highballs"], baseSpirit: "vermouth",
    ingredients: [
      { ingredientId: "dry-vermouth", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "st-germain", amount: 0.5, unit: "oz", role: "modifier" },
      { ingredientId: "soda", amount: 3, unit: "oz", role: "mixer", top: true,
        alternatives: [{ ingredientId: "tonic", amount: 3, unit: "oz" }] }
    ],
    method: "build", ice: { serve: "large-cube" }, glass: "Highball", garnish: "Rodaja de limón o mandarina",
    profile: ["highball", "low-abv", "herbal", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa: soda o tónica. Top: 3 oz como volumen nominal."
  },
  {
    id: "campari-soda", name: "Campari & Soda Clásico", family: "Highball", source: "classic", validation: "owner",
    image: { src: "assets/cocktails/campari-soda.webp", thumb: "assets/cocktails/campari-soda-256.webp", alt: "Ilustración de Campari & Soda Clásico", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "highballs", "negroni-variations"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "campari", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "soda", amount: 3, unit: "oz", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de mandarina",
    profile: ["highball", "low-abv", "bitter", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa. Top de soda: 3 oz como volumen nominal."
  },
  {
    id: "pisco-tonic-botanico", name: "Pisco Tonic Botánico", family: "Highball", source: "personal", validation: "owner",
    image: { src: "assets/cocktails/pisco-tonic-botanico.webp", thumb: "assets/cocktails/pisco-tonic-botanico-256.webp", alt: "Ilustración de Pisco Tonic Botánico", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "pisco", "verano"], baseSpirit: "pisco",
    ingredients: [
      { ingredientId: "pisco", amount: 2, unit: "oz", role: "base" },
      { ingredientId: "st-germain", amount: 0.25, unit: "oz", role: "modifier" },
      { ingredientId: "tonic", amount: 4, unit: "oz", role: "mixer", top: true },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Copa balón o Highball", garnish: "Piel de limón",
    profile: ["highball", "citrus", "herbal", "sparkling"], difficulty: 1,
    specNote: "Spec de la casa. Top de tónica: 4 oz como volumen nominal."
  },
  {
    id: "jasmine", name: "Jasmine", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/jasmine.webp", thumb: "assets/cocktails/jasmine-256.webp", alt: "Ilustración de Jasmine", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "sours", "negroni-variations"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "campari", amount: 7.5, unit: "ml", role: "modifier" },
      { ingredientId: "cointreau", amount: 7.5, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 22.5, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón",
    profile: ["sour", "bitter", "citrus"], difficulty: 1,
    origin: { text: "Paul Harrington, Townhouse Bar & Grill, Emeryville (California), años 90.", year: 1990 },
    specNote: "Difford's agrega 5 ml de jarabe 2:1 opcional; se omite.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/jasmine/" }, { label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/1058/jasmine" }]
  },
  {
    id: "garibaldi", name: "Garibaldi", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/garibaldi.webp", thumb: "assets/cocktails/garibaldi-256.webp", alt: "Ilustración de Garibaldi", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "highballs", "negroni-variations"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "campari", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "orange", amount: 120, unit: "ml", role: "acid" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Gajo de naranja",
    profile: ["highball", "low-abv", "bitter", "citrus", "fruity"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/garibaldi/" }]
  },
  {
    id: "pegu-club", name: "Pegu Club", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/pegu-club.webp", thumb: "assets/cocktails/pegu-club-256.webp", alt: "Ilustración de Pegu Club", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "sours"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 22.5, unit: "ml", role: "modifier" },
      { ingredientId: "lime", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "angostura", amount: 1, unit: "dash", role: "bitters" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de lima",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Pegu Club, Rangún (Birmania), años 20; impreso por MacElhone en 1927.", year: 1927 },
    specNote: "La original lleva curaçao seco; se usa triple sec, más dulce.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/pegu-club/" }]
  },
  {
    id: "bronx", name: "Bronx", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bronx.webp", thumb: "assets/cocktails/bronx-256.webp", alt: "Ilustración de Bronx", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 22.5, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "orange", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters", optional: true }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja",
    profile: ["citrus", "fruity"], difficulty: 1,
    origin: { text: "Waldorf-Astoria, Nueva York, hacia 1900.", year: 1900 },
    specNote: "La antigua spec IBA (hasta 2004) era 30 gin, 15 rosso, 10 dry y 15 naranja.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/325/bronx" }, { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Bronx_(cocktail)" }]
  },
  {
    id: "milano-torino", name: "Milano-Torino", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/milano-torino.webp", thumb: "assets/cocktails/milano-torino-256.webp", alt: "Ilustración de Milano-Torino", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "low-abv"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "campari", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 45, unit: "ml", role: "base" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Rodaja de naranja",
    profile: ["low-abv", "bitter", "sweet"], difficulty: 1,
    origin: { text: "Caffè Campari, Milán, años 1860.", year: 1860 },
    specNote: "Antecesor del Americano y del Negroni.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/3495/milano-torino-mi-to" }]
  },
  {
    id: "affinity", name: "Affinity", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/affinity.webp", thumb: "assets/cocktails/affinity-256.webp", alt: "Ilustración de Affinity", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "angostura", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal"], difficulty: 1,
    origin: { text: "Nueva York; impreso en The New York Sun en 1907.", year: 1907 },
    specNote: "Difford's usa vermut amaro; la fórmula histórica pide vermut italiano (rosso).",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/19/affinity" }]
  },
  {
    id: "fifty-fifty-martini", name: "Fifty-Fifty Martini", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/fifty-fifty-martini.webp", thumb: "assets/cocktails/fifty-fifty-martini-256.webp", alt: "Ilustración de Fifty-Fifty Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["martini-specs", "gin", "low-abv"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "dry-vermouth", amount: 45, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Aceituna",
    profile: ["spirit-forward", "dry"], difficulty: 1,
    origin: { text: "Hugo R. Ensslin, 1917.", year: 1917 },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/2162/fifty-fifty-dry-martini" }]
  },
  {
    id: "lemon-drop-martini", name: "Lemon Drop Martini", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/lemon-drop-martini.webp", thumb: "assets/cocktails/lemon-drop-martini-256.webp", alt: "Ilustración de Lemon Drop Martini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 20, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 15, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Sin garnish",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Norman Jay Hobday, Henry Africa's, San Francisco, años 70.", year: 1970 },
    specNote: "La corona de azúcar es un uso popular; la IBA no la incluye.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/lemon-drop-martini/" }]
  },
  {
    id: "gin-rickey", name: "Gin Rickey", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/gin-rickey.webp", thumb: "assets/cocktails/gin-rickey-256.webp", alt: "Ilustración de Gin Rickey", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "highballs"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 15, unit: "ml", role: "acid" },
      { ingredientId: "soda", amount: 90, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de lima",
    profile: ["highball", "dry", "citrus", "sparkling"], difficulty: 1,
    origin: { text: "Washington D. C., hacia 1880.", year: 1880 },
    specNote: "Sin azúcar, como el original; Difford's agrega jarabe. Soda: 90 ml como volumen nominal.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/gin-rickey/" }]
  },
  {
    id: "french-75", name: "French 75", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/french-75.webp", thumb: "assets/cocktails/french-75-256.webp", alt: "Ilustración de French 75", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "low-abv"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 15, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 15, unit: "ml", role: "sweetener" },
      { ingredientId: "sparkling-wine", amount: 60, unit: "ml", role: "mixer", top: true }
    ],
    method: "shake", ice: { serve: "none" }, glass: "Flauta", garnish: "Sin garnish",
    profile: ["sparkling", "citrus"], difficulty: 1,
    specNote: "Se agitan gin, limón y jarabe; se completa con espumante.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/french-75/" }]
  },
  {
    id: "negroni-sbagliato", name: "Negroni Sbagliato", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/negroni-sbagliato.webp", thumb: "assets/cocktails/negroni-sbagliato-256.webp", alt: "Ilustración de Negroni Sbagliato", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "low-abv"], baseSpirit: "bitter", parentId: "negroni",
    ingredients: [
      { ingredientId: "campari", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "sparkling-wine", amount: 60, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Rodaja de naranja",
    profile: ["low-abv", "bitter", "sparkling"], difficulty: 1,
    origin: { text: "Mirko Stocchetti, Bar Basso, Milán, fines de los 80.", year: 1987 },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/2515/negroni-sbagliato" }]
  },
  {
    id: "mimosa", name: "Mimosa", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mimosa.webp", thumb: "assets/cocktails/mimosa-256.webp", alt: "Ilustración de Mimosa", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "orange", amount: 75, unit: "ml", role: "acid" },
      { ingredientId: "sparkling-wine", amount: 75, unit: "ml", role: "base", top: true }
    ],
    method: "build", ice: { serve: "none" }, glass: "Flauta", garnish: "Piel de naranja (opcional)",
    profile: ["low-abv", "sparkling", "citrus", "fruity"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/mimosa/" }]
  },
  {
    id: "bees-knees", name: "Bee's Knees", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bees-knees.webp", thumb: "assets/cocktails/bees-knees-256.webp", alt: "Ilustración de Bee's Knees", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "sours"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 52.5, unit: "ml", role: "base" },
      { ingredientId: "honey-syrup", amount: 10, unit: "ml", role: "sweetener" },
      { ingredientId: "lemon", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "orange", amount: 22.5, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de naranja",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Impreso en Cocktails de Paris, 1929 (Frank Meier, Ritz).", year: 1929 },
    specNote: "La IBA no fija la proporción del jarabe de miel; se usa 3:1 (Difford's).",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/bees-knees/" }]
  },
  {
    id: "gold-rush", name: "Gold Rush", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/gold-rush.webp", thumb: "assets/cocktails/gold-rush-256.webp", alt: "Ilustración de Gold Rush", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey", "sours"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "honey-syrup", amount: 22.5, unit: "ml", role: "sweetener" }
    ],
    method: "shake", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["sour", "citrus", "sweet"], difficulty: 1,
    origin: { text: "T. J. Siegel, Milk & Honey, Nueva York, 2001.", year: 2001 },
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/3629/gold-rush" }, { label: "Punch", url: "https://punchdrink.com/recipes/gold-rush/" }]
  },
  {
    id: "canchanchara", name: "Canchánchara", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/canchanchara.webp", thumb: "assets/cocktails/canchanchara-256.webp", alt: "Ilustración de Canchánchara", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 15, unit: "ml", role: "acid" },
      { ingredientId: "honey-syrup", amount: 20, unit: "ml", role: "sweetener" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Gajo de lima",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Cuba, guerras de independencia (1868-1878).", year: 1868 },
    specNote: "La IBA pide aguardiente cubano, miel cruda y 50 ml de agua, construido en el vaso con hielo partido.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/570/canchanchara" }, { label: "IBA", url: "https://iba-world.com/iba-cocktail/canchanchara/" }]
  },
  {
    id: "mojito", name: "Mojito", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mojito.webp", thumb: "assets/cocktails/mojito-256.webp", alt: "Ilustración de Mojito", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 20, unit: "ml", role: "acid" },
      { ingredientId: "sugar", amount: 2, unit: "barspoon", role: "sweetener",
        alternatives: [{ ingredientId: "simple-syrup", amount: 15, unit: "ml", note: "Misma equivalencia que el Daiquiri: 2 cucharas de bar ≈ 15 ml de jarabe 1:1" }] },
      { ingredientId: "mint", amount: 6, unit: "sprig", role: "texture", note: "Se machaca con el azúcar y la lima" },
      { ingredientId: "soda", amount: 60, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Collins", garnish: "Ramita de menta y rodaja de lima",
    profile: ["highball", "citrus", "herbal", "sparkling"], difficulty: 2,
    specNote: "La IBA no fija el tipo de hielo; Difford's usa picado. Soda: 60 ml como volumen nominal.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/mojito/" }]
  },
  {
    id: "south-side", name: "South Side", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/south-side.webp", thumb: "assets/cocktails/south-side-256.webp", alt: "Ilustración de South Side", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "sours"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lemon", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 15, unit: "ml", role: "sweetener" },
      { ingredientId: "mint", amount: 6, unit: "leaf", role: "texture" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Ramita de menta",
    profile: ["sour", "citrus", "herbal"], difficulty: 1,
    specNote: "Difford's y Punch usan lima.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/south-side/" }]
  },
  {
    id: "mint-julep", name: "Mint Julep", family: "Julep", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mint-julep.webp", thumb: "assets/cocktails/mint-julep-256.webp", alt: "Ilustración de Mint Julep", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "sugar", amount: 1, unit: "barspoon", role: "sweetener",
        alternatives: [{ ingredientId: "simple-syrup", amount: 7.5, unit: "ml", note: "1 cuchara de bar ≈ 7,5 ml de jarabe 1:1" }] },
      { ingredientId: "mint", amount: 4, unit: "sprig", role: "texture", note: "Se machaca suave en el vaso" }
    ],
    method: "build", ice: { serve: "crushed" }, glass: "Vaso julep", garnish: "Ramita de menta",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 2,
    specNote: "La IBA disuelve el azúcar en 2 cucharas de bar de agua; con jarabe ese paso sobra.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/mint-julep/" }]
  },
  {
    id: "gin-gin-mule", name: "Gin-Gin Mule", family: "Mule", source: "author", validation: "verified",
    image: { src: "assets/cocktails/gin-gin-mule.webp", thumb: "assets/cocktails/gin-gin-mule-256.webp", alt: "Ilustración de Gin-Gin Mule", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "highballs"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "simple-syrup", amount: 30, unit: "ml", role: "sweetener" },
      { ingredientId: "mint", amount: 6, unit: "sprig", role: "texture" },
      { ingredientId: "ginger-beer", amount: 30, unit: "ml", role: "mixer", note: "Va en la coctelera" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Highball", garnish: "Ramita de menta",
    profile: ["highball", "citrus", "herbal", "spiced"], difficulty: 2,
    origin: { text: "Audrey Saunders, Nueva York, 2000.", year: 2000 },
    specNote: "Difford's adapta la receta con licor de jengibre; no se usa.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/gin-gin-mule/" }]
  },
  {
    id: "margarita", name: "Margarita", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/margarita.webp", thumb: "assets/cocktails/margarita-256.webp", alt: "Ilustración de Margarita", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "tequila",
    ingredients: [
      { ingredientId: "tequila", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 20, unit: "ml", role: "modifier" },
      { ingredientId: "lime", amount: 15, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Media corona de sal (opcional)",
    profile: ["sour", "citrus"], difficulty: 1,
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/margarita/" }]
  },
  {
    id: "rosita", name: "Rosita", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/rosita.webp", thumb: "assets/cocktails/rosita-256.webp", alt: "Ilustración de Rosita", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations"], baseSpirit: "tequila",
    ingredients: [
      { ingredientId: "tequila", amount: 45, unit: "ml", role: "base", note: "Reposado" },
      { ingredientId: "campari", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "sweet-vermouth", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "angostura", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Piel de pomelo",
    profile: ["spirit-forward", "bitter"], difficulty: 1,
    origin: { text: "Mr. Boston Official Bartender's Guide, 1974.", year: 1974 },
    specNote: "Punch usa 30 ml de bitter rojo.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/en-au/cocktails/recipe/1696/rosita" }]
  },
  {
    id: "cuba-libre", name: "Cuba Libre", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/cuba-libre.webp", thumb: "assets/cocktails/cuba-libre-256.webp", alt: "Ilustración de Cuba Libre", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 10, unit: "ml", role: "acid" },
      { ingredientId: "cola", amount: 120, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Gajo de lima",
    profile: ["highball", "sweet", "sparkling"], difficulty: 1,
    origin: { text: "La Habana, hacia 1900.", year: 1900 },
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/cuba-libre/" }]
  },
  {
    id: "piscola", name: "Piscola", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/piscola.webp", thumb: "assets/cocktails/piscola-256.webp", alt: "Ilustración de Piscola", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "pisco"], baseSpirit: "pisco",
    ingredients: [
      { ingredientId: "pisco", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "cola", amount: 110, unit: "ml", role: "mixer", top: true },
      { ingredientId: "angostura", amount: 2, unit: "dash", role: "bitters", optional: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Gajo de lima",
    profile: ["highball", "sweet", "sparkling"], difficulty: 1,
    origin: { text: "Chile." },
    specNote: "Wikipedia da un rango de 1:1 a 1:3.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/en-au/cocktails/recipe/1564/piscola" }]
  },
  {
    id: "tennessee-mule", name: "Tennessee Mule", family: "Mule", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/tennessee-mule.webp", thumb: "assets/cocktails/tennessee-mule-256.webp", alt: "Ilustración de Tennessee Mule", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "whiskey"], baseSpirit: "whiskey", parentId: "moscow-mule",
    ingredients: [
      { ingredientId: "jack-daniels", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "ginger-beer", amount: 120, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Gajo de lima",
    profile: ["highball", "spiced", "sparkling"], difficulty: 1,
    specNote: "Receta de la marca: whiskey de Tennessee y ginger beer, sin jugo de lima (la lima es garnish). Ginger beer: 120 ml como volumen nominal.",
    references: [{ label: "Jack Daniel's", url: "https://jackdaniels.com/recipes/tennessee-mule" }]
  },
  {
    id: "london-mule", name: "London Mule", family: "Mule", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/london-mule.webp", thumb: "assets/cocktails/london-mule-256.webp", alt: "Ilustración de London Mule", artist: "barra de autor", style: "colored-pencil" },
    collections: ["highballs", "gin"], baseSpirit: "gin", parentId: "moscow-mule",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "lime", amount: 15, unit: "ml", role: "acid" },
      { ingredientId: "ginger-beer", amount: 90, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Taza Mule", garnish: "Rodaja de lima",
    profile: ["highball", "citrus", "spiced", "sparkling"], difficulty: 1,
    specNote: "Sin spec canónica: Moscow Mule con gin. La Gin Buck de Difford's usa limón y ginger ale.",
    references: [{ label: "Fine Dining Lovers", url: "https://www.finedininglovers.com/explore/articles/london-mule-even-fresher-moscow-mule-alternative" }]
  },
  {
    id: "old-pal", name: "Old Pal", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/old-pal.webp", thumb: "assets/cocktails/old-pal-256.webp", alt: "Ilustración de Old Pal", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "rye", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "campari", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "dry-vermouth", amount: 30, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de limón",
    profile: ["spirit-forward", "bitter", "dry"], difficulty: 1,
    origin: { text: "Harry MacElhone, Barflies and Cocktails, París, 1927.", year: 1927 },
    specNote: "Difford's lo sirve sobre cubo grande, con vermut dry y bianco. Pariente directo del Boulevardier Seco.",
    references: [{ label: "Campari Academy", url: "https://www.campariacademy.com/en-us/training/recipes/old-pal/" }, { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Old_pal" }]
  },
  {
    id: "black-russian", name: "Black Russian", family: "Old Fashioned", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/black-russian.webp", thumb: "assets/cocktails/black-russian-256.webp", alt: "Ilustración de Black Russian", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "coffee-liqueur", amount: 20, unit: "ml", role: "modifier" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Sin garnish",
    profile: ["spirit-forward", "sweet"], difficulty: 1,
    origin: { text: "Gustave Tops, Hotel Metropole, Bruselas, 1949.", year: 1949 },
    references: [{ label: "IBA", url: "https://iba-world.com/black-russian/" }]
  },
  {
    id: "sidecar", name: "Sidecar", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/sidecar.webp", thumb: "assets/cocktails/sidecar-256.webp", alt: "Ilustración de Sidecar", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 20, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 20, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Sin garnish",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Londres o París, fin de la Primera Guerra; impreso en 1922.", year: 1922 },
    specNote: "La corona de azúcar es opcional (Difford's la usa; la IBA no).",
    references: [{ label: "IBA", url: "https://iba-world.com/sidecar/" }]
  },
  {
    id: "gennaros-sidecar", name: "Gennaro's Sidecar", family: "Sour", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/gennaros-sidecar.webp", thumb: "assets/cocktails/gennaros-sidecar-256.webp", alt: "Ilustración de Gennaro's Sidecar", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy", parentId: "sidecar",
    ingredients: [
      { ingredientId: "cognac", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 22.5, unit: "ml", role: "modifier" },
      { ingredientId: "limoncello", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 15, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja",
    profile: ["sour", "citrus"], difficulty: 1,
    specNote: "Difford's agrega 10 ml de agua fría si el hielo está seco; se omite.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/3360/gennaros-sidecar" }]
  },
  {
    id: "italian-sidecar", name: "Italian Sidecar", family: "Sour", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/italian-sidecar.webp", thumb: "assets/cocktails/italian-sidecar-256.webp", alt: "Ilustración de Italian Sidecar", artist: "barra de autor", style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy", parentId: "sidecar",
    ingredients: [
      { ingredientId: "cognac", amount: 45, unit: "ml", role: "base" },
      { ingredientId: "nocino", amount: 22.5, unit: "ml", role: "modifier" },
      { ingredientId: "cointreau", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 15, unit: "ml", role: "acid" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Rodaja de limón",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Stone Barn Brandyworks, Portland (Oregón); Saveur, 2014.", year: 2014 },
    specNote: "Existe otra versión con el mismo nombre, con limoncello en vez de nocino (marca Iannetelli).",
    references: [{ label: "Saveur", url: "https://www.saveur.com/article/recipes/italian-sidecar-cocktail/" }, { label: "Iannetelli", url: "https://www.iannetelli.com/pages/italian-sidecar" }]
  },
  {
    id: "corpse-reviver-2", name: "Corpse Reviver #2", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/corpse-reviver-2.webp", thumb: "assets/cocktails/corpse-reviver-2-256.webp", alt: "Ilustración de Corpse Reviver #2", artist: "barra de autor", style: "colored-pencil" },
    collections: ["gin", "sours"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry", amount: 30, unit: "ml", role: "base" },
      { ingredientId: "cointreau", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "lillet-blanc", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "absinthe", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "shake", ice: { serve: "none", chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de naranja",
    profile: ["sour", "citrus", "herbal"], difficulty: 1,
    origin: { text: "Harry Craddock, The Savoy Cocktail Book, Londres, 1930.", year: 1930 },
    references: [{ label: "IBA", url: "https://iba-world.com/corpse-reviver-2/" }]
  },
  {
    id: "bitter-giuseppe", name: "Bitter Giuseppe", family: "Negroni", source: "author", validation: "verified",
    image: { src: "assets/cocktails/bitter-giuseppe.webp", thumb: "assets/cocktails/bitter-giuseppe-256.webp", alt: "Ilustración de Bitter Giuseppe", artist: "barra de autor", style: "colored-pencil" },
    collections: ["negroni-variations", "low-abv"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "cynar", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "lemon", amount: 7.5, unit: "ml", role: "acid" },
      { ingredientId: "orange-bitters", amount: 6, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["low-abv", "bitter", "herbal"], difficulty: 1,
    origin: { text: "Stephen Cole, The Violet Hour, Chicago, 2007.", year: 2007 },
    specNote: "Difford's usa 3 dashes de orange bitters.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/bitter-giuseppe/" }, { label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/4856/bitter-giuseppe" }]
  },
  {
    id: "little-italy", name: "Little Italy", family: "Manhattan", source: "author", validation: "verified",
    image: { src: "assets/cocktails/little-italy.webp", thumb: "assets/cocktails/little-italy-256.webp", alt: "Ilustración de Little Italy", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "sweet-vermouth", amount: 22.5, unit: "ml", role: "modifier" },
      { ingredientId: "cynar", amount: 15, unit: "ml", role: "modifier" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Cereza de cóctel",
    profile: ["spirit-forward", "bitter", "sweet"], difficulty: 1,
    origin: { text: "Audrey Saunders, Pegu Club, Nueva York, 2005.", year: 2005 },
    specNote: "Difford's usa 52,5 ml de rye.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/little-italy/" }, { label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/2819/little-italy" }]
  },
  {
    id: "cynar-julep", name: "Cynar Julep", family: "Julep", source: "author", validation: "verified",
    image: { src: "assets/cocktails/cynar-julep.webp", thumb: "assets/cocktails/cynar-julep-256.webp", alt: "Ilustración de Cynar Julep", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv", "verano"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "cynar", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "simple-syrup", amount: 15, unit: "ml", role: "sweetener" },
      { ingredientId: "lemon", amount: 7.5, unit: "ml", role: "acid" },
      { ingredientId: "mint", amount: 2, unit: "sprig", role: "texture", note: "Se machaca con el limón" },
      { ingredientId: "grapefruit-soda", amount: 60, unit: "ml", role: "mixer", top: true }
    ],
    method: "build", ice: { serve: "crushed" }, glass: "Old Fashioned", garnish: "Rodaja de pomelo y ramita de menta",
    profile: ["low-abv", "bitter", "herbal", "sparkling"], difficulty: 2,
    origin: { text: "Tato Giovannoni, Florería Atlántico, Buenos Aires." },
    specNote: "Hay otras versiones con jugo de pomelo y soda (Punch, Dushan Zaric).",
    references: [{ label: "Saveur", url: "https://www.saveur.com/article/recipes/cynar-julep/" }]
  },
  {
    id: "black-manhattan", name: "Black Manhattan", family: "Manhattan", source: "author", validation: "verified",
    image: { src: "assets/cocktails/black-manhattan.webp", thumb: "assets/cocktails/black-manhattan-256.webp", alt: "Ilustración de Black Manhattan", artist: "barra de autor", style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye", amount: 60, unit: "ml", role: "base" },
      { ingredientId: "averna", amount: 30, unit: "ml", role: "modifier" },
      { ingredientId: "angostura", amount: 1, unit: "dash", role: "bitters" },
      { ingredientId: "orange-bitters", amount: 1, unit: "dash", role: "bitters" }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Coupe", garnish: "Cereza de cóctel",
    profile: ["spirit-forward", "bitter", "sweet"], difficulty: 1,
    origin: { text: "Todd Smith, Bourbon & Branch, San Francisco, 2005.", year: 2005 },
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/black-manhattan/" }, { label: "Difford's Guide", url: "https://www.diffordsguide.com/en-au/cocktails/recipe/4345/black-manhattan" }]
  },
  {
    id: "kir-royale", name: "Kir Royale", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/kir-royale.webp", thumb: "assets/cocktails/kir-royale-256.webp", alt: "Ilustración de Kir Royale", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "cassis", amount: 15, unit: "ml", role: "modifier" },
      { ingredientId: "sparkling-wine", amount: 120, unit: "ml", role: "base", top: true }
    ],
    method: "build", ice: { serve: "none", chilledGlass: true }, glass: "Flauta", garnish: "Sin garnish",
    profile: ["low-abv", "sparkling", "fruity"], difficulty: 1,
    origin: { text: "Dijon; nombrado por el canónigo Félix Kir." },
    specNote: "La IBA lo lista como variación del Kir (vino blanco 90 ml y cassis 10 ml).",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/en-au/cocktails/recipe/1109/kir-royale" }]
  },
  {
    id: "black-velvet", name: "Black Velvet", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/black-velvet.webp", thumb: "assets/cocktails/black-velvet-256.webp", alt: "Ilustración de Black Velvet", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "stout", amount: 75, unit: "ml", role: "base" },
      { ingredientId: "sparkling-wine", amount: 75, unit: "ml", role: "base", top: true }
    ],
    method: "build", ice: { serve: "none", chilledGlass: true }, glass: "Flauta", garnish: "Sin garnish",
    profile: ["low-abv", "sparkling"], difficulty: 1,
    origin: { text: "Londres, 1861 (luto por el príncipe Alberto).", year: 1861 },
    specNote: "Se vierte despacio.",
    references: [{ label: "Difford's Guide", url: "https://www.diffordsguide.com/cocktails/recipe/237/black-velvet" }, { label: "Punch", url: "https://punchdrink.com/recipes/black-velvet/" }]
  },
  {
    id: "bellini", name: "Bellini", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bellini.webp", thumb: "assets/cocktails/bellini-256.webp", alt: "Ilustración de Bellini", artist: "barra de autor", style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "peach-puree", amount: 50, unit: "ml", role: "modifier" },
      { ingredientId: "sparkling-wine", amount: 100, unit: "ml", role: "base", top: true }
    ],
    method: "stir", ice: { serve: "none", chilledGlass: true }, glass: "Flauta", garnish: "Sin garnish",
    profile: ["low-abv", "sparkling", "fruity"], difficulty: 1,
    origin: { text: "Giuseppe Cipriani, Harry's Bar, Venecia, 1945.", year: 1945 },
    specNote: "IBA: espumante tipo prosecco; se mezcla suave con el puré en vaso mezclador y se vierte en la flauta.",
    references: [{ label: "IBA", url: "https://iba-world.com/bellini/" }]
  },
  {
    id: "pina-colada", name: "Piña Colada", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/pina-colada.webp", thumb: "assets/cocktails/pina-colada-256.webp", alt: "Ilustración de Piña Colada", artist: "barra de autor", style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 50, unit: "ml", role: "base" },
      { ingredientId: "coconut-cream", amount: 30, unit: "ml", role: "sweetener" },
      { ingredientId: "pineapple", amount: 50, unit: "ml", role: "modifier", note: "Jugo fresco" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Copa grande (hurricane)", garnish: "Rodaja de piña y cereza",
    profile: ["sweet", "fruity"], difficulty: 2,
    origin: { text: "Caribe Hilton, San Juan (Puerto Rico), 1954.", year: 1954 },
    specNote: "Se licúa con hielo. Difford's agrega 15 ml de lima.",
    references: [{ label: "IBA", url: "https://iba-world.com/iba-cocktail/pina-colada/" }]
  },
  {
    id: "polynesian-pearl-diver", name: "Polynesian Pearl Diver", family: "Tiki", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/polynesian-pearl-diver.webp", thumb: "assets/cocktails/polynesian-pearl-diver-256.webp", alt: "Ilustración de Polynesian Pearl Diver", artist: "barra de autor", style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum", amount: 45, unit: "ml", role: "base", note: "Dorado puertorriqueño" },
      { ingredientId: "rum-demerara", amount: 15, unit: "ml", role: "base" },
      { ingredientId: "rum-jamaican", amount: 15, unit: "ml", role: "base" },
      { ingredientId: "falernum", amount: 1, unit: "barspoon", role: "modifier" },
      { ingredientId: "orange", amount: 30, unit: "ml", role: "acid" },
      { ingredientId: "lime", amount: 22.5, unit: "ml", role: "acid" },
      { ingredientId: "gardenia-mix", amount: 22.5, unit: "ml", role: "sweetener" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Vaso tiki", garnish: "Orquídea",
    profile: ["sweet", "spiced", "fruity"], difficulty: 3,
    origin: { text: "Punch (Leslie Pariseau), 2015, sobre el Pearl Diver de Donn Beach.", year: 2015 },
    specNote: "Mezcla Gardenia: 1 oz de mantequilla, 1 oz de miel, 1 cucharita de jarabe simple, 1 pizca de canela, ½ cucharita de jarabe de vainilla y ½ cucharita de licor de pimienta de Jamaica. Se licúa con 6 oz de hielo picado y se sirve sin colar.",
    references: [{ label: "Punch", url: "https://punchdrink.com/recipes/polynesian-pearl-diver/" }]
  },

  // ───────── Almanaque: candidatas del encargo de búsqueda bibliográfica, validadas por Tomás (2026-10-14) ─────────
  {
    id: "foghorn", name: "Foghorn", family: "Buck", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/foghorn.webp",thumb: "assets/cocktails/foghorn-256.webp",alt: "Ilustración de Foghorn",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lime-cordial",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "ginger-ale",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Gajo de lima",
    profile: ["citrus", "sparkling", "spiced"], difficulty: 1,
    origin: { text: "Buck de gin corto, probablemente de Nueva York a comienzos del siglo XX." },
    specNote: "Spec de Difford's, con cordial de lima. Difford's no da volumen de ginger ale; 60 ml es el nominal para un vaso Old Fashioned.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/780/foghorn" }, { label: "Cocktailmag",url: "https://www.cocktailmag.fr/en/cocktail-recipe/gin/fog-horn" }]
  },
  {
    id: "gin-buck", name: "Gin Buck", family: "Buck", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/gin-buck.webp",thumb: "assets/cocktails/gin-buck-256.webp",alt: "Ilustración de Gin Buck",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "ginger-ale",amount: 90,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Collins", garnish: "Gajo de limón",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    origin: { text: "Buck clásico de gin, también llamado London Buck o British Buck." },
    specNote: "Spec de Difford's, con ginger ale y limón; no lleva ginger beer ni lima.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/330/the-buck-gin-buck" }, { label: "Wikipedia",url: "https://en.wikipedia.org/wiki/Buck_(cocktail)" }]
  },
  {
    id: "horses-neck", name: "Horse's Neck", family: "Buck", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/horses-neck.webp",thumb: "assets/cocktails/horses-neck-256.webp",alt: "Ilustración de Horse's Neck",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 40,unit: "ml",role: "base" },
      { ingredientId: "ginger-ale",amount: 120,unit: "ml",role: "mixer",top: true },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters",optional: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Espiral larga de cáscara de limón",
    profile: ["highball", "sparkling", "spiced"], difficulty: 1,
    origin: { text: "Bebida larga de comienzos del siglo XX que debe su nombre a la espiral de limón que cuelga del borde del vaso." },
    specNote: "Spec de la IBA, con coñac. El amargo es opcional: la IBA pide un dash en la lista y unos pocos en el método. Las versiones de Difford's y Punch usan bourbon.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/horses-neck/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/979/horses-neck-with-a-kick" }, { label: "Punch",url: "https://punchdrink.com/recipes/horses-neck/" }]
  },
  {
    id: "mamie-taylor", name: "Mamie Taylor", family: "Buck", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mamie-taylor.webp",thumb: "assets/cocktails/mamie-taylor-256.webp",alt: "Ilustración de Mamie Taylor",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "lime",amount: 0.75,unit: "oz",role: "acid" },
      { ingredientId: "ginger-beer",amount: 4,unit: "oz",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Sin garnish",
    profile: ["highball", "citrus", "spiced", "sparkling"], difficulty: 1,
    origin: { text: "Rochester, Nueva York, 1899. Se le atribuye el nombre de una cantante de Broadway y se la tiene por antecesora del Moscow Mule.",year: 1899 },
    specNote: "Spec de Punch, con lima y ginger beer. Difford's la publica como highball sin lima y con ginger ale.",
    references: [{ label: "Punch",url: "https://punchdrink.com/recipes/mamie-taylor/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3092/mamie-taylor-highball" }]
  },
  {
    id: "suffering-bastard", name: "Suffering Bastard", family: "Buck", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/suffering-bastard.webp",thumb: "assets/cocktails/suffering-bastard-256.webp",alt: "Ilustración de Suffering Bastard",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "gin"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 30,unit: "ml",role: "base",note: "Coñac o brandy" },
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" },
      { ingredientId: "ginger-beer",amount: 100,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Collins", garnish: "Ramita de menta; rodaja de naranja opcional",
    profile: ["highball", "citrus", "spiced", "sparkling"], difficulty: 2,
    origin: { text: "Creado por Joe Scialom en el Shepheard's Hotel de El Cairo durante la Segunda Guerra Mundial, pensado como remedio para la resaca.",year: 1942 },
    specNote: "Spec de la IBA: se agita y se vierte sin colar, luego se completa con ginger beer. La IBA no da volumen; 100 ml es el nominal, tomado de Difford's.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/suffering-bastard/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2588/suffering-bastard" }, { label: "Punch",url: "https://punchdrink.com/recipes/suffering-bastard/" }]
  },
  {
    id: "espresso-martini", name: "Espresso Martini", family: "Café", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/espresso-martini.webp",thumb: "assets/cocktails/espresso-martini-256.webp",alt: "Ilustración de Espresso Martini",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "coffee-liqueur",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "coffee",amount: 1,unit: "unit",role: "modifier",note: "un espresso fuerte" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Tres granos de café",
    profile: ["sweet"], difficulty: 2,
    origin: { text: "Creado por Dick Bradsell en la Soho Brasserie de Londres hacia 1983.",year: 1983 },
    specNote: "La IBA pide un espresso fuerte sin volumen; nominal 30 ml.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/espresso-martini/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/725/espresso-martini" }]
  },
  {
    id: "irish-coffee", name: "Irish Coffee", family: "Café", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/irish-coffee.webp",thumb: "assets/cocktails/irish-coffee-256.webp",alt: "Ilustración de Irish Coffee",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "filter-coffee",amount: 120,unit: "ml",role: "mixer",note: "café negro caliente" },
      { ingredientId: "irish-whiskey",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "sugar",amount: 1,unit: "barspoon",role: "sweetener",note: "al menos una; la fuente dice teaspoon" },
      { ingredientId: "cream",amount: 50,unit: "ml",role: "texture",note: "fría y espesa, flotada sobre el dorso de una cuchara" }
    ],
    method: "build", ice: { serve: "none" }, glass: "Copa Irish Coffee precalentada", garnish: "Sin garnish",
    profile: ["sweet"], difficulty: 3,
    origin: { text: "Creado por Joe Sheridan en Foynes, Irlanda, entre fines de 1944 y comienzos de 1945.",year: 1944 },
    specNote: "La IBA admite jarabe de azúcar en lugar de azúcar, sin indicar la cantidad.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/irish-coffee/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1021/irish-coffee" }]
  },
  {
    id: "white-russian", name: "White Russian", family: "Café", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/white-russian.webp",thumb: "assets/cocktails/white-russian-256.webp",alt: "Ilustración de White Russian",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "vodka", parentId: "black-russian",
    ingredients: [
      { ingredientId: "vodka",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "coffee-liqueur",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "cream",amount: 30,unit: "ml",role: "texture",note: "batida ligeramente y flotada encima" }
    ],
    method: "stir", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Nuez moscada recién rallada",
    profile: ["sweet"], difficulty: 2,
    origin: { text: "Primera mención impresa en un aviso de licor de café de 1965.",year: 1965 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2093/white-russian" }, { label: "Punch",url: "https://punchdrink.com/recipes/white-russian/" }]
  },
  {
    id: "airmail", name: "Airmail", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/airmail.webp",thumb: "assets/cocktails/airmail-256.webp",alt: "Ilustración de Airmail",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "ron dorado ligero, de 1 a 3 años" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "sparkling-wine",amount: 50,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Highball", garnish: "Twist de lima o punta de ramita de menta",
    profile: ["sparkling", "citrus", "sour"], difficulty: 2,
    origin: { text: "Primera referencia en un folleto de Bacardi de los años treinta; luego en el manual de Esquire de 1949." },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/27/airmail" }, { label: "Punch",url: "https://punchdrink.com/recipes/airmail/" }]
  },
  {
    id: "champagne-cocktail", name: "Champagne Cocktail", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/champagne-cocktail.webp",thumb: "assets/cocktails/champagne-cocktail-256.webp",alt: "Ilustración de Champagne Cocktail",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "sugar",amount: 1,unit: "cube",role: "sweetener",alternatives: [{ ingredientId: "simple-syrup",amount: 10,unit: "ml" }] },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters",note: "sobre el terrón" },
      { ingredientId: "cognac",amount: 10,unit: "ml",role: "modifier" },
      { ingredientId: "cointreau",amount: 1,unit: "dash",role: "modifier",optional: true,note: "unas gotas; la fuente pide curaçao de naranja (Grand Marnier)" },
      { ingredientId: "sparkling-wine",amount: 90,unit: "ml",role: "base",note: "champaña bien fría, vertida despacio" }
    ],
    method: "build", ice: { serve: "none" }, glass: "Copa de champaña grande", garnish: "Piel de naranja y cereza marrasquino",
    profile: ["sparkling", "dry"], difficulty: 1,
    origin: { text: "Primera mención escrita en 1855; la versión con coñac se fija en el siglo XX.",year: 1855 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/champagne-cocktail/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/393/champagne-cocktail" }]
  },
  {
    id: "old-cuban", name: "Old Cuban", family: "Champagne Cocktail", source: "author", validation: "verified",
    image: { src: "assets/cocktails/old-cuban.webp",thumb: "assets/cocktails/old-cuban-256.webp",alt: "Ilustración de Old Cuban",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "rum", parentId: "mojito",
    ingredients: [
      { ingredientId: "mint",amount: 6,unit: "leaf",role: "modifier",note: "6 a 8 hojas" },
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "ron añejo" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" },
      { ingredientId: "sparkling-wine",amount: 60,unit: "ml",role: "mixer",top: true,note: "champaña brut o prosecco" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Ramitas de menta",
    profile: ["sparkling", "citrus", "sour"], difficulty: 2,
    origin: { text: "Creado por Audrey Saunders en Nueva York a comienzos de los años 2000." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/old-cuban/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2529/old-cuban" }]
  },
  {
    id: "russian-spring-punch", name: "Russian Spring Punch", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/russian-spring-punch.webp",thumb: "assets/cocktails/russian-spring-punch-256.webp",alt: "Ilustración de Russian Spring Punch",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 25,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 25,unit: "ml",role: "acid" },
      { ingredientId: "cassis",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "sparkling-wine",amount: 75,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Highball", garnish: "Moras; rodaja de limón opcional",
    profile: ["sparkling", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Creado por Dick Bradsell en Londres en los años ochenta." },
    specNote: "La IBA completa con espumante sin volumen; 75 ml nominal.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/russian-spring-punch/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1720/russian-spring-punch" }]
  },
  {
    id: "seelbach", name: "Seelbach", family: "Champagne Cocktail", source: "author", validation: "verified",
    image: { src: "assets/cocktails/seelbach.webp",thumb: "assets/cocktails/seelbach-256.webp",alt: "Ilustración de Seelbach",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "bourbon",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "cointreau",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "peychauds",amount: 2,unit: "dash",role: "bitters" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" },
      { ingredientId: "sparkling-wine",amount: 90,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "none",chilledGlass: true }, glass: "Copa flauta", garnish: "Twist de piel de naranja",
    profile: ["sparkling", "spirit-forward", "spiced"], difficulty: 1,
    origin: { text: "Creado por Adam Seger en el hotel Seelbach de Louisville en 1995; su supuesto origen anterior a la Ley Seca fue inventado.",year: 1995 },
    specNote: "Difford's completa con espumante sin volumen; 90 ml nominal.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1807/seelbach" }, { label: "Punch",url: "https://punchdrink.com/recipes/seelbach/" }]
  },
  {
    id: "sherry-cobbler", name: "Sherry Cobbler", family: "Cobbler", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/sherry-cobbler.webp",thumb: "assets/cocktails/sherry-cobbler-256.webp",alt: "Ilustración de Sherry Cobbler",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv", "verano"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "amontillado-sherry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "palo-cortado-sherry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "sugar",amount: 1,unit: "barspoon",role: "sweetener",note: "azúcar extrafina; la fuente indica 1 cucharadita",alternatives: [{ ingredientId: "simple-syrup",amount: 7.5,unit: "ml",note: "1 cuchara de bar ≈ 7, 5 ml de jarabe 1:1" }] },
      { ingredientId: "orange",amount: 0.5,unit: "unit",role: "acid",note: "media rodaja, en dos cuartos que se agitan" },
      { ingredientId: "lemon",amount: 0.5,unit: "unit",role: "acid",note: "media rodaja, en dos cuartos que se agitan" }
    ],
    method: "shake", ice: { serve: "crushed" }, glass: "Copa julep", garnish: "Frutos rojos frescos y un cuarto de rodaja de naranja y de limón; con pajita",
    profile: ["low-abv", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Estados Unidos, década de 1830; la primera mención conocida es de 1838. Popularizó la pajita.",year: 1838 },
    specNote: "Los cuartos de rodaja se agitan con el jerez y el azúcar; los otros dos cuartos van de garnish.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/sherry-cobbler/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2895/sherry-cobbler" }]
  },
  {
    id: "whisky-cobbler", name: "Whisky Cobbler", family: "Cobbler", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/whisky-cobbler.webp",thumb: "assets/cocktails/whisky-cobbler-256.webp",alt: "Ilustración de Whisky Cobbler",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey", "verano"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 45,unit: "ml",role: "base",note: "scotch blended" },
      { ingredientId: "cointreau",amount: 7.5,unit: "ml",role: "modifier",note: "la fuente pide curaçao seco" },
      { ingredientId: "peach-liqueur",amount: 7.5,unit: "ml",role: "modifier",note: "crème de pêche" },
      { ingredientId: "pineapple-liqueur",amount: 7.5,unit: "ml",role: "modifier" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Highball", garnish: "Ramillete de menta, rodaja de naranja deshidratada y nuez moscada rallada; con pajita",
    profile: ["fruity", "sweet"], difficulty: 2,
    origin: { text: "Un Whiskey Cobbler ya figura en el libro de Jerry Thomas de 1862; esta spec es una versión moderna de Difford's.",year: 1862 },
    specNote: "Sin cítrico ni jarabe: los licores endulzan. Se agita en churn con el crushed hasta escarchar el vaso.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2763/whisky-cobbler" }]
  },
  {
    id: "john-collins", name: "John Collins", family: "Collins", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/john-collins.webp",thumb: "assets/cocktails/john-collins-256.webp",alt: "Ilustración de John Collins",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin", "highballs"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 30,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "soda",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de limón y cereza marrasquino",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    origin: { text: "Se atribuye a John Collins, jefe de camareros del Limmer's Hotel de Londres, en el siglo XIX." },
    specNote: "La IBA indica que con gin Old Tom pasa a ser un Tom Collins.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/john-collins/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1069/john-collins" }]
  },
  {
    id: "singapore-sling", name: "Singapore Sling", family: "Collins", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/singapore-sling.webp",thumb: "assets/cocktails/singapore-sling-256.webp",alt: "Ilustración de Singapore Sling",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin", "verano"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "cherry-liqueur",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "cointreau",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "benedictine",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "pineapple",amount: 120,unit: "ml",role: "mixer" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "grenadine",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Hurricane", garnish: "Piña y cereza marrasquino",
    profile: ["fruity", "sweet", "herbal"], difficulty: 2,
    origin: { text: "Raffles Hotel, Singapur, 1915.",year: 1915 },
    specNote: "La IBA cuela en copa Hurricane sin indicar hielo; se sirve con cubos, como en barra.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/singapore-sling/" }, { label: "Punch",url: "https://punchdrink.com/recipes/singapore-sling/" }]
  },
  {
    id: "aviation", name: "Aviation", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/aviation.webp",thumb: "assets/cocktails/aviation-256.webp",alt: "Ilustración de Aviation",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "maraschino",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "creme-de-violette",amount: 1,unit: "barspoon",role: "modifier" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Cereza marrasquino (opcional)",
    profile: ["sour", "citrus", "dry"], difficulty: 2,
    origin: { text: "Hugo R. Ensslin la publicó en Nueva York en 1916.",year: 1916 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/aviation/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/127/aviation-cocktail-diffords-recipe" }]
  },
  {
    id: "between-the-sheets", name: "Between the Sheets", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/between-the-sheets.webp",thumb: "assets/cocktails/between-the-sheets-256.webp",alt: "Ilustración de Between the Sheets",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy", parentId: "sidecar",
    ingredients: [
      { ingredientId: "rum",amount: 30,unit: "ml",role: "base",note: "Ron blanco" },
      { ingredientId: "cognac",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "cointreau",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 20,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Primera receta impresa en 1929; la versión con coñac y ron se fijó en la década de 1930.",year: 1929 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/between-the-sheets/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/209/between-the-sheets" }]
  },
  {
    id: "brandy-crusta", name: "Brandy Crusta", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/brandy-crusta.webp",thumb: "assets/cocktails/brandy-crusta-256.webp",alt: "Ilustración de Brandy Crusta",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 52.5,unit: "ml",role: "base",note: "IBA pide brandy" },
      { ingredientId: "maraschino",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "cointreau",amount: 1,unit: "barspoon",role: "modifier",note: "IBA pide curaçao" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 1,unit: "barspoon",role: "sweetener" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none" }, glass: "Copa cóctel delgada", garnish: "Borde de azúcar blanca y piel de naranja o limón enroscada dentro de la copa",
    profile: ["sour", "citrus", "spiced"], difficulty: 3,
    origin: { text: "Joseph Santini, Nueva Orleans, década de 1850; impresa por Jerry Thomas en 1862.",year: 1862 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/brandy-crusta/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/310/brandy-crusta" }]
  },
  {
    id: "casino", name: "Casino", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/casino.webp",thumb: "assets/cocktails/casino-256.webp",alt: "Ilustración de Casino",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "old-tom-gin",amount: 40,unit: "ml",role: "base" },
      { ingredientId: "maraschino",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 10,unit: "ml",role: "acid" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de limón y cereza marrasquino",
    profile: ["sour", "dry", "citrus"], difficulty: 1,
    origin: { text: "Primera receta impresa en 1909; Hugo Ensslin la recoge en 1916.",year: 1909 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/casino/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2332/casino" }]
  },
  {
    id: "cosmopolitan", name: "Cosmopolitan", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/cosmopolitan.webp",thumb: "assets/cocktails/cosmopolitan-256.webp",alt: "Ilustración de Cosmopolitan",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "citrus-vodka",amount: 40,unit: "ml",role: "base" },
      { ingredientId: "cointreau",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "cranberry-juice",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "shake", ice: { serve: "none" }, glass: "Copa cóctel grande", garnish: "Twist de limón",
    profile: ["sour", "fruity", "citrus"], difficulty: 1,
    origin: { text: "Toby Cecchini, The Odeon, Nueva York, 1988.",year: 1988 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/cosmopolitan/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3387/cosmopolitan-cocktail-toby-cecchinis-recipe" }]
  },
  {
    id: "final-ward", name: "Final Ward", family: "Daisy", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/final-ward.webp",thumb: "assets/cocktails/final-ward-256.webp",alt: "Ilustración de Final Ward",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", parentId: "last-word",
    ingredients: [
      { ingredientId: "rye",amount: 22.5,unit: "ml",role: "base",note: "Rye de 50 %" },
      { ingredientId: "green-chartreuse",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupe", garnish: "Twist de limón descartado y cerezas marrasquino",
    profile: ["sour", "herbal", "citrus"], difficulty: 1,
    origin: { text: "Phil Ward, Death & Co., Nueva York, 2007.",year: 2007 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2406/final-ward" }, { label: "Punch",url: "https://punchdrink.com/recipes/final-ward/" }]
  },
  {
    id: "grand-margarita", name: "Grand Margarita", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/grand-margarita.webp",thumb: "assets/cocktails/grand-margarita-256.webp",alt: "Ilustración de Grand Margarita",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "tequila", parentId: "margarita",
    ingredients: [
      { ingredientId: "tequila",amount: 45,unit: "ml",role: "base",note: "100 % agave" },
      { ingredientId: "orange-cognac-liqueur",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Borde de sal marina y rodaja de lima",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Popularizada por la cadena El Torito en California en los años 80." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/grand-margarita/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/889/cadillac-margarita-aka-grand-margarita" }]
  },
  {
    id: "hemingway-special", name: "Hemingway Special", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/hemingway-special.webp",thumb: "assets/cocktails/hemingway-special-256.webp",alt: "Ilustración de Hemingway Special",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "rum", parentId: "daiquiri",
    ingredients: [
      { ingredientId: "rum",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "grapefruit",amount: 40,unit: "ml",role: "acid" },
      { ingredientId: "maraschino",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel grande", garnish: "Sin garnish",
    profile: ["sour", "citrus", "dry"], difficulty: 1,
    origin: { text: "El Floridita, La Habana, creado para Ernest Hemingway." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/hemingway-special/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/954/hemingway-special-daiquiri-papa-doble" }]
  },
  {
    id: "last-word", name: "Last Word", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/last-word.webp",thumb: "assets/cocktails/last-word-256.webp",alt: "Ilustración de Last Word",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 22.5,unit: "ml",role: "base" },
      { ingredientId: "green-chartreuse",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["sour", "herbal", "citrus"], difficulty: 1,
    origin: { text: "Detroit Athletic Club, 1916; recuperado en Seattle en 2003.",year: 1916 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/last-word/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1133/last-word" }]
  },
  {
    id: "mary-pickford", name: "Mary Pickford", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mary-pickford.webp",thumb: "assets/cocktails/mary-pickford-256.webp",alt: "Ilustración de Mary Pickford",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "Ron blanco" },
      { ingredientId: "pineapple",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grenadine",amount: 5,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["fruity", "sweet"], difficulty: 1,
    origin: { text: "Fred Kaufman, Hotel Nacional de Cuba, La Habana, década de 1920." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/mary-pickford/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1268/mary-pickford-cocktail" }]
  },
  {
    id: "naked-and-famous", name: "Naked and Famous", family: "Daisy", source: "author", validation: "verified",
    image: { src: "assets/cocktails/naked-and-famous.webp",thumb: "assets/cocktails/naked-and-famous-256.webp",alt: "Ilustración de Naked and Famous",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "mezcal",
    ingredients: [
      { ingredientId: "mezcal",amount: 22.5,unit: "ml",role: "base" },
      { ingredientId: "yellow-chartreuse",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "aperol",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["sour", "herbal", "bitter", "citrus"], difficulty: 1,
    origin: { text: "Joaquín Simó, Death & Co., Nueva York, 2011.",year: 2011 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/naked-and-famous/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3640/naked-and-famous" }]
  },
  {
    id: "paradise", name: "Paradise", family: "Daisy", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/paradise.webp",thumb: "assets/cocktails/paradise-256.webp",alt: "Ilustración de Paradise",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "apricot-liqueur",amount: 20,unit: "ml",role: "sweetener",note: "IBA lo llama apricot brandy" },
      { ingredientId: "orange",amount: 15,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["fruity", "sweet"], difficulty: 1,
    origin: { text: "Publicado por Harry McElhone en 1922 y reformulado en la Savoy en 1930.",year: 1922 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/paradise/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1466/paradise" }]
  },
  {
    id: "alexander", name: "Alexander", family: "Digestivo", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/alexander.webp",thumb: "assets/cocktails/alexander-256.webp",alt: "Ilustración de Alexander",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "creme-de-cacao-dark",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "cream",amount: 30,unit: "ml",role: "texture" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Nuez moscada recién rallada",
    profile: ["sweet"], difficulty: 2,
    origin: { text: "La versión con brandy aparece en el libro de Harry MacElhone de 1923; el Alexander original llevaba gin.",year: 1923 },
    specNote: "Spec IBA en partes iguales, con crema de cacao oscura.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/alexander/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/307/brandy-alexander" }]
  },
  {
    id: "french-connection", name: "French Connection", family: "Digestivo", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/french-connection.webp",thumb: "assets/cocktails/french-connection-256.webp",alt: "Ilustración de French Connection",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 35,unit: "ml",role: "base" },
      { ingredientId: "amaretto",amount: 35,unit: "ml",role: "modifier" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Sin garnish",
    profile: ["spirit-forward", "sweet"], difficulty: 1,
    origin: { text: "Toma el nombre de la película de 1971; aparece impreso en 1976.",year: 1976 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/french-connection/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2415/french-connection" }]
  },
  {
    id: "godfather", name: "Godfather", family: "Digestivo", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/godfather.webp",thumb: "assets/cocktails/godfather-256.webp",alt: "Ilustración de Godfather",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 60,unit: "ml",role: "base",note: "blended" },
      { ingredientId: "amaretto",amount: 20,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Twist de piel de naranja",
    profile: ["spirit-forward", "sweet"], difficulty: 1,
    origin: { text: "Clásico de los años setenta ligado a la novela y la película; primera mención impresa en 1976.",year: 1976 },
    specNote: "Difford's sugiere dos gotas opcionales de amargo Boker's; se omiten por no estar en el catálogo.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/864/godfather-cocktail" }]
  },
  {
    id: "stinger", name: "Stinger", family: "Digestivo", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/stinger.webp",thumb: "assets/cocktails/stinger-256.webp",alt: "Ilustración de Stinger",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "cognac",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "creme-de-menthe-white",amount: 20,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Hoja de menta opcional",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 1,
    origin: { text: "Figura en el manual de Jacques Straub de 1913; se popularizó en los años veinte.",year: 1913 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/stinger/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1874/stinger" }]
  },
  {
    id: "morning-glory-fizz", name: "Morning Glory Fizz", family: "Fizz", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/morning-glory-fizz.webp",thumb: "assets/cocktails/morning-glory-fizz-256.webp",alt: "Ilustración de Morning Glory Fizz",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 60,unit: "ml",role: "base",note: "Single malt de Speyside, del congelador." },
      { ingredientId: "absinthe",amount: 2.5,unit: "ml",role: "modifier" },
      { ingredientId: "lemon",amount: 20,unit: "ml",role: "acid" },
      { ingredientId: "lime",amount: 10,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "egg-white",amount: 20,unit: "ml",role: "texture" },
      { ingredientId: "soda",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true,dryShake: true }, glass: "Highball", garnish: "Rodaja de lima",
    profile: ["fizz", "citrus", "herbal", "sparkling"], difficulty: 3,
    origin: { text: "Aparece en dos recetarios de 1884, como trago restaurador de la mañana.",year: 1884 },
    specNote: "Jarabe 2:1 de 15 ml convertido a 22,5 ml de jarabe 1:1. La fuente no da cantidad de soda; 60 ml como volumen nominal.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1364/morning-glory-fizz" }, { label: "Punch",url: "https://punchdrink.com/recipes/morning-glory-fizz/" }]
  },
  {
    id: "ramos-fizz", name: "Ramos Fizz", family: "Fizz", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/ramos-fizz.webp",thumb: "assets/cocktails/ramos-fizz-256.webp",alt: "Ilustración de Ramos Fizz",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin", parentId: "gin-fizz",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "cream",amount: 60,unit: "ml",role: "texture" },
      { ingredientId: "egg-white",amount: 30,unit: "ml",role: "texture" },
      { ingredientId: "orange-flower-water",amount: 3,unit: "dash",role: "modifier" },
      { ingredientId: "vanilla-extract",amount: 2,unit: "drop",role: "modifier",note: "Dos gotas en la fuente." },
      { ingredientId: "soda",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "none",dryShake: true }, glass: "Highball", garnish: "Sin garnish",
    profile: ["fizz", "citrus", "sparkling", "sweet"], difficulty: 3,
    origin: { text: "Henry Ramos, Nueva Orleans, 1888.",year: 1888 },
    specNote: "Se agita con hielo dos minutos, se cuela y se agita en seco un minuto más. La IBA no da cantidad de soda; 60 ml como volumen nominal.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/ramos-fizz/" }, { label: "Punch",url: "https://punchdrink.com/recipes/ramos-gin-fizz/" }]
  },
  {
    id: "silver-fizz", name: "Silver Fizz", family: "Fizz", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/silver-fizz.webp",thumb: "assets/cocktails/silver-fizz-256.webp",alt: "Ilustración de Silver Fizz",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin", parentId: "gin-fizz",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 30,unit: "ml",role: "acid",alternatives: [{ ingredientId: "lime",amount: 30,unit: "ml",note: "La fuente admite limón o lima." }] },
      { ingredientId: "simple-syrup",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "egg-white",amount: 20,unit: "ml",role: "texture" },
      { ingredientId: "soda",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true,dryShake: true }, glass: "Highball", garnish: "Cuarto de rodaja de limón en el borde",
    profile: ["fizz", "citrus", "sparkling"], difficulty: 2,
    origin: { text: "Clásico de mediados del siglo XIX." },
    specNote: "Jarabe 2:1 de 20 ml convertido a 30 ml de jarabe 1:1. Se omite el bitter de ginseng opcional de la fuente. El vaso va un minuto al congelador antes de la soda.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1823/silver-fizz" }, { label: "Art of Drink",url: "https://www.artofdrink.com/cocktail/silver-fizz" }]
  },
  {
    id: "porto-flip", name: "Porto Flip", family: "Flip", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/porto-flip.webp",thumb: "assets/cocktails/porto-flip-256.webp",alt: "Ilustración de Porto Flip",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "cognac",amount: 15,unit: "ml",role: "modifier",note: "la fuente pide brandy" },
      { ingredientId: "tawny-port",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "egg-yolk",amount: 10,unit: "ml",role: "texture" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Nuez moscada recién rallada",
    profile: ["sweet"], difficulty: 2,
    origin: { text: "El Port Wine Flip figura en la guía de Jerry Thomas de 1887.",year: 1887 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/porto-flip/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2546/porto-flip" }]
  },
  {
    id: "batanga", name: "Batanga", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/batanga.webp",thumb: "assets/cocktails/batanga-256.webp",alt: "Ilustración de Batanga",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "tequila", parentId: "cuba-libre",
    ingredients: [
      { ingredientId: "salt",amount: 1,unit: "pinch",role: "modifier",note: "Una pizca de sal de mar, disuelta en la lima." },
      { ingredientId: "lime",amount: 12.5,unit: "ml",role: "acid" },
      { ingredientId: "tequila",amount: 60,unit: "ml",role: "base",note: "Blanco." },
      { ingredientId: "cola",amount: 105,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Collins", garnish: "Borde de sal",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    origin: { text: "Don Javier Delgado Corona, bar La Capilla, Tequila (Jalisco), 1961.",year: 1961 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/540/batanga" }, { label: "Wikipedia",url: "https://en.wikipedia.org/wiki/Batanga_(cocktail)" }]
  },
  {
    id: "bicicletta", name: "Bicicletta", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bicicletta.webp",thumb: "assets/cocktails/bicicletta-256.webp",alt: "Ilustración de Bicicletta",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv", "verano", "highballs"], baseSpirit: "bitter", parentId: "spritz",
    ingredients: [
      { ingredientId: "campari",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "dry-white-wine",amount: 2,unit: "oz",role: "modifier" },
      { ingredientId: "soda",amount: 2,unit: "oz",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Copa de vino", garnish: "Rodaja de naranja",
    profile: ["low-abv", "bitter", "sparkling", "highball"], difficulty: 1,
    origin: { text: "Variante milanesa del spritz, también llamada Veneziano Spritz; el nombre alude a la vuelta a casa en bicicleta." },
    specNote: "Spec de Punch (nombre exacto). Soda: 2 oz como volumen nominal. Difford's la publica como Bicicletta Spritz, con 40 ml de cada parte.",
    references: [{ label: "Punch",url: "https://punchdrink.com/recipes/bicicletta/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4877/bicicletta-spritz" }]
  },
  {
    id: "bloody-maria", name: "Bloody Maria", family: "Highball", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/bloody-maria.webp",thumb: "assets/cocktails/bloody-maria-256.webp",alt: "Ilustración de Bloody Maria",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "tequila", parentId: "bloody-mary",
    ingredients: [
      { ingredientId: "tequila",amount: 60,unit: "ml",role: "base",note: "Reposado, 100 % agave." },
      { ingredientId: "tomato-juice",amount: 120,unit: "ml",role: "mixer" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "hot-sauce",amount: 8,unit: "drop",role: "modifier",note: "Ocho gotas en la fuente." },
      { ingredientId: "worcestershire",amount: 4,unit: "dash",role: "modifier" },
      { ingredientId: "horseradish",amount: 0.5,unit: "barspoon",role: "modifier" },
      { ingredientId: "tawny-port",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "celery-salt",amount: 2,unit: "pinch",role: "modifier",note: "Dos pizcas." },
      { ingredientId: "black-pepper",amount: 2,unit: "unit",role: "modifier",note: "Dos moliendas." }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Collins", garnish: "Borde de sal y pimienta, gajo de lima, cilantro y rama de apio",
    profile: ["spiced", "citrus"], difficulty: 2,
    specNote: "La fuente pide hacer rodar la coctelera con hielo en vez de agitarla. El borde se humedece con lima o naranja. Salsa picante: la fuente pide 8 gotas; aquí 2 dash.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/248/bloody-maria" }]
  },
  {
    id: "bloody-mary", name: "Bloody Mary", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bloody-mary.webp",thumb: "assets/cocktails/bloody-mary-256.webp",alt: "Ilustración de Bloody Mary",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "tomato-juice",amount: 90,unit: "ml",role: "mixer" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "worcestershire",amount: 2,unit: "dash",role: "modifier" },
      { ingredientId: "hot-sauce",amount: 2,unit: "dash",role: "modifier",optional: true,note: "Al gusto; la fuente no fija cantidad." },
      { ingredientId: "celery-salt",amount: 1,unit: "pinch",role: "modifier",optional: true,note: "Una pizca, al gusto." },
      { ingredientId: "black-pepper",amount: 1,unit: "unit",role: "modifier",optional: true,note: "Una molienda, al gusto." }
    ],
    method: "stir", ice: { serve: "cubes" }, glass: "Highball", garnish: "Apio y gajo de limón (opcionales)",
    profile: ["citrus", "spiced"], difficulty: 1,
    specNote: "La IBA deja Tabasco, sal de apio y pimienta al gusto; sus cantidades aquí son nominales. La IBA no indica hielo en el vaso; se sirve con cubos, como en barra.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/bloody-mary/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/251/bloody-mary-modern-recipe" }]
  },
  {
    id: "fernandito", name: "Fernandito", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/fernandito.webp",thumb: "assets/cocktails/fernandito-256.webp",alt: "Ilustración de Fernandito",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "fernet",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "cola",amount: 100,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned doble", garnish: "Sin decoración",
    profile: ["highball", "bitter", "herbal"], difficulty: 1,
    origin: { text: "Córdoba, Argentina; Difford's lo vincula a Oscar Becerra en los años setenta." },
    specNote: "La IBA completa con cola sin dar volumen; 100 ml como volumen nominal.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/fernandito/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/17620/fernet-and-coke" }]
  },
  {
    id: "greyhound", name: "Greyhound", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/greyhound.webp",thumb: "assets/cocktails/greyhound-256.webp",alt: "Ilustración de Greyhound",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "grapefruit",amount: 45,unit: "ml",role: "acid",note: "Pomelo rosado." },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grapefruit-bitters",amount: 4,unit: "drop",role: "bitters",note: "Cuatro gotas en la fuente." }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Rodaja de pomelo",
    profile: ["citrus", "dry"], difficulty: 1,
    origin: { text: "Aparece en recetarios estadounidenses de 1976 y 1977; es un Salty Dog sin sal.",year: 1976 },
    specNote: "Jarabe 2:1 de 5 ml convertido a 7,5 ml de jarabe 1:1.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/en-au/cocktails/recipe/919/greyhound" }, { label: "Punch",url: "https://punchdrink.com/recipes/greyhound/" }]
  },
  {
    id: "long-island-iced-tea", name: "Long Island Iced Tea", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/long-island-iced-tea.webp",thumb: "assets/cocktails/long-island-iced-tea-256.webp",alt: "Ilustración de Long Island Iced Tea",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 15,unit: "ml",role: "base" },
      { ingredientId: "tequila",amount: 15,unit: "ml",role: "base" },
      { ingredientId: "rum",amount: 15,unit: "ml",role: "base",note: "Ron blanco." },
      { ingredientId: "gin-london-dry",amount: 15,unit: "ml",role: "base" },
      { ingredientId: "cointreau",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "lemon",amount: 25,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "cola",amount: 60,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de limón (opcional)",
    profile: ["highball", "citrus", "sweet"], difficulty: 1,
    origin: { text: "Atribuido a Robert Butt, del Oak Beach Inn de Babylon (Nueva York), hacia 1972.",year: 1972 },
    specNote: "La IBA no da cantidad de cola; 60 ml como volumen nominal.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/long-island-iced-tea/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1190/long-island-iced-tea" }]
  },
  {
    id: "paloma", name: "Paloma", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/paloma.webp",thumb: "assets/cocktails/paloma-256.webp",alt: "Ilustración de Paloma",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "tequila",
    ingredients: [
      { ingredientId: "tequila",amount: 50,unit: "ml",role: "base",note: "100 % agave." },
      { ingredientId: "lime",amount: 5,unit: "ml",role: "acid" },
      { ingredientId: "salt",amount: 1,unit: "pinch",role: "modifier",note: "Una pizca." },
      { ingredientId: "grapefruit-soda",amount: 100,unit: "ml",role: "mixer",top: true,note: "Soda de pomelo rosado." }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Rodaja de lima",
    profile: ["highball", "citrus", "sparkling"], difficulty: 1,
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/paloma/" }, { label: "Punch",url: "https://punchdrink.com/recipes/paloma/" }]
  },
  {
    id: "salty-dog", name: "Salty Dog", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/salty-dog.webp",thumb: "assets/cocktails/salty-dog-256.webp",alt: "Ilustración de Salty Dog",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "vodka", parentId: "greyhound",
    ingredients: [
      { ingredientId: "vodka",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "grapefruit",amount: 50,unit: "ml",role: "acid",note: "Pomelo rosado." },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grapefruit-bitters",amount: 4,unit: "drop",role: "bitters",optional: true,note: "Cuatro gotas en la fuente." },
      { ingredientId: "salt",amount: 1,unit: "pinch",role: "modifier",note: "Una pizca o cuatro gotas de solución salina." }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Highball", garnish: "Borde de sal y rodaja de pomelo",
    profile: ["citrus", "dry"], difficulty: 1,
    origin: { text: "De fines de los años 50; figura en un recetario de Ted Saucier de 1962.",year: 1962 },
    specNote: "Jarabe 2:1 de 5 ml convertido a 7,5 ml de jarabe 1:1. El borde se humedece con pomelo antes de la sal.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1735/salty-dog" }, { label: "Wikipedia",url: "https://en.wikipedia.org/wiki/Salty_dog_(cocktail)" }]
  },
  {
    id: "sea-breeze", name: "Sea Breeze", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/sea-breeze.webp",thumb: "assets/cocktails/sea-breeze-256.webp",alt: "Ilustración de Sea Breeze",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 40,unit: "ml",role: "base" },
      { ingredientId: "cranberry-juice",amount: 120,unit: "ml",role: "mixer" },
      { ingredientId: "grapefruit",amount: 30,unit: "ml",role: "acid" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Piel de naranja y cereza",
    profile: ["highball", "fruity", "citrus"], difficulty: 1,
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/sea-breeze/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1763/sea-breeze" }]
  },
  {
    id: "sex-on-the-beach", name: "Sex on the Beach", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/sex-on-the-beach.webp",thumb: "assets/cocktails/sex-on-the-beach-256.webp",alt: "Ilustración de Sex on the Beach",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 40,unit: "ml",role: "base" },
      { ingredientId: "peach-liqueur",amount: 20,unit: "ml",role: "modifier" },
      { ingredientId: "orange",amount: 40,unit: "ml",role: "mixer" },
      { ingredientId: "cranberry-juice",amount: 40,unit: "ml",role: "mixer" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Media rodaja de naranja",
    profile: ["highball", "fruity", "sweet"], difficulty: 1,
    origin: { text: "Popular desde los años 80; sin creador conocido." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/sex-on-the-beach/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4266/sex-on-the-beach-diffords-recipe" }]
  },
  {
    id: "spritz", name: "Spritz", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/spritz.webp",thumb: "assets/cocktails/spritz-256.webp",alt: "Ilustración de Spritz",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv", "verano", "highballs"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "sparkling-wine",amount: 90,unit: "ml",role: "base",note: "La IBA pide prosecco" },
      { ingredientId: "aperol",amount: 60,unit: "ml",role: "modifier" },
      { ingredientId: "soda",amount: 30,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Copa de vino", garnish: "Rodaja de naranja",
    profile: ["low-abv", "bitter", "sparkling", "citrus"], difficulty: 1,
    specNote: "La IBA pide un chorro de soda sin volumen; 30 ml como volumen nominal.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/spritz/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2908/spritz" }]
  },
  {
    id: "tequila-sunrise", name: "Tequila Sunrise", family: "Highball", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/tequila-sunrise.webp",thumb: "assets/cocktails/tequila-sunrise-256.webp",alt: "Ilustración de Tequila Sunrise",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "tequila",
    ingredients: [
      { ingredientId: "tequila",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "orange",amount: 90,unit: "ml",role: "mixer" },
      { ingredientId: "grenadine",amount: 15,unit: "ml",role: "sweetener",note: "Se vierte al final, sin remover, para el degradé." }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Highball", garnish: "Media rodaja de naranja o piel de naranja",
    profile: ["highball", "fruity", "sweet"], difficulty: 1,
    origin: { text: "La versión con naranja nació en el Trident de Sausalito (California) hacia 1970; la original es de Tijuana, hacia 1930.",year: 1970 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/tequila-sunrise/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1935/tequila-sunrise" }]
  },
  {
    id: "georgia-mint-julep", name: "Georgia Mint Julep", family: "Julep", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/georgia-mint-julep.webp",thumb: "assets/cocktails/georgia-mint-julep-256.webp",alt: "Ilustración de Georgia Mint Julep",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey", "verano"], baseSpirit: "whiskey", parentId: "mint-julep",
    ingredients: [
      { ingredientId: "mint",amount: 12,unit: "leaf",role: "modifier" },
      { ingredientId: "bourbon",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "peach-liqueur",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" },
      { ingredientId: "soda",amount: 15,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "crushed",chilledGlass: true }, glass: "Collins", garnish: "Ramillete de menta",
    profile: ["fruity", "herbal", "sweet"], difficulty: 2,
    origin: { text: "Julep del sur de Estados Unidos; su forma antigua usaba aguardiente de durazno." },
    specNote: "Difford's pide 5 ml de jarabe 2:1; convertido a 7,5 ml de jarabe 1:1. La soda, 15 ml, es la que publica la fuente.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/829/georgia-mint-julep" }, { label: "Wikipedia",url: "https://en.wikipedia.org/wiki/Mint_julep" }]
  },
  {
    id: "prescription-julep", name: "Prescription Julep", family: "Julep", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/prescription-julep.webp",thumb: "assets/cocktails/prescription-julep-256.webp",alt: "Ilustración de Prescription Julep",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "brandy", parentId: "mint-julep",
    ingredients: [
      { ingredientId: "mint",amount: 7,unit: "leaf",role: "modifier" },
      { ingredientId: "cognac",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "rye",amount: 15,unit: "ml",role: "base",note: "rye de 50 % (100 proof)" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener",note: "la fuente pide jarabe de azúcar morena o demerara" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Vaso julep", garnish: "Piel de naranja exprimida y descartada; ramillete de menta con azúcar flor",
    profile: ["spirit-forward", "herbal"], difficulty: 2,
    origin: { text: "Publicado en Harper's Monthly en 1857 como guiño a los orígenes medicinales del julep.",year: 1857 },
    specNote: "Difford's pide 7,5 ml de jarabe 2:1 de azúcar morena; convertido a 10 ml de jarabe 1:1 (11,25 redondeado).",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4629/prescription-julep" }, { label: "Punch",url: "https://punchdrink.com/recipes/prescription-julep/" }]
  },
  {
    id: "bobby-burns", name: "Bobby Burns", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bobby-burns.webp",thumb: "assets/cocktails/bobby-burns-256.webp",alt: "Ilustración de Bobby Burns",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 45,unit: "ml",role: "base",note: "Scotch blended." },
      { ingredientId: "sweet-vermouth",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "benedictine",amount: 7.5,unit: "ml",role: "sweetener" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Piel de limón exprimida y descartada; cereza marrasquino",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 2,
    origin: { text: "Harry Craddock lo publica en 1930 en el Savoy Cocktail Book; el nombre homenajea al poeta Robert Burns.",year: 1930 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/280/bobby-burns" }, { label: "Wikipedia",url: "https://en.wikipedia.org/wiki/Bobby_Burns_(drink)" }]
  },
  {
    id: "brooklyn", name: "Brooklyn", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/brooklyn.webp",thumb: "assets/cocktails/brooklyn-256.webp",alt: "Ilustración de Brooklyn",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye",amount: 45,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "dry-vermouth",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "french-amer",amount: 10,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 10,unit: "ml",role: "sweetener" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Cereza marrasquino",
    profile: ["spirit-forward", "dry", "bitter"], difficulty: 2,
    origin: { text: "Jacob Grohusko lo publica en 1908 con vermut rojo; la versión con vermut seco aparece con Straub en 1913.",year: 1908 },
    specNote: "Difford's añade 10 ml de agua fría si el hielo está seco; con hielo húmedo se omite y aquí no se incluye.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2785/brooklyn" }, { label: "Punch",url: "https://punchdrink.com/recipes/brooklyn/" }]
  },
  {
    id: "de-la-louisiane", name: "De La Louisiane", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/de-la-louisiane.webp",thumb: "assets/cocktails/de-la-louisiane-256.webp",alt: "Ilustración de De La Louisiane",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "benedictine",amount: 0.75,unit: "oz",role: "sweetener" },
      { ingredientId: "sweet-vermouth",amount: 0.75,unit: "oz",role: "modifier" },
      { ingredientId: "absinthe",amount: 3,unit: "dash",role: "modifier" },
      { ingredientId: "peychauds",amount: 3,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Tres cerezas al brandy",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 2,
    origin: { text: "Cóctel de la casa del Restaurant de la Louisiane, Nueva Orleans; Stanley Clisby Arthur lo recoge en 1937.",year: 1937 },
    references: [{ label: "Punch",url: "https://punchdrink.com/recipes/de-la-louisiane/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2985/la-louisiane" }]
  },
  {
    id: "fanciulli", name: "Fanciulli", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/fanciulli.webp",thumb: "assets/cocktails/fanciulli-256.webp",alt: "Ilustración de Fanciulli",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye",amount: 22.5,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "bourbon",amount: 22.5,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "fernet",amount: 7.5,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Piel de naranja exprimida y descartada; cereza marrasquino",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 2,
    origin: { text: "Albert Stevens Crockett lo recoge en 1931 entre las bebidas del antiguo bar del Waldorf, en Nueva York.",year: 1931 },
    specNote: "Difford's añade 3 gotas de solución salina o una pizca de sal; aquí no se incluye. Difford's pide copa Nick & Nora helada y a la vez colar sobre hielo; se sirve sin hielo.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/25114/fanciulli" }, { label: "Kindred Cocktails",url: "https://kindredcocktails.com/cocktail/fanciulli-manhattan" }]
  },
  {
    id: "greenpoint", name: "Greenpoint", family: "Manhattan", source: "author", validation: "verified",
    image: { src: "assets/cocktails/greenpoint.webp",thumb: "assets/cocktails/greenpoint-256.webp",alt: "Ilustración de Greenpoint",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "brooklyn",
    ingredients: [
      { ingredientId: "rye",amount: 50,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "yellow-chartreuse",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "sweet-vermouth",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters" },
      { ingredientId: "orange-bitters",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Piel de naranja",
    profile: ["spirit-forward", "herbal", "spiced"], difficulty: 2,
    origin: { text: "Michael McIlroy, Milk & Honey, Nueva York, 2006; pariente del Brooklyn.",year: 2006 },
    specNote: "El original de McIlroy usa piel de limón; Difford's prefiere naranja.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3635/greenpoint" }, { label: "Punch",url: "https://punchdrink.com/recipes/greenpoint/" }]
  },
  {
    id: "monte-carlo", name: "Monte Carlo", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/monte-carlo.webp",thumb: "assets/cocktails/monte-carlo-256.webp",alt: "Ilustración de Monte Carlo",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "rye",amount: 60,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "benedictine",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 1,
    origin: { text: "David Embury lo publica en 1948, agitado; hoy se revuelve y se sirve con hielo.",year: 1948 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2506/monte-carlo" }, { label: "VinePair",url: "https://vinepair.com/cocktail-college/monte-carlo/" }]
  },
  {
    id: "red-hook", name: "Red Hook", family: "Manhattan", source: "author", validation: "verified",
    image: { src: "assets/cocktails/red-hook.webp",thumb: "assets/cocktails/red-hook-256.webp",alt: "Ilustración de Red Hook",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "brooklyn",
    ingredients: [
      { ingredientId: "rye",amount: 50,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "vermouth-amaro",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 10,unit: "ml",role: "sweetener" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Cereza marrasquino",
    profile: ["spirit-forward", "bitter"], difficulty: 2,
    origin: { text: "Vincenzo Errico, Milk & Honey, Nueva York, entre 2003 y 2005; variación del Brooklyn con nombre de otro barrio.",year: 2003 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2892/red-hook" }, { label: "Punch",url: "https://punchdrink.com/recipes/red-hook/" }]
  },
  {
    id: "remember-the-maine", name: "Remember the Maine", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/remember-the-maine.webp",thumb: "assets/cocktails/remember-the-maine-256.webp",alt: "Ilustración de Remember the Maine",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "cherry-liqueur",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "absinthe",amount: 7.5,unit: "ml",role: "modifier",note: "Para enjuagar la copa; se descarta el exceso." }
    ],
    method: "stir", ice: { serve: "none" }, glass: "Copa coupé", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal", "fruity"], difficulty: 2,
    origin: { text: "Charles H. Baker la recoge en 1939; el nombre recuerda el hundimiento del acorazado Maine en La Habana en 1898.",year: 1939 },
    specNote: "La absenta se usa para enjuagar la copa y luego se descarta.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/remember-the-maine/" }, { label: "Punch",url: "https://punchdrink.com/recipes/remember-the-maine/" }]
  },
  {
    id: "tipperary", name: "Tipperary", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/tipperary.webp",thumb: "assets/cocktails/tipperary-256.webp",alt: "Ilustración de Tipperary",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "irish-whiskey",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 25,unit: "ml",role: "modifier" },
      { ingredientId: "green-chartreuse",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Rodaja de naranja",
    profile: ["spirit-forward", "herbal"], difficulty: 2,
    origin: { text: "Aparece impreso en 1916 en el recetario de Hugo Ensslin, a partes iguales; las versiones modernas suben el whiskey.",year: 1916 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/tipperary/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1958/tipperary-no1" }]
  },
  {
    id: "toronto", name: "Toronto", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/toronto.webp",thumb: "assets/cocktails/toronto-256.webp",alt: "Ilustración de Toronto",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "canadian-whisky",amount: 52.5,unit: "ml",role: "base" },
      { ingredientId: "fernet",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "maple-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Piel de naranja exprimida y descartada; cereza marrasquino",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 2,
    origin: { text: "Aparece como Fernet Cocktail en el libro de Robert Vermeire de 1922; Embury lo recoge en 1948.",year: 1922 },
    specNote: "Difford's añade 10 ml de agua fría si el hielo está seco; aquí no se incluye. Punch usa rye y jarabe demerara.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3442/toronto-cocktail" }, { label: "Punch",url: "https://punchdrink.com/recipes/toronto/" }]
  },
  {
    id: "vieux-carre", name: "Vieux Carré", family: "Manhattan", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/vieux-carre.webp",thumb: "assets/cocktails/vieux-carre-256.webp",alt: "Ilustración de Vieux Carré",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "manhattan",
    ingredients: [
      { ingredientId: "rye",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "cognac",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "benedictine",amount: 1,unit: "barspoon",role: "sweetener" },
      { ingredientId: "peychauds",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Piel de naranja y cereza marrasquino",
    profile: ["spirit-forward", "herbal", "spiced"], difficulty: 2,
    origin: { text: "Walter Bergeron, Hotel Monteleone, Nueva Orleans, 1938.",year: 1938 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/vieux-carre/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2048/vieux-carre" }]
  },
  {
    id: "adonis", name: "Adonis", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/adonis.webp",thumb: "assets/cocktails/adonis-256.webp",alt: "Ilustración de Adonis",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "fino-sherry",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 1,unit: "oz",role: "modifier" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Coupe", garnish: "Piel de naranja",
    profile: ["low-abv", "bitter"], difficulty: 2,
    origin: { text: "Waldorf-Astoria, Nueva York; nombrado por el musical Adonis de 1884." },
    specNote: "Spec de Punch, con fino y vermut rosso. Difford's usa palo cortado, amontillado y un toque de bitter rojo.",
    references: [{ label: "Punch",url: "https://punchdrink.com/recipes/adonis/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/18/adonis" }]
  },
  {
    id: "alaska", name: "Alaska", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/alaska.webp",thumb: "assets/cocktails/alaska-256.webp",alt: "Ilustración de Alaska",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "yellow-chartreuse",amount: 15,unit: "ml",role: "modifier",alternatives: [{ ingredientId: "genepy",amount: 15,unit: "ml",note: "Difford's acepta génépy" }] },
      { ingredientId: "water",amount: 10,unit: "ml",role: "mixer",optional: true,note: "Se omite si el hielo está húmedo" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Piel de naranja exprimida",
    profile: ["spirit-forward", "herbal"], difficulty: 1,
    origin: { text: "Aparece en el manual de Jacques Straub (1914); después en The Savoy Cocktail Book (1930).",year: 1914 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/33/alaska-savoy-recipe" }, { label: "Punch",url: "https://punchdrink.com/recipes/alaska/" }]
  },
  {
    id: "angel-face", name: "Angel Face", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/angel-face.webp",thumb: "assets/cocktails/angel-face-256.webp",alt: "Ilustración de Angel Face",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "apricot-liqueur",amount: 30,unit: "ml",role: "modifier",note: "La IBA lo llama apricot brandy" },
      { ingredientId: "apple-brandy",amount: 30,unit: "ml",role: "base",note: "Calvados" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["spirit-forward", "fruity", "sweet"], difficulty: 1,
    origin: { text: "Publicado en The Savoy Cocktail Book de Harry Craddock, Londres, 1930.",year: 1930 },
    specNote: "Partes iguales y batido, como la IBA; Difford's lo revuelve y añade agua para compensar la dilución.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/angel-face/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/521/angel-face" }]
  },
  {
    id: "astoria", name: "Astoria", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/astoria.webp",thumb: "assets/cocktails/astoria-256.webp",alt: "Ilustración de Astoria",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin", "low-abv"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "old-tom-gin",amount: 37.5,unit: "ml",role: "base",note: "Del congelador" },
      { ingredientId: "dry-vermouth",amount: 75,unit: "ml",role: "base",note: "Frío" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Martini", garnish: "Piel de limón exprimida",
    profile: ["dry", "low-abv", "herbal"], difficulty: 1,
    origin: { text: "Del bar del Waldorf-Astoria de Nueva York; recogido por Crockett en 1931. Martini de proporción invertida.",year: 1931 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2260/astoria" }, { label: "Punch",url: "https://punchdrink.com/recipes/astoria/" }]
  },
  {
    id: "bamboo", name: "Bamboo", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bamboo.webp",thumb: "assets/cocktails/bamboo-256.webp",alt: "Ilustración de Bamboo",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "fino-sherry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "dry-vermouth",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "sweet-vermouth",amount: 22.5,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Almendras tostadas",
    profile: ["low-abv", "dry"], difficulty: 1,
    origin: { text: "Primera mención en prensa en 1886; se atribuye a Louis Eppinger, Grand Hotel de Yokohama. Versión del Savoy, 1930.",year: 1886 },
    specNote: "Versión Savoy 1930 de Difford's, sin amargos.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2270/bamboo-savoys-1930-recipe" }, { label: "Punch",url: "https://punchdrink.com/recipes/bamboo/" }]
  },
  {
    id: "bijou", name: "Bijou", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bijou.webp",thumb: "assets/cocktails/bijou-256.webp",alt: "Ilustración de Bijou",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 25,unit: "ml",role: "base" },
      { ingredientId: "green-chartreuse",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "sweet-vermouth",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "orange-bitters",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Piel de limón exprimida y descartada; cereza marrasquino en brocheta",
    profile: ["spirit-forward", "herbal", "sweet"], difficulty: 1,
    origin: { text: "Fórmula de Harry Johnson, Bartender's Manual, 1900; el nombre significa joya en francés.",year: 1900 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3269/bijou-cocktail-diffords-recipe" }, { label: "Punch",url: "https://punchdrink.com/recipes/bijou/" }]
  },
  {
    id: "dirty-martini", name: "Dirty Martini", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/dirty-martini.webp",thumb: "assets/cocktails/dirty-martini-256.webp",alt: "Ilustración de Dirty Martini",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin", parentId: "dry-martini",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 60,unit: "ml",role: "base",note: "Del congelador" },
      { ingredientId: "dry-vermouth",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "olive-brine",amount: 15,unit: "ml",role: "modifier",note: "Salmuera de aceituna verde, fría" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Martini", garnish: "Aceitunas verdes en brocheta",
    profile: ["spirit-forward", "dry"], difficulty: 1,
    origin: { text: "Nueva York, hacia 1901, en el Waldorf Astoria; la salmuera aparece impresa en 1930.",year: 1901 },
    specNote: "Se omiten las 8 gotas opcionales de amargo de ginseng de Difford's. La salmuera se ajusta al gusto.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/650/dirty-martini" }]
  },
  {
    id: "french-martini", name: "French Martini", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/french-martini.webp",thumb: "assets/cocktails/french-martini-256.webp",alt: "Ilustración de French Martini",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vodka",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "raspberry-liqueur",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "pineapple",amount: 15,unit: "ml",role: "acid" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Aceite de piel de limón exprimido sobre la bebida",
    profile: ["fruity", "sweet"], difficulty: 1,
    origin: { text: "Nueva York, fines de los años 80; popular en Pravda y Balthazar hacia 1996.",year: 1989 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/french-martini/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/798/french-martini" }]
  },
  {
    id: "gibson", name: "Gibson", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/gibson.webp",thumb: "assets/cocktails/gibson-256.webp",alt: "Ilustración de Gibson",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin", parentId: "dry-martini",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 62.5,unit: "ml",role: "base" },
      { ingredientId: "dry-vermouth",amount: 12.5,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupé", garnish: "Dos cebollas encurtidas de cóctel en brocheta",
    profile: ["spirit-forward", "ultra-dry"], difficulty: 1,
    origin: { text: "Bohemian Club de San Francisco, 1898; Martini sin amargos con cebolla encurtida.",year: 1898 },
    specNote: "Proporción 5:1 de Difford's; Punch la sirve 2:1.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/830/gibson-dry-martini" }, { label: "Punch",url: "https://punchdrink.com/recipes/gibson/" }]
  },
  {
    id: "hanky-panky", name: "Hanky Panky", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/hanky-panky.webp",thumb: "assets/cocktails/hanky-panky-256.webp",alt: "Ilustración de Hanky Panky",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "fernet",amount: 7.5,unit: "ml",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 1,
    origin: { text: "Creado por Ada Coleman en el American Bar del hotel Savoy, Londres, hacia 1921.",year: 1921 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/hanky-panky/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/930/hanky-panky" }]
  },
  {
    id: "marguerite", name: "Marguerite", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/marguerite.webp",thumb: "assets/cocktails/marguerite-256.webp",alt: "Ilustración de Marguerite",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "dry-vermouth",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "cointreau",amount: 1.25,unit: "ml",role: "sweetener",note: "La fuente pide curaçao seco" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Piel de naranja o de limón exprimida",
    profile: ["spirit-forward", "dry"], difficulty: 1,
    origin: { text: "Primera receta conocida en Cocktails... How To Make Them, 1898; antecesor del Dry Martini.",year: 1898 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1258/marguerite" }, { label: "Punch",url: "https://punchdrink.com/recipes/plymouth-gin-marguerite/" }]
  },
  {
    id: "martinez", name: "Martinez", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/martinez.webp",thumb: "assets/cocktails/martinez-256.webp",alt: "Ilustración de Martinez",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 1,unit: "barspoon",role: "sweetener" },
      { ingredientId: "orange-bitters",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Piel de limón",
    profile: ["spirit-forward", "sweet", "herbal"], difficulty: 1,
    origin: { text: "Clásico estadounidense del siglo XIX, considerado antecesor del Martini." },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/martinez/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2490/martinez-with-london-dry-gin" }]
  },
  {
    id: "tuxedo", name: "Tuxedo", family: "Martini", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/tuxedo.webp",thumb: "assets/cocktails/tuxedo-256.webp",alt: "Ilustración de Tuxedo",artist: "barra de autor",style: "colored-pencil" },
    collections: ["martini-specs", "gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "old-tom-gin",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "dry-vermouth",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 0.5,unit: "barspoon",role: "sweetener" },
      { ingredientId: "absinthe",amount: 0.25,unit: "barspoon",role: "modifier" },
      { ingredientId: "orange-bitters",amount: 3,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Copa Martini", garnish: "Cereza y piel de limón",
    profile: ["spirit-forward", "dry", "herbal"], difficulty: 2,
    origin: { text: "Clásico de fines del siglo XIX; recogido en el Savoy Cocktail Book (1930).",year: 1900 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/tuxedo/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4602/tuxedo-cocktail-no2-savoy-and-duffys-recipe" }]
  },
  {
    id: "mexican-mule", name: "Mexican Mule", family: "Mule", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/mexican-mule.webp",thumb: "assets/cocktails/mexican-mule-256.webp",alt: "Ilustración de Mexican Mule",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "verano"], baseSpirit: "tequila", parentId: "moscow-mule",
    ingredients: [
      { ingredientId: "tequila",amount: 60,unit: "ml",role: "base",note: "Reposado, 100 % agave" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "ginger-beer",amount: 90,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Taza de cobre", garnish: "Rodaja de lima y ramillete de menta",
    profile: ["highball", "citrus", "spiced", "sparkling"], difficulty: 1,
    origin: { text: "Versión con tequila del Moscow Mule, también conocida como El Burro." },
    specNote: "Difford's pide 10 ml de jarabe 2:1; aquí son 15 ml de jarabe 1:1. Se llena con cubos hasta dos tercios y se corona con hielo picado. Vale también un vaso Collins.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1306/mexican-mule" }]
  },
  {
    id: "contessa", name: "Contessa", family: "Negroni", source: "author", validation: "verified",
    image: { src: "assets/cocktails/contessa.webp",thumb: "assets/cocktails/contessa-256.webp",alt: "Ilustración de Contessa",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations", "gin"], baseSpirit: "gin", parentId: "negroni",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "aperol",amount: 30,unit: "ml",role: "modifier",note: "Difford's indica Aperitivo Luxardo, de estilo Aperol" },
      { ingredientId: "dry-vermouth",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "dry", "citrus"], difficulty: 1,
    origin: { text: "Atribuido a John Gertsen, bar Drink, Boston." },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/13343/contessa" }]
  },
  {
    id: "kingston-negroni", name: "Kingston Negroni", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/kingston-negroni.webp",thumb: "assets/cocktails/kingston-negroni-256.webp",alt: "Ilustración de Kingston Negroni",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations"], baseSpirit: "rum", parentId: "negroni",
    ingredients: [
      { ingredientId: "rum-jamaican",amount: 30,unit: "ml",role: "base",note: "Ron jamaicano overproof de alambique, alto en ésteres" },
      { ingredientId: "sweet-vermouth",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "campari",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Rodaja de naranja",
    profile: ["spirit-forward", "bitter", "sweet"], difficulty: 1,
    origin: { text: "Joaquín Simó, Pouring Ribbons, Nueva York.",year: 2013 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3475/kingston-negroni" }, { label: "Punch",url: "https://punchdrink.com/recipes/kingston-negroni/" }]
  },
  {
    id: "mezcal-negroni", name: "Mezcal Negroni", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/mezcal-negroni.webp",thumb: "assets/cocktails/mezcal-negroni-256.webp",alt: "Ilustración de Mezcal Negroni",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations"], baseSpirit: "mezcal", parentId: "negroni",
    ingredients: [
      { ingredientId: "mezcal",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "campari",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "sweet-vermouth",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de naranja; aceituna verde opcional",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 1,
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3382/mezcal-negroni" }]
  },
  {
    id: "rabo-de-galo", name: "Rabo de Galo", family: "Negroni", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/rabo-de-galo.webp",thumb: "assets/cocktails/rabo-de-galo-256.webp",alt: "Ilustración de Rabo de Galo",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations"], baseSpirit: "cachaca",
    ingredients: [
      { ingredientId: "cachaca",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "sweet-vermouth",amount: 20,unit: "ml",role: "modifier",note: "La IBA indica Cinzano Rosso" },
      { ingredientId: "cynar",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "angostura",amount: 2,unit: "drop",role: "bitters",optional: true,note: "La IBA indica 2 gotas" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "herbal"], difficulty: 1,
    origin: { text: "São Paulo, mediados de los años cincuenta, tras la llegada de Cinzano a la ciudad (según Difford's).",year: 1955 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/rabo-de-galo/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3889/rabo-de-galo" }]
  },
  {
    id: "unusual-negroni", name: "Unusual Negroni", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/unusual-negroni.webp",thumb: "assets/cocktails/unusual-negroni-256.webp",alt: "Ilustración de Unusual Negroni",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations", "gin"], baseSpirit: "gin", parentId: "negroni",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "aperol",amount: 30,unit: "ml",role: "modifier",note: "Difford's indica Aperitivo Luxardo, de estilo Aperol" },
      { ingredientId: "lillet-blanc",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "stir", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de naranja",
    profile: ["spirit-forward", "bitter", "fruity"], difficulty: 1,
    origin: { text: "Adaptado de Charlotte Voisey, Estados Unidos.",year: 2011 },
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3049/unusual-negroni-cocktail" }, { label: "Kindred Cocktails",url: "https://kindredcocktails.com/cocktail/unusual-negroni" }]
  },
  {
    id: "white-negroni", name: "White Negroni", family: "Negroni", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/white-negroni.webp",thumb: "assets/cocktails/white-negroni-256.webp",alt: "Ilustración de White Negroni",artist: "barra de autor",style: "colored-pencil" },
    collections: ["negroni-variations", "gin"], baseSpirit: "gin", parentId: "negroni",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "gentian-liqueur",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "lillet-blanc",amount: 30,unit: "ml",role: "modifier" }
    ],
    method: "build", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de pomelo rosado",
    profile: ["spirit-forward", "bitter", "herbal", "dry"], difficulty: 1,
    origin: { text: "Wayne Collins en VinExpo, Burdeos, para Plymouth Gin; luego lo difundió el Pegu Club de Nueva York.",year: 2001 },
    specNote: "Difford's admite 3 gotas opcionales de solución salina; se omiten.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3420/white-negroni" }, { label: "Punch",url: "https://punchdrink.com/recipes/white-negroni/" }]
  },
  {
    id: "improved-whiskey-cocktail", name: "Improved Whiskey Cocktail", family: "Old Fashioned", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/improved-whiskey-cocktail.webp",thumb: "assets/cocktails/improved-whiskey-cocktail-256.webp",alt: "Ilustración de Improved Whiskey Cocktail",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey", parentId: "old-fashioned",
    ingredients: [
      { ingredientId: "rye",amount: 30,unit: "ml",role: "base",note: "La fuente pide rye de 50 % vol." },
      { ingredientId: "bourbon",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "maraschino",amount: 5,unit: "ml",role: "modifier" },
      { ingredientId: "absinthe",amount: 2.5,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters",note: "La fuente pide amargo estilo Boker's, de cardamomo." }
    ],
    method: "stir", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal", "spiced"], difficulty: 2,
    origin: { text: "Jerry Thomas lo publica en 1876 como versión mejorada del Whiskey Cocktail.",year: 1876 },
    specNote: "La fuente usa 7,5 ml de jarabe 2:1; convertido a 1:1 da 11,25 ml, redondeado a 10 ml.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/5083/improved-whiskey-cocktail" }, { label: "Punch",url: "https://punchdrink.com/recipes/improved-whiskey-cocktail/" }]
  },
  {
    id: "oaxaca-old-fashioned", name: "Oaxaca Old Fashioned", family: "Old Fashioned", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/oaxaca-old-fashioned.webp",thumb: "assets/cocktails/oaxaca-old-fashioned-256.webp",alt: "Ilustración de Oaxaca Old Fashioned",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "tequila", parentId: "old-fashioned",
    ingredients: [
      { ingredientId: "tequila",amount: 45,unit: "ml",role: "base",note: "Reposado, 100 % agave." },
      { ingredientId: "mezcal",amount: 15,unit: "ml",role: "base" },
      { ingredientId: "agave-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "cocoa-bitters",amount: 4,unit: "drop",role: "bitters",note: "La fuente pide 4 gotas.",alternatives: [{ ingredientId: "angostura",amount: 1,unit: "dash",note: "Como en el original de Ward." }] }
    ],
    method: "stir", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de naranja flameada",
    profile: ["spirit-forward", "spiced"], difficulty: 2,
    origin: { text: "Philip Ward, Death & Co., Nueva York, 2007.",year: 2007 },
    specNote: "Difford's pide 4 gotas de amargo de cacao (aquí 1 dash); el original de Ward usaba amargo aromático.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3003/oaxaca-old-fashioned" }, { label: "Punch",url: "https://punchdrink.com/recipes/oaxaca-old-fashioned/" }]
  },
  {
    id: "rusty-nail", name: "Rusty Nail", family: "Old Fashioned", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/rusty-nail.webp",thumb: "assets/cocktails/rusty-nail-256.webp",alt: "Ilustración de Rusty Nail",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "scotch",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "drambuie",amount: 25,unit: "ml",role: "sweetener" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["spirit-forward", "sweet", "herbal"], difficulty: 1,
    origin: { text: "La pareja de scotch y licor de whisky con miel aparece en los años treinta y se populariza en Nueva York en los cincuenta.",year: 1937 },
    specNote: "Se sirve directo en el vaso con hielo y se revuelve con suavidad.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/rusty-nail/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1721/rusty-nail-cocktail" }]
  },
  {
    id: "sazerac", name: "Sazerac", family: "Old Fashioned", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/sazerac.webp",thumb: "assets/cocktails/sazerac-256.webp",alt: "Ilustración de Sazerac",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "brandy", parentId: "old-fashioned",
    ingredients: [
      { ingredientId: "cognac",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "absinthe",amount: 10,unit: "ml",role: "modifier",note: "Para enjuagar el vaso; se descarta el exceso." },
      { ingredientId: "sugar",amount: 1,unit: "cube",role: "sweetener",alternatives: [{ ingredientId: "simple-syrup",amount: 10,unit: "ml" }] },
      { ingredientId: "peychauds",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "stir", ice: { serve: "none",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de limón",
    profile: ["spirit-forward", "herbal", "spiced"], difficulty: 3,
    origin: { text: "Nueva Orleans, siglo XIX. Tras la Guerra Civil el rye reemplazó al coñac, que escaseaba." },
    specNote: "El vaso se enfría con hielo picado y se enjuaga con absenta; se descarta todo antes de colar la mezcla.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/sazerac/" }, { label: "Punch",url: "https://punchdrink.com/recipes/sazerac/" }]
  },
  {
    id: "pisco-punch", name: "Pisco Punch", family: "Punch", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/pisco-punch.webp",thumb: "assets/cocktails/pisco-punch-256.webp",alt: "Ilustración de Pisco Punch",artist: "barra de autor",style: "colored-pencil" },
    collections: ["pisco"], baseSpirit: "pisco",
    ingredients: [
      { ingredientId: "pisco",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "pineapple",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "clove",amount: 3,unit: "unit",role: "modifier",note: "Se maceran con el jarabe" },
      { ingredientId: "dry-white-wine",amount: 30,unit: "ml",role: "mixer",top: true }
    ],
    method: "shake", ice: { serve: "none" }, glass: "Copa grande (goblet)", garnish: "Sin garnish",
    profile: ["fruity", "citrus", "spiced"], difficulty: 2,
    origin: { text: "Bank Exchange Saloon de San Francisco, fines del siglo XIX; asociado a Duncan Nicol." },
    specNote: "Se maceran los clavos con el jarabe, se bate todo salvo el vino, se cuela doble y se completa con el vino revolviendo suave. La IBA no indica hielo de servicio.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/pisco-punch/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1557/pisco-punch-diffords-recipe" }]
  },
  {
    id: "planters-punch", name: "Planters Punch", family: "Punch", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/planters-punch.webp",thumb: "assets/cocktails/planters-punch-256.webp",alt: "Ilustración de Planters Punch",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum-jamaican",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "sugarcane-juice",amount: 30,unit: "ml",role: "sweetener" }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Vaso corto o vaso de terracota", garnish: "Piel de naranja",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Jamaica, fines del siglo XIX; Difford's lo atribuye a Fred L. Myers." },
    specNote: "La IBA lo arma directo en el vaso y deja diluir al gusto con agua, hielo o jugos frescos; el hielo en cubos es la opción propuesta.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/planters-punch/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1566/planters-punch" }]
  },
  {
    id: "brandy-smash", name: "Brandy Smash", family: "Smash", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/brandy-smash.webp",thumb: "assets/cocktails/brandy-smash-256.webp",alt: "Ilustración de Brandy Smash",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "mint",amount: 7,unit: "leaf",role: "modifier" },
      { ingredientId: "cognac",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "large-cube",chilledGlass: true }, glass: "Old Fashioned", garnish: "Ramillete de menta",
    profile: ["spirit-forward", "herbal"], difficulty: 1,
    origin: { text: "Smash de la década de 1840; Jerry Thomas lo recoge en su libro de 1862.",year: 1862 },
    specNote: "Difford's pide 7,5 ml de jarabe 2:1; convertido a 10 ml de jarabe 1:1 (11,25 redondeado). Se cuela fino sobre un cubo grande.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/315/brandy-smash" }, { label: "Punch",url: "https://punchdrink.com/recipes/brandy-smash/" }]
  },
  {
    id: "gin-basil-smash", name: "Gin Basil Smash", family: "Smash", source: "author", validation: "verified",
    image: { src: "assets/cocktails/gin-basil-smash.webp",thumb: "assets/cocktails/gin-basil-smash-256.webp",alt: "Ilustración de Gin Basil Smash",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin", "sours", "verano"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "basil",amount: 10,unit: "leaf",role: "modifier",note: "albahaca italiana fresca" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish (la IBA no indica)",
    profile: ["sour", "herbal", "citrus"], difficulty: 2,
    origin: { text: "Creado por Jörg Meyer en Le Lion, Hamburgo, en el verano de 2008; primero se llamó Gin Pesto.",year: 2008 },
    specNote: "Spec de la IBA, que agita la albahaca sin machacar. Meyer la machaca con el tallo para un trago más verde.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/gin-basil-smash/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3282/gin-basil-smash-gin-pesto" }]
  },
  {
    id: "whiskey-smash", name: "Whiskey Smash", family: "Smash", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/whiskey-smash.webp",thumb: "assets/cocktails/whiskey-smash-256.webp",alt: "Ilustración de Whiskey Smash",artist: "barra de autor",style: "colored-pencil" },
    collections: ["whiskey", "sours", "verano"], baseSpirit: "whiskey",
    ingredients: [
      { ingredientId: "mint",amount: 8,unit: "leaf",role: "modifier" },
      { ingredientId: "bourbon",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 22.5,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Rodaja de limón y ramillete de menta",
    profile: ["sour", "citrus", "herbal"], difficulty: 2,
    origin: { text: "Ya figura en el libro de Jerry Thomas de 1862; Dale DeGroff lo revivió en 2005.",year: 1862 },
    specNote: "Difford's pide 15 ml de jarabe 2:1; convertido a 22,5 ml de jarabe 1:1. Se cuela fino sobre cubos.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3347/whiskey-smash" }, { label: "Punch",url: "https://punchdrink.com/recipes/whiskey-smash/" }]
  },
  {
    id: "amaretto-sour", name: "Amaretto Sour", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/amaretto-sour.webp",thumb: "assets/cocktails/amaretto-sour-256.webp",alt: "Ilustración de Amaretto Sour",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", batch: "sour",
    ingredients: [
      { ingredientId: "amaretto",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "bourbon",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener",note: "Idealmente de azúcar rubia o demerara" },
      { ingredientId: "egg-white",amount: 15,unit: "ml",role: "texture" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true,dryShake: true }, glass: "Old Fashioned", garnish: "Twist de limón descartado y cerezas marrasquino",
    profile: ["sour", "sweet", "citrus"], difficulty: 2,
    origin: { text: "Jeffrey Morgenthaler, Clyde Common, Portland, 2012.",year: 2012 },
    specNote: "Difford's pide 5 ml de jarabe 2:1; se convierte a 7,5 ml de 1:1.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3263/amaretto-sour-by-jeffrey-morgenthaler" }, { label: "Punch",url: "https://punchdrink.com/recipes/amaretto-sour/" }]
  },
  {
    id: "bramble", name: "Bramble", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/bramble.webp",thumb: "assets/cocktails/bramble-256.webp",alt: "Ilustración de Bramble",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin", "verano"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "lemon",amount: 25,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 12.5,unit: "ml",role: "sweetener" },
      { ingredientId: "blackberry-liqueur",amount: 15,unit: "ml",role: "modifier",note: "Se vierte al final sobre el hielo, en círculo" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Old Fashioned", garnish: "Rodaja de limón y moras (opcional)",
    profile: ["sour", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Dick Bradsell, Fred's Club, Soho, Londres, a mediados de los años 80." },
    specNote: "IBA no indica la proporción del jarabe; se asume 1:1.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/bramble/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/305/bramble" }]
  },
  {
    id: "caipirinha", name: "Caipirinha", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/caipirinha.webp",thumb: "assets/cocktails/caipirinha-256.webp",alt: "Ilustración de Caipirinha",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "cachaca",
    ingredients: [
      { ingredientId: "cachaca",amount: 60,unit: "ml",role: "base" },
      { ingredientId: "lime",amount: 1,unit: "unit",role: "acid",note: "Una lima entera en gajos pequeños, machacada en el vaso" },
      { ingredientId: "sugar",amount: 4,unit: "barspoon",role: "sweetener",note: "Azúcar blanca de caña" }
    ],
    method: "build", ice: { serve: "crushed" }, glass: "Old Fashioned doble", garnish: "Sin garnish",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Cóctel nacional de Brasil." },
    specNote: "IBA pide 4 cucharas de té de azúcar; se mide con cuchara de bar. Hielo quebrado según IBA.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/caipirinha/" }, { label: "Punch",url: "https://punchdrink.com/recipes/caipirinha/" }]
  },
  {
    id: "clover-club", name: "Clover Club", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/clover-club.webp",thumb: "assets/cocktails/clover-club-256.webp",alt: "Ilustración de Clover Club",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin", batch: "sour",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "raspberry-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "egg-white",amount: 1,unit: "dash",role: "texture",note: "Unas gotas de clara, según IBA" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Frambuesas frescas",
    profile: ["sour", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Ligado al Clover Club de Filadelfia; primera referencia impresa en 1901.",year: 1901 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/clover-club/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2344/clover-club" }]
  },
  {
    id: "illegal", name: "Illegal", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/illegal.webp",thumb: "assets/cocktails/illegal-256.webp",alt: "Ilustración de Illegal",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "mezcal",
    ingredients: [
      { ingredientId: "mezcal",amount: 30,unit: "ml",role: "base",note: "Mezcal espadín" },
      { ingredientId: "rum-jamaican",amount: 15,unit: "ml",role: "base",note: "Ron blanco jamaicano overproof" },
      { ingredientId: "falernum",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 1,unit: "barspoon",role: "modifier" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "egg-white",amount: 1,unit: "dash",role: "texture",optional: true,note: "Unas gotas de clara" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["sour", "spiced", "citrus"], difficulty: 2,
    specNote: "IBA permite servirlo sobre hielo en jarro de greda o terracota.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/illegal/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/17623/illegal-margarita" }]
  },
  {
    id: "jack-rose", name: "Jack Rose", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/jack-rose.webp",thumb: "assets/cocktails/jack-rose-256.webp",alt: "Ilustración de Jack Rose",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "apple-brandy",amount: 30,unit: "ml",role: "base",note: "Applejack bottled-in-bond" },
      { ingredientId: "apple-brandy",amount: 20,unit: "ml",role: "base",note: "Calvados" },
      { ingredientId: "lemon",amount: 10,unit: "ml",role: "acid" },
      { ingredientId: "lime",amount: 5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "raspberry-syrup",amount: 2.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grenadine",amount: 2.5,unit: "ml",role: "sweetener" },
      { ingredientId: "orange-bitters",amount: 1,unit: "dash",role: "bitters" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa Nick & Nora", garnish: "Twist de limón",
    profile: ["sour", "fruity"], difficulty: 2,
    origin: { text: "Primera receta conocida en 1908, en Nueva York.",year: 1908 },
    specNote: "Difford's pide 5 ml de jarabe 2:1; se convierte a 7,5 ml de 1:1.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1039/jack-rose-cocktail" }, { label: "Punch",url: "https://punchdrink.com/recipes/jack-rose/" }]
  },
  {
    id: "monkey-gland", name: "Monkey Gland", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/monkey-gland.webp",thumb: "assets/cocktails/monkey-gland-256.webp",alt: "Ilustración de Monkey Gland",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "orange",amount: 45,unit: "ml",role: "acid" },
      { ingredientId: "absinthe",amount: 15,unit: "ml",role: "modifier",note: "IBA: 1 cucharada" },
      { ingredientId: "grenadine",amount: 15,unit: "ml",role: "sweetener",note: "IBA: 1 cucharada" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["fruity", "herbal"], difficulty: 1,
    origin: { text: "Harry MacElhone, Harry's New York Bar, París; publicado en 1922.",year: 1922 },
    specNote: "La IBA mide absenta y granadina en cucharadas (15 ml cada una); Difford's usa solo 3 dashes de absenta.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/monkey-gland/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1349/monkey-gland" }]
  },
  {
    id: "new-york-sour", name: "New York Sour", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/new-york-sour.webp",thumb: "assets/cocktails/new-york-sour-256.webp",alt: "Ilustración de New York Sour",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", parentId: "whiskey-sour", batch: "sour",
    ingredients: [
      { ingredientId: "rye",amount: 60,unit: "ml",role: "base",alternatives: [{ ingredientId: "bourbon",amount: 60,unit: "ml" }] },
      { ingredientId: "simple-syrup",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 30,unit: "ml",role: "acid" },
      { ingredientId: "egg-white",amount: 1,unit: "dash",role: "texture",note: "Unas gotas de clara" },
      { ingredientId: "red-wine",amount: 15,unit: "ml",role: "modifier",note: "Shiraz o Malbec, flotado al final" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Piel de limón o naranja y cereza",
    profile: ["sour", "citrus", "fruity"], difficulty: 2,
    origin: { text: "Nacido en Chicago en la década de 1880; con este nombre se imprime en 1934.",year: 1934 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/new-york-sour/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3398/new-york-sour" }]
  },
  {
    id: "penicillin", name: "Penicillin", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/penicillin.webp",thumb: "assets/cocktails/penicillin-256.webp",alt: "Ilustración de Penicillin",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", parentId: "gold-rush",
    ingredients: [
      { ingredientId: "scotch",amount: 60,unit: "ml",role: "base",note: "Blended" },
      { ingredientId: "islay-scotch",amount: 7.5,unit: "ml",role: "modifier",note: "Flotado al final" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "ginger",amount: 2,unit: "unit",role: "modifier",note: "2 a 3 rodajas finas de jengibre fresco, machacadas" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Jengibre confitado",
    profile: ["sour", "spiced", "citrus"], difficulty: 2,
    origin: { text: "Sam Ross, Milk & Honey, Nueva York, 2005.",year: 2005 },
    specNote: "IBA no indica la proporción del jarabe de miel; se usa el 3:1 del catálogo. Colado fino.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/penicillin/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2539/penicillin-cocktail" }]
  },
  {
    id: "pink-lady", name: "Pink Lady", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/pink-lady.webp",thumb: "assets/cocktails/pink-lady-256.webp",alt: "Ilustración de Pink Lady",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "gin"], baseSpirit: "gin", batch: "sour",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "apple-brandy",amount: 15,unit: "ml",role: "modifier",note: "Applejack bottled-in-bond" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 17.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grenadine",amount: 5,unit: "ml",role: "sweetener" },
      { ingredientId: "egg-white",amount: 15,unit: "ml",role: "texture" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true,dryShake: true }, glass: "Copa coupe", garnish: "Cereza marrasquino",
    profile: ["sour", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Primera referencia en 1913; el nombre alude al musical The Pink Lady de 1911.",year: 1913 },
    specNote: "Difford's pide 12,5 ml de jarabe 2:1; se convierte a 17,5 ml de 1:1 (18,75 redondeado hacia abajo).",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1548/pink-lady" }, { label: "Punch",url: "https://punchdrink.com/recipes/pink-lady/" }]
  },
  {
    id: "porn-star-martini", name: "Porn Star Martini", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/porn-star-martini.webp",thumb: "assets/cocktails/porn-star-martini-256.webp",alt: "Ilustración de Porn Star Martini",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vanilla-vodka",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "passion-fruit-liqueur",amount: 20,unit: "ml",role: "modifier" },
      { ingredientId: "passion-fruit-puree",amount: 50,unit: "ml",role: "acid" },
      { ingredientId: "sugar",amount: 2,unit: "barspoon",role: "sweetener",note: "Azúcar avainillada" },
      { ingredientId: "sparkling-wine",amount: 50,unit: "ml",role: "mixer",note: "Champagne servido aparte, en un caballito" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel grande", garnish: "Media maracuyá con azúcar",
    profile: ["fruity", "sweet", "sparkling"], difficulty: 3,
    origin: { text: "Douglas Ankrah, The Townhouse, Londres, 2002.",year: 2002 },
    specNote: "Doble colado. El espumante no se mezcla: acompaña el cóctel.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/porn-star-martini/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2883/porn-star-martini" }]
  },
  {
    id: "spicy-fifty", name: "Spicy Fifty", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/spicy-fifty.webp",thumb: "assets/cocktails/spicy-fifty-256.webp",alt: "Ilustración de Spicy Fifty",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "vodka",
    ingredients: [
      { ingredientId: "vanilla-vodka",amount: 50,unit: "ml",role: "base" },
      { ingredientId: "elderflower-cordial",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 10,unit: "ml",role: "sweetener",note: "IBA pide jarabe de miel comercial (Monin)" },
      { ingredientId: "red-chili",amount: 2,unit: "unit",role: "modifier",note: "Rodajas finas" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Ají rojo",
    profile: ["sour", "spiced", "sweet"], difficulty: 2,
    origin: { text: "Salvatore Calabrese, bar Fifty, Londres, 2005.",year: 2005 },
    specNote: "Doble colado.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/spicy-fifty/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3611/spicy-fifty" }]
  },
  {
    id: "tommys-margarita", name: "Tommy's Margarita", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/tommys-margarita.webp",thumb: "assets/cocktails/tommys-margarita-256.webp",alt: "Ilustración de Tommy's Margarita",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "tequila", parentId: "margarita",
    ingredients: [
      { ingredientId: "tequila",amount: 60,unit: "ml",role: "base",note: "100 % agave" },
      { ingredientId: "lime",amount: 30,unit: "ml",role: "acid" },
      { ingredientId: "agave-syrup",amount: 30,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Old Fashioned", garnish: "Rodaja de lima",
    profile: ["sour", "citrus"], difficulty: 1,
    origin: { text: "Julio Bermejo, Tommy's, San Francisco, hacia 1988.",year: 1988 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/tommys-margarita/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1975/tommys-margarita" }]
  },
  {
    id: "trinidad-sour", name: "Trinidad Sour", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/trinidad-sour.webp",thumb: "assets/cocktails/trinidad-sour-256.webp",alt: "Ilustración de Trinidad Sour",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "bitter",
    ingredients: [
      { ingredientId: "angostura",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "orgeat",amount: 30,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "rye",amount: 15,unit: "ml",role: "modifier" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish",
    profile: ["sour", "bitter", "spiced"], difficulty: 1,
    origin: { text: "Giuseppe González, Clover Club, Brooklyn, 2009.",year: 2009 },
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/trinidad-sour/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/3328/trinidad-sour" }]
  },
  {
    id: "ve-n-to", name: "Ve.N.To", family: "Sour", source: "author", validation: "verified",
    image: { src: "assets/cocktails/ve-n-to.webp",thumb: "assets/cocktails/ve-n-to-256.webp",alt: "Ilustración de Ve.N.To",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours"], baseSpirit: "brandy",
    ingredients: [
      { ingredientId: "grappa",amount: 45,unit: "ml",role: "base",note: "Grappa blanca suave" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 15,unit: "ml",role: "sweetener",note: "El agua de la mezcla de miel puede ser infusión de manzanilla" },
      { ingredientId: "chamomile-cordial",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "egg-white",amount: 1,unit: "dash",role: "texture",optional: true,note: "Unas gotas de clara" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Vaso bajo pequeño", garnish: "Piel de limón y uvas blancas",
    profile: ["sour", "herbal", "citrus"], difficulty: 2,
    origin: { text: "Samuele Ambrosi y Leonardo Varesi, Italia, 2021.",year: 2021 },
    specNote: "IBA no da la proporción de la mezcla de miel; se usa el jarabe 3:1 del catálogo.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/ve-n-to/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/16591/vento" }]
  },
  {
    id: "ward-eight", name: "Ward Eight", family: "Sour", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/ward-eight.webp",thumb: "assets/cocktails/ward-eight-256.webp",alt: "Ilustración de Ward Eight",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "whiskey"], baseSpirit: "whiskey", parentId: "whiskey-sour",
    ingredients: [
      { ingredientId: "rye",amount: 60,unit: "ml",role: "base",note: "Rye de 50 %" },
      { ingredientId: "lemon",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "orange",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "grenadine",amount: 5,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa coupe", garnish: "Cuarto de rodaja de naranja y cereza marrasquino",
    profile: ["sour", "citrus", "fruity"], difficulty: 1,
    origin: { text: "Boston, atribuido a 1898 sin confirmar; impreso desde 1913.",year: 1913 },
    specNote: "Difford's pide 7,5 ml de jarabe 2:1; se convierte a 10 ml de 1:1 (11,25 redondeado hacia abajo, como el Old Fashioned).",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2062/ward-eight" }]
  },
  {
    id: "chartreuse-swizzle", name: "Chartreuse Swizzle", family: "Tiki", source: "author", validation: "verified",
    image: { src: "assets/cocktails/chartreuse-swizzle.webp",thumb: "assets/cocktails/chartreuse-swizzle-256.webp",alt: "Ilustración de Chartreuse Swizzle",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "liqueur",
    ingredients: [
      { ingredientId: "green-chartreuse",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "pineapple",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "falernum",amount: 15,unit: "ml",role: "sweetener" }
    ],
    method: "build", ice: { serve: "crushed" }, glass: "Vaso alto", garnish: "Hojas de menta y nuez moscada rallada",
    profile: ["herbal", "citrus", "fruity", "spiced"], difficulty: 2,
    origin: { text: "Atribuido a Marco Dionysos, San Francisco." },
    specNote: "Se arma en el vaso con hielo picado, se bate con un palillo swizzle o una cuchara de bar y se completa con más hielo picado.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/chartreuse-swizzle/" }, { label: "Punch",url: "https://punchdrink.com/recipes/chartreuse-swizzle/" }]
  },
  {
    id: "dons-special-daiquiri", name: "Don's Special Daiquiri", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/dons-special-daiquiri.webp",thumb: "assets/cocktails/dons-special-daiquiri-256.webp",alt: "Ilustración de Don's Special Daiquiri",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "rum", parentId: "daiquiri",
    ingredients: [
      { ingredientId: "rum-jamaican",amount: 30,unit: "ml",role: "base",note: "Ron jamaicano dorado" },
      { ingredientId: "rum",amount: 15,unit: "ml",role: "base",note: "Ron cubano" },
      { ingredientId: "passion-fruit-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 15,unit: "ml",role: "sweetener" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Copa con pie (copo)", garnish: "Media maracuyá",
    profile: ["sour", "fruity", "citrus", "sweet"], difficulty: 2,
    origin: { text: "Donn Beach; derivado del Mona Daiquiri de 1934, rehecho cuando dejó de existir el ron Mona.",year: 1946 },
    specNote: "Se licúa un momento con hielo picado y se completa el vaso con más hielo picado. La IBA no indica la proporción del jarabe de miel.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/dons-special-daiquiri/" }, { label: "Punch",url: "https://punchdrink.com/recipes/dons-special-daiquiri/" }]
  },
  {
    id: "fog-cutter", name: "Fog Cutter", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/fog-cutter.webp",thumb: "assets/cocktails/fog-cutter-256.webp",alt: "Ilustración de Fog Cutter",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "Ron blanco filtrado" },
      { ingredientId: "gin-london-dry",amount: 15,unit: "ml",role: "base" },
      { ingredientId: "cognac",amount: 12.5,unit: "ml",role: "base" },
      { ingredientId: "pisco",amount: 10,unit: "ml",role: "base" },
      { ingredientId: "orange",amount: 45,unit: "ml",role: "acid" },
      { ingredientId: "orgeat",amount: 15,unit: "ml",role: "sweetener",note: "Difford's usa orgeat 2:1" },
      { ingredientId: "lemon",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "oloroso-sherry",amount: 15,unit: "ml",role: "modifier",note: "Flotado al final" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Collins", garnish: "Ramillete de menta",
    profile: ["spirit-forward", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Trader Vic; publicado en su libro de 1946, sin pisco en esa versión.",year: 1946 },
    specNote: "Se baten los siete primeros, se cuela sobre hielo picado y se flota el jerez.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/778/fog-cutter-1" }, { label: "Punch",url: "https://punchdrink.com/recipes/fog-cutter/" }]
  },
  {
    id: "hurricane", name: "Hurricane", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/hurricane.webp",thumb: "assets/cocktails/hurricane-256.webp",alt: "Ilustración de Hurricane",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "Ron cubano añejo 3 años" },
      { ingredientId: "navy-rum",amount: 25,unit: "ml",role: "base" },
      { ingredientId: "pineapple",amount: 25,unit: "ml",role: "modifier" },
      { ingredientId: "orange",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "lime-cordial",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "passion-fruit-syrup",amount: 5,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Copa Hurricane", garnish: "Cuña de piña y cereza marrasquino",
    profile: ["fruity", "sweet", "citrus"], difficulty: 2,
    origin: { text: "Se cree nacido en The Hurricane Bar de Nueva York; famoso en Pat O'Brien's, Nueva Orleans.",year: 1939 },
    specNote: "Difford's pide 7,5 ml de jarabe 2:1, convertido a 10 ml de jarabe 1:1 (11,25 redondeado hacia abajo).",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/993/hurricane" }, { label: "Punch",url: "https://punchdrink.com/recipes/hurricane/" }]
  },
  {
    id: "iba-tiki", name: "IBA Tiki", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/iba-tiki.webp",thumb: "assets/cocktails/iba-tiki-256.webp",alt: "Ilustración de IBA Tiki",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 60,unit: "ml",role: "base",note: "30 ml de ron cubano añejo y 30 ml de ron cubano ahumado" },
      { ingredientId: "amaretto",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "hazelnut-liqueur",amount: 5,unit: "ml",role: "modifier" },
      { ingredientId: "maraschino",amount: 5,unit: "drop",role: "modifier",note: "5 gotas" },
      { ingredientId: "passion-fruit-puree",amount: 30,unit: "ml",role: "modifier" },
      { ingredientId: "pineapple",amount: 90,unit: "ml",role: "modifier" },
      { ingredientId: "lime",amount: 30,unit: "ml",role: "acid" },
      { ingredientId: "ginger",amount: 1,unit: "unit",role: "modifier",note: "Lámina fina, macerada" }
    ],
    method: "shake", ice: { serve: "crushed",chilledGlass: true }, glass: "Taza tiki", garnish: "Cítricos y rodaja de piña deshidratada",
    profile: ["fruity", "citrus", "sweet", "spiced"], difficulty: 3,
    specNote: "La IBA no da unidad para la piña ni para la lima; se asume ml. Se macera el jengibre en la coctelera antes de batir.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/iba-tiki/" }]
  },
  {
    id: "jungle-bird", name: "Jungle Bird", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/jungle-bird.webp",thumb: "assets/cocktails/jungle-bird-256.webp",alt: "Ilustración de Jungle Bird",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "Ron blackstrap",alternatives: [{ ingredientId: "rum-jamaican",amount: 45,unit: "ml",note: "Alternativa que da Punch" }] },
      { ingredientId: "campari",amount: 22.5,unit: "ml",role: "modifier" },
      { ingredientId: "pineapple",amount: 45,unit: "ml",role: "modifier" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 15,unit: "ml",role: "sweetener",note: "La IBA pide jarabe de azúcar demerara" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned", garnish: "Cuña de piña",
    profile: ["bitter", "fruity", "citrus"], difficulty: 1,
    origin: { text: "Kuala Lumpur Hilton, fines de los años setenta." },
    specNote: "La IBA no indica la proporción del jarabe demerara; se usa 1:1 sin convertir.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/jungle-bird/" }, { label: "Punch",url: "https://punchdrink.com/recipes/jungle-bird/" }]
  },
  {
    id: "mai-tai", name: "Mai-Tai", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/mai-tai.webp",thumb: "assets/cocktails/mai-tai-256.webp",alt: "Ilustración de Mai-Tai",artist: "barra de autor",style: "colored-pencil" },
    collections: ["sours", "verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum-jamaican",amount: 30,unit: "ml",role: "base",note: "Ron jamaicano ámbar" },
      { ingredientId: "rum",amount: 30,unit: "ml",role: "base",note: "Ron de melaza de Martinica, no agrícola" },
      { ingredientId: "cointreau",amount: 15,unit: "ml",role: "modifier",note: "La IBA pide curaçao de naranja" },
      { ingredientId: "orgeat",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lime",amount: 30,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 7.5,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "cubes" }, glass: "Old Fashioned doble o Highball", garnish: "Lanza de piña, hojas de menta y piel de lima",
    profile: ["sour", "fruity", "citrus"], difficulty: 2,
    origin: { text: "Atribuido a Trader Vic, 1944.",year: 1944 },
    specNote: "La IBA manda verter en el vaso sin indicar el hielo de servicio; se propone hielo en cubos.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/mai-tai/" }, { label: "Punch",url: "https://punchdrink.com/recipes/mai-tai/" }]
  },
  {
    id: "missionarys-downfall", name: "Missionary's Downfall", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/missionarys-downfall.webp",thumb: "assets/cocktails/missionarys-downfall-256.webp",alt: "Ilustración de Missionary's Downfall",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 30,unit: "ml",role: "base",note: "Ron blanco" },
      { ingredientId: "peach-liqueur",amount: 15,unit: "ml",role: "modifier",note: "La IBA pide peach brandy" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 20,unit: "ml",role: "sweetener",note: "La IBA pide 30 ml de honey mix (1:1); equivale a 20 ml de jarabe de miel 3:1" },
      { ingredientId: "mint",amount: 10,unit: "leaf",role: "modifier" },
      { ingredientId: "pineapple-chunks",amount: 4,unit: "unit",role: "modifier",note: "3 a 4 trozos" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Copa grande", garnish: "Ramita de menta y rodaja de piña",
    profile: ["fruity", "herbal", "citrus", "sweet"], difficulty: 2,
    origin: { text: "Donn Beach, Don the Beachcomber, Hollywood, fines de los años treinta." },
    specNote: "Se licúa todo con media taza de hielo picado.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/missionarys-downfall/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1334/missionarys-downfall" }]
  },
  {
    id: "navy-grog", name: "Navy Grog", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/navy-grog.webp",thumb: "assets/cocktails/navy-grog-256.webp",alt: "Ilustración de Navy Grog",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum",amount: 60,unit: "ml",role: "base",note: "30 ml de ron blanco filtrado y 30 ml de ron cubano añejo 7 años" },
      { ingredientId: "navy-rum",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "allspice-dram",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "simple-syrup",amount: 10,unit: "ml",role: "sweetener" },
      { ingredientId: "honey-syrup",amount: 7.5,unit: "ml",role: "sweetener" },
      { ingredientId: "grapefruit",amount: 22.5,unit: "ml",role: "acid",note: "Pomelo rosado" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" }
    ],
    method: "blend", ice: { serve: "crushed",chilledGlass: true }, glass: "Old Fashioned doble", garnish: "Cono de hielo con pajita, cuña de lima, ramillete de menta y banderita",
    profile: ["spirit-forward", "spiced", "citrus"], difficulty: 3,
    origin: { text: "Donn Beach, Don the Beachcomber, hacia 1940; luego reinterpretado por Trader Vic.",year: 1940 },
    specNote: "Difford's pide 7,5 ml de jarabe demerara 2:1, convertido a 10 ml de jarabe 1:1 (11,25 redondeado hacia abajo). Se omite la goma xantana opcional. Se licúa sin hielo y luego con hielo picado.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4866/navy-grog" }, { label: "VinePair",url: "https://vinepair.com/cocktail-recipe/navy-grog/" }]
  },
  {
    id: "painkiller", name: "Painkiller", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/painkiller.webp",thumb: "assets/cocktails/painkiller-256.webp",alt: "Ilustración de Painkiller",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum", parentId: "pina-colada",
    ingredients: [
      { ingredientId: "navy-rum",amount: 45,unit: "ml",role: "base" },
      { ingredientId: "pineapple",amount: 90,unit: "ml",role: "modifier" },
      { ingredientId: "orange",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "coconut-cream",amount: 15,unit: "ml",role: "sweetener" }
    ],
    method: "shake", ice: { serve: "cubes",chilledGlass: true }, glass: "Taza tiki o Collins", garnish: "Nuez moscada rallada y cuña de piña",
    profile: ["fruity", "sweet", "spiced"], difficulty: 1,
    origin: { text: "Soggy Dollar Bar, Jost Van Dyke, Islas Vírgenes Británicas, años setenta." },
    specNote: "Se omiten las gotas opcionales de amargo de marca propia de Difford's.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/1454/painkiller" }, { label: "Punch",url: "https://punchdrink.com/recipes/painkiller/" }]
  },
  {
    id: "queens-park-swizzle", name: "Queen's Park Swizzle", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/queens-park-swizzle.webp",thumb: "assets/cocktails/queens-park-swizzle-256.webp",alt: "Ilustración de Queen's Park Swizzle",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "mint",amount: 8,unit: "leaf",role: "modifier" },
      { ingredientId: "rum",amount: 60,unit: "ml",role: "base",note: "Ron cubano añejo 3 años" },
      { ingredientId: "lime",amount: 22.5,unit: "ml",role: "acid" },
      { ingredientId: "simple-syrup",amount: 22.5,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "build", ice: { serve: "crushed",chilledGlass: true }, glass: "Collins", garnish: "Cuña de lima y ramillete de menta, con pajita",
    profile: ["sour", "herbal", "citrus"], difficulty: 2,
    origin: { text: "Queen's Park Hotel, Port of Spain, Trinidad, poco después de su apertura en 1895.",year: 1895 },
    specNote: "Difford's pide 15 ml de jarabe demerara 2:1, convertido a 22,5 ml de jarabe 1:1. Se magulla la menta, se arma con hielo picado y se mezcla con swizzle.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2740/queens-park-swizzle" }, { label: "Punch",url: "https://punchdrink.com/recipes/queens-park-swizzle/" }]
  },
  {
    id: "saturn", name: "Saturn", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/saturn.webp",thumb: "assets/cocktails/saturn-256.webp",alt: "Ilustración de Saturn",artist: "barra de autor",style: "colored-pencil" },
    collections: ["gin", "verano"], baseSpirit: "gin",
    ingredients: [
      { ingredientId: "gin-london-dry",amount: 75,unit: "ml",role: "base" },
      { ingredientId: "falernum",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "orgeat",amount: 15,unit: "ml",role: "sweetener",note: "Difford's usa orgeat 2:1" },
      { ingredientId: "passion-fruit-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "lemon",amount: 30,unit: "ml",role: "acid" }
    ],
    method: "blend", ice: { serve: "crushed",chilledGlass: true }, glass: "Copa sling", garnish: "Aro de piel de limón con cereza marrasquino en brocheta",
    profile: ["fruity", "citrus", "sweet", "spiced"], difficulty: 2,
    origin: { text: "José Popo Galsini, Palms In The Jungle, Anaheim; ganó el campeonato mundial de la IBA.",year: 1969 },
    specNote: "Se licúa sin hielo, luego con hielo picado. Se omite la goma xantana.",
    references: [{ label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4885/saturn" }, { label: "Punch",url: "https://punchdrink.com/recipes/the-saturn/" }]
  },
  {
    id: "three-dots-and-a-dash", name: "Three Dots and a Dash", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/three-dots-and-a-dash.webp",thumb: "assets/cocktails/three-dots-and-a-dash-256.webp",alt: "Ilustración de Three Dots and a Dash",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rhum-agricole",amount: 45,unit: "ml",role: "base",note: "Ron agrícola de Martinica" },
      { ingredientId: "rum",amount: 15,unit: "ml",role: "base",note: "Ron añejo de mezcla" },
      { ingredientId: "falernum",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "allspice-dram",amount: 7.5,unit: "ml",role: "modifier" },
      { ingredientId: "lime",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "orange",amount: 15,unit: "ml",role: "acid" },
      { ingredientId: "honey-syrup",amount: 15,unit: "ml",role: "sweetener" },
      { ingredientId: "angostura",amount: 2,unit: "dash",role: "bitters" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Copa con pie (copo)", garnish: "Tres cerezas y un trozo rectangular de piña",
    profile: ["spiced", "citrus", "fruity"], difficulty: 2,
    origin: { text: "Don the Beachcomber, años cuarenta." },
    specNote: "Licuado rápido con 12 oz de hielo picado; se completa el vaso con más hielo picado. La IBA no indica la proporción del jarabe de miel.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/three-dots-and-a-dash/" }, { label: "Punch",url: "https://punchdrink.com/recipes/three-dots-and-a-dash/" }]
  },
  {
    id: "zombie", name: "Zombie", family: "Tiki", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/zombie.webp",thumb: "assets/cocktails/zombie-256.webp",alt: "Ilustración de Zombie",artist: "barra de autor",style: "colored-pencil" },
    collections: ["verano"], baseSpirit: "rum",
    ingredients: [
      { ingredientId: "rum-jamaican",amount: 45,unit: "ml",role: "base",note: "Ron jamaicano oscuro" },
      { ingredientId: "rum",amount: 45,unit: "ml",role: "base",note: "Ron dorado de Puerto Rico" },
      { ingredientId: "rum-demerara",amount: 30,unit: "ml",role: "base" },
      { ingredientId: "lime",amount: 20,unit: "ml",role: "acid" },
      { ingredientId: "falernum",amount: 15,unit: "ml",role: "modifier" },
      { ingredientId: "grapefruit",amount: 10,unit: "ml",role: "acid",note: "Parte de la mezcla de Donn" },
      { ingredientId: "cinnamon-syrup",amount: 5,unit: "ml",role: "sweetener",note: "Parte de la mezcla de Donn" },
      { ingredientId: "grenadine",amount: 1,unit: "barspoon",role: "sweetener",note: "1 cucharadita" },
      { ingredientId: "angostura",amount: 1,unit: "dash",role: "bitters" },
      { ingredientId: "absinthe",amount: 6,unit: "drop",role: "modifier",note: "6 gotas" }
    ],
    method: "blend", ice: { serve: "crushed" }, glass: "Vaso alto", garnish: "Hojas de menta",
    profile: ["spirit-forward", "spiced", "fruity", "citrus"], difficulty: 3,
    origin: { text: "Donn Beach, Don the Beachcomber, Hollywood.",year: 1934 },
    specNote: "La mezcla de Donn (15 ml) son dos partes de jugo de pomelo y una de jarabe de canela; aquí va separada. Se licúa con 170 g de hielo partido.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/zombie/" }, { label: "Punch",url: "https://punchdrink.com/recipes/zombie/" }]
  },
  {
    id: "grasshopper", name: "Grasshopper", family: "Digestivo", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/grasshopper.webp",thumb: "assets/cocktails/grasshopper-256.webp",alt: "Ilustración de Grasshopper",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "liqueur",
    ingredients: [
      { ingredientId: "creme-de-cacao-white",amount: 20,unit: "ml",role: "base" },
      { ingredientId: "creme-de-menthe-green",amount: 20,unit: "ml",role: "base" },
      { ingredientId: "cream",amount: 20,unit: "ml",role: "texture" }
    ],
    method: "shake", ice: { serve: "none",chilledGlass: true }, glass: "Copa cóctel", garnish: "Sin garnish; hoja de menta opcional",
    profile: ["sweet", "herbal"], difficulty: 2,
    origin: { text: "Boothby publica en 1908 una versión en capas; la versión batida con crema es de fines de los años cuarenta.",year: 1908 },
    specNote: "Difford's usa 35 ml de cada ingrediente.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/grasshopper/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/2674/grasshopper" }]
  },
  {
    id: "carajillo", name: "Carajillo", family: "Café", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/carajillo.webp",thumb: "assets/cocktails/carajillo-256.webp",alt: "Ilustración de Carajillo",artist: "barra de autor",style: "colored-pencil" },
    collections: [], baseSpirit: "liqueur",
    ingredients: [
      { ingredientId: "vanilla-citrus-liqueur",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "coffee",amount: 1,unit: "oz",role: "modifier",note: "Espresso recién hecho" }
    ],
    method: "shake", ice: { serve: "large-cube" }, glass: "Old Fashioned", garnish: "Sin garnish",
    profile: ["sweet"], difficulty: 2,
    origin: { text: "Se atribuye a tropas españolas en Cuba; la versión batida se popularizó en Ciudad de México." },
    specNote: "Spec de Punch (nombre exacto). Difford's publica una versión Puesto, con el espresso en capa sobre el licor.",
    references: [{ label: "Punch",url: "https://punchdrink.com/recipes/carajillo/" }, { label: "Difford's Guide",url: "https://www.diffordsguide.com/cocktails/recipe/4848/carajillo-puesto" }]
  },
  {
    id: "kir", name: "Kir", family: "Champagne Cocktail", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/kir.webp",thumb: "assets/cocktails/kir-256.webp",alt: "Ilustración de Kir",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "dry-white-wine",amount: 90,unit: "ml",role: "base" },
      { ingredientId: "cassis",amount: 10,unit: "ml",role: "modifier" }
    ],
    method: "build", ice: { serve: "none" }, glass: "Copa de vino", garnish: "Sin garnish",
    profile: ["low-abv", "fruity"], difficulty: 1,
    origin: { text: "Dijon; nombrado por el canónigo Félix Kir, alcalde de la ciudad." },
    specNote: "La IBA no indica vaso; se sirve en copa de vino. Con espumante es el Kir Royale.",
    references: [{ label: "IBA",url: "https://iba-world.com/iba-cocktail/kir/" }]
  },
  {
    id: "kentucky-mule", name: "Kentucky Mule", family: "Mule", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/kentucky-mule.webp",thumb: "assets/cocktails/kentucky-mule-256.webp",alt: "Ilustración de Kentucky Mule",artist: "barra de autor",style: "colored-pencil" },
    collections: ["highballs", "whiskey"], baseSpirit: "whiskey", parentId: "moscow-mule",
    ingredients: [
      { ingredientId: "bourbon",amount: 2,unit: "oz",role: "base" },
      { ingredientId: "lime",amount: 0.5,unit: "oz",role: "acid" },
      { ingredientId: "ginger-beer",amount: 3,unit: "oz",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Taza Mule", garnish: "Rueda de lima",
    profile: ["highball", "spiced", "citrus", "sparkling"], difficulty: 1,
    specNote: "Fuente secundaria (VinePair): ginger beer de 3 a 4 oz; 3 oz como volumen nominal. Difford's publica la misma idea como Bourbon Mule.",
    references: [{ label: "VinePair",url: "https://vinepair.com/cocktail-recipe/kentucky-mule-recipe/" }, { label: "Difford's Guide (Bourbon Mule)",url: "https://www.diffordsguide.com/cocktails/recipe/13404/bourbon-mule" }]
  },
  {
    id: "port-cobbler", name: "Port Cobbler", family: "Cobbler", source: "classic", validation: "verified",
    image: { src: "assets/cocktails/port-cobbler.webp",thumb: "assets/cocktails/port-cobbler-256.webp",alt: "Ilustración de Port Cobbler",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv"], baseSpirit: "wine",
    ingredients: [
      { ingredientId: "ruby-port",amount: 90,unit: "ml",role: "base" },
      { ingredientId: "maple-syrup",amount: 15,unit: "ml",role: "sweetener",note: "La fuente pide 30 ml de jarabe de arce diluido 1:1" },
      { ingredientId: "lemon",amount: 2,unit: "unit",role: "acid",note: "Gajos, machacados" },
      { ingredientId: "pineapple-chunks",amount: 2,unit: "unit",role: "modifier",note: "Trozos, machacados" },
      { ingredientId: "orange",amount: 1,unit: "unit",role: "acid",note: "Un gajo, machacado" }
    ],
    method: "shake", ice: { serve: "crushed" }, glass: "Copa julep", garnish: "Gajos de fruta",
    profile: ["low-abv", "fruity", "sweet"], difficulty: 2,
    specNote: "Fuente secundaria (Australian Bartender): la fruta se machaca, se agita y se cuela sobre hielo picado. La fuente no indica vaso ni garnish; se usan los del Sherry Cobbler.",
    references: [{ label: "Australian Bartender",url: "https://australianbartender.com.au/2017/01/18/cobbler-recipes/" }]
  },
  {
    id: "cynar-spritz", name: "Cynar Spritz", family: "Highball", source: "riff", validation: "verified",
    image: { src: "assets/cocktails/cynar-spritz.webp",thumb: "assets/cocktails/cynar-spritz-256.webp",alt: "Ilustración de Cynar Spritz",artist: "barra de autor",style: "colored-pencil" },
    collections: ["low-abv", "verano"], baseSpirit: "bitter", parentId: "spritz",
    ingredients: [
      { ingredientId: "sparkling-wine",amount: 90,unit: "ml",role: "base" },
      { ingredientId: "cynar",amount: 60,unit: "ml",role: "modifier" },
      { ingredientId: "soda",amount: 30,unit: "ml",role: "mixer",top: true }
    ],
    method: "build", ice: { serve: "cubes" }, glass: "Copa de vino", garnish: "Rodaja de naranja",
    profile: ["low-abv", "bitter", "sparkling"], difficulty: 1,
    specNote: "Fuente secundaria (Appetito): 3 partes de espumante, 2 de amaro de alcachofa y un chorro de soda. Hielo, vaso y garnish como el Spritz IBA.",
    references: [{ label: "Appetito",url: "https://appetitomagazine.com/recipes/cocktails/cynar-spritz-an-italian-classic" }]
  }
];
