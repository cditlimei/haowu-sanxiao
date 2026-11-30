// An ordinary pair in the tray holds the kite line until its third piece is taken.
export function hasAnchorPair(balloons, trayTypes) {
 const singles=new Set();
 for(const type of trayTypes){
  if(balloons.includes(type))continue;
  if(singles.has(type))return true;
  singles.add(type);
 }
 return false;
}
