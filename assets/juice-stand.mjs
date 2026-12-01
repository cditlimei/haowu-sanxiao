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
export const isJuiceDeal=config=>config.id===569&&config.variant===6;
export const juiceSeed=config=>config.seed+35020000;
export function juicePlan(plan){
 return {...plan,piles:piles.map(p=>[...p]),goals:[45,33,6].map(type=>({type,count:3})),
  juiceStand:{orangeType:orange,trays},route:[...juiceRoutes.left],alternateRoute:[...juiceRoutes.right]};
}
export function juiceCharges(s,stand=s.config?.layout?.juiceStand){
 return stand?Math.floor((s.collected[stand.orangeType]??0)/3)-s.juicePours.length:0;
}
export function closedJuiceTrays(s,stand=s.config?.layout?.juiceStand){
 return stand?stand.trays.filter(t=>!s.juicePours.includes(t.side)):[];
}
export function pourJuice(s,side,stand=s.config?.layout?.juiceStand){
 if(s.status!=='playing'||juiceCharges(s,stand)<1||!closedJuiceTrays(s,stand).some(t=>t.side===side))return false;
 s.juicePours.push(side);
 return true;
}
