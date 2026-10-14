// Recetas propias y specs de la casa, archivadas el 2026-10-14 (decisión D20, PLAN.md).
// NO las importa la app: la versión actual solo muestra recetas del almanaque con fuente.
// Se conservan intactas para la etapa de custom cocktails. Incluye las specs de Tomás que
// reemplazaban a clásicos (el-cardinale, campari-soda) y las specs aprobadas sin referencia
// (gin-tonic, scotch-highball); sus ids chocan con los del catálogo a propósito.

export const RECETAS_PROPIAS = [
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
  }
];
