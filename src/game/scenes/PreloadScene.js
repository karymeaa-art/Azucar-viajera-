import Phaser from 'phaser'
import { DEFAULT_CHARACTER_CONFIG, normalizeCharacterConfig } from '../character/CharacterConfig.js'
import {
  CHARACTER_FRAME_SIZE,
  createCharacterSpritesheetDataUrl,
} from '../character/CharacterSprites.js'

function drawWorld(context, width, height) {
  const random = (() => {
    let seed = 41
    return () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
  })()

  context.fillStyle = '#9dbb8b'
  context.fillRect(0, 0, width, height)

  for (let i = 0; i < 1600; i += 1) {
    const x = Math.floor(random() * width)
    const y = Math.floor(random() * 178)
    context.fillStyle = random() > 0.53 ? '#aac592' : '#8fae80'
    context.fillRect(x, y, random() > 0.8 ? 3 : 2, 1)
  }

  context.fillStyle = '#dac99d'
  context.beginPath()
  context.moveTo(0, 142)
  context.bezierCurveTo(76, 128, 112, 149, 183, 142)
  context.bezierCurveTo(261, 135, 312, 153, 380, 137)
  context.bezierCurveTo(425, 126, 452, 140, width, 134)
  context.lineTo(width, 216)
  context.bezierCurveTo(400, 207, 337, 220, 268, 210)
  context.bezierCurveTo(190, 201, 114, 221, 0, 207)
  context.closePath()
  context.fill()

  context.strokeStyle = '#e9d8ae'
  context.lineWidth = 3
  context.beginPath()
  context.moveTo(0, 151)
  context.bezierCurveTo(78, 137, 118, 158, 184, 151)
  context.bezierCurveTo(261, 144, 312, 162, 380, 146)
  context.bezierCurveTo(428, 135, 457, 149, width, 143)
  context.stroke()

  context.fillStyle = '#81cbd0'
  context.beginPath()
  context.moveTo(0, 202)
  context.bezierCurveTo(78, 191, 131, 210, 204, 201)
  context.bezierCurveTo(285, 192, 346, 211, 414, 197)
  context.bezierCurveTo(446, 190, 466, 194, width, 190)
  context.lineTo(width, height)
  context.lineTo(0, height)
  context.closePath()
  context.fill()

  context.fillStyle = '#9ddade'
  context.beginPath()
  context.moveTo(0, 210)
  context.bezierCurveTo(83, 199, 133, 218, 210, 209)
  context.bezierCurveTo(291, 200, 348, 219, 414, 205)
  context.bezierCurveTo(449, 198, 470, 201, width, 198)
  context.lineTo(width, 204)
  context.bezierCurveTo(469, 207, 447, 204, 414, 211)
  context.bezierCurveTo(346, 225, 286, 206, 210, 215)
  context.bezierCurveTo(130, 224, 81, 205, 0, 216)
  context.closePath()
  context.fill()

  for (let i = 0; i < 43; i += 1) {
    const x = Math.floor(random() * width)
    const y = 221 + Math.floor(random() * 46)
    context.fillStyle = random() > 0.5 ? '#91d6d9' : '#73bdc5'
    context.fillRect(x, y, 2 + Math.floor(random() * 8), 1)
  }

  for (let i = 0; i < 17; i += 1) {
    const x = 14 + Math.floor(random() * (width - 28))
    const y = 153 + Math.floor(random() * 53)
    context.fillStyle = random() > 0.5 ? '#c3b083' : '#e8d7af'
    context.fillRect(x, y, 2, 1)
    context.fillRect(x + 1, y - 1, 2, 1)
  }

  context.fillStyle = '#c99c68'
  context.beginPath()
  context.moveTo(368, 0)
  context.bezierCurveTo(377, 40, 337, 69, 319, 97)
  context.bezierCurveTo(306, 118, 292, 132, 260, 151)
  context.lineTo(247, 143)
  context.bezierCurveTo(279, 122, 294, 108, 307, 90)
  context.bezierCurveTo(326, 64, 361, 39, 353, 0)
  context.closePath()
  context.fill()
  context.strokeStyle = '#e1ba7e'
  context.lineWidth = 2
  context.stroke()

  drawTree(context, 50, 58, 1)
  drawTree(context, 103, 91, 0.78)
  drawTree(context, 430, 53, 1.05)
  drawTree(context, 461, 111, 0.75)
  drawTree(context, 31, 120, 0.63)
  drawTree(context, 390, 105, 0.7)

  for (let i = 0; i < 34; i += 1) {
    const x = 12 + Math.floor(random() * (width - 24))
    const y = 17 + Math.floor(random() * 122)
    const nearPath = x > 235 && x < 385 && y < 145
    if (!nearPath && (i < 19 || random() > 0.45)) drawFlower(context, x, y, random() > 0.5 ? '#f5e4d4' : '#f3a5a1')
  }

  drawBush(context, 160, 117)
  drawBush(context, 414, 132)
  drawShell(context, 82, 178)
  drawShell(context, 363, 187)
  drawBoat(context, 382, 239)
  drawCloud(context, 220, 24)
  drawCloud(context, 281, 15)
}

