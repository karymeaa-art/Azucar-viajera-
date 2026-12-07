import { useEffect, useRef, useState } from 'react'
import './MainMenu.css'

function MainMenu({ onNewGame, onContinue, saves = [], hasSave = false, saveNotice = '' }) {
  const [selectedIndex, setSelectedIndex] = useState(hasSave ? 0 : 1)
  const [activePanel, setActivePanel] = useState(null)
  const [newGameTitle, setNewGameTitle] = useState('')
  const [isLeaving, setIsLeaving] = useState(false)
  const buttonRefs = useRef([])
  const closeButtonRef = useRef(null)
  const transitionTimer = useRef(null)

  useEffect(() => {
    if (activePanel) {
      closeButtonRef.current?.focus({ preventScroll: true })
    } else {
      buttonRefs.current[selectedIndex]?.focus({ preventScroll: true })
    }
  }, [activePanel, selectedIndex])

  useEffect(() => () => clearTimeout(transitionTimer.current), [])

  const chooseOption = (index) => {
    if (isLeaving) return
    setSelectedIndex(index)

    if (index === 0 && hasSave) {
      if (saves.length > 1) {
        setActivePanel('continue')
        return
      }
      setIsLeaving(true)
      transitionTimer.current = setTimeout(() => onContinue(saves[0]?.id), 380)
    } else if (index === 1) {
      if (hasSave) {
        setNewGameTitle('')
        setActivePanel('new-game')
        return
      }
      setIsLeaving(true)
      transitionTimer.current = setTimeout(() => onNewGame('Partida 1'), 380)
    } else if (index === 2) {
      setActivePanel('settings')
    } else if (index === 3) {
      setActivePanel('credits')
    }
  }

  const handleKeyDown = (event) => {
    if (activePanel) {
      if (event.key === 'Escape') setActivePanel(null)
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const navigableOptions = hasSave ? [0, 1, 2, 3] : [1, 2, 3]
      const direction = event.key === 'ArrowDown' ? 1 : -1
      const currentPosition = navigableOptions.indexOf(selectedIndex)
      const nextPosition = (currentPosition + direction + navigableOptions.length)
        % navigableOptions.length
      const nextIndex = navigableOptions[nextPosition]
      setSelectedIndex(nextIndex)
      buttonRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <main
      className={`main-menu${isLeaving ? ' is-leaving' : ''}`}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="menu-atmosphere" aria-hidden="true" />

      <section className="menu-content" aria-labelledby="menu-title">
        <div className="menu-copy">
          <p className="menu-kicker"><span /> UNA AVENTURA A FUEGO LENTO</p>
          <h1 className="menu-title" id="menu-title">
            <span>AZÚCAR</span>
            <em>VIAJERA</em>
          </h1>
          <p className="menu-subtitle">Cada parada tiene una historia y cada receta un recuerdo.</p>
          <p className="menu-location">BAHÍA DE LOS SUEÑOS <i /> CAPÍTULO 01</p>
          {saveNotice && <p className="save-notice" role="alert">{saveNotice}</p>}

          <nav className="menu-options" aria-label="Menú principal">
            <div className="menu-option-wrap">
              <button
                ref={(element) => { buttonRefs.current[0] = element }}
                className="menu-option"
                type="button"
                disabled={!hasSave}
                aria-describedby="continue-status"
                aria-label={hasSave ? 'Continuar la partida guardada más reciente' : 'Continuar, no hay una partida guardada'}
                onFocus={() => hasSave && setSelectedIndex(0)}
                onClick={() => hasSave && chooseOption(0)}
              >
                <span className="option-caret" aria-hidden="true" />
                <span className="option-label">CONTINUAR</span>
                <span className="option-status">{hasSave ? '↵' : '—'}</span>
              </button>
              <p className="continue-status" id="continue-status">
                {hasSave ? 'Cargar la partida guardada más reciente' : 'No hay una partida guardada'}
              </p>
            </div>

            <button
              ref={(element) => { buttonRefs.current[1] = element }}
              className={`menu-option${selectedIndex === 1 ? ' is-selected' : ''}`}
              type="button"
              onFocus={() => setSelectedIndex(1)}
              onClick={() => chooseOption(1)}
            >
              <span className="option-caret" aria-hidden="true" />
              <span className="option-label">NUEVA PARTIDA</span>
              <span className="option-mark" aria-hidden="true">↵</span>
            </button>

            <button
              ref={(element) => { buttonRefs.current[2] = element }}
              className={`menu-option${selectedIndex === 2 ? ' is-selected' : ''}`}
              type="button"
              onFocus={() => setSelectedIndex(2)}
              onClick={() => chooseOption(2)}
            >
              <span className="option-caret" aria-hidden="true" />
              <span className="option-label">AJUSTES</span>
              <span className="option-mark" aria-hidden="true">+</span>
            </button>

            <button
              ref={(element) => { buttonRefs.current[3] = element }}
              className={`menu-option${selectedIndex === 3 ? ' is-selected' : ''}`}
              type="button"
              onFocus={() => setSelectedIndex(3)}
              onClick={() => chooseOption(3)}
            >
              <span className="option-caret" aria-hidden="true" />
              <span className="option-label">CRÉDITOS</span>
              <span className="option-mark" aria-hidden="true">+</span>
            </button>
          </nav>

          <p className="menu-controls">↑ ↓ NAVEGAR <span /> ENTER SELECCIONAR</p>
        </div>
      </section>

      <footer className="menu-footer">
        <span>AZÚCAR VIAJERA <i /> UN VIAJE LLENO DE SABORES</span>
        <span>VERSIÓN 0.0.0 <i /> CAP. 01</span>
      </footer>

      {activePanel && (
        <div
          className="menu-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActivePanel(null)
          }}
        >
          <section
            className={`menu-dialog${activePanel === 'credits' ? ' is-credits' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
          >
            <button
              ref={closeButtonRef}
              className="dialog-close"
              type="button"
              aria-label="Cerrar panel"
              onClick={() => setActivePanel(null)}
            >
              ×
            </button>
            {activePanel === 'new-game' ? (
              <NewGamePanel
                title={newGameTitle}
                saves={saves}
                onTitleChange={setNewGameTitle}
                onCancel={() => setActivePanel(null)}
                onConfirm={() => {
                  if (isLeaving) return
                  setIsLeaving(true)
                  setActivePanel(null)
                  transitionTimer.current = setTimeout(
                    () => onNewGame(newGameTitle.trim() || `Partida ${Date.now()}`),
                    380,
                  )
                }}
              />
            ) : activePanel === 'continue' ? (
              <ContinuePanel
                saves={saves}
                onCancel={() => setActivePanel(null)}
                onSelect={(slotId) => {
                  if (isLeaving) return
                  setIsLeaving(true)
                  setActivePanel(null)
                  transitionTimer.current = setTimeout(() => onContinue(slotId), 380)
                }}
              />
            ) : activePanel === 'settings' ? (
              <SettingsPanel />
            ) : (
              <CreditsPanel onBackToMenu={() => setActivePanel(null)} />
            )}
          </section>
        </div>
      )}
    </main>
  )
}

function NewGamePanel({ title, saves, onTitleChange, onCancel, onConfirm }) {
  return (
    <>
      <p className="dialog-kicker">UN NUEVO CAPÍTULO</p>
      <h2 id="dialog-title">Crear otra partida</h2>
      <p className="dialog-description">
        Tus partidas guardadas se conservarán. Esta aventura tendrá una ranura independiente y no reemplazará ninguna anterior.
      </p>
      {saves.length > 0 && (
        <div className="existing-save-list">
          <span>PARTIDAS QUE SE CONSERVARÁN</span>
          {saves.map((save) => <p key={save.id}>{save.title}</p>)}
        </div>
      )}
      <label className="new-save-label" htmlFor="new-save-title">Nombre de la partida</label>
      <input
        id="new-save-title"
        className="new-save-input"
        value={title}
        maxLength={40}
        placeholder="Un nuevo viaje"
        onChange={(event) => onTitleChange(event.target.value)}
      />
      <div className="new-save-actions">
        <button type="button" className="new-save-cancel" onClick={onCancel}>VOLVER</button>
        <button type="button" className="new-save-confirm" onClick={onConfirm}>CREAR PARTIDA</button>
      </div>
    </>
  )
}

function ContinuePanel({ saves, onCancel, onSelect }) {
  return (
    <>
      <p className="dialog-kicker">EL VIAJE CONTINÚA</p>
      <h2 id="dialog-title">Elige una partida</h2>
      <p className="dialog-description">Cada ranura conserva su propio inventario, amistades y progreso.</p>
      <div className="continue-save-list">
        {saves.map((save) => (
          <button type="button" className="continue-save-option" key={save.id} onClick={() => onSelect(save.id)}>
            <span className="continue-save-mark" aria-hidden="true">✦</span>
            <span><strong>{save.title}</strong><small>Actualizada {new Date(save.updatedAt).toLocaleDateString()}</small></span>
            <i aria-hidden="true">↗</i>
          </button>
        ))}
      </div>
      <div className="new-save-actions">
        <button type="button" className="new-save-cancel" onClick={onCancel}>VOLVER</button>
      </div>
    </>
  )
}

function SettingsPanel() {
  return (
    <>
      <p className="dialog-kicker">UN MOMENTO, VIAJERA</p>
      <h2 id="dialog-title">Ajustes</h2>
      <p className="dialog-description">
        Estas opciones estarán disponibles cuando el viaje tenga audio.
      </p>
      <div className="setting-row">
        <div className="setting-label">
          <label htmlFor="music-volume">Volumen de música</label>
          <span>Audio aún no implementado</span>
        </div>
        <input id="music-volume" type="range" min="0" max="100" value="0" disabled />
      </div>
      <div className="setting-row">
        <div className="setting-label">
          <label htmlFor="effects-volume">Efectos de sonido</label>
          <span>Audio aún no implementado</span>
        </div>
        <input id="effects-volume" type="range" min="0" max="100" value="0" disabled />
      </div>
      <div className="future-setting">
        <span>Opciones adicionales</span>
        <span>Próximamente</span>
      </div>
    </>
  )
}

function CreditsPanel({ onBackToMenu }) {
  return (
    <>
      <h2 id="dialog-title">Créditos</h2>
      <p className="credits-institution">
        Colegio de Estudios Científicos y Tecnológicos del Estado de Sinaloa (CECyTE Sinaloa)
      </p>
      <div className="credits-grid">
        <section className="credits-card credits-card-wide">
          <h3>Asignatura</h3>
          <p>Módulo II: Programación.</p>
        </section>
        <section className="credits-card">
          <h3>Maestro</h3>
          <p>Jacobo Gaxiola Montoya.</p>
        </section>
        <section className="credits-card">
          <h3>Desarrolladora</h3>
          <p>Karyme Tonantzin Arauz Alapizco.</p>
        </section>
        <section className="credits-card">
          <h3>Semestre</h3>
          <p>03</p>
        </section>
        <section className="credits-card">
          <h3>Grupo</h3>
          <p>301</p>
        </section>
      </div>
      <button className="credits-back" type="button" onClick={onBackToMenu}>
        VOLVER AL MENÚ PRINCIPAL
      </button>
    </>
  )
}

export default MainMenu
