export function renderFaceLayer(base, direction) {
  const ears = `<path fill="${base.shadow}" d="M34 45h10v18H34zm50 0h10v18H84z"/><path fill="url(#skinGradient)" d="M36 44h8v15h-8zm48 0h8v15h-8z"/>`
  const head = `<path fill="${base.shadow}" d="M40 31h48v5h5v30h-5v8H40v-8h-5V36h5z"/><path fill="url(#skinGradient)" d="M41 31h46v5h5v28h-5v8H41v-8h-5V36h5z"/>`

  if (direction === 'up') {
    return `<g class="face-layer">${ears}${head}<path fill="${base.shadow}" opacity=".55" d="M43 62h42v8H43z"/><path fill="${base.highlight}" opacity=".3" d="M46 37h4v23h-4z"/></g>`
  }

  if (direction === 'left') {
    return `<g class="face-layer">${ears}${head}
      <path fill="${base.shadow}" opacity=".42" d="M39 53h4v13h-4z"/>
      <path fill="${base.blush}" opacity=".55" d="M43 60h7v4h-7z"/>
      <path fill="#fff3df" d="M48 48h10v12H48z"/>
      <path fill="#493b39" d="M49 49h7v10h-7z"/>
      <path fill="#fffdf5" d="M50 50h3v3h-3z"/>
      <path fill="${base.shadow}" d="M42 67h11v3H42z"/>
      <path fill="${base.highlight}" opacity=".34" d="M59 38h3v18h-3z"/>
    </g>`
  }

  if (direction === 'right') {
    return `<g class="face-layer">${ears}${head}
      <path fill="${base.shadow}" opacity=".42" d="M85 53h4v13h-4z"/>
      <path fill="${base.blush}" opacity=".55" d="M77 60h7v4h-7z"/>
      <path fill="#fff3df" d="M70 48h10v12H70z"/>
      <path fill="#493b39" d="M72 49h7v10h-7z"/>
      <path fill="#fffdf5" d="M73 50h3v3h-3z"/>
      <path fill="${base.shadow}" d="M75 67h11v3H75z"/>
      <path fill="${base.highlight}" opacity=".34" d="M66 38h3v18h-3z"/>
    </g>`
  }

  return `<g class="face-layer">${ears}${head}
    <path fill="${base.highlight}" opacity=".3" d="M47 37h5v17h-5z"/>
    <path fill="#6a493d" d="M47 45h12v3H47zm22 0h12v3H69z"/>
    <path fill="#fff3df" d="M48 49h11v12H48zm22 0h11v12H70z"/>
    <path fill="#443738" d="M51 50h7v10h-7zm22 0h7v10h-7z"/>
    <path fill="#fffdf5" d="M52 51h3v3h-3zm22 0h3v3h-3z"/>
    <path fill="${base.blush}" opacity=".52" d="M42 61h10v4H42zm34 0h10v4H76z"/>
    <path fill="${base.shadow}" d="M61 60h6v5h-6z"/>
    <path fill="#75483f" d="M59 68h10v3H59z"/>
    <path fill="#fff0db" d="M61 71h7v2h-7z"/>
  </g>`
}
