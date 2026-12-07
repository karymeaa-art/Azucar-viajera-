import { useEffect, useState } from 'react'
import CuttingMinigame from './CuttingMinigame.jsx'
import KitchenIllustration from './KitchenIllustration.jsx'
import MixingMinigame from './MixingMinigame.jsx'
import { DISH_QUALITY } from '../game/systems/EconomySystem.js'
import { INGREDIENTS } from '../game/systems/InventorySystem.js'
import './KitchenMinigame.css'

function CookingStage({ activity, recipe, onComplete }) {
  const [phase, setPhase] = useState(0)
  const [message, setMessage] = useState('')
  const isOven = activity.tool === 'oven'

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhase((value) => (value + 1) % 120)
    }, 40)
    return () => window.clearInterval(timer)
  }, [])

  const marker = Math.round(50 + Math.sin((phase / 120) * Math.PI * 2) * 47)
  const removeFromHeat = () => {
    if (marker >= 54 && marker <= 82) {
      onComplete(2)
      return
    }
    setMessage('Aún no está en la zona dorada. Espera otra vuelta; no se pierde nada.')
  }

  return (
    <section className="activity-stage cooking-stage">
      <div className="activity-instruction">
        <p className="kitchen-kicker">{isOven ? 'HORNO CALIENTE' : 'SARTÉN DE HIERRO'}</p>
        <h3>{activity.title}</h3>
        <p>{activity.instruction}</p>
      </div>
      <div className={`cooking-appliance${isOven ? ' is-oven' : ''}`}>
        {isOven ? (
          <div className="oven-window">
            <KitchenIllustration kind="recipe" id={recipe.art} />
            <span className="oven-glow" />
          </div>
        ) : (
          <div className="pan-surface"><KitchenIllustration kind="recipe" id={recipe.art} /></div>
        )}
      </div>
      <div className="heat-meter" aria-label="Indicador de cocción">
        <span className="heat-range" />
        <span className="heat-marker" style={{ left: `${marker}%` }} />
      </div>
      <div className="heat-labels"><span>SUAVE</span><span>DORADO</span><span>FUERTE</span></div>
      <button className="kitchen-primary cooking-action" type="button" onClick={removeFromHeat}>
        {isOven ? 'SACAR DEL HORNO' : 'RETIRAR DE LA SARTÉN'}
      </button>
      <p className="activity-hint" role="status">{message || 'Espera a que la aguja pase por la franja dorada. Puedes intentarlo en cualquier vuelta.'}</p>
    </section>
  )
}

