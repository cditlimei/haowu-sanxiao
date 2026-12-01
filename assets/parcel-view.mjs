import {closedParcels} from './parcel-orders.mjs?rev=marketPilot1';

export function parcelView(field, icon, name, notify, project) {
 const layer = document.createElement('div');
 layer.className = 'parcel-layer';
 field.append(layer);
 const cards = new Map();
 const reveals = new Map();
 let previousRound;
 let inspecting = null;

 function clear() {
  inspecting = null;
  cards.clear();
  reveals.clear();
  layer.replaceChildren();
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
  ticket.append(image, count);
  card.append(ticket);
  const view = {card, count, image};
  card.onclick = () => {
   const state = previousRound;
   if (!state || state.status !== 'playing' || card.disabled || card.hidden) return;
   const mode = state.config.layout.parcelMode;
   if (mode !== 'choice' && mode !== 'sequence') {
    notify('收齐三个' + name(parcel.type) + '，就能拆开这包');
    return;
   }
   inspecting = inspecting === parcel ? null : parcel;
   refresh(state);
   if (inspecting) notify(view.description);
   else notify('封签上显示已收数量');
  };
  layer.append(card);
  return view;
 }
 function refresh(state) {
  if (state !== previousRound) { clear(); previousRound = state; }
  if (!state.config.layout?.parcels) return;
  const closed = closedParcels(state);
  for (const [id, mark] of reveals) {
   if (state.items.some(item => item.id === id)) continue;
   mark.remove(); reveals.delete(id);
  }
  for (const [parcel, {card}] of cards) {
   if (closed.includes(parcel)) continue;
   if (inspecting === parcel) inspecting = null;
   cards.delete(parcel);
   card.disabled = true;
   card.classList.add('unwrapping');
   const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
   card.animate([{opacity:1,scale:1},{opacity:0,scale:1.18,translate:'0 -9px'}],{duration:reduce?0:320}).finished.then(()=>card.remove(),()=>card.remove());
   if (state.status === 'playing') {
    if (state.config.layout.parcelMode === 'picnic') {
     const next = closed.length===2?'再开另一份，凑齐吐司':closed.length===1?'收齐吐司，打开野餐盒':'收好青椒就出发';
     notify(name(parcel.type)+'收齐！'+next);
    } else {
     const head = state.items.find(item => item.id === Number(card.dataset.head));
     if (head && !card.hidden && state.config.layout.parcelMode === 'choice') {
      notify(name(parcel.type) + '收齐，露出了' + name(head.type));
      const mark = document.createElement('span');
      mark.className = 'parcel-reveal'; mark.setAttribute('aria-hidden','true');
      mark.style.left = card.style.left; mark.style.top = card.style.top;
      reveals.set(head.id, mark); layer.append(mark);
      const frames = reduce ? [{opacity:1},{opacity:1}] : [{opacity:1,scale:1.12},{opacity:1,scale:1,offset:.3},{opacity:0,scale:1}];
      mark.animate(frames,{duration:1050}).finished.then(() => {
       mark.remove(); if (reveals.get(head.id) === mark) reveals.delete(head.id);
      });
     } else notify(name(parcel.type) + '收齐，包裹拆开了！');
    }
   }
  }
  const live = new Set(state.items.map(item => item.id));
  for (const parcel of closed) {
   const head = state.config.layout.fans[parcel.lane].findLast(id => live.has(id));
   if (!parcel.ids.includes(head)) continue;
   const view = cards.get(parcel) ?? makeCard(parcel);
   cards.set(parcel,view);
   view.card.dataset.head = String(head);
   const amount = state.tray.filter(item=>item.type===parcel.type).length;
   const mode = state.config.layout.parcelMode;
   const canInspect = mode === 'choice' || mode === 'sequence';
   const contents = canInspect && state.items.find(item => item.id === head);
   const preview = Boolean(contents && inspecting === parcel);
   if (contents) {
    const order = closed.length === 1 ? '最后一包' : mode === 'choice' ? '任选一包先开' : '顺序拆包';
    view.description = order + ' · 还差' + (3-amount) + '个' + name(parcel.type) + '，拆开可取' + name(contents.type);
    view.card.setAttribute('aria-pressed', String(preview));
    view.card.setAttribute('aria-label',view.description);
   } else view.card.setAttribute('aria-label','封签包裹，收齐三个' + name(parcel.type) + '拆开，已取' + amount + '个');
   const shown = preview ? contents.type : parcel.type;
   if (view.shown !== shown) {
    view.image.src = icon(shown);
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
   const point = project(group.position);
   mark.style.left = (point.x-rect.left)+'px'; mark.style.top = (point.y-rect.top)+'px';
  }
  for (const {card} of cards.values()) {
   const group = groups.get(Number(card.dataset.head));
   if (!group || card.hidden) continue;
   const point = project(group.position);
   card.style.left = (point.x - rect.left) + 'px';
   card.style.top = (point.y - rect.top) + 'px';
  }
 }
 return {refresh,position};
}
