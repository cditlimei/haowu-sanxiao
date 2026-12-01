// An item is earned by matching it on its own market board. Each shelf has its
// own key so finishing stages in separate tabs cannot overwrite another item.
const stock = [
 {level:4, type:6, place:'fruit', caption:'草莓摆上柜台'},
 {level:5, type:3, place:'cup', caption:'茶杯入摊'},
 {level:6, type:11199, place:'flask', caption:'热水瓶上柜'},
];
const sessionStock = new Map();
const isIcon = value => typeof value==='string' && /^data:image\/png;base64,/.test(value) && value.length<180000;

export function marketStallReceipt(state, iconFor, storageName, prefix=''){
 const delivery=stock.find(it=>it.level===state.level);
 if(!delivery || !state.config.layout?.market || state.status!=='won' || !(state.collected[delivery.type]>=3))return null;
 const key=place=>prefix+'goodthings-breakfast-stall-v1-'+place;
 function read(place){
  const id=key(place);
  try{
   const icon=globalThis[storageName].getItem(id);
   if(isIcon(icon))return icon;
  }catch{/* Private browsing may disallow storage. */}
  return sessionStock.get(id);
 }
 const fresh=!read(delivery.place);
 if(fresh){
  const id=key(delivery.place),icon=iconFor(delivery.type);
  if(!isIcon(icon))return null;
  try{
   globalThis[storageName].setItem(id,icon);
   sessionStock.delete(id);
  }catch{sessionStock.set(id,icon);}
 }
 const earned=stock.map(it=>({...it,icon:read(it.place)})).filter(it=>it.icon);
 return {level:state.level,delivery,earned,fresh,open:earned.length===stock.length};
}

function element(tag,cls,txt){
 const el=document.createElement(tag);
 el.className=cls;
 if(txt)el.textContent=txt;
 return el;
}

export function showMarketStall(receipt,modal,origin){
 if(!receipt)return;
 const {level,earned,delivery,fresh,open}=receipt;
 modal.classList.add('market-victory');
 const scene=modal.querySelector('#market-stall');
 scene.replaceChildren();
 scene.dataset.count=String(earned.length);
 const title=modal.querySelector('#modal-title'),text=modal.querySelector('#modal-text');
 title.textContent=open?'早餐摊开张啦！':'我的早餐摊';
 text.textContent='第 '+level+' 关完成 · '+(fresh?delivery.caption:'已摆上 '+earned.length+' 样好物');
 scene.setAttribute('aria-label','早餐摊已摆上 '+earned.length+' 样好物');
 const addImage=(part,cls)=>{
  const img=element('img','stall-item '+cls);
  img.src=part.icon;
  img.alt='';
  scene.append(img);
  return img;
 };
 let arrival;
 for(const part of earned){
  if(part.place==='fruit'){
   const plate=element('div','stall-fruit-plate');
   scene.append(plate);
   addImage(part,'stall-fruit stall-fruit-back');
   addImage(part,'stall-fruit stall-fruit-left');
  }
  const img=addImage(part,'stall-'+part.place);
  if(part.place===delivery.place)arrival=img;
 }
 if(open){
  const table=element('div','stall-table');
  table.setAttribute('aria-hidden','true');
  scene.append(table);
  const sign=element('div','stall-sign','今日开张');sign.setAttribute('aria-hidden','true');
  scene.append(sign);
 }
 if(!fresh||!arrival||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const target=arrival.getBoundingClientRect();
 const dx=origin.left+origin.width/2-target.left-target.width/2;
 const dy=origin.top+origin.height/2-target.top-target.height/2;
 arrival.animate([
  {transform:`translate(${dx}px,${dy}px) scale(.72) rotate(-13deg)`,opacity:0},
  {offset:.15,opacity:1},
  {offset:.72,transform:'translate(0,-12px) scale(1.09) rotate(3deg)',opacity:1},
  {transform:'none',opacity:1}
 ],{duration:740,easing:'cubic-bezier(.17,.69,.28,1)',fill:'backwards'});
}
