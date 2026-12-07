import { useEffect, useState, useSyncExternalStore } from 'react'
import KitchenIllustration from './KitchenIllustration.jsx'
import {
  getShopPrice,
  INGREDIENTS,
} from '../game/systems/InventorySystem.js'
import { canAfford } from '../game/systems/EconomySystem.js'
import ReturnToMenuButton from './ReturnToMenuButton.jsx'
import './GatheringMinigame.css'

const FRUIT_POSITIONS = [
  { left: '18%', top: '24%' },
  { left: '40%', top: '16%' },
  { left: '64%', top: '24%' },
  { left: '29%', top: '57%' },
  { left: '57%', top: '58%' },
]

function GatherableFruit({ index, picked, ripe = true, onPick, kind }) {
  const itemName = kind === 'lemon' ? 'limón'
    : kind === 'flower' ? 'flor'
      : kind === 'berry' ? 'fresa'
        : 'manzana'
  return (
    <button
      type="button"
      className={`gatherable-fruit fruit-${kind}${picked ? ' is-picked' : ''}${!ripe ? ' is-unripe' : ''}`}
      style={FRUIT_POSITIONS[index]}
      onClick={() => onPick(index)}
      aria-label={`${ripe ? 'Recolectar' : 'Examinar'} ${itemName} ${index + 1}`}
      disabled={picked}
    >
      {kind === 'flower' ? (
        <span className="gather-flower-head" />
      ) : kind === 'berry' ? (
        <span className="gather-berry-head" />
      ) : (
        <KitchenIllustration kind="ingredient" id={kind === 'lemon' ? 'lemons' : 'apples'} />
      )}
    </button>
  )
}

function HerbChoice({ index, selected, onPick }) {
  return (
    <button
      className={`herb-choice${selected ? ' is-selected' : ''}`}
      type="button"
      onClick={() => onPick(index)}
      aria-label={`Examinar hierba ${index + 1}`}
      aria-pressed={selected}
    >
      <span className={`herb-sprig sprig-${index + 1}`} />
      <span className="herb-pot" />
    </button>
  )
}

function ShellChoice({ index, selected, onPick }) {
  return (
    <button
      className={`shell-choice shell-${index + 1}${selected ? ' is-selected' : ''}`}
      type="button"
      onClick={() => onPick(index)}
      aria-label={`Recolectar concha ${index + 1}`}
      aria-pressed={selected}
    >
      <span />
    </button>
  )
}

function GatheringBoard({ node, picked, onPick, onHerbPick, onShellPick, correctHerb }) {
  if (node.kind === 'herbs') {
    return (
      <div className="gathering-board herb-board" aria-label="Rincón de hierbas">
        {[0, 1, 2].map((index) => (
          <HerbChoice
            key={index}
            index={index}
            selected={picked.includes(index)}
            onPick={onHerbPick}
          />
        ))}
        <span className="herb-target" style={{ left: `${24 + correctHerb * 26}%` }}>?</span>
      </div>
    )
  }
  if (node.kind === 'shells') {
    return (
      <div className="gathering-board shell-board" aria-label="Orilla de la bahía">
        {[0, 1, 2, 3].map((index) => (
          <ShellChoice
            key={index}
            index={index}
            selected={picked.includes(index)}
            onPick={onShellPick}
          />
        ))}
      </div>
    )
  }

  const kind = node.kind === 'lemons' ? 'lemon'
    : node.kind === 'flowers' ? 'flower'
      : node.kind === 'apples' ? 'apple'
        : 'berry'
  const ripeIndices = node.kind === 'berries' ? [0, 2, 4] : [0, 1, 2]
  const total = node.kind === 'berries' ? 5 : 3

  return (
    <div className={`gathering-board fruit-board board-${node.kind}`} aria-label={`Zona de ${node.label.toLowerCase()}`}>
      <div className="gathering-foliage foliage-back" />
      <div className="gathering-foliage foliage-front" />
      {Array.from({ length: total }, (_, index) => (
        <GatherableFruit
          key={index}
          index={index}
          picked={picked.includes(index)}
          ripe={ripeIndices.includes(index)}
          onPick={onPick}
          kind={kind}
        />
      ))}
    </div>
  )
}

