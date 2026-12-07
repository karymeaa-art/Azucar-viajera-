import { useState } from 'react'
import KitchenIllustration from './KitchenIllustration.jsx'

function CuttingMinigame({ activity, onComplete }) {
  const [cutCount, setCutCount] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [message, setMessage] = useState('')

  const cut = (index) => {
    if (index !== cutCount) {
      setMistakes((count) => count + 1)
      setMessage('Sigue la marca que está iluminada. Puedes intentarlo de nuevo.')
      return
    }

    const nextCount = cutCount + 1
    setCutCount(nextCount)
    setMessage('')
    if (nextCount === 3) onComplete(Math.max(0, 2 - mistakes))
  }

  return (
    <section className="activity-stage cutting-stage">
      <div className="activity-instruction">
        <p className="kitchen-kicker">TABLA DE MADERA</p>
        <h3>{activity.title}</h3>
        <p>{activity.instruction}</p>
      </div>
      <div className="cutting-board">
        <div className="cutting-board-rim">
          <div className="cutting-produce">
            <KitchenIllustration kind="ingredient" id={activity.ingredientId} />
          </div>
          <div className="cutting-zones" aria-label="Marcas para cortar">
            {[0, 1, 2].map((index) => (
              <button
                type="button"
                key={index}
                className={`cutting-zone${index < cutCount ? ' is-cut' : ''}${index === cutCount ? ' is-next' : ''}`}
                onClick={() => cut(index)}
                aria-label={`Corte ${index + 1}${index < cutCount ? ', completado' : ''}`}
                aria-pressed={index < cutCount}
              >
                {index < cutCount ? <span className="cut-slice" /> : <span className="cut-mark" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="activity-progress" aria-label={`${cutCount} de 3 cortes`}>
        {[0, 1, 2].map((index) => <span className={index < cutCount ? 'is-complete' : ''} key={index} />)}
      </div>
      <p className="activity-hint" role="status">{message || 'Haz clic en las marcas en orden; no hay prisa.'}</p>
    </section>
  )
}

export default CuttingMinigame
