import Phaser from 'phaser'

function drawMountain(context, points, color) {
  context.fillStyle = color
  context.beginPath()
  context.moveTo(points[0][0], points[0][1])
  points.slice(1).forEach(([x, y]) => context.lineTo(x, y))
  context.closePath()
  context.fill()
}

function drawHouse(context, x, y, scale, roofColor, wallColor) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.fillStyle = 'rgba(39, 43, 61, .28)'
  context.fillRect(4, 39, 72, 10)
  context.fillStyle = '#584e61'
  context.fillRect(10, 19, 58, 28)
  context.fillStyle = wallColor
  context.fillRect(14, 22, 50, 23)
  context.fillStyle = roofColor
  context.beginPath()
  context.moveTo(5, 23)
  context.lineTo(13, 19)
  context.lineTo(13, 15)
  context.lineTo(20, 15)
  context.lineTo(20, 10)
  context.lineTo(27, 10)
  context.lineTo(27, 5)
  context.lineTo(48, 5)
  context.lineTo(48, 10)
  context.lineTo(56, 10)
  context.lineTo(56, 15)
  context.lineTo(64, 15)
  context.lineTo(64, 19)
  context.lineTo(72, 23)
  context.lineTo(72, 27)
  context.lineTo(5, 27)
  context.closePath()
  context.fill()
  context.fillStyle = 'rgba(255, 213, 176, .25)'
  context.fillRect(15, 23, 48, 2)
  context.fillStyle = 'rgba(84, 55, 67, .38)'
  context.fillRect(18, 19, 46, 3)
  for (let row = 0; row < 3; row += 1) {
    context.fillStyle = row % 2 === 0 ? 'rgba(77, 52, 70, .32)' : 'rgba(255, 202, 158, .18)'
    context.fillRect(16 + row * 5, 28 + row * 3, 5, 2)
    context.fillRect(53 - row * 4, 28 + row * 3, 5, 2)
  }
  context.fillStyle = '#e6b28f'
  context.fillRect(17, 29, 13, 12)
  context.fillRect(48, 29, 13, 12)
  context.fillStyle = '#f9c986'
  context.fillRect(19, 31, 9, 8)
  context.fillRect(50, 31, 9, 8)
  context.fillStyle = '#c18778'
  context.fillRect(37, 31, 11, 14)
  context.fillStyle = '#f0d7b6'
  context.fillRect(40, 33, 2, 8)
  context.fillStyle = '#d5a77f'
  context.fillRect(44, 37, 2, 2)
  context.fillStyle = '#655767'
  context.fillRect(31, 44, 23, 4)
  context.fillStyle = '#edc0a1'
  context.fillRect(28, 48, 30, 2)
  context.restore()
}

function drawPine(context, x, y, scale, color) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.fillStyle = 'rgba(37, 47, 57, .25)'
  context.fillRect(-10, 18, 26, 7)
  context.fillStyle = '#624f4a'
  context.fillRect(0, 0, 5, 23)
  context.fillStyle = color
  context.fillRect(-10, -5, 25, 8)
  context.fillRect(-7, -12, 20, 8)
  context.fillRect(-4, -18, 14, 8)
  context.fillRect(-1, -24, 8, 8)
  context.fillStyle = 'rgba(202, 203, 150, .35)'
  context.fillRect(-5, -12, 8, 3)
  context.fillRect(-8, -4, 8, 3)
  context.restore()
}

function drawPalm(context, x, y, scale) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.fillStyle = 'rgba(37, 47, 57, .25)'
  context.fillRect(-14, 20, 32, 6)
  context.fillStyle = '#71584f'
  context.fillRect(1, -5, 4, 28)
  context.fillRect(-1, 1, 4, 17)
  context.fillStyle = '#718b72'
  context.fillRect(-12, -9, 15, 3)
  context.fillRect(-9, -15, 14, 3)
  context.fillRect(-4, -19, 15, 3)
  context.fillRect(4, -17, 14, 3)
  context.fillRect(8, -11, 12, 3)
  context.fillStyle = '#9b9e77'
  context.fillRect(-7, -13, 7, 2)
  context.fillRect(6, -16, 7, 2)
  context.restore()
}

