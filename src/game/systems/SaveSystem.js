import { DEFAULT_CHARACTER_CONFIG, normalizeCharacterConfig } from '../character/CharacterConfig.js'
import { createStartingInventory, INGREDIENTS } from './InventorySystem.js'
import { DEFAULT_UNLOCKED_RECIPE_IDS, RECIPES } from './RecipeSystem.js'
import { assignOrderStatuses } from './OrderSystem.js'
import { createInitialQuestProgress, normalizeQuestProgress } from './QuestSystem.js'
import { createInitialRelationships, normalizeRelationships } from './RelationshipSystem.js'
import { DECORATION_SLOTS, getShopProduct } from './ShopSystem.js'

export const SAVE_VERSION = 1
export const SAVE_STORAGE_KEY = 'azucar-viajera.saves.v1'
export const SAVE_BACKUP_KEY = 'azucar-viajera.saves.backup.v1'

const RECIPE_IDS = new Set(RECIPES.map(({ id }) => id))
const INGREDIENT_IDS = new Set(INGREDIENTS.map(({ id }) => id))
const QUALITY_IDS = new Set(['normal', 'delicious', 'special'])
const UPGRADE_IDS = ['whisk', 'pan', 'bowl']
const DECORATION_PRODUCT_IDS = new Set([
  'berry-awning',
  'warm-lights',
  'flower-planter',
  'cafe-table',
  'cafe-chair',
  'chalk-sign',
])
const DECORATION_SLOT_IDS = new Set(DECORATION_SLOTS.map(({ id }) => id))

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function requireInteger(value, label, minimum = 0) {
  if (!Number.isInteger(value) || value < minimum) {
    throw new TypeError(`El dato guardado «${label}» no es válido.`)
  }
  return value
}

function normalizeCountRecord(value, allowedIds, label) {
  if (!isRecord(value)) throw new TypeError(`El dato guardado «${label}» no es válido.`)
  const record = {}
  Object.entries(value).forEach(([id, count]) => {
    if (!allowedIds.has(id)) return
    record[id] = requireInteger(count, `${label}.${id}`)
  })
  return record
}

