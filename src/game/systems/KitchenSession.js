import { DEFAULT_CHARACTER_CONFIG, normalizeCharacterConfig } from '../character/CharacterConfig.js'
import { addIngredients, createStartingInventory, getShopPrice } from './InventorySystem.js'
import { awardCoins, getQualityReward, STARTING_COINS } from './EconomySystem.js'
import { DEFAULT_UNLOCKED_RECIPE_IDS, getRecipe } from './RecipeSystem.js'
import { cookRecipe } from './CookingSystem.js'
import { assignOrderStatuses } from './OrderSystem.js'
import { applyQuestAction, activateQuest, createInitialQuestProgress, QUESTS } from './QuestSystem.js'
import {
  createInitialRelationships,
  evaluateGift,
  getDialogue,
  getVillager,
} from './RelationshipSystem.js'
import { purchaseProduct as buyProduct, placeDecoration as putDecoration, removeDecoration as takeDecoration } from './ShopSystem.js'
import { normalizeSaveData } from './SaveSystem.js'

function createInitialState({ characterConfig = DEFAULT_CHARACTER_CONFIG, saveId = null } = {}) {
  return {
    saveId,
    characterConfig: normalizeCharacterConfig(characterConfig),
    inventory: createStartingInventory(),
    dishes: {},
    dishQualities: {},
    recipesPrepared: {},
    coins: STARTING_COINS,
    unlockedRecipeIds: [...DEFAULT_UNLOCKED_RECIPE_IDS],
    orders: [],
    completedOrders: 0,
    completedOrderHistory: [],
    questProgress: createInitialQuestProgress(),
    relationships: createInitialRelationships(),
    collections: { foundIngredients: [], specialItems: [] },
    ownedDecorations: [],
    placedDecorations: [],
    upgrades: { whisk: false, pan: false, bowl: false },
    visits: { market: false },
  }
}

function applyActions(state, actions) {
  return actions.reduce((result, action) => {
    const updated = applyQuestAction(result.state, action)
    return {
      state: updated.state,
      completed: [...result.completed, ...updated.completed],
    }
  }, { state, completed: [] })
}

function getQuestNotices(completed) {
  return completed.map(({ id, title, reward }) => ({
    id,
    title,
    reward,
    message: `Misión completada: ${title}`,
  }))
}

function getEffectiveQuality(state, recipeId, quality) {
  const recipe = getRecipe(recipeId)
  const usesUpgradedTool = recipe?.activities?.some((activity) => (
    (activity.type === 'whisk' && state.upgrades.whisk)
    || (activity.type === 'cook' && activity.tool === 'pan' && state.upgrades.pan)
    || (['mix', 'knead'].includes(activity.type) && state.upgrades.bowl)
  ))
  if (!usesUpgradedTool) return quality
  const qualityLevels = ['normal', 'delicious', 'special']
  const index = qualityLevels.indexOf(quality)
  return index < 0 ? quality : qualityLevels[Math.min(index + 1, qualityLevels.length - 1)]
}

export class KitchenSession {
  constructor() {
    this.state = createInitialState()
    this.listeners = new Set()
  }

  getSnapshot = () => this.state

  subscribe = (listener) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  reset({ characterConfig = DEFAULT_CHARACTER_CONFIG, saveId = null } = {}) {
    this.publish(createInitialState({ characterConfig, saveId }))
  }

  restore(saveData, saveId = saveData?.saveId ?? null) {
    const restored = normalizeSaveData(saveData)
    restored.saveId = saveId
    this.publish(restored)
  }

  setSaveId(saveId) {
    if (typeof saveId !== 'string' || !saveId) {
      throw new TypeError('El identificador de partida no es válido.')
    }
    this.publish({ ...this.state, saveId })
  }

  publish(nextState) {
    if (nextState === this.state) return
    this.state = nextState
    this.listeners.forEach((listener) => listener())
  }

  addOrder(order) {
    if (!order || typeof order.id !== 'string' || typeof order.customerName !== 'string') return false
    if (this.state.orders.length >= 3) return false
    const recipe = getRecipe(order.recipeId)
    const quantity = Number.isInteger(order.quantity) && order.quantity > 0 ? order.quantity : 1
    if (!recipe || !this.state.unlockedRecipeIds.includes(recipe.id)) return false
    if (this.state.orders.some((existing) => existing.id === order.id)) return false

    const orders = assignOrderStatuses([
      ...this.state.orders,
      {
        id: order.id,
        customerName: order.customerName,
        avatar: order.avatar ?? 'default',
        recipeId: recipe.id,
        quantity,
        reward: recipe.price * quantity,
        status: 'waiting',
      },
    ], this.state.dishes)
    this.publish({
      ...this.state,
      orders,
    })
    return true
  }

