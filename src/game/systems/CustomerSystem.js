import { GAME_EVENTS } from '../gameEvents.js'
import { DISH_QUALITY } from './EconomySystem.js'
import { RECIPES } from './RecipeSystem.js'

const CUSTOMER_PROFILES = [
  { name: 'Luna', texture: 'guest-luna', avatar: 'luna' },
  { name: 'Mateo', texture: 'guest-mateo', avatar: 'mateo' },
  { name: 'Inés', texture: 'guest-ines', avatar: 'ines' },
]

const QUEUE_POSITIONS = [
  { x: 1050, y: 714 },
  { x: 1110, y: 718 },
  { x: 1170, y: 722 },
]

class CustomerSystem {
  constructor(scene) {
    this.scene = scene
    this.customers = new Map()
    this.customerProfiles = new Map()
    this.sequence = 0
    this.arrivalTimer = null
    const unlockedRecipeIds = scene.registry.get('unlockedRecipeIds')
    this.availableRecipes = RECIPES.filter((recipe) => (
      unlockedRecipeIds?.includes(recipe.id) ?? recipe.initiallyUnlocked
    ))
    const savedOrders = scene.registry.get('savedOrders') ?? []
    savedOrders.slice(0, QUEUE_POSITIONS.length).forEach((order, index) => {
      this.showCustomer(order, QUEUE_POSITIONS[index], false)
    })
    scene.game.events.on(GAME_EVENTS.CUSTOMER_SERVED, this.serveCustomer, this)
    scene.game.events.on(GAME_EVENTS.RECIPES_CHANGED, this.updateRecipes, this)
    this.scheduleArrival(savedOrders.length === 0 ? 0 : 900)
  }

  updateRecipes(unlockedRecipeIds) {
    if (!Array.isArray(unlockedRecipeIds)) return
    this.availableRecipes = RECIPES.filter((recipe) => unlockedRecipeIds.includes(recipe.id))
  }

  scheduleArrival(delay) {
    this.arrivalTimer = this.scene.time.delayedCall(delay, this.arrive, [], this)
  }

  arrive() {
    if (this.customers.size >= QUEUE_POSITIONS.length) {
      this.scheduleArrival(9000)
      return
    }
    if (this.availableRecipes.length === 0) {
      this.scheduleArrival(9000)
      return
    }

    const activeNames = new Set(this.customerProfiles.values())
    const availableProfiles = CUSTOMER_PROFILES.filter(({ name }) => !activeNames.has(name))
    if (availableProfiles.length === 0) {
      this.scheduleArrival(9000)
      return
    }

    this.sequence += 1
    const profile = availableProfiles[Math.floor(Math.random() * availableProfiles.length)]
    const recipe = this.availableRecipes[Math.floor(Math.random() * this.availableRecipes.length)]
    const id = `guest-${Date.now()}-${this.sequence}`
    const order = {
      id,
      customerName: profile.name,
      avatar: profile.avatar,
      recipeId: recipe.id,
      quantity: 1,
    }
    let accepted = false
    this.scene.game.events.emit(
      GAME_EVENTS.CUSTOMER_ORDER,
      order,
      (wasAdded) => { accepted = wasAdded === true },
    )
    if (!accepted) {
      this.scheduleArrival(9000)
      return
    }

    this.showCustomer(order, QUEUE_POSITIONS[this.customers.size], true)
    this.scheduleArrival(22000)
  }

  showCustomer(order, position, arriving) {
    const profile = CUSTOMER_PROFILES.find(({ avatar }) => avatar === order.avatar)
      ?? CUSTOMER_PROFILES.find(({ name }) => name === order.customerName)
      ?? CUSTOMER_PROFILES[0]
    const customer = this.scene.add.image(
      arriving ? 1280 : position.x,
      arriving ? 682 : position.y,
      profile.texture,
    )
      .setOrigin(0.5, 0.9)
      .setScale(1.7)
      .setDepth(arriving ? 682 : position.y)

    this.customers.set(order.id, customer)
    this.customerProfiles.set(order.id, profile.name)
    if (arriving) {
      this.scene.tweens.add({
        targets: customer,
        x: position.x,
        y: position.y,
        duration: 1800,
        ease: 'Sine.easeOut',
        onUpdate: () => customer.setDepth(customer.y),
      })
    }
  }

  repositionCustomers() {
    Array.from(this.customers.values()).forEach((customer, index) => {
      const position = QUEUE_POSITIONS[index]
      if (!position) return
      this.scene.tweens.add({
        targets: customer,
        x: position.x,
        y: position.y,
        duration: 360,
        ease: 'Sine.easeOut',
        onUpdate: () => customer.setDepth(customer.y),
      })
    })
  }

  serveCustomer(payload) {
    const orderId = typeof payload === 'string' ? payload : payload?.orderId
    const quality = typeof payload === 'object' ? payload.quality : 'normal'
    const customer = this.customers.get(orderId)
    if (!customer) return

    const sparkleCount = DISH_QUALITY[quality]?.satisfaction ?? 1
    for (let index = 0; index < sparkleCount; index += 1) {
      const sparkle = this.scene.add.star(
        customer.x + (index - (sparkleCount - 1) / 2) * 18,
        customer.y - 48,
        5,
        6,
        14,
        quality === 'special' ? 0xd88778 : 0xf2c66f,
      ).setDepth(customer.y + 20)
      this.scene.tweens.add({
        targets: sparkle,
        y: sparkle.y - 28,
        alpha: 0,
        scale: 1.8,
        duration: 620,
        ease: 'Sine.easeOut',
        onComplete: () => sparkle.destroy(),
      })
    }
    this.scene.tweens.add({
      targets: customer,
      x: customer.x + 82,
      alpha: 0,
      duration: 900,
      delay: 250,
      ease: 'Sine.easeIn',
      onComplete: () => customer.destroy(),
    })
    this.customers.delete(orderId)
    this.customerProfiles.delete(orderId)
    this.repositionCustomers()
  }

  destroy() {
    this.arrivalTimer?.remove(false)
    this.scene.game.events.off(GAME_EVENTS.CUSTOMER_SERVED, this.serveCustomer, this)
    this.scene.game.events.off(GAME_EVENTS.RECIPES_CHANGED, this.updateRecipes, this)
    this.customers.forEach((customer) => {
      this.scene.tweens.killTweensOf(customer)
      customer.destroy()
    })
    this.customers.clear()
    this.customerProfiles.clear()
  }
}

export default CustomerSystem
