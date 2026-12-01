// Guide marks are transparent to input. The original cup buttons and meshes
// keep the same touch targets, including when a player chooses another move.
export function juiceStandCues(layer,project){
 const pieces=new Map(),cups=new Map();
 function arrow(parent){
  const mark=document.createElement('i');
  mark.className='juice-cue';
  mark.setAttribute('aria-hidden','true');
  parent.append(mark);
  return mark;
 }
 function removeCup(side,mark){
  mark.parentElement?.removeAttribute('data-guided');
  mark.remove();
  cups.delete(side);
 }
 function clear(){
  for(const entry of pieces.values())entry.mark.remove();
  pieces.clear();
  for(const [side,mark] of cups)removeCup(side,mark);
 }
 function update(state,groups,guide,rect){
  if(state.status!=='playing'||!guide){
   if(pieces.size||cups.size)clear();
   return;
  }
  for(const [id,entry] of pieces){
   if(guide.ids.includes(id)&&groups.has(id))continue;
   entry.mark.remove();
   pieces.delete(id);
  }
  if(guide.ids.length)rect??=layer.getBoundingClientRect();
  for(const id of guide.ids){
   const group=groups.get(id);
   if(!group)continue;
   let entry=pieces.get(id);
   if(!entry){
    const mark=arrow(layer);
    mark.dataset.itemId=String(id);
    entry={mark};pieces.set(id,entry);
   }
   const {mark}=entry,point=project(group.position);
   const x=Math.round(point.x-rect.left),y=Math.round(point.y-rect.top);
   if(entry.x===x&&entry.y===y&&entry.width===rect.width&&entry.height===rect.height)continue;
   entry.x=x;entry.y=y;entry.width=rect.width;entry.height=rect.height;
   mark.hidden=x<0||y<0||x>rect.width||y>rect.height;
   mark.style.left=x+'px';mark.style.top=y+'px';
   mark.classList.toggle('juice-cue-below',y<38);
  }
  for(const [side,mark] of cups){
   if(!guide.sides.includes(side)||mark.parentElement?.parentElement!==layer)removeCup(side,mark);
  }
  for(const side of guide.sides){
   if(cups.has(side))continue;
   const button=layer.querySelector('button[data-juice-side="'+side+'"]');
   if(!button)continue;
   button.dataset.guided='';
   cups.set(side,arrow(button));
  }
 }
 return {update,clear};
}