function drawTree(context, x, y, scale) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.fillStyle = 'rgba(77, 95, 64, .28)'
  context.fillRect(-12, 9, 28, 12)
  context.fillStyle = '#795e4b'
  context.fillRect(-2, 0, 8, 18)
  context.fillStyle = '#527e68'
  context.fillRect(-13, -7, 24, 21)
  context.fillRect(-8, -13, 19, 18)
  context.fillStyle = '#739777'
  context.fillRect(-10, -10, 15, 12)
  context.fillRect(1, -6, 9, 11)
  context.fillStyle = '#90ad7c'
  context.fillRect(-5, -12, 7, 6)
  context.restore()
}

function drawFlower(context, x, y, color) {
  context.fillStyle = '#4f8064'
  context.fillRect(x, y + 2, 2, 5)
  context.fillStyle = color
  context.fillRect(x - 2, y, 2, 2)
  context.fillRect(x + 2, y, 2, 2)
  context.fillRect(x, y - 2, 2, 2)
  context.fillRect(x, y + 2, 2, 2)
  context.fillStyle = '#e5c777'
  context.fillRect(x, y, 2, 2)
}

function drawBush(context, x, y) {
  context.fillStyle = '#72936f'
  context.fillRect(x, y + 3, 21, 8)
  context.fillRect(x + 3, y, 16, 11)
  context.fillStyle = '#96ae7c'
  context.fillRect(x + 3, y + 1, 8, 5)
  context.fillStyle = '#c98983'
  context.fillRect(x + 13, y + 4, 2, 2)
  context.fillRect(x + 7, y + 7, 2, 2)
}

function drawShell(context, x, y) {
  context.fillStyle = '#f2e3c9'
  context.fillRect(x, y, 5, 3)
  context.fillStyle = '#d7bda0'
  context.fillRect(x + 1, y - 1, 3, 1)
  context.fillRect(x + 2, y + 3, 1, 1)
}

function drawBoat(context, x, y) {
  context.fillStyle = 'rgba(70, 107, 111, .22)'
  context.fillRect(x - 3, y + 7, 31, 3)
  context.fillStyle = '#9c6f5c'
  context.beginPath()
  context.moveTo(x, y)
  context.lineTo(x + 29, y + 3)
  context.lineTo(x + 23, y + 10)
  context.lineTo(x + 6, y + 8)
  context.closePath()
  context.fill()
  context.fillStyle = '#f4e3c4'
  context.fillRect(x + 11, y - 5, 2, 14)
  context.fillStyle = '#f8ead2'
  context.beginPath()
  context.moveTo(x + 10, y - 4)
  context.lineTo(x + 10, y + 2)
  context.lineTo(x + 3, y + 2)
  context.closePath()
  context.fill()
  context.fillStyle = '#e9b5a6'
  context.beginPath()
  context.moveTo(x + 14, y - 2)
  context.lineTo(x + 14, y + 4)
  context.lineTo(x + 22, y + 4)
  context.closePath()
  context.fill()
}

