const orders = [3, 43, 46, 3];
const piles = [[17, 15, 3, 44, 47, 43], [40, 44, 3, 3, 43, 3], [3, 45, 17, 46, 43, 44], [40, 6, 48, 48, 47, 46], [6, 3, 45, 6, 45, 40], [15, 15, 47, 17, 46, 48]];
const route = [0, 0, 1, 1, 1, 1, 0, 1, 2, 2, 0, 2, 3, 5, 5, 3, 3, 3, 0, 5, 5, 0, 2, 5, 5, 1, 4, 2, 3, 3, 4, 4, 4, 2, 4];
const alternateRoute = [0, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 2, 3, 5, 5, 3, 3, 3, 0, 5, 5, 0, 2, 5, 5, 1, 4, 2, 3, 3, 4, 4, 4, 2, 4];
const rest = {
  piles: [[66, 40, 3], [66, 40, 3], [66, 40, 3], [61, 43, 46], [61, 43, 46], [61, 43, 46]],
  route: [0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5],
};

export function teaQueueDeal(config) {
  if (config.variant !== 6) return undefined;
  if (config.id === 1600) return {orders, piles, route, alternateRoute};
  if (config.id === 1601) return rest;
  return undefined;
}

export function currentTeaOrder(orders, collected) {
  if (!orders) return undefined;
  const delivered = new Map();
  for (const type of orders) {
    const expected = (delivered.get(type) ?? 0) + 3;
    if ((collected[type] ?? 0) < expected) return type;
    delivered.set(type, expected);
  }
  return undefined;
}

export function teaOrderWaiting(orders, collected, type) {
  return Boolean(orders?.includes(type) && currentTeaOrder(orders, collected) !== type);
}
