import { GAME_EVENTS } from '../gameEvents.js'
import { VILLAGERS } from './RelationshipSystem.js'

const VILLAGER_POSITIONS = Object.freeze({
  luna: { x: 700, y: 565 },
  mateo: { x: 1460, y: 752 },
  ines: { x: 1378, y: 432 },
  rosa: { x: 1472, y: 530 },
})

class VillagerSystem {
  constructor(scene, interactions) {
    this.scene = scene
    this.interactions = interactions
    this.characters = []

    VILLAGERS.forEach((villager) => {
      const position = VILLAGER_POSITIONS[villager.id]
      const character = scene.add.image(position.x, position.y, `guest-${villager.avatar}`)
        .setOrigin(0.5, 0.9)
        .setScale(1.7)
        .setDepth(position.y)
      const nameplate = scene.add.text(position.x, position.y - 77, villager.name, {
        color: '#fff8e9',
        fontFamily: 'Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        stroke: '#5d4a43',
        strokeThickness: 4,
      }).setOrigin(0.5).setDepth(position.y + 1)

      const target = interactions.register({
        ...position,
        radius: 92,
        label: `HABLAR CON ${villager.name.toUpperCase()}`,
        onInteract: () => scene.game.events.emit(GAME_EVENTS.OPEN_DIALOGUE, {
          villagerId: villager.id,
        }),
      })
      this.characters.push({ character, nameplate, target })
    })
  }

  destroy() {
    this.characters.forEach(({ character, nameplate }) => {
      character.destroy()
      nameplate.destroy()
    })
    this.characters = []
  }
}

export default VillagerSystem
