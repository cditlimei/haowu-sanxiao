// These lanes occupy the left and right columns in the six-stack layout.
export const stageByLane=[0,1,1,0,1,0];

export function relayStage(sets,occupied) {
 const next=sets%2;
 return occupied.some((live,lane)=>live&&stageByLane[lane]===next)?next:1-next;
}

export function stageForState(state) {
 const fans=state.config.layout.fans;
 const live=new Set(state.items.map(it=>it.id));
 const initial=fans.reduce((sum,fan)=>sum+fan.length,0);
 const cleared=(initial-live.size-state.tray.length)/3;
 return relayStage(cleared,fans.map(fan=>fan.some(id=>live.has(id))));
}

export function relayItems(state) {
 const stage=stageForState(state);
 return new Set(state.config.layout.fans.filter((fan,i)=>stageByLane[i]===stage).flat());
}