function drawCloud(context, x, y) {
  context.fillStyle = 'rgba(255, 242, 219, .38)'
  context.fillRect(x, y, 15, 2)
  context.fillRect(x + 3, y - 2, 8, 2)
  context.fillRect(x + 7, y - 4, 5, 2)
}

function drawFoodTruck(context) {
  context.fillStyle = 'rgba(80, 68, 61, .28)'
  context.fillRect(9, 45, 54, 6)
  context.fillStyle = '#584b4a'
  context.fillRect(12, 39, 11, 12)
  context.fillRect(49, 39, 11, 12)
  context.fillStyle = '#e2c7a6'
  context.fillRect(13, 41, 8, 8)
  context.fillRect(51, 41, 8, 8)
  context.fillStyle = '#ce8390'
  context.fillRect(7, 16, 57, 28)
  context.fillStyle = '#f7e9d2'
  context.fillRect(10, 18, 51, 5)
  context.fillRect(10, 36, 51, 6)
  context.fillStyle = '#f2d8be'
  context.fillRect(13, 22, 43, 13)
  context.fillStyle = '#b9707d'
  context.fillRect(15, 24, 39, 8)
  context.fillStyle = '#f6e8d1'
  context.fillRect(18, 25, 16, 6)
  context.fillStyle = '#add0cc'
  context.fillRect(20, 26, 12, 4)
  context.fillStyle = '#f6e8d1'
  context.fillRect(37, 25, 13, 6)
  context.fillStyle = '#9bc4c6'
  context.fillRect(39, 26, 9, 4)
  context.fillStyle = '#f5e6cf'
  context.fillRect(19, 7, 34, 10)
  context.fillStyle = '#d28a98'
  context.fillRect(19, 11, 34, 2)
  context.fillRect(19, 16, 34, 2)
  context.fillStyle = '#f3e5ce'
  context.fillRect(23, 3, 27, 5)
  context.fillStyle = '#d88691'
  context.fillRect(26, 4, 2, 3)
  context.fillRect(34, 4, 2, 3)
  context.fillRect(42, 4, 2, 3)
  context.fillStyle = '#a64e5f'
  context.fillRect(54, 27, 3, 3)
  context.fillRect(57, 30, 3, 3)
  context.fillStyle = '#718d68'
  context.fillRect(55, 25, 2, 2)
  context.fillRect(60, 28, 2, 2)
  context.fillStyle = '#a64e5f'
  context.fillRect(14, 33, 3, 3)
  context.fillStyle = '#718d68'
  context.fillRect(15, 31, 2, 2)
  context.fillStyle = '#f8ebd5'
  context.font = 'bold 4px sans-serif'
  context.textAlign = 'center'
  context.fillText('AZÚCAR VIAJERA', 36, 20)
  context.fillStyle = '#f2d9bf'
  context.fillRect(23, 44, 23, 2)
  context.fillStyle = '#8d5f55'
  context.fillRect(14, 18, 3, 2)
  context.fillRect(55, 18, 3, 2)
}

function drawRock(context) {
  context.fillStyle = 'rgba(77, 89, 73, .24)'
  context.fillRect(3, 11, 19, 4)
  context.fillStyle = '#8d8a76'
  context.fillRect(3, 7, 17, 5)
  context.fillRect(6, 4, 12, 4)
  context.fillRect(9, 2, 6, 4)
  context.fillStyle = '#b2a78d'
  context.fillRect(7, 5, 6, 3)
  context.fillRect(5, 8, 8, 2)
  context.fillStyle = '#c9baa0'
  context.fillRect(10, 4, 3, 2)
}

