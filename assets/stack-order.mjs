import {stageByLane,stageForState} from './stage-relay.mjs';
import {sealedIds} from './parcel-orders.mjs';
export function tapeFlipped(layout,collected){
 return layout?.tapeTrigger!==undefined&&collected[layout.tapeTrigger]>=3;
}
export function stackOrder(layout,shuffle,flipped=false){
 return (Boolean(shuffle%2&&!layout.parcels)!==flipped)?layout.fans.map(fan=>[...fan].reverse()):layout.fans;
}
export function availableHeads(state){
 const layout=state.config.layout;
 if(!layout?.chainStacks)return null;
 const ids=new Set(state.items.map(item=>item.id));
 const sealed=layout.parcels?sealedIds(state):null;
 const stage=layout.stageRelay?stageForState(state):null;
 return new Set(stackOrder(layout,state.config.boosters.shuffle-state.uses.shuffle,tapeFlipped(layout,state.collected))
  .map((fan,i)=>stage===null||stageByLane[i]===stage?fan.findLast(id=>ids.has(id)):undefined).filter(id=>id!==undefined&&!sealed?.has(id)));
}
