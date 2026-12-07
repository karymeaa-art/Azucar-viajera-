export function assignOrderStatuses(orders, dishes, preparingOrderId = null) {
  const reservedByRecipe = new Map()

  return orders.map((order) => {
    const reserved = reservedByRecipe.get(order.recipeId) ?? 0
    const available = (dishes[order.recipeId] ?? 0) - reserved
    let status = 'waiting'

    if (available >= order.quantity) {
      reservedByRecipe.set(order.recipeId, reserved + order.quantity)
      status = 'ready'
    } else if (order.id === preparingOrderId) {
      status = 'preparing'
    }

    return order.status === status ? order : { ...order, status }
  })
}
