// Only a versioned mainline board uses the stall rules. Old saves retain their original deal.
const apple=0,cup=3,duck=4,strawberry=6,scissors=30,orange=10961,thermos=11199;
const teachingPiles=[[0, 11199, 6], [4, 4, 6], [0, 4, 6], [10961], [11199, 0, 10961], [11199, 10961]];
const originalChoicePiles=[[11199, 6, 11509, 6], [0, 4, 11199], [0, 6, 11509, 11509], [3, 3, 10961], [10961, 10961, 3], [0, 4, 11199, 4]];
const choicePiles=[[thermos,11509,strawberry,strawberry],...originalChoicePiles.slice(1)];
const teachingRoute=[0, 1, 2, 3, 4, 5, 0, 5, 0, 4, 4];
const originalRoutes={
 cup:{duck:[5, 1, 1, 5, 5, 4, 0, 0, 0, 0, 2, 2, 2, 3, 1, 2, 5, 4, 4],strawberry:[0, 0, 0, 2, 2, 2, 3, 5, 3, 0, 1, 1, 5, 5, 3, 4, 1, 2, 5, 4, 4]},
 orange:{duck:[5, 1, 1, 5, 5, 4, 0, 4, 0, 0, 0, 2, 2, 2, 3, 1, 2, 5, 3, 3],strawberry:[0, 0, 0, 2, 2, 2, 3, 5, 0, 1, 1, 5, 5, 3, 3, 4]},
};

const routes={
 cup:{duck:[1, 1, 5, 5, 5, 4, 0, 0, 2, 2, 2, 3, 4, 4],strawberry:[0, 0, 0, 2, 2, 0, 1, 2, 3, 5, 5, 1, 5, 4, 4, 4]},
 orange:{duck:[1, 1, 5, 5, 5, 4, 0, 4, 0, 0, 0, 2, 2, 2, 3, 3, 3],strawberry:[0, 0, 2, 2, 2, 3, 1, 1, 5, 5, 5, 3, 3, 4]},
};

export function marketEdition(config){
 return config.variant===1 && config.id>=4 && config.id<=6;
}
export function marketSeed(config,pair='cup',edition=config.id===6?'breakfast':'v2'){
 const offset=config.id===6&&edition==='breakfast'?35026000:config.id===5&&edition!=='v1'?35019000:35018000;
 return config.seed+offset+(config.id===5&&pair==='orange'?100:0);
}
export function marketRoutes(pair='cup',edition='v2'){
 return (edition==='v1'?originalRoutes:routes)[pair==='orange'?'orange':'cup'];
}
export function basketPreviewsMatch(plan){
 return !plan.market||plan.market.baskets.every(basket=>plan.piles[basket.lane]?.at(-1)===basket.revealType);
}
export function marketPlan(base,config,pair='cup',edition=config.id===6?'breakfast':'v2'){
 if(config.id===6){
  const market={kind:'rest',baskets:[]};
  if(edition!=='breakfast')return {...base,market};
  // Carry oranges over from the previous order. Keep the flask required for the stall reward.
  const piles=base.piles.map(stack=>stack.map(type=>type===apple?orange:type===orange?apple:type));
  const goals=[orange,thermos,scissors].map(type=>({type,count:3}));
  return {...base,piles,goals,market};
 }
 const choice=config.id===5;
 const baskets=[{lane:3,type:strawberry,revealType:orange}];
 if(choice)baskets.push({lane:4,type:duck,revealType:cup});
 const goals=(choice?[orange,cup]:[orange,strawberry,thermos]).map(type=>({type,count:3}));
 const basketsDeal=edition==='v1'?originalChoicePiles:choicePiles;
 const piles=(choice?basketsDeal:teachingPiles).map(p=>[...p]);
 const plan={...base,goals,piles,market:{kind:choice?'choice':'tutorial',baskets},
  route:[...teachingRoute]};
 if(choice){
  const opening=pair==='orange'?'orange':'cup',orders=marketRoutes(opening,edition);
  plan.market.pair=opening;
  plan.market.edition=edition;
  plan.initialTray=opening==='cup'?[cup,cup]:[orange,orange];
  plan.route=[...(opening==='cup'?orders.duck:orders.strawberry)];
 }
 return plan;
}
