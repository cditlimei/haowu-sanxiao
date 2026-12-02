// Each side turns over independently of the shuffle booster.
const deal = {
  piles: [
    [60, 66, 66, 74, 60, 61],
    [65, 78, 78, 67, 67, 63],
    [63, 74, 15, 61, 65, 64],
    [60, 64, 77, 77, 67, 66],
    [63, 62, 61, 15, 77, 65],
    [64, 74, 15, 62, 78, 62],
  ],
  goals: [[64, 3], [63, 3], [66, 3]],
  route: [0, 0, 0, 3, 0, 1, 2, 4, 1, 1, 3, 1, 1, 5, 5, 0, 4, 5, 2, 5, 5, 2, 4, 4, 0, 2, 1, 2, 4, 4, 3, 3, 2, 3, 3, 5],
  alternateRoute: [0, 0, 3, 2, 3, 5, 1, 2, 4, 3, 3, 4, 2, 4, 4, 2, 5, 5, 0, 2, 0, 0, 0, 1, 1, 3, 3, 1, 1, 1, 2, 4, 4],
  flipRack: true,
};
const relief = {
  piles: [[74, 61, 64], [74, 61, 64], [74, 61, 64], [75, 62, 66], [75, 62, 66], [75, 62, 66]],
  goals: [[64,3],[66,3],[61,3],[62,3],[74,3],[75,3]],
  route: [0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5],
};

export function flipRackDeal(config) {
  if (config.variant !== 6) return undefined;
  if (config.id === 1700) return deal;
  if (config.id === 1701) return relief;
  return undefined;
}

export function turnRack(state, side) {
  if (!state.config.layout?.flipRack || state.status !== 'playing' || state.rackSide !== null ||
      (side !== 0 && side !== 1)) return false;
  const ids = new Set(state.items.map(item => item.id));
  if(state.config.layout.restack&&
     (state.items.length!==state.config.layout.fans.flat().length||state.config.boosters.shuffle!==state.uses.shuffle))return false;
  if (!state.config.layout.fans.some((fan,lane) =>
    lane%2===side && fan.filter(id=>ids.has(id)).length>1)) return false;
  state.rackSide = side;
  return true;
}
