import { GAME_EVENTS } from '../gameEvents.js'
import ResourceNode from './ResourceNode.js'

const COOLDOWN_STORAGE_KEY = 'azucar-viajera.resource-regeneration.v1'
const DEFAULT_COOLDOWN = 3 * 60 * 1000

const RESOURCE_NODES = [
  {
    id: 'garden-strawberries',
    x: 760,
    y: 680,
    texture: 'gather-strawberry-patch',
    scale: 1.45,
    ingredientId: 'strawberries',
    label: 'FRESAS',
    kind: 'berries',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'garden-wild-berries',
    x: 420,
    y: 605,
    texture: 'gather-wild-berry',
    scale: 1.5,
    ingredientId: 'wild-berries',
    label: 'BAYAS',
    kind: 'berries',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'garden-herbs',
    x: 850,
    y: 495,
    texture: 'gather-herbs',
    scale: 1.5,
    ingredientId: 'herbs',
    label: 'HIERBAS',
    kind: 'herbs',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'garden-flowers',
    x: 665,
    y: 545,
    texture: 'gather-flower-patch',
    scale: 1.45,
    ingredientId: 'flowers',
    label: 'FLORES',
    kind: 'flowers',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'orchard-apples',
    x: 300,
    y: 505,
    texture: 'gather-apple-tree',
    scale: 1.55,
    ingredientId: 'apples',
    label: 'MANZANAS',
    kind: 'apples',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'shore-lemons',
    x: 1330,
    y: 752,
    texture: 'gather-lemon-bush',
    scale: 1.5,
    ingredientId: 'lemons',
    label: 'LIMONES',
    kind: 'lemons',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'shore-shells',
    x: 1560,
    y: 770,
    texture: 'gather-shells',
    scale: 1.6,
    ingredientId: 'shells',
    label: 'CONCHAS',
    kind: 'shells',
    amount: 2,
    cooldown: DEFAULT_COOLDOWN,
  },
  {
    id: 'town-market',
    x: 1540,
    y: 510,
    texture: 'gather-market-stall',
    scale: 1.55,
    label: 'MERCADO',
    kind: 'market',
    amount: 0,
    cooldown: 0,
  },
]

function readCooldowns() {
  if (typeof window === 'undefined') return {}
  const saved = window.localStorage.getItem(COOLDOWN_STORAGE_KEY)
  if (!saved) return {}
  const parsed = JSON.parse(saved)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new TypeError('El registro de regeneración de recursos tiene un formato inválido.')
  }
  return Object.fromEntries(
    Object.entries(parsed).filter(([id, time]) => (
      RESOURCE_NODES.some((node) => node.id === id)
      && Number.isFinite(time)
    )),
  )
}

class GatheringSystem {
  constructor(scene, interactions) {
    this.scene = scene
    this.interactions = interactions
    try {
      this.cooldowns = readCooldowns()
    } catch (error) {
      console.error('No se pudieron leer los tiempos de regeneración de recursos.', error)
      this.cooldowns = {}
      this.interactions.showMessage('No se pudo leer el registro de recursos; estarán disponibles de nuevo.')
    }
    this.nodes = new Map()

    RESOURCE_NODES.forEach((config) => {
      const readyAt = this.cooldowns[config.id]
      const available = !readyAt || readyAt <= Date.now()
      if (readyAt && readyAt <= Date.now()) delete this.cooldowns[config.id]
      const node = new ResourceNode(scene, config, available)
      this.nodes.set(config.id, node)
      node.interactionTarget = this.interactions.register({
        x: config.x,
        y: config.y,
        radius: config.kind === 'market' ? 100 : 82,
        label: available || config.kind === 'market' ? config.label : 'EN REPOSO',
        onInteract: () => this.interact(config),
      })
    })

    scene.game.events.on(GAME_EVENTS.RESOURCE_COLLECTED, this.handleCollection, this)
  }

  interact(config) {
    const node = this.nodes.get(config.id)
    if (config.kind !== 'market' && !node?.available) {
      const minutes = Math.max(1, Math.ceil(((this.cooldowns[config.id] ?? Date.now()) - Date.now()) / 60000))
      this.interactions.showMessage(`Este recurso volverá a crecer en aproximadamente ${minutes} min.`)
      return
    }

    if (config.kind === 'market') {
      this.scene.game.events.emit(GAME_EVENTS.OPEN_SHOP, {
        ...config,
      })
      return
    }

    this.scene.game.events.emit(GAME_EVENTS.OPEN_GATHERING, {
      ...config,
      availableAt: this.cooldowns[config.id] ?? null,
    })
  }

  handleCollection(result) {
    if (!result || typeof result.nodeId !== 'string') return
    const node = this.nodes.get(result.nodeId)
    if (!node || node.config.kind === 'market' || !node.available) return

    const cooldown = node.config.cooldown
    const availableAt = Date.now() + cooldown
    this.cooldowns[node.config.id] = availableAt
    node.setAvailable(false)
    node.celebrate()
    if (node.interactionTarget) node.interactionTarget.label = 'EN REPOSO'
    this.interactions.showMessage(`¡Recolectaste ${result.quantity} ${result.ingredientName.toLowerCase()}!`)
    this.persistCooldowns()
  }

  persistCooldowns() {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(COOLDOWN_STORAGE_KEY, JSON.stringify(this.cooldowns))
    } catch (error) {
      console.error('No se pudo guardar la regeneración de recursos.', error)
      this.interactions.showMessage('No se pudo guardar el tiempo de regeneración en este navegador.')
    }
  }

  update() {
    const now = Date.now()
    this.nodes.forEach((node, id) => {
      const readyAt = this.cooldowns[id]
      if (readyAt && now >= readyAt) {
        delete this.cooldowns[id]
        node.setAvailable(true)
        if (node.interactionTarget) node.interactionTarget.label = node.config.label
        this.persistCooldowns()
      }
    })
  }

  destroy() {
    this.scene.game.events.off(GAME_EVENTS.RESOURCE_COLLECTED, this.handleCollection, this)
    this.nodes.forEach((node) => node.destroy())
    this.nodes.clear()
  }
}

export default GatheringSystem
