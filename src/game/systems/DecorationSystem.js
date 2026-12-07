import { DECORATION_SLOTS, getShopProduct } from './ShopSystem.js'

const TEXTURES = Object.freeze({
  'berry-awning': 'decor-awning',
  'warm-lights': 'decor-lights',
  'flower-planter': 'decor-planter',
  'cafe-table': 'decor-table',
  'cafe-chair': 'decor-chair',
  'chalk-sign': 'decor-sign',
})

class DecorationSystem {
  constructor(scene) {
    this.scene = scene
    this.items = []
    this.render(scene.registry.get('placedDecorations') ?? [])
  }

  render(placedDecorations) {
    this.items.forEach((item) => item.destroy())
    this.items = []

    placedDecorations.forEach(({ productId, slotId }) => {
      const product = getShopProduct(productId)
      const slot = DECORATION_SLOTS.find((entry) => entry.id === slotId)
      const texture = TEXTURES[productId]
      if (!product || !slot || !texture || !this.scene.textures.exists(texture)) return

      const item = this.scene.add.image(slot.x, slot.y, texture)
        .setOrigin(0.5, 0.9)
        .setScale(productId === 'warm-lights' ? 1.65 : 1.45)
        .setDepth(slot.depth)
      this.items.push(item)
    })
  }

  destroy() {
    this.items.forEach((item) => item.destroy())
    this.items = []
  }
}

export default DecorationSystem
