import {availableHeads} from './stack-order.mjs?rev=juice569a';
import {juiceStandCues} from './juice-stand-cues.mjs?rev=juiceHint1';
import {juiceGuide} from './juice-stand-guide.mjs?rev=fruitChoice';
import * as THREE from 'three';
import {juiceCharges,readyJuiceTrays,recipes} from './juice-stand.mjs?rev=juiceMatch';
import {fruitPress,extractedVolume} from './fruit-press.mjs?rev=juiceClearGlass569';

function makeModels(counterDesign,trays){
 const paint=(hex,roughness=.32,extra={})=>new THREE.MeshStandardMaterial({color:hex,roughness,...extra});
 const mint=paint(0x68ab91),dark=paint(0x285747),cream=paint(0xffe6b8),chrome=paint(0xdbe1d9,.21,{metalness:.63});
 const coral=paint(0xc75b3c),wood=paint(0x9d5734),yellow=paint(0xffaa20,.22),pith=paint(0xffec9e);
 const glass=paint(0xc6e5d9,.16,{transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});
 const edge=paint(0x83b8b3,.23,{transparent:true,opacity:.85,depthWrite:false});
 const juice=paint(0xff9814,.21,{emissive:0xf67c0a,emissiveIntensity:.19});
 const spec=paint(0xfffbda,.18,{transparent:true,opacity:.80,depthWrite:false});
 let shadowMap;
 function contact(parent,x,y,z,w,h,opacity){
  if(!shadowMap){
   const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
   const c=canvas.getContext('2d'),fade=c.createRadialGradient(32,32,1,32,32,31);
   fade.addColorStop(0,'rgba(70,46,23,.95)');fade.addColorStop(.48,'rgba(70,46,23,.48)');fade.addColorStop(1,'rgba(70,46,23,0)');
   c.fillStyle=fade;c.fillRect(0,0,64,64);shadowMap=new THREE.CanvasTexture(canvas);shadowMap.colorSpace=THREE.SRGBColorSpace;
  }
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:shadowMap,transparent:true,opacity,depthWrite:false}));
  m.position.set(x,y,z);parent.add(m);
 }
 const node=(parent,geometry,material,x=0,y=0,z=0)=>{
  const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);
  mesh.castShadow=!material.transparent;mesh.receiveShadow=!material.transparent;parent.add(mesh);return mesh;
 };
 const cylinder=(p,top,bottom,height,mat,x=0,y=0,z=0)=>node(p,new THREE.CylinderGeometry(top,bottom,height,32),mat,x,y,z);
 const sphere=(p,mat,x,y,z,sx,sy,sz)=>{
  const m=node(p,new THREE.SphereGeometry(1,24,16),mat,x,y,z);m.scale.set(sx,sy,sz);return m;
 };
 const lip=(p,r,t,mat,y)=>{
  const m=node(p,new THREE.TorusGeometry(r,t,8,48),mat,0,y,0);m.rotation.x=Math.PI/2;return m;
 };
 const pipe=(p,mat,points,r=.04)=>node(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(a=>new THREE.Vector3(...a))),20,r,7,false),mat);
 const shell=(p,profile,mat)=>node(p,new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x,y)),40),mat);
 function glassware(jug,strawMaterial=coral,glassMaterial=glass){
  const g=new THREE.Group();
  shell(g,[[.01,0],[.31,0],[.35,.06],[.45,.87],[.43,.94],[.40,.90],[.32,.10],[.01,.10]],glassMaterial);
  lip(g,.427,.031,edge,.92);lip(g,.31,.035,edge,.024);
  pipe(g,spec,[[-.22,.17,.25],[-.23,.42,.28],[-.26,.78,.31]],.02);
  const drink=new THREE.Group();drink.name='liquid';g.add(drink);
  cylinder(drink,.39,.31,.74,juice,0,.44);
  lip(drink,.386,.016,pith,.80);
  if(jug){
   pipe(g,mint,[[.37,.78,-.08],[.71,.8,-.07],[.74,.43,.01],[.39,.22,.04]],.072);
   const spout=node(g,new THREE.ConeGeometry(.14,.29,3),edge,-.40,.83,0);spout.rotation.z=.98;
  }else{
   const straw=cylinder(g,.043,.043,.87,strawMaterial,.17,.93,-.06);straw.rotation.z=-.22;
   for(let i=0;i<3;i++){const band=cylinder(g,.045,.045,.09,cream,.20+.046*i,1.07+.17*i,-.06);band.rotation.z=-.22;}
  }
  return g;
 }
 function plate(side){
  const g=new THREE.Group(),bowl=new THREE.Group();g.add(bowl);
  const recipe=recipes[trays.find(tray=>tray.side===side)?.recipe];
  const coating=recipe?paint(recipe.color):side==='left'?mint:coral;
  shell(bowl,[[0,-.14],[.88,-.14],[1.12,-.06],[1.22,.14],[1.18,.23],[1.10,.14],[.88,.035],[0,.035]],counterDesign?cream:coating);
  cylinder(bowl,.98,.89,.065,cream,0,.045);
  lip(bowl,1.20,counterDesign?.035:.046,counterDesign?coating:pith,.18);
  if(counterDesign)lip(bowl,1.07,.018,coating,.12);
  bowl.scale.set(counterDesign?1.05:1.24,1,.88);bowl.rotation.x=.61;
  const cupGlass=recipe?paint(0xf6fffa,.18,{transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}):glass;
  const cup=glassware(false,recipe?coating:coral,cupGlass);cup.name='cup';cup.position.set(-.11,.04,.13);cup.scale.setScalar(counterDesign?1.30:1.18);cup.rotation.x=.30;g.add(cup);
  if(recipe){
   const liquid=cup.getObjectByName('liquid');
   // Tint the drink through its depth. The full serving keeps the same
   // fruit colour as the stream, including under the board's bright lights.
   const body=liquid.children[0],geometry=body.geometry.clone();
   const positions=geometry.getAttribute('position'),colors=[];
   const bottom=new THREE.Color(recipe.dark),middle=new THREE.Color(recipe.color),surface=new THREE.Color(recipe.light);
   const tint=new THREE.Color();
   for(let i=0;i<positions.count;i++){
    const depth=THREE.MathUtils.clamp(positions.getY(i)/.74+.5,0,1);
    tint.copy(bottom).lerp(middle,Math.min(1,depth*2.5));
    if(depth>.86)tint.lerp(surface,(depth-.86)*2);
    colors.push(tint.r,tint.g,tint.b);
   }
   geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
   body.geometry=geometry;body.material=paint(0xffffff,.32,{vertexColors:true,emissive:recipe.color,emissiveIntensity:.16});
   liquid.children[1].material=paint(recipe.light,.26);
   const meniscus=cylinder(liquid,.385,.385,.024,paint(recipe.color,.27),0,.807);
   meniscus.receiveShadow=false;
   lip(cup,.427,.058,coating,.93);
   lip(cup,.32,.031,coating,.058);
  }
  if(counterDesign){
   contact(g,.02,-.28,-.12,2.64,.92,.49);
   contact(g,-.08,-.012,.38,1.12,.46,.67);
   // A small citrus wheel on the serving glass keeps its silhouette distinct
   // from the squat takeaway coffee that can be collected underneath.
   const garnish=new THREE.Group();garnish.position.set(-.34,.95,.03);garnish.rotation.set(.17,-.25,-.34);cup.add(garnish);
   const wheel=(r,d,material,z)=>{const disk=cylinder(garnish,r,r,d,material,0,0,z);disk.rotation.x=Math.PI/2;};
   if(recipe?.foamy){
    const berry=paint(recipe.color);sphere(garnish,berry,0,.02,0,.21,.22,.11);
    const end=node(garnish,new THREE.ConeGeometry(.16,.26,18),berry,0,-.14,0);end.rotation.z=Math.PI;
    for(let i=-1;i<=1;i++)sphere(garnish,mint,i*.08,.21,.02,.10,.045,.07);
    for(const [x,y] of [[-.11,.04],[.08,.10],[0,-.07]])sphere(garnish,pith,x,y,.11,.015,.026,.009);
   }else{
   wheel(.23,.072,yellow,0);wheel(.203,.014,pith,.04);wheel(.174,.010,juice,.049);
   for(let i=0;i<6;i++){const a=i*Math.PI/3;pipe(garnish,pith,[[0,0,.06],[.09*Math.cos(a),.09*Math.sin(a),.061],[.17*Math.cos(a),.17*Math.sin(a),.061]],.009);}
   }
  }
  return g;
 }
 function press(){
  const g=new THREE.Group(),motor=new THREE.Group();g.add(motor);
  const foot=cylinder(motor,.75,.79,.16,dark,0,-.12);foot.scale.z=.76;
  const enamel=shell(motor,[[0,-.07],[.77,-.07],[.74,.1],[.55,.41],[.46,.46],[0,.46]],mint);enamel.scale.z=.78;
  sphere(motor,cream,-.25,.18,.48,.12,.10,.07);
  cylinder(motor,.10,.12,1.40,chrome,.46,.94,-.10);
  shell(motor,[[.01,.46],[.36,.45],[.66,.62],[.71,.73],[.65,.76],[.42,.59],[.01,.56]],cream);
  lip(motor,.686,.035,chrome,.72);
  node(motor,new THREE.ConeGeometry(.33,.4,12),yellow,0,.76,0);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   pipe(motor,pith,[[.31*Math.sin(a),.62,.31*Math.cos(a)],[.22*Math.sin(a),.76,.22*Math.cos(a)],[.045*Math.sin(a),.93,.045*Math.cos(a)]],.016);
  }
  const head=new THREE.Group();head.position.set(.46,1.44,-.10);motor.add(head);
  pipe(head,chrome,[[.03,-.05,0],[-.17,.13,.06],[-.58,.17,.06],[-1.04,-.02,.12]],.074);
  sphere(head,wood,-1.10,-.03,.13,.22,.10,.12);
  cylinder(head,.073,.086,.21,chrome,-.47,.02,.07);
  sphere(head,mint,-.47,-.13,.08,.38,.17,.34);
  sphere(head,yellow,-.47,-.22,.08,.31,.12,.28);
  cylinder(head,.28,.24,.034,pith,-.47,-.30,.08);
  motor.rotation.set(.23,-.10,-.05);
  return g;
 }
 const stream=new THREE.Mesh(new THREE.CylinderGeometry(.085,.058,1,12),juice);
 return {station:press(),left:plate('left'),right:plate('right'),jug:glassware(true),stream};
}

