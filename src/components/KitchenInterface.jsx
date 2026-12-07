import { useEffect, useState, useSyncExternalStore } from 'react'
import KitchenIllustration from './KitchenIllustration.jsx'
import CookingMinigame from './CookingMinigame.jsx'
import ReturnToMenuButton from './ReturnToMenuButton.jsx'
import { canPrepareRecipe } from '../game/systems/CookingSystem.js'
import { DISH_QUALITY } from '../game/systems/EconomySystem.js'
import { INGREDIENTS, missingIngredients } from '../game/systems/InventorySystem.js'
import { getRecipe, RECIPES } from '../game/systems/RecipeSystem.js'
import './KitchenInterface.css'

const PANELS = [
  { id: 'kitchen', label: 'Cocina' },
  { id: 'recipes', label: 'Recetario' },
  { id: 'inventory', label: 'Despensa' },
  { id: 'orders', label: 'Pedidos' },
]

function TabIcon({ panel }) {
  const paths = {
    kitchen: <><path d="M5 11h14l-2 8H7z" /><path d="M8 8c0-2 2-2 2-4m4 4c0-2 2-2 2-4M7 22h10" /></>,
    recipes: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M8 4v13a3 3 0 0 0-3 3m7-12h5m-5 4h5" /></>,
    inventory: <><path d="M4 8h16l-1 12H5z" /><path d="M3 8l2-4h14l2 4M8 12h8" /></>,
    orders: <><path d="M6 5h12v15H6z" /><path d="M9 9h6m-6 4h6m-6 4h4" /><path d="M9 3v4m6-4v4" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
        {paths[panel]}
      </g>
    </svg>
  )
}

function CoinMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="13" fill="#e2bb70" stroke="#996f47" strokeWidth="2" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="#f8e6ae" strokeWidth="1.5" />
      <path d="M18.8 11.5c-.6-.9-1.6-1.4-3-1.4-1.8 0-3 .8-3 2s1 1.8 3.2 2.3c2.3.5 3.3 1.2 3.3 2.7 0 1.6-1.4 2.7-3.5 2.7-1.5 0-2.8-.5-3.7-1.5M16 8v16" fill="none" stroke="#79593e" strokeLinecap="round" strokeWidth="1.4" />
    </svg>
  )
}

function IngredientRow({ ingredient, available }) {
  const entry = INGREDIENTS.find((item) => item.id === ingredient.id)
  const count = available[ingredient.id] ?? 0
  const enough = count >= ingredient.quantity

  return (
    <div className={`kitchen-ingredient-row${enough ? '' : ' is-missing'}`}>
      <KitchenIllustration kind="ingredient" id={ingredient.id} className="ingredient-art" />
      <span className="ingredient-name">{entry?.name ?? ingredient.id}</span>
      <span className="ingredient-count">{count} <i>/ {ingredient.quantity}</i></span>
    </div>
  )
}

function RecipeCard({ recipe, selected, unlocked, inventory, onSelect }) {
  const missing = missingIngredients(inventory, recipe.ingredients)
  return (
    <button
      className={`kitchen-recipe-card${selected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}`}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(recipe.id)}
    >
      <span className="recipe-card-art">
        <KitchenIllustration kind="recipe" id={recipe.art} />
        {!unlocked && <span className="recipe-lock" aria-label="Receta bloqueada">BLOQUEADA</span>}
      </span>
      <span className="recipe-card-name">{recipe.name}</span>
      <span className="recipe-card-meta">
        {unlocked
          ? missing.length > 0 ? 'Faltan ingredientes' : 'Lista para cocinar'
          : 'Se desbloquea con el viaje'}
      </span>
    </button>
  )
}

function RecipeDetail({ recipe, state, onStart }) {
  const unlocked = state.unlockedRecipeIds.includes(recipe.id)
  const canPrepare = canPrepareRecipe(state, recipe.id).ok
  const missing = missingIngredients(state.inventory, recipe.ingredients)

  return (
    <article className="recipe-detail">
      <div className="recipe-detail-art">
        <KitchenIllustration kind="recipe" id={recipe.art} label={recipe.name} />
        <span className="recipe-price"><CoinMark /> {recipe.price} monedas</span>
      </div>
      <div className="recipe-detail-copy">
        <div className="recipe-detail-heading">
          <div>
            <p className="kitchen-kicker">{unlocked ? 'RECETA DE LA CASA' : 'RECETA POR DESCUBRIR'}</p>
            <h3>{recipe.name}</h3>
          </div>
          <span className={`recipe-status${unlocked ? ' is-ready' : ''}`}>
            {unlocked ? 'Disponible' : 'Bloqueada'}
          </span>
        </div>

        <div className="recipe-ingredients">
          <h4>Ingredientes necesarios</h4>
          <div className="recipe-ingredient-list">
            {recipe.ingredients.map((ingredient) => (
              <IngredientRow
                key={ingredient.id}
                ingredient={ingredient}
                available={state.inventory}
              />
            ))}
          </div>
        </div>

        <div className="recipe-instructions">
          <h4>Preparación</h4>
          <p>{recipe.instructions}</p>
        </div>
        <button
          className="kitchen-primary"
          type="button"
          disabled={!unlocked || !canPrepare}
          onClick={onStart}
        >
          {!unlocked
            ? 'RECETA BLOQUEADA'
            : missing.length > 0 ? 'REVISAR INGREDIENTES' : 'COMENZAR A PREPARAR'}
        </button>
        {!unlocked && <p className="kitchen-hint">Esta receta se abrirá con el progreso del viaje.</p>}
        {unlocked && missing.length > 0 && (
          <p className="kitchen-hint">Completa la despensa para poder cocinarla.</p>
        )}
      </div>
    </article>
  )
}

