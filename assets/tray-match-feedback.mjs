// Rules and save data clear a triple immediately. Give those three specific
// pieces a short visual handoff above the tray while its slots accept new picks.
export function createTrayMatchFeedback(root) {
  let active = null;

  function clear() {
    if (!active) return;
    for (const animation of active.getAnimations({subtree:true})) animation.cancel();
    active.remove();
    active = null;
  }

  async function play(members, slots, flights, icon, withinTray=false, plated=null) {
    clear();
    const layer = document.createElement('div');
    layer.className = 'tray-match-effect';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;z-index:4;pointer-events:none';
    active = layer;
    root.append(layer);

    const cells = members.map(({index}) => slots[index].getBoundingClientRect());
    const size = Math.min(46, ...cells.map(cell => Math.min(cell.width, cell.height)));
    const step = size * .86;
    const middleX = cells.reduce((sum,r) => sum + r.left + r.width/2, 0) / 3;
    const middleY = withinTray ? cells[0].top + cells[0].height/2 : cells[0].top - size * .53;
    const pieces = members.map(({id,icon:ingredient}, n) => {
      const cell = cells[n];
      const x = middleX + (n-1)*step;
      const piece = new Image();
      piece.src = ingredient ?? icon;
      piece.alt = '';
      piece.className = 'tray-match-piece';
      piece.style.cssText = 'position:absolute;object-fit:contain;pointer-events:none;'
        + 'filter:drop-shadow(0 2px 2px #75491760);opacity:0;'
        + 'left:'+(x-size/2)+'px;top:'+(middleY-size/2)+'px;width:'+size+'px;height:'+size+'px';
      layer.append(piece);
      return {piece, offsetX:cell.left+cell.width/2-x, offsetY:cell.top+cell.height/2-middleY,
        incoming:flights.get(id)?.animation.finished.catch(()=>{})};
    });

    await Promise.all(pieces.map(async ({piece,offsetX,offsetY,incoming}) => {
      if (incoming) await incoming;
      if (active !== layer) return;
      piece.style.opacity = '1';
      await piece.animate([
        {transform:'translate('+offsetX+'px,'+offsetY+'px) scale(.92)'},
        {transform:'translate(0,0) scale(1)'}
      ], {duration:130,easing:'cubic-bezier(.2,.72,.28,1)'}).finished.catch(()=>{});
    }));
    if (active !== layer) return;

    const gleam = document.createElement('i');
    gleam.style.cssText = 'position:absolute;pointer-events:none;border-radius:50%;'
      + 'border:2px solid #fff5c4;box-shadow:0 0 6px #ffbd4990,inset 0 0 4px #fff2ac;'
      + 'left:'+(middleX-size*.60)+'px;top:'+(middleY-size*.38)+'px;width:'+size*1.2+'px;height:'+size*.76+'px';
    layer.prepend(gleam);
    gleam.animate([{transform:'scale(.4)',opacity:0},{offset:.45,opacity:.95},
      {transform:'scale(2)',opacity:0}],{duration:235,easing:'ease-out',fill:'forwards'});
    if (plated) {
      await Promise.all(pieces.map(({piece}, n) => piece.animate([
        {transform:'scale(1)',opacity:1},
        {transform:'translate('+((1-n)*step)+'px,0) scale(.58)',opacity:0}
      ],{duration:140,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})));
      if (active !== layer) return;

      const serving = new Image();
      serving.src = icon;
      serving.alt = '';
      serving.className = 'tray-toast-serving';
      serving.style.cssText = 'position:absolute;object-fit:contain;filter:drop-shadow(0 3px 3px #75491788);'
        + 'left:'+(middleX-size*.66)+'px;top:'+(middleY-size*.66)+'px;width:'+size*1.32+'px;height:'+size*1.32+'px';
      layer.append(serving);
      const target = plated.getBoundingClientRect();
      const dx = target.left+target.width/2-middleX;
      const dy = target.top+target.height/2-middleY;
      await serving.animate([
        {transform:'scale(.55)',opacity:0},
        {offset:.22,transform:'translateY(-4px) scale(1.06)',opacity:1},
        {offset:.62,transform:'translateY(-9px) scale(1)',opacity:1},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.32)',opacity:0},
      ],{duration:560,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{});
      if (active === layer) clear();
      return;
    }

    await Promise.all(pieces.map(({piece}, n) => piece.animate([
      {transform:'scale(1)',opacity:1},
      {transform:'translateY(-2px) scale(1.07)',opacity:1,offset:.4},
      {transform:'translate('+((1-n)*step*.65)+'px,-12px) scale(.55)',opacity:0}
    ],{duration:245,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})));
    if (active === layer) clear();
  }

  return {play, clear};
}