function drawCottage(context) {
  context.fillStyle = 'rgba(76, 80, 63, .22)'
  context.fillRect(6, 46, 56, 9)
  context.fillStyle = '#d8c6a6'
  context.fillRect(12, 23, 42, 30)
  context.fillStyle = '#f2e3c9'
  context.fillRect(16, 26, 34, 24)
  context.fillStyle = '#ab7167'
  context.fillRect(7, 20, 50, 8)
  context.fillRect(12, 14, 40, 8)
  context.fillRect(18, 9, 27, 8)
  context.fillRect(24, 5, 16, 7)
  context.fillStyle = '#c88a79'
  context.fillRect(12, 19, 38, 4)
  context.fillRect(19, 13, 25, 4)
  context.fillRect(25, 8, 15, 3)
  context.fillStyle = '#e0b29a'
  context.fillRect(14, 24, 5, 24)
  context.fillRect(47, 24, 5, 24)
  context.fillStyle = '#85a9a6'
  context.fillRect(19, 31, 9, 9)
  context.fillRect(38, 31, 9, 9)
  context.fillStyle = '#f1dfbf'
  context.fillRect(22, 31, 2, 9)
  context.fillRect(19, 34, 9, 2)
  context.fillRect(41, 31, 2, 9)
  context.fillRect(38, 34, 9, 2)
  context.fillStyle = '#8e6155'
  context.fillRect(30, 39, 9, 14)
  context.fillStyle = '#d4a36f'
  context.fillRect(36, 45, 1, 2)
  context.fillStyle = '#f4e3c8'
  context.fillRect(4, 13, 5, 11)
  context.fillStyle = '#8b6656'
  context.fillRect(3, 11, 7, 3)
  context.fillStyle = '#7b966f'
  context.fillRect(11, 50, 8, 3)
  context.fillRect(45, 50, 8, 3)
  context.fillStyle = '#d98691'
  context.fillRect(8, 51, 2, 2)
  context.fillRect(55, 50, 2, 2)
}

function drawBushProp(context) {
  context.fillStyle = 'rgba(65, 87, 62, .2)'
  context.fillRect(3, 14, 28, 4)
  context.fillStyle = '#668769'
  context.fillRect(2, 8, 27, 7)
  context.fillRect(6, 4, 20, 9)
  context.fillRect(11, 1, 12, 7)
  context.fillStyle = '#88a57b'
  context.fillRect(7, 5, 9, 5)
  context.fillRect(17, 3, 7, 5)
  context.fillStyle = '#c88883'
  context.fillRect(17, 8, 2, 2)
  context.fillRect(24, 10, 2, 2)
}

function drawFlowerProp(context) {
  context.fillStyle = '#638867'
  context.fillRect(5, 7, 2, 5)
  context.fillRect(3, 9, 2, 2)
  context.fillStyle = '#f3d9cf'
  context.fillRect(3, 4, 3, 3)
  context.fillRect(7, 4, 3, 3)
  context.fillRect(5, 2, 3, 3)
  context.fillRect(5, 7, 3, 3)
  context.fillStyle = '#e3b95f'
  context.fillRect(5, 5, 3, 3)
}

function drawBerryPatch(context, berryColor = '#ce6c73') {
  context.fillStyle = 'rgba(57, 78, 56, .26)'
  context.fillRect(7, 45, 54, 6)
  context.fillStyle = '#587b58'
  context.fillRect(9, 24, 18, 19)
  context.fillRect(28, 17, 22, 27)
  context.fillRect(46, 26, 13, 17)
  context.fillStyle = '#78996b'
  context.fillRect(4, 29, 17, 11)
  context.fillRect(23, 22, 19, 13)
  context.fillRect(42, 30, 18, 10)
  context.fillStyle = '#9eb17b'
  context.fillRect(13, 25, 4, 7)
  context.fillRect(32, 20, 5, 8)
  context.fillRect(48, 28, 5, 6)
  context.fillStyle = berryColor
  context.fillRect(15, 35, 8, 9)
  context.fillRect(34, 34, 9, 10)
  context.fillRect(49, 37, 7, 7)
  context.fillStyle = '#f1d29a'
  context.fillRect(18, 38, 2, 2)
  context.fillRect(37, 38, 2, 2)
  context.fillRect(51, 39, 2, 2)
  context.fillStyle = '#5e7d57'
  context.fillRect(17, 32, 4, 3)
  context.fillRect(36, 31, 5, 3)
  context.fillRect(50, 34, 5, 3)
}

