import { addIngredients } from './InventorySystem.js'
import { awardCoins } from './EconomySystem.js'

export const QUESTS = Object.freeze([
  {
    id: 'gather-strawberries',
    title: 'Un comienzo dulce',
    description: 'Luna necesita fresas para renovar el jardín de su abuela.',
    requesterId: 'luna',
    objective: { type: 'gather', ingredientId: 'strawberries', target: 5, label: 'Recolecta 5 fresas' },
    reward: { coins: 8, ingredients: [{ id: 'sugar', quantity: 2 }] },
    startActive: true,
  },
  {
    id: 'visit-market',
    title: 'Conoce el mercado',
    description: 'Rosa quiere enseñarte de dónde vienen los ingredientes de la bahía.',
    requesterId: 'rosa',
    objective: { type: 'visit-market', target: 1, label: 'Visita el mercado' },
    reward: { coins: 6, ingredients: [{ id: 'seed-strawberry', quantity: 2 }] },
    startActive: true,
  },
  {
    id: 'meet-neighbors',
    title: 'Una bahía llena de nombres',
    description: 'Conoce a las cuatro personas que hacen de este lugar un hogar.',
    requesterId: null,
    objective: { type: 'meet-villager', target: 4, label: 'Conoce a los 4 habitantes' },
    reward: { coins: 10, ingredients: [{ id: 'herbs', quantity: 2 }] },
    startActive: true,
  },
  {
    id: 'deliver-pancakes',
    title: 'El desayuno de la plaza',
    description: 'Prepara y entrega un desayuno cálido a un cliente de la bahía.',
    requesterId: 'luna',
    objective: { type: 'deliver', recipeId: 'strawberry-pancakes', target: 1, label: 'Entrega panqueques con fresas' },
    reward: { coins: 12 },
    prerequisites: ['gather-strawberries'],
  },
  {
    id: 'make-lemonades',
    title: 'Una pausa junto al mar',
    description: 'Mateo está trazando un mapa bajo el sol. Ayúdalo con bebidas frescas.',
    requesterId: 'mateo',
    objective: { type: 'prepare', recipeId: 'lemonade', target: 3, label: 'Prepara 3 limonadas' },
    reward: { coins: 12, ingredients: [{ id: 'lemons', quantity: 2 }] },
    prerequisites: ['visit-market'],
  },
  {
    id: 'gather-herbs',
    title: 'Aromas del sendero',
    description: 'Rosa quiere hierbas aromáticas para la cocina comunitaria.',
    requesterId: 'rosa',
    objective: { type: 'gather', ingredientId: 'herbs', target: 3, label: 'Recolecta 3 hierbas' },
    reward: { coins: 8, ingredients: [{ id: 'seed-aromatic', quantity: 2 }] },
    prerequisites: ['visit-market'],
  },
  {
    id: 'gift-cookies',
    title: 'Una receta para Luna',
    description: 'Luna recuerda las galletas que horneaba con su abuela.',
    requesterId: 'luna',
    objective: { type: 'gift', villagerId: 'luna', giftType: 'dish', itemId: 'butter-cookies', target: 1, label: 'Regala galletas a Luna' },
    reward: { coins: 14, decorations: ['flower-planter'] },
    prerequisites: ['meet-neighbors'],
  },
  {
    id: 'collect-shells',
    title: 'Colores de la marea',
    description: 'Mateo busca conchas para completar los detalles de su mapa.',
    requesterId: 'mateo',
    objective: { type: 'gather', ingredientId: 'shells', target: 4, label: 'Recolecta 4 conchas' },
    reward: { coins: 10, decorations: ['warm-lights'] },
    prerequisites: ['meet-neighbors'],
  },
  {
    id: 'buy-cookware',
    title: 'Una cocina más cómoda',
    description: 'Inés recomienda una sartén de hierro para cocinar con más calma.',
    requesterId: 'ines',
    objective: { type: 'purchase', productId: 'cast-iron-pan', target: 1, label: 'Compra una sartén de hierro' },
    reward: { coins: 8 },
    prerequisites: ['visit-market'],
  },
  {
    id: 'help-ines',
    title: 'El cuaderno de Inés',
    description: 'Escucha la historia de Inés y acompáñala a recuperar su receta familiar.',
    requesterId: 'ines',
    objective: { type: 'friendship', villagerId: 'ines', target: 20, label: 'Conviértete en amiga de Inés' },
    reward: { coins: 16, recipes: ['apple-pie'], ingredients: [{ id: 'apples', quantity: 2 }] },
    prerequisites: ['deliver-pancakes', 'meet-neighbors'],
  },
  {
    id: 'help-rosa',
    title: 'La mesa de la plaza',
    description: 'Rosa quiere compartir un almuerzo con todos los vecinos.',
    requesterId: 'rosa',
    objective: { type: 'friendship', villagerId: 'rosa', target: 20, label: 'Conviértete en amiga de Rosa' },
    reward: { coins: 14, recipes: ['veggie-sandwich'], decorations: ['cafe-table'] },
    prerequisites: ['gather-herbs', 'meet-neighbors'],
  },
  {
    id: 'share-lemonade',
    title: 'Un mapa lleno de amigos',
    description: 'Mateo quiere brindar por las rutas nuevas que recorrieron juntos.',
    requesterId: 'mateo',
    objective: { type: 'friendship', villagerId: 'mateo', target: 20, label: 'Conviértete en amigo de Mateo' },
    reward: { coins: 14, decorations: ['chalk-sign'] },
    prerequisites: ['make-lemonades'],
  },
])