export function normalizeSaveData(value) {
  if (!isRecord(value)) throw new TypeError('La partida guardada no tiene un formato válido.')

  const defaults = createStartingInventory()
  const inventory = { ...defaults }
  if (value.inventory !== undefined && !isRecord(value.inventory)) {
    throw new TypeError('El inventario guardado no tiene un formato válido.')
  }
  Object.entries(value.inventory ?? {}).forEach(([id, quantity]) => {
    if (INGREDIENT_IDS.has(id)) inventory[id] = requireInteger(quantity, `inventory.${id}`)
  })

  const dishes = normalizeCountRecord(value.dishes ?? {}, RECIPE_IDS, 'dishes')
  const dishQualities = {}
  if (value.dishQualities !== undefined && !isRecord(value.dishQualities)) {
    throw new TypeError('Las calidades guardadas no tienen un formato válido.')
  }
  Object.entries(value.dishQualities ?? {}).forEach(([recipeId, qualities]) => {
    if (!RECIPE_IDS.has(recipeId)) return
    if (!Array.isArray(qualities) || qualities.some((quality) => !QUALITY_IDS.has(quality))) {
      throw new TypeError(`Las calidades de «${recipeId}» no son válidas.`)
    }
    dishQualities[recipeId] = [...qualities]
  })

  const unlockedRecipeIds = Array.isArray(value.unlockedRecipeIds)
    ? [...new Set(value.unlockedRecipeIds.filter((id) => RECIPE_IDS.has(id)))]
    : [...DEFAULT_UNLOCKED_RECIPE_IDS]
  DEFAULT_UNLOCKED_RECIPE_IDS.forEach((id) => {
    if (!unlockedRecipeIds.includes(id)) unlockedRecipeIds.push(id)
  })

  const orders = []
  const orderIds = new Set()
  if (Array.isArray(value.orders)) {
    value.orders.forEach((order) => {
      if (
        orders.length >= 3
        || !isRecord(order)
        || typeof order.id !== 'string'
        || orderIds.has(order.id)
        || typeof order.customerName !== 'string'
        || !RECIPE_IDS.has(order.recipeId)
        || !unlockedRecipeIds.includes(order.recipeId)
      ) return

      const quantity = requireInteger(order.quantity, `orders.${order.id}.quantity`, 1)
      orders.push({
        id: order.id,
        customerName: order.customerName,
        avatar: typeof order.avatar === 'string' ? order.avatar : 'default',
        recipeId: order.recipeId,
        quantity,
        reward: requireInteger(order.reward, `orders.${order.id}.reward`),
        status: 'waiting',
      })
      orderIds.add(order.id)
    })
  }

  const history = Array.isArray(value.completedOrderHistory)
    ? value.completedOrderHistory.filter((order) => (
      isRecord(order) && RECIPE_IDS.has(order.recipeId) && typeof order.id === 'string'
    )).map((order) => ({
      ...order,
      deliveredQualities: Array.isArray(order.deliveredQualities)
        ? order.deliveredQualities.filter((quality) => QUALITY_IDS.has(quality))
        : [],
      rewardEarned: Number.isInteger(order.rewardEarned) && order.rewardEarned >= 0
        ? order.rewardEarned
        : 0,
      status: 'served',
    }))
    : []

  const upgrades = isRecord(value.upgrades) ? value.upgrades : {}
  const normalizedUpgrades = Object.fromEntries(UPGRADE_IDS.map((id) => [id, upgrades[id] === true]))
  const ownedDecorations = Array.isArray(value.ownedDecorations)
    ? [...new Set(value.ownedDecorations.filter((id) => (
      DECORATION_PRODUCT_IDS.has(id) && getShopProduct(id)?.decoration
    )))]
    : []
  const placedDecorations = Array.isArray(value.placedDecorations)
    ? value.placedDecorations.filter((entry) => (
      isRecord(entry)
      && DECORATION_PRODUCT_IDS.has(entry.productId)
      && ownedDecorations.includes(entry.productId)
      && DECORATION_SLOT_IDS.has(entry.slotId)
    )).map(({ productId, slotId }) => ({ productId, slotId }))
    : []
  const placedBySlot = new Map(placedDecorations.map((item) => [item.slotId, item]))

  const collections = isRecord(value.collections) ? value.collections : {}
  const foundIngredients = Array.isArray(collections.foundIngredients)
    ? [...new Set(collections.foundIngredients.filter((id) => INGREDIENT_IDS.has(id)))]
    : []
  const specialItems = Array.isArray(collections.specialItems)
    ? [...new Set(collections.specialItems.filter((id) => typeof id === 'string' && id.length <= 60))]
    : []

  return {
    saveId: typeof value.saveId === 'string' ? value.saveId : null,
    characterConfig: normalizeCharacterConfig(value.characterConfig ?? DEFAULT_CHARACTER_CONFIG),
    inventory,
    dishes,
    dishQualities,
    coins: requireInteger(value.coins ?? 24, 'coins'),
    unlockedRecipeIds,
    orders: assignOrderStatuses(orders, dishes),
    completedOrders: requireInteger(value.completedOrders ?? history.length, 'completedOrders'),
    completedOrderHistory: history,
    recipesPrepared: normalizeCountRecord(value.recipesPrepared ?? {}, RECIPE_IDS, 'recipesPrepared'),
    questProgress: normalizeQuestProgress(value.questProgress ?? createInitialQuestProgress()),
    relationships: normalizeRelationships(value.relationships ?? createInitialRelationships()),
    collections: { foundIngredients, specialItems },
    ownedDecorations,
    placedDecorations: [...placedBySlot.values()],
    upgrades: normalizedUpgrades,
    visits: { market: value.visits?.market === true },
  }
}

function normalizeEnvelope(value) {
  if (!isRecord(value) || value.version !== SAVE_VERSION || !Array.isArray(value.slots)) {
    throw new TypeError('El archivo de partidas no corresponde a una versión compatible.')
  }
  const slots = value.slots.map((slot) => {
    if (!isRecord(slot) || typeof slot.id !== 'string' || typeof slot.title !== 'string') {
      throw new TypeError('Una de las ranuras de partida está dañada.')
    }
    const createdAt = Number.isFinite(slot.createdAt) ? slot.createdAt : Date.now()
    const updatedAt = Number.isFinite(slot.updatedAt) ? slot.updatedAt : createdAt
    return {
      id: slot.id,
      title: slot.title.slice(0, 40),
      createdAt,
      updatedAt,
      data: normalizeSaveData(slot.data),
    }
  })
  const activeSlotId = slots.some(({ id }) => id === value.activeSlotId) ? value.activeSlotId : null
  return { version: SAVE_VERSION, activeSlotId, slots }
}

