function leverPose(stroke){
 const angle=-.23+stroke*.66;
 return {angle,tipX:76+163*Math.cos(angle),tipY:54+163*Math.sin(angle),
  gripX:76+128*Math.cos(angle),gripY:54+128*Math.sin(angle)};
}
function touchesLever(canvas,event,stroke){
 const box=canvas.getBoundingClientRect();
 const {tipX,tipY}=leverPose(stroke);
 const x=box.left+76*box.width/400,y=box.top+54*box.height/275;
 const dx=(tipX-76)*box.width/400,dy=(tipY-54)*box.height/275;
 const px=event.clientX-x,py=event.clientY-y;
 const along=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy)));
 return Math.hypot(px-along*dx,py-along*dy)<=24;
}
function drawingTools(c){
 const grad=(x,y,u,v,stops)=>{const g=c.createLinearGradient(x,y,u,v);stops.forEach(([n,col])=>g.addColorStop(n,col));return g;};
 const fill=(shape,style)=>{c.beginPath();shape();c.fillStyle=style;c.fill();};
 const ellipse=(x,y,rx,ry,style)=>fill(()=>c.ellipse(x,y,rx,ry,0,0,Math.PI*2),style);
 const rect=(x,y,w,h,r,style)=>fill(()=>c.roundRect(x,y,w,h,r),style);
 const poly=(ps,style)=>fill(()=>{c.moveTo(...ps[0]);for(const p of ps.slice(1))c.lineTo(...p);c.closePath();},style);
 const line=(ps,width,style)=>{c.beginPath();c.moveTo(...ps[0]);for(const p of ps.slice(1))c.lineTo(...p);c.strokeStyle=style;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke();};
 return {grad,fill,ellipse,rect,poly,line};
}
function paintGlass(c,{grad,ellipse,rect,line},recipe,fruit,volume,flow,time,reduced,measurements,celebration=1){
 const {color,dark,light,tint}=recipe;
 // Serving glass, including the liquid surface and a small matching fruit on the rim.
 const glassX=277,base=234,top=145,level=base-5-volume*73;
 ellipse(glassX,base+6,43,6,'#56523230');
 ellipse(glassX,base+5,43,5,tint);
 line([[235,base+5],[247,base+9],[308,base+9],[319,base+5]],3,color);
 const cup=()=>{c.moveTo(232,top);c.lineTo(244,base);c.quadraticCurveTo(glassX,base+9,310,base);c.lineTo(322,top);c.closePath();};
 c.save();c.beginPath();cup();c.clip();c.fillStyle=grad(231,0,322,0,[[0,'#cae1d688'],[.12,'#ffffffb8'],[.46,'#ffffff24'],[.77,'#f2fff54a'],[1,'#b7d4c299']]);c.fillRect(231,top-1,92,100);
 if(volume>.006){
  c.fillStyle=grad(0,level,0,base+6,[[0,light],[.12,color],[.60,color],[1,dark]]);c.fillRect(231,level,92,base+12-level);
  const wave=reduced?0:Math.sin(time*.016)*1.6*flow;
  ellipse(glassX,level+wave,38,4.2,light);
  line([[248,level+wave],[260,level+wave+.7],[278,level+wave+.5]],1.5,recipe.tint);
  const sheen=grad(241,0,273,0,[[0,'#ffffff00'],[.34,'#ffffff34'],[1,'#ffffff00']]);
  c.fillStyle=sheen;c.fillRect(241,level+3,32,base-level);
  // Pulp settles at rest. Motion follows the incoming stream.
  const drift=reduced?0:Math.sin(time*.006)*flow;
  c.save();c.beginPath();c.rect(236,level+1,70,base-level+5);c.clip();
  if(recipe.foamy){
   // Blended strawberries leave a pale pink foam collar.
   for(let j=0;j<15;j++){
    const x=237+j*4.8,y=level+2+Math.sin(j*2.1)*1.6+wave;
    ellipse(x,y,2.5+(j%3),1.7+(j%2),j%3?'#ffb3c0':'#ffe1e6');
   }
   for(let j=0;j<13;j++){
    const x=244+(j*31)%55,y=base-((j*17)%62);
    if(y>level+6)ellipse(x+drift,y,1.4,.9,'#a923448c');
   }
  }else{
   // Translucent citrus vesicles catch the light below the meniscus.
   for(let j=0;j<22;j++){
    const x=241+(j*29)%60,y=base-((j*17)%62);
    if(y>level+4)line([[x+drift,y],[x+drift+1.6,y-2.6]],1.5,j%3?'#ffe497c4':'#f578157a');
   }
  }
  c.restore();
 }
 line([[243,top+8],[252,base-9]],2.5,'#ffffffbd');line([[312,top+8],[304,base-8]],1.6,'#fffefaab');c.restore();
 line([[232,top],[244,base],[254,base+3],[300,base+3],[310,base],[322,top]],1.8,'#7b998f9c');
 c.beginPath();c.ellipse(glassX,top,45,5,0,0,Math.PI*2);
 c.strokeStyle=grad(0,top-5,0,top+5,[[0,color],[.45,light],[1,dark]]);c.lineWidth=4.5;c.stroke();
 // Match the serving tray before anything has flowed into the cup.
 line([[247,base],[257,base+3],[300,base+3],[307,base]],3,color);
 if(celebration<1){
  const e=1-(1-celebration)**2;
  c.save();c.globalAlpha=1-celebration;
  c.beginPath();c.ellipse(glassX,level,7+24*e,1+3*e,0,0,Math.PI*2);
  c.strokeStyle=recipe.tint;c.lineWidth=1.6;c.stroke();
  for(const [dx,dy] of [[-28,12],[-18,19],[16,21],[29,12]]){
   ellipse(glassX+dx*e,level-dy*e,1.6,2.5,color);
  }
  c.restore();
 }
 // Etched volume marks stay fixed as the liquid surface rises.
 for(const [y,w] of [[192,7],[156,10]])line([[307-w,y],[307,y]],2,dark);
 if(measurements){
 c.font='bold 13px system-ui, sans-serif';c.textBaseline='middle';c.fillStyle=dark;
 c.fillText('满杯',327,156);c.fillText('半杯',327,192);
 }
 // The order band stays visible on the empty glass and as juice rises behind it.
 rect(246,205,62,22,7,tint);
 rect(248,207,58,18,5,dark);
 c.font='bold 12px system-ui, sans-serif';c.textBaseline='middle';c.fillStyle='#fffcf2';
 c.fillText(recipe.juice,recipe.foamy?266:272,217);
 if(fruit.complete&&fruit.naturalWidth)c.drawImage(fruit,250,207,17,17);
 return level;
}
export function finishedDrink(recipe,icon){
 const canvas=document.createElement('canvas');
 canvas.width=324;canvas.height=336;
 const c=canvas.getContext('2d');
 c.setTransform(3,0,0,3,-224*3,-140*3);
 const tools=drawingTools(c),fruit=new Image();
 function draw(){
  c.clearRect(224,140,108,112);
  paintGlass(c,tools,recipe,fruit,1,0,0,true,false);
  if(fruit.complete&&fruit.naturalWidth)c.drawImage(fruit,234,144,25,25);
 }
 fruit.onload=draw;fruit.src=icon(recipe.type);draw();
 return canvas;
}
// Board icons have transparent margins. Fit the actual fruit to the press.
const fruitBounds=new WeakMap();
function visibleFruit(image){
 if(!image.complete||!image.naturalWidth)return null;
 if(fruitBounds.has(image))return fruitBounds.get(image);
 const canvas=document.createElement('canvas');
 canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
 const {width,height}=canvas,data=ctx.getImageData(0,0,width,height).data;
 let left=width,top=height,right=-1,bottom=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  if(data[(y*width+x)*4+3]<48)continue;
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 const bounds=right<left?null:[left,top,right-left+1,bottom-top+1];
 fruitBounds.set(image,bounds);return bounds;
}

