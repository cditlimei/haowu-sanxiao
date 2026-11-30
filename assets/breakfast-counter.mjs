// Fixed left/right lane pairs in the six-stack table layout, top row first.
export const counterRows=[[0,2],[3,4],[5,1]];
export const oppositeLane=[2,5,0,4,3,1];

export function canServe(food,heads,lane){
 const left=heads[lane],right=heads[oppositeLane[lane]];
 return food.includes(left)&&food.includes(right)&&left!==right;
}
export function counterHeads(food,heads){
 return heads.map((t,i)=>food.includes(t)&&!canServe(food,heads,i)?undefined:t);
}
