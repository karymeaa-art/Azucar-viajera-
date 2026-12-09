import { useEffect, useRef, useState } from 'react'
import CharacterCreator from './components/CharacterCreator.jsx'
import DialogueInterface from './components/DialogueInterface.jsx'
import GatheringMinigame from './components/GatheringMinigame.jsx'
import KitchenInterface from './components/KitchenInterface.jsx'
import MainMenu from './components/MainMenu.jsx'
import PwaControls from './components/PwaControls.jsx'
import QuestJournal from './components/QuestJournal.jsx'
import ReturnToMenuButton from './components/ReturnToMenuButton.jsx'
import ShopInterface from './components/ShopInterface.jsx'
import Game from './game/Game.jsx'
import { INGREDIENTS } from './game/systems/InventorySystem.js'
import { KitchenSession } from './game/systems/KitchenSession.js'
import { SaveSystem } from './game/systems/SaveSystem.js'
import './styles/game.css'

function StrawberryMark() {
  return (
    <svg aria-hidden="true" className="brand-mark" viewBox="0 0 42 46">
      <path d="M21 13C10 13 4 20 7 30c2 8 9 13 14 13s12-5 14-13c3-10-3-17-14-17Z" fill="currentColor" />
      <path d="M20 14c-1-6-5-8-10-8 2 5 5 7 10 8Zm2 0c1-7 6-10 12-9-2 6-6 8-12 9Z" fill="#849d71" />
      <path d="m15 22 1 2m10-2-1 2m-5 5 1 2m-8 3 1 2m15-2-1 2" stroke="#fff1d9" strokeLinecap="round" strokeWidth="2" />
    </svg>
  )
}

export function Presentation() {
  const worldRef = useRef(null)

  const visitBay = () => {
    worldRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <main className="journey-page">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Azúcar Viajera, inicio">
          <StrawberryMark />
          <span className="brand-name">azúcar <i>viajera</i></span>
        </a>
        <div className="topbar-note">
          <span className="sun-dot" />
          <span>Un pequeño viaje, un nuevo comienzo</span>
        </div>
        <span className="chapter-tag">DIARIO DE VIAJE <b>·</b> 01</span>
      </header>

      <section className="journey" id="inicio" aria-labelledby="page-title">
        <div className="introduction">
          <div className="eyebrow"><span /> TU PRÓXIMA HISTORIA COMIENZA AQUÍ</div>
          <h1 id="page-title">Azúcar<br /><em>Viajera</em></h1>
          <p className="subtitle">Un viaje lleno de sabores</p>
          <div className="intro-rule" />
          <p className="intro-copy">
            Una casita sobre ruedas, una costa por descubrir y todas las
            posibilidades de empezar de nuevo.
          </p>
          <button className="journey-button" type="button" onClick={visitBay}>
            <span>Descubrir la bahía</span>
            <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
          <div className="intro-footnote">
            <span className="tiny-flower" aria-hidden="true">✿</span>
            <span>Hecho con calma, para disfrutar sin prisa</span>
          </div>
        </div>

        <section className="destination" ref={worldRef} id="mundo" aria-labelledby="destination-title">
          <div className="destination-heading">
            <div>
              <span className="destination-kicker">PRIMER DESTINO</span>
              <h2 id="destination-title">Bahía de los Sueños</h2>
            </div>
            <div className="chapter-stamp" aria-label="Capítulo 01: El comienzo">
              <span>CAPÍTULO</span>
              <strong>01</strong>
            </div>
          </div>

          <div className="world-frame">
            <div className="world-label"><span className="live-dot" /> UN RINCÓN JUNTO AL MAR</div>
            <Game />
            <div className="world-caption">
              <span><span className="location-pin" aria-hidden="true">⌖</span> Costa del Pacífico</span>
              <span>Una mañana tranquila <span className="caption-sun" aria-hidden="true">☼</span></span>
            </div>
          </div>
          <p className="destination-note"><span>✳</span> El comienzo de algo bonito.</p>
        </section>
      </section>

      <footer className="page-footer">
        <span>AZÚCAR VIAJERA <i>·</i> UNA AVENTURA A FUEGO LENTO</span>
        <span>CAPÍTULO 01 — EL COMIENZO</span>
      </footer>
    </main>
  )
}