function InventoryPanel({ state }) {
  const cookedDishes = RECIPES.filter((recipe) => (state.dishes[recipe.id] ?? 0) > 0)
  return (
    <section className="kitchen-page-panel">
      <div className="kitchen-section-heading">
        <div>
          <p className="kitchen-kicker">FRESCO Y A MANO</p>
          <h2>La despensa</h2>
        </div>
        <span>{INGREDIENTS.length} ingredientes</span>
      </div>
      <div className="inventory-grid">
        {INGREDIENTS.map((ingredient) => (
          <article className="inventory-card" key={ingredient.id}>
            <div className="inventory-art">
              <KitchenIllustration kind="ingredient" id={ingredient.id} label={ingredient.name} />
            </div>
            <div className="inventory-card-copy">
              <h3>{ingredient.name}</h3>
              <p>{ingredient.description}</p>
              <span className="inventory-amount">En despensa <strong>{state.inventory[ingredient.id] ?? 0}</strong></span>
            </div>
          </article>
        ))}
      </div>
      <div className="pantry-dishes">
        <div>
          <p className="kitchen-kicker">LISTOS PARA SERVIR</p>
          <h3>Vitrina de platillos</h3>
        </div>
        {cookedDishes.length === 0 ? (
          <p className="kitchen-empty-copy">Aquí aparecerá lo que prepares en la cocina.</p>
        ) : (
          <div className="dish-shelf">
            {cookedDishes.map((recipe) => (
              <div className="dish-shelf-item" key={recipe.id}>
                <KitchenIllustration kind="recipe" id={recipe.art} />
                <span>{recipe.name}</span>
                <small>{DISH_QUALITY[state.dishQualities?.[recipe.id]?.[0]]?.label ?? 'Normal'}</small>
                <strong>× {state.dishes[recipe.id]}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function OrdersPanel({ state, onServeOrder }) {
  const statusLabels = {
    waiting: 'Esperando',
    preparing: 'Preparando',
    ready: 'Listo para entregar',
  }
  const recentOrders = state.completedOrderHistory.slice(-3).reverse()

  return (
    <section className="kitchen-page-panel">
      <div className="kitchen-section-heading">
        <div>
          <p className="kitchen-kicker">VECINOS DE LA BAHÍA</p>
          <h2>Pedidos disponibles</h2>
        </div>
        <span>{state.completedOrders} pedidos atendidos</span>
      </div>
      {state.orders.length === 0 ? (
        <div className="kitchen-orders-empty">
          <KitchenIllustration kind="recipe" id="lemonade" />
          <h3>La bahía está tranquila por ahora.</h3>
          <p>Los clientes se acercarán al food truck mientras recorres el pueblo.</p>
        </div>
      ) : (
        <div className="orders-grid">
          {state.orders.map((order, orderIndex) => {
            const recipe = getRecipe(order.recipeId)
            const dishCount = state.dishes[order.recipeId] ?? 0
            const reservedBefore = state.orders
              .slice(0, orderIndex)
              .filter((previous) => (
                previous.recipeId === order.recipeId && previous.status === 'ready'
              ))
              .reduce((total, previous) => total + previous.quantity, 0)
            const availableForOrder = Math.max(0, dishCount - reservedBefore)
            const portionsToPrepare = Math.max(order.quantity - availableForOrder, 0)
            const ready = order.status === 'ready'
            return (
              <article className="order-card" key={order.id}>
                <div className="order-customer">
                  <span className="customer-portrait">
                    <KitchenIllustration kind="customer" id={order.avatar} />
                  </span>
                  <div>
                    <p className="kitchen-kicker">CLIENTE</p>
                    <h3>{order.customerName}</h3>
                  </div>
                  <span className={`order-status is-${order.status ?? 'waiting'}`}>
                    {statusLabels[order.status] ?? statusLabels.waiting}
                  </span>
                </div>
                <div className="order-dish">
                  <KitchenIllustration kind="recipe" id={recipe?.art} />
                  <div>
                    <p className="kitchen-kicker">LE GUSTARÍA</p>
                    <h4>{recipe?.name ?? 'Platillo de la casa'}</h4>
                    <span>Cantidad: {order.quantity}</span>
                  </div>
                </div>
                <div className="order-reward">
                  <span>Recompensa</span>
                  <strong><CoinMark /> {order.reward}</strong>
                </div>
                <button
                  className="kitchen-primary"
                  type="button"
                  disabled={!ready}
                  onClick={() => onServeOrder(order.id)}
                >
                  {ready ? 'ENTREGAR PEDIDO' : `PREPARA ${portionsToPrepare} PORCIÓN`}
                </button>
                {!ready && <p className="kitchen-hint">El cliente espera con calma.</p>}
              </article>
            )
          })}
        </div>
      )}
      {recentOrders.length > 0 && (
        <section className="order-history" aria-label="Pedidos atendidos recientemente">
          <h3>Atendidos recientemente</h3>
          <ul>
            {recentOrders.map((order) => (
              <li key={order.id}>
                <span className="order-status is-served">Atendido</span>
                <span>
                  {order.customerName} · {getRecipe(order.recipeId)?.name ?? 'Platillo'} × {order.quantity}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}

function KitchenInterface({ session, onClose, onServeCustomer, onRequestMenu }) {
  const state = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot)
  const [activePanel, setActivePanel] = useState('kitchen')
  const [selectedRecipeId, setSelectedRecipeId] = useState(
    state.unlockedRecipeIds[0] ?? RECIPES[0].id,
  )
  const [activeCookingRecipeId, setActiveCookingRecipeId] = useState(null)
  const [notice, setNotice] = useState('')
  const [noticeType, setNoticeType] = useState('success')
  const selectedRecipe = getRecipe(selectedRecipeId) ?? RECIPES[0]
  const preparingCustomers = state.orders
    .filter((order) => order.recipeId === activeCookingRecipeId && order.status === 'preparing')
    .map((order) => order.customerName)
    .join(', ')
  const recipeList = activePanel === 'kitchen'
    ? RECIPES.filter((recipe) => state.unlockedRecipeIds.includes(recipe.id))
    : RECIPES

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (activeCookingRecipeId) {
          session.setOrderPreparation(activeCookingRecipeId, false)
          setActiveCookingRecipeId(null)
        }
        else onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCookingRecipeId, onClose, session])

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => setNotice(''), 3600)
    return () => window.clearTimeout(timer)
  }, [notice])

  const showNotice = (message, type = 'success') => {
    setNoticeType(type)
    setNotice(message)
  }

  const selectRecipe = (recipeId) => {
    if (activeCookingRecipeId) session.setOrderPreparation(activeCookingRecipeId, false)
    setSelectedRecipeId(recipeId)
    setActiveCookingRecipeId(null)
  }

  const startPreparation = () => {
    const result = canPrepareRecipe(state, selectedRecipe.id)
    if (!result.ok) {
      showNotice(result.reason, 'error')
      return
    }
    const preparingOrder = session.setOrderPreparation(selectedRecipe.id, true)
    setActiveCookingRecipeId(selectedRecipe.id)
    if (preparingOrder) showNotice(`Preparando el pedido de ${preparingOrder.customerName}.`)
  }

  const finishPreparation = (quality) => {
    const recipe = getRecipe(activeCookingRecipeId)
    if (!recipe) return
    const result = session.prepare(recipe.id, quality)
    if (!result.ok) {
      session.setOrderPreparation(recipe.id, false)
      setActiveCookingRecipeId(null)
      showNotice(result.reason, 'error')
      return
    }
    setActiveCookingRecipeId(null)
    const qualityLabel = DISH_QUALITY[result.quality ?? quality]?.label.toLowerCase() ?? 'casera'
    const questNotice = result.completedQuests?.[0]?.message
    showNotice(`${recipe.name} quedó en la vitrina: calidad ${qualityLabel}.${questNotice ? ` ${questNotice}` : ''}`)
  }

  const cancelPreparation = () => {
    if (activeCookingRecipeId) {
      session.setOrderPreparation(activeCookingRecipeId, false)
    }
    setActiveCookingRecipeId(null)
  }

  const serveOrder = (orderId) => {
    const result = session.serveOrder(orderId)
    if (!result.ok) {
      showNotice(result.reason, 'error')
      return
    }
    onServeCustomer(orderId, result.deliveredQualities?.[0] ?? 'normal')
    const questNotice = result.completedQuests?.[0]?.message
    showNotice(`Pedido entregado. Ganaste ${result.reward} monedas.${questNotice ? ` ${questNotice}` : ''}`)
  }

  return (
    <main className="kitchen-interface" aria-label="Cocina del food truck">
      <header className="kitchen-header">
        <div className="kitchen-brand">
          <span className="kitchen-brand-art" aria-hidden="true">
            <svg viewBox="0 0 40 44" focusable="false">
              <path d="M20 12C10 12 5 19 7 28c2 8 8 13 13 13s11-5 13-13c2-9-3-16-13-16Z" fill="#bd727e" />
              <path d="M19 13c-1-6-4-8-9-8 2 5 5 7 9 8Zm2 0c1-7 6-9 11-8-2 5-6 7-11 8Z" fill="#84976f" />
              <path d="m14 21 1 2m10-2-1 2m-5 5 1 2" stroke="#fff1d9" strokeLinecap="round" strokeWidth="2" />
            </svg>
          </span>
          <div>
            <p>BAHÍA DE LOS SUEÑOS · COCINA</p>
            <h1>Azúcar Viajera</h1>
          </div>
        </div>
        <div className="kitchen-header-actions">
          <div className="kitchen-wallet" aria-label={`${state.coins} monedas`}>
            <CoinMark />
            <span>{state.coins}</span>
            <small>MONEDAS</small>
          </div>
          <ReturnToMenuButton onClick={onRequestMenu} />
          <button className="kitchen-close" type="button" onClick={onClose}>
            <span>REGRESAR AL MUNDO</span><b aria-hidden="true">×</b>
          </button>
        </div>
      </header>

      <div className="kitchen-content">
        <nav className="kitchen-nav" aria-label="Estaciones del food truck">
          {PANELS.map((panel) => (
            <button
              key={panel.id}
              type="button"
              className={`kitchen-nav-button${activePanel === panel.id ? ' is-active' : ''}`}
              aria-current={activePanel === panel.id ? 'page' : undefined}
              onClick={() => {
                if (activeCookingRecipeId) {
                  session.setOrderPreparation(activeCookingRecipeId, false)
                }
                setActivePanel(panel.id)
                setActiveCookingRecipeId(null)
              }}
            >
              <TabIcon panel={panel.id} />
              <span>{panel.label}</span>
              {panel.id === 'orders' && state.orders.length > 0 && (
                <b className="kitchen-nav-count">{state.orders.length}</b>
              )}
            </button>
          ))}
          <div className="kitchen-nav-note">
            <span className="kitchen-nav-flower" aria-hidden="true" />
            <p>Hecho con calma,<br />para disfrutar sin prisa.</p>
          </div>
        </nav>

        <div className="kitchen-main">
          {(activePanel === 'kitchen' || activePanel === 'recipes') && (
            <section className="kitchen-page-panel kitchen-cooking-page">
              {activeCookingRecipeId ? (
                <>
                  {preparingCustomers && (
                    <p className="order-preparation-status" role="status">
                      Pedido de {preparingCustomers} en preparación
                    </p>
                  )}
                  <CookingMinigame
                    recipe={getRecipe(activeCookingRecipeId)}
                    onComplete={finishPreparation}
                    onCancel={cancelPreparation}
                  />
                </>
              ) : (
                <>
                  <div className="kitchen-section-heading">
                    <div>
                      <p className="kitchen-kicker">
                        {activePanel === 'kitchen' ? 'UN MOMENTO PARA CREAR' : 'RECETAS DEL VIAJE'}
                      </p>
                      <h2>{activePanel === 'kitchen' ? 'La cocina está lista' : 'Libro de recetas'}</h2>
                    </div>
                    <span>{state.unlockedRecipeIds.length} disponibles · {RECIPES.length} en el libro</span>
                  </div>
                  <div className="kitchen-recipe-list" aria-label="Recetas">
                    {recipeList.map((recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        selected={selectedRecipe.id === recipe.id}
                        unlocked={state.unlockedRecipeIds.includes(recipe.id)}
                        inventory={state.inventory}
                        onSelect={selectRecipe}
                      />
                    ))}
                  </div>
                  <RecipeDetail
                    recipe={selectedRecipe}
                    state={state}
                    onStart={startPreparation}
                  />
                </>
              )}
            </section>
          )}
          {activePanel === 'inventory' && <InventoryPanel state={state} />}
          {activePanel === 'orders' && <OrdersPanel state={state} onServeOrder={serveOrder} />}
        </div>
      </div>

      <footer className="kitchen-footer">
        <span>UNA COCINA PEQUEÑA, MUCHOS RECUERDOS</span>
        <span>{state.completedOrders} pedidos completados · Progreso guardado automáticamente</span>
      </footer>
      {notice && <div className={`kitchen-toast is-${noticeType}`} role="status">{notice}</div>}
    </main>
  )
}

export default KitchenInterface
