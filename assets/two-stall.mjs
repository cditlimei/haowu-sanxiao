export function stallStage(gates,collected){
 if(!gates)return null;
 if((collected[gates.first]??0)<3)return 0;
 return (collected[gates.second]??0)<3?1:2;
}

export function closedStallLane(gates,collected){
 const stage=stallStage(gates,collected);
 return stage===0?gates.right:stage===1?gates.left:null;
}
