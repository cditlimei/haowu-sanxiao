// Target balls make mixed sets. Other objects still match in threes.
export function kitPriority(kit,type,tray,heads){
 if(!kit?.includes(type))return null;
 if(tray.includes(type))return 0;
 const ready=kit.every(t=>tray.includes(t)||heads.includes(t));
 return (ready?100:0)+10*kit.filter(t=>tray.includes(t)).length+2;
}
export function kitMembers(kit,items,typeOf){
 const group=kit.map(t=>items.find(item=>typeOf(item)===t));
 return group.includes(undefined)?null:group;
}
