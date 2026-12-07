import { addIngredients } from './InventorySystem.js'
import { spendCoins } from './EconomySystem.js'

export const SHOP_CATEGORIES = Object.freeze([
  { id: 'ingredients', label: 'Ingredientes' },
  { id: 'seeds', label: 'Semillas y plantas' },
  { id: 'utensils', label: 'Utensilios' },
  { id: 'decorations', label: 'Decoración' },
])

export const DECORATION_SLOTS = Object.freeze([
  { id: 'truck-awning', label: 'Toldo del food truck', x: 960, y: 600, depth: 686 },
  { id: 'truck-counter', label: 'Frente del food truck', x: 953, y: 738, depth: 752 },
  { id: 'truck-garden', label: 'Lado del food truck', x: 1084, y: 691, depth: 695 },
  { id: 'plaza', label: 'Plaza del pueblo', x: 1512, y: 596, depth: 598 },
  { id: 'garden', label: 'Sendero del jardín', x: 630, y: 598, depth: 600 },
])

export const SHOP_PRODUCTS = Object.freeze([
  { id: 'flour', category: 'ingredients', name: 'Harina de molino', description: 'Harina fina para masas suaves.', price: 3, art: 'flour', ingredientId: 'flour', availableAtStart: true },
  { id: 'milk', category: 'ingredients', name: 'Leche fresca', description: 'Leche de la granja del valle.', price: 4, art: 'milk', ingredientId: 'milk', availableAtStart: true },
  { id: 'eggs', category: 'ingredients', name: 'Huevos de granja', description: 'Una docena de huevos recién recogidos.', price: 3, art: 'eggs', ingredientId: 'eggs', availableAtStart: true },
  { id: 'butter', category: 'ingredients', name: 'Mantequilla', description: 'Cremosa y perfecta para hornear.', price: 4, art: 'butter', ingredientId: 'butter', availableAtStart: true },
  { id: 'sugar', category: 'ingredients', name: 'Azúcar', description: 'Dulzor suave para tus recetas.', price: 2, art: 'sugar', ingredientId: 'sugar', availableAtStart: true },
  { id: 'strawberries', category: 'ingredients', name: 'Fresas del valle', description: 'Fruta madura de las huertas cercanas.', price: 5, art: 'strawberries', ingredientId: 'strawberries', requiresMarketVisit: true },
  { id: 'apples', category: 'ingredients', name: 'Manzanas rojas', description: 'Crujientes, recién llegadas del huerto.', price: 5, art: 'apples', ingredientId: 'apples', requiresMarketVisit: true },
  { id: 'lemons', category: 'ingredients', name: 'Limones de la costa', description: 'Aromáticos y llenos de jugo.', price: 4, art: 'lemons', ingredientId: 'lemons', requiresMarketVisit: true },
  { id: 'bread', category: 'ingredients', name: 'Pan de campo', description: 'Rebanadas gruesas para almuerzos sencillos.', price: 3, art: 'bread', ingredientId: 'bread', requiresRecipeId: 'veggie-sandwich' },
  { id: 'lettuce', category: 'ingredients', name: 'Lechuga tierna', description: 'Hojas frescas para un sándwich crujiente.', price: 2, art: 'lettuce', ingredientId: 'lettuce', requiresRecipeId: 'veggie-sandwich' },
  { id: 'tomatoes', category: 'ingredients', name: 'Tomates maduros', description: 'Tomates jugosos de los invernaderos.', price: 2, art: 'tomatoes', ingredientId: 'tomatoes', requiresRecipeId: 'veggie-sandwich' },
  { id: 'strawberry-seeds', category: 'seeds', name: 'Semillas de fresa', description: 'Un pequeño comienzo para un futuro huerto.', price: 6, art: 'strawberry-seeds', inventoryItemId: 'seed-strawberry', requiresMarketVisit: true },
  { id: 'flower-seeds', category: 'seeds', name: 'Semillas de flores', description: 'Flores para alegrar los senderos de la bahía.', price: 5, art: 'flower-seeds', inventoryItemId: 'seed-flower', requiresMarketVisit: true },
  { id: 'herb-seeds', category: 'seeds', name: 'Plantitas aromáticas', description: 'Hierbas que perfuman cualquier cocina.', price: 7, art: 'herb-seeds', inventoryItemId: 'seed-aromatic', requiresMarketVisit: true },
  { id: 'copper-whisk', category: 'utensils', name: 'Batidor de cobre', description: 'Su mango cómodo mejora el batido de mezclas.', price: 18, art: 'whisk', upgradeId: 'whisk', requiresMarketVisit: true },
  { id: 'cast-iron-pan', category: 'utensils', name: 'Sartén de hierro', description: 'Distribuye mejor el calor al cocinar en sartén.', price: 20, art: 'pan', upgradeId: 'pan', requiresMarketVisit: true },
  { id: 'ceramic-bowl', category: 'utensils', name: 'Cuenco de cerámica', description: 'Un cuenco amplio que facilita mezclar y amasar.', price: 16, art: 'bowl', upgradeId: 'bowl', requiresMarketVisit: true },
  { id: 'berry-awning', category: 'decorations', name: 'Toldo de frambuesa', description: 'Un toque de color cálido para el puesto.', price: 12, art: 'awning', decoration: true, slotType: 'awning' },
  { id: 'warm-lights', category: 'decorations', name: 'Guirnalda de luces', description: 'Pequeñas luces para las tardes de la plaza.', price: 9, art: 'lights', decoration: true, slotType: 'lights' },
  { id: 'flower-planter', category: 'decorations', name: 'Jardinera de flores', description: 'Flores de temporada para recibir a los vecinos.', price: 8, art: 'planter', decoration: true, slotType: 'planter' },
  { id: 'cafe-table', category: 'decorations', name: 'Mesa de madera', description: 'Una mesa para que los clientes compartan su comida.', price: 14, art: 'table', decoration: true, slotType: 'table' },
  { id: 'cafe-chair', category: 'decorations', name: 'Silla de madera', description: 'Una silla cómoda para una pausa tranquila.', price: 11, art: 'chair', decoration: true, slotType: 'chair' },
  { id: 'chalk-sign', category: 'decorations', name: 'Cartel de la casa', description: 'Un letrero pintado a mano para el negocio.', price: 7, art: 'sign', decoration: true, slotType: 'sign' },
])