function drawLantern(context, x, y) {
  const glow = context.createRadialGradient(x, y - 10, 1, x, y - 10, 27)
  glow.addColorStop(0, 'rgba(255, 199, 130, .34)')
  glow.addColorStop(1, 'rgba(255, 183, 122, 0)')
  context.fillStyle = glow
  context.fillRect(x - 28, y - 38, 56, 56)
  context.fillStyle = '#544d58'
  context.fillRect(x - 2, y - 18, 4, 19)
  context.fillStyle = '#4b4653'
  context.fillRect(x - 5, y - 24, 10, 7)
  context.fillStyle = '#e3b989'
  context.fillRect(x - 3, y - 23, 6, 5)
  context.fillStyle = '#fbd294'
  context.fillRect(x - 1, y - 22, 2, 3)
  context.fillStyle = '#564953'
  context.fillRect(x - 5, y, 10, 2)
}

function drawMenuTruck(context) {
  context.fillStyle = 'rgba(37, 44, 56, .34)'
  context.fillRect(327, 218, 91, 8)
  context.fillStyle = '#403f4d'
  context.fillRect(337, 211, 13, 14)
  context.fillRect(395, 211, 13, 14)
  context.fillStyle = '#d4ba9e'
  context.fillRect(339, 214, 8, 7)
  context.fillRect(397, 214, 8, 7)
  context.fillStyle = '#bf7685'
  context.fillRect(326, 184, 94, 31)
  context.fillStyle = '#f5e5ce'
  context.fillRect(331, 186, 84, 6)
  context.fillRect(331, 207, 84, 6)
  context.fillStyle = '#ead3b6'
  context.fillRect(336, 193, 72, 12)
  context.fillStyle = '#a85f70'
  context.fillRect(339, 194, 66, 9)
  context.fillStyle = '#f4e3c9'
  context.fillRect(345, 195, 22, 7)
  context.fillRect(375, 195, 24, 7)
  context.fillStyle = '#91b8b8'
  context.fillRect(348, 196, 16, 5)
  context.fillRect(378, 196, 18, 5)
  context.fillStyle = '#f2e3c9'
  context.fillRect(345, 174, 53, 10)
  context.fillStyle = '#d28891'
  context.fillRect(345, 178, 53, 2)
  context.fillRect(345, 183, 53, 2)
  context.fillStyle = '#f6e8d1'
  context.fillRect(353, 170, 37, 5)
  context.fillStyle = '#d28891'
  context.fillRect(356, 171, 4, 3)
  context.fillRect(366, 171, 4, 3)
  context.fillRect(376, 171, 4, 3)
  context.fillStyle = '#a94f62'
  context.fillRect(403, 197, 4, 4)
  context.fillRect(408, 201, 4, 4)
  context.fillStyle = '#82936e'
  context.fillRect(405, 194, 3, 3)
  context.fillRect(411, 198, 3, 3)
  context.fillStyle = '#faf0df'
  context.font = 'bold 4px sans-serif'
  context.textAlign = 'center'
  context.fillText('AZÚCAR VIAJERA', 373, 191)
  context.fillStyle = '#6e5050'
  context.fillRect(351, 215, 48, 2)
}

function drawFlowers(context, x, y, color) {
  context.fillStyle = '#789173'
  context.fillRect(x, y + 3, 2, 7)
  context.fillRect(x - 2, y + 6, 2, 2)
  context.fillStyle = color
  context.fillRect(x - 3, y, 3, 3)
  context.fillRect(x + 2, y, 3, 3)
  context.fillRect(x, y - 3, 3, 3)
  context.fillRect(x, y + 3, 3, 3)
  context.fillStyle = '#efc77a'
  context.fillRect(x, y, 3, 3)
}