function drawGatheringHerbs(context) {
  context.fillStyle = 'rgba(57, 78, 56, .22)'
  context.fillRect(7, 46, 52, 5)
  context.fillStyle = '#63865e'
  context.fillRect(30, 22, 4, 25)
  context.fillRect(17, 30, 4, 16)
  context.fillRect(45, 27, 4, 19)
  context.fillStyle = '#89a875'
  context.fillRect(22, 29, 13, 6)
  context.fillRect(12, 35, 13, 6)
  context.fillRect(35, 25, 14, 6)
  context.fillRect(28, 36, 14, 6)
  context.fillStyle = '#c9d39b'
  context.fillRect(23, 30, 7, 2)
  context.fillRect(13, 36, 7, 2)
  context.fillRect(38, 26, 7, 2)
}

function drawFlowerPatch(context) {
  drawGatheringHerbs(context)
  const blossoms = [
    { x: 15, y: 20, color: '#e7b5b3' },
    { x: 32, y: 12, color: '#f1d7bc' },
    { x: 49, y: 18, color: '#d9b8d2' },
  ]
  blossoms.forEach(({ x, y, color }) => {
    context.fillStyle = color
    context.fillRect(x - 4, y, 4, 4)
    context.fillRect(x + 4, y, 4, 4)
    context.fillRect(x, y - 4, 4, 4)
    context.fillRect(x, y + 4, 4, 4)
    context.fillStyle = '#e4bd6d'
    context.fillRect(x, y, 4, 4)
  })
}

function drawAppleTree(context) {
  context.fillStyle = 'rgba(60, 68, 51, .28)'
  context.fillRect(11, 70, 56, 8)
  context.fillStyle = '#795441'
  context.fillRect(34, 39, 14, 34)
  context.fillStyle = '#9b6b4c'
  context.fillRect(38, 36, 6, 34)
  context.fillStyle = '#557454'
  context.fillRect(9, 25, 28, 24)
  context.fillRect(22, 10, 32, 30)
  context.fillRect(42, 22, 28, 25)
  context.fillStyle = '#789263'
  context.fillRect(15, 19, 20, 17)
  context.fillRect(31, 8, 17, 19)
  context.fillRect(48, 19, 17, 16)
  context.fillStyle = '#cf7062'
  context.fillRect(21, 33, 8, 9)
  context.fillRect(43, 26, 9, 10)
  context.fillRect(55, 37, 8, 9)
  context.fillStyle = '#f2d189'
  context.fillRect(22, 35, 2, 3)
  context.fillRect(45, 28, 2, 3)
  context.fillRect(57, 39, 2, 3)
  context.fillStyle = '#d6d49b'
  context.fillRect(17, 21, 7, 3)
  context.fillRect(37, 12, 7, 3)
  context.fillRect(52, 23, 7, 3)
}

function drawLemonBush(context) {
  drawBerryPatch(context, '#e5c65e')
  context.fillStyle = '#e5c65e'
  context.fillRect(16, 33, 9, 7)
  context.fillRect(35, 31, 10, 8)
  context.fillRect(49, 35, 8, 7)
  context.fillStyle = '#f7e5a1'
  context.fillRect(18, 34, 3, 2)
  context.fillRect(38, 32, 3, 2)
  context.fillRect(51, 36, 3, 2)
}

function drawShells(context) {
  context.fillStyle = 'rgba(63, 83, 75, .24)'
  context.fillRect(6, 31, 57, 6)
  context.fillStyle = '#e8d5b6'
  context.fillRect(10, 20, 17, 12)
  context.fillRect(31, 15, 19, 17)
  context.fillRect(48, 23, 14, 10)
  context.fillStyle = '#bf9a82'
  context.fillRect(14, 27, 10, 4)
  context.fillRect(35, 26, 11, 5)
  context.fillRect(51, 29, 8, 3)
  context.fillStyle = '#f5e8d0'
  context.fillRect(13, 21, 7, 3)
  context.fillRect(35, 17, 9, 3)
  context.fillRect(51, 24, 6, 2)
  context.fillStyle = '#d8b484'
  context.fillRect(17, 23, 2, 8)
  context.fillRect(39, 18, 2, 12)
  context.fillRect(54, 25, 2, 7)
}

