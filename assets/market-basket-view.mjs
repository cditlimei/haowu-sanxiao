import * as THREE from 'three';
import {availableHeads} from './stack-order.mjs?rev=rotating800a';

function bambooTexture(){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=128;
 const c=canvas.getContext('2d'),size=16;
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  const vertical=(x+y)%2===1,left=x*size,top=y*size;
  const grad=c.createLinearGradient(left,top,left+(vertical?size:0),top+(vertical?0:size));
  grad.addColorStop(0,'#865229');grad.addColorStop(.13,'#b87e44');
  grad.addColorStop(.32,vertical?'#f5ce85':'#ebba79');grad.addColorStop(.58,vertical?'#eac38a':'#ddb077');
  grad.addColorStop(.83,vertical?'#d7a76b':'#cd9b61');grad.addColorStop(1,'#ac743e');
  c.fillStyle=grad;c.fillRect(left,top,size,size);c.fillStyle='rgba(116,71,37,.21)';
  for(const n of [5,9,11])c.fillRect(left+(vertical?n:0),top+(vertical?0:n),vertical?.8:size,vertical?size:.8);
 }
 const texture=new THREE.CanvasTexture(canvas);
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(6,1.5);texture.colorSpace=THREE.SRGBColorSpace;
 return texture;
}
function basketModel(){
 const body=new THREE.Group();
 const bamboo=new THREE.MeshStandardMaterial({map:bambooTexture(),roughness:.65,side:THREE.DoubleSide});
 const band=new THREE.MeshStandardMaterial({color:0xc79966,roughness:.55});
 function mesh(geometry,material){
  const m=new THREE.Mesh(geometry,material);m.castShadow=true;m.receiveShadow=true;body.add(m);return m;
 }
 const profile=[[.04,-.44],[.83,-.44],[.96,-.33],[1.14,-.04],[1.22,.21],[1.18,.26],[1.11,.17],[.92,-.21],[.75,-.31],[.04,-.31]];
 mesh(new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x,y)),48),bamboo);
 const base=mesh(new THREE.CylinderGeometry(.82,.77,.045,48),band);base.position.y=-.31;
 const hoops=[[1.22,.215,.055],[1.19,.115,.027],[.90,-.37,.032]];

 for(const [r,y,thick] of hoops){
  const hoop=mesh(new THREE.TorusGeometry(r,thick,8,48),band);hoop.rotation.x=Math.PI/2;hoop.position.y=y;
 }
 for(const z of [-.045,.045]){
  const arc=[];
  for(let i=0;i<=16;i++){
   const a=i*Math.PI/16;
   arc.push(new THREE.Vector3(1.12*Math.cos(a),.21+1.02*Math.sin(a),-.13-.16*Math.sin(a)+z));
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc),24,.042,6,false),band);
 }
 body.scale.set(1.34,1.30,1.22);body.rotation.set(.46,-.04,-.045);
 return body;
}