// Draw the mechanism and the juice from the same stroke value as the handle.
function paintPress(ctx,recipe,fruit,load,stroke,volume,flow,time,reduced,guide,reach=1,celebration=1){
 const c=ctx,{color,dark,light}=recipe;
 const tools=drawingTools(c),{grad,fill,ellipse,rect,poly,line}=tools;
 const metal=grad(77,0,100,0,[[0,'#4c6a5d'],[.24,'#e5ecda'],[.45,'#f8f5de'],[.72,'#80a99b'],[1,'#4c6a5d']]);
 const bowl=grad(0,149,0,198,[[0,'#fff9da'],[.16,'#e0e6ba'],[.24,'#a9c692'],[.6,'#739773'],[1,'#365e4d']]);
 c.clearRect(0,0,400,275);
 c.save();c.filter='blur(5px)';ellipse(190,245,146,8,'#5c54372d');c.restore();
 // Cast foot and sliding piston.
 rect(37,224,169,18,9,'#395c48');rect(39,218,168,19,10,grad(0,218,0,240,[[0,'#dbebbf'],[.36,'#a6c5a2'],[.8,'#76a38a'],[1,'#648674']]));
 rect(64,185,100,37,10,grad(64,185,160,224,[[0,'#cadfc1'],[.45,'#88ad8a'],[1,'#3c6c57']]));
 rect(57,55,26,161,11,grad(55,0,86,0,[[0,'#456d58'],[.29,'#a6c6a6'],[.5,'#c4d8b9'],[.78,'#749d83'],[1,'#49755f']]));
 rect(78,62,18,135,7,metal);
 // Guide rails, rivets and an exposed return spring make the travel legible.
 line([[61,67],[61,197]],1.5,'#d3e1ba');line([[79,70],[79,180]],1,'#456b5d');
 for(const y of [80,171,207]){ellipse(68,y,3.8,3.8,'#587161');ellipse(67,y-1,2.5,2.5,'#d1d6af');line([[66,y],[69,y-1]],.8,'#697d69');}
 for(let k=0;k<9;k++){const y=85+k*(5.2-2.4*stroke);line([[83,y],[94,y+2]],2.2,'#8d9b87');line([[84,y-.5],[91,y+1]],.8,'#f8f5dd');}
 const level=paintGlass(c,tools,recipe,fruit,volume,flow,time,reduced,true,celebration);
 // Three matching fruit pieces settle independently and compress under the piston.
 ellipse(145,151,57,13,'#688970');ellipse(145,150,51,10,'#e6d4a1');
 const crush=extractedVolume(stroke),pressY=67+stroke*64;
 const fruitTop=Math.max(67+.14*64,pressY)+15;
 const stackHeight=154-fruitTop,lowerHeight=stackHeight*.65;
 const bounds=visibleFruit(fruit);
 const settled=Math.min(1,load/.82);
 if(settled>0){
  c.save();c.globalAlpha=settled;
  ellipse(122,151,15+crush*4,3,'#69562d42');ellipse(163,152,15+crush*4,3,'#69562d42');
  c.restore();
 }
 for(let i=0;i<3;i++){
  const p=Math.max(0,Math.min(1,(load-i*.18)/.64));if(p===0)continue;
  const ease=1-(1-p)**3,upper=i===2;
  const w=(upper?39:41)*(1+.25*crush);
  const h=upper?stackHeight-lowerHeight*.77:lowerHeight;
  const x=[121-3*crush,161+3*crush,141][i]+(i-1)*(1-ease)*26;
  const y=(upper?fruitTop+h:154)-(1-ease)*88;
  c.save();c.translate(x,y);c.rotate((1-p)*(i%2?.5:-.4));
  if(bounds)c.drawImage(fruit,...bounds,-w/2,-h,w,h);
  else{ellipse(0,-h/2,w*.45,h*.49,color);ellipse(-5,-h*.7,4,2,light);}
  // A widening split exposes pulp where the lower fruit bulges outward.
  if(!upper&&crush>.12){
   c.save();c.scale(w,h);if(i===1)c.scale(-1,1);
   const opening=Math.min(.24,(crush-.12)*.42);
   fill(()=>{c.moveTo(-.39,-.47);c.quadraticCurveTo(-.18,-.38,.06,-.54);
    c.quadraticCurveTo(-.09,-.43+opening,-.30,-.40+opening);c.closePath();},
    recipe.pulp);
   c.restore();
  }
  c.restore();
 }
 // The first juice wells up around the crushed fruit before it reaches the glass.
 if(crush>0){
  c.save();c.globalAlpha=Math.min(1,crush*4);
  ellipse(146,151,47*crush,2+2*crush,dark);
  ellipse(146,150,43*crush,1.8,color);
  for(let i=0;i<5;i++)ellipse(146+(i-2)*14*crush,149+Math.sin(i)*1.2,2.4,1,light);
  c.restore();
 }
 // Spout is physically connected to the bowl. The stream thins as the press empties.
 if(!reduced&&flow>.16&&stroke<.92){
  for(let j=0;j<7;j++){const phase=(time*.0019+j*.143)%1,dir=j%2?1:-1;
   const x=143+dir*(21+phase*(26+(j%3)*9)),y=147-Math.sin(phase*Math.PI)*(12+j%4*5);
   ellipse(x,y,1.1+1.2*(1-phase),2.4*(1-phase)+.6,color);}
 }
 if(flow>.025){
  const berry=recipe.foamy;
  const fall=level-150,span=berry?57:62;
  const thickness=Math.sqrt(flow);
  const width=(berry?10:7.5)*thickness+3*Math.sin(stroke*Math.PI)*thickness;
  // Advance the leading edge along the same arc that carries the full stream.
  const hitX=213+span,tipX=213+span*reach,tipY=150+fall*reach*reach;
  c.beginPath();c.moveTo(213,150);c.quadraticCurveTo(213+span*reach*.5,150,tipX,tipY);
  c.lineCap='round';
  if(width>1.5){c.lineWidth=width+1.3;c.strokeStyle=dark;c.stroke();}
  c.lineWidth=Math.max(.8,width);c.strokeStyle=color;c.stroke();
  c.lineWidth=Math.min(berry?1.3:1.7,width*.32);
  c.strokeStyle=grad(213,150,hitX,level,[[0,light],[.55,recipe.tint],[1,light]]);c.stroke();
  if(!reduced&&reach===1&&volume>.003){
   c.save();c.globalAlpha=Math.min(1,flow*2);
   if(berry){
    // Thick berry juice forms a small collar of bubbles at the point of impact.
    for(let j=0;j<7;j++){
     const phase=(time*.0014+j/7)%1,dir=j%2?1:-1;
     const x=hitX+dir*phase*(6+j),y=level-1+Math.sin(j*2)*1.1;
     const radius=(1-phase)*2.3+.7;
     ellipse(x,y,radius,radius*.76,'#ffc4cf');
     ellipse(x-.3,y-.4,radius*.36,radius*.22,'#fff2f4');
    }
   }else{
    const phase=(time*.0026)%1;
    c.globalAlpha*=(1-phase);
    c.beginPath();c.ellipse(hitX,level,2+phase*12,1+phase*2,0,0,Math.PI*2);
    c.strokeStyle=light;c.lineWidth=1.3;c.stroke();
    c.globalAlpha=flow;
    for(let j=0;j<4;j++){
     const step=(time*.0027+j*.25)%1;
     const x=hitX+(j%2?1:-1)*step*(6+j);
     const y=level-Math.sin(step*Math.PI)*(3+5*flow);
     ellipse(x,y,1,1.5,light);
    }
   }
   c.restore();
  }
 }
 fill(()=>{c.moveTo(87,149);c.quadraticCurveTo(135,166,199,149);c.lineTo(217,145);c.lineTo(218,152);c.lineTo(197,159);c.quadraticCurveTo(188,194,146,194);c.quadraticCurveTo(106,191,87,149);},bowl);
 line([[90,149],[116,155],[150,158],[182,155],[216,148]],3,'#fff5cf');
 // Wet the channel in the fruit's own colour up to the spout.
 if(crush>0){
  c.save();c.globalAlpha=Math.min(1,crush*6);
  line([[142,156],[168,156],[193,152],[213,149]],2.8,color);
  line([[160,155.5],[178,154.6],[193,151.8]],.85,light);
  c.restore();
 }
 rect(135,pressY-19,11,31,4,grad(135,0,148,0,[[0,'#6c8c7c'],[.38,'#fff7d9'],[1,'#6e8e80']]));
 ellipse(141,pressY+9,37,8,'#446451');fill(()=>{c.moveTo(104,pressY+8);c.bezierCurveTo(105,pressY-15,177,pressY-15,178,pressY+8);c.quadraticCurveTo(142,pressY+20,104,pressY+8);},grad(0,pressY-12,0,pressY+11,[[0,'#e5f0ce'],[.32,'#b9d2ad'],[1,'#739783']]));
 // Lever pivots at the fixed axle and drives the piston as the player's finger descends.
 const {angle,tipX,tipY,gripX,gripY}=leverPose(stroke);
 line([[77,55],[tipX,tipY]],12,'#3f5e51');line([[77,53],[tipX,tipY-2]],6,'#bdd2b9');
 line([[gripX,gripY],[tipX+8,tipY+2]],17,dark);
 line([[gripX,gripY-2],[tipX+7,tipY]],11,color);
 line([[gripX+2,gripY-5],[tipX+3,tipY-3]],2,light);
 line([[106,54+30*Math.sin(angle)],[140,pressY-14]],7,'#829c89');ellipse(76,54,13,13,'#5a7862');ellipse(76,54,8,8,'#d8e1c6');ellipse(76,54,3,3,'#7e9982');
 // Place the prompt beside the actual grip, including after a partial stroke.
 if(guide&&stroke<.99){
  const x=tipX+28,y=tipY+2,offset=reduced?0:2*Math.sin(time*.009);
  c.save();c.translate(0,offset);
  const path=[[x,y],[x-1,y+16],[x-3,y+23]];
  const head=[[x-9,y+15],[x-3,y+23],[x+5,y+17]];
  for(const [width,ink] of [[6,'#fff8df'],[3,'#496c54']]){line(path,width,ink);line(head,width,ink);}
  c.restore();
 }

}
export const extractedVolume=stroke=>Math.max(0,(stroke-.14)/.86);

