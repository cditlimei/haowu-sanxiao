import {availableHeads} from './stack-order.mjs?rev=juice569a';
import {juiceCharges} from './juice-stand.mjs';

// Choose a visible next action after a pick, pour, shuffle, or restored game.
export function juiceGuide(state,stand,shortName){
 const guide=(kind,text,ids=[],sides=[])=>({kind,text,ids,sides});
 const opened=state.juicePours,charges=juiceCharges(state,stand);
 const closed=stand.trays.filter(t=>!opened.includes(t.side));
 const held=state.tray.filter(i=>i.type===stand.orangeType).length;
 if(charges>0){
  let text='果汁好了，选一只杯子倒汁';
  if(closed.length===1)text='果汁好了，点'+(closed[0].side==='left'?'左':'右')+'边的空杯';
  else if(charges===2)text='两杯果汁都好了，选一边先倒';
  return guide('pour',text,[],closed.map(t=>t.side));
 }
 const heads=availableHeads(state),items=new Map(state.items.map(i=>[i.id,i.type]));
 const visible=[...heads];
 const preview=opened.map(side=>stand.trays.find(t=>t.side===side)).findLast(t=>heads.has(t.previewId));
 const oranges=visible.filter(id=>items.get(id)===stand.orangeType);
 function next(){
  if(preview&&(!closed.length||!held))return guide('pick',shortName(preview)+'露出来了，点它就能拿',[preview.previewId]);
  if(!closed.length)return guide('finish','看上面的清单，找三个一样的');
  if(oranges.length){
   const text=held||opened.length?'再点 '+(3-held)+' 个橘子，榨一杯果汁':'点橘子，凑齐 3 个就能榨汁';
   return guide('orange',text,oranges);
  }
  // Find the least-covered orange. Only mark the exposed top of its own pile.
  let nearest=Infinity,covers=[];
  for(const fan of state.config.layout.fans){
   const pile=fan.filter(id=>items.has(id));
   const top=pile.at(-1);
   if(!heads.has(top))continue;
   const index=pile.findLastIndex(id=>items.get(id)===stand.orangeType);
   if(index<0)continue;
   const depth=pile.length-1-index;
   if(depth<nearest){nearest=depth;covers=[];}
   if(depth===nearest)covers.push(top);
  }
  if(covers.length)return guide('uncover','橘子压在下面，先点箭头指的物件',covers);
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
