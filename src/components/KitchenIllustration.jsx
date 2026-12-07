const FOOD_ART = {
  pancakes: (
    <g stroke="#8b6048" strokeLinejoin="round">
      <ellipse cx="50" cy="65" rx="33" ry="8" fill="#94674a" strokeWidth="2" />
      <path d="M20 55q2-9 10-9h40q9 0 10 9l-3 6H24z" fill="#d49a5d" strokeWidth="2" />
      <path d="M24 45q2-9 10-9h34q9 0 10 9l-3 6H27z" fill="#e2b875" strokeWidth="2" />
      <path d="M29 35q2-9 9-9h25q9 0 9 9l-3 6H32z" fill="#f2d394" strokeWidth="2" />
      <path d="M43 27q2-8 9-8 8 0 9 8-7 3-18 0Z" fill="#fff0c8" strokeWidth="1.5" />
      <path d="M39 21c-6-5-1-11 4-8 3 2 0 6-4 8Zm16-1c-4-7 2-11 6-7 3 4-1 7-6 7Zm8 5c1-6 8-7 9-2 0 4-5 5-9 2Z" fill="#c9656c" stroke="#984c50" strokeWidth="1.5" />
      <path d="m43 19 2-4m11 5 3-4m7 9 4-3" stroke="#6b8a5e" strokeWidth="2" />
    </g>
  ),
  cookies: (
    <g stroke="#95684b" strokeLinejoin="round">
      <ellipse cx="51" cy="63" rx="31" ry="7" fill="#c68e56" strokeWidth="2" />
      <circle cx="34" cy="45" r="15" fill="#e5bc7b" strokeWidth="2" />
      <circle cx="61" cy="44" r="16" fill="#f0ce8b" strokeWidth="2" />
      <circle cx="48" cy="29" r="15" fill="#e9c27d" strokeWidth="2" />
      <path d="m42 21 5 4-5 4 5 4m8-10 5 4-5 4 4 3" fill="none" stroke="#b37c4e" strokeWidth="2" />
      <circle cx="31" cy="43" r="2" fill="#a96c45" stroke="none" />
      <circle cx="38" cy="50" r="2" fill="#a96c45" stroke="none" />
      <circle cx="58" cy="40" r="2" fill="#a96c45" stroke="none" />
      <circle cx="66" cy="49" r="2" fill="#a96c45" stroke="none" />
      <circle cx="44" cy="31" r="2" fill="#a96c45" stroke="none" />
      <circle cx="53" cy="25" r="2" fill="#a96c45" stroke="none" />
    </g>
  ),
  lemonade: (
    <g stroke="#82634c" strokeLinejoin="round">
      <path d="m59 15 13-7 3 4-12 9" fill="none" stroke="#b96c67" strokeWidth="3" />
      <path d="M33 20h36l-3 43q-1 7-8 7H43q-7 0-8-7z" fill="#f4e3bf" strokeWidth="2" />
      <path d="M36 40h30l-2 23q-1 5-7 5H44q-5 0-6-5z" fill="#e5bd63" stroke="none" />
      <path d="M35 39h31m-28 5h25" fill="none" stroke="#fff1d2" strokeWidth="2" />
      <circle cx="38" cy="27" r="10" fill="#f3d16f" strokeWidth="2" />
      <circle cx="38" cy="27" r="7" fill="#f8eab2" stroke="#d6aa52" strokeWidth="1" />
      <path d="M38 20v14m-7-7h14m-12-5 10 10m0-10-10 10" stroke="#d7b357" strokeWidth="1" />
      <path d="M49 32v7m9-7v7" stroke="#fff2d6" strokeWidth="2" />
    </g>
  ),
  'apple-pie': (
    <g stroke="#926348" strokeLinejoin="round">
      <path d="m19 59 31-37 34 37q-31 13-65 0Z" fill="#d29a59" strokeWidth="2" />
      <path d="m29 54 21-26 24 27q-21 7-45-1Z" fill="#f0cd88" strokeWidth="2" />
      <path d="m34 52 15-19m8 25 14-17M42 43l25 13M49 34l22 17" fill="none" stroke="#bd7652" strokeWidth="4" />
      <path d="M17 61q33 12 68-1l-2 7q-31 12-64 0z" fill="#9d6948" strokeWidth="2" />
      <path d="M49 21q-4-6 1-9m0 9q7-6 12-2" fill="none" stroke="#6c8c5c" strokeWidth="2" />
    </g>
  ),
  'veggie-sandwich': (
    <g stroke="#90684b" strokeLinejoin="round">
      <path d="m18 57 29-34q4-5 9 0l28 34q-3 10-11 11H28q-8-2-10-11Z" fill="#e6c482" strokeWidth="2" />
      <path d="m25 55 25-27 25 28q-23 7-50-1Z" fill="#fff0cf" strokeWidth="2" />
      <path d="M28 52q9-8 17-2 8-8 17-2 7-3 12 5l-3 4H31Z" fill="#729568" stroke="none" />
      <path d="m35 51 9-8 7 9m11-2 7-7 7 10" fill="none" stroke="#9bb67d" strokeWidth="3" />
      <circle cx="44" cy="51" r="5" fill="#d87568" stroke="#a4524d" strokeWidth="1" />
      <circle cx="63" cy="54" r="5" fill="#d87568" stroke="#a4524d" strokeWidth="1" />
      <path d="M18 60q32 12 66-1" fill="none" stroke="#bd8a52" strokeWidth="3" />
    </g>
  ),
}