export function pressPreview(recipe,stroke,icon){
 const canvas=document.createElement('canvas');
 canvas.width=800;canvas.height=550;canvas.className='press-preview';
 const volume=extractedVolume(stroke);
 canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label',recipe.juice+'，杯量约 '+Math.round(volume*100)+'%');
 const ctx=canvas.getContext('2d');ctx.scale(2,2);
 const fruit=new Image();
 const draw=()=>paintPress(ctx,recipe,fruit,1,stroke,volume,0,0,true,false);
 fruit.onload=draw;fruit.src=icon(recipe.type);draw();
 return canvas;
}
export function fruitPress(field,icon,done,sound,dismiss,checkpoint){
 const dialog=document.createElement('section');dialog.className='fruit-press';dialog.hidden=true;dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','手压榨汁机');
 const card=document.createElement('div');card.className='press-card';
 const title=document.createElement('h3'),titleFruit=document.createElement('img');
 titleFruit.alt='';
 const cupLabel=document.createElement('span');cupLabel.className='press-cup-label';
 const cupVolume=document.createElement('span');cupVolume.className='press-cup-volume';cupVolume.setAttribute('aria-hidden','true');
 const titleText=document.createTextNode('');
 title.append(titleFruit,titleText);
 const status=document.createElement('p');status.setAttribute('role','status');
 const canvas=document.createElement('canvas');canvas.width=800;canvas.height=550;canvas.setAttribute('aria-hidden','true');
 const handle=document.createElement('button');handle.type='button';handle.className='press-handle';
 const back=document.createElement('button');back.type='button';back.className='press-back';back.textContent='回盘面';
 const cupBadge=document.createElement('div');cupBadge.className='press-cup-badge';cupBadge.append(cupLabel,cupVolume);
 card.append(title,cupBadge,canvas,status,handle,back);dialog.append(card);field.append(dialog);
 const ctx=canvas.getContext('2d');ctx.setTransform(2,0,0,2,0,0);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // The piston travels freely before it reaches the fruit. The cup catches up
 // with the extracted volume as the stream falls, including after a drag stops.
 let volume=0,flow=0,lastPaint=0;
 let heldControls=[];
 let streamStart=null;
 let order=null,fruit=null,raf=0,opened=0,stroke=0,startY=null,startStroke=0,auto=null,finished=0,caller=null;
 function close(){
  if(!order)return;
  sound(0);
  for(const [control,wasInert] of heldControls)control.inert=wasInert;heldControls=[];
  const captured=pointer;pointer=null;
  if(captured!==null)for(const target of [canvas,handle])if(target.hasPointerCapture(captured))target.releasePointerCapture(captured);
  cancelAnimationFrame(raf);raf=0;order=null;auto=null;startY=null;finished=0;dialog.hidden=true;
  if(caller?.isConnected&&document.activeElement===handle)caller.focus({preventScroll:true});
  caller=null;
 }
 function requestDraw(){if(order&&!raf)raf=requestAnimationFrame(draw);}
 function draw(now){
  raf=0;if(!order)return;
  if(auto)stroke=auto.from+(1-auto.from)*Math.max(0,Math.min(1,(now-auto.time)/auto.ms));
  order.strokes[order.side]=stroke;
  const dt=Math.min(80,Math.max(0,now-lastPaint));lastPaint=now;
  const extracted=extractedVolume(stroke);
  const remaining=Math.max(0,extracted-volume);
  flow=Math.min(1,remaining*11);
  if(flow>.025)streamStart??=now;
  else streamStart=null;
  const reach=reduced.matches||streamStart===null?1:Math.min(1,(now-streamStart)/145);
  if(remaining<.001)volume=extracted;
  else if(reach===1)volume+=remaining*(1-Math.exp(-dt/145));
  sound(flow,order.recipe,volume);
  if(!finished){
   const hint=flow>.025?order.recipe.juice+'正在流入'+order.recipe.cup:restHint();
   if(status.textContent!==hint)status.textContent=hint;
  }
  const load=reduced.matches?1:Math.min(1,(now-opened)/560);
  if(stroke>=1&&volume>.998&&!finished){
   finished=now;dialog.dataset.phase='full';status.textContent=order.recipe.juice+'已满，马上上桌';handle.textContent='满杯';handle.setAttribute('aria-disabled','true');
  }
  const percent=(finished?100:Math.floor(volume*100))+'%';
  if(cupVolume.textContent!==percent)cupVolume.textContent=percent;
  const fullHold=reduced.matches?240:900;
  const celebration=finished&&!reduced.matches?Math.min(1,(now-finished)/fullHold):1;
  paintPress(ctx,order.recipe,fruit,load,stroke,volume,flow,now,reduced.matches,!auto&&startY===null&&!finished,reach,celebration);
  if(finished&&now-finished>fullHold){
   const side=order.side;close();done(side);return;
  }
  if(load<1||auto||finished||remaining>.001)requestDraw();
 }
 function squeeze(){
  if(!order||finished||auto)return;
  auto={from:stroke,time:Math.max(performance.now(),opened+(reduced.matches?0:540)),ms:reduced.matches?230:Math.max(320,1350*(1-stroke))};
  requestDraw();dialog.dataset.phase='press';
 }
 function restHint(){
  if(volume>=.84)return '快满了，再压一点就能出杯';
  if(volume>=.5-Number.EPSILON)return '已过半杯，继续向下压';
  if(volume>0)return '还没到半杯，继续向下压';
  if(startY!==null&&!stroke)return '抓住把手，向下压';
  return stroke?'再往下压一点，压到果肉就出汁':'沿箭头向下压，或轻点把手';
 }
 let pointer=null,moved=false,startX=0,pressedAt=0;
 const pressed=e=>{
  if(!order||finished||auto||!e.isPrimary||e.button!==0)return;
  if(e.currentTarget===canvas&&!touchesLever(canvas,e,stroke))return;
  pointer=e.pointerId;pressedAt=e.timeStamp;moved=false;startX=e.clientX;startY=e.clientY;startStroke=stroke;requestDraw();e.currentTarget.setPointerCapture(e.pointerId);
 };
 const dragged=e=>{
  if(e.pointerId!==pointer||startY===null||auto||finished)return;
  const pixels=e.clientY-startY;
  if(Math.hypot(e.clientX-startX,pixels)>5)moved=true;
  if(!moved||pixels<=5)return;
  const distance=pixels/Math.max(58,canvas.clientHeight*.40);
  stroke=Math.max(stroke,Math.min(1,startStroke+distance));
  order.strokes[order.side]=stroke;
  dialog.dataset.phase='press';requestDraw();
 };
 function release(e){
  if(e.pointerId!==pointer||startY===null)return;
  if(e.type==='pointerup')dragged(e);
  pointer=null;startY=null;
  if(e.type==='pointerup'&&!moved&&e.timeStamp-pressedAt<=400){squeeze();return;}
  if(!finished&&stroke<1){
   dialog.dataset.phase=stroke?'paused':'loaded';
   if(stroke>0)checkpoint();
  }
  requestDraw();
 }
 for(const target of [handle,canvas]){
  target.addEventListener('pointerdown',pressed);target.addEventListener('pointermove',dragged);
  target.addEventListener('pointerup',release);target.addEventListener('pointercancel',release);
  target.addEventListener('lostpointercapture',release);
 }
 handle.setAttribute('aria-keyshortcuts','ArrowDown Enter Space');
 handle.addEventListener('keydown',event=>{
  if(event.key!=='ArrowDown'||!order)return;
  event.preventDefault();
  if(event.repeat||finished||auto||startY!==null||stroke>=1)return;
  // Cross the piston's free travel first, then extract a quarter cup per press.
  stroke=Math.min(1,(Math.round(Math.max(.14,stroke)*10000)+2150)/10000);
  order.strokes[order.side]=stroke;
  dialog.dataset.phase=stroke===1?'press':'paused';
  checkpoint();
  requestDraw();
 });
 // Physical taps are handled on release. Keyboard and assistive activation send a zero-detail click.
 handle.onclick=e=>{if(e.detail===0)squeeze();};
 function backToTable(){close();dismiss();}
 back.onclick=backToTable;dialog.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();backToTable();}};
 function open(recipe,side,returnTo,strokes){
  if(order)return;
  const game=field.closest('#game');
  heldControls=[...game.querySelectorAll('footer,.bell-rail,#bell-guide-toggle,#board-controls')].map(el=>[el,el.inert]);
  for(const [el] of heldControls)el.inert=true;
  order={recipe,side,strokes};caller=returnTo;fruit=new Image();fruit.src=icon(recipe.type);stroke=strokes[side]??0;startY=null;auto=null;finished=0;
  dialog.hidden=false;dialog.dataset.recipe=side;dialog.dataset.phase=stroke?'paused':'loaded';dialog.style.setProperty('--juice-color',recipe.dark);
  dialog.style.setProperty('--juice-tint',recipe.tint);
  volume=extractedVolume(stroke);
  titleFruit.src=fruit.src;titleText.data=recipe.fruit+' → '+recipe.juice;cupLabel.textContent=recipe.cup;cupVolume.textContent=Math.floor(volume*100)+'%';status.textContent=restHint();handle.textContent=matchMedia('(hover: hover) and (pointer: fine)').matches?'压下把手 · ↓ 分次压':'压下把手';handle.title='向下拖动压杆，或轻点压到底。键盘按 ↓ 压四分之一杯，空格压到底';handle.removeAttribute('aria-disabled');
  handle.setAttribute('aria-label','压下把手榨'+recipe.juice);handle.focus({preventScroll:true});
  flow=0;streamStart=null;lastPaint=performance.now();opened=stroke?lastPaint-560:lastPaint;fruit.onload=requestDraw;requestDraw();
 }
 return {open,close,get active(){return Boolean(order);}};
}
