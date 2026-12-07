import Phaser from 'phaser'

class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene')
  }

  create() {
    this.scene.start('PreloadScene')
  }
}

export default BootScene
