// A restored WebGL context has new GPU resources, even though the round is still in memory.
export function watchGraphics(canvases, {onHold, onRestore, onReturn}) {
 const lost = new Set();
 const interrupted = new Set();
 let panel, heading, message, action, waiting, release;

 function show(recovered) {
  heading.textContent = recovered ? '桌面恢复了' : '游戏画面暂时中断';
  message.textContent = recovered ? '准备好了，就接着玩。' : '倒计时已停。画面恢复后可以接着玩，也可以现在重新载入。';
  action.textContent = recovered ? '回到游戏' : '重新载入';
  action.onclick = () => {
   if (!recovered) { location.reload(); return; }
   panel.close();
   panel.remove();
   panel = null;
   release();
   waiting = null;
   onReturn();
  };
 }

 for (const canvas of canvases) {
  canvas.addEventListener('webglcontextlost', event => {
   event.preventDefault();
   lost.add(canvas);
   interrupted.add(canvas);
   if (!panel) {
    waiting = new Promise(resolve => { release = resolve; });
    panel = document.createElement('dialog');
    panel.id = 'graphics-recovery';
    panel.setAttribute('aria-labelledby', 'graphics-recovery-title');
    panel.setAttribute('aria-describedby', 'graphics-recovery-message');
    heading = document.createElement('h2');
    heading.id = 'graphics-recovery-title';
    heading.setAttribute('aria-live', 'polite');
    message = document.createElement('p');
    message.id = 'graphics-recovery-message';
    action = document.createElement('button');
    action.type = 'button';
    panel.append(heading, message, action);
    panel.addEventListener('cancel', event => event.preventDefault());
    document.body.append(panel);
    onHold();
   }
   show(false);
   if (!panel.open) panel.showModal();
  });
  canvas.addEventListener('webglcontextrestored', () => {
   lost.delete(canvas);
   if (!panel || lost.size) return;
   try {
    onRestore(interrupted);
    interrupted.clear();
    show(true);
   } catch (error) {
    console.error('Could not restore the game drawing surface', error);
    show(false);
   }
  });
 }
 return {get active() { return Boolean(panel); }, get waiting() { return waiting; }};
}
