import Phaser from 'phaser'

const DIRECTIONS = {
  down: 0,
  left: 1,
  right: 2,
  up: 3,
}

class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, characterConfig) {
    super(scene, x, y, 'traveler', 0)
    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.characterConfig = characterConfig
    this.setScale(0.55)
    this.setOrigin(0.5, 0.9)
    this.setDepth(y)
    this.body.setSize(40, 22)
    this.body.setOffset(44, 106)
    this.body.setCollideWorldBounds(true)

    this.direction = 'down'
    this.play('idle-down')
  }

  move(horizontal, vertical) {
    if (horizontal === 0 && vertical === 0) {
      this.setVelocity(0, 0)
      this.play(`idle-${this.direction}`, true)
      return
    }

    this.direction = Math.abs(horizontal) > Math.abs(vertical)
      ? horizontal < 0 ? 'left' : 'right'
      : vertical < 0 ? 'up' : 'down'

    this.setVelocity(horizontal, vertical)
    this.play(`walk-${this.direction}`, true)
  }

  updateDepth() {
    this.setDepth(this.y)
  }

  static registerAnimations(scene) {
    Object.entries(DIRECTIONS).forEach(([direction, row]) => {
      const idleKey = `idle-${direction}`
      const walkKey = `walk-${direction}`
      if (scene.anims.exists(idleKey)) scene.anims.remove(idleKey)
      if (scene.anims.exists(walkKey)) scene.anims.remove(walkKey)

      scene.anims.create({
        key: idleKey,
        frames: [{ key: 'traveler', frame: row * 4 }],
        frameRate: 1,
      })
      scene.anims.create({
        key: walkKey,
        frames: scene.anims.generateFrameNumbers('traveler', {
          frames: [row * 4 + 1, row * 4 + 2, row * 4 + 3, row * 4 + 2],
        }),
        frameRate: 8,
        repeat: -1,
      })
    })
  }
}

export default Player