function drawMarketStall(context) {
  context.fillStyle = 'rgba(66, 66, 54, .24)'
  context.fillRect(8, 54, 72, 7)
  context.fillStyle = '#775441'
  context.fillRect(14, 26, 5, 29)
  context.fillRect(68, 26, 5, 29)
  context.fillRect(10, 21, 67, 8)
  context.fillStyle = '#d38384'
  context.fillRect(10, 12, 67, 12)
  context.fillRect(15, 23, 12, 6)
  context.fillRect(39, 23, 12, 6)
  context.fillRect(64, 23, 11, 6)
  context.fillStyle = '#f7e6c6'
  context.fillRect(27, 13, 12, 16)
  context.fillRect(51, 13, 13, 16)
  context.fillStyle = '#b37b57'
  context.fillRect(18, 35, 50, 17)
  context.fillStyle = '#e1bd83'
  context.fillRect(22, 38, 42, 11)
  context.fillStyle = '#78916a'
  context.fillRect(25, 40, 8, 7)
  context.fillRect(36, 38, 8, 9)
  context.fillStyle = '#d9796d'
  context.fillRect(48, 40, 8, 7)
  context.fillStyle = '#e9c96f'
  context.fillRect(57, 41, 5, 6)
}

function createGatheringTextures(scene) {
  const textures = [
    ['gather-strawberry-patch', 68, 54, drawBerryPatch],
    ['gather-wild-berry', 68, 54, (context) => drawBerryPatch(context, '#8e7192')],
    ['gather-herbs', 68, 54, drawGatheringHerbs],
    ['gather-flower-patch', 68, 54, drawFlowerPatch],
    ['gather-apple-tree', 80, 84, drawAppleTree],
    ['gather-lemon-bush', 68, 54, drawLemonBush],
    ['gather-shells', 68, 40, drawShells],
    ['gather-market-stall', 88, 66, drawMarketStall],
  ]

  textures.forEach(([key, width, height, draw]) => {
    if (scene.textures.exists(key)) scene.textures.remove(key)
    const texture = scene.textures.createCanvas(key, width, height)
    const context = texture.getContext()
    context.imageSmoothingEnabled = false
    draw(context)
    texture.refresh()
  })
}

function drawGuest(context, palette) {
  context.fillStyle = 'rgba(77, 65, 58, .22)'
  context.fillRect(5, 36, 22, 3)
  context.fillStyle = '#5a4741'
  context.fillRect(8, 32, 6, 6)
  context.fillRect(19, 32, 6, 6)
  context.fillStyle = '#f2dfc4'
  context.fillRect(7, 36, 8, 2)
  context.fillRect(18, 36, 8, 2)
  context.fillStyle = palette.clothesShadow
  context.fillRect(6, 20, 20, 15)
  context.fillRect(3, 23, 6, 12)
  context.fillRect(23, 23, 6, 12)
  context.fillStyle = palette.clothes
  context.fillRect(8, 19, 16, 15)
  context.fillRect(4, 23, 4, 10)
  context.fillRect(24, 23, 4, 10)
  context.fillStyle = palette.clothesLight
  context.fillRect(10, 21, 3, 10)
  context.fillRect(16, 20, 2, 12)
  context.fillStyle = palette.skinShadow
  context.fillRect(10, 7, 13, 14)
  context.fillRect(7, 11, 4, 8)
  context.fillRect(22, 11, 4, 8)
  context.fillStyle = palette.skin
  context.fillRect(10, 7, 12, 13)
  context.fillRect(8, 11, 3, 6)
  context.fillRect(22, 11, 3, 6)
  context.fillStyle = palette.hair
  context.fillRect(8, 6, 4, 8)
  context.fillRect(10, 3, 12, 5)
  context.fillRect(20, 6, 5, 8)
  context.fillStyle = palette.hairLight
  context.fillRect(12, 4, 6, 2)
  context.fillStyle = '#51413d'
  context.fillRect(12, 12, 2, 2)
  context.fillRect(19, 12, 2, 2)
  context.fillStyle = '#f7e9d2'
  context.fillRect(13, 12, 1, 1)
  context.fillRect(20, 12, 1, 1)
  context.fillStyle = '#bf7777'
  context.fillRect(15, 17, 4, 1)
}

