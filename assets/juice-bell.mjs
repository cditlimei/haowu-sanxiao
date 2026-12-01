import {availableHeads} from './stack-order.mjs?rev=juice569a';

// Re-evaluate exposed pieces after each triple. Juice earned this way never
// opens a tray automatically, so sealed items stay out of every wave.
export function bellPlan(state){
 const stand=state.config.layout?.juiceStand;
 if(!stand||state.status!=='playing'||state.juiceBellUsed)return [];
 const priority=[...stand.trays.map(tray=>tray.revealType),stand.orangeType];
 const board={...state},groups=[];
 for(let wave=0;wave<3;wave++){
  const heads=availableHeads(board);
  const top=board.items.filter(item=>heads.has(item.id)).sort((a,b)=>a.id-b.id);
  const candidates=new Map();
  for(const item of [...board.tray,...top]){
   if(!candidates.has(item.type))candidates.set(item.type,[]);
   candidates.get(item.type).push(item);
  }
  const types=[...new Set([...priority,...candidates.keys()])];
  const type=types.find(t=>candidates.get(t)?.length>=3);
  if(type===undefined)break;
  const triple=new Set(candidates.get(type).slice(0,3));
  const fromTray=board.tray.filter(item=>triple.has(item));
  const fromBoard=top.filter(item=>triple.has(item));
  groups.push({type,fromTray,fromBoard});
  board.tray=board.tray.filter(item=>!triple.has(item));
  board.items=board.items.filter(item=>!triple.has(item));
 }
 return groups;
}