  setOrderPreparation(recipeId, preparing) {
    let orders = assignOrderStatuses(this.state.orders, this.state.dishes)
    let preparingOrder = null
    if (preparing) {
      preparingOrder = orders.find((order) => (
        order.recipeId === recipeId && order.status === 'waiting'
      )) ?? null
      if (preparingOrder) {
        orders = assignOrderStatuses(orders, this.state.dishes, preparingOrder.id)
      }
    }
    if (orders.some((order, index) => order !== this.state.orders[index])) {
      this.publish({ ...this.state, orders })
    }
    return preparingOrder
  }

  prepare(recipeId, quality = 'normal') {
    const effectiveQuality = getEffectiveQuality(this.state, recipeId, quality)
    const result = cookRecipe(this.state, recipeId, effectiveQuality)
    if (!result.ok) return result
    const recipesPrepared = {
      ...result.state.recipesPrepared,
      [recipeId]: (result.state.recipesPrepared?.[recipeId] ?? 0) + 1,
    }
    const progression = applyActions(
      { ...result.state, recipesPrepared },
      [{ type: 'prepare', recipeId }],
    )
    const orders = assignOrderStatuses(progression.state.orders, progression.state.dishes)
    const nextState = { ...progression.state, orders }
    this.publish(nextState)
    return {
      ...result,
      quality: effectiveQuality,
      state: nextState,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  addIngredient(ingredientId, quantity) {
    const inventory = addIngredients(this.state.inventory, ingredientId, quantity)
    if (!inventory) return { ok: false, reason: 'No se pudo añadir ese ingrediente.' }
    const foundIngredients = this.state.collections.foundIngredients.includes(ingredientId)
      ? this.state.collections.foundIngredients
      : [...this.state.collections.foundIngredients, ingredientId]
    const specialItems = ingredientId === 'shells' && !this.state.collections.specialItems.includes('shells')
      ? [...this.state.collections.specialItems, 'shells']
      : this.state.collections.specialItems
    const next = {
      ...this.state,
      inventory,
      collections: { ...this.state.collections, foundIngredients, specialItems },
    }
    const progression = applyActions(next, [{ type: 'gather', ingredientId, amount: quantity }])
    this.publish(progression.state)
    return {
      ok: true,
      quantity,
      ingredientId,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  purchaseProduct(productId, quantity = 1) {
    const purchase = buyProduct(this.state, productId, quantity)
    if (!purchase.ok) return purchase
    const progression = applyActions(
      purchase.state,
      [{ type: 'purchase', productId, amount: quantity }],
    )
    this.publish(progression.state)
    return {
      ...purchase,
      state: progression.state,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  purchaseIngredient(ingredientId, quantity = 1) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return { ok: false, reason: 'Elige una cantidad entre 1 y 20.' }
    }
    const result = this.purchaseProduct(ingredientId, quantity)
    if (!result.ok) {
      const legacyPrice = getShopPrice(ingredientId, this.state.unlockedRecipeIds)
      return {
        ...result,
        reason: legacyPrice === null && result.reason.includes('producto')
          ? 'Este ingrediente aún no está disponible en el mercado.'
          : result.reason,
      }
    }
    return {
      ...result,
      ingredientId,
      quantity,
      cost: result.spent,
    }
  }

  visitMarket() {
    const alreadyVisited = this.state.visits.market
    const next = { ...this.state, visits: { ...this.state.visits, market: true } }
    const progression = alreadyVisited
      ? { state: next, completed: [] }
      : applyActions(next, [{ type: 'visit-market' }])
    this.publish(progression.state)
    return { ok: true, completedQuests: getQuestNotices(progression.completed) }
  }

  talkToVillager(villagerId) {
    const villager = getVillager(villagerId)
    if (!villager) return { ok: false, reason: 'No se encontró a este habitante.' }
    const previous = this.state.relationships[villagerId]
    const completedQuest = QUESTS.find((quest) => (
      quest.requesterId === villagerId
      && this.state.questProgress[quest.id]?.status === 'completed'
      && !previous.acknowledgedQuestIds.includes(quest.id)
    ))
    const dialogue = getDialogue(villagerId, previous, Boolean(completedQuest))
    const firstMeeting = !previous.met
    const friendship = Math.min(100, previous.friendship + (firstMeeting ? 5 : 1))
    const relationship = {
      ...previous,
      met: true,
      friendship,
      conversations: previous.conversations + 1,
      acknowledgedQuestIds: completedQuest
        ? [...previous.acknowledgedQuestIds, completedQuest.id]
        : previous.acknowledgedQuestIds,
    }
    const next = {
      ...this.state,
      relationships: { ...this.state.relationships, [villagerId]: relationship },
    }
    const actions = []
    if (firstMeeting) actions.push({ type: 'meet-villager', villagerId })
    actions.push({ type: 'friendship', villagerId, friendship })
    const progression = applyActions(next, actions)
    this.publish(progression.state)
    return {
      ok: true,
      villager,
      dialogue,
      relationship,
      firstMeeting,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  giveGift(villagerId, giftType, itemId) {
    const villager = getVillager(villagerId)
    const relationship = this.state.relationships[villagerId]
    if (!villager || !relationship?.met) {
      return { ok: false, reason: 'Conoce al habitante antes de ofrecerle un regalo.' }
    }

    let next = this.state
    if (giftType === 'dish') {
      if (!this.state.unlockedRecipeIds.includes(itemId) || (this.state.dishes[itemId] ?? 0) < 1) {
        return { ok: false, reason: 'No tienes ese platillo listo para regalar.' }
      }
      const dishes = { ...this.state.dishes, [itemId]: this.state.dishes[itemId] - 1 }
      const dishQualities = { ...this.state.dishQualities }
      const qualities = [...(dishQualities[itemId] ?? [])]
      qualities.shift()
      dishQualities[itemId] = qualities
      next = { ...this.state, dishes, dishQualities }
    } else if (giftType === 'ingredient') {
      if ((this.state.inventory[itemId] ?? 0) < 1) {
        return { ok: false, reason: 'No tienes ese ingrediente para regalar.' }
      }
      next = {
        ...this.state,
        inventory: { ...this.state.inventory, [itemId]: this.state.inventory[itemId] - 1 },
      }
    } else {
      return { ok: false, reason: 'Este tipo de regalo no está disponible.' }
    }

    const giftKey = `${giftType}:${itemId}`
    const giftCount = relationship.giftHistory[giftKey] ?? 0
    const evaluation = evaluateGift(villagerId, giftType, itemId, giftCount)
    const updatedRelationship = {
      ...relationship,
      friendship: Math.min(100, relationship.friendship + evaluation.friendship),
      giftHistory: { ...relationship.giftHistory, [giftKey]: giftCount + 1 },
    }
    next = {
      ...next,
      relationships: { ...next.relationships, [villagerId]: updatedRelationship },
    }
    const progression = applyActions(next, [
      { type: 'gift', villagerId, giftType, itemId },
      { type: 'friendship', villagerId, friendship: updatedRelationship.friendship },
    ])
    this.publish(progression.state)
    return {
      ok: true,
      reaction: evaluation.reaction,
      liked: evaluation.liked,
      relationship: updatedRelationship,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  activateQuest(questId) {
    const questProgress = activateQuest(this.state.questProgress, questId)
    if (!questProgress) return { ok: false, reason: 'Esta misión no está disponible para activar.' }
    this.publish({ ...this.state, questProgress })
    return { ok: true }
  }

  placeDecoration(productId, slotId) {
    const result = putDecoration(this.state, productId, slotId)
    if (result.ok) this.publish(result.state)
    return result
  }

  removeDecoration(slotId) {
    const result = takeDecoration(this.state, slotId)
    if (result.ok) this.publish(result.state)
    return result
  }

  serveOrder(orderId) {
    const order = this.state.orders.find((item) => item.id === orderId)
    if (!order) return { ok: false, reason: 'Este pedido ya no está disponible.' }
    if (order.status !== 'ready') {
      return {
        ok: false,
        reason: (this.state.dishes[order.recipeId] ?? 0) > 0
          ? 'Las porciones disponibles ya están reservadas para otro pedido.'
          : 'Prepara el platillo antes de entregarlo.',
      }
    }

    const dishes = { ...this.state.dishes }
    const dishQualities = { ...(this.state.dishQualities ?? {}) }
    const qualities = [...(dishQualities[order.recipeId] ?? [])]
    const deliveredQualities = qualities.splice(0, order.quantity)
    const averageBonus = deliveredQualities.reduce(
      (total, quality) => total + getQualityReward(quality),
      0,
    )
    const reward = order.reward + averageBonus
    dishes[order.recipeId] -= order.quantity
    dishQualities[order.recipeId] = qualities
    const remainingOrders = this.state.orders.filter((item) => item.id !== orderId)
    const next = {
      ...this.state,
      dishes,
      dishQualities,
      coins: awardCoins(this.state.coins, reward),
      orders: assignOrderStatuses(remainingOrders, dishes),
      completedOrders: this.state.completedOrders + 1,
      completedOrderHistory: [
        ...this.state.completedOrderHistory,
        { ...order, status: 'served', rewardEarned: reward, deliveredQualities },
      ],
    }
    const progression = applyActions(next, [
      { type: 'deliver', recipeId: order.recipeId, amount: order.quantity },
    ])
    this.publish(progression.state)
    return {
      ok: true,
      reward,
      deliveredQualities,
      completedQuests: getQuestNotices(progression.completed),
    }
  }

  unlockRecipe(recipeId) {
    const recipe = getRecipe(recipeId)
    if (!recipe || this.state.unlockedRecipeIds.includes(recipe.id)) return false
    this.publish({
      ...this.state,
      unlockedRecipeIds: [...this.state.unlockedRecipeIds, recipe.id],
    })
    return true
  }

  getSaveData() {
    return JSON.parse(JSON.stringify(this.state))
  }
}
