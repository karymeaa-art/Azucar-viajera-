const HAIR_BACK = {
  bob: `<path fill="url(#hairGradient)" d="M31 49 33 32 41 22 54 16 73 16 88 23 96 36 96 62 91 73 85 67 82 56 46 56 41 68 35 74 29 63z"/>`,
  waves: `<path fill="url(#hairGradient)" d="M29 49 32 33 42 21 55 15 74 16 89 23 97 38 96 62 101 73 94 82 88 74 84 90 76 82 69 92 62 83 55 93 48 82 41 91 37 78 30 82 27 72 33 64z"/>`,
  long: `<path fill="url(#hairGradient)" d="M29 48 33 31 42 21 55 15 74 16 89 23 97 38 96 70 101 81 94 94 87 86 82 105 74 94 67 105 61 91 54 103 47 89 41 99 37 82 30 86 27 72 33 64z"/>`,
  bun: `<path fill="url(#hairGradient)" d="M31 49 33 32 41 22 55 16 74 16 88 23 96 37 94 64 87 74 82 60 43 60 38 73 30 68z"/><path fill="url(#hairGradient)" d="M76 22 78 12 86 7 96 8 103 15 102 25 95 31 84 29z"/>`,
}

const HAIR_FRONT = {
  bob: `<path fill="url(#hairGradient)" d="M34 48 36 32 45 22 57 17 74 18 86 23 93 36 91 48 85 43 79 48 72 41 65 47 58 41 51 48 44 43 38 50z"/><path fill="url(#hairHighlight)" d="M45 28 54 21 66 19 60 23 51 31z"/><path fill="none" stroke="#fff1d2" stroke-opacity=".28" stroke-width="2" d="M42 36q5-10 15-13"/>`,
  waves: `<path fill="url(#hairGradient)" d="M32 49 35 32 44 22 57 17 75 18 87 25 94 38 91 51 85 46 80 54 72 46 65 53 58 46 51 54 44 46 37 52z"/><path fill="url(#hairHighlight)" d="M43 29q9-11 20-10l-8 5-9 10z"/><path fill="none" stroke="#fff1d2" stroke-opacity=".26" stroke-width="2" d="M42 39q6-13 18-15m7-3q10 2 15 10"/>`,
  long: `<path fill="url(#hairGradient)" d="M33 48 35 32 44 22 57 17 75 18 88 25 94 39 91 50 85 45 78 48 73 41 65 47 59 40 51 46 44 41 38 50z"/><path fill="url(#hairHighlight)" d="M43 29q9-10 20-10l-8 5-9 9z"/><path fill="none" stroke="#fff1d2" stroke-opacity=".3" stroke-width="2" d="M43 36q7-11 17-13m8-1q10 2 15 9"/>`,
  bun: `<path fill="url(#hairGradient)" d="M34 48 35 32 44 22 57 17 75 18 87 24 93 38 90 49 84 44 78 49 72 42 65 47 58 41 51 47 44 42 38 50z"/><path fill="url(#hairHighlight)" d="M44 29q9-10 20-10l-8 5-9 9z"/><path fill="none" stroke="#fff1d2" stroke-opacity=".24" stroke-width="2" d="M43 36q8-11 18-13"/>`,
}

const HAIR_FROM_BEHIND = {
  bob: `<path fill="url(#hairGradient)" d="M31 50 34 34 43 23 55 18 74 18 87 24 95 39 94 58 89 68 82 73 43 73 36 66z"/><path fill="none" stroke="url(#hairHighlight)" stroke-width="3" d="M43 34q8-11 20-12m12 1q10 3 14 12"/>`,
  waves: `<path fill="url(#hairGradient)" d="M30 50 34 33 43 23 55 18 74 18 87 24 96 39 94 59 100 68 93 77 86 71 81 80 74 73 67 81 60 73 53 81 46 72 39 79 34 69z"/><path fill="none" stroke="url(#hairHighlight)" stroke-width="3" d="M43 35q8-12 20-13m12 2q11 3 15 13M38 61l4 10m43-10-4 10"/>`,
  long: `<path fill="url(#hairGradient)" d="M29 50 33 33 43 22 55 17 74 18 88 25 97 40 95 70 101 81 94 94 86 86 81 105 74 94 67 106 60 91 53 104 46 89 39 100 34 82 28 87 26 70z"/><path fill="none" stroke="url(#hairHighlight)" stroke-width="3" d="M43 35q9-13 21-14m12 2q11 4 15 14M37 67l5 22m45-22-5 24M53 69l4 19m15-19-3 20"/>`,
  bun: `<path fill="url(#hairGradient)" d="M31 50 34 33 43 23 56 18 74 18 88 25 96 40 94 63 87 73 81 61 43 61 37 74 30 67z"/><path fill="url(#hairGradient)" d="M77 23 79 13 87 7 97 8 104 15 103 25 96 32 84 30z"/><path fill="none" stroke="url(#hairHighlight)" stroke-width="3" d="M43 35q8-12 20-13m14-7q9-6 17 1"/>`,
}

export function renderHairstyleLayer(style, part, direction) {
  const styles = part === 'back' ? HAIR_BACK : HAIR_FRONT
  const shape = direction === 'up' && part === 'front'
    ? HAIR_FROM_BEHIND[style]
    : styles[style]
  return `<g class="hair-${part}">${shape ?? styles.bob ?? HAIR_BACK.bob}</g>`
}
