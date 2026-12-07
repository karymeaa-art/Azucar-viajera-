export const VILLAGERS = Object.freeze([
  {
    id: 'luna',
    name: 'Luna',
    avatar: 'luna',
    role: 'Cuidadora del jardín',
    personality: 'Serena, observadora y generosa con lo que cultiva.',
    story: 'Luna llegó a la bahía para restaurar el jardín de su abuela. Guarda semillas de cada flor que logra hacer crecer.',
    firstDialogue: 'Qué gusto conocerte. Si escuchas a las abejas, te mostrarán qué fresas ya están maduras.',
    questDialogue: 'Gracias por ayudarme a cuidar el jardín. Encontré una semilla nueva para la próxima temporada.',
    repeatDialogues: [
      'El jardín está más alegre desde que llegaste.',
      'Las cosas buenas crecen mejor cuando se comparten.',
    ],
    friendshipDialogue: 'Ya eres parte de este pequeño jardín. La abuela estaría feliz de conocerte.',
    favoriteRecipes: ['butter-cookies'],
    favoriteIngredients: ['strawberries', 'flowers', 'seed-flower'],
  },
  {
    id: 'mateo',
    name: 'Mateo',
    avatar: 'mateo',
    role: 'Pescador y cartógrafo',
    personality: 'Curioso, paciente y siempre dispuesto a explorar una cala nueva.',
    story: 'Mateo dibuja mapas de la costa para que ningún visitante se pierda las pequeñas playas escondidas.',
    firstDialogue: '¡Hola! Estoy trazando una ruta nueva por la orilla. Un vaso de limonada hace más fácil el trabajo.',
    questDialogue: 'Tu compañía ya forma parte de mis mapas. Hay una cala nueva que quiero enseñarte.',
    repeatDialogues: [
      'La marea de esta mañana dejó conchas preciosas.',
      'Cada camino del mapa empieza con una buena conversación.',
    ],
    friendshipDialogue: 'Te guardé un sitio en mi mapa: la mejor vista de toda la bahía.',
    favoriteRecipes: ['lemonade'],
    favoriteIngredients: ['lemons', 'shells', 'wild-berries'],
  },
  {
    id: 'ines',
    name: 'Inés',
    avatar: 'ines',
    role: 'Panadera del faro',
    personality: 'Ingeniosa, detallista y un poco nostálgica.',
    story: 'Inés aprendió a hornear con las recetas de su padre. Busca recuperar el aroma del pastel de manzana que preparaban juntos.',
    firstDialogue: 'La cocina también cuenta historias. ¿Te gustaría ayudarme a recuperar una receta antigua?',
    questDialogue: 'Encontré una nota de mi padre entre las páginas. Gracias por ayudarme a recordar su receta.',
    repeatDialogues: [
      'Un poco de mantequilla fría hace maravillas con la masa.',
      'Estoy guardando una receta para cuando tengamos manzanas de sobra.',
    ],
    friendshipDialogue: 'Creo que ya puedo confiarte la receta de mi familia. Tiene una historia larga, como un buen hojaldre.',
    favoriteRecipes: ['apple-pie'],
    favoriteIngredients: ['apples', 'butter', 'flour'],
  },
  {
    id: 'rosa',
    name: 'Rosa',
    avatar: 'rosa',
    role: 'Tendera del mercado',
    personality: 'Práctica, cálida y experta en encontrarle uso a todo.',
    story: 'Rosa mantiene abierto el mercado que fundó con sus hermanas. Sueña con llenar la plaza de mesas y plantas.',
    firstDialogue: 'Bienvenida al mercado. Aquí cada ingrediente tiene un origen y cada vecino una historia.',
    questDialogue: 'La plaza empieza a tomar forma. Tus ideas le dieron un nuevo aire al mercado.',
    repeatDialogues: [
      'Si necesitas algo para el food truck, pregunta sin pena.',
      'La plaza se siente más viva cuando la gente se sienta a compartir.',
    ],
    friendshipDialogue: 'Ya eres de la casa. Te voy a apartar lo mejor de la cosecha.',
    favoriteRecipes: ['veggie-sandwich'],
    favoriteIngredients: ['herbs', 'lettuce', 'tomatoes', 'seed-aromatic'],
  },
])

export const RELATIONSHIP_LEVELS = Object.freeze([
  { id: 'stranger', label: 'Desconocidos', minimum: 0 },
  { id: 'acquaintance', label: 'Conocidos', minimum: 5 },
  { id: 'friend', label: 'Amigos', minimum: 20 },
  { id: 'best-friend', label: 'Grandes amigos', minimum: 45 },
])

export function createInitialRelationships() {
  return Object.fromEntries(VILLAGERS.map(({ id }) => [
    id,
    { met: false, friendship: 0, conversations: 0, giftHistory: {}, acknowledgedQuestIds: [] },
  ]))
}

export function getVillager(villagerId) {
  return VILLAGERS.find(({ id }) => id === villagerId) ?? null
}

export function getRelationshipLevel(friendship) {
  return [...RELATIONSHIP_LEVELS].reverse().find(({ minimum }) => friendship >= minimum)
    ?? RELATIONSHIP_LEVELS[0]
}

export function getDialogue(villagerId, relationship, hasCompletedQuest = false) {
  const villager = getVillager(villagerId)
  if (!villager) return ''
  if (getRelationshipLevel(relationship.friendship).id === 'best-friend') {
    return villager.friendshipDialogue
  }
  if (!relationship.met) return villager.firstDialogue
  if (hasCompletedQuest) return villager.questDialogue

  const index = Math.max(0, relationship.conversations - 1) % villager.repeatDialogues.length
  return villager.repeatDialogues[index]
}

export function evaluateGift(villagerId, giftType, itemId, giftCount = 0) {
  const villager = getVillager(villagerId)
  if (!villager) return null

  const favorites = giftType === 'dish' ? villager.favoriteRecipes : villager.favoriteIngredients
  const liked = favorites.includes(itemId)
  if (giftCount > 0) {
    return {
      friendship: 1,
      reaction: 'Gracias por acordarte de mí. Lo voy a guardar con cariño.',
      liked: false,
    }
  }
  if (liked) {
    return {
      friendship: 14,
      reaction: `${villager.name} se ilumina: «Justo esto es de mis favoritos. Gracias por conocerme tan bien.»`,
      liked: true,
    }
  }
  return {
    friendship: 6,
    reaction: `${villager.name} sonríe y acepta tu regalo con gratitud.`,
    liked: false,
  }
}

export function normalizeRelationships(value = {}) {
  return Object.fromEntries(VILLAGERS.map(({ id }) => {
    const saved = value[id] ?? {}
    const friendship = Number.isInteger(saved.friendship) && saved.friendship >= 0
      ? Math.min(saved.friendship, 100)
      : 0
    const giftHistory = saved.giftHistory && typeof saved.giftHistory === 'object'
      && !Array.isArray(saved.giftHistory)
      ? Object.fromEntries(Object.entries(saved.giftHistory).filter(([, count]) => (
        Number.isInteger(count) && count >= 0
      )))
      : {}
    return [id, {
      met: saved.met === true,
      friendship,
      conversations: Number.isInteger(saved.conversations) && saved.conversations >= 0
        ? saved.conversations
        : 0,
      giftHistory,
      acknowledgedQuestIds: Array.isArray(saved.acknowledgedQuestIds)
        ? [...new Set(saved.acknowledgedQuestIds.filter((id) => typeof id === 'string'))]
        : [],
    }]
  }))
}
