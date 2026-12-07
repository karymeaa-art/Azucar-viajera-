export function renderAccessoryLayer(accessory, direction) {
  if (accessory === 'bandana') {
    return `<g class="accessory-bandana">
      <path fill="#704d4a" d="M35 37h58v11H35z"/>
      <path fill="#f3d9bb" d="M37 35h54v10H37z"/>
      <path fill="#cf8588" d="M38 36h52v6H38z"/>
      <path fill="#e8a4a0" d="M42 37h43v2H42z"/>
      <path fill="#cf8588" d="M84 41h12v9h-6l-5 8-5-5z"/>
      <path fill="#ffe4c5" d="M47 39h4v2h-4zm12 0h4v2h-4zm12 0h4v2h-4z"/>
    </g>`
  }

  if (accessory === 'flower') {
    return `<g class="accessory-flower">
      <path fill="#71885e" d="M93 48h4v15h-4z"/>
      <path fill="#d9878d" d="M91 31h8v7h-8zm-8 8h8v8h-8zm16 0h8v8h-8zm-8 8h8v8h-8z"/>
      <path fill="#f5b5a7" d="M92 33h5v5h-5zm-7 8h5v5h-5zm16 0h5v5h-5z"/>
      <path fill="#f2ca78" d="M92 40h7v7h-7z"/>
      <path fill="#82966c" d="M95 56h9v3h-9z"/>
    </g>`
  }

  if (accessory === 'glasses' && direction !== 'up') {
    if (direction === 'left') {
      return `<g class="accessory-glasses">
        <path fill="#4a4145" d="M44 48h17v14H44zm-5 4h5v4h-5z"/>
        <path fill="#d6b17e" d="M47 51h11v8H47z"/>
        <path fill="#fff2d6" opacity=".85" d="M49 52h4v3h-4z"/>
        <path fill="#4a4145" d="M60 52h6v3h-6z"/>
      </g>`
    }
    if (direction === 'right') {
      return `<g class="accessory-glasses">
        <path fill="#4a4145" d="M67 48h17v14H67zm17 4h5v4h-5z"/>
        <path fill="#d6b17e" d="M70 51h11v8H70z"/>
        <path fill="#fff2d6" opacity=".85" d="M72 52h4v3h-4z"/>
        <path fill="#4a4145" d="M62 52h6v3h-6z"/>
      </g>`
    }
    return `<g class="accessory-glasses">
      <path fill="#4a4145" d="M42 47h20v15H42zm24 0h20v15H66z"/>
      <path fill="#d6b17e" d="M45 50h14v9H45zm24 0h14v9H69z"/>
      <path fill="#fff2d6" opacity=".86" d="M47 51h5v3h-5zm24 0h5v3h-5z"/>
      <path fill="#4a4145" d="M62 51h4v4h-4z"/>
      <path fill="#8d6856" d="M41 51h3v3h-3zm40 0h4v3h-4z"/>
    </g>`
  }

  if (accessory === 'beret') {
    return `<g class="accessory-beret">
      <path fill="#754d58" d="M31 34h5V25h10v-7h20v-3h14v5h11v7h8v10H31z"/>
      <path fill="#b86d78" d="M36 28h7v-7h10v-5h18v5h11v6h8v5H36z"/>
      <path fill="#e8a4a0" d="M51 19h17v3H51zm21 3h7v3h-7z"/>
      <path fill="#704d58" d="M34 35h62v4H34z"/>
      <path fill="#f3d5bb" d="M84 28h5v3h-5z"/>
    </g>`
  }

  return ''
}
