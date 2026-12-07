export const STARTING_COINS = 24
export const DISH_QUALITY = Object.freeze({
  normal: { label: 'Normal', rewardBonus: 0, satisfaction: 1 },
  delicious: { label: 'Delicioso', rewardBonus: 2, satisfaction: 2 },
  special: { label: 'Especial', rewardBonus: 4, satisfaction: 3 },
})

export function awardCoins(balance, amount) {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new RangeError('La recompensa debe ser un número entero no negativo.')
  }
  return balance + amount
}

export function canAfford(balance, cost) {
  return Number.isInteger(cost) && cost >= 0 && balance >= cost
}

export function spendCoins(balance, cost) {
  if (!canAfford(balance, cost)) return null
  return balance - cost
}

export function getQualityReward(quality) {
  return DISH_QUALITY[quality]?.rewardBonus ?? DISH_QUALITY.normal.rewardBonus
}