export function getShopProduct(productId) {
  return SHOP_PRODUCTS.find(({ id }) => id === productId) ?? null
}

export function getProductAvailability(product, state) {
  if (product.availableAtStart) return { available: true, reason: '' }
  if (product.requiresMarketVisit && !state.visits?.market) {
    return { available: false, reason: 'Visita el mercado para conocer este producto.' }
  }
  if (product.requiresRecipeId && !state.unlockedRecipeIds.includes(product.requiresRecipeId)) {
    return { available: false, reason: 'Descubre la receta relacionada para comprarlo.' }
  }
  if (product.upgradeId && state.upgrades?.[product.upgradeId]) {
    return { available: false, reason: 'Ya tienes esta mejora.' }
  }
  if (product.decoration && state.ownedDecorations?.includes(product.id)) {
    return { available: false, reason: 'Ya tienes este objeto; puedes colocarlo desde aquí.' }
  }
  return { available: true, reason: '' }
}

export function purchaseProduct(state, productId, quantity = 1) {
  const product = getShopProduct(productId)
  if (!product) return { state, ok: false, reason: 'Este producto no está disponible.' }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    return { state, ok: false, reason: 'La cantidad de compra no es válida.' }
  }
  const availability = getProductAvailability(product, state)
  if (!availability.available) return { state, ok: false, reason: availability.reason }
  if ((product.upgradeId || product.decoration) && quantity !== 1) {
    return { state, ok: false, reason: 'Las mejoras se compran de una en una.' }
  }

  const total = product.price * quantity
  const balance = spendCoins(state.coins, total)
  if (balance === null) return { state, ok: false, reason: 'No tienes suficientes monedas.' }

  let next = { ...state, coins: balance }
  if (product.ingredientId || product.inventoryItemId) {
    const itemId = product.ingredientId ?? product.inventoryItemId
    const inventory = addIngredients(next.inventory, itemId, quantity)
    if (!inventory) return { state, ok: false, reason: 'No se pudo añadir el producto al inventario.' }
    next = { ...next, inventory }
  } else if (product.upgradeId) {
    next = { ...next, upgrades: { ...next.upgrades, [product.upgradeId]: true } }
  } else if (product.decoration) {
    next = { ...next, ownedDecorations: [...next.ownedDecorations, product.id] }
  }

  return { state: next, ok: true, reason: '', product, spent: total }
}

export function placeDecoration(state, productId, slotId) {
  const product = getShopProduct(productId)
  const slot = DECORATION_SLOTS.find(({ id }) => id === slotId)
  if (!product?.decoration || !state.ownedDecorations.includes(productId)) {
    return { state, ok: false, reason: 'Compra esta decoración antes de colocarla.' }
  }
  if (!slot) return { state, ok: false, reason: 'Ese lugar no está disponible.' }
  const placedDecorations = [
    ...state.placedDecorations.filter((placed) => placed.slotId !== slotId),
    { productId, slotId },
  ]
  return { state: { ...state, placedDecorations }, ok: true, reason: '' }
}

export function removeDecoration(state, slotId) {
  if (!DECORATION_SLOTS.some(({ id }) => id === slotId)) {
    return { state, ok: false, reason: 'Ese lugar no está disponible.' }
  }
  return {
    state: {
      ...state,
      placedDecorations: state.placedDecorations.filter((placed) => placed.slotId !== slotId),
    },
    ok: true,
    reason: '',
  }
}