function makeSlotId() {
  return `bay-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export class SaveSystem {
  constructor(storage = globalThis.localStorage) {
    if (!storage) throw new Error('El almacenamiento local no está disponible en este navegador.')
    this.storage = storage
    this.recoveredFromBackup = false
  }

  readEnvelope() {
    const primary = this.storage.getItem(SAVE_STORAGE_KEY)
    if (!primary) {
      const backup = this.storage.getItem(SAVE_BACKUP_KEY)
      if (!backup) return { version: SAVE_VERSION, activeSlotId: null, slots: [] }
      try {
        this.recoveredFromBackup = true
        return normalizeEnvelope(JSON.parse(backup))
      } catch (error) {
        throw new Error('No se pudo recuperar el archivo de partidas de respaldo.', { cause: error })
      }
    }

    try {
      return normalizeEnvelope(JSON.parse(primary))
    } catch (primaryError) {
      const backup = this.storage.getItem(SAVE_BACKUP_KEY)
      if (!backup) {
        throw new Error('No se pudo recuperar el archivo de partidas guardadas.', { cause: primaryError })
      }
      try {
        this.recoveredFromBackup = true
        return normalizeEnvelope(JSON.parse(backup))
      } catch (backupError) {
        throw new Error('La partida principal y su copia de respaldo están dañadas.', { cause: backupError })
      }
    }
  }

  writeEnvelope(envelope) {
    const serialized = JSON.stringify(envelope)
    const previous = this.storage.getItem(SAVE_STORAGE_KEY)
    if (previous && !this.recoveredFromBackup) this.storage.setItem(SAVE_BACKUP_KEY, previous)
    this.storage.setItem(SAVE_STORAGE_KEY, serialized)
    this.recoveredFromBackup = false
  }

  listSlots() {
    return this.readEnvelope().slots
      .map(({ id, title, createdAt, updatedAt }) => ({ id, title, createdAt, updatedAt }))
      .sort((left, right) => right.updatedAt - left.updatedAt)
  }

  createSlot(saveData, title) {
    const envelope = this.readEnvelope()
    const id = makeSlotId()
    const timestamp = Date.now()
    const slot = {
      id,
      title: (typeof title === 'string' && title.trim() ? title.trim() : `Partida ${envelope.slots.length + 1}`).slice(0, 40),
      createdAt: timestamp,
      updatedAt: timestamp,
      data: { ...normalizeSaveData(saveData), saveId: id },
    }
    this.writeEnvelope({
      ...envelope,
      activeSlotId: id,
      slots: [...envelope.slots, slot],
    })
    return { ...slot }
  }

  saveSlot(slotId, saveData) {
    const envelope = this.readEnvelope()
    const exists = envelope.slots.some(({ id }) => id === slotId)
    if (!exists) throw new Error('No se encontró la ranura de partida que se intenta guardar.')
    const updatedAt = Date.now()
    const slots = envelope.slots.map((slot) => slot.id !== slotId
      ? slot
      : { ...slot, updatedAt, data: { ...normalizeSaveData(saveData), saveId: slotId } })
    this.writeEnvelope({ ...envelope, activeSlotId: slotId, slots })
  }

  loadSlot(slotId) {
    const envelope = this.readEnvelope()
    const slot = envelope.slots.find(({ id }) => id === slotId)
    if (!slot) return null
    return { ...slot, data: { ...slot.data, saveId: slot.id } }
  }

  loadActiveSlot() {
    const envelope = this.readEnvelope()
    const active = envelope.slots.find(({ id }) => id === envelope.activeSlotId)
      ?? [...envelope.slots].sort((left, right) => right.updatedAt - left.updatedAt)[0]
    return active ? { ...active, data: { ...active.data, saveId: active.id } } : null
  }
}
