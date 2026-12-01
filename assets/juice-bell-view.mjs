import {bellPlan} from './juice-bell.mjs';

const chainNames=['出餐！','二连出餐！','三连出餐！'];
function element(tag,cls,txt){
 const node=document.createElement(tag);node.className=cls;
 if(txt)node.textContent=txt;
 return node;
}
export function juiceBellView(field,icon,name,ring,tone){
 const rail=element('section','bell-rail');rail.hidden=true;
 const button=element('button','service-bell');button.id='juice-bell';button.type='button';
 const brass=element('i','bell-model');brass.setAttribute('aria-hidden','true');
 brass.append(element('i','bell-foot'),element('i','bell-dome'),element('i','bell-pin'));
 const label=element('span','bell-label'),title=element('b','','出餐铃'),budget=element('small','','每局一响');
 label.append(title,budget);button.append(brass,label);button.onclick=ring;
 const order=element('div','bell-order');
 const words=element('div','bell-words'),count=element('b',''),detail=element('small','');
 words.setAttribute('aria-live','polite');words.append(count,detail);
 const tickets=element('div','bell-tickets');tickets.setAttribute('aria-hidden','true');
 const slots=Array.from({length:3},()=>{
  const slot=element('span','bell-ticket'),im=new Image();im.alt='';slot.append(im);tickets.append(slot);return slot;
 });
 order.append(words,tickets);rail.append(button,order);field.after(rail);
 const overlay=element('div','bell-effect');overlay.hidden=true;overlay.setAttribute('aria-hidden','true');field.parentElement.append(overlay);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=null,batch=null,lastTypes='',lastCount='',lastDetail='';
 function stop(){
  if(!batch)return;
  for(const timer of batch.timers)clearTimeout(timer);
  for(const animation of batch.animations)animation.cancel();
  overlay.replaceChildren();overlay.hidden=true;
  const active=batch;batch=null;button.dataset.animating='false';
  field.inert=false;field.parentElement.querySelector('footer').inert=false;
  active.complete();active.resolve();
 }
 function refresh(state){
  if(current!==state){stop();current=state;lastTypes='~';}
  if(!state.config.layout?.juiceStand){rail.hidden=true;return;}
  rail.hidden=state.status!=='playing'&&!batch;
  const groups=bellPlan(state),used=Boolean(state.juiceBellUsed),n=groups.length;
  button.disabled=state.status!=='playing'||used||n===0;
  button.dataset.groups=String(n);button.dataset.used=String(used);button.dataset.animating=String(Boolean(batch));
  rail.dataset.groups=String(n);rail.dataset.used=String(used);
  title.textContent=used?'已出餐':n?'敲铃出餐':'出餐铃';
  budget.textContent=used?'本局已响':'每局一响';
  const summary=used?'已敲过铃':n?'可送 '+(n*3)+' 件':'三件同款可出餐';
  const explanation=used?'继续收齐清单上的物件':n===3?'三连已齐，一起送出':n?'现在送，或再攒一组':'凑好再敲，最多连送三组';
  if(summary!==lastCount){count.textContent=summary;lastCount=summary;}
  if(explanation!==lastDetail){detail.textContent=explanation;lastDetail=explanation;}
  const key=groups.map(g=>g.type).join(',');
  if(key!==lastTypes){
   lastTypes=key;
   slots.forEach((slot,i)=>{
    const group=groups[i],img=slot.firstElementChild;
    slot.classList.toggle('filled',Boolean(group));
    if(group){img.src=icon(group.type);slot.title=name(group.type)+' ×3';slot.dataset.type=String(group.type);}
    else{img.removeAttribute('src');slot.removeAttribute('title');delete slot.dataset.type;}
   });
  }
  button.setAttribute('aria-label',used?'出餐铃，本局已经用过':n?'敲一次出餐铃，送出'+groups.map(g=>name(g.type)+'三件').join('、'):'出餐铃，露出三件同款就能敲');
 }
 function serve(state,groups,locate,takeWave,complete){
  stop();current=state;
  const fast=reduced.matches||document.hidden,board=field.getBoundingClientRect(),cloche=button.getBoundingClientRect();
  const center={x:board.left+board.width*.5,y:board.top+board.height*.5};
  const end={x:cloche.left+Math.min(32,cloche.width*.26),y:cloche.top+cloche.height*.45};
  const stride=fast?0:690,last=groups.length-1,duration=fast?490:stride*last+890;
  const done=new Promise(resolve=>{batch={resolve,complete,animations:[],timers:[]};});
  const active=batch;overlay.hidden=false;button.dataset.animating='true';
  field.inert=true;field.parentElement.querySelector('footer').inert=true;
  function animate(node,frames,options){
   const a=node.animate(frames,{fill:'both',...options});active.animations.push(a);
  }
  function playWave(group,index){
   const claim=element('div','bell-claim');claim.dataset.type=group.type;claim.dataset.round=index+1;
   button.dataset.wave=String(index+1);
   claim.style.left=center.x+'px';claim.style.top=(center.y+32)+'px';
   claim.append(element('b','',chainNames[index]),element('small','',name(group.type)+' × 3'));
   overlay.append(claim);
   if(fast){claim.hidden=index!==last;}
   else{
    animate(claim,[{transform:'translate(-50%,10px) scale(.82)',opacity:0},{transform:'translate(-50%,0) scale(1.06)',opacity:1,offset:.19},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.80},{transform:'translate(-50%,-7px) scale(.98)',opacity:0}],{duration:index===last?760:565,delay:70});
    const trio=[...group.fromBoard,...group.fromTray];
    trio.forEach((item,j)=>{
     const start=locate(item);if(!start)return;
     const token=element('img','bell-flying-item');token.src=icon(item.type);token.alt='';token.dataset.itemId=item.id;
     overlay.append(token);
     const landX=center.x+(j-1)*30,landY=center.y-(j===1?16:6);
     const pose=(x,y,size,tilt)=>'translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+tilt+'deg) scale('+size+')';
     animate(token,[{transform:pose(start.x,start.y,.87,0),opacity:1},
      {transform:pose(start.x,start.y,1.12,(j-1)*8),opacity:1,offset:.13},
      {transform:pose(landX,landY,1,(j-1)*6),opacity:1,offset:.54},
      {transform:pose(landX,landY,1,0),opacity:1,offset:.73},
      {transform:pose(end.x,end.y,.27,0),opacity:0}],{duration:640,delay:j*25,easing:'cubic-bezier(.22,.68,.38,1)'});
    });
   }
   // Read the real points first, then release precisely this wave on the table.
   takeWave(group);
   if(index===0||!fast)tone(index);
  }
  groups.forEach((group,index)=>{
   if(!index||fast)playWave(group,index);
   else active.timers.push(setTimeout(()=>playWave(group,index),stride*index));
  });
  active.timers.push(setTimeout(()=>{if(batch===active)stop();},duration));
  return done;
 }
 return {refresh,serve,stop,get busy(){return Boolean(batch);}};
}
