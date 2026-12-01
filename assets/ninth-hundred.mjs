const deals=new Map([
 [802, {"pace": "拆堆", "offset": 1}],
 [803, {"pace": "拆堆", "offset": 7}],
 [804, {"pace": "挑战", "offset": 0, "finish": "two-deep"}],
 [805, {"pace": "缓冲", "offset": 0}],
 [806, {"pace": "拆堆", "offset": 3}],
 [807, {"pace": "拆堆", "offset": 0}],
 [811, {"pace": "缓冲", "offset": 0}],
 [814, {"pace": "拆堆", "offset": 2}],
 [815, {"pace": "拆堆", "offset": 2}],
 [817, {"pace": "挑战", "offset": 3, "finish": "three-stacks"}],
 [818, {"pace": "缓冲", "offset": 3}],
 [819, {"pace": "拆堆", "offset": 2}],
 [823, {"pace": "缓冲", "offset": 5}],
 [826, {"pace": "拆堆", "offset": 2}],
 [827, {"pace": "拆堆", "offset": 1}],
 [829, {"pace": "挑战", "offset": 0, "finish": "two-deep"}],
 [830, {"pace": "缓冲", "offset": 0}],
 [831, {"pace": "拆堆", "offset": 11}],
 [834, {"pace": "挑战", "offset": 7, "finish": "three-stacks"}],
 [835, {"pace": "缓冲", "offset": 0}],
 [839, {"pace": "缓冲", "offset": 3}],
 [841, {"pace": "拆堆", "offset": 78}],
 [842, {"pace": "拆堆", "offset": 3}],
 [843, {"pace": "拆堆", "offset": 1}],
 [844, {"pace": "挑战", "offset": 0, "finish": "two-deep"}],
 [845, {"pace": "缓冲", "offset": 0}],
 [846, {"pace": "拆堆", "offset": 1}],
 [847, {"pace": "拆堆", "offset": 1}],
 [851, {"pace": "缓冲", "offset": 0}],
 [854, {"pace": "拆堆", "offset": 1}],
 [855, {"pace": "挑战", "offset": 3, "finish": "three-stacks"}],
 [856, {"pace": "缓冲", "offset": 0}],
 [858, {"pace": "拆堆", "offset": 7}],
 [859, {"pace": "拆堆", "offset": 0}],
 [862, {"pace": "挑战", "offset": 2, "finish": "two-deep"}],
 [867, {"pace": "缓冲", "offset": 0}],
 [870, {"pace": "拆堆", "offset": 0}],
 [871, {"pace": "拆堆", "offset": 4}],
 [872, {"pace": "拆堆", "offset": 10}],
 [873, {"pace": "挑战", "offset": 5, "finish": "three-stacks"}],
 [874, {"pace": "缓冲", "offset": 0}],
 [875, {"pace": "拆堆", "offset": 3}],
 [879, {"pace": "缓冲", "offset": 0}],
 [882, {"pace": "拆堆", "offset": 5}],
 [883, {"pace": "拆堆", "offset": 2}],
 [885, {"pace": "挑战", "offset": 3, "finish": "two-deep"}],
 [886, {"pace": "缓冲", "offset": 2}],
 [887, {"pace": "拆堆", "offset": 0}],
 [890, {"pace": "挑战", "offset": 9, "finish": "three-stacks"}],
 [891, {"pace": "缓冲", "offset": 0}],
 [895, {"pace": "缓冲", "offset": 1}],
 [898, {"pace": "拆堆", "offset": 1}],
 [899, {"pace": "拆堆", "offset": 4}],
 [900, {"pace": "挑战", "offset": 6, "finish": "two-deep"}],
 [901, {"pace": "缓冲", "offset": 0}],
]);
export function ninthHundredDeal(config){return config.variant===6?deals.get(config.id):undefined;}

export const duet=[12577,69]; // 拨浪鼓、沙锤
// The first instrument to form a pair leads the phrase. Three identical instruments wait for a partner.
export function phraseRecipe(types){
 for(const lead of types){
  if(!duet.includes(lead))continue;
  const other=duet.find(t=>t!==lead);
  if(types.includes(other)&&types.filter(t=>t===lead).length>=2)return [lead,lead,other];
 }
 return null;
}
export function phraseMembers(items){
 const recipe=phraseRecipe(items.map(i=>i.type));
 if(!recipe)return null;
 const rest=[...items];
 return recipe.map(type=>rest.splice(rest.findIndex(i=>i.type===type),1)[0]);
}

export const musicDeal={"piles":[[12577,76,12575,12575,69,78],[12575,71,12576,12577,77,12578],[76,73,77,77,76,70],[73,12576,12578,12576,78],[71,73,71,12578,70],[69,69,12577,70,78]],"route":[4,1,3,5,5,0,4,3,2,1,4,3,1,5,0,2,2,2,4,1,3,0,1,4,2,3,0,0,1,2,5,5,0],"alternateRoute":[3,5,0,0,2,5,4,5,5,5,2,2,1,4,2,1,3,3,1,3,1,0,0,0,0]};
