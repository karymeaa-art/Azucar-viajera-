export const INGREDIENTS = Object.freeze([
  {
    id: 'strawberries',
    name: 'Fresas',
    description: 'Fresas dulces de los huertos cercanos a la bahía.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'apples',
    name: 'Manzanas',
    description: 'Manzanas crujientes para postres caseros.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'lemons',
    name: 'Limones',
    description: 'Limones frescos, perfectos para una bebida fría.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'flour',
    name: 'Harina',
    description: 'Harina fina para masas suaves y galletas.',
    startingAmount: 4,
    shopPrice: 3,
  },
  {
    id: 'milk',
    name: 'Leche',
    description: 'Leche fresca para las recetas del desayuno.',
    startingAmount: 2,
    shopPrice: 4,
  },
  {
    id: 'eggs',
    name: 'Huevos',
    description: 'Huevos de granja para unir masas y batidos.',
    startingAmount: 3,
    shopPrice: 3,
  },
  {
    id: 'butter',
    name: 'Mantequilla',
    description: 'Mantequilla cremosa para hornear con cariño.',
    startingAmount: 2,
    shopPrice: 4,
  },
  {
    id: 'sugar',
    name: 'Azúcar',
    description: 'Un toque dulce para bebidas y postres.',
    startingAmount: 3,
    shopPrice: 2,
  },
  {
    id: 'bread',
    name: 'Pan',
    description: 'Rebanadas recién hechas para un almuerzo sencillo.',
    startingAmount: 0,
    shopPrice: 3,
    shopUnlockRecipeId: 'veggie-sandwich',
  },
  {
    id: 'lettuce',
    name: 'Lechuga',
    description: 'Hojas frescas y crujientes del mercado local.',
    startingAmount: 0,
    shopPrice: 2,
    shopUnlockRecipeId: 'veggie-sandwich',
  },
  {
    id: 'tomatoes',
    name: 'Tomates',
    description: 'Tomates maduros para completar el sándwich.',
    startingAmount: 0,
    shopPrice: 2,
    shopUnlockRecipeId: 'veggie-sandwich',
  },
  {
    id: 'herbs',
    name: 'Hierbas aromáticas',
    description: 'Hierbas fragantes recogidas en los senderos del jardín.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'flowers',
    name: 'Flores silvestres',
    description: 'Flores de colores que crecen junto a los caminos.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'wild-berries',
    name: 'Bayas silvestres',
    description: 'Pequeñas bayas dulces de los rincones frondosos.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'shells',
    name: 'Conchas de la bahía',
    description: 'Conchas encontradas entre la arena y las rocas.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'seed-strawberry',
    name: 'Semillas de fresa',
    description: 'Semillas para cultivar fresas en el jardín.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'seed-flower',
    name: 'Semillas de flores',
    description: 'Semillas de flores para los senderos del pueblo.',
    startingAmount: 0,
    shopPrice: null,
  },
  {
    id: 'seed-aromatic',
    name: 'Semillas aromáticas',
    description: 'Pequeñas plantas para perfumar la cocina.',
    startingAmount: 0,
    shopPrice: null,
  },
])

export function createStartingInventory() {
  return Object.fromEntries(INGREDIENTS.map(({ id, startingAmount }) => [id, startingAmount]))
}

export function canConsumeIngredients(inventory, requirements) {
  return requirements.every(({ id, quantity }) => (
    Number.isInteger(inventory[id]) && inventory[id] >= quantity
  ))
}

export function missingIngredients(inventory, requirements) {
  return requirements
    .filter(({ id, quantity }) => (inventory[id] ?? 0) < quantity)
    .map(({ id, quantity }) => ({
      id,
      missing: quantity - (inventory[id] ?? 0),
    }))
}

export function consumeIngredients(inventory, requirements) {
  if (!canConsumeIngredients(inventory, requirements)) return null

  const updatedInventory = { ...inventory }
  requirements.forEach(({ id, quantity }) => {
    updatedInventory[id] -= quantity
  })
  return updatedInventory
}

export function addIngredients(inventory, ingredientId, quantity) {
  const ingredient = INGREDIENTS.find((item) => item.id === ingredientId)
  if (!ingredient || !Number.isInteger(quantity) || quantity <= 0) return null

  return {
    ...inventory,
    [ingredientId]: (inventory[ingredientId] ?? 0) + quantity,
  }
}

export function getShopPrice(ingredientId, unlockedRecipeIds) {
  const ingredient = INGREDIENTS.find((item) => item.id === ingredientId)
  if (
    !ingredient
    || !Number.isInteger(ingredient.shopPrice)
    || ingredient.shopPrice <= 0
  ) return null
  if (
    ingredient.shopUnlockRecipeId
    && !unlockedRecipeIds.includes(ingredient.shopUnlockRecipeId)
  ) return null
  return ingredient.shopPrice
}
