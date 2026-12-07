import { CHARACTER_OPTIONS, normalizeCharacterConfig } from './CharacterConfig.js'
import { renderAccessoryLayer } from './layers/AccessoryLayer.js'
import { renderBodyLayer } from './layers/BodyLayer.js'
import { renderFaceLayer } from './layers/FaceLayer.js'
import { renderHairstyleLayer } from './layers/HairstyleLayer.js'
import { renderOutfitLayer } from './layers/OutfitLayer.js'

export const CHARACTER_FRAME_SIZE = 128

const DIRECTIONS = ['down', 'left', 'right', 'up']
const WALK_CYCLE = [0, 1, 2, 3]

function option(category, id) {
  return CHARACTER_OPTIONS[category].find((item) => item.id === id)
}

function svgDefinitions(config) {
  const base = option('base', config.base)
  const hair = option('hairColor', config.hairColor)
  const clothes = option('clothingColor', config.clothingColor)

  return `<defs>
    <linearGradient id="skinGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${base.highlight}"/>
      <stop offset=".48" stop-color="${base.skin}"/>
      <stop offset="1" stop-color="${base.shadow}"/>
    </linearGradient>
    <linearGradient id="hairGradient" x1="0" y1="0" x2=".95" y2="1">
      <stop offset="0" stop-color="${hair.highlight}"/>
      <stop offset=".42" stop-color="${hair.color}"/>
      <stop offset="1" stop-color="${hair.shadow}"/>
    </linearGradient>
    <linearGradient id="hairHighlight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${hair.highlight}" stop-opacity=".88"/>
      <stop offset="1" stop-color="${hair.highlight}" stop-opacity=".08"/>
    </linearGradient>
    <linearGradient id="clothGradient" x1="0" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="${clothes.highlight}"/>
      <stop offset=".46" stop-color="${clothes.color}"/>
      <stop offset="1" stop-color="${clothes.shadow}"/>
    </linearGradient>
    <filter id="softShadow" x="-35%" y="-120%" width="170%" height="340%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
  </defs>`
}

function renderFrame(config, direction, pose) {
  return `<g class="character-frame" shape-rendering="geometricPrecision">
    ${renderHairstyleLayer(config.hairstyle, 'back', direction)}
    ${renderBodyLayer(option('base', config.base), pose)}
    ${renderOutfitLayer(
      config.outfitType,
      option('clothingColor', config.clothingColor),
      direction,
    )}
    ${renderFaceLayer(option('base', config.base), direction)}
    ${renderHairstyleLayer(config.hairstyle, 'front', direction)}
    ${renderAccessoryLayer(config.accessory, direction)}
  </g>`
}

function svgDataUrl(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function createCharacterPreviewDataUrl(value) {
  const config = normalizeCharacterConfig(value)
  const definitions = svgDefinitions(config)
  const frame = renderFrame(config, 'down', 0)
  return svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">${definitions}${frame}</svg>`,
  )
}

export function createCharacterSpritesheetDataUrl(value) {
  const config = normalizeCharacterConfig(value)
  const definitions = svgDefinitions(config)
  const frames = DIRECTIONS.flatMap((direction, row) => WALK_CYCLE.map((pose, column) => (
    `<g transform="translate(${column * CHARACTER_FRAME_SIZE} ${row * CHARACTER_FRAME_SIZE})">${renderFrame(config, direction, pose)}</g>`
  ))).join('')

  return svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${definitions}${frames}</svg>`,
  )
}