export function juiceStandView(scene,field,camera,project,name,icon,pour,invalidate,sound,checkpoint,select,onCupLanded){
 const layer=document.createElement('div');layer.id='juice-stand';layer.hidden=true;field.append(layer);
 const status=document.createElement('div');status.id='juice-status';status.hidden=true;status.setAttribute('role','status');
 const hint=document.createElement('b'),progress=document.createElement('span');
 progress.className='juice-progress';progress.setAttribute('aria-hidden','true');
 const fruit=Array.from({length:3},()=>progress.appendChild(document.createElement('img')));
 const handoffIcon=document.createElement('img');handoffIcon.className='juice-handoff-icon';handoffIcon.alt='';handoffIcon.hidden=true;
 status.append(handoffIcon,hint,progress);field.before(status);
 function showHandoff(type,phase){
  if(type===undefined){handoffIcon.hidden=true;delete status.dataset.handoff;return;}
  const image=icon(type);
  if(handoffIcon.getAttribute('src')!==image)handoffIcon.src=image;
  handoffIcon.hidden=false;status.dataset.handoff=phase;
 }
 const cues=juiceStandCues(layer,project);
 const focus=document.createElement('i');focus.className='juice-item-focus';focus.hidden=true;layer.append(focus);
 const toggle=document.createElement('button');toggle.id='bell-guide-toggle';toggle.type='button';
 toggle.textContent='看提示';toggle.setAttribute('aria-pressed','false');status.append(toggle);
 const revealedLabel=document.createElement('button');revealedLabel.type='button';revealedLabel.className='revealed-item-label';focus.append(revealedLabel);
 let guide=null,guided=false,preferredSide=null,lastGroups=null,readyItemId=null;
 revealedLabel.onclick=()=>{
  if(round?.status!=='playing'||press.active||moving()||focus.hidden||revealedLabel.hidden)return;
  if(availableHeads(round)?.has(readyItemId))select(readyItemId);
 };
 toggle.onclick=()=>{
  if(!round?.config.layout?.juiceStand||round.status!=='playing')return;
  guided=!guided;if(!guided)preferredSide=null;toggle.setAttribute('aria-pressed',String(guided));
  toggle.textContent=guided?'收起':'看提示';
  updateStatus(round,round.config.layout.juiceStand);frame(round,lastGroups,performance.now());invalidate();
 };
 const press=fruitPress(field,icon,side=>{
  if(round?.status==='playing'&&readyJuiceTrays(round).some(t=>t.side===side))pour(side);
 },sound,()=>{delete round.juicePressSide;checkpoint();refresh(round,lastGroups);invalidate();},checkpoint);
 let announced=new Set();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const views=new Map(),point=new THREE.Vector3(),jugHome=new THREE.Vector3();
 const modelSets=new Map();
 const servedCups=new Map();
 let round,models,station,reservoir;
 const tip=new THREE.Vector3(),mouth=new THREE.Vector3(),delta=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
 function discard(view){scene.remove(view.model);view.button.remove();if(view.pouring)scene.remove(view.pouring,view.stream);}
 function cleanup(){
  for(const view of views.values())discard(view);
  press.close();announced.clear();views.clear();cues.clear();focus.hidden=true;guide=null;guided=false;preferredSide=null;toggle.textContent='看提示';toggle.setAttribute('aria-pressed','false');
  if(station)scene.remove(station,reservoir);
  for(const {cup,label} of servedCups.values()){scene.remove(cup);label.remove();}
  servedCups.clear();
  station=null;reservoir=null;layer.hidden=true;status.hidden=true;
 }
 function openPress(tray,button){
  round.juicePressSide=tray.side;
  round.juiceStrokes??={};
  announced.add(tray.side);
  press.open(recipes[tray.recipe],tray.side,button,round.juiceStrokes);
 }
 function create(tray){
  const model=models[tray.side].clone(),button=document.createElement('button');
  const label=document.createElement('span');button.append(label);button.type='button';button.dataset.juiceSide=tray.side;
  label.className='juice-serving-label';
  const contents=document.createElement('small');contents.textContent='盘下是'+shortName(tray);
  const action=document.createElement('strong'),recipe=recipes[tray.recipe];
  const actionText=document.createTextNode('');action.append(actionText);
  if(recipe){
   const preview=document.createElement('img');preview.alt='';preview.src=icon(tray.revealType);
   contents.className='covered-item-preview';contents.replaceChildren(preview,'盘下是'+shortName(tray));
   const ingredient=document.createElement('img');
   ingredient.alt='';ingredient.src=icon(recipe.type);ingredient.className='juice-ingredient';
   action.prepend(ingredient);actionText.data=recipe.juice;button.style.setProperty('--recipe',recipe.dark);
   button.style.setProperty('--recipe-tint',recipe.tint);
   button.style.setProperty('--recipe-color',recipe.color);
   const meter=document.createElement('b');
   meter.className='juice-fruit-meter';meter.setAttribute('aria-hidden','true');
   for(let i=0;i<3;i++)meter.append(document.createElement('i'));
   action.append(meter);
  }
  else actionText.data=tray.side==='left'?'端走左盘':'端走右盘';
  label.append(action,contents);
  button.className='juice-tray';scene.add(model);layer.append(button);
  button.onclick=()=>{
   if(round?.status!=='playing'||moving())return;
   if(recipe){
    if(readyJuiceTrays(round).some(t=>t.side===tray.side))openPress(tray,button);
    else if(guided){
     preferredSide=tray.side;
     updateStatus(round,round.config.layout.juiceStand);frame(round,lastGroups,performance.now());invalidate();
    }else {
     const missing=3-round.tray.filter(item=>item.type===recipe.type).length;
     setHint('fruit','再收 '+missing+' 个'+recipe.fruit+'就能榨'+recipe.juice,recipe);
    }
    return;
   }
   if(!juiceCharges(round)){
    if(!reduced.matches)status.animate([{backgroundColor:'#ffdf83'},{backgroundColor:'#fff2d4'}],{duration:450});
    return;
   }
   pour(tray.side);
  };
  const liquid=model.getObjectByName('liquid');liquid.scale.y=.045;
  return {model,button,action,actionText,liquid,origin:new THREE.Vector3(),start:0};
 }
 function updateStatus(state,stand){
  showHandoff();
  guide=juiceGuide(state,stand,shortName,preferredSide);
  status.dataset.guided=String(guided);
  const neutral={orange:'凑齐 3 个橘子榨汁',uncover:'凑齐 3 个橘子榨汁',space:'留意最后一个收纳格',finish:'收齐清单上的物件'};
  let message=guided?guide.text:neutral[guide.kind]??guide.text;
  let hintRecipe;
  readyItemId=null;
  if(guide.kind==='pour'){
   const side=guide.sides[0]==='left'?'左':'右';
   const last=stand.trays.find(t=>t.side===state.juicePours.at(-1));
   if(last&&state.items.some(item=>item.id===last.previewId)){
    readyItemId=last.previewId;
    message=shortName(last)+'可以拿了，也可端走'+side+'盘';
   }else message=guide.sides.length===2?'果汁好了，点要端走的托盘':'点'+side+'盘，倒满后端走';
  }else if(guide.kind==='pick'){
   readyItemId=guide.ids[0];
   const tray=stand.trays.find(t=>t.previewId===readyItemId);
   message=(tray.side==='left'?'左':'右')+'盘已端走，可以拿'+shortName(tray)+'了';
  }
  if(stand.trays[0].recipe){
   const ready=readyJuiceTrays(state,stand);
   if(ready.length===2)message='两杯都能榨，选你想先做的口味';
   else if(ready.length===1){
    const tray=ready[0],recipe=recipes[tray.recipe];
    hintRecipe=recipe;
    message='点'+recipe.cup+(extractedVolume(state.juiceStrokes?.[tray.side]??0)>0?'，接着榨':'，压一杯')+recipe.juice;
   }
   else if(!guided&&['orange','uncover'].includes(guide.kind)){
    const orders=stand.trays.filter(t=>!state.juicePours.includes(t.side)).map(t=>{
     const recipe=recipes[t.recipe];
     return {recipe,held:state.tray.filter(item=>item.type===recipe.type).length};
    }).sort((a,b)=>b.held-a.held);
    const [first,second]=orders;
    if(first&&(!second||first.held!==second.held)){
     hintRecipe=first.recipe;
     message='再收 '+(3-first.held)+' 个'+first.recipe.fruit+'就能榨'+first.recipe.juice;
    }
    else if(first?.held)message='橘子、草莓各差 '+(3-first.held)+' 个，选一种先榨';
    else message='收齐同种 3 个，榨进同色杯';
   }
  }
  revealedLabel.hidden=true;
  if(stand.trays[0].recipe&&state.juicePours.length){
   const heads=availableHeads(state);
   const uncovered=state.juicePours.map(side=>stand.trays.find(t=>t.side===side)).findLast(t=>heads.has(t.previewId));
   if(uncovered&&guide.kind!=='space'&&(!guided||guide.kind==='pick')){
    readyItemId=uncovered.previewId;
    revealedLabel.hidden=false;revealedLabel.textContent='取'+shortName(uncovered);
    if(!readyJuiceTrays(state,stand).length){
     message=(uncovered.side==='left'?'左盘':'右盘')+'已移开，点桌上的'+shortName(uncovered);
     hintRecipe=undefined;
     showHandoff(uncovered.revealType,'pick');
    }
   }
  }
  setHint(guide.kind,message,hintRecipe);
  const showProgress=!stand.trays[0].recipe&&(guide.kind==='orange'||guide.kind==='uncover');
  progress.hidden=!showProgress;
  if(showProgress){
   const held=state.tray.filter(item=>item.type===stand.orangeType).length;
   const src=icon(stand.orangeType);
   for(const [index,img] of fruit.entries()){
    if(img.getAttribute('src')!==src)img.src=src;
    img.classList.toggle('filled',index<held);
   }
  }
 }
 function setHint(kind,text,recipe){
  if(hint.textContent!==text)hint.textContent=text;
  if(status.dataset.guide!==kind){status.dataset.guide=kind;status.dataset.ready=String(kind==='pour');}
  const ink=recipe?.dark??'';
  if(hint.style.getPropertyValue('--juice-hint-ink')!==ink)hint.style.setProperty('--juice-hint-ink',ink);
 }
 function shortName(tray){return tray.revealType===45?'咖啡':name(tray.revealType);}
 function refresh(state,groups){
  lastGroups=groups;
  if(state!==round){cleanup();round=state;}
  const stand=state.config.layout?.juiceStand;
  if(!stand)return;
  if(state.status!=='playing')press.close();
  const counterDesign=Boolean(stand.counterDesign);
  const key=[counterDesign,...stand.trays.map(tray=>tray.side+'-'+(tray.recipe??'legacy'))].join(':');
  if(!modelSets.has(key))modelSets.set(key,makeModels(counterDesign,stand.trays));
  models=modelSets.get(key);
  if(!station){station=models.station.clone();reservoir=models.jug.clone();scene.add(station,reservoir);}
  const charges=juiceCharges(state),pours=state.juicePours;
  for(const tray of stand.trays){
   if(!tray.recipe||servedCups.has(tray.side)||!pours.includes(tray.side))continue;
   const cup=models[tray.side].getObjectByName('cup').clone();
   cup.name='served-'+tray.recipe;
   const recipe=recipes[tray.recipe],label=document.createElement('span');
   label.className='juice-served-label';label.dataset.flavor=tray.recipe;label.hidden=true;
   label.textContent=recipe.juice;
   label.style.setProperty('--juice-label-ink',recipe.dark);
   label.style.setProperty('--juice-label-tint',recipe.tint);
   label.style.setProperty('--juice-label-rim',recipe.color);
   servedCups.set(tray.side,{cup,label});scene.add(cup);layer.append(label);
  }
  updateStatus(state,stand);
  for(const tray of stand.trays){
   let view=views.get(tray.side);
   if(pours.includes(tray.side)){
    if(view&&!view.start){
     view.liquid.visible=true;view.start=performance.now();view.origin.copy(view.model.position);view.button.remove();
     if(tray.recipe){
      view.liquid.scale.y=.985;
      const cup=view.model.getObjectByName('cup');
      view.cupOrigin=cup.getWorldPosition(new THREE.Vector3());
      view.cupScale=cup.getWorldScale(new THREE.Vector3()).x;
      cup.visible=false;
     }else{
      view.pouring=models.jug.clone();view.stream=models.stream.clone();view.stream.visible=false;scene.add(view.pouring,view.stream);
     }
     progress.hidden=true;
    }
    continue;
   }
   if(!view){view=create(tray);views.set(tray.side,view);}
   const side=tray.side==='left'?'左':'右',recipe=recipes[tray.recipe],ready=recipe?readyJuiceTrays(state).some(t=>t.side===tray.side):charges>0;
   view.action.hidden=!recipe&&!ready;
   const volume=recipe?extractedVolume(state.juiceStrokes?.[tray.side]??0):0;
   const pressAction=recipe&&(volume>0?'续榨 '+Math.round(volume*100)+'%':'压'+recipe.juice);
   if(recipe){
    view.liquid.visible=volume>0;
    view.liquid.scale.y=volume;
    view.button.dataset.flavor=tray.recipe;
    const held=state.tray.filter(i=>i.type===recipe.type).length;
    view.button.dataset.fruitCount=String(ready?3:held);
    const text=ready?pressAction:recipe.juice+' · '+held+'/3';
    if(view.actionText.data!==text)view.actionText.data=text;
   }
   view.button.dataset.ready=String(ready);
   if(recipe)view.button.removeAttribute('aria-disabled');
   else view.button.setAttribute('aria-disabled',String(!ready));
   view.button.setAttribute('aria-label',recipe?
    (ready?pressAction:'查看'+recipe.juice+'配方，已收 '+state.tray.filter(i=>i.type===recipe.type).length+' / 3 个'+recipe.fruit)+'，'+recipe.cup+'，盘下是'+shortName(tray):
    (ready?'倒满'+side+'杯，端走整盘，可拿':'这盘下面是')+shortName(tray));
  }
  if(stand.trays[0].recipe&&state.status==='playing'&&!field.inert&&!moving()&&!press.active){
   const available=readyJuiceTrays(state,stand);
   const fresh=available.filter(t=>!announced.has(t.side)&&state.juiceStrokes?.[t.side]===undefined);
   const next=available.find(t=>t.side===state.juicePressSide)??(fresh.length===1?fresh[0]:null);
   if(next)openPress(next,views.get(next.side)?.button);
   fresh.forEach(t=>announced.add(t.side));
  }
  frame(state,groups,performance.now());
 }
 // Keep cup and saucer full-size on the way to the edge. The collectible
 // stays where it was before the pour, so the player can follow the reveal.
 function slideTray(v,side,slide){
  v.model.position.copy(v.origin);
  const edge=side==='左'?camera.left-2*v.model.scale.x:camera.right+2*v.model.scale.x;
  v.model.position.x=THREE.MathUtils.lerp(v.origin.x,edge,slide);
  v.model.position.y+=slide*.64;v.model.position.z+=slide*.28;
 }
 function pourFromJug(v,side,t){
  const reach=THREE.MathUtils.smoothstep(t,0,.23)*(1-THREE.MathUtils.smoothstep(t,.49,.74));
  const fill=THREE.MathUtils.smoothstep(t,.25,.49);
  v.pouring.position.copy(v.origin);v.pouring.position.x+=.98;v.pouring.position.y+=1.56;v.pouring.position.z+=1.35;
  v.pouring.position.lerp(jugHome,1-reach);
  v.pouring.rotation.set(.30,0,1.07*reach);v.pouring.scale.setScalar(.85);
  v.pouring.getObjectByName('liquid').scale.y=Math.max(.025,1-fill);
  v.pouring.visible=round.status==='playing';v.stream.visible=v.pouring.visible&&t>.25&&t<.49;
  if(v.stream.visible){
   tip.set(-.45,.90,0);v.pouring.localToWorld(tip);
   mouth.set(0,.82,.01);v.model.getObjectByName('cup').localToWorld(mouth);
   delta.subVectors(tip,mouth);v.stream.position.addVectors(tip,mouth).multiplyScalar(.5);
   v.stream.scale.y=delta.length();v.stream.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  v.liquid.scale.y=.045+fill*.94;
  slideTray(v,side,THREE.MathUtils.smoothstep(t,.56,1));
  if(t<.50)setHint('pouring','正在倒满'+side+'杯');
  else setHint('carrying',side+'杯已满，端走整盘');
  progress.hidden=true;
 }
 function frame(state,groups,now){
  const stand=state.config.layout?.juiceStand;
  if(!station||!stand)return;
  const active=state.status==='playing';if(!active)press.close();status.hidden=!active;layer.hidden=!active;
  station.visible=active;
  const rect=field.getBoundingClientRect();
  // The juicer sits on the unused front rim, below the last two pickable stacks.
  const pixelsPerUnit=rect.width/(camera.right-camera.left);
  const scale=Math.min(1.48,35/pixelsPerUnit)*(stand.counterDesign?.81:1);
  const usesSharedJug=!stand.trays[0].recipe;
  station.position.set((camera.left+camera.right)/2-(usesSharedJug?.42:0)*scale,camera.bottom+(camera.top-camera.bottom)*(stand.counterDesign?.054:.085),4.2);
  station.scale.setScalar(scale);
  jugHome.copy(station.position);jugHome.x+=1.02*scale;jugHome.y-=.08;jugHome.z+=.3;
  reservoir.position.copy(jugHome);reservoir.rotation.x=.30;reservoir.scale.setScalar(.87*scale);
  reservoir.getObjectByName('liquid').scale.y=!stand.trays[0].recipe&&juiceCharges(state)?.85:0;
  for(const tray of stand.trays){
   const v=views.get(tray.side);if(!v)continue;
   const item=groups.get(tray.previewId);
   v.model.visible=active;
   if(v.start){
    const recipe=recipes[tray.recipe];
    const t=THREE.MathUtils.clamp((now-v.start)/(reduced.matches?1:recipe?1020:1540),0,1);
    const side=tray.side==='left'?'左':'右';
    if(recipe){
     // Dock the drink before moving the saucer so the two destinations stay distinct.
     v.cupTravel=THREE.MathUtils.smoothstep(t,0,.55);
     slideTray(v,side,THREE.MathUtils.smoothstep(t,.60,1));
     if(t>=.55&&!v.cupLanded){v.cupLanded=true;if(active)onCupLanded();}
     if(t<.60){
      showHandoff(recipe.type,tray.recipe);
      setHint('carrying',recipe.juice+'出杯，送到榨汁机旁');
     }else{
      showHandoff(tray.revealType,'pick');
      setHint('carrying','空托盘移开，露出'+shortName(tray));
     }
    }else pourFromJug(v,side,t);
    if(t>=1){discard(v);views.delete(tray.side);updateStatus(state,stand);}
    invalidate();continue;
   }
   if(!item){v.model.visible=false;continue;}
   v.model.position.copy(item.position);
   const trayScale=stand.counterDesign?item.userData.counterSize??1:1;
   if(stand.counterDesign){
    v.model.scale.setScalar(trayScale);
    v.model.position.x+=(tray.side==='left'?.44:-.44)*trayScale;
    v.model.position.y+=.58*trayScale;v.model.position.z+=1.34*trayScale;
   }else{v.model.position.x-=.17;v.model.position.y+=.69;}
   if(!stand.counterDesign)v.model.position.z+=2.35;
   const p=project(v.model.position);point.copy(v.model.position);point.x+=1;
   const unit=project(point).x-p.x;
   v.button.style.left=p.x-rect.left+'px';v.button.style.top=p.y-rect.top+'px';
   v.button.style.setProperty('--tray-w',Math.round(unit*3.15*trayScale)+'px');
  }
  const still=!moving();
  reservoir.visible=usesSharedJug&&active&&still&&servedCups.size===0;
  for(const [side,{cup,label}] of servedCups){
   const delivery=views.get(side);
   cup.visible=active;
   cup.position.copy(station.position);
   cup.position.x+=(side==='left'?-1.45:1.45)*scale;
   cup.position.y-=.20*scale;cup.position.z+=.3;
   const travel=delivery?.cupTravel??1;
   if(delivery?.cupOrigin){
    cup.position.lerp(delivery.cupOrigin,1-travel);
    cup.position.y+=Math.sin(Math.PI*travel)*.75*scale;
   }
   cup.scale.setScalar(THREE.MathUtils.lerp(delivery?.cupScale??1.32*scale,1.32*scale,travel));
   label.hidden=!active||travel<1;
   if(!label.hidden){
    point.copy(cup.position);point.y-=.09*scale;
    const at=project(point);
    label.style.left=at.x-rect.left+'px';
    label.style.top=Math.min(at.y-rect.top,rect.height-21)+'px';
   }
  }
  const revealed=active&&still&&readyItemId!=null?groups.get(readyItemId):null;
  focus.hidden=!revealed;
  if(revealed){
   const at=project(revealed.position);
   focus.style.left=at.x-rect.left+'px';focus.style.top=at.y-rect.top+'px';
   focus.style.width=2.9*pixelsPerUnit*(revealed.userData.counterSize??1)+'px';
  }
  cues.update(state,groups,active&&still&&guided?guide:null,rect);
 }
 function moving(){for(const v of views.values())if(v.start)return true;return false;}
 return {refresh,frame,closePress:press.close,get moving(){return moving();},get operating(){return moving()||press.active;},
  covers(id){return Boolean(round?.config.layout?.juiceStand?.trays.some(t=>t.previewId===id&&views.get(t.side)?.start));}
 };
}
