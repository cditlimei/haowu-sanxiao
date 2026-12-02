import {ITEMS} from '../data/levels.mjs';
import {captureRound,restoreRound} from '../round-save.mjs?rev=music900a';
import {tick} from '../rules.mjs?rev=music900a';
import {accessible,ballCount,bowlingRound,collect,gates,matchedSets,roll} from './bowling-lanes.mjs?rev=return2';
const $=id=>document.getElementById(id),types=[1,2,8,15,16,17,24,25,26,27,28];
const host=window.parent!==window&&new URLSearchParams(location.search).get('play')==='campaign'
 ?window.parent.connectBowling?.(window):null;
const key='goodthings-bowling-preview-v1';
if(host){
 const home=document.querySelector('header .guide');
 home.textContent='第 1000 关 · 返回封面';home.onclick=e=>{e.preventDefault();host.home();};
 const next=$('result').querySelector('a');next.onclick=e=>{e.preventDefault();host.next();};
 $('result').querySelector('.guide').remove();
}
let state,opened,paused=false,rolling=false,lastTime=performance.now(),savedAt=lastTime;
const newRound=()=>bowlingRound();
function load(){
 state=newRound();opened=[];
 try{
  const data=host?host.checkpoint:JSON.parse(sessionStorage.getItem(key));
  if(data?.opened?.every(l=>gates.includes(l))&&new Set(data.opened).size===data.opened.length){
   const restored=restoreRound(data.round,1000,state.config.variant,()=>bowlingRound(data.round.seed));
   if(restored){state=restored.state;opened=data.opened;paused=data.paused===true;}
  }
 }catch{}
 state.status='playing';
}
function save(){
 try{
  const data=state.status==='playing'?{round:captureRound(state,state.items.map(i=>i.id)),opened,paused}:null;
  if(host){host.save(data,state.status);return;}
  if(data)sessionStorage.setItem(key,JSON.stringify(data));
  else sessionStorage.removeItem(key);
 }catch{}
}
function el(tag,cls){const e=document.createElement(tag);e.className=cls;return e;}
function icon(type){
 const i=el('i','item');i.style.setProperty('--pos',types.indexOf(type)*10+'%');i.setAttribute('aria-hidden','true');return i;
}
let audio;
function strikeSound(){
 try{
  if(localStorage.getItem('goodthings-sound-enabled')==='false')return;
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  audio.resume().catch(()=>{});
  // Stagger the impacts as the centre pin pushes the two outer pins.
  for(const [delay,pitch] of [[0,135],[.045,470],[.075,610],[.135,390]]){
   const at=audio.currentTime+delay,osc=audio.createOscillator(),amp=audio.createGain();
   osc.type=delay?'triangle':'sine';osc.frequency.setValueAtTime(pitch,at);osc.frequency.exponentialRampToValueAtTime(pitch*.55,at+.1);
   amp.gain.setValueAtTime(.0001,at);amp.gain.exponentialRampToValueAtTime(delay?.09:.16,at+.003);amp.gain.exponentialRampToValueAtTime(.0001,at+.12);
   osc.connect(amp);amp.connect(audio.destination);osc.start(at);osc.stop(at+.13);
  }
 }catch{}
}
function flyToTray(source,type,index){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const target=$('tray').children[index];if(!target)return;
 const a=source.getBoundingClientRect(),b=target.getBoundingClientRect(),sprite=icon(type);
 Object.assign(sprite.style,{position:'fixed',zIndex:3,pointerEvents:'none',width:b.width+'px',left:(a.x+(a.width-b.width)/2)+'px',top:(a.y+(a.height-b.height)/2)+'px'});
 document.body.append(sprite);
 const dx=b.x-a.x-(a.width-b.width)/2,dy=b.y-a.y-(a.height-b.height)/2;
 sprite.animate([{transform:'scale(1.4)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.9)'}],{duration:190,easing:'ease-in'}).finished.finally(()=>sprite.remove());
}
const names=['左','中','右'];
const lanes=gates.map((gate,j)=>{
 const lane=el('section','lane');const h=el('h2','');h.textContent=names[j]+'道';lane.append(h);
 const piles=[gate,gate-1].map(index=>{
  const pile=el('button','pile');pile.dataset.lane=index;lane.append(pile);
  pile.onclick=()=>{if(rolling||paused)return;const id=Number(pile.dataset.item);
   const previousBalls=ballCount(state,opened),slot=state.tray.length;
   const action=collect(state,opened,id);if(!action)return;
   $('hint').textContent=action.matched?'收齐三个'+ITEMS[action.item.type].name:'接着找'+ITEMS[action.item.type].name;
   const earned=ballCount(state,opened)>previousBalls&&opened.length<3;
   if(earned)$('hint').textContent='获得一球！选道投球';
   flyToTray(pile,action.item.type,slot);render();save();
   if(earned)for(const {shot} of lanes)if(!shot.disabled)shot.classList.add('earned');
  };return pile;
 });
 const shot=el('button','shot');shot.setAttribute('aria-label','向'+names[j]+'道投球');lane.append(shot);
 shot.onanimationend=()=>shot.classList.remove('earned');
 shot.onclick=async()=>{
  if(rolling||paused||!roll(state,opened,gate))return;
  rolling=true;$('pause').disabled=true;save();
  const ball=el('i','ball');lane.append(ball);
  const origin=ball.getBoundingClientRect(),pin=piles[0].querySelector('.pin:nth-child(2)').getBoundingClientRect();
  const dx=pin.left+pin.width/2-origin.left-origin.width/2,dy=pin.top+pin.height*.75-origin.top-origin.height/2;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=reduced?50:540;
  const animation=ball.animate([{transform:'translateY(0) rotate(0)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.72) rotate(330deg)'}],{duration,easing:'cubic-bezier(.45,0,.75,1)',fill:'forwards'});
  await animation.finished.catch(()=>{});
  if(!paused&&!document.hidden)strikeSound();
  const pins=[...piles[0].querySelectorAll('.pin')];
  await Promise.all(pins.map((pin,i)=>pin.animate([{transform:'none',opacity:1},{transform:'translate('+((i-1)*22)+'px,-8px) rotate('+((i-1||1)*65)+'deg)',opacity:0}],{duration:reduced?0:200,fill:'forwards'}).finished.catch(()=>{})));
  ball.remove();rolling=false;$('hint').textContent=names[j]+'道开了，收堆顶的物件';render();
 };
 $('lanes').append(lane);return {gate,piles,shot};
});
function render(){
 $('pause').disabled=rolling||state.status!=='playing';
 const ids=new Map(state.items.map(it=>[it.id,it])),heads=accessible(state,opened);
 $('balls').textContent=opened.length===3?'三道全开':'投球机会 ×'+ballCount(state,opened);
 const sets=matchedSets(state),balls=ballCount(state,opened),remaining=gates.length-opened.length;
 const note=$('return-note'),lamps=note.parentElement.querySelectorAll('.lamps i');
 const enough=balls>=remaining;
 const ready=balls>0&&opened.length>0&&sets%2===0;
 const message=remaining===0?'收齐上方三种目标球':enough?'球已够用，选剩下的球道投球':ready?'球已就位，选一条球道':sets%2?'再消 1 组同款，获得一球':'消 2 组同款，获得一球';
 if(note.textContent!==message)note.textContent=message;
 note.parentElement.classList.toggle('completed',remaining===0);
 lamps[0].classList.toggle('on',enough||ready||sets%2===1);lamps[1].classList.toggle('on',enough||ready);
 for(const {gate,piles,shot} of lanes){
  const closed=!opened.includes(gate);shot.disabled=!closed||ballCount(state,opened)<1||state.status!=='playing';shot.textContent=closed?'投球':'已开道';
  for(const p of piles){
   const index=Number(p.dataset.lane),stack=state.config.layout.fans[index].map(id=>ids.get(id)).filter(Boolean),top=stack.at(-1),locked=closed&&index===gate;
   p.classList.toggle('locked',locked);p.disabled=!top||!heads.has(top.id);p.dataset.item=top?.id??'';p.dataset.front=String(!p.disabled);
   p.setAttribute('aria-label',top?(locked?'球瓶后是':'收集')+ITEMS[top.type].name:'这堆已收完');
   p.replaceChildren(...stack.slice(-3).map((it,k,arr)=>{const i=icon(it.type);i.style.setProperty('--layer',arr.length-1-k);return i;}));
   if(locked){const rack=el('span','rack');for(let i=0;i<3;i++)rack.append(el('i','pin'));p.append(rack);}
  }
 }
 $('goals').replaceChildren(...state.goals.map(g=>{const li=el('li',state.collected[g.type]>=g.count?'done':'');li.setAttribute('aria-label',ITEMS[g.type].name+'还需'+Math.max(0,g.count-state.collected[g.type]));li.append(icon(g.type),'×'+Math.max(0,g.count-state.collected[g.type]));return li;}));
 $('tray').replaceChildren(...Array.from({length:state.config.capacity},(_,i)=>{const slot=el('div','slot');if(state.tray[i])slot.append(icon(state.tray[i].type));return slot;}));
 const result=$('result');result.hidden=state.status==='playing';
 if(!result.hidden){const won=state.status==='won';$('restart').hidden=Boolean(host&&won);result.querySelector('h2').textContent=won?'三道全开，好球！':state.status==='timeout'?'时间到了':'收纳槽满了';result.querySelector('p').textContent=won?'三组目标球已收齐':'换条球道，先凑槽里的对子';result.querySelector('a').hidden=!won;}
}
$('restart').onclick=()=>{state=newRound();opened=[];state.status='playing';$('hint').textContent='选一条球道，击倒球瓶';lastTime=performance.now();render();save();};
const sheet=$('pause-sheet');
function showPause(){
 if(state.status!=='playing'||sheet.open)return;
 paused=true;
 const seconds=Math.ceil(state.remaining);
 $('pause-time').textContent='剩余 '+Math.floor(seconds/60)+' 分 '+seconds%60+' 秒';
 sheet.showModal();save();
}
function resumeGame(){
 if(!sheet.open)return;
 sheet.close();paused=false;lastTime=performance.now();save();
 $('pause').focus();
}
$('pause').onclick=showPause;
$('resume').onclick=resumeGame;
sheet.oncancel=event=>{event.preventDefault();resumeGame();};
load();render();if(paused||document.hidden)showPause();else if(host)save();
if(opened.length)$('hint').textContent=opened.length<3&&ballCount(state,opened)>0?'选道投下一球':'接着收集目标球';
document.addEventListener('visibilitychange',()=>{
 lastTime=performance.now();
 if(document.hidden)showPause();
});
window.addEventListener('pagehide',()=>{
 if(state.status==='playing')paused=true;
 save();
});
window.addEventListener('pageshow',()=>{
 lastTime=performance.now();
 if(paused)showPause();
});
function frame(now){
 if(!document.hidden&&!paused&&state.status==='playing'){tick(state,(now-lastTime)/1000);if(state.status!=='playing'){render();save();}else if(now-savedAt>3000){save();savedAt=now;}}
 lastTime=now;const sec=Math.ceil(state.remaining);$('clock').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
