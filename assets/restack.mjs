const challenge={
 piles:[
  [57,60,64,59,59,66,62],[54,54,61,56,62,59],
  [64,59,65,61,61,56],[64,56,65,59,62,66],
  [57,60,54,55,55,59,56],[57,60,56,65,55,56,66]
 ],
 goals:[[66,3],[65,3],[57,3]],
 route:[0,3,5,0,0,1,1,2,3,1,2,4,1,2,2,3,4,2,2,3,0,2,3,3,5,5,5,5,4,4,0,5,0,5,4,4,4],
 alternateRoute:[0,1,1,2,4,0,5,3,3,3,0,0,1,2,2,3,4,2,2,3,0,2,3,3,5,5,5,5,4,4,0,5,0,5,4,4,4],
 unshiftedRoute:[2,4,1,4,1,1,0,0,0,3,3,5,0,3,1,2,2,2,2,3,0,2,3,3,5,5,5,5,4,4,0,5,0,5,4,4,4],
 flipRack:true,restack:true,capacity:6
};
const relief={
 piles:[[57,65,66],[57,65,66],[57,65,66],[56,54,62],[56,54,62],[56,54,62]],
 goals:[[66,3],[62,3],[65,3],[54,3],[57,3],[56,3]],
 route:[0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5]
};
export function restackDeal(config){
 if(config.variant!==6)return undefined;
 return config.id===1800?challenge:config.id===1801?relief:undefined;
}
export function borrowPosition(fans,side){
 const result=[...fans];
 result[side]=fans[side].slice(0,-1);
 result[side+2]=[...fans[side+2],fans[side].at(-1)];
 return result;
}
