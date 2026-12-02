import {teaOrderWaiting} from './assets/tea-queue.mjs';
import {toastIngredient,findToastOrder} from './assets/toast-orders.mjs';
import {fullShelfSide,shelfCandidates} from './assets/balance-shelf.mjs';
import {phraseMembers} from './assets/ninth-hundred.mjs';
import {coveredBoard} from './assets/eighth-hundred.mjs?rev=rotating800a';
import {bellPlan} from './assets/juice-bell.mjs';
import {closedStallLane} from './assets/two-stall.mjs';
import {closedJuiceTrays} from './assets/juice-stand.mjs';
import {hasAnchorPair} from './assets/balloon-wind.mjs';
import {shelfCapacity} from './assets/gift-shelf.mjs';
import {kitMembers} from './assets/ball-kit.mjs';
import {relayItems} from './assets/stage-relay.mjs';
import {availableHeads,breakfastBoard} from './assets/stack-order.mjs?rev=twoStalls';
import {getLevel,ITEMS} from './data/levels.mjs';
import {closedParcels,sealedIds} from './assets/parcel-orders.mjs?rev=marketPilot1';
function windStalled(s){return s.config.layout?.balloons&&availableHeads(s).size===0;}
function complete(s){return s.goals.every(g=>s.collected[g.type]>=g.count)&&!closedParcels(s).length;}
export function createState(level=1,variant,config=getLevel(level,variant)){
 const carried=config.layout?.market?.initialTray??[];
 let id=0;
 const items=config.inventory.flatMap(({type,count})=>
  Array.from({length:count-carried.filter(t=>t===type).length},()=>({id:id++,type})));
 const tray=carried.map(type=>({id:id++,type}));
 return {level,config,items,tray,...(config.layout?.flipRack?{rackSide:null}:{}),...(config.layout?.juiceStand?{juicePours:[],juiceBellUsed:false,juiceBellGroups:0}:{}),collected:Array(ITEMS.length).fill(0),goals:config.goals.map(g=>({...g})),status:'ready',remaining:config.seconds,frozen:0,uses:{...config.boosters},last:null};
}
export function settledGoalRemaining(s,type){
 const goal=s.goals.find(goal=>goal.type===type);
 return goal?Math.max(0,goal.count-s.collected[type]):0;
}
export function remainingGoal(s,type){
 const pending=s.tray.filter(item=>item.type===type).length;
 return Math.max(0,settledGoalRemaining(s,type)-pending);
}
export function resolvedSets(s){
 const total=s.config.inventory.reduce((n,row)=>n+s.collected[row.type],0);
 const served=s.config.layout?.breakfast?s.collected[s.config.layout.breakfast[0]]:0;
 return (total+served)/3;
}
export function blockedTeaPick(s,item){
 return teaOrderWaiting(s.config.layout?.teaQueue,s.collected,item.type)&&s.tray.filter(piece=>piece.type===item.type).length===2;
}
function serve(s,item,partner){
 const fromBoard=[item,partner];s.items=s.items.filter(i=>!fromBoard.includes(i));
 for(const food of fromBoard)s.collected[food.type]++;
 s.last=null;
 if(complete(s))s.status='won';
 return {item,type:item.type,fromBoard,served:true,matched:true};
}
export function pick(s,id){
 if(s.status!=='playing')return null;
 if(availableHeads(s)?.has(id)===false)return null;
 const i=s.items.findIndex(x=>x.id===id);if(i<0)return null;
 if(fullShelfSide(s,s.items[i])!==null||blockedTeaPick(s,s.items[i]))return null;
 if(s.config.layout?.breakfast?.includes(s.items[i].type)){
  const partner=breakfastBoard(s).partners.get(id);
  return partner?serve(s,s.items[i],partner):null;
 }
 const [item]=s.items.splice(i,1);s.tray.push(item);s.last=item;
 const matches=s.tray.filter(x=>x.type===item.type);let matched=false;
 let kitScored=false;
 const kit=s.config.layout?.ballKit;
 let phrase=null,toastOrder=null,toastMembers=null;
 if(s.config.layout?.toastOrders&&toastIngredient(item.type)){
  const group=findToastOrder(s.tray,s.collected,item,piece=>piece.type);
  if(group){
   const used=new Set(group.members);
   s.tray=s.tray.filter(piece=>!used.has(piece));
   for(const piece of group.members)s.collected[piece.type]++;
   s.last=null;matched=true;toastOrder=group.recipe.name;toastMembers=group.members;
  }
 }else if(s.config.layout?.duet?.includes(item.type)){
  const group=phraseMembers(s.tray);
  if(group){phrase=group.map(i=>i.type);s.tray=s.tray.filter(i=>!group.includes(i));for(const type of phrase)s.collected[type]++;s.last=null;matched=true;}
 }else if(kit?.includes(item.type)){
  const group=kitMembers(kit,s.tray,i=>i.type);
  if(group){s.tray=s.tray.filter(i=>!group.includes(i));for(const t of kit)s.collected[t]++;s.last=null;matched=true;kitScored=true;}
 }else if(matches.length===3){s.tray=s.tray.filter(x=>x.type!==item.type);s.collected[item.type]+=3;s.last=null;matched=true;}
 if(complete(s))s.status='won';
 else if(s.tray.length>=shelfCapacity(s.config.layout?.shelfKeys,s.collected,s.config.capacity)||windStalled(s))s.status='lost';
 return {item,matched,...(toastOrder?{toastOrder,toastMembers}:{}),...(phrase?{phrase}:{}),...(kitScored?{kitScored}: {})};
}
export function ringJuiceBell(s){
 const groups=bellPlan(s);
 if(!groups.length)return groups;
 const removed=new Set(groups.flatMap(group=>[...group.fromBoard,...group.fromTray]));
 s.items=s.items.filter(item=>!removed.has(item));
 s.tray=s.tray.filter(item=>!removed.has(item));
 for(const group of groups)s.collected[group.type]+=3;
 s.last=null;
 s.juiceBellUsed=true;
 s.juiceBellGroups=groups.length;
 if(complete(s))s.status='won';
 return groups;
}
export function undo(s){if(s.status!=='playing'||!s.last||s.uses.undo<=0)return null;const i=s.tray.findIndex(x=>x.id===s.last.id);if(i<0)return null;const [item]=s.tray.splice(i,1);s.items.push(item);s.last=null;s.uses.undo--;return item;}
export function tick(s,dt){if(s.status!=='playing'||!Number.isFinite(dt)||dt<0)return;const freeze=Math.min(s.frozen,dt);s.frozen-=freeze;s.remaining=Math.max(0,s.remaining-(dt-freeze));if(s.remaining===0)s.status='timeout';}

