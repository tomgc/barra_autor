// STOCK (N5). Cuánto queda de cada cosa, a ojo: cuatro estados, sin mililitros. Funciones puras.
//
// inventory[id].status:
//   available  más de la mitad       half   menos de la mitad
//   low        por acabarse          empty  se acabó (la tenías: va a la lista de compras)
//   out        no es de tu barra (no se repone sola)

export const BOTTLE_LEVELS = [
  { id: "available", label: "Más de la mitad" },
  { id: "half", label: "Menos de la mitad" },
  { id: "low", label: "Por acabarse" },
  { id: "empty", label: "Se acabó" }
];
// Frutas, hierbas y latas no son una botella a medias: hay, queda poco o se acabó.
export const FRESH_LEVELS = [
  { id: "available", label: "Hay" },
  { id: "low", label: "Queda poco" },
  { id: "empty", label: "Se acabó" }
];

export const levelsFor = (ingredient) => (["fresh", "mixer"].includes(ingredient?.category) ? FRESH_LEVELS : BOTTLE_LEVELS);
export const isMine = (inventory, id) => ["available", "half", "low", "empty"].includes(inventory?.[id]?.status);
export const needsRestock = (inventory, id) => ["low", "empty"].includes(inventory?.[id]?.status);

export function levelLabel(ingredient, status) {
  return levelsFor(ingredient).find((l) => l.id === status)?.label ?? BOTTLE_LEVELS.find((l) => l.id === status)?.label ?? "No la tienes";
}

// Lo que se puede contar con seguridad en cada estado, como parte del envase. Prudente: el borde bajo del rango.
const SAFE_PART = { available: 0.5, half: 0.2, low: 0.05 };
export const DEFAULT_BOTTLE_ML = 750;

/** Mililitros con los que se puede contar, a ojo. Usa el contenido del envase si está anotado. */
export function safeMl(inventory, id) {
  const it = inventory?.[id] ?? {};
  return (SAFE_PART[it.status] ?? 0) * (it.sizeMl > 0 ? it.sizeMl : DEFAULT_BOTTLE_ML);
}

/**
 * Lista de compras: lo que está por acabarse o se acabó, más lo agregado a mano.
 * shopping = { items: [{ id, ingredientId?, text?, qty?, reason? }], skip: [ingredientId] }
 * Devuelve [{ key, ingredientId?, text?, qty, reasons: [], status?, auto }], primero lo que ya no hay.
 */
export function shoppingList(inventory, shopping = {}) {
  const skip = new Set(shopping.skip ?? []);
  const rows = new Map();
  for (const id of Object.keys(inventory)) {
    if (!needsRestock(inventory, id) || skip.has(id)) continue;
    rows.set(id, { key: id, ingredientId: id, qty: "", reasons: [], status: inventory[id].status, auto: true });
  }
  for (const it of shopping.items ?? []) {
    const key = it.ingredientId ?? it.id;
    const row = rows.get(key) ?? { key, ingredientId: it.ingredientId, text: it.text, qty: "", reasons: [], status: inventory[it.ingredientId]?.status, auto: false };
    if (it.qty) row.qty = row.qty ? `${row.qty}, ${it.qty}` : it.qty;
    if (it.reason) row.reasons.push(it.reason);
    rows.set(key, row);
  }
  const order = { empty: 0, low: 1 };
  return [...rows.values()].sort((a, b) => (order[a.status] ?? 2) - (order[b.status] ?? 2));
}
