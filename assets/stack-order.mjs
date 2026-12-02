import {closedStallLane} from './two-stall.mjs';
import {borrowPosition} from './restack.mjs';
import {coveredBoard} from './eighth-hundred.mjs';
import {closedJuiceTrays} from './juice-stand.mjs';
import {hasAnchorPair} from './balloon-wind.mjs';
import {counterHeads,oppositeLane} from './breakfast-counter.mjs';
import {stageByLane,stageForState} from './stage-relay.mjs';
import {sealedIds} from './parcel-orders.mjs?rev=marketPilot1';
export function tapeFlipped(layout,collected){
 return layout?.tapeTrigger!==undefined&&collected[layout.tapeTrigger]>=3;
}
export function stackOrder(layout,shuffle,flipped=false,rackSide=null){
 const reversed=Boolean(shuffle%2&&!layout.juiceStand&&!layout.parcels&&!layout.market?.baskets.length)!==flipped;
 if(layout.restack){
  const fans=rackSide===null?layout.fans:borrowPosition(layout.fans,rackSide);
  return reversed?fans.map(fan=>[...fan].reverse()):fans;
 }
 if(layout.flipRack&&rackSide!==null)return layout.fans.map((fan,lane)=>reversed!==(lane%2===rackSide)?[...fan].reverse():fan);
 return reversed?layout.fans.map(fan=>[...fan].reverse()):layout.fans;
}
export function breakfastBoard(state){
 const layout=state.config.layout,byId=new Map(state.items.map(item=>[item.id,item]));
 const fans=stackOrder(layout,state.config.boosters.shuffle-state.uses.shuffle);
 const heads=fans.map(fan=>byId.get(fan.findLast(id=>byId.has(id))));
 const types=heads.map(item=>item?.type);
 const visible=counterHeads(layout.breakfast,types);
 const partners=new Map();
 for(const [lane,type] of visible.entries())if(layout.breakfast.includes(type)){
  partners.set(heads[lane].id,heads[oppositeLane[lane]]);
 }
 return {heads,partners,available:new Set(heads.filter((item,i)=>item&&visible[i]!==undefined).map(item=>item.id))};
}
export function availableHeads(state){
 const layout=state.config.layout;
 if(!layout?.chainStacks)return null;
 if(layout.breakfast)return breakfastBoard(state).available;
 const ids=new Set(state.items.map(item=>item.id));
 const sealed=layout.parcels||layout.market?.baskets.length?sealedIds(state):null;
 const closedLane=closedStallLane(layout.stallGates,state.collected);
 const stage=layout.stageRelay?stageForState(state):null;
 const heads=new Set(stackOrder(layout,state.config.boosters.shuffle-state.uses.shuffle,tapeFlipped(layout,state.collected),state.rackSide)
  .map((fan,i)=>i!==closedLane&&(stage===null||stageByLane[i]===stage)?fan.findLast(id=>ids.has(id)):undefined).filter(id=>id!==undefined&&!sealed?.has(id)));
 if(layout.carousel){const cover=coveredBoard(state);if(cover)heads.delete(cover.head);}
 if(layout.juiceStand)for(const tray of closedJuiceTrays(state))for(const id of tray.ids)heads.delete(id);
 if(layout.balloons&&!hasAnchorPair(layout.balloons,state.tray.map(i=>i.type))){
  for(const item of state.items)if(layout.balloons.includes(item.type))heads.delete(item.id);
 }
 return heads;
}
