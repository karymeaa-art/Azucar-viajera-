import Phaser from 'phaser'

class MovementSystem {
  constructor(scene, player, speed = 190) {
    this.player = player
    this.speed = speed
    this.cursors = scene.input.keyboard.createCursorKeys()
    this.keys = scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      interact: Phaser.Input.Keyboard.KeyCodes.E,
    })
  }

  update() {
    const horizontal = Number(this.keys.right.isDown || this.cursors.right.isDown)
      - Number(this.keys.left.isDown || this.cursors.left.isDown)
    const vertical = Number(this.keys.down.isDown || this.cursors.down.isDown)
      - Number(this.keys.up.isDown || this.cursors.up.isDown)
    const length = Math.hypot(horizontal, vertical) || 1

    this.player.move(
      (horizontal / length) * this.speed,
      (vertical / length) * this.speed,
    )
  }
}

export default MovementSystem
