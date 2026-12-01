import {availableHeads} from './stack-order.mjs?rev=juice569a';
import {juiceCharges,readyJuiceTrays,recipes} from './juice-stand.mjs?rev=fresh569c';

// Choose a visible next action after a pick, pour, shuffle, or restored game.
export function juiceGuide(state,stand,shortName,preferredSide=null){
 const guide=(kind,text,ids=[],sides=[])=>({kind,text,ids,sides});
 const opened=state.juicePours,charges=juiceCharges(state,stand);
 const closed=stand.trays.filter(t=>!opened.includes(t.side));
 const held=state.tray.filter(i=>i.type===stand.orangeType).length;
 if(charges>0){
  let text='果汁好了，选一只杯子倒汁';
  if(closed.length===1)text='果汁好了，点'+(closed[0].side==='left'?'左':'右')+'边的空杯';
  else if(charges===2)text='两杯果汁都好了，选一边先倒';
  return guide('pour',text,[],readyJuiceTrays(state,stand).map(t=>t.side));
 }
 const heads=availableHeads(state),items=new Map(state.items.map(i=>[i.id,i.type]));
 const visible=[...heads];
 const preview=opened.map(side=>stand.trays.find(t=>t.side===side)).findLast(t=>heads.has(t.previewId));
 const wants=closed.map(t=>t.recipe?recipes[t.recipe].type:stand.orangeType);
 const selected=closed.find(t=>t.side===preferredSide&&t.recipe);
 const selectedType=selected&&recipes[selected.recipe].type;
 // Only commit the hint to a fruit if an open pile still contains it.
 const reachable=selected&&state.config.layout.fans.some(fan=>heads.has(fan.findLast(id=>items.has(id)))&&fan.some(id=>items.get(id)===selectedType));
 const targetTypes=reachable?[selectedType]:wants;
 const candidates=visible.filter(id=>targetTypes.includes(items.get(id)));
 const chosen=candidates.sort((a,b)=>state.tray.filter(i=>i.type===items.get(b)).length-state.tray.filter(i=>i.type===items.get(a)).length)[0];
 const fruitType=items.get(chosen)??wants[0],oranges=candidates.filter(id=>items.get(id)===fruitType);
 function next(){
  if(preview&&!reachable&&(!closed.length||!held))return guide('pick',shortName(preview)+'露出来了，点它就能拿',[preview.previewId]);
  if(!closed.length)return guide('finish','看上面的清单，找三个一样的');
  if(oranges.length){
   const text=held||opened.length?'再点 '+(3-held)+' 个橘子，榨一杯果汁':'点橘子，凑齐 3 个就能榨汁';
   return guide('orange',stand.trays[0].recipe?'再收 '+(3-state.tray.filter(i=>i.type===fruitType).length)+' 个'+(fruitType===6?'草莓':'橘子'):text,oranges);
  }
  // Find the least-covered orange. Only mark the exposed top of its own pile.
  let nearest=Infinity,covers=[];
  for(const fan of state.config.layout.fans){
   const pile=fan.filter(id=>items.has(id));
   const top=pile.at(-1);
   if(!heads.has(top))continue;
   const index=pile.findLastIndex(id=>targetTypes.includes(items.get(id)));
   if(index<0)continue;
   const depth=pile.length-1-index;
   if(depth<nearest){nearest=depth;covers=[];}
   if(depth===nearest)covers.push(top);
  }
  if(covers.length&&reachable)return guide('uncover','先取箭头所指的物件，下面有'+recipes[selected.recipe].fruit,covers);
  if(covers.length)return guide('uncover',stand.trays[0].recipe?'挪开箭头所指的物件找水果':'橘子压在下面，先点箭头指的物件',covers);
  return guide('finish','看上面的清单，找三个一样的');
 }
 const target=next();
 if(state.tray.length<state.config.capacity-1||!target.ids.length)return target;
 const safe=visible.filter(id=>state.tray.filter(i=>i.type===items.get(id)).length===2);
 const safeTargets=target.ids.filter(id=>safe.includes(id));
 if(safeTargets.length)return {...target,ids:safeTargets};
 if(safe.length)return guide('space','只剩一格，点箭头指的物件凑成三个',safe);
 return guide('space','只剩一格，先检查收纳槽');
}
