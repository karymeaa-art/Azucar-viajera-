import { useState, useSyncExternalStore } from 'react'
import { INGREDIENTS } from '../game/systems/InventorySystem.js'
import { RECIPES } from '../game/systems/RecipeSystem.js'
import { QUESTS } from '../game/systems/QuestSystem.js'
import { getRelationshipLevel, VILLAGERS } from '../game/systems/RelationshipSystem.js'
import { SHOP_PRODUCTS } from '../game/systems/ShopSystem.js'
import KitchenIllustration from './KitchenIllustration.jsx'
import ReturnToMenuButton from './ReturnToMenuButton.jsx'
import './ProgressionInterface.css'

const JOURNAL_TABS = [
  { id: 'quests', label: 'Misiones' },
  { id: 'recipes', label: 'Recetario' },
  { id: 'villagers', label: 'Habitantes' },
  { id: 'collections', label: 'Colecciones' },
  { id: 'business', label: 'Negocio' },
]

function QuestList({ state, session }) {
  const completed = Object.values(state.questProgress).filter(({ status }) => status === 'completed').length
  const statusLabels = { active: 'En curso', available: 'Disponible', completed: 'Completada' }
  return (
    <div className="journal-page">
      <div className="journal-section-heading">
        <div>
          <p className="progression-kicker">PEQUEÑOS ENCARGOS, GRANDES HISTORIAS</p>
          <h2>Misiones de la bahía</h2>
        </div>
        <span>{completed} / {QUESTS.length} completadas</span>
      </div>
      <div className="journal-quest-grid">
        {QUESTS.map((quest) => {
          const progress = state.questProgress[quest.id]
          const status = progress?.status
          const requester = VILLAGERS.find(({ id }) => id === quest.requesterId)
          const percent = status === 'completed'
            ? 100
            : Math.min(100, ((progress?.progress ?? 0) / quest.objective.target) * 100)
          return (
            <article className={`journal-quest-card is-${status ?? 'hidden'}`} key={quest.id}>
              <div className="journal-quest-topline">
                <span className="quest-seal" aria-hidden="true">{status === 'completed' ? '✓' : '✦'}</span>
                <span className={`quest-status is-${status ?? 'hidden'}`}>{statusLabels[status] ?? 'Por descubrir'}</span>
              </div>
              <p className="progression-kicker">{requester ? `SOLICITUD DE ${requester.name.toUpperCase()}` : 'UN ENCARGO DE LA BAHÍA'}</p>
              <h3>{quest.title}</h3>
              <p className="journal-quest-description">{quest.description}</p>
              <div className="quest-objective">
                <span>{quest.objective.label}</span>
                <strong>{progress?.progress ?? 0} / {quest.objective.target}</strong>
              </div>
              <div className="quest-progress-track"><i style={{ width: `${percent}%` }} /></div>
              <p className="quest-reward">
                Recompensa: {quest.reward.coins ? `${quest.reward.coins} monedas` : ''}
                {quest.reward.recipes?.length ? ' · receta nueva' : ''}
                {quest.reward.decorations?.length ? ' · decoración' : ''}
                {quest.reward.ingredients?.length ? ' · ingredientes' : ''}
              </p>
              {status === 'available' && (
                <button className="journal-action-button" type="button" onClick={() => session.activateQuest(quest.id)}>
                  ACEPTAR ENCARGO
                </button>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}

function RecipeCollection({ state }) {
  return (
    <div className="journal-page">
      <div className="journal-section-heading">
        <div><p className="progression-kicker">RECETAS Y RECUERDOS</p><h2>El libro de cocina</h2></div>
        <span>{state.unlockedRecipeIds.length} descubiertas</span>
      </div>
      <div className="journal-recipe-grid">
        {RECIPES.map((recipe) => {
          const unlocked = state.unlockedRecipeIds.includes(recipe.id)
          return (
            <article className={`journal-recipe-card${unlocked ? '' : ' is-locked'}`} key={recipe.id}>
              <div className="journal-recipe-art"><KitchenIllustration kind="recipe" id={recipe.art} label={recipe.name} /></div>
              <div>
                <p className="progression-kicker">{unlocked ? 'EN EL RECETARIO' : 'AÚN POR DESCUBRIR'}</p>
                <h3>{unlocked ? recipe.name : 'Una receta por conocer'}</h3>
                <p>{unlocked ? recipe.instructions : 'Ayuda a los habitantes para descubrir esta preparación.'}</p>
                <span>Preparados: {state.recipesPrepared[recipe.id] ?? 0}</span>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function VillagerCollection({ state }) {
  return (
    <div className="journal-page">
      <div className="journal-section-heading">
        <div><p className="progression-kicker">ROSTROS CON HISTORIAS</p><h2>Habitantes</h2></div>
        <span>{VILLAGERS.filter(({ id }) => state.relationships[id]?.met).length} / {VILLAGERS.length} conocidos</span>
      </div>
      <div className="journal-villager-grid">
        {VILLAGERS.map((villager) => {
          const relationship = state.relationships[villager.id]
          const level = getRelationshipLevel(relationship.friendship)
          return (
            <article className={`journal-villager-card${relationship.met ? '' : ' is-unknown'}`} key={villager.id}>
              <div className="villager-portrait"><KitchenIllustration kind="customer" id={villager.avatar} label={`Retrato de ${villager.name}`} /></div>
              <div className="villager-card-copy">
                <p className="progression-kicker">{relationship.met ? villager.role : 'POR CONOCER'}</p>
                <h3>{relationship.met ? villager.name : 'Un rostro por descubrir'}</h3>
                <p>{relationship.met ? villager.personality : 'Acércate y presiona E para comenzar una conversación.'}</p>
                <span className={`friendship-badge is-${level.id}`}>{relationship.met ? level.label : 'Desconocidos'}</span>
                {relationship.met && <small>{villager.favoriteRecipes.length + villager.favoriteIngredients.length} gustos por descubrir</small>}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function CollectionShelf({ state }) {
  const found = new Set(state.collections.foundIngredients)
  return (
    <div className="journal-page">
      <div className="journal-section-heading">
        <div><p className="progression-kicker">TESOROS DE CADA PARADA</p><h2>Colecciones</h2></div>
        <span>{found.size} ingredientes encontrados</span>
      </div>
      <div className="journal-collection-grid">
        {INGREDIENTS.map((ingredient) => (
          <article className={`journal-collection-item${found.has(ingredient.id) ? ' is-found' : ''}`} key={ingredient.id}>
            <span className="collection-icon"><KitchenIllustration kind="ingredient" id={ingredient.id} /></span>
            <span><strong>{found.has(ingredient.id) ? ingredient.name : 'Por descubrir'}</strong><small>En la despensa: {state.inventory[ingredient.id] ?? 0}</small></span>
            <i aria-hidden="true">{found.has(ingredient.id) ? '✓' : '·'}</i>
          </article>
        ))}
        {state.collections.specialItems.map((itemId) => (
          <article className="journal-collection-item is-found" key={itemId}>
            <span className="collection-icon"><KitchenIllustration kind="ingredient" id={itemId} /></span>
            <span><strong>Hallazgo especial</strong><small>{itemId === 'shells' ? 'Conchas de la bahía' : itemId}</small></span>
            <i aria-hidden="true">✓</i>
          </article>
        ))}
      </div>
    </div>
  )
}

function BusinessLedger({ state }) {
  const upgrades = [
    { id: 'whisk', label: 'Batidor de cobre' },
    { id: 'pan', label: 'Sartén de hierro' },
    { id: 'bowl', label: 'Cuenco de cerámica' },
  ]
  const decorations = state.ownedDecorations
    .map((id) => SHOP_PRODUCTS.find((product) => product.id === id)?.name)
    .filter(Boolean)
  return (
    <div className="journal-page">
      <div className="journal-section-heading">
        <div><p className="progression-kicker">CUENTAS DEL FOOD TRUCK</p><h2>El negocio</h2></div>
        <span>Un paso a la vez</span>
      </div>
      <div className="business-ledger">
        <article className="business-balance">
          <p className="progression-kicker">MONEDAS AHORRADAS</p>
          <strong>{state.coins}</strong><span>monedas de la bahía</span>
        </article>
        <article><p className="progression-kicker">PEDIDOS</p><strong>{state.completedOrders}</strong><span>clientes atendidos</span></article>
        <article><p className="progression-kicker">COCINA</p><strong>{Object.values(state.recipesPrepared).reduce((sum, count) => sum + count, 0)}</strong><span>platillos preparados</span></article>
      </div>
      <div className="ledger-details">
        <section>
          <h3>Mejoras funcionales</h3>
          {upgrades.map(({ id, label }) => (
            <p key={id}><span>{label}</span><strong>{state.upgrades[id] ? 'Adquirida' : 'Por conseguir'}</strong></p>
          ))}
        </section>
        <section>
          <h3>Decoraciones adquiridas</h3>
          {decorations.length ? decorations.map((name) => <p key={name}><span>{name}</span><strong>En colección</strong></p>) : <p><span>Aún no hay decoraciones</span><strong>—</strong></p>}
        </section>
      </div>
    </div>
  )
}

function QuestJournal({ session, onClose, onRequestMenu }) {
  const state = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot)
  const [tab, setTab] = useState('quests')
  const panel = {
    quests: <QuestList state={state} session={session} />,
    recipes: <RecipeCollection state={state} />,
    villagers: <VillagerCollection state={state} />,
    collections: <CollectionShelf state={state} />,
    business: <BusinessLedger state={state} />,
  }[tab]

  return (
    <main className="progression-screen journal-screen" aria-label="Diario de viaje">
      <header className="progression-header">
        <div className="progression-title-group">
          <span className="progression-seal journal-seal" aria-hidden="true"><i /></span>
          <div>
            <p className="progression-kicker">CUADERNO DE VIAJE · CAPÍTULO 01</p>
            <h1>Lo que guarda la bahía</h1>
          </div>
        </div>
        <div className="progression-actions">
          <ReturnToMenuButton onClick={onRequestMenu} />
          <button className="progression-close" type="button" onClick={onClose}>CERRAR DIARIO <b>×</b></button>
        </div>
      </header>
      <div className="journal-layout">
        <nav className="journal-tabs" aria-label="Secciones del diario">
          {JOURNAL_TABS.map((item, index) => (
            <button
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              aria-current={tab === item.id ? 'page' : undefined}
              key={item.id}
              onClick={() => setTab(item.id)}
            >
              <span>0{index + 1}</span>{item.label}<i aria-hidden="true">›</i>
            </button>
          ))}
          <p className="journal-handwritten">«Las historias crecen cuando se comparten.»</p>
        </nav>
        <div className="journal-paper">{panel}</div>
      </div>
      <footer className="progression-footer"><span>AZÚCAR VIAJERA</span><span>{state.completedOrders} pedidos · {state.coins} monedas</span></footer>
    </main>
  )
}

export default QuestJournal