const INGREDIENT_ART = {
  strawberries: (
    <g stroke="#874e4c" strokeLinejoin="round">
      <path d="m28 30 9-10 10 1 7 10q-2 18-13 25-12-6-13-26Z" fill="#d76f73" strokeWidth="2" />
      <path d="m47 38 9-10 10 2 5 10q-4 15-13 20-10-7-11-22Z" fill="#c75d66" strokeWidth="2" />
      <path d="m29 28 6-8 5 5 6-5 5 9m-3 9 6-8 5 5 5-3 4 8" fill="#78956d" strokeWidth="2" />
      <path d="m35 34 2 2m4 8 2 2m-5 4 2 2m13-10 2 2m7 2 2 2" stroke="#f5d69c" strokeWidth="2" />
    </g>
  ),
  apples: (
    <g stroke="#805849" strokeLinejoin="round">
      <path d="M50 25q-8-7-16-1-12 8-6 26 6 16 17 13 5-3 10 0 12 3 17-13 6-18-6-26-8-5-16 1Z" fill="#cc6d62" strokeWidth="2" />
      <path d="M51 24q-2-9 4-13" fill="none" stroke="#6f5141" strokeWidth="3" />
      <path d="M53 16q9-9 18-3-7 10-18 7Z" fill="#7e9a6b" strokeWidth="2" />
      <path d="M35 32q-4 8 0 15" fill="none" stroke="#efad8a" strokeWidth="3" />
    </g>
  ),
  lemons: (
    <g stroke="#9f7b49" strokeLinejoin="round">
      <path d="M25 42q10-16 25-13 15-3 25 13-10 16-25 13-15 3-25-13Z" fill="#edce70" strokeWidth="2" />
      <path d="M37 33q11 9 25 17m-29-2 25-13" fill="none" stroke="#f7e5a5" strokeWidth="2" />
      <path d="M52 29q3-8 10-8" fill="none" stroke="#6e8d5f" strokeWidth="3" />
    </g>
  ),
  flour: (
    <g stroke="#a48769" strokeLinejoin="round">
      <path d="m34 18 32 0 3 12 7 8-4 24H29l-4-24 7-8z" fill="#f1dfbf" strokeWidth="2" />
      <path d="M34 19h32v10H34z" fill="#d7c3a1" strokeWidth="2" />
      <path d="M34 38q16-6 32 0v11q-16-6-32 0z" fill="#b9a17f" strokeWidth="1.5" />
      <path d="M39 42h22" stroke="#f6e8d0" strokeWidth="2" />
    </g>
  ),
  milk: (
    <g stroke="#789097" strokeLinejoin="round">
      <path d="m34 20 9-10h18l7 10v43H34z" fill="#f0e8d6" strokeWidth="2" />
      <path d="M43 10h18v10H43z" fill="#e1d4bb" strokeWidth="2" />
      <path d="M36 34h30v22H36z" fill="#8bbec0" stroke="none" />
      <path d="M40 39h21m-19 6h17" stroke="#e9f1dc" strokeWidth="2" />
      <path d="m43 20 9 0 0 14" fill="none" stroke="#b6a48b" strokeWidth="2" />
    </g>
  ),
  eggs: (
    <g stroke="#9b7b62" strokeLinejoin="round">
      <path d="M22 48h56l-4 15H26z" fill="#c99a6c" strokeWidth="2" />
      <path d="M27 47q4-8 10 0 5-10 11 0 5-10 11 0 5-10 11 0 5-8 9 0" fill="#f0dfc2" strokeWidth="2" />
      <ellipse cx="37" cy="39" rx="7" ry="10" fill="#fff2d7" strokeWidth="1.5" />
      <ellipse cx="51" cy="36" rx="7" ry="11" fill="#f5e6c9" strokeWidth="1.5" />
      <ellipse cx="65" cy="39" rx="7" ry="10" fill="#fff2d7" strokeWidth="1.5" />
    </g>
  ),
  butter: (
    <g stroke="#a38258" strokeLinejoin="round">
      <path d="m25 34 38-15 17 9-39 16z" fill="#f2d780" strokeWidth="2" />
      <path d="m41 44 39-16v22L41 65z" fill="#dfb95d" strokeWidth="2" />
      <path d="m25 34 16 10v21L25 54z" fill="#f7e8ad" strokeWidth="2" />
      <path d="m31 37 8 5m9 12 27-11" fill="none" stroke="#fff2c4" strokeWidth="2" />
    </g>
  ),
  sugar: (
    <g stroke="#a4886f" strokeLinejoin="round">
      <path d="M31 25h38v38H31z" fill="#f0e1c8" strokeWidth="2" />
      <path d="M28 20h44v8H28z" fill="#cfb89b" strokeWidth="2" />
      <path d="M37 34h26v18H37z" fill="#fff5df" stroke="none" />
      <path d="m42 42 5-5 5 5 4-4 4 4" fill="none" stroke="#d7c7ad" strokeWidth="2" />
    </g>
  ),
  bread: (
    <g stroke="#946c4e" strokeLinejoin="round">
      <path d="M26 50q-7-25 11-27 8-15 23-5 17 0 15 32-1 12-11 13H37q-10-1-11-13Z" fill="#d9a660" strokeWidth="2" />
      <path d="M34 47q-4-17 8-19 8-13 18-4 11 0 9 23Z" fill="#f2d596" strokeWidth="2" />
      <path d="M43 32v23m11-29v29m11-21v20" stroke="#d6ad70" strokeWidth="2" />
    </g>
  ),
  lettuce: (
    <g stroke="#63805d" strokeLinejoin="round">
      <path d="M49 64q-24 1-25-17 0-12 12-11-2-15 13-14 8-13 18-4 13-4 15 10 12 3 8 17-4 17-25 18z" fill="#86a66f" strokeWidth="2" />
      <path d="M50 61q-9-16-12-32m13 34 0-38m2 38q8-18 19-28m-21 27q-12-8-20-9m24 9q12-8 19-7" fill="none" stroke="#d0d69a" strokeWidth="2" />
    </g>
  ),
  tomatoes: (
    <g stroke="#98584d" strokeLinejoin="round">
      <path d="M50 25q-8-7-15 0-17 3-15 19 1 19 20 20 7-2 10 0 20 0 20-20 1-16-15-19-7-7-14 0Z" fill="#d97868" strokeWidth="2" />
      <path d="m50 27-4-9 7 5 7-6-2 9 8 1-9 4-6-5-6 5-8-4z" fill="#718e61" strokeWidth="2" />
      <path d="M31 36q-5 9 0 16" fill="none" stroke="#f2a28a" strokeWidth="3" />
    </g>
  ),
  herbs: (
    <g stroke="#5d7957" strokeLinejoin="round">
      <path d="M50 67V21m0 27L30 33m20 6 19-17m-19 31 18-11m-18 17L32 46" fill="none" strokeWidth="3" />
      <path d="M30 33q-15-2-14-14 14-1 19 10Zm19-6q1-15 16-17 1 14-13 20Zm2 14q15-9 25 0-7 12-24 7Zm-18 5q-14-7-22 3 8 11 22 5Zm4 7q-2 14-17 15-3-13 13-19Z" fill="#8ea878" strokeWidth="2" />
      <path d="M25 25q4 4 7 6m25-10-5 7m13 16-8-2M24 50l8-2m-5 18 7-8" fill="none" stroke="#c6d19a" strokeWidth="2" />
    </g>
  ),
  flowers: (
    <g stroke="#75835e" strokeLinejoin="round">
      <path d="M32 68V42m17 26V31m17 37V43" fill="none" strokeWidth="3" />
      <path d="M34 54q-12-10-17-2 5 10 17 7m13-11q12-11 19-4-4 12-19 9m18-1q10-8 17-2-4 10-17 8" fill="#89a471" strokeWidth="2" />
      <path d="M25 30q-9-5-5-14 8 0 10 8 3-10 12-6 2 9-7 13 10-2 12 7-7 7-15 1 2 10-7 12-7-6-2-14-9 3-13-5 4-8 15-2Z" fill="#e6b6b1" stroke="#ad7777" strokeWidth="1.5" />
      <circle cx="34" cy="31" r="4" fill="#e0b960" stroke="#a9814b" />
      <path d="M53 22q-9-4-5-13 8 0 10 7 3-9 11-5 2 9-7 12 9-1 11 7-7 6-14 1 2 9-6 11-7-5-2-13-8 3-12-4 4-8 14-3Z" fill="#d8b8d2" stroke="#977894" strokeWidth="1.5" />
      <circle cx="62" cy="23" r="4" fill="#e0b960" stroke="#a9814b" />
    </g>
  ),
  'wild-berries': (
    <g stroke="#70566e" strokeLinejoin="round">
      <path d="M50 63V24m0 24L31 34m19 5 19-17m-18 33 18-12" fill="none" stroke="#66835f" strokeWidth="3" />
      <path d="M31 34q-14-3-14-15 14-2 20 10Zm19-6q4-14 18-15 1 13-13 19Zm2 13q14-8 23 0-6 11-21 7m-19 6q-12-6-20 2 7 11 20 6" fill="#829a6c" stroke="#5f795b" strokeWidth="2" />
      <circle cx="36" cy="49" r="7" fill="#8c6e91" strokeWidth="2" />
      <circle cx="56" cy="43" r="7" fill="#9d7ba0" strokeWidth="2" />
      <circle cx="48" cy="58" r="7" fill="#826482" strokeWidth="2" />
      <path d="m33 46 3-2m17-4 3-2m-8 17 3-2" stroke="#e1c4d6" strokeWidth="2" />
    </g>
  ),
  shells: (
    <g stroke="#987664" strokeLinejoin="round">
      <path d="M14 54q2-19 17-20 16 1 17 20-17 10-34 0Z" fill="#ead9bd" strokeWidth="2" />
      <path d="M49 56q1-24 17-24 17 2 18 24-19 9-35 0Z" fill="#d2b7a5" strokeWidth="2" />
      <path d="M22 51q8-10 17 0m18 1q8-13 18 0m-36 4H24m49 2H59" fill="none" stroke="#c39b83" strokeWidth="2" />
      <path d="M29 36v13m34-15v18" stroke="#fff1d2" strokeWidth="2" />
    </g>
  ),
}

