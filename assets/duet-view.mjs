export function duetView(panel,icon){
 let active=false,key='',voices,rows=[];
 function refresh(state){
  const instruments=state.config.layout?.duet;
  panel.hidden=!instruments;
  if(!instruments){active=false;return;}
  if(!active){
   active=true;key='';voices=instruments;panel.replaceChildren();
   rows=voices.map((lead,i)=>{
    const row=document.createElement('div'),name=document.createElement('b');
    name.textContent=i?'沙锤领奏':'鼓领奏';row.append(name);
    const notes=[lead,lead,voices[1-i]].map(type=>{
     const img=new Image();img.src=icon(type);img.alt=type===voices[0]?'拨浪鼓':'沙锤';row.append(img);return img;
    });
    const mark=document.createElement('strong');row.append(mark);panel.append(row);
    return {lead,notes,mark,row};
   });
  }
  const stamp=voices.map(t=>state.collected[t]+','+state.tray.filter(i=>i.type===t).length).join('/');
  if(stamp===key)return;
  key=stamp;
  rows.forEach(({lead,notes,mark,row},i)=>{
   const done=state.collected[lead]>=2,held=voices.map(t=>state.tray.filter(i=>i.type===t).length);
   row.classList.toggle('played',done);mark.textContent=done?'✓':'';
   notes.forEach((img,j)=>img.classList.toggle('held',!done&&(j<2?held[i]>j:held[1-i]>0)));
  });
 }
 function play(phrase){
  const part=rows.find(row=>row.lead===phrase[0]);
  if(!part||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  part.notes.forEach((note,i)=>note.animate([{transform:'scale(1)'},{transform:'scale(1.32)',offset:.35},{transform:'scale(1)'}],{duration:240,delay:150*i}));
 }
 return {refresh,play};
}

export function drumBeat(context,isDrum,start){
 const gain=context.createGain();
 const duration=isDrum?.22:.12;
 let source;
 if(isDrum){
  source=context.createOscillator();source.frequency.setValueAtTime(196,start);
  source.frequency.exponentialRampToValueAtTime(73,start+.14);source.connect(gain);
 }else{
  const buf=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  source=context.createBufferSource();source.buffer=buf;
  const filter=context.createBiquadFilter();filter.type='highpass';filter.frequency.value=3600;
  source.connect(filter);filter.connect(gain);
 }
 gain.gain.setValueAtTime(.001,start);gain.gain.linearRampToValueAtTime(isDrum?.23:.16,start+.008);
 gain.gain.exponentialRampToValueAtTime(.001,start+duration);
 gain.connect(context.destination);source.start(start);source.stop(start+duration);
}
