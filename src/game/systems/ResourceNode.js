class ResourceNode {
  constructor(scene, config, available = true) {
    this.scene = scene
    this.config = config
    this.available = available
    this.image = scene.add.image(config.x, config.y, config.texture)
      .setOrigin(0.5, 0.88)
      .setScale(config.scale ?? 1.5)
      .setDepth(config.y + 2)

    this.glow = scene.add.ellipse(config.x, config.y - 5, 56, 20, 0xfff0c4, 0.22)
      .setDepth(config.y + 1)

    this.setAvailable(available)
  }

  startIdle() {
    this.scene.tweens.add({
      targets: this.image,
      y: this.config.y - 3,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
    this.scene.tweens.add({
      targets: this.glow,
      alpha: { from: 0.1, to: 0.34 },
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
  }

  setAvailable(available) {
    this.available = available
    this.scene.tweens.killTweensOf(this.image)
    this.scene.tweens.killTweensOf(this.glow)
    this.image.setY(this.config.y)
      .setAlpha(available ? 1 : 0.54)
      .clearTint()
    this.glow.setAlpha(available ? 0.24 : 0.07)
    if (!available) this.image.setTint(0xb9b4a1)
    else this.startIdle()
  }

  celebrate() {
    const { x, y } = this.config
    for (let index = 0; index < 5; index += 1) {
      const petal = this.scene.add.star(x, y - 34, 4, 2, 6, 0xf0cd75)
        .setDepth(y + 60)
      this.scene.tweens.add({
        targets: petal,
        x: x + (index - 2) * 13,
        y: y - 62 - (index % 2) * 10,
        alpha: 0,
        scale: 0.2,
        duration: 520 + index * 35,
        ease: 'Sine.easeOut',
        onComplete: () => petal.destroy(),
      })
    }
    this.scene.tweens.add({
      targets: this.image,
      scaleX: (this.config.scale ?? 1.5) * 1.12,
      scaleY: (this.config.scale ?? 1.5) * 0.9,
      yoyo: true,
      duration: 150,
      ease: 'Sine.easeOut',
      onComplete: () => this.image.setScale(this.config.scale ?? 1.5),
    })
  }

  destroy() {
    this.scene.tweens.killTweensOf(this.image)
    this.scene.tweens.killTweensOf(this.glow)
    this.image.destroy()
    this.glow.destroy()
  }
}

export default ResourceNode