const CUSTOMER_ART = {
  luna: { hair: '#65443d', skin: '#e9b38e', clothes: '#bf7581' },
  mateo: { hair: '#383541', skin: '#c98968', clothes: '#708d79' },
  ines: { hair: '#9a5945', skin: '#f0c49d', clothes: '#7295a0' },
  default: { hair: '#65443d', skin: '#e9b38e', clothes: '#829673' },
}

function customerIllustration(id) {
  const colors = CUSTOMER_ART[id] ?? CUSTOMER_ART.default
  return (
    <g stroke="#665046" strokeLinejoin="round">
      <path d="M27 64h46l-4 8H31z" fill="#604c43" strokeWidth="2" />
      <path d="M31 43h38l8 24H23z" fill={colors.clothes} strokeWidth="2" />
      <path d="M42 45h7v19h-7z" fill="#f1dfc4" stroke="none" />
      <path d="M37 21h27v26H37z" fill={colors.skin} strokeWidth="2" />
      <path d="M34 23V16h7V9h23v8h7v13h-7V20H42v14h-8z" fill={colors.hair} strokeWidth="2" />
      <path d="M43 31h4v4h-4zm13 0h4v4h-4z" fill="#493b39" stroke="none" />
      <path d="M46 40h9" fill="none" stroke="#a85f5d" strokeWidth="2" />
      <path d="M42 17h15" fill="none" stroke="#e6b28c" strokeWidth="2" />
    </g>
  )
}

function KitchenIllustration({ kind, id, className = '', label }) {
  const illustration = kind === 'customer'
    ? customerIllustration(id)
    : kind === 'ingredient'
      ? INGREDIENT_ART[id]
      : FOOD_ART[id]

  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      {illustration ?? <circle cx="50" cy="42" r="22" fill="#d8c8a9" />}
    </svg>
  )
}

export default KitchenIllustration
