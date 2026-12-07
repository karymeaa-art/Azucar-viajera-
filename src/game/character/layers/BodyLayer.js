export function renderBodyLayer(base, frame) {
  const pose = frame === 1
    ? `<path fill="${base.shadow}" d="M50 96h17v16h-5v7h-5v-6h-6v-8h-4zm15 1h16v13h6v7h-5v4H69v-7h-4z"/>`
    : frame === 3
      ? `<path fill="${base.shadow}" d="M48 96h16v14h-5v8h-6v6h-5v-7h-5zm18 0h15v16h-5v7h-6v-7h-4z"/>`
      : `<path fill="${base.shadow}" d="M49 96h17v17h-5v8h-6v-7h-5zm16 0h17v17h-6v8h-6v-8h-5z"/>`

  const shoes = frame === 1 || frame === 3
    ? `<path fill="#f3e2cc" d="M43 115h17v6H43zm22 1h19v5H65z"/><path fill="#634a42" d="M42 120h20v4H42zm22 0h21v4H64z"/><path fill="#9b7460" d="M46 117h9v2h-9zm23 1h9v2h-9z"/>`
    : `<path fill="#f3e2cc" d="M44 115h17v6H44zm20 0h19v6H64z"/><path fill="#634a42" d="M42 120h21v4H42zm21 0h22v4H63z"/><path fill="#9b7460" d="M47 117h9v2h-9zm21 0h9v2h-9z"/>`

  const arms = frame === 1
    ? `<path fill="url(#skinGradient)" d="M37 71h10v20h-5v11h-8v-9h3V79h-4zm45 0h10v9h4v20h-8V89h-5V79h-4z"/><path fill="${base.shadow}" opacity=".28" d="M38 90h4v11h-5zm48-11h4v11h-4z"/>`
    : frame === 3
      ? `<path fill="url(#skinGradient)" d="M37 71h10v9h-4v12h-5v10h-8V91h4V79h3zm45 0h10v20h-4v11h-8V91h-3V79h5z"/><path fill="${base.shadow}" opacity=".28" d="M37 90h4v11h-5zm47-11h4v11h-4z"/>`
      : `<path fill="url(#skinGradient)" d="M37 71h10v18h-4v12h-8V89h3V79h-4zm45 0h10v9h4v12h-4v9h-8V89h-5V79h3z"/><path fill="${base.shadow}" opacity=".28" d="M38 88h4v12h-5zm46-9h4v11h-4z"/>`

  const directionBack = `<path fill="${base.shadow}" d="M50 61h28v12H50z"/><path fill="url(#skinGradient)" d="M52 59h24v15H52z"/>`

  return `<g class="body-layer">
    <ellipse cx="64" cy="124" rx="28" ry="4" fill="#51423c" opacity=".18" filter="url(#softShadow)"/>
    ${pose}
    ${shoes}
    ${arms}
    ${directionBack}
  </g>`
}
