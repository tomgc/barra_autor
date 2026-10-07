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
    specNote: "\"Perfect\" = vermut dividido en partes iguales (convención de barra)."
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
  }
];