const QUEST_MAP = new Map(QUESTS.map((quest) => [quest.id, quest]))

export function createInitialQuestProgress() {
  return Object.fromEntries(QUESTS
    .filter((quest) => !quest.prerequisites?.length)
    .map((quest) => [quest.id, {
      status: quest.startActive ? 'active' : 'available',
      progress: 0,
    }]))
}

function matchesObjective(objective, action) {
  if (objective.type !== action.type) return false
  if (objective.type === 'friendship') {
    return objective.villagerId === action.villagerId
      && Number.isInteger(action.friendship)
      && action.friendship >= objective.target
  }
  if (objective.ingredientId && objective.ingredientId !== action.ingredientId) return false
  if (objective.recipeId && objective.recipeId !== action.recipeId) return false
  if (objective.villagerId && objective.villagerId !== action.villagerId) return false
  if (objective.giftType && objective.giftType !== action.giftType) return false
  if (objective.itemId && objective.itemId !== action.itemId) return false
  if (objective.productId && objective.productId !== action.productId) return false
  return true
}

function applyQuestReward(state, quest) {
  let next = state
  const reward = quest.reward
  if (reward.coins) next = { ...next, coins: awardCoins(next.coins, reward.coins) }
  if (reward.ingredients?.length) {
    const inventory = { ...next.inventory }
    reward.ingredients.forEach(({ id, quantity }) => {
      const updated = addIngredients(inventory, id, quantity)
      if (updated) Object.assign(inventory, updated)
    })
    next = { ...next, inventory }
  }
  if (reward.recipes?.length) {
    next = {
      ...next,
      unlockedRecipeIds: [...new Set([...next.unlockedRecipeIds, ...reward.recipes])],
    }
  }
  if (reward.decorations?.length) {
    next = {
      ...next,
      ownedDecorations: [...new Set([...(next.ownedDecorations ?? []), ...reward.decorations])],
    }
  }
  return next
}

export function applyQuestAction(state, action) {
  const quests = { ...(state.questProgress ?? createInitialQuestProgress()) }
  const completed = []
  const amount = Number.isInteger(action.amount) && action.amount > 0 ? action.amount : 1

  Object.entries(quests).forEach(([questId, progress]) => {
    const quest = QUEST_MAP.get(questId)
    if (!quest || progress.status !== 'active' || !matchesObjective(quest.objective, action)) return

    const current = progress.progress ?? 0
    const updatedProgress = quest.objective.type === 'friendship'
      ? quest.objective.target
      : Math.min(quest.objective.target, current + amount)
    if (updatedProgress >= quest.objective.target) {
      quests[questId] = { status: 'completed', progress: updatedProgress }
      completed.push(quest)
    } else {
      quests[questId] = { ...progress, progress: updatedProgress }
    }
  })

  let nextState = { ...state, questProgress: quests }
  completed.forEach((quest) => {
    nextState = applyQuestReward(nextState, quest)
  })

  const completedIds = new Set(
    Object.entries(quests)
      .filter(([, progress]) => progress.status === 'completed')
      .map(([id]) => id),
  )
  QUESTS.forEach((quest) => {
    if (quests[quest.id]) return
    if (quest.prerequisites?.every((id) => completedIds.has(id))) {
      quests[quest.id] = { status: 'available', progress: 0 }
    }
  })
  nextState.questProgress = quests
  return { state: nextState, completed }
}

export function activateQuest(questProgress, questId) {
  const quest = QUEST_MAP.get(questId)
  const progress = questProgress[questId]
  if (!quest || !progress || progress.status !== 'available') return null
  return {
    ...questProgress,
    [questId]: { ...progress, status: 'active' },
  }
}

export function normalizeQuestProgress(value = {}) {
  const validStatuses = new Set(['available', 'active', 'completed'])
  const defaults = createInitialQuestProgress()
  const normalized = { ...defaults }
  QUESTS.forEach(({ id }) => {
    const saved = value[id]
    if (!saved || !validStatuses.has(saved.status)) return
    const quest = QUEST_MAP.get(id)
    const progress = saved.status === 'completed'
      ? quest.objective.target
      : Number.isInteger(saved.progress) && saved.progress >= 0
      ? Math.min(saved.progress, quest.objective.target)
      : 0
    normalized[id] = {
      status: saved.status === 'completed' || progress >= quest.objective.target
        ? 'completed'
        : saved.status,
      progress,
    }
  })
  const completedIds = new Set(
    Object.entries(normalized)
      .filter(([, progress]) => progress.status === 'completed')
      .map(([id]) => id),
  )
  QUESTS.forEach((quest) => {
    if (normalized[quest.id]) return
    if (quest.prerequisites?.every((id) => completedIds.has(id))) {
      normalized[quest.id] = { status: 'available', progress: 0 }
    }
  })
  return normalized
}
