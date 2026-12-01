const deals=new Map([
 [702, {"pace": "拆堆", "offset": 1} ],
 [703, {"pace": "拆堆", "offset": 2} ],
 [704, {"pace": "挑战", "offset": 2, "finish": "two-deep"} ],
 [705, {"pace": "缓冲", "offset": 1} ],
 [706, {"pace": "拆堆", "offset": 1} ],
 [707, {"pace": "拆堆", "offset": 9} ],
 [711, {"pace": "缓冲", "offset": 0} ],
 [714, {"pace": "拆堆", "offset": 1} ],
 [715, {"pace": "挑战", "offset": 1, "finish": "three-stacks"} ],
 [716, {"pace": "缓冲", "offset": 0} ],
 [718, {"pace": "拆堆", "offset": 6} ],
 [719, {"pace": "拆堆", "offset": 5} ],
 [722, {"pace": "挑战", "offset": 4, "finish": "two-deep"} ],
 [723, {"pace": "缓冲", "offset": 0} ],
 [725, {"pace": "拆堆", "offset": 1} ],
 [727, {"pace": "缓冲", "offset": 2} ],
 [730, {"pace": "拆堆", "offset": 0} ],
 [731, {"pace": "拆堆", "offset": 0} ],
 [732, {"pace": "挑战", "offset": 3, "finish": "three-stacks"} ],
 [733, {"pace": "缓冲", "offset": 0} ],
 [734, {"pace": "拆堆", "offset": 5} ],
 [735, {"pace": "拆堆", "offset": 3} ],
 [739, {"pace": "缓冲", "offset": 0} ],
 [742, {"pace": "拆堆", "offset": 12} ],
 [743, {"pace": "挑战", "offset": 1, "finish": "two-deep"} ],
 [744, {"pace": "缓冲", "offset": 0} ],
 [746, {"pace": "拆堆", "offset": 4} ],
 [747, {"pace": "拆堆", "offset": 1} ],
 [749, {"pace": "拆堆", "offset": 4} ],
 [750, {"pace": "挑战", "offset": 0, "finish": "three-stacks"} ],
 [751, {"pace": "缓冲", "offset": 2} ],
 [755, {"pace": "缓冲", "offset": 2} ],
 [758, {"pace": "拆堆", "offset": 1} ],
 [759, {"pace": "拆堆", "offset": 1} ],
 [761, {"pace": "挑战", "offset": 5, "finish": "two-deep"} ],
 [762, {"pace": "缓冲", "offset": 0} ],
 [763, {"pace": "拆堆", "offset": 0} ],
 [765, {"pace": "拆堆", "offset": 5} ],
 [767, {"pace": "缓冲", "offset": 0} ],
 [770, {"pace": "拆堆", "offset": 8} ],
 [771, {"pace": "拆堆", "offset": 3} ],
 [772, {"pace": "挑战", "offset": 3, "finish": "three-stacks"} ],
 [773, {"pace": "缓冲", "offset": 1} ],
 [774, {"pace": "拆堆", "offset": 1} ],
 [775, {"pace": "挑战", "offset": 0, "finish": "two-deep"} ],
 [776, {"pace": "缓冲", "offset": 1} ],
 [778, {"pace": "拆堆", "offset": 13} ],
 [779, {"pace": "拆堆", "offset": 3} ],
 [781, {"pace": "拆堆", "offset": 7} ],
 [783, {"pace": "缓冲", "offset": 0} ],
 [786, {"pace": "拆堆", "offset": 2} ],
 [787, {"pace": "拆堆", "offset": 1} ],
 [789, {"pace": "挑战", "offset": 12, "finish": "three-stacks"} ],
 [790, {"pace": "缓冲", "offset": 0} ],
 [791, {"pace": "拆堆", "offset": 0} ],
 [795, {"pace": "缓冲", "offset": 1} ],
 [798, {"pace": "拆堆", "offset": 4} ],
 [799, {"pace": "拆堆", "offset": 2} ],
 [800, {"pace": "挑战", "offset": 9, "finish": "two-deep"} ],
 [801, {"pace": "缓冲", "offset": 0} ],
]);
export function eighthHundredDeal(config){return config.variant===6?deals.get(config.id):undefined;}

// Lanes are laid out as two columns of three. Follow the rim clockwise.
const clockwise=[0,2,4,1,5,3];
export function coveredStation(sets,heads){
 const lane=clockwise[sets%clockwise.length];
 return heads[lane]!==undefined&&heads.some((head,i)=>i!==lane&&head!==undefined)?lane:-1;
}
export function coveredBoard(state){
 const layout=state.config.layout;
 if(!layout?.carousel)return null;
 const ids=new Set(state.items.map(item=>item.id));
 const reversed=(state.config.boosters.shuffle-state.uses.shuffle)%2;
 const heads=layout.fans.map(fan=>reversed?fan.find(id=>ids.has(id)):fan.findLast(id=>ids.has(id)));
 const sets=state.config.inventory.reduce((sum,row)=>sum+state.collected[row.type],0)/3;
 const lane=coveredStation(sets,heads);
 return {head:heads[lane],pieces:layout.fans[lane]??[],nextHead:heads.filter(id=>id!==undefined).length>1?heads[clockwise[(sets+1)%6]]:undefined};
}

export const carouselDeal={"piles":[[32,38,28,36,39,31],[34,32,39,42,36],[34,35,28,42,37,41],[38,35,38,28,31],[34,35,37,37,41],[32,39,36,42,31,41]],"route":[4,1,3,3,1,2,5,5,0,2,2,5,0,5,0,3,4,4,0,1,2,4,2,3,5,1,0,5,3,0,4,1,2]};
