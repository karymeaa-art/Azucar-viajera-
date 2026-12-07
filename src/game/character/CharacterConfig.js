export const CHARACTER_OPTIONS = {
  base: [
    { id: 'almond', label: 'Almendra', skin: '#efc29e', shadow: '#c98e70', highlight: '#ffdfbf', blush: '#d88e87' },
    { id: 'honey', label: 'Miel', skin: '#d99b75', shadow: '#ad6d56', highlight: '#f2bd91', blush: '#c97c75' },
    { id: 'cocoa', label: 'Cacao', skin: '#aa7054', shadow: '#7c4c3e', highlight: '#ce9672', blush: '#bd766e' },
    { id: 'rose', label: 'Canela', skin: '#c98769', shadow: '#995b49', highlight: '#e8ab85', blush: '#d27e7b' },
  ],
  hairstyle: [
    { id: 'bob', label: 'Corto' },
    { id: 'waves', label: 'Ondulado' },
    { id: 'long', label: 'Largo' },
    { id: 'bun', label: 'Moño' },
  ],
  hairColor: [
    { id: 'cocoa', label: 'Cacao', color: '#67433a', shadow: '#422d31', highlight: '#a66b51' },
    { id: 'midnight', label: 'Noche', color: '#393344', shadow: '#282536', highlight: '#716078' },
    { id: 'copper', label: 'Cobre', color: '#ad5948', shadow: '#783f3d', highlight: '#e18a5f' },
    { id: 'honey', label: 'Miel', color: '#c28a45', shadow: '#805b3d', highlight: '#f0c271' },
    { id: 'plum', label: 'Ciruela', color: '#74516c', shadow: '#4d3b52', highlight: '#b17b8a' },
  ],
  clothingColor: [
    { id: 'berry', label: 'Frambuesa', color: '#c97582', shadow: '#8f4e62', highlight: '#e7a5a4' },
    { id: 'sage', label: 'Salvia', color: '#829673', shadow: '#596b55', highlight: '#b4bd8d' },
    { id: 'cream', label: 'Vainilla', color: '#e8d5ae', shadow: '#b8a47f', highlight: '#fff0d0' },
    { id: 'ocean', label: 'Bahía', color: '#6796a0', shadow: '#426d77', highlight: '#9dc5c1' },
    { id: 'caramel', label: 'Caramelo', color: '#b77753', shadow: '#80513f', highlight: '#e2a36d' },
  ],
  outfitType: [
    { id: 'overalls', label: 'Jardinero' },
    { id: 'apron', label: 'Delantal' },
    { id: 'pinafore', label: 'Vestido' },
    { id: 'sweater', label: 'Suéter' },
  ],
  accessory: [
    { id: 'none', label: 'Sin accesorio' },
    { id: 'bandana', label: 'Pañuelo' },
    { id: 'flower', label: 'Flor' },
    { id: 'glasses', label: 'Gafas' },
    { id: 'beret', label: 'Boina' },
  ],
}

export const DEFAULT_CHARACTER_CONFIG = Object.freeze({
  base: 'almond',
  hairstyle: 'waves',
  hairColor: 'cocoa',
  clothingColor: 'berry',
  outfitType: 'apron',
  accessory: 'flower',
})

const STORAGE_KEY = 'azucar-viajera.character.v1'

export function normalizeCharacterConfig(value = {}) {
  return Object.fromEntries(
    Object.entries(DEFAULT_CHARACTER_CONFIG).map(([category, fallback]) => {
      const options = CHARACTER_OPTIONS[category]
      const selectedId = value?.[category]
      const option = options.find((item) => item.id === selectedId)
      return [category, option ? option.id : fallback]
    }),
  )
}

export function loadCharacterConfig() {
  let serialized
  try {
    serialized = window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    return {
      config: { ...DEFAULT_CHARACTER_CONFIG },
      error: new Error('No se pudo acceder al almacenamiento local.', { cause: error }),
    }
  }

  if (!serialized) {
    return { config: { ...DEFAULT_CHARACTER_CONFIG }, error: null }
  }

  try {
    return {
      config: normalizeCharacterConfig(JSON.parse(serialized)),
      error: null,
    }
  } catch (error) {
    return {
      config: { ...DEFAULT_CHARACTER_CONFIG },
      error: new Error('No se pudo leer la apariencia guardada.', { cause: error }),
    }
  }
}

export function saveCharacterConfig(value) {
  const config = normalizeCharacterConfig(value)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  return config
}
