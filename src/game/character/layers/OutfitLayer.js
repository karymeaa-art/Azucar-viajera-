const FRONT_OUTFITS = {
  overalls: (color, highlight, shadow) => `
    <path fill="url(#clothGradient)" d="M42 69 50 65h28l9 5 8 13-7 11 2 10H38l2-10-7-11z"/>
    <path fill="${highlight}" d="M45 70h8v12h-8zm30 0h8v12h-8z"/>
    <path fill="${shadow}" opacity=".7" d="M42 88h44v15H42z"/>
    <path fill="${color}" d="M47 79h34v27H47z"/>
    <path fill="${highlight}" d="M49 78h8v18h-8zm22 0h8v18h-8z"/>
    <path fill="#d9b879" d="M47 76h7v7h-7zm27 0h7v7h-7z"/>
    <path fill="#805d4f" d="M57 87h15v11H57z"/>
    <path fill="${highlight}" d="M59 89h11v2H59zm2 4h7v2h-7z"/>
    <path fill="${shadow}" d="M43 101h42v5H43z"/>
    <path fill="#f4e3c9" d="M50 69h28v3H50z"/>
  `,
  apron: (color, highlight, shadow) => `
    <path fill="url(#clothGradient)" d="M43 69 52 65h24l10 5 8 13-8 10 3 12H39l3-12-8-10z"/>
    <path fill="${shadow}" opacity=".55" d="M42 87h44v17H42z"/>
    <path fill="${color}" d="M46 71h36v28H46z"/>
    <path fill="${highlight}" d="M47 72h8v20h-8zm24 0h8v20h-8z"/>
    <path fill="${highlight}" d="M52 76h24v5H52z"/>
    <path fill="url(#clothGradient)" d="M52 77h24v29H52z"/>
    <path fill="${shadow}" d="M56 88h16v11H56z"/>
    <path fill="${highlight}" d="M58 90h12v2H58zm2 4h8v2h-8z"/>
    <path fill="#d9b879" d="M45 82h7v5h-7zm29 0h7v5h-7z"/>
    <path fill="${color}" d="M52 69v8h4v-8zm16 0v8h4v-8z"/>
    <path fill="${shadow}" d="M43 102h42v4H43z"/>
  `,
  pinafore: (color, highlight, shadow) => `
    <path fill="url(#clothGradient)" d="M42 69 51 65h26l10 5 8 13-9 10 8 15H34l8-15-9-10z"/>
    <path fill="${highlight}" d="M44 71h9v12h-9zm30 0h9v12h-9z"/>
    <path fill="${color}" d="M49 74h30v18H49z"/>
    <path fill="${shadow}" opacity=".75" d="M42 89h44l8 17H34z"/>
    <path fill="url(#clothGradient)" d="M43 90h42l7 14H36z"/>
    <path fill="${highlight}" d="M46 93h3l-3 10h-3zm32 0h3l3 10h-3z"/>
    <path fill="${shadow}" d="M40 103h48v4H40z"/>
    <path fill="#e2bb8a" d="M50 78h28v3H50z"/>
    <path fill="${highlight}" d="M57 83h14v8H57z"/>
    <path fill="${shadow}" d="M59 86h10v2H59z"/>
    <path fill="${color}" d="M48 70v11h5V70zm27 0v11h5V70z"/>
  `,
  sweater: (color, highlight, shadow) => `
    <path fill="url(#clothGradient)" d="M39 70 49 65h30l10 6 8 19-9 7-5-11v20H41V86l-6 12-9-6 8-17z"/>
    <path fill="${shadow}" d="M41 88h43v15H41z"/>
    <path fill="${highlight}" d="M43 72h7v15h-7zm34 0h7v15h-7z"/>
    <path fill="${color}" d="M46 72h36v31H46z"/>
    <path fill="${highlight}" opacity=".8" d="M50 74h3v24h-3zm8 1h2v23h-2zm17-1h2v24h-2z"/>
    <path fill="${shadow}" d="M53 68h22v7H53z"/>
    <path fill="${highlight}" d="M56 69h16v3H56z"/>
    <path fill="${color}" d="M29 91h11v8H29zm49 0h10v8H78z"/>
    <path fill="${shadow}" d="M41 100h44v5H41z"/>
  `,
}

function backOutfit(outfit, color, highlight) {
  const skirt = outfit === 'pinafore'
    ? `<path fill="${color}" d="M43 84h42l10 22H33z"/><path fill="${highlight}" opacity=".7" d="M46 88h4l-6 15h-4zm34 0h4l7 15h-4z"/>`
    : `<path fill="${color}" d="M46 83h36v21H46z"/><path fill="${highlight}" opacity=".6" d="M49 85h4v17h-4zm24 0h4v17h-4z"/>`
  return `<path fill="url(#clothGradient)" d="M41 69h46l8 15-8 8H41l-8-8z"/>${skirt}<path fill="${highlight}" d="M48 73h32v3H48z"/><path fill="${color}" d="M53 68h5v19h-5zm18 0h5v19h-5z"/>`
}

export function renderOutfitLayer(outfit, clothing, direction) {
  if (direction === 'up') {
    return `<g class="outfit-layer">${backOutfit(outfit, clothing.color, clothing.highlight)}</g>`
  }

  const render = FRONT_OUTFITS[outfit] ?? FRONT_OUTFITS.apron
  const sideShade = direction === 'left' ? 'translate(-2 0)' : direction === 'right' ? 'translate(2 0)' : ''
  return `<g class="outfit-layer" transform="${sideShade}">${render(clothing.color, clothing.highlight, clothing.shadow)}</g>`
}