function FinishingStage({ activity, recipe, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [message, setMessage] = useState('')
  const sequence = activity.type === 'decorate'
    ? activity.toppings
    : activity.type === 'assemble'
      ? activity.items
      : []
  const count = activity.type === 'shape' ? 3 : activity.type === 'serve' ? 1 : sequence.length
  const options = activity.type === 'decorate'
    ? activity.toppings
    : activity.type === 'assemble'
      ? activity.items
      : []
  const expected = sequence[progress]

  const act = (itemId) => {
    if (sequence.length && itemId !== expected) {
      setMistakes((value) => value + 1)
      setMessage('Prueba el ingrediente que señala la receta; puedes corregirlo sin perder nada.')
      return
    }

    const next = progress + 1
    setProgress(next)
    setMessage('')
    if (next >= count) onComplete(Math.max(0, 2 - mistakes))
  }

  return (
    <section className={`activity-stage finishing-stage is-${activity.type}`}>
      <div className="activity-instruction">
        <p className="kitchen-kicker">{activity.type === 'serve' ? 'PRESENTACIÓN FINAL' : 'TOQUE DE LA CASA'}</p>
        <h3>{activity.title}</h3>
        <p>{activity.instruction}</p>
      </div>
      <div className={`finishing-workspace is-${activity.type}`}>
        <div className="finishing-plate">
          <KitchenIllustration kind="recipe" id={recipe.art} />
          {progress > 0 && <span className={`finish-detail detail-${progress}`} />}
        </div>
        {activity.type === 'shape' ? (
          <div className="cookie-molds">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                type="button"
                className={index < progress ? 'is-shaped' : ''}
                onClick={() => act(null)}
                aria-label={`Dar forma a la galleta ${index + 1}`}
              >
                <span />
              </button>
            ))}
          </div>
        ) : sequence.length ? (
          <div className="finishing-choices">
            {options.map((itemId) => {
              const ingredient = INGREDIENTS.find((entry) => entry.id === itemId)
              return (
                <button
                  type="button"
                  key={itemId}
                  className={progress > 0 && sequence.slice(0, progress).includes(itemId) ? 'is-used' : ''}
                  onClick={() => act(itemId)}
                  aria-label={`Colocar ${ingredient?.name ?? itemId}`}
                >
                  <KitchenIllustration kind="ingredient" id={itemId} />
                  <span>{ingredient?.name ?? itemId}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <button className="kitchen-primary serve-finish-button" type="button" onClick={() => act(null)}>
            COLOCAR EN EL PLATO
          </button>
        )}
      </div>
      <div className="activity-progress" aria-label={`${progress} de ${count} detalles`}>
        {Array.from({ length: count }, (_, index) => (
          <span className={index < progress ? 'is-complete' : ''} key={index} />
        ))}
      </div>
      <p className="activity-hint" role="status">
        {message || (sequence.length ? `Siguiente: ${INGREDIENTS.find((item) => item.id === expected)?.name ?? expected}.` : 'Sin prisa: coloca cada detalle para terminar.')}
      </p>
    </section>
  )
}

function getDishQuality(score, activityCount) {
  if (score >= activityCount * 2) return 'special'
  if (score >= Math.ceil(activityCount * 0.7)) return 'delicious'
  return 'normal'
}

function CookingMinigame({ recipe, onComplete, onCancel }) {
  const [activityIndex, setActivityIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [quality, setQuality] = useState(null)
  const activity = recipe.activities[activityIndex]
  const ingredientName = INGREDIENTS.find((item) => item.id === activity?.ingredientId)?.name

  const finishActivity = (points) => {
    const newScore = score + points
    setScore(newScore)
    if (activityIndex + 1 === recipe.activities.length) {
      setQuality(getDishQuality(newScore, recipe.activities.length))
      return
    }
    setActivityIndex((index) => index + 1)
  }

  if (quality) {
    const qualityInfo = DISH_QUALITY[quality]
    return (
      <section className="cooking-minigame cooking-result" aria-live="polite">
        <div className={`quality-seal is-${quality}`}><KitchenIllustration kind="recipe" id={recipe.art} /></div>
        <p className="kitchen-kicker">RECETA TERMINADA</p>
        <h2>{qualityInfo.label}</h2>
        <p>La porción quedó lista para la vitrina. Al entregarla, su calidad puede mejorar la recompensa.</p>
        <div className="cooking-result-actions">
          <button className="kitchen-primary" type="button" onClick={() => onComplete(quality)}>
            GUARDAR EN LA VITRINA
          </button>
          <button className="kitchen-text-button" type="button" onClick={onCancel}>Volver al recetario</button>
        </div>
      </section>
    )
  }

  return (
    <section className="cooking-minigame">
      <header className="cooking-minigame-heading">
        <div>
          <p className="kitchen-kicker">PREPARACIÓN TRANQUILA · {activityIndex + 1} DE {recipe.activities.length}</p>
          <h2>{recipe.name}</h2>
        </div>
        <button className="kitchen-text-button" type="button" onClick={onCancel}>Cancelar</button>
      </header>
      <div className="cooking-step-track" aria-label={`Paso ${activityIndex + 1} de ${recipe.activities.length}`}>
        {recipe.activities.map((step, index) => (
          <span className={index <= activityIndex ? 'is-active' : ''} key={`${step.type}-${step.title}`} />
        ))}
      </div>
      {activity.type === 'cut' ? (
        <CuttingMinigame
          activity={{ ...activity, ingredientName }}
          onComplete={finishActivity}
        />
      ) : ['mix', 'whisk', 'knead', 'squeeze'].includes(activity.type) ? (
        <MixingMinigame
          key={`${activity.type}-${activity.title}`}
          activity={activity}
          recipe={recipe}
          onComplete={finishActivity}
        />
      ) : activity.type === 'cook' ? (
        <CookingStage activity={activity} recipe={recipe} onComplete={finishActivity} />
      ) : (
        <FinishingStage
          key={`${activity.type}-${activity.title}`}
          activity={activity}
          recipe={recipe}
          onComplete={finishActivity}
        />
      )}
    </section>
  )
}

export default CookingMinigame