function drawMenuWorld(context, width, height) {
  const random = (() => {
    let seed = 134
    return () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
  })()

  const sky = context.createLinearGradient(0, 0, 0, 163)
  sky.addColorStop(0, '#414d6b')
  sky.addColorStop(0.42, '#78647f')
  sky.addColorStop(0.76, '#c17f8c')
  sky.addColorStop(1, '#f3b58b')
  context.fillStyle = sky
  context.fillRect(0, 0, width, height)

  for (let index = 0; index < 68; index += 1) {
    const x = Math.floor(random() * width)
    const y = Math.floor(random() * 100)
    context.fillStyle = random() > 0.68 ? '#ffe0b0' : '#cbb5cf'
    context.fillRect(x, y, random() > 0.82 ? 3 : 1, random() > 0.82 ? 2 : 1)
  }

  context.fillStyle = 'rgba(255, 197, 155, .27)'
  context.fillRect(0, 112, width, 15)
  context.fillStyle = 'rgba(255, 214, 179, .22)'
  context.fillRect(0, 126, width, 6)

  drawMountain(context, [[0, 144], [0, 117], [28, 100], [48, 112], [77, 91], [104, 119], [133, 103], [166, 132], [207, 111], [241, 134], [278, 105], [311, 128], [347, 99], [381, 130], [417, 108], [449, 125], [480, 105], [480, 159]], '#5a586f')
  drawMountain(context, [[0, 151], [0, 129], [35, 122], [68, 139], [101, 117], [139, 143], [172, 124], [203, 148], [244, 121], [281, 145], [316, 122], [351, 145], [386, 119], [420, 142], [458, 122], [480, 133], [480, 164]], '#6c6678')

  context.fillStyle = '#68776e'
  context.beginPath()
  context.moveTo(0, 145)
  context.bezierCurveTo(89, 128, 132, 145, 210, 135)
  context.bezierCurveTo(300, 123, 364, 145, 480, 129)
  context.lineTo(480, 187)
  context.lineTo(0, 187)
  context.closePath()
  context.fill()
  context.fillStyle = '#829077'
  context.beginPath()
  context.moveTo(0, 153)
  context.bezierCurveTo(90, 139, 135, 155, 215, 143)
  context.bezierCurveTo(298, 133, 366, 151, 480, 139)
  context.lineTo(480, 187)
  context.lineTo(0, 187)
  context.closePath()
  context.fill()

  const water = context.createLinearGradient(0, 157, 0, height)
  water.addColorStop(0, '#587d89')
  water.addColorStop(0.53, '#527d87')
  water.addColorStop(1, '#3e6979')
  context.fillStyle = water
  context.fillRect(0, 158, width, height - 158)

  const sunsetReflection = context.createLinearGradient(324, 0, 365, 0)
  sunsetReflection.addColorStop(0, 'rgba(243, 183, 144, 0)')
  sunsetReflection.addColorStop(0.5, 'rgba(255, 204, 160, .29)')
  sunsetReflection.addColorStop(1, 'rgba(243, 183, 144, 0)')
  context.fillStyle = sunsetReflection
  context.fillRect(310, 160, 68, 109)

  context.fillStyle = '#d1ae91'
  context.beginPath()
  context.moveTo(0, 167)
  context.bezierCurveTo(82, 162, 133, 174, 204, 164)
  context.bezierCurveTo(287, 155, 360, 170, width, 157)
  context.lineTo(width, 188)
  context.bezierCurveTo(374, 198, 287, 187, 206, 195)
  context.bezierCurveTo(124, 203, 72, 190, 0, 199)
  context.closePath()
  context.fill()

  context.fillStyle = '#dfc09e'
  context.beginPath()
  context.moveTo(0, 178)
  context.bezierCurveTo(82, 172, 134, 184, 205, 175)
  context.bezierCurveTo(287, 166, 360, 181, width, 168)
  context.lineTo(width, 187)
  context.bezierCurveTo(374, 197, 286, 187, 206, 194)
  context.bezierCurveTo(123, 201, 74, 190, 0, 199)
  context.closePath()
  context.fill()

  context.strokeStyle = 'rgba(255, 221, 186, .54)'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(0, 200)
  context.bezierCurveTo(75, 191, 129, 203, 206, 196)
  context.bezierCurveTo(288, 187, 363, 199, 480, 190)
  context.stroke()

  context.fillStyle = '#657961'
  context.beginPath()
  context.moveTo(0, 194)
  context.bezierCurveTo(35, 185, 71, 192, 106, 202)
  context.lineTo(104, height)
  context.lineTo(0, height)
  context.closePath()
  context.fill()
  context.fillStyle = '#647b69'
  context.beginPath()
  context.moveTo(480, 188)
  context.bezierCurveTo(446, 183, 422, 191, 399, 204)
  context.lineTo(411, height)
  context.lineTo(480, height)
  context.closePath()
  context.fill()

  context.strokeStyle = '#c99f78'
  context.lineWidth = 11
  context.beginPath()
  context.moveTo(123, 275)
  context.bezierCurveTo(153, 243, 185, 225, 232, 210)
  context.bezierCurveTo(269, 198, 294, 188, 319, 175)
  context.stroke()
  context.strokeStyle = '#e2bd91'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(118, 275)
  context.bezierCurveTo(151, 240, 183, 221, 230, 206)
  context.bezierCurveTo(270, 194, 293, 184, 319, 171)
  context.stroke()

  drawHouse(context, 235, 133, 0.7, '#835d72', '#c4a28d')
  drawHouse(context, 291, 144, 0.9, '#936074', '#d2ad91')
  drawHouse(context, 399, 133, 0.78, '#745a73', '#c7a58d')
  drawHouse(context, 449, 148, 0.56, '#805d70', '#b99584')
  drawPine(context, 201, 161, 0.83, '#425d5b')
  drawPine(context, 274, 157, 0.7, '#506a62')
  drawPine(context, 385, 154, 0.76, '#425c58')
  drawPine(context, 466, 167, 0.74, '#4d655c')
  drawPalm(context, 164, 183, 0.86)
  drawPalm(context, 444, 182, 0.8)

  context.fillStyle = '#8b766b'
  context.fillRect(260, 183, 48, 3)
  context.fillRect(272, 178, 3, 9)
  context.fillRect(298, 178, 3, 9)
  context.fillStyle = '#d7b895'
  context.fillRect(266, 182, 31, 2)

  for (let index = 0; index < 142; index += 1) {
    const x = Math.floor(random() * width)
    const y = 201 + Math.floor(random() * 68)
    context.fillStyle = random() > 0.5 ? 'rgba(244, 218, 178, .52)' : 'rgba(88, 112, 90, .48)'
    context.fillRect(x, y, random() > 0.8 ? 3 : 1, 1)
  }

  for (let index = 0; index < 36; index += 1) {
    const x = 7 + Math.floor(random() * 95)
    const y = 203 + Math.floor(random() * 67)
    context.fillStyle = random() > 0.5 ? '#5c755f' : '#81916b'
    context.fillRect(x, y, 3 + Math.floor(random() * 5), 2)
  }

  for (let index = 0; index < 22; index += 1) {
    const x = 111 + Math.floor(random() * 300)
    const y = 219 + Math.floor(random() * 48)
    drawFlowers(context, x, y, random() > 0.5 ? '#e9b5b1' : '#f1d9bc')
  }

  for (let index = 0; index < 16; index += 1) {
    const x = 17 + Math.floor(random() * 458)
    const y = 165 + Math.floor(random() * 98)
    context.fillStyle = random() > 0.5 ? '#8bb0a0' : '#83a49b'
    context.fillRect(x, y, 5 + Math.floor(random() * 8), 1)
  }

  drawLantern(context, 223, 199)
  drawLantern(context, 429, 193)
  drawMenuTruck(context)

  context.fillStyle = '#d9c6a5'
  context.fillRect(351, 226, 2, 5)
  context.fillRect(390, 230, 2, 5)
  context.fillStyle = '#f4c985'
  context.fillRect(350, 225, 4, 2)
  context.fillRect(389, 229, 4, 2)
}

