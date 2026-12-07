import { useState, useSyncExternalStore } from 'react'
import { getRelationshipLevel } from '../game/systems/RelationshipSystem.js'
import { INGREDIENTS } from '../game/systems/InventorySystem.js'
import { RECIPES } from '../game/systems/RecipeSystem.js'
import KitchenIllustration from './KitchenIllustration.jsx'
import ReturnToMenuButton from './ReturnToMenuButton.jsx'
import './ProgressionInterface.css'

function DialogueInterface({ session, villagerId, encounter, onClose, onRequestMenu }) {
  const state = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot)
  const [response, setResponse] = useState(encounter.dialogue)
  const villager = encounter.villager
  const relationship = state.relationships[villagerId]
  const level = getRelationshipLevel(relationship.friendship)
  const availableIngredients = INGREDIENTS.filter(({ id }) => (state.inventory[id] ?? 0) > 0)
  const availableDishes = RECIPES.filter((recipe) => (
    state.unlockedRecipeIds.includes(recipe.id) && (state.dishes[recipe.id] ?? 0) > 0
  ))

  const give = (giftType, itemId) => {
    const result = session.giveGift(villagerId, giftType, itemId)
    if (!result.ok) {
      setResponse(result.reason)
      return
    }
    const progress = result.completedQuests?.length
      ? ` ${result.completedQuests[0].message}`
      : ''
    setResponse(`${result.reaction}${progress}`)
  }

  return (
    <main className="dialogue-screen" aria-label={`Conversación con ${villager.name}`}>
      <section className="dialogue-card">
        <button className="progression-close dialogue-close" type="button" onClick={onClose} aria-label="Cerrar conversación">×</button>
        <div className="dialogue-story-art">
          <span className="dialogue-sun" />
          <span className="dialogue-cloud dialogue-cloud-one" />
          <span className="dialogue-cloud dialogue-cloud-two" />
          <div className="dialogue-portrait"><KitchenIllustration kind="customer" id={villager.avatar} label={`Retrato de ${villager.name}`} /></div>
          <div className="dialogue-flowers" aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className="dialogue-content">
          <p className="progression-kicker">{villager.role} · BAHÍA DE LOS SUEÑOS</p>
          <h1>{villager.name}</h1>
          <p className="dialogue-personality">{villager.personality}</p>
          <div className="dialogue-level">
            <span>Amistad</span><strong>{level.label}</strong>
            <div className="friendship-track"><i style={{ width: `${Math.min(100, (relationship.friendship / 45) * 100)}%` }} /></div>
            <small>{relationship.friendship} puntos</small>
          </div>
          <blockquote className="dialogue-line" aria-live="polite">{response}</blockquote>
          <div className="dialogue-story">
            <span className="progression-kicker">SU HISTORIA</span>
            <p>{villager.story}</p>
          </div>
          {relationship.met && (
            <section className="dialogue-gifts">
              <div className="dialogue-gift-heading">
                <div><p className="progression-kicker">UN DETALLE PARA COMPARTIR</p><h2>Ofrecer un regalo</h2></div>
                <span>Los regalos favoritos acercan corazones.</span>
              </div>
              {availableDishes.length + availableIngredients.length === 0 ? (
                <p className="dialogue-empty">Prepara algo o explora la bahía para encontrar un regalo.</p>
              ) : (
                <div className="dialogue-gift-grid">
                  {availableDishes.map((recipe) => (
                    <button className="dialogue-gift-card" type="button" key={recipe.id} onClick={() => give('dish', recipe.id, recipe.name)}>
                      <KitchenIllustration kind="recipe" id={recipe.art} />
                      <span>{recipe.name}<small>Platillo preparado · ×{state.dishes[recipe.id]}</small></span>
                      <b>REGALAR</b>
                    </button>
                  ))}
                  {availableIngredients.slice(0, 10).map((ingredient) => (
                    <button className="dialogue-gift-card" type="button" key={ingredient.id} onClick={() => give('ingredient', ingredient.id, ingredient.name)}>
                      <KitchenIllustration kind="ingredient" id={ingredient.id} />
                      <span>{ingredient.name}<small>Ingrediente · ×{state.inventory[ingredient.id]}</small></span>
                      <b>REGALAR</b>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
          <div className="dialogue-actions">
            <ReturnToMenuButton onClick={onRequestMenu} />
            <button className="dialogue-goodbye" type="button" onClick={onClose}>DESPEDIRSE POR AHORA <span>↗</span></button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default DialogueInterface
