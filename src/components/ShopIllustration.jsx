const FOOD_COLORS = {
  flour: ['#f2e6cf', '#c4aa85'],
  milk: ['#f4eee0', '#9eb6b0'],
  eggs: ['#e7c98e', '#f7e8c4'],
  butter: ['#e9c66e', '#f5e8ae'],
  sugar: ['#f1e7d4', '#d2bd9b'],
  strawberries: ['#c76570', '#60845f'],
  apples: ['#c96e63', '#678760'],
  lemons: ['#dfc461', '#76905f'],
  bread: ['#b9885c', '#e3bd89'],
  lettuce: ['#78986b', '#a8bd87'],
  tomatoes: ['#ca7160', '#719063'],
}

function ProductShape({ art }) {
  if (FOOD_COLORS[art]) {
    const [main, accent] = FOOD_COLORS[art]
    return (
      <>
        <ellipse cx="40" cy="68" rx="27" ry="6" fill="#80614d" opacity=".14" />
        {art === 'milk' ? (
          <g>
            <path d="M32 23h16v8l5 8v26H27V39l5-8z" fill={main} stroke="#8c715c" strokeWidth="2" />
            <path d="M32 31h16m-16 7h20v21H28V38" fill="none" stroke={accent} strokeWidth="3" />
            <path d="M35 46h10m-10 5h8" stroke="#9e8d78" strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : art === 'eggs' ? (
          <g>
            <path d="M18 53q3-12 22-12t22 12v8H18z" fill="#bc8b64" />
            <ellipse cx="29" cy="42" rx="8" ry="12" fill={main} stroke={accent} strokeWidth="2" />
            <ellipse cx="43" cy="39" rx="8" ry="12" fill="#f7e8c4" stroke="#d7bb8d" strokeWidth="2" />
            <ellipse cx="53" cy="45" rx="7" ry="10" fill={main} stroke={accent} strokeWidth="2" />
          </g>
        ) : art === 'flour' || art === 'sugar' || art.endsWith('seeds') ? (
          <g>
            <path d="M25 25h30l-3 39H28z" fill={main} stroke="#8c715c" strokeWidth="2" />
            <path d="M27 33h27M30 56h20" stroke={accent} strokeWidth="3" />
            <path d="M34 43h12" stroke="#8b6c56" strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : art === 'bread' ? (
          <g>
            <path d="M19 48q0-18 20-18t21 18v12H19z" fill={main} stroke="#8c6549" strokeWidth="2" />
            <path d="M25 44q1-9 10-10m4 10q1-9 10-10" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : art === 'lettuce' ? (
          <g>
            <path d="M40 63q-27-4-21-26 8 2 12 9-1-17 11-22 8 11 4 22 10-12 20-8-1 20-26 25Z" fill={main} stroke="#547351" strokeWidth="2" />
            <path d="M40 59 32 40m8 17 10-18" fill="none" stroke={accent} strokeWidth="3" />
          </g>
        ) : (
          <g>
            <circle cx="40" cy="46" r="20" fill={main} stroke="#8a614d" strokeWidth="2" />
            <path d="M39 26q0-9 7-11m-7 12q-10-7-15-2" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <path d="M29 40q3-4 7-2" fill="none" stroke="#f7d8ba" strokeWidth="2" opacity=".8" />
          </g>
        )}
      </>
    )
  }

  if (art === 'whisk') {
    return <g fill="none" stroke="#986d4f" strokeWidth="3" strokeLinecap="round"><path d="M40 43v27m0-27q-18-7-14-23 4-9 14 15 10-24 14-15 4 16-14 23Zm-8-18 8 18m8-18-8 18" /></g>
  }
  if (art === 'pan') {
    return <g><path d="M17 39h35q5 0 5 5v17H19q-4 0-4-4V44q0-5 2-5Z" fill="#806b5c" stroke="#5d4c43" strokeWidth="2" /><path d="M55 45h17v6H55" fill="#a87a57" stroke="#76543f" strokeWidth="2" /><path d="M23 45h25" stroke="#bfa58a" strokeWidth="2" /></g>
  }
  if (art === 'bowl') {
    return <g><path d="M16 40h48q-3 25-24 25T16 40Z" fill="#bfd0c2" stroke="#74866e" strokeWidth="2" /><path d="M23 39q4-12 16-12t17 12" fill="#f0ddbd" stroke="#b69469" strokeWidth="2" /><path d="M27 46q13 8 26 0" fill="none" stroke="#fff4dd" strokeWidth="3" /></g>
  }
  if (art === 'awning') {
    return <g><path d="M14 28h52l-5 28H19z" fill="#b96f7d" stroke="#795745" strokeWidth="2" /><path d="M25 29v24m14-24v25m14-25v24" stroke="#f3dcc3" strokeWidth="7" /><path d="M11 28 17 17h46l6 11" fill="#d28a98" stroke="#795745" strokeWidth="2" /></g>
  }
  if (art === 'lights') {
    return <g><path d="M13 25q27 23 54 0" fill="none" stroke="#80634f" strokeWidth="3" /><path d="M20 31v13m13-8v13m14-13v13m13-18v13" stroke="#9c7d60" strokeWidth="2" /><circle cx="20" cy="47" r="4" fill="#efcf80" /><circle cx="33" cy="52" r="4" fill="#d98f91" /><circle cx="47" cy="52" r="4" fill="#c6d1a2" /><circle cx="60" cy="47" r="4" fill="#efcf80" /></g>
  }
  if (art === 'planter') {
    return <g><path d="M18 45h44l-5 20H23z" fill="#b9825e" stroke="#835d47" strokeWidth="2" /><path d="M40 45V28m-12 17V34m25 11V33" stroke="#68855f" strokeWidth="3" /><circle cx="28" cy="31" r="6" fill="#df9192" /><circle cx="40" cy="25" r="7" fill="#edcf87" /><circle cx="53" cy="30" r="6" fill="#d88a9a" /></g>
  }
  if (art === 'table') {
    return <g><path d="M18 36h44v10H18z" fill="#bb8a60" stroke="#795844" strokeWidth="2" /><path d="M24 46v22m32-22v22" stroke="#795844" strokeWidth="5" /><path d="M35 31h12" stroke="#f1dfbf" strokeWidth="3" /></g>
  }
  if (art === 'chair') {
    return <g><path d="M26 26h28v18H26z" fill="#bd8b61" stroke="#795844" strokeWidth="2" /><path d="M28 44h24v7H28zm3 7v17m18-17v17" fill="#bd8b61" stroke="#795844" strokeWidth="3" /></g>
  }
  if (art === 'sign') {
    return <g><path d="M37 45v22" stroke="#795844" strokeWidth="5" /><rect x="15" y="20" width="50" height="28" rx="2" fill="#dfc69e" stroke="#795844" strokeWidth="2" /><path d="M22 27h36m-30 8h23m-17 7h12" stroke="#b47778" strokeWidth="3" strokeLinecap="round" /></g>
  }
  return <g><circle cx="40" cy="43" r="20" fill="#e8d5b6" /><path d="M28 44q12-15 24 0-12 15-24 0Z" fill="#b47778" /></g>
}

function ShopIllustration({ art, label }) {
  return (
    <svg className="shop-illustration" viewBox="0 0 80 80" role="img" aria-label={label}>
      <circle cx="40" cy="40" r="36" fill="#f1e5d0" />
      <circle cx="40" cy="40" r="31" fill="#fbf5e9" stroke="#d9c6a9" strokeWidth="1.5" />
      <ProductShape art={art} />
    </svg>
  )
}

export default ShopIllustration
