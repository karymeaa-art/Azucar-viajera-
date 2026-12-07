import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Phaser from 'phaser'
import BootScene from './scenes/BootScene.js'
import MenuScene from './scenes/MenuScene.js'
import PreloadScene from './scenes/PreloadScene.js'
import WorldScene from './scenes/WorldScene.js'
import { DEFAULT_CHARACTER_CONFIG, normalizeCharacterConfig } from './character/CharacterConfig.js'
import { GAME_EVENTS } from './gameEvents.js'
import { DEFAULT_UNLOCKED_RECIPE_IDS } from './systems/RecipeSystem.js'

const Game = forwardRef(function Game({
  mode = 'world',
  className = '',
  onKitchenOpen,
  onGatheringOpen,
  onShopOpen,
  onDialogueOpen,
  onJournalOpen,
  onCustomerOrder,
}, ref) {
  const mountRef = useRef(null)
  const gameRef = useRef(null)
  const initialMode = useRef(mode)
  const onKitchenOpenRef = useRef(onKitchenOpen)
  const onGatheringOpenRef = useRef(onGatheringOpen)
  const onShopOpenRef = useRef(onShopOpen)
  const onDialogueOpenRef = useRef(onDialogueOpen)
  const onJournalOpenRef = useRef(onJournalOpen)
  const onCustomerOrderRef = useRef(onCustomerOrder)
  const [activeMode, setActiveMode] = useState(mode)

  onKitchenOpenRef.current = onKitchenOpen
  onGatheringOpenRef.current = onGatheringOpen
  onShopOpenRef.current = onShopOpen
  onDialogueOpenRef.current = onDialogueOpen
  onJournalOpenRef.current = onJournalOpen
  onCustomerOrderRef.current = onCustomerOrder

  useImperativeHandle(ref, () => ({
    startWorld(characterConfig = DEFAULT_CHARACTER_CONFIG, progress = {}) {
      const game = gameRef.current
      if (!game) return false

      game.registry.set('characterConfig', normalizeCharacterConfig(characterConfig))
      const unlockedRecipeIds = Array.isArray(progress.unlockedRecipeIds) && progress.unlockedRecipeIds.length > 0
        ? progress.unlockedRecipeIds
        : DEFAULT_UNLOCKED_RECIPE_IDS
      game.registry.set('unlockedRecipeIds', unlockedRecipeIds)
      game.registry.set('placedDecorations', progress.placedDecorations ?? [])
      game.registry.set('savedOrders', progress.orders ?? [])
      game.scene.start('BootScene')
      game.canvas?.setAttribute(
        'aria-label',
        'Escenario de Bahía de los Sueños, un pueblo costero visto desde arriba',
      )
      setActiveMode('world')
      return true
    },
    closeKitchen() {
      return this.resumeWorld()
    },
    resumeWorld() {
      const game = gameRef.current
      if (!game) return false

      game.scene.resume('WorldScene')
      setActiveMode('world')
      return true
    },
    pauseWorld() {
      const game = gameRef.current
      if (!game || game.scene.isPaused('WorldScene')) return false

      game.scene.pause('WorldScene')
      return true
    },
    returnToMenu() {
      const game = gameRef.current
      if (!game) return false

      for (const sceneKey of ['WorldScene', 'PreloadScene', 'BootScene']) {
        game.scene.stop(sceneKey)
      }
      if (!game.scene.isActive('MenuScene')) game.scene.start('MenuScene')

      game.canvas?.setAttribute(
        'aria-label',
        'Menú principal de Azúcar Viajera con un pueblo costero al atardecer',
      )
      setActiveMode('menu')
      return true
    },
    serveCustomer(orderId, quality) {
      gameRef.current?.events.emit(GAME_EVENTS.CUSTOMER_SERVED, { orderId, quality })
    },
    completeGathering(result) {
      gameRef.current?.events.emit(GAME_EVENTS.RESOURCE_COLLECTED, result)
    },
    updateRecipes(unlockedRecipeIds) {
      const game = gameRef.current
      if (!game || !Array.isArray(unlockedRecipeIds)) return false
      game.registry.set('unlockedRecipeIds', [...unlockedRecipeIds])
      game.events.emit(GAME_EVENTS.RECIPES_CHANGED, [...unlockedRecipeIds])
      return true
    },
    updateDecorations(placedDecorations) {
      const game = gameRef.current
      if (!game || !Array.isArray(placedDecorations)) return false
      game.registry.set('placedDecorations', [...placedDecorations])
      game.events.emit(GAME_EVENTS.DECORATIONS_CHANGED, [...placedDecorations])
      return true
    },
  }), [])

  useEffect(() => {
    const parent = mountRef.current
    if (!parent) return undefined

    const isMenu = initialMode.current === 'menu'
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent,
      width: 960,
      height: 540,
      backgroundColor: '#9bd8dd',
      pixelArt: true,
      roundPixels: true,
      antialias: false,
      scale: {
        mode: isMenu ? Phaser.Scale.RESIZE : Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 960,
        height: 540,
      },
      render: {
        antialias: false,
        pixelArt: true,
        roundPixels: true,
      },
      scene: isMenu
        ? [MenuScene, BootScene, PreloadScene, WorldScene]
        : [BootScene, PreloadScene, WorldScene, MenuScene],
      physics: {
        default: 'arcade',
        arcade: {
          debug: false,
          gravity: { x: 0, y: 0 },
        },
      },
    })
    gameRef.current = game

    const handleKitchenOpen = () => {
      game.scene.pause('WorldScene')
      onKitchenOpenRef.current?.()
    }
    const handleGatheringOpen = (node) => {
      game.scene.pause('WorldScene')
      onGatheringOpenRef.current?.(node)
    }
    const handleShopOpen = () => {
      game.scene.pause('WorldScene')
      onShopOpenRef.current?.()
    }
    const handleDialogueOpen = (dialogue) => {
      game.scene.pause('WorldScene')
      onDialogueOpenRef.current?.(dialogue)
    }
    const handleJournalOpen = () => {
      game.scene.pause('WorldScene')
      onJournalOpenRef.current?.()
    }
    const handleCustomerOrder = (order, acknowledge) => {
      const accepted = onCustomerOrderRef.current?.(order) ?? false
      acknowledge?.(accepted)
    }
    game.events.on(GAME_EVENTS.OPEN_KITCHEN, handleKitchenOpen)
    game.events.on(GAME_EVENTS.OPEN_GATHERING, handleGatheringOpen)
    game.events.on(GAME_EVENTS.OPEN_SHOP, handleShopOpen)
    game.events.on(GAME_EVENTS.OPEN_DIALOGUE, handleDialogueOpen)
    game.events.on(GAME_EVENTS.OPEN_JOURNAL, handleJournalOpen)
    game.events.on(GAME_EVENTS.CUSTOMER_ORDER, handleCustomerOrder)

    game.canvas?.setAttribute(
      'aria-label',
      isMenu
        ? 'Menú principal de Azúcar Viajera con un pueblo costero al atardecer'
        : 'Escenario de Bahía de los Sueños, un pueblo costero visto desde arriba',
    )

    return () => {
      game.events.off(GAME_EVENTS.OPEN_KITCHEN, handleKitchenOpen)
      game.events.off(GAME_EVENTS.OPEN_GATHERING, handleGatheringOpen)
      game.events.off(GAME_EVENTS.OPEN_SHOP, handleShopOpen)
      game.events.off(GAME_EVENTS.OPEN_DIALOGUE, handleDialogueOpen)
      game.events.off(GAME_EVENTS.OPEN_JOURNAL, handleJournalOpen)
      game.events.off(GAME_EVENTS.CUSTOMER_ORDER, handleCustomerOrder)
      gameRef.current = null
      game.destroy(true)
      parent.replaceChildren()
    }
  }, [])

  const label = activeMode === 'menu'
    ? 'Escenario de atardecer del menú de Azúcar Viajera'
    : 'Mundo de juego: Bahía de los Sueños'

  return <div className={`game-canvas ${className}`} ref={mountRef} aria-label={label} />
})

export default Game