function createGuestTextures(scene) {
  const guests = [
    {
      key: 'guest-luna',
      palette: {
        skin: '#e9b38e',
        skinShadow: '#bf8067',
        hair: '#65443d',
        hairLight: '#a46c52',
        clothes: '#bf7581',
        clothesLight: '#e5a5a1',
        clothesShadow: '#8f5561',
      },
    },
    {
      key: 'guest-mateo',
      palette: {
        skin: '#c98968',
        skinShadow: '#985e4d',
        hair: '#383541',
        hairLight: '#625366',
        clothes: '#708d79',
        clothesLight: '#a9b894',
        clothesShadow: '#50695d',
      },
    },
    {
      key: 'guest-ines',
      palette: {
        skin: '#f0c49d',
        skinShadow: '#c78f6c',
        hair: '#9a5945',
        hairLight: '#d4875e',
        clothes: '#7295a0',
        clothesLight: '#a9c8bd',
        clothesShadow: '#4e707d',
      },
    },
    {
      key: 'guest-rosa',
      palette: {
        skin: '#d99b75',
        skinShadow: '#ad6d56',
        hair: '#74516c',
        hairLight: '#b17b8a',
        clothes: '#d18b70',
        clothesLight: '#efc29e',
        clothesShadow: '#995b49',
      },
    },
  ]

  guests.forEach(({ key, palette }) => {
    if (scene.textures.exists(key)) scene.textures.remove(key)
    const texture = scene.textures.createCanvas(key, 32, 40)
    const context = texture.getContext()
    context.imageSmoothingEnabled = false
    drawGuest(context, palette)
    texture.refresh()
  })
}

function drawDecorationTextures(scene) {
  const drawings = [
    ['decor-awning', 48, 34, (context) => {
      context.fillStyle = '#795a49'
      context.fillRect(4, 5, 40, 4)
      context.fillStyle = '#b96f7d'
      context.fillRect(5, 10, 38, 13)
      context.fillStyle = '#f2d9bf'
      context.fillRect(11, 10, 6, 13)
      context.fillRect(25, 10, 6, 13)
      context.fillStyle = '#9b5967'
      context.fillRect(5, 20, 38, 5)
      context.fillStyle = '#d9b48c'
      context.fillRect(8, 24, 3, 8)
      context.fillRect(37, 24, 3, 8)
    }],
    ['decor-lights', 58, 24, (context) => {
      context.strokeStyle = '#8b634b'
      context.lineWidth = 2
      context.beginPath()
      context.moveTo(3, 5)
      context.quadraticCurveTo(29, 21, 55, 5)
      context.stroke()
      ;['#edc56f', '#df8b83', '#f4e3b1', '#91a782', '#edc56f'].forEach((color, index) => {
        const x = 8 + index * 10
        const y = index === 0 || index === 4 ? 8 : 13
        context.fillStyle = color
        context.fillRect(x, y, 5, 7)
        context.fillStyle = 'rgba(255, 238, 174, .3)'
        context.fillRect(x - 2, y - 2, 9, 10)
      })
    }],
    ['decor-planter', 36, 34, (context) => {
      context.fillStyle = '#8b6149'
      context.fillRect(4, 18, 28, 12)
      context.fillStyle = '#b57b5c'
      context.fillRect(2, 15, 32, 5)
      context.fillStyle = '#73916e'
      context.fillRect(7, 7, 4, 11)
      context.fillRect(16, 5, 4, 13)
      context.fillRect(25, 8, 4, 10)
      context.fillStyle = '#d9878e'
      context.fillRect(5, 5, 7, 6)
      context.fillStyle = '#f1d28d'
      context.fillRect(15, 2, 7, 7)
      context.fillStyle = '#e9b3a5'
      context.fillRect(24, 5, 7, 6)
    }],
    ['decor-table', 42, 34, (context) => {
      context.fillStyle = '#76523f'
      context.fillRect(4, 12, 34, 7)
      context.fillStyle = '#bc8a61'
      context.fillRect(6, 9, 30, 7)
      context.fillStyle = '#90664a'
      context.fillRect(9, 18, 4, 14)
      context.fillRect(29, 18, 4, 14)
      context.fillStyle = '#f2dfbd'
      context.fillRect(17, 7, 9, 2)
    }],
    ['decor-chair', 30, 36, (context) => {
      context.fillStyle = '#8a6249'
      context.fillRect(6, 5, 18, 4)
      context.fillRect(6, 8, 4, 13)
      context.fillRect(20, 8, 4, 13)
      context.fillStyle = '#bb8a60'
      context.fillRect(6, 19, 18, 5)
      context.fillRect(8, 24, 3, 10)
      context.fillRect(19, 24, 3, 10)
    }],
    ['decor-sign', 38, 40, (context) => {
      context.fillStyle = '#795b46'
      context.fillRect(17, 18, 4, 20)
      context.fillStyle = '#bc8d63'
      context.fillRect(3, 4, 32, 21)
      context.fillStyle = '#ecd6ae'
      context.fillRect(6, 7, 26, 15)
      context.fillStyle = '#b76f78'
      context.font = 'bold 9px Georgia'
      context.textAlign = 'center'
      context.fillText('AV', 19, 18)
    }],
  ]

  drawings.forEach(([key, width, height, draw]) => {
    if (scene.textures.exists(key)) scene.textures.remove(key)
    const texture = scene.textures.createCanvas(key, width, height)
    const context = texture.getContext()
    context.imageSmoothingEnabled = false
    draw(context)
    texture.refresh()
  })
}

