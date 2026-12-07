import Phaser from 'phaser'
import Player from '../entities/Player.js'
import CollisionSystem from '../systems/CollisionSystem.js'
import CustomerSystem from '../systems/CustomerSystem.js'
import DecorationSystem from '../systems/DecorationSystem.js'
import GatheringSystem from '../systems/GatheringSystem.js'
import InteractionSystem from '../systems/InteractionSystem.js'
import MovementSystem from '../systems/MovementSystem.js'
import VillagerSystem from '../systems/VillagerSystem.js'
import { DEFAULT_CHARACTER_CONFIG, normalizeCharacterConfig } from '../character/CharacterConfig.js'
import { GAME_EVENTS } from '../gameEvents.js'

const MAP_WIDTH = 1920
const MAP_HEIGHT = 1080

class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene')
  }

  create() {
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this)

    this.add.image(0, 0, 'bay-world')
      .setOrigin(0)
      .setDisplaySize(MAP_WIDTH, MAP_HEIGHT)
      .setDepth(-1000)

    Player.registerAnimations(this)
    const characterConfig = normalizeCharacterConfig(
      this.registry.get('characterConfig') ?? DEFAULT_CHARACTER_CONFIG,
    )
    this.player = new Player(this, 1060, 750, characterConfig)
    this.collisionSystem = new CollisionSystem(this, this.player)
    this.collisionSystem.addWorldBounds(MAP_WIDTH, MAP_HEIGHT)
    this.createTown()
    this.movement = new MovementSystem(this, this.player)
    this.interactions = new InteractionSystem(this, this.player)
    this.gatheringSystem = new GatheringSystem(this, this.interactions)
    this.villagerSystem = new VillagerSystem(this, this.interactions)
    this.decorationSystem = new DecorationSystem(this)
    this.customerSystem = new CustomerSystem(this)
    this.interactions.register({
      x: 1035,
      y: 722,
      radius: 112,
      label: 'FOOD TRUCK',
      onInteract: () => this.game.events.emit(GAME_EVENTS.OPEN_KITCHEN),
    })
    this.input.keyboard.on('keydown-J', this.openJournal, this)
    this.game.events.on(GAME_EVENTS.DECORATIONS_CHANGED, this.updateDecorations, this)

    this.cameras.main
      .setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT)
      .setZoom(1)
      .setRoundPixels(true)
      .setDeadzone(72, 48)
      .startFollow(this.player, true, 0.09, 0.09)

    this.createHud()
    this.createWaterShimmer()
  }

  createTown() {
    this.add.image(960, 652, 'food-truck').setScale(2).setDepth(680)
    this.collisionSystem.addObstacle(960, 661, 126, 54)

    const cottages = [
      { x: 620, y: 374 },
      { x: 1430, y: 358 },
    ]

    cottages.forEach(({ x, y }) => {
      this.add.image(x, y, 'cottage').setScale(2).setDepth(y + 60)
      this.collisionSystem.addObstacle(x, y + 34, 96, 38)
    })

    const trees = [
      [50, 58],
      [103, 91],
      [430, 53],
      [461, 111],
      [31, 120],
      [390, 105],
    ]

    trees.forEach(([x, y]) => {
      this.collisionSystem.addObstacle(x * 4 + 4, y * 4 + 36, 36, 28)
    })

    const bushes = [
      [160, 117],
      [414, 132],
      [205, 124],
      [339, 121],
    ]

    bushes.forEach(([x, y]) => {
      const positionX = x * 4 + 42
      const positionY = y * 4 + 24
      this.add.image(positionX, positionY, 'salvia-bush').setScale(1.7).setDepth(positionY)
      this.collisionSystem.addObstacle(positionX, positionY + 4, 33, 17)
    })

    const rocks = [
      [510, 690],
      [1375, 720],
      [1545, 585],
      [360, 630],
      [1240, 555],
    ]

    rocks.forEach(([x, y]) => {
      this.add.image(x, y, 'shore-rock').setScale(2).setDepth(y)
      this.collisionSystem.addObstacle(x, y + 4, 28, 15)
    })

    const flowers = [
      [540, 625], [570, 643], [680, 692], [742, 720], [820, 612],
      [1220, 697], [1280, 671], [1490, 690], [1570, 625], [1080, 570],
      [870, 530], [1140, 535], [1320, 490], [530, 520],
    ]

    flowers.forEach(([x, y], index) => {
      this.add.image(x, y, 'bay-flower')
        .setScale(index % 3 === 0 ? 2 : 1.5)
        .setDepth(y + 1)
    })

    this.collisionSystem.addObstacle(MAP_WIDTH / 2, 823, MAP_WIDTH, 54)
  }

  createHud() {
    const hud = this.add.container(0, 0).setScrollFactor(0).setDepth(20000)
    const panel = this.add.graphics()
    panel.fillStyle(0xfff8e9, 0.93)
    panel.fillRoundedRect(18, 59, 280, 62, 9)
    panel.lineStyle(2, 0xb77a80, 0.55)
    panel.strokeRoundedRect(18, 59, 280, 62, 9)

    const title = this.add.text(34, 68, 'AZÚCAR VIAJERA', {
      color: '#765148',
      fontFamily: 'Georgia, serif',
      fontSize: '13px',
      fontStyle: 'bold',
      letterSpacing: 1.2,
    })
    const destination = this.add.text(34, 92, 'Bahía de los Sueños', {
      color: '#687957',
      fontFamily: 'Segoe UI, sans-serif',
      fontSize: '13px',
    })
    hud.add([panel, title, destination])

    const controls = this.add.container(0, 0).setScrollFactor(0).setDepth(20000)
    this.controlsPanel = this.add.graphics()
    this.controlsPanel.fillStyle(0x55453f, 0.77)
    this.controlsPanel.fillRoundedRect(738, 416, 204, 104, 9)
    this.movementText = this.add.text(754, 450, 'WASD  /  FLECHAS     MOVER', {
      color: '#fff8e9',
      fontFamily: 'Segoe UI, sans-serif',
      fontSize: '10px',
      fontStyle: 'bold',
    })
    this.interactText = this.add.text(754, 476, 'E     INTERACTUAR', {
      color: '#f0d7b8',
      fontFamily: 'Segoe UI, sans-serif',
      fontSize: '10px',
      fontStyle: 'bold',
    })
    this.journalText = this.add.text(754, 500, 'J     DIARIO DE VIAJE', {
      color: '#f0d7b8',
      fontFamily: 'Segoe UI, sans-serif',
      fontSize: '10px',
      fontStyle: 'bold',
    })
    controls.add([this.controlsPanel, this.movementText, this.interactText, this.journalText])
    this.layoutControls()
    this.scale.on(Phaser.Scale.Events.RESIZE, this.layoutControls, this)
  }

  layoutControls() {
    const right = this.scale.width - 18
    const bottom = this.scale.height - 20
    const left = right - 204
    const top = bottom - 104

    this.controlsPanel?.clear()
    this.controlsPanel?.fillStyle(0x55453f, 0.77)
    this.controlsPanel?.fillRoundedRect(left, top, 204, 104, 9)
    this.movementText?.setPosition(left + 16, top + 10)
    this.interactText?.setPosition(left + 16, top + 36)
    this.journalText?.setPosition(left + 16, top + 62)
  }

  createWaterShimmer() {
    for (let index = 0; index < 8; index += 1) {
      const shimmer = this.add.rectangle(
        600 + index * 110,
        908 + (index % 3) * 28,
        26 + (index % 2) * 12,
        3,
        0xd7f0e2,
        0.55,
      ).setDepth(1)

      this.tweens.add({
        targets: shimmer,
        alpha: 0.12,
        duration: 1700 + index * 180,
        delay: index * 180,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    }
  }

  openJournal() {
    this.game.events.emit(GAME_EVENTS.OPEN_JOURNAL)
  }

  updateDecorations(placedDecorations) {
    this.registry.set('placedDecorations', placedDecorations)
    this.decorationSystem?.render(placedDecorations)
  }

  update() {
    this.movement.update()
    this.player.updateDepth()
    this.interactions.update()
    this.gatheringSystem.update()
  }

  shutdown() {
    this.scale.off(Phaser.Scale.Events.RESIZE, this.layoutControls, this)
    this.input.keyboard.off('keydown-J', this.openJournal, this)
    this.game.events.off(GAME_EVENTS.DECORATIONS_CHANGED, this.updateDecorations, this)
    this.collisionSystem?.destroy()
    this.interactions?.destroy()
    this.gatheringSystem?.destroy()
    this.villagerSystem?.destroy()
    this.decorationSystem?.destroy()
    this.customerSystem?.destroy()
  }
}

export default WorldScene
