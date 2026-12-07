import { useState } from 'react'
import KitchenIllustration from './KitchenIllustration.jsx'

const ACTIONS = {
  mix: { count: 4, name: 'Remover', helper: 'Sigue las cuatro marcas alrededor del bol.' },
  whisk: { count: 5, name: 'Batir', helper: 'Pulsa el batidor para airear la mezcla.' },
  knead: { count: 4, name: 'Amasar', helper: 'Presiona la masa para dejarla suave.' },
  squeeze: { count: 3, name: 'Exprimir', helper: 'Presiona cada mitad de limón sobre la jarra.' },
}

const DIRECTIONS = [
  { symbol: '↑', name: 'arriba' },
  { symbol: '→', name: 'derecha' },
  { symbol: '↓', name: 'abajo' },
  { symbol: '←', name: 'izquierda' },
]

function MixingMinigame({ activity, recipe, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [message, setMessage] = useState('')
  const action = ACTIONS[activity.type] ?? ACTIONS.mix
  const expectedDirection = progress % DIRECTIONS.length

  const advance = (direction) => {
    if (activity.type === 'mix' && direction !== expectedDirection) {
      setMistakes((count) => count + 1)
      setMessage('Sigue el sentido indicado alrededor del bol.')
      return
    }

    const nextProgress = progress + 1
    setProgress(nextProgress)
    setMessage('')
    if (nextProgress >= action.count) onComplete(Math.max(0, 2 - mistakes))
  }

  return (
    <section className={`activity-stage mixing-stage is-${activity.type}`}>
      <div className="activity-instruction">
        <p className="kitchen-kicker">{activity.type === 'knead' ? 'MESA DE AMASAR' : 'BOL DE CERÁMICA'}</p>
        <h3>{activity.title}</h3>
        <p>{activity.instruction}</p>
      </div>
      <div className={`mixing-workspace mix-action-${activity.type}`}>
        <div className="mixing-bowl" aria-label={action.name}>
          <div className="mixing-contents" style={{ '--mix-progress': `${progress * 12}deg` }}>
            {activity.type === 'squeeze' ? (
              <KitchenIllustration kind="ingredient" id="lemons" />
            ) : activity.type === 'knead' ? (
              <div className="dough-ball" style={{ transform: `scaleX(${1 - progress * 0.035})` }} />
            ) : (
              <KitchenIllustration kind="recipe" id={recipe.art} />
            )}
          </div>
          {activity.type === 'mix' && (
            <div className="mixing-spoon" style={{ transform: `rotate(${progress * 90}deg)` }} />
          )}
          {activity.type === 'whisk' && <span className="mixing-whisk" aria-hidden="true" />}
          {activity.type === 'knead' && <span className="knead-hand" aria-hidden="true" />}
        </div>
        {activity.type === 'mix' ? (
          <div
            className="mixing-directions"
            aria-label="Trayectoria para remover"
            onKeyDown={(event) => {
              const directions = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }
              const direction = directions[event.key]
              if (direction !== undefined) {
                event.preventDefault()
                advance(direction)
              }
            }}
          >
            {DIRECTIONS.map((direction, index) => (
              <button
                type="button"
                key={direction.name}
                className={index === expectedDirection ? 'is-next' : ''}
                onClick={() => advance(index)}
                aria-label={`Mover ${direction.name}`}
              >
                {direction.symbol}
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            className="mixing-action-button"
            onClick={() => advance(null)}
            aria-label={`${action.name}, ${progress} de ${action.count}`}
          >
            {activity.type === 'squeeze' ? 'EXPRIMIR' : activity.type === 'knead' ? 'PRESIONAR' : 'CONTINUAR'}
          </button>
        )}
      </div>
      <div className="activity-progress" aria-label={`${progress} de ${action.count} movimientos`}>
        {Array.from({ length: action.count }, (_, index) => (
          <span className={index < progress ? 'is-complete' : ''} key={index} />
        ))}
      </div>
      <p className="activity-hint" role="status">
        {message || (activity.type === 'mix'
          ? `Siguiente movimiento: ${DIRECTIONS[expectedDirection].name}. Usa las flechas o los botones.`
          : `${action.helper} También puedes usar la barra espaciadora cuando el botón esté enfocado.`)}
      </p>
    </section>
  )
}

export default MixingMinigame