// Ticket and woven basket follow one board anchor. The visible object tucked
// below the rim is the original mesh and becomes selectable after delivery.
export function marketBasketView(scene,field,icon,name,notify,project,invalidate){
 const layer=document.createElement('div');layer.id='market-baskets';field.append(layer);
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const views=new Map(),point=new THREE.Vector3();let activeRound,template;
 let selected=null;
 const marks=new Map();
 function updateMarks(s){
  const heads=selected&&s?.status==='playing'?availableHeads(s):null;
  const ids=new Set(heads?s.items.filter(item=>item.type===selected.type&&heads.has(item.id)).map(item=>item.id):[]);
  for(const [id,mark] of marks)if(!ids.has(id)){mark.remove();marks.delete(id);}
  for(const id of ids)if(!marks.has(id)){
   const mark=document.createElement('i');mark.className='market-order-mark';
   mark.setAttribute('aria-hidden','true');mark.dataset.item=String(id);layer.append(mark);marks.set(id,mark);
  }
  for(const [basket,v] of views)v.button.setAttribute('aria-pressed',String(selected===basket));
 }
 function discard(v){scene.remove(v.root);v.button.remove();}
 function create(b){
  template??=basketModel();const root=new THREE.Group();root.add(template.clone());scene.add(root);
  const button=document.createElement('button');button.type='button';button.className='market-basket';
  button.dataset.type=b.type;button.dataset.head=b.previewId;
  const ticket=document.createElement('span');ticket.className='market-ticket';
  const img=new Image();img.src=icon(b.type);img.alt='';
  const text=document.createElement('b'),count=document.createElement('small');text.textContent=name(b.type);
  ticket.append(img,text,count);button.append(ticket);layer.append(button);
  button.onclick=e=>{
   e.stopPropagation();
   if(activeRound?.status!=='playing'||activeRound.collected[b.type]>=3)return;
   selected=selected===b?null:b;updateMarks(activeRound);invalidate();
   if(!selected){notify('已收起货签提示');return;}
   const needed=3-activeRound.tray.filter(item=>item.type===b.type).length;
   notify('还差'+needed+'个'+name(b.type)+(marks.size?'，点标记的物件':'，先移开上层物件'));
  };
  return {root,button,count,lift:0,anchor:new THREE.Vector3()};
 }
 function refresh(s,groups){
  if(activeRound!==s){for(const v of views.values())discard(v);views.clear();selected=null;updateMarks(null);activeRound=s;}
  const baskets=s.config.layout?.market?.baskets;
  if(!baskets?.length){layer.hidden=true;return;}
  for(const b of baskets){
   let v=views.get(b);
   if(s.collected[b.type]>=3){
    if(selected===b)selected=null;
    if(v&&!v.lift){
     v.lift=performance.now();v.button.disabled=true;v.button.classList.add('lifting');v.anchor.copy(v.root.position);
     const head=groups.get(b.previewId);
     if(head&&!reduceMotion.matches){
      // Let the actual parcel fall onto the same supports used by the opening deal.
      // The short roll starts under the rim and ends at the board's saved pose.
      v.roll=head.rotation.z;head.position.z+=.78;head.userData.fallVelocity=-.7;
     }
     if(s.status==='playing')notify(name(b.type)+'交货 · '+name(b.revealType)+'露出来了');
    }
    continue;
   }
   if(!v){v=create(b);views.set(b,v);}
   const amount=s.tray.filter(i=>i.type===b.type).length;
   v.count.textContent=amount+'/3';v.button.setAttribute('aria-label',name(b.type)+'货单，已取'+amount+'个，筐底露出'+name(b.revealType));
  }
  updateMarks(s);frame(s,groups,performance.now());
 }
 function frame(s,groups,now){
  layer.hidden=s.status!=='playing'||!views.size;
  if(!views.size)return;
  const rect=field.getBoundingClientRect();
  for(const [id,mark] of marks){
   const item=groups.get(id);mark.hidden=!item;if(!item)continue;
   const pos=project(item.position);mark.style.left=(pos.x-rect.left)+'px';mark.style.top=(pos.y-rect.top)+'px';
  }
  for(const [b,v] of views){
   const group=groups.get(b.previewId);
   if(v.lift){
    const t=Math.min(1,(now-v.lift)/(reduceMotion.matches?1:440));
    if(group&&v.roll!==undefined){
     const tail=(1-t)*(1-t),direction=b.lane%2?1:-1;
     group.position.x=group.userData.target.x-direction*.24*tail;
     group.position.y=group.userData.target.y+.42*tail;
     group.rotation.z=v.roll-direction*.18*tail;
    }
    if(t>=1){discard(v);views.delete(b);invalidate();continue;}
    v.root.position.copy(v.anchor);v.root.position.y+=t*.96;v.root.position.z+=2*t;
    v.root.rotation.z=t*.19;v.root.scale.setScalar(1-t*t);invalidate();
   }else if(group){
    v.root.position.copy(group.position);v.root.position.x-=.19;v.root.position.y+=.47;v.root.position.z+=2.0;
   }else continue;
   v.root.visible=!layer.hidden;
   point.copy(v.root.position);const pos=project(point);point.x+=1;const unit=project(point).x-pos.x;
   v.button.style.left=(pos.x-rect.left)+'px';v.button.style.top=(pos.y-rect.top)+'px';
   v.button.style.setProperty('--basket-w',Math.round(unit*3.27)+'px');
  }
 }
 return {refresh,frame,get moving(){for(const v of views.values())if(v.lift)return true;return false;}};
}
