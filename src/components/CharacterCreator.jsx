import { useEffect, useRef, useState } from 'react'
import {
  CHARACTER_OPTIONS,
  loadCharacterConfig,
  saveCharacterConfig,
} from '../game/character/CharacterConfig.js'
import { createCharacterPreviewDataUrl } from '../game/character/CharacterSprites.js'
import './CharacterCreator.css'

const CATEGORIES = [
  { key: 'base', title: 'Personaje base' },
  { key: 'hairstyle', title: 'Peinado' },
  { key: 'hairColor', title: 'Color de cabello' },
  { key: 'clothingColor', title: 'Color de ropa' },
  { key: 'outfitType', title: 'Tipo de atuendo' },
  { key: 'accessory', title: 'Accesorios' },
]

function CharacterCreator({ onBack, onConfirm, onTransitionComplete }) {
  const [savedAppearance] = useState(loadCharacterConfig)
  const [character, setCharacter] = useState(savedAppearance.config)
  const [errorMessage, setErrorMessage] = useState(
    savedAppearance.error?.message ?? '',
  )
  const [isLeaving, setIsLeaving] = useState(false)
  const transitionTimer = useRef(null)

  useEffect(() => () => clearTimeout(transitionTimer.current), [])

  const updateCharacter = (category, value) => {
    setCharacter((current) => ({ ...current, [category]: value }))
  }

  const randomize = () => {
    const randomized = Object.fromEntries(
      Object.entries(CHARACTER_OPTIONS).map(([category, options]) => {
        const index = Math.floor(Math.random() * options.length)
        return [category, options[index].id]
      }),
    )
    setCharacter(randomized)
  }

  const returnToMenu = () => {
    if (isLeaving) return
    setIsLeaving(true)
    transitionTimer.current = setTimeout(onBack, 260)
  }

  const confirmCharacter = () => {
    if (isLeaving) return

    let savedCharacter
    try {
      savedCharacter = saveCharacterConfig(character)
    } catch (error) {
      console.error('No se pudo guardar la apariencia del personaje.', error)
      setErrorMessage('No se pudo guardar la apariencia. Revisa el almacenamiento del navegador.')
      return
    }

    if (!onConfirm(savedCharacter)) {
      setErrorMessage('No se pudo iniciar el mundo. Inténtalo de nuevo.')
      return
    }

    setErrorMessage('')
    setIsLeaving(true)
    transitionTimer.current = setTimeout(onTransitionComplete, 380)
  }

  return (
    <main className={`character-creator${isLeaving ? ' is-leaving' : ''}`}>
      <header className="creator-header">
        <button className="creator-back" type="button" onClick={returnToMenu}>
          <span aria-hidden="true">←</span> VOLVER AL MENÚ
        </button>
        <div className="creator-heading">
          <p>UN NUEVO COMIENZO · PASO 01</p>
          <h1>Tu viajera, a tu manera</h1>
          <span>Elige quién emprenderá este viaje junto al mar.</span>
        </div>
        <span className="creator-chapter">BAHÍA DE LOS SUEÑOS</span>
      </header>

      <div className="creator-layout">
        <aside className="creator-preview-panel" aria-label="Vista previa del personaje">
          <div className="creator-preview-backdrop">
            <span className="preview-sun" aria-hidden="true" />
            <span className="preview-cloud preview-cloud-one" aria-hidden="true" />
            <span className="preview-cloud preview-cloud-two" aria-hidden="true" />
            <div className="creator-preview-ground" aria-hidden="true" />
            <img
              className="creator-preview"
              src={createCharacterPreviewDataUrl(character)}
              alt="Vista previa del personaje personalizado"
            />
            <span className="preview-flower preview-flower-one" aria-hidden="true">✿</span>
            <span className="preview-flower preview-flower-two" aria-hidden="true">✿</span>
          </div>
          <div className="creator-preview-caption">
            <span>LISTA PARA EL CAMINO</span>
            <strong>Azúcar Viajera</strong>
            <p>Tu apariencia se conservará en esta partida.</p>
          </div>
        </aside>

        <section className="creator-options" aria-label="Opciones de personalización">
          {CATEGORIES.map(({ key, title }) => (
            <OptionGroup
              key={key}
              category={key}
              title={title}
              options={CHARACTER_OPTIONS[key]}
              config={character}
              selected={character[key]}
              onChange={(value) => updateCharacter(key, value)}
            />
          ))}
        </section>
      </div>

      <footer className="creator-actions">
        <p className="creator-save-note">La apariencia se guarda en este dispositivo.</p>
        {errorMessage && <p className="creator-error" role="alert">{errorMessage}</p>}
        <div className="creator-action-buttons">
          <button className="creator-random" type="button" onClick={randomize} disabled={isLeaving}>
            <span aria-hidden="true">✧</span> ALEATORIO
          </button>
          <button
            className="creator-confirm"
            type="button"
            onClick={confirmCharacter}
            disabled={isLeaving}
          >
            CONFIRMAR PERSONAJE <span aria-hidden="true">→</span>
          </button>
        </div>
      </footer>
    </main>
  )
}

function OptionGroup({ category, title, options, config, selected, onChange }) {
  const buttonRefs = useRef([])

  const navigateOptions = (event, index) => {
    const direction = ['ArrowRight', 'ArrowDown'].includes(event.key)
      ? 1
      : ['ArrowLeft', 'ArrowUp'].includes(event.key)
        ? -1
        : 0

    if (direction === 0) return

    event.preventDefault()
    const nextIndex = (index + direction + options.length) % options.length
    buttonRefs.current[nextIndex]?.focus()
    onChange(options[nextIndex].id)
  }

  return (
    <fieldset className="creator-option-group">
      <legend>{title}</legend>
      <div className="creator-option-grid" role="radiogroup" aria-label={title}>
        {options.map((item, index) => {
          const optionConfig = { ...config, [category]: item.id }
          const swatch = item.color ?? item.skin
          const isSelected = selected === item.id

          return (
            <button
              key={item.id}
              ref={(element) => { buttonRefs.current[index] = element }}
              className={`creator-option${isSelected ? ' is-selected' : ''}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={item.label}
              onClick={() => onChange(item.id)}
              onKeyDown={(event) => navigateOptions(event, index)}
            >
              <span className="creator-option-art">
                <img src={createCharacterPreviewDataUrl(optionConfig)} alt="" />
                {swatch && <i style={{ backgroundColor: swatch }} aria-hidden="true" />}
              </span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default CharacterCreator
