const orange=10961;
const trays=[
 {side:'left',lane:3,revealType:45},
 {side:'right',lane:4,revealType:6},
];
const piles=[
 [33, 0, 12588, 4, 29, 12588, 10961, 45],
 [11509, 11509, 12588, 29, 4, 10961, 6],
 [11199, 29, 30, 12588, 0, 10961, 45, 10961],
 [33, 12588, 11199, 4, 11199, 30, 45],
 [29, 11509, 29, 33, 11509, 11509, 6],
 [30, 0, 11509, 29, 12588, 10961, 6, 10961],
];
export const juiceRoutes={
 left:[0, 2, 2, 0, 5, 3, 3, 2, 1, 1, 5, 5, 4, 4, 0, 5, 0, 5, 0, 0, 1, 1, 0, 2, 0, 5, 5, 4, 4, 4, 3, 3, 3, 3, 3, 3],
 right:[1, 5, 5, 1, 2, 4, 4, 5, 0, 0, 2, 2, 3, 3, 0, 5, 0, 5, 0, 0, 1, 1, 0, 2, 0, 5, 5, 4, 4, 4, 3, 3, 3, 3, 3, 3],
};
export const pressRoutes={
 left:[2,5,0,2,2,3,3,0,1,1,4,4,5,5,0,5,0,5,0,0,1,1,0,2,0,5,5,4,4,4,3,3,3,3,3,3],
 right:[1,1,0,0,4,4,2,5,2,2,3,3,5,5,0,5,0,5,0,0,1,1,0,2,0,5,5,4,4,4,3,3,3,3,3,3],
};
export const recipes={
 orange:{type:orange,fruit:'橘子',juice:'橙汁',cup:'橙杯',color:'#ff9816',dark:'#ac4604',light:'#ffcf52',pulp:'#ffd273',tint:'#fff0cb'},
 berry:{type:6,fruit:'草莓',juice:'草莓汁',cup:'红杯',color:'#e82648',dark:'#991735',light:'#ff798a',pulp:'#f47782',tint:'#ffe9eb',foamy:true},
};
export const isJuiceDeal=config=>config.id===569&&config.variant===6;
export const juiceSeed=(config,legacy=false)=>config.seed+(legacy?35020000:35021000);
export function juicePlan(plan,legacy=false){
 const layout=piles.map(p=>[...p]);
 const routes=legacy?juiceRoutes:pressRoutes;
 if(!legacy){
  // One red batch and one orange batch can both be reached from the four open piles.
  for(const [lane,index] of [[0,6],[1,5],[5,5]])layout[lane][index]=recipes.berry.type;
 }
 const cups=legacy?trays:trays.map(t=>({...t,recipe:t.side==='left'?'orange':'berry'}));
 return {...plan,piles:layout,goals:[45,33,6].map(type=>({type,count:!legacy&&type===6?6:3})),
  juiceStand:{orangeType:orange,trays:cups},route:[...routes.left],alternateRoute:[...routes.right]};
}
export function closedJuiceTrays(s,stand=s.config?.layout?.juiceStand){
 return stand?stand.trays.filter(t=>!s.juicePours.includes(t.side)):[];
}
export function readyJuiceTrays(s,stand=s.config?.layout?.juiceStand){
 if(!stand)return [];
 return closedJuiceTrays(s,stand).filter(t=>t.recipe?(s.collected[recipes[t.recipe].type]??0)>=3:
  Math.floor((s.collected[stand.orangeType]??0)/3)>s.juicePours.length);
}
export function juiceCharges(s,stand=s.config?.layout?.juiceStand){
 if(!stand)return 0;
 return stand.trays[0].recipe?readyJuiceTrays(s,stand).length:Math.floor((s.collected[stand.orangeType]??0)/3)-s.juicePours.length;
}
export function pourJuice(s,side,stand=s.config?.layout?.juiceStand){
 if(s.status!=='playing'||!readyJuiceTrays(s,stand).some(t=>t.side===side))return false;
 if(s.juiceStrokes)delete s.juiceStrokes[side];
 if(s.juicePressSide===side)delete s.juicePressSide;
 s.juicePours.push(side);
 return true;
}
