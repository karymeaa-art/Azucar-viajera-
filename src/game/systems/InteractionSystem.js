import Phaser from 'phaser'

class InteractionSystem {
  constructor(scene, player) {
    this.scene = scene
    this.player = player
    this.targets = []
    this.nearbyTarget = null

    const indicatorBackground = scene.add.graphics()
    indicatorBackground.fillStyle(0xfff8e9, 0.96)
    indicatorBackground.fillRoundedRect(-67, -15, 134, 30, 8)
    indicatorBackground.lineStyle(2, 0xc07b83, 0.95)
    indicatorBackground.strokeRoundedRect(-67, -15, 134, 30, 8)
    this.indicatorText = scene.add.text(0, 0, '', {
      color: '#674d46',
      fontFamily: 'Segoe UI, sans-serif',
      fontSize: '12px',
      fontStyle: 'bold',
    }).setOrigin(0.5)

    this.indicator = scene.add.container(0, 0, [indicatorBackground, this.indicatorText])
      .setDepth(15000)
      .setVisible(false)

    const messageBackground = scene.add.graphics()
    messageBackground.fillStyle(0x55453f, 0.94)
    messageBackground.fillRoundedRect(-260, -35, 520, 70, 10)
    messageBackground.lineStyle(2, 0xe7c99f, 0.8)
    messageBackground.strokeRoundedRect(-260, -35, 520, 70, 10)
    this.message = scene.add.text(0, 0, '', {
      color: '#fff8e9',
      fontFamily: 'Georgia, serif',
      fontSize: '17px',
      align: 'center',
      wordWrap: { width: 470 },
    }).setOrigin(0.5)
    this.messagePanel = scene.add.container(scene.scale.width / 2, scene.scale.height - 65, [
      messageBackground,
      this.message,
    ]).setScrollFactor(0).setDepth(20000).setVisible(false)
    scene.scale.on(Phaser.Scale.Events.RESIZE, this.layoutMessagePanel, this)

    scene.input.keyboard.on('keydown-E', this.handleInteraction, this)
  }

  layoutMessagePanel() {
    this.messagePanel?.setPosition(this.scene.scale.width / 2, this.scene.scale.height - 65)
  }

  register({ x, y, radius = 92, label = 'INTERACTUAR', onInteract }) {
    const target = { x, y, radius, label, onInteract }
    this.targets.push(target)
    return target
  }

  update() {
    let nearest = null
    let nearestDistance = Infinity

    this.targets.forEach((target) => {
      const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, target.x, target.y)
      if (distance <= target.radius && distance < nearestDistance) {
        nearest = target
        nearestDistance = distance
      }
    })

    if (!nearest) {
      this.nearbyTarget = null
      this.indicator.setVisible(false)
      return
    }

    this.nearbyTarget = nearest
    this.indicatorText.setText(`E  ${nearest.label}`)
    const sideOffset = this.player.x >= nearest.x ? -130 : 130
    this.indicator.setPosition(nearest.x + sideOffset, nearest.y - 82).setVisible(true)
  }

  handleInteraction() {
    this.nearbyTarget?.onInteract()
  }

  showMessage(text) {
    this.messageTimer?.remove(false)
    this.message.setText(text)
    this.messagePanel.setVisible(true)
    this.messageTimer = this.scene.time.delayedCall(4200, () => this.messagePanel.setVisible(false))
  }

  destroy() {
    this.scene.input.keyboard.off('keydown-E', this.handleInteraction, this)
    this.scene.scale.off(Phaser.Scale.Events.RESIZE, this.layoutMessagePanel, this)
    this.indicator.destroy()
    this.messagePanel.destroy()
  }
}

export default InteractionSystem
