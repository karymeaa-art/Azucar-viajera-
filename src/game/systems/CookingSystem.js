import { getRecipe } from './RecipeSystem.js'
import { canConsumeIngredients, consumeIngredients } from './InventorySystem.js'
import { DISH_QUALITY } from './EconomySystem.js'

export function canPrepareRecipe(state, recipeId) {
  const recipe = getRecipe(recipeId)
  if (!recipe) return { ok: false, reason: 'Esta receta no está disponible.' }
  if (!state.unlockedRecipeIds.includes(recipe.id)) {
    return { ok: false, reason: 'Esta receta se desbloqueará más adelante en el viaje.' }
  }
  if (!canConsumeIngredients(state.inventory, recipe.ingredients)) {
    return { ok: false, reason: 'Faltan ingredientes para preparar esta receta.' }
  }
  return { ok: true, reason: '' }
}

export function cookRecipe(state, recipeId, quality = 'normal') {
  if (!DISH_QUALITY[quality]) {
    return { state, ok: false, reason: 'La calidad de la preparación no es válida.' }
  }
  const availability = canPrepareRecipe(state, recipeId)
  if (!availability.ok) return { state, ...availability }

  const recipe = getRecipe(recipeId)
  const inventory = consumeIngredients(state.inventory, recipe.ingredients)
  const dishQualities = { ...(state.dishQualities ?? {}) }
  const qualities = [...(dishQualities[recipe.id] ?? [])]
  qualities.push(quality)
  dishQualities[recipe.id] = qualities
  return {
    ok: true,
    reason: '',
    state: {
      ...state,
      inventory,
      dishes: {
        ...state.dishes,
        [recipe.id]: (state.dishes[recipe.id] ?? 0) + 1,
      },
      dishQualities,
    },
  }
}