export function vacuum(s){
 if(s.status!=='playing'||s.uses.hint<=0)return null;
 const openGoals=s.goals.filter(goal=>s.collected[goal.type]<goal.count);
 const goal=openGoals.find(({type})=>remainingGoal(s,type)>=3)??openGoals[0];
 if(!goal&&!closedParcels(s).length)return null;

 const targets=new Set([goal?.type,...openGoals.map(g=>g.type),...(s.config.layout?.juiceStand?[s.config.layout.juiceStand.orangeType]:[]),...closedParcels(s).map(p=>p.type)]);
 let result=null;
 for(const type of targets){
  if(type===undefined)continue;
  result=collectTriple(s,type);
  if(result||(!s.config.layout?.carousel&&!s.config.layout?.juiceStand&&!s.config.layout?.stallGates&&!s.config.layout?.market?.baskets.length&&!s.config.layout?.balloons&&!s.config.layout?.parcels&&!s.config.layout?.stageRelay&&!s.config.layout?.breakfast&&!s.config.layout?.balanceShelf&&!s.config.layout?.toastOrders&&!s.config.layout?.teaQueue))break;
 }
 if(result)s.uses.hint--;
 return result;
}
export function clearStarStack(s,id){
 if(!s.config.layout?.chainStacks||s.status!=='playing'||!s.uses.star||!availableHeads(s).has(id))return null;
 if(resolvedSets(s)<(s.config.layout.starAfter??2))return null;
 const item=s.items.find(it=>it.id===id);
 const result=collectTriple(s,item.type,id);
 if(result)s.uses.star--;
 return result;
}
function collectTriple(s,type,preferredId){
 if(teaOrderWaiting(s.config.layout?.teaQueue,s.collected,type))return null;
 const balloons=s.config.layout?.balloons;
 if(balloons?.includes(type)&&!hasAnchorPair(balloons,s.tray.map(i=>i.type)))return null;
 if(s.config.layout?.breakfast?.includes(type)){
  const pairs=breakfastBoard(s).partners;
  const item=s.items.find(i=>i.type===type&&pairs.has(i.id)&&(preferredId===undefined||i.id===preferredId));
  return item?serve(s,item,pairs.get(item.id)):null;
 }
 if(s.config.layout?.toastOrders&&toastIngredient(type)){
  const selected=s.items.find(item=>item.id===preferredId)??s.tray.find(item=>item.type===type)??s.items.find(item=>item.type===type);
  if(!selected)return null;
  const group=findToastOrder([...s.tray,...s.items],s.collected,selected,item=>item.type,s.tray);
  if(!group)return null;
  const used=new Set(group.members),fromBoard=s.items.filter(item=>used.has(item));
  s.items=s.items.filter(item=>!used.has(item));s.tray=s.tray.filter(item=>!used.has(item));
  if(used.has(s.last))s.last=null;
  for(const item of group.members)s.collected[item.type]++;
  if(complete(s))s.status='won';
  return {type,fromBoard,toastOrder:group.recipe.name};
 }
 const kit=s.config.layout?.ballKit;
 if(kit?.includes(type)||s.config.layout?.duet?.includes(type)){
  const preferred=s.items.find(i=>i.id===preferredId);
  const pool=[...(preferred?[preferred]:[]),...s.tray,...s.items.filter(i=>i!==preferred)];
  const group=kit?kitMembers(kit,pool,i=>i.type):phraseMembers(pool);
  if(!group)return null;
  const fromBoard=s.items.filter(i=>group.includes(i));
  s.items=s.items.filter(i=>!group.includes(i));s.tray=s.tray.filter(i=>!group.includes(i));
  if(group.includes(s.last))s.last=null;
  for(const it of group)s.collected[it.type]++;
  if(complete(s))s.status='won';
  return {type,fromBoard,...(kit?{kitScored:true}:{phrase:group.map(i=>i.type)})};
 }
 const fromTray=s.tray.filter(item=>item.type===type);
 const gates=s.config.layout;
 const sealed=gates?.parcels||gates?.market?.baskets.length||gates?.juiceStand?sealedIds(s):null;
 if(gates?.juiceStand)for(const tray of closedJuiceTrays(s))for(const id of tray.ids)sealed.add(id);
 const closedLane=closedStallLane(gates?.stallGates,s.collected);
 const blockedStall=closedLane===null?null:new Set(gates.fans[closedLane]);
 const active=s.config.layout?.stageRelay?relayItems(s):null;
 const lid=gates?.carousel?coveredBoard(s)?.pieces:null;
 const candidates=s.items.filter(item=>item.type===type&&!lid?.includes(item.id)&&!sealed?.has(item.id)&&!blockedStall?.has(item.id)&&(!active||active.has(item.id)));
 if(preferredId!==undefined)candidates.sort((a,b)=>Number(b.id===preferredId)-Number(a.id===preferredId));
 const fromBoard=shelfCandidates(s,type,candidates,preferredId).slice(0,3-fromTray.length);
 if(fromBoard.length+fromTray.length!==3)return null;

 const cleared=new Set(fromBoard.map(item=>item.id));
 s.items=s.items.filter(item=>!cleared.has(item.id));
 s.tray=s.tray.filter(item=>item.type!==type);
 if(s.last?.type===type)s.last=null;
 s.collected[type]+=3;
 if(complete(s))s.status='won';
 else if(windStalled(s))s.status='lost';
 return {type,fromBoard};
}