function MarketPanel({ session, state }) {
  const [quantities, setQuantities] = useState({})
  const [message, setMessage] = useState('')
  const entries = INGREDIENTS.filter((ingredient) => Number.isInteger(ingredient.shopPrice) && ingredient.shopPrice > 0)

  const buy = (ingredient) => {
    const quantity = quantities[ingredient.id] ?? 1
    const result = session.purchaseIngredient(ingredient.id, quantity)
    if (!result.ok) {
      setMessage(result.reason)
      return
    }
    setMessage(`Añadiste ${quantity} ${ingredient.name.toLowerCase()} a la despensa.`)
  }

  return (
    <div className="market-panel">
      <div className="market-sign">
        <span className="market-awning" />
        <p>EL MERCADO DE LA BAHÍA</p>
        <h3>Fresco, local y con cariño</h3>
      </div>
      <div className="market-grid">
        {entries.map((ingredient) => {
          const unitPrice = getShopPrice(ingredient.id, state.unlockedRecipeIds)
          const quantity = quantities[ingredient.id] ?? 1
          const locked = unitPrice === null
          const total = unitPrice === null ? 0 : unitPrice * quantity
          return (
            <article className={`market-item${locked ? ' is-locked' : ''}`} key={ingredient.id}>
              <span className="market-item-art">
                <KitchenIllustration kind="ingredient" id={ingredient.id} />
              </span>
              <div className="market-item-copy">
                <h4>{ingredient.name}</h4>
                <p>{ingredient.description}</p>
                <small>En despensa: {state.inventory[ingredient.id] ?? 0}</small>
              </div>
              {locked ? (
                <span className="market-locked">Se abre con una receta futura</span>
              ) : (
                <div className="market-purchase">
                  <div className="quantity-picker">
                    <button
                      type="button"
                      onClick={() => setQuantities((current) => ({ ...current, [ingredient.id]: Math.max(1, quantity - 1) }))}
                      aria-label={`Comprar menos ${ingredient.name}`}
                    >−</button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantities((current) => ({ ...current, [ingredient.id]: Math.min(20, quantity + 1) }))}
                      aria-label={`Comprar más ${ingredient.name}`}
                    >+</button>
                  </div>
                  <button
                    className="market-buy"
                    type="button"
                    disabled={!canAfford(state.coins, total)}
                    onClick={() => buy(ingredient)}
                  >
                    {total} monedas · COMPRAR
                  </button>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <p className="gathering-feedback" role="status">{message || 'Las monedas se descuentan al confirmar cada compra.'}</p>
    </div>
  )
}

function GatheringMinigame({ node, session, onCollect, onClose, onRequestMenu }) {
  const state = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot)
  const [picked, setPicked] = useState([])
  const [misses, setMisses] = useState(0)
  const [message, setMessage] = useState('')
  const [collected, setCollected] = useState(null)
  const correctHerb = 1
  const ingredient = INGREDIENTS.find((item) => item.id === node.ingredientId)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const finishHarvest = (quantity) => {
    const result = onCollect(node, quantity)
    if (!result.ok) {
      setMessage(result.reason)
      return
    }
    setCollected({
      quantity,
      name: ingredient?.name ?? node.label,
      completedQuests: result.completedQuests ?? [],
    })
  }

  const pickFruit = (index) => {
    const isRipe = node.kind !== 'berries' || [0, 2, 4].includes(index)
    if (!isRipe) {
      setMisses((count) => count + 1)
      setMessage('Esa fruta todavía está madurando. Busca las que tienen color vivo.')
      return
    }

    const next = [...picked, index]
    setPicked(next)
    setMessage('')
    const total = node.kind === 'flowers' ? 2 : 3
    if (next.length === total) {
      const bonus = node.kind !== 'flowers' && misses === 0 ? 1 : 0
      finishHarvest(node.amount + bonus)
    }
  }

  const pickHerb = (index) => {
    if (index !== correctHerb) {
      setMisses((count) => count + 1)
      setMessage('Observa el aroma y la forma de las hojas. Puedes revisar otra planta.')
      return
    }
    setPicked([index])
    finishHarvest(node.amount + (misses === 0 ? 1 : 0))
  }

  const pickShell = (index) => {
    if (picked.includes(index)) return
    const next = [...picked, index]
    setPicked(next)
    if (next.length === 2) finishHarvest(node.amount)
  }

  if (node.kind === 'market') {
    return (
      <main className="gathering-overlay" aria-label="Mercado de la bahía">
        <header className="gathering-header">
          <div><p className="kitchen-kicker">UN PASEO POR EL PUEBLO</p><h1>Mercado de la Bahía</h1></div>
          <div className="gathering-header-actions">
            <span className="gathering-wallet">{state.coins} <small>MONEDAS</small></span>
            <ReturnToMenuButton onClick={onRequestMenu} />
            <button type="button" className="gathering-close" onClick={onClose}>VOLVER AL MUNDO <b>×</b></button>
          </div>
        </header>
        <div className="gathering-content"><MarketPanel session={session} state={state} /></div>
      </main>
    )
  }

  return (
    <main className="gathering-overlay" aria-label={`Recolección: ${ingredient?.name ?? node.label}`}>
      <header className="gathering-header">
        <div><p className="kitchen-kicker">BAHÍA DE LOS SUEÑOS · RECOLECCIÓN</p><h1>{ingredient?.name ?? node.label}</h1></div>
        <div className="gathering-header-actions">
          <ReturnToMenuButton onClick={onRequestMenu} />
          <button type="button" className="gathering-close" onClick={onClose}>VOLVER AL MUNDO <b>×</b></button>
        </div>
      </header>
      <div className="gathering-content">
        {collected ? (
          <section className="harvest-result" aria-live="polite">
            <span className="harvest-result-art"><KitchenIllustration kind="ingredient" id={node.ingredientId} /></span>
            <p className="kitchen-kicker">A LA DESPENSA</p>
            <h2>{collected.name}</h2>
            <p>
              Recolectaste {collected.quantity}. Ya está disponible en la despensa del food truck.
              {collected.completedQuests[0] ? ` ${collected.completedQuests[0].message}` : ''}
            </p>
            <button className="kitchen-primary" type="button" onClick={onClose}>SEGUIR EXPLORANDO</button>
          </section>
        ) : (
          <section className="gathering-activity">
            <div className="gathering-copy">
              <p className="kitchen-kicker">{node.kind === 'market' ? 'MERCADO LOCAL' : 'UN MOMENTO EN EL CAMPO'}</p>
              <h2>{node.kind === 'berries' ? 'Elige lo que ya maduró'
                : node.kind === 'apples' ? 'Recoge las manzanas'
                  : node.kind === 'herbs' ? 'Encuentra la hierba aromática'
                    : node.kind === 'flowers' ? 'Corta dos flores silvestres'
                      : node.kind === 'lemons' ? 'Recolecta los limones'
                        : 'Busca conchas entre la arena'}</h2>
              <p>{node.kind === 'berries'
                ? 'Las frutas listas tienen un color profundo. Las verdes pueden quedarse en la planta un poco más.'
                : node.kind === 'herbs'
                  ? 'Observa las hojas y encuentra el brote más aromático.'
                  : node.kind === 'apples' || node.kind === 'lemons'
                    ? 'Haz clic en cada fruto para recogerlo. No hay límite de tiempo.'
                    : node.kind === 'flowers'
                      ? 'Escoge las flores que quieras llevar al food truck.'
                      : 'Elige dos conchas que te gusten para tu colección.'}</p>
            </div>
            <GatheringBoard
              node={node}
              picked={picked}
              onPick={pickFruit}
              onHerbPick={pickHerb}
              onShellPick={pickShell}
              correctHerb={correctHerb}
            />
            <div className="gathering-activity-footer">
              <span>{picked.length} seleccionadas</span>
              <span className="gathering-feedback" role="status">{message || 'Tómate tu tiempo; aquí no hay errores permanentes.'}</span>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default GatheringMinigame
