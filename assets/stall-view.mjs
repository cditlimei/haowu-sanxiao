import {closedStallLane,stallStage} from './two-stall.mjs';
import {stackOrder} from './stack-order.mjs?rev=twoStalls';

export function stallView(field,project,icon,toast,dismiss){
 const order=document.createElement('section'),picture=document.createElement('img');
 const text=document.createElement('strong'),step=document.createElement('span');
 order.id='stall-orders';order.hidden=true;order.setAttribute('role','status');
 picture.alt='';order.append(picture,text,step);field.before(order);
 const sign=document.createElement('button');sign.id='closed-stall';sign.type='button';sign.hidden=true;field.append(sign);
 let prompt='';
 sign.onclick=()=>toast(prompt);
 function update(state){
  const gates=state.config.layout?.stallGates,stage=stallStage(gates,state.collected);
  order.hidden=stage===null;
  if(stage===null)return;
  const type=stage===0?gates.first:stage===1?gates.second:state.goals.at(-1).type;
  const count=state.tray.filter(item=>item.type===type).length;
  const title=['收齐梨，开右摊','收齐直升机，两摊全开','两摊全开，找齐甜甜圈'][stage];
  const detail=(stage<2?count+'/3':'收尾');
  if(picture.getAttribute('src')!==icon(type))picture.src=icon(type);
  if(text.textContent!==title)text.textContent=title;
  if(step.textContent!==detail)step.textContent=detail;
  order.dataset.stage=String(stage);
  const nextPrompt=stage===0?'先收齐三颗梨，右摊就能取物':stage===1?'先收齐三架直升机，两摊都会打开':'';
  if(prompt&&prompt!==nextPrompt)dismiss(prompt);
  prompt=nextPrompt;
 }
 function position(state,groups,shuffle){
  const layout=state.config.layout;
  const lane=closedStallLane(layout?.stallGates,state.collected);
  const group=lane===null?null:groups.get(stackOrder(layout,shuffle)[lane].findLast(id=>groups.has(id)));
  sign.hidden=state.status!=='playing'||!group;
  if(sign.hidden)return;
  const rect=field.getBoundingClientRect(),point=project(group.position);
  sign.style.left=point.x-rect.left+'px';sign.style.top=point.y-rect.top+'px';
  const name=lane===layout.stallGates.right?'右摊休息':'左摊休息';
  if(sign.textContent!==name)sign.textContent=name;
 }
 return {update,position};
}