function App() {
  const gameRef = useRef(null)
  const worldSyncRef = useRef({ recipes: null, decorations: null })
  const [kitchenSession] = useState(() => new KitchenSession())
  const [saveSystemState] = useState(() => {
    let system
    try {
      system = new SaveSystem()
    } catch (error) {
      return {
        system: null,
        error: error instanceof Error ? error.message : 'El almacenamiento local no está disponible.',
        slots: [],
      }
    }
    try {
      const slots = system.listSlots()
      return {
        system,
        slots,
        error: system.recoveredFromBackup
          ? 'Se recuperó una copia de seguridad de las partidas. Los datos se conservarán al guardar de nuevo.'
          : '',
      }
    } catch (error) {
      console.error('No se pudieron leer las partidas guardadas.', error)
      return {
        system,
        slots: [],
        error: error instanceof Error ? error.message : 'No se pudieron leer las partidas guardadas.',
      }
    }
  })
  const saveSystem = saveSystemState.system
  const [screen, setScreen] = useState('menu')
  const [gatheringNode, setGatheringNode] = useState(null)
  const [dialogueEncounter, setDialogueEncounter] = useState(null)
  const [saveSlots, setSaveSlots] = useState(saveSystemState.slots)
  const [saveError, setSaveError] = useState(saveSystemState.error)
  const [marketNotice, setMarketNotice] = useState('')
  const [returnMenuConfirmation, setReturnMenuConfirmation] = useState(false)
  const [returnMenuError, setReturnMenuError] = useState('')
  const [allowUnsavedReturn, setAllowUnsavedReturn] = useState(false)
  const pendingSaveTitle = useRef('Partida 1')
  const returnMenuCancelRef = useRef(null)
  const pausedWorldForConfirmation = useRef(false)

  useEffect(() => {
    if (returnMenuConfirmation) {
      returnMenuCancelRef.current?.focus({ preventScroll: true })
    }
  }, [returnMenuConfirmation])

  useEffect(() => {
    return kitchenSession.subscribe(() => {
      const state = kitchenSession.getSnapshot()
      if (gameRef.current) {
        if (worldSyncRef.current.recipes !== state.unlockedRecipeIds) {
          gameRef.current.updateRecipes(state.unlockedRecipeIds)
          worldSyncRef.current.recipes = state.unlockedRecipeIds
        }
        if (worldSyncRef.current.decorations !== state.placedDecorations) {
          gameRef.current.updateDecorations(state.placedDecorations)
          worldSyncRef.current.decorations = state.placedDecorations
        }
      }
      if (!saveSystem || !state.saveId) return
      try {
        saveSystem.saveSlot(state.saveId, kitchenSession.getSaveData())
        setSaveSlots(saveSystem.listSlots())
        setSaveError('')
      } catch (error) {
        console.error('No se pudo guardar el progreso de la partida.', error)
        setSaveError(error instanceof Error ? error.message : 'No se pudo guardar el progreso.')
      }
    })
  }, [kitchenSession, saveSystem])

  const startWorld = (characterConfig) => {
    if (!gameRef.current) {
      setSaveError('El mundo todavía se está preparando. Inténtalo de nuevo en un momento.')
      return false
    }
    kitchenSession.reset({ characterConfig })
    if (saveSystem) {
      try {
        const slot = saveSystem.createSlot(kitchenSession.getSaveData(), pendingSaveTitle.current)
        kitchenSession.setSaveId(slot.id)
        setSaveSlots(saveSystem.listSlots())
        setSaveError('')
      } catch (error) {
        console.error('No se pudo crear una ranura nueva para la partida.', error)
        setSaveError(`La partida comenzará, pero no se pudo crear su guardado: ${error instanceof Error ? error.message : 'error de almacenamiento'}`)
      }
    }
    const state = kitchenSession.getSnapshot()
    const started = gameRef.current.startWorld(state.characterConfig, {
      unlockedRecipeIds: state.unlockedRecipeIds,
      placedDecorations: state.placedDecorations,
      orders: state.orders,
    })
    return started
  }

  const continueGame = (slotId) => {
    if (!saveSystem) {
      setSaveError('No se pueden cargar partidas porque el almacenamiento local no está disponible.')
      return
    }
    try {
      const slot = slotId ? saveSystem.loadSlot(slotId) : saveSystem.loadActiveSlot()
      if (!slot) {
        setSaveError('No hay una partida guardada para continuar.')
        return
      }
      kitchenSession.restore(slot.data, slot.id)
      const state = kitchenSession.getSnapshot()
      const started = gameRef.current?.startWorld(state.characterConfig, {
        unlockedRecipeIds: state.unlockedRecipeIds,
        placedDecorations: state.placedDecorations,
        orders: state.orders,
      }) ?? false
      if (!started) {
        setSaveError('No se pudo iniciar el mundo de la partida guardada.')
        return
      }
      setSaveSlots(saveSystem.listSlots())
      setSaveError('')
      setScreen('world')
    } catch (error) {
      console.error('No se pudo cargar la partida guardada.', error)
      setSaveError(error instanceof Error ? error.message : 'No se pudo cargar la partida guardada.')
    }
  }

  const requestNewGame = (title) => {
    pendingSaveTitle.current = title
    setScreen('creator')
  }

  const closeKitchen = () => {
    if (gameRef.current?.closeKitchen()) setScreen('world')
  }
  const closeGathering = () => {
    if (gameRef.current?.resumeWorld()) {
      setGatheringNode(null)
      setScreen('world')
    }
  }
  const closeOverlay = () => {
    if (gameRef.current?.resumeWorld()) setScreen('world')
  }
  const collectResource = (node, quantity) => {
    const ingredient = INGREDIENTS.find((item) => item.id === node.ingredientId)
    if (!ingredient) return { ok: false, reason: 'No se encontró ese recurso en la despensa.' }
    const result = kitchenSession.addIngredient(node.ingredientId, quantity)
    if (!result.ok) return result

    gameRef.current?.completeGathering({
      nodeId: node.id,
      quantity,
      ingredientName: ingredient.name,
    })
    return result
  }
  const serveCustomer = (orderId, quality) => {
    gameRef.current?.serveCustomer(orderId, quality)
  }
  const openShop = () => {
    const result = kitchenSession.visitMarket()
    const completion = result.completedQuests?.[0]
    setMarketNotice(completion
      ? `${completion.message} ${completion.reward.coins ?? 0} monedas y semillas añadidas.`
      : '')
    setScreen('shop')
  }
  const openDialogue = ({ villagerId }) => {
    const encounter = kitchenSession.talkToVillager(villagerId)
    if (!encounter.ok) {
      setSaveError(encounter.reason)
      return
    }
    const completion = encounter.completedQuests?.[0]
    setDialogueEncounter({
      ...encounter,
      dialogue: completion
        ? `${encounter.dialogue} ${completion.message}`
        : encounter.dialogue,
    })
    setScreen('dialogue')
  }
  const requestMenuReturn = () => {
    setReturnMenuError('')
    setAllowUnsavedReturn(false)
    pausedWorldForConfirmation.current = screen === 'world'
      ? Boolean(gameRef.current?.pauseWorld())
      : false
    setReturnMenuConfirmation(true)
  }
  const cancelMenuReturn = () => {
    if (pausedWorldForConfirmation.current) {
      gameRef.current?.resumeWorld()
      pausedWorldForConfirmation.current = false
    }
    setReturnMenuConfirmation(false)
    setReturnMenuError('')
    setAllowUnsavedReturn(false)
  }
  const confirmMenuReturn = () => {
    if (saveSystem && !allowUnsavedReturn) {
      try {
        const state = kitchenSession.getSnapshot()
        if (state.saveId) {
          saveSystem.saveSlot(state.saveId, kitchenSession.getSaveData())
        } else {
          const slot = saveSystem.createSlot(
            kitchenSession.getSaveData(),
            pendingSaveTitle.current,
          )
          kitchenSession.setSaveId(slot.id)
        }
        setSaveSlots(saveSystem.listSlots())
        setSaveError('')
      } catch (error) {
        console.error('No se pudo guardar el progreso antes de volver al menú.', error)
        const message = error instanceof Error
          ? `No se pudo guardar el progreso: ${error.message}`
          : 'No se pudo guardar el progreso antes de volver al menú.'
        setReturnMenuError(message)
        setSaveError(message)
        setAllowUnsavedReturn(true)
        return
      }
    } else if (!saveSystem || allowUnsavedReturn) {
      setSaveError('No hay un guardado funcional. El progreso actual podría perderse al salir.')
    }

    if (!gameRef.current?.returnToMenu()) {
      setReturnMenuError('No se pudo regresar al menú principal. La partida sigue abierta.')
      return
    }

    setReturnMenuConfirmation(false)
    pausedWorldForConfirmation.current = false
    setGatheringNode(null)
    setDialogueEncounter(null)
    setMarketNotice('')
    setScreen('menu')
  }
  const hasCurrentSave = Boolean(
    saveSystem && kitchenSession.getSnapshot().saveId,
  )

  return (
    <div className="game-app">
      <PwaControls showControls={screen === 'menu'} />
      <Game
        ref={gameRef}
        mode="menu"
        className="app-game"
        onKitchenOpen={() => setScreen('kitchen')}
        onGatheringOpen={(node) => {
          setGatheringNode(node)
          setScreen('gathering')
        }}
        onShopOpen={openShop}
        onDialogueOpen={openDialogue}
        onJournalOpen={() => setScreen('journal')}
        onCustomerOrder={(order) => kitchenSession.addOrder(order)}
      />
      {screen === 'menu' && (
        <MainMenu
          onNewGame={requestNewGame}
          onContinue={continueGame}
          saves={saveSlots}
          hasSave={saveSlots.length > 0}
          saveNotice={saveError}
        />
      )}
      {screen === 'creator' && (
        <CharacterCreator
          onBack={() => setScreen('menu')}
          onConfirm={startWorld}
          onTransitionComplete={() => setScreen('world')}
        />
      )}
      {screen === 'world' && (
        <div className="world-return-control">
          <ReturnToMenuButton onClick={requestMenuReturn} />
        </div>
      )}
      {screen === 'kitchen' && (
        <KitchenInterface
          session={kitchenSession}
          onClose={closeKitchen}
          onServeCustomer={serveCustomer}
          onRequestMenu={requestMenuReturn}
        />
      )}
      {screen === 'gathering' && gatheringNode && (
        <GatheringMinigame
          node={gatheringNode}
          session={kitchenSession}
          onCollect={collectResource}
          onClose={closeGathering}
          onRequestMenu={requestMenuReturn}
        />
      )}
      {screen === 'shop' && (
        <ShopInterface
          session={kitchenSession}
          initialNotice={marketNotice}
          onClose={closeOverlay}
          onDecorationsChange={(decorations) => gameRef.current?.updateDecorations(decorations)}
          onRequestMenu={requestMenuReturn}
        />
      )}
      {screen === 'dialogue' && dialogueEncounter && (
        <DialogueInterface
          session={kitchenSession}
          villagerId={dialogueEncounter.villager.id}
          encounter={dialogueEncounter}
          onClose={closeOverlay}
          onRequestMenu={requestMenuReturn}
        />
      )}
      {screen === 'journal' && (
        <QuestJournal
          session={kitchenSession}
          onClose={closeOverlay}
          onRequestMenu={requestMenuReturn}
        />
      )}
      {saveError && screen !== 'menu' && (
        <div className="save-warning" role="alert">{saveError}</div>
      )}
      {returnMenuConfirmation && (
        <div
          className="return-menu-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) cancelMenuReturn()
          }}
        >
          <section
            className="return-menu-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="return-menu-title"
            aria-describedby="return-menu-description"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation()
                cancelMenuReturn()
              }
            }}
          >
            <p className="return-menu-kicker">ANTES DE CONTINUAR EL VIAJE</p>
            <h2 id="return-menu-title">¿Quieres volver al menú principal?</h2>
            <p id="return-menu-description" className="return-menu-description">
              Tu progreso se conservará si ya existe un guardado.
            </p>
            {!hasCurrentSave && (
              <p className="return-menu-caution">
                {saveSystem
                  ? 'Esta partida aún no tiene un guardado activo. Se intentará crear uno antes de volver.'
                  : 'No hay un guardado funcional; el progreso actual podría perderse al salir.'}
              </p>
            )}
            {returnMenuError && (
              <p className="return-menu-error" role="alert">{returnMenuError}</p>
            )}
            <div className="return-menu-actions">
              <button
                ref={returnMenuCancelRef}
                className="return-menu-cancel"
                type="button"
                onClick={cancelMenuReturn}
              >
                Cancelar
              </button>
              <button
                className="return-menu-confirm"
                type="button"
                onClick={confirmMenuReturn}
              >
                {allowUnsavedReturn ? 'Volver al menú sin guardar' : 'Volver al menú'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