class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene')
  }

  create() {
    const texture = this.textures.createCanvas('sunset-menu-world', 480, 270)
    const context = texture.getContext()
    context.imageSmoothingEnabled = false
    drawMenuWorld(context, 480, 270)
    texture.refresh()

    const cloudTexture = this.textures.createCanvas('sunset-cloud', 36, 12)
    const cloudContext = cloudTexture.getContext()
    cloudContext.fillStyle = 'rgba(246, 202, 192, .54)'
    cloudContext.fillRect(5, 5, 27, 5)
    cloudContext.fillRect(10, 2, 16, 5)
    cloudContext.fillRect(16, 0, 9, 4)
    cloudContext.fillStyle = 'rgba(255, 226, 205, .42)'
    cloudContext.fillRect(9, 5, 15, 2)
    cloudTexture.refresh()

    const glowTexture = this.textures.createCanvas('sunset-glow', 48, 48)
    const glowContext = glowTexture.getContext()
    const glow = glowContext.createRadialGradient(24, 24, 1, 24, 24, 24)
    glow.addColorStop(0, 'rgba(255, 198, 130, .7)')
    glow.addColorStop(0.3, 'rgba(255, 173, 125, .32)')
    glow.addColorStop(1, 'rgba(255, 173, 125, 0)')
    glowContext.fillStyle = glow
    glowContext.fillRect(0, 0, 48, 48)
    glowTexture.refresh()

    this.background = this.add.image(0, 0, 'sunset-menu-world').setOrigin(0.5).setScrollFactor(0)
    this.effects = []
    this.createAmbientEffects()
    this.scale.on('resize', this.layoutScene, this)
    this.layoutScene(this.scale.gameSize)
  }

  createAmbientEffects() {
    this.addEffect(this.add.image(0, 0, 'sunset-cloud'), 121, 51, 38, 13, {
      travelX: 28,
      alpha: 0.7,
      duration: 52000,
    })
    this.addEffect(this.add.image(0, 0, 'sunset-cloud'), 332, 71, 33, 11, {
      travelX: -22,
      alpha: 0.5,
      duration: 68000,
      delay: 5000,
    })

    const windows = [
      [249, 155],
      [304, 169],
      [414, 156],
      [459, 165],
    ]

    windows.forEach(([x, y], index) => {
      const glow = this.add.image(0, 0, 'sunset-glow').setBlendMode(Phaser.BlendModes.ADD)
      this.addEffect(glow, x, y, 24, 24, {
        alpha: 0.46,
        duration: 2300 + index * 310,
        delay: index * 180,
      })
      const window = this.add.rectangle(0, 0, 4, 4, 0xffd596)
      this.addEffect(window, x, y, 4, 4, {
        alpha: 0.95,
        duration: 1900 + index * 260,
        delay: index * 170,
      })
    })

    ;[[223, 189], [429, 183]].forEach(([x, y], index) => {
      const glow = this.add.image(0, 0, 'sunset-glow').setBlendMode(Phaser.BlendModes.ADD)
      this.addEffect(glow, x, y, 34, 36, {
        alpha: 0.56,
        duration: 2100 + index * 370,
        delay: index * 250,
      })
    })

    for (let index = 0; index < 13; index += 1) {
      const x = 95 + ((index * 47) % 330)
      const y = 177 + ((index * 31) % 79)
      const mote = this.add.rectangle(0, 0, 2, 2, index % 2 === 0 ? 0xffd9a8 : 0xe7c8dd)
      this.addEffect(mote, x, y, 2, 2, {
        alpha: 0.55,
        duration: 1500 + (index % 5) * 420,
        delay: index * 160,
        travelY: 3 + (index % 4),
      })
    }

    for (let index = 0; index < 3; index += 1) {
      const steam = this.add.image(0, 0, 'sunset-cloud').setAlpha(0.32)
      this.addEffect(steam, 359 + index * 8, 170 - index * 5, 8, 5, {
        alpha: 0.12,
        duration: 2700 + index * 480,
        delay: index * 800,
        travelY: -10,
      })
    }
  }

  addEffect(object, x, y, width, height, options) {
    this.effects.push({ object, x, y, width, height, options })
  }

  layoutScene(gameSize) {
    const width = gameSize.width || this.scale.width
    const height = gameSize.height || this.scale.height
    const scale = Math.max(width / 480, height / 270)
    const focusX = width / height < 0.72 ? 320 : 240
    const centerX = width / 2 + (240 - focusX) * scale

    this.background
      .setPosition(centerX, height / 2)
      .setDisplaySize(480 * scale, 270 * scale)

    this.effects.forEach(({ object, x, y, width: effectWidth, height: effectHeight, options }) => {
      this.tweens.killTweensOf(object)
      const positionX = centerX + (x - 240) * scale
      const positionY = height / 2 + (y - 135) * scale
      object.setPosition(positionX, positionY)
        .setDisplaySize(effectWidth * scale, effectHeight * scale)
        .setAlpha(options.alpha)
        .setScrollFactor(0)

      this.tweens.add({
        targets: object,
        alpha: options.alpha * 0.55,
        x: positionX + (options.travelX || 0) * scale,
        y: positionY + (options.travelY || 0) * scale,
        duration: options.duration,
        delay: options.delay || 0,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    })
  }
}

export default MenuScene