class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene')
  }

  preload() {
    const characterConfig = normalizeCharacterConfig(
      this.registry.get('characterConfig') ?? DEFAULT_CHARACTER_CONFIG,
    )
    if (this.textures.exists('traveler')) this.textures.remove('traveler')
    this.load.spritesheet('traveler', createCharacterSpritesheetDataUrl(characterConfig), {
      frameWidth: CHARACTER_FRAME_SIZE,
      frameHeight: CHARACTER_FRAME_SIZE,
    })
  }

  create() {
    if (this.textures.exists('bay-world')) this.textures.remove('bay-world')
    if (this.textures.exists('food-truck')) this.textures.remove('food-truck')
    if (this.textures.exists('cottage')) this.textures.remove('cottage')
    if (this.textures.exists('shore-rock')) this.textures.remove('shore-rock')
    if (this.textures.exists('salvia-bush')) this.textures.remove('salvia-bush')
    if (this.textures.exists('bay-flower')) this.textures.remove('bay-flower')
    const worldTexture = this.textures.createCanvas('bay-world', 960, 540)
    const worldContext = worldTexture.getContext()
    worldContext.imageSmoothingEnabled = false
    worldContext.scale(2, 2)
    drawWorld(worldContext, 480, 270)
    worldTexture.refresh()

    const truckTexture = this.textures.createCanvas('food-truck', 72, 56)
    drawFoodTruck(truckTexture.getContext())
    truckTexture.refresh()

    const cottageTexture = this.textures.createCanvas('cottage', 68, 60)
    drawCottage(cottageTexture.getContext())
    cottageTexture.refresh()

    const rockTexture = this.textures.createCanvas('shore-rock', 24, 16)
    drawRock(rockTexture.getContext())
    rockTexture.refresh()

    const bushTexture = this.textures.createCanvas('salvia-bush', 34, 20)
    drawBushProp(bushTexture.getContext())
    bushTexture.refresh()

    const flowerTexture = this.textures.createCanvas('bay-flower', 12, 12)
    drawFlowerProp(flowerTexture.getContext())
    flowerTexture.refresh()

    createGatheringTextures(this)
    createGuestTextures(this)
    drawDecorationTextures(this)
    this.scene.start('WorldScene')
  }
}

export default PreloadScene
