// The lane columns follow pile-geometry's six physical positions.
export const leftShelfLanes = [0, 3, 5];

export const shelfSide = lane => leftShelfLanes.includes(lane) ? 0 : 1;

function shelfColumn(layout, id) {
  return shelfSide(layout.fans.findIndex(fan => fan.includes(id)));
}

export function shelfProgress(state, type) {
  const counts = [0, 0];
  for (const item of state.tray) {
    if (item.type === type) counts[shelfColumn(state.config.layout, item.id)]++;
  }
  return counts;
}

export function fullShelfSide(state, item) {
  const quota = state.config.layout?.balanceShelf?.[item.type];
  if (!quota) return null;
  const side = shelfColumn(state.config.layout, item.id);
  return shelfProgress(state, item.type)[side] >= quota[side] ? side : null;
}

export function shelfCandidates(state, type, candidates, preferredId) {
  const quota = state.config.layout?.balanceShelf?.[type];
  if (!quota) return candidates;
  const held = shelfProgress(state, type);
  const selected = [];
  for (const item of candidates) {
    const side = shelfColumn(state.config.layout, item.id);
    if (held[side] >= quota[side]) {
      if (item.id === preferredId) return [];
      continue;
    }
    selected.push(item);
    held[side]++;
    if (held[0] === quota[0] && held[1] === quota[1]) break;
  }
  return selected;
}
