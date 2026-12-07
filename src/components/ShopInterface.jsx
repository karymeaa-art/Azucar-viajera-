import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { getProductAvailability, DECORATION_SLOTS, SHOP_CATEGORIES, SHOP_PRODUCTS } from '../game/systems/ShopSystem.js'
import { INGREDIENTS } from '../game/systems/InventorySystem.js'
import ShopIllustration from './ShopIllustration.jsx'
import ReturnToMenuButton from './ReturnToMenuButton.jsx'
import './ProgressionInterface.css'

function ShopInterface({
  session,
  onClose,
  onDecorationsChange,
  onRequestMenu,
  initialNotice = '',
}) {
  const state = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot)
  const [category, setCategory] = useState('ingredients')
  const [selectedSlots, setSelectedSlots] = useState({})
  const [notice, setNotice] = useState(initialNotice)
  const noticeTimer = useRef(null)

  useEffect(() => {
    window.clearTimeout(noticeTimer.current)
    if (!notice) return undefined
    noticeTimer.current = window.setTimeout(() => setNotice(''), 3500)
    return () => window.clearTimeout(noticeTimer.current)
  }, [notice])

  const announce = (message) => {
    setNotice(message)
  }

  const buy = (product, quantity) => {
    const result = session.purchaseProduct(product.id, quantity)
    if (!result.ok) {
      announce(result.reason)
      return
    }
    const item = INGREDIENTS.find(({ id }) => id === (product.ingredientId ?? product.inventoryItemId))
    announce(`Añadido: ${item?.name ?? product.name}${quantity > 1 ? ` × ${quantity}` : ''}.`)
    if (result.completedQuests?.length) {
      announce(`${result.completedQuests[0].message} +${result.completedQuests[0].reward.coins ?? 0} monedas.`)
    }
  }

  const place = (product) => {
    const slotId = selectedSlots[product.id] ?? DECORATION_SLOTS[0].id
    const result = session.placeDecoration(product.id, slotId)
    if (!result.ok) {
      announce(result.reason)
      return
    }
    onDecorationsChange(session.getSnapshot().placedDecorations)
    announce(`${product.name} colocado en ${DECORATION_SLOTS.find(({ id }) => id === slotId)?.label.toLowerCase()}.`)
  }

  const remove = (slotId) => {
    const result = session.removeDecoration(slotId)
    if (!result.ok) {
      announce(result.reason)
      return
    }
    onDecorationsChange(session.getSnapshot().placedDecorations)
    announce('La decoración volvió a tu colección.')
  }

  const products = SHOP_PRODUCTS.filter((product) => product.category === category)

  return (
    <main className="progression-screen shop-screen" aria-label="Mercado de Bahía de los Sueños">
      <header className="progression-header">
        <div className="progression-title-group">
          <span className="progression-seal" aria-hidden="true"><i /></span>
          <div>
            <p className="progression-kicker">EL MERCADO DE ROSA · BAHÍA DE LOS SUEÑOS</p>
            <h1>Un puesto lleno de hallazgos</h1>
          </div>
        </div>
        <div className="progression-actions">
          <span className="progression-wallet" aria-label={`${state.coins} monedas`}>
            <i aria-hidden="true">$</i> {state.coins} <small>MONEDAS</small>
          </span>
          <ReturnToMenuButton onClick={onRequestMenu} />
          <button className="progression-close" type="button" onClick={onClose}>VOLVER AL PUEBLO <b>×</b></button>
        </div>
      </header>

      <div className="shop-layout">
        <aside className="shop-sidebar">
          <p className="progression-kicker">ESTANTES</p>
          <nav aria-label="Categorías del mercado">
            {SHOP_CATEGORIES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`shop-category${category === item.id ? ' is-active' : ''}`}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                <span className="category-index">0{index + 1}</span>
                <span>{item.label}</span>
                <i aria-hidden="true">›</i>
              </button>
            ))}
          </nav>
          <div className="shop-note">
            <span className="shop-note-flower" aria-hidden="true" />
            <p>Rosa guarda un poco de todo para las nuevas historias que empiezan en la bahía.</p>
          </div>
        </aside>

        <section className="shop-shelf">
          <div className="progression-section-heading">
            <div>
              <p className="progression-kicker">PRODUCTOS DE TEMPORADA</p>
              <h2>{SHOP_CATEGORIES.find(({ id }) => id === category)?.label}</h2>
            </div>
            <span>{products.length} artículos en el estante</span>
          </div>
          <div className="shop-product-grid">
            {products.map((product) => {
              const availability = getProductAvailability(product, state)
              const owned = product.decoration
                ? state.ownedDecorations.includes(product.id)
                : product.upgradeId && state.upgrades[product.upgradeId]
              const alreadyPlaced = state.placedDecorations.some(({ productId }) => productId === product.id)
              const slotId = selectedSlots[product.id] ?? DECORATION_SLOTS[0].id
              return (
                <article className={`shop-product-card${availability.available || owned ? '' : ' is-locked'}`} key={product.id}>
                  <div className="shop-product-art">
                    <ShopIllustration art={product.art} label={product.name} />
                    {owned && <span className="shop-owned-stamp">EN TU VIAJE</span>}
                    {!availability.available && !owned && <span className="shop-lock-stamp">POR DESCUBRIR</span>}
                  </div>
                  <div className="shop-product-copy">
                    <div className="shop-product-heading">
                      <h3>{product.name}</h3>
                      <span className="shop-price">{product.price}<i>¢</i></span>
                    </div>
                    <p>{product.description}</p>
                    {!availability.available && !owned && (
                      <small className="shop-availability">{availability.reason}</small>
                    )}
                    {owned && product.decoration && (
                      <div className="shop-place-controls">
                        <label htmlFor={`place-${product.id}`}>Lugar para colocar</label>
                        <select
                          id={`place-${product.id}`}
                          value={slotId}
                          onChange={(event) => setSelectedSlots({ ...selectedSlots, [product.id]: event.target.value })}
                        >
                          {DECORATION_SLOTS.map((slot) => (
                            <option key={slot.id} value={slot.id}>{slot.label}</option>
                          ))}
                        </select>
                        <button className="shop-buy-button" type="button" onClick={() => place(product)}>
                          {alreadyPlaced ? 'CAMBIAR DE LUGAR' : 'COLOCAR EN EL MUNDO'}
                        </button>
                      </div>
                    )}
                    {product.decoration && !owned && (
                      <button
                        className="shop-buy-button"
                        type="button"
                        disabled={!availability.available || state.coins < product.price}
                        onClick={() => buy(product, 1)}
                      >
                        {!availability.available ? 'BLOQUEADO' : state.coins < product.price ? 'FALTAN MONEDAS' : 'COMPRAR'}
                      </button>
                    )}
                    {!product.decoration && !product.upgradeId && (
                      <div className="shop-buy-options">
                        <button
                          className="shop-buy-button"
                          type="button"
                          disabled={!availability.available || state.coins < product.price}
                          onClick={() => buy(product, 1)}
                        >
                          {availability.available ? 'COMPRAR 1' : 'BLOQUEADO'}
                        </button>
                        <button
                          className="shop-buy-button is-small"
                          type="button"
                          disabled={!availability.available || state.coins < product.price * 5}
                          onClick={() => buy(product, 5)}
                        >
                          +5
                        </button>
                      </div>
                    )}
                    {product.upgradeId && (
                      <button
                        className="shop-buy-button"
                        type="button"
                        disabled={!availability.available || state.coins < product.price}
                        onClick={() => buy(product, 1)}
                      >
                        {owned ? 'MEJORA ADQUIRIDA' : !availability.available ? 'BLOQUEADO' : state.coins < product.price ? 'FALTAN MONEDAS' : 'MEJORAR COCINA'}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          {category === 'decorations' && (
            <div className="placed-decoration-shelf">
              <div>
                <p className="progression-kicker">EN EL PUEBLO</p>
                <h3>Decoraciones colocadas</h3>
              </div>
              {state.placedDecorations.length === 0 ? (
                <p>Aún no has colocado objetos. Elige un lugar permitido en el mapa.</p>
              ) : (
                <div className="placed-decoration-list">
                  {state.placedDecorations.map(({ productId, slotId }) => {
                    const product = SHOP_PRODUCTS.find(({ id }) => id === productId)
                    const slot = DECORATION_SLOTS.find(({ id }) => id === slotId)
                    return (
                      <span key={slotId}>
                        {product?.name} · {slot?.label}
                        <button type="button" onClick={() => remove(slotId)} aria-label={`Retirar ${product?.name}`}>RETIRAR</button>
                      </span>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      {notice && <div className="progression-toast" role="status">{notice}</div>}
    </main>
  )
}

export default ShopInterface
