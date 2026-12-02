import {availableHeads} from './stack-order.mjs?rev=rotating800a';
import {closedParcels} from './parcel-orders.mjs?rev=marketPilot1';

export const coveredPickGuideMs=2600;
const sealRevealMs=2600;

export function parcelView(field, icon, name, notify, project, pickPoint) {
 const layer = document.createElement('div');
 layer.className = 'parcel-layer';
 field.append(layer);
 const cards = new Map();
 const reveals = new Map();
 let previousRound;
 let previousClosed = [];
 let inspecting = null;
 let coveredGuide = null;
 let pausedReveal = null;

 function clear() {
  inspecting = null;
  coveredGuide = null;
  pausedReveal = null;
  cards.clear();
  reveals.clear();
  previousClosed = [];
  layer.replaceChildren();
 }
 function markItem(id,reduce,kind='hint') {
  reveals.get(id)?.remove();
  const mark = document.createElement('span');
  mark.className = 'parcel-reveal'; mark.setAttribute('aria-hidden','true');
  const duration = kind==='covered'?coveredPickGuideMs:kind==='revealed'?sealRevealMs:1050;
  const sustained = kind!=='hint';
  if (kind==='revealed') mark.dataset.revealedItem = String(id);
  mark.style.visibility = 'hidden';
  reveals.set(id, mark); layer.append(mark);
  const frames = reduce ? [{opacity:1},{opacity:1}] : [
   {opacity:1,scale:1.12},{opacity:1,scale:1,offset:sustained ? .12 : .3},
   ...(sustained ? [{opacity:1,scale:1,offset:.86}] : []),{opacity:0,scale:1}
  ];
  mark.animate(frames,{duration}).finished.then(() => {
   mark.remove();
   if(reveals.get(id)===mark)reveals.delete(id);
   if(coveredGuide?.mark===mark)coveredGuide=null;
  });
  return mark;
 }
 function guideNextSeal(state, next, opened) {
  const available = availableHeads(state);
  const targets = state.items.filter(item => item.type === next.type && available?.has(item.id));
  const target = targets.find(item => opened.ids.includes(item.id)) ?? targets[0];
  const need = 3-state.tray.filter(item=>item.type===next.type).length;
  const label = name(next.type);
  if (target) markItem(target.id,matchMedia('(prefers-reduced-motion: reduce)').matches);
  notify(target ? '再收'+need+'个'+label+'，打开第二包' : label+'还在下层，先取堆顶物件',target?'第二包差'+need+'\n'+label:'先清堆顶\n找'+label);
 }
 function makeCard(parcel) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'sealed-parcel';
  const ticket = document.createElement('span');
  ticket.className = 'parcel-ticket';
  const image = document.createElement('img');
  image.alt = '';
  image.src = icon(parcel.type);
  const count = document.createElement('b');
  const label = document.createElement('span');
  label.className = 'parcel-name';
  label.setAttribute('aria-hidden','true');
  ticket.append(label, image, count);
  const step = document.createElement('span');
  step.className = 'parcel-step';
  step.hidden = true;
  step.setAttribute('aria-hidden','true');
  card.append(step, ticket);
  const view = {card, count, image, step, label};
  card.onclick = () => {
   const state = previousRound;
   if (!state || state.status !== 'playing' || card.disabled || card.hidden) return;
   const mode = state.config.layout.parcelMode;
   if (!['choice','sequence','picnic'].includes(mode)) {
    notify('收齐三个' + name(parcel.type) + '，就能拆开这包');
    return;
   }
   inspecting = inspecting === parcel ? null : parcel;
   refresh(state);
   if (inspecting) notify(view.description,view.compact);
   else notify('封签上显示已收数量','已收数量\n见封签');
  };
  layer.append(card);
  return view;
 }
 function refresh(state) {
  if (state !== previousRound) { clear(); previousRound = state; }
  const available = reveals.size ? availableHeads(state) : null;
  for (const [id, mark] of reveals) {
   const sealedAgain = mark.dataset.revealedItem && !available?.has(id);
   if (!sealedAgain && state.items.some(item => item.id === id)) continue;
   mark.remove(); reveals.delete(id);
  }
  if (!state.config.layout?.parcels) return;
  const closed = closedParcels(state);
  const sequence = state.config.layout.parcelMode === 'sequence';
  const justOpened = sequence && previousClosed.find(parcel => !closed.includes(parcel));
  previousClosed = closed;
  for (const [parcel, {card}] of cards) {
   if (closed.includes(parcel)) continue;
   if (inspecting === parcel) inspecting = null;
   cards.delete(parcel);
   card.disabled = true;
   card.classList.add('unwrapping');
   const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
   card.animate([{opacity:1,scale:1},{opacity:0,scale:1.18,translate:'0 -9px'}],{duration:reduce?0:320}).finished.then(()=>card.remove(),()=>card.remove());
   if (state.status === 'playing') {
    const id = Number(card.dataset.head);
    const head = !card.hidden && availableHeads(state)?.has(id) && state.items.find(item => item.id===id);
    if (head && (!sequence || !closed.length)) markItem(id,reduce,'revealed');
    if (state.config.layout.parcelMode === 'picnic') {
     const remainingSide = state.config.layout.parcels.slice(0,2).find(p=>closed.includes(p));
     const next = remainingSide?'再收'+name(remainingSide.type)+'，打开另一包':closed.length?'收齐吐司，打开野餐盒':'收好青椒就出发';
     notify(name(parcel.type)+'收齐！'+next,remainingSide?'下一包\n收'+name(remainingSide.type):closed.length?'野餐主盒\n收吐司':'最后收青椒');
    } else {
     if (head && (!sequence || !closed.length)) {
      notify(name(parcel.type) + '收齐，露出了' + name(head.type),'拆开露出\n'+name(head.type));
     } else if (!sequence || !closed.length) notify(name(parcel.type) + '收齐，包裹拆开了！');
    }
   }
  }
  if (justOpened && closed.length === 1 && state.status === 'playing') guideNextSeal(state,closed[0],justOpened);
  const live = new Set(state.items.map(item => item.id));
  for (const parcel of closed) {
   const head = state.config.layout.fans[parcel.lane].findLast(id => live.has(id));
   if (!parcel.ids.includes(head)) continue;
   const view = cards.get(parcel) ?? makeCard(parcel);
   cards.set(parcel,view);
   view.card.dataset.head = String(head);
   const amount = state.tray.filter(item=>item.type===parcel.type).length;
   const mode = state.config.layout.parcelMode;
   const canInspect = ['choice','sequence','picnic'].includes(mode);
   const contents = canInspect && state.items.find(item => item.id === head);
   const preview = Boolean(contents && inspecting === parcel);
   if (contents) {
    const picnicMain = mode === 'picnic' && parcel === state.config.layout.parcels[2];
    const first = state.config.layout.parcels[0] === parcel;
    const step = mode === 'picnic' ? '' : closed.length === 1 ? '接着开'
     : mode === 'choice' ? '任选' : first ? '先开' : '后开';
    view.step.hidden = !step;
    if (step) {
     view.card.dataset.step = step;
     view.step.textContent = preview ? step + ' · ' + amount + '/3' : step;
    }
    const order = step || (picnicMain ? '野餐主盒' : '野餐配菜包');
    view.description = order + ' · 还差' + (3-amount) + '个' + name(parcel.type) + '，拆开可取' + name(contents.type);
    view.compact = '包内可取\n'+name(contents.type);
    view.card.setAttribute('aria-pressed', String(preview));
    view.card.setAttribute('aria-label',view.description);
   } else view.card.setAttribute('aria-label','封签包裹，收齐三个' + name(parcel.type) + '拆开，已取' + amount + '个');
   const shown = preview ? contents.type : parcel.type;
   if (view.shown !== shown) {
    view.image.src = icon(shown);
    view.label.textContent = name(shown);
    view.shown = shown;
   }
   view.count.textContent = preview ? '包内' : amount + '/3';
  }
  // Undo can put a loose item back on top of a buried seal.
  for (const [parcel,{card}] of cards) {
   const head = state.config.layout.fans[parcel.lane].findLast(id=>live.has(id));
   card.hidden = !parcel.ids.includes(head);
   if (card.hidden && inspecting === parcel) inspecting = null;
  }
 }
 function position(state,groups) {
  layer.hidden = state.status !== 'playing';
  if (layer.hidden || (!cards.size && !reveals.size)) return;
  const rect = field.getBoundingClientRect();
  for (const [id, mark] of reveals) {
   const group = groups.get(id);
   if (!group) continue;
   const centre = project(group.position);
   const cache = mark.pickAnchor;
   if (!cache || cache.x !== centre.x || cache.y !== centre.y || cache.width !== rect.width ||
       cache.height !== rect.height || cache.count !== state.items.length) {
    mark.pickAnchor = {x:centre.x,y:centre.y,width:rect.width,height:rect.height,count:state.items.length,point:pickPoint(group)};
   }
   const point = mark.pickAnchor.point;
   mark.style.visibility = point ? 'visible' : 'hidden';
   if (point) {
    const origin = layer.getBoundingClientRect();
    mark.style.left = (point.x-origin.left)+'px'; mark.style.top = (point.y-origin.top)+'px';
   }
  }
  for (const {card} of cards.values()) {
   const group = groups.get(Number(card.dataset.head));
   if (!group || card.hidden) continue;
   const point = project(group.position);
   card.style.left = (point.x - rect.left) + 'px';
   card.style.top = (point.y - rect.top) + 'px';
   const box = card.getBoundingClientRect();
   // Keep clipped seals out of the tab order until their pile is back in view.
   const outside = box.right <= rect.left || box.left >= rect.right ||
    box.bottom <= rect.top || box.top >= rect.bottom;
   if (card.inert !== outside) card.inert = outside;
  }
 }
 function showTip(state){
  const {parcels,parcelMode}=state.config.layout;
  const closed=closedParcels(state);
  if(!closed.length){notify('包裹都已拆开，继续收齐盘面目标','包裹已开\n收齐目标');return;}
  if(parcelMode==='choice'&&closed.length>1){
   const buried=closed.map(parcel=>state.config.layout.fans[parcel.lane].findLast(id=>state.items.some(item=>item.id===id)))
    .find((head,index)=>head!==undefined&&!closed[index].ids.includes(head));
   if(buried!==undefined){
    pointTo(buried);
    notify('先取圈出的散件，露出另一只封签','取圈出散件\n露出封签');
    return;
   }
   notify(closed.map(p=>name(p.type)).join('、')+'各拆一包，先后由你选','两包任选\n点封签预览');return;
  }
  if(parcelMode==='picnic'&&closed.length===parcels.length){
   notify('点封签看包内，番茄或鸡蛋任选先收','点封签\n看包内');return;
  }
  const type=closed[0].type,label=name(type),need=3-state.tray.filter(item=>item.type===type).length;
  const order=closed.length===1&&parcels.length>1?'最后一包':'先拆这包';
  notify(order+'：再收'+need+'个'+label,order+'\n'+label+'差'+need);
 }
 function pauseReveal(){
  const active = [...reveals].findLast(([,mark])=>mark.dataset.revealedItem);
  pausedReveal = active?.[0] ?? null;
  if (!active) return;
  const [id,mark] = active;
  reveals.delete(id);
  mark.remove();
 }
 function resumeReveal(state){
  const id = pausedReveal;
  pausedReveal = null;
  if (id===null || !availableHeads(state)?.has(id)) return false;
  const item = state.items.find(item=>item.id===id);
  if (!item) return false;
  const label = name(item.type);
  markItem(id,matchMedia('(prefers-reduced-motion: reduce)').matches,'revealed');
  notify('刚拆开的包裹露出了'+label,'拆开露出\n'+label);
  return true;
 }
 function clearCoveredGuide(){
  if(!coveredGuide)return;
  const {id,mark}=coveredGuide;
  if(reveals.get(id)===mark)reveals.delete(id);
  mark.remove();
  coveredGuide=null;
 }
 function pointTo(id,covered=false) {
  if(covered)clearCoveredGuide();
  const mark=markItem(id,matchMedia('(prefers-reduced-motion: reduce)').matches,covered?'covered':'hint');
  if(covered)coveredGuide={id,mark};
 }
 function containsMarker(id,x,y) {
  const mark=reveals.get(id);
  if (!mark || mark.style.visibility!=='visible') return false;
  const box=mark.getBoundingClientRect();
  if (!box.width || !box.height) return false;
  const dx=2*(x-box.left)/box.width-1,dy=2*(y-box.top)/box.height-1;
  return dx*dx+dy*dy<=1;
 }
 function revealedPoint(){
  const mark=[...reveals.values()].findLast(mark=>mark.dataset.revealedItem&&mark.style.visibility==='visible');
  return mark?.pickAnchor?.point ?? null;
 }
 return {refresh,position,showTip,pointTo,containsMarker,clearCoveredGuide,pauseReveal,resumeReveal,revealedPoint};
}
