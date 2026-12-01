import {createCampaignState} from './campaign-level.mjs?rev=music900a';
import {availableHeads} from './stack-order.mjs?rev=rotating800a';
import {pick} from '../rules.mjs?rev=music900a';

export function bowlingRound(savedSeed){
 const state=createCampaignState(1000);
 if(savedSeed===state.config.seed)return state;
 const layout=state.config.layout,fans=layout.fans.map(fan=>[...fan]);
 // Leave the opening faces in place. Move the volleyball ahead of the rugby
 // ball at the bottom of the left front stack to reward alternative first shots.
 [fans[0][0],fans[0][1]]=[fans[0][1],fans[0][0]];
 state.config={...state.config,seed:state.config.seed+1,layout:{...layout,fans}};
 return state;
}
export const gates=[1,3,5];
export function matchedSets(state){
 return state.config.inventory.reduce((n,item)=>n+state.collected[item.type],0)/3;
}
export function ballCount(state,opened){
 const sets=matchedSets(state);
 return Math.max(0,1+Math.floor(sets/2)-opened.length);
}
export function accessible(state,opened){
 const heads=availableHeads(state);
 for(const lane of gates){
  if(!opened.includes(lane))for(const id of state.config.layout.fans[lane])heads.delete(id);
 }
 return heads;
}
export function roll(state,opened,lane){
 if(state.status!=='playing'||!gates.includes(lane)||opened.includes(lane)||ballCount(state,opened)<1)return false;
 opened.push(lane);return true;
}
export function collect(state,opened,id){
 if(!accessible(state,opened).has(id))return null;
 return pick(state,id);
}
