class CollisionSystem {
  constructor(scene, player) {
    this.scene = scene
    this.player = player
    this.colliders = []

    player.setCollideWorldBounds(true)
  }

  addObstacle(x, y, width, height) {
    const obstacle = this.scene.add.zone(x, y, width, height)
    this.scene.physics.add.existing(obstacle, true)
    obstacle.body.setSize(width, height)
    this.colliders.push(this.scene.physics.add.collider(this.player, obstacle))
    return obstacle
  }

  addWorldBounds(width, height) {
    this.scene.physics.world.setBounds(0, 0, width, height)
    this.player.body.setCollideWorldBounds(true)
  }

  destroy() {
    this.colliders.forEach((collider) => collider.destroy())
    this.colliders = []
  }
}

export default CollisionSystem
