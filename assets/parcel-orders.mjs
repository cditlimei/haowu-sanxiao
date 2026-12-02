import {picnic} from './front-century.mjs';
import {chapterParcels} from './parcel-chapters.mjs?rev=seal15946';

// Slots in each rule: pile, loose items above the package, seal type.
// Opening moves are verified in the game and reused by the editor and handbook.
const orders = new Map([
 ...chapterParcels,
 [1593, {seed:2061135536, mode:"choice", seals:[[1,0,69],[2,1,64]], opening:[0,2,3,3,0,5,4,4,2], reverse:[5,0,0,4,4,2,3,3,2]}],
 [100,picnic],
 [12, {seed:2061116726, seals:[[5,0,15]], opening:[0,0,4]}],
 [14, {seed:2061116746, seals:[[5,0,29],[2,0,16]], opening:[1,3,4,5,3,4,5]}],
 [569, {seed:2061120296, seals:[[4,0,29],[1,0,12588]], opening:[2,2,5,4,4,0,0]}],
 [15011, {seed:2061269716, seals:[[1,0,48]], opening:[0,2,5]}],
 [15012, {seed:2061269726, mode:'choice', seals:[[1,0,46],[0,1,44]], opening:[3,3,0,2,4,4,2,5], reverse:[0,2,2,4,4,5,3,3]}],
]);

// Older saves at the juice stand and after the tea table can still contain retired parcel boards.
export function* campaignParcelModes(){
 for(const [level,entry] of orders){
  if(level!==569&&level!==1601)yield [level,entry.mode??(entry.seals.length===1?'single':'sequence')];
 }
}

const parcelRevisionSeeds = new Map([
 [17312,2063209726],
 [17396,2063210566],
 [17449,2063211096],
 [17656,2063273166],
 [17669,2063273296],
 [17814,2063274746],
 [17831,2063274916],
 [17858,2063275186],
 [16746,2063084066],
 [16866,2063085266],
 [16906,2063085666],
 [16936,2063085966],
 [16126,2062957866],
 [16156,2062958166],
 [16222,2062958826],
 [16252,2062959126],
 [16266,2062959266],
 [16326,2062959866],
 [16359,2062960196],
 [16516,2063021766],
 [16532,2063021926],
 [16576,2063022366],
 [16616,2063022766],
 [16629,2063022896],
 [16656,2063023166],
 [16696,2063023566],
 [15602,2062832626],
 [15669,2062833296],
 [15839,2062894996],
 [15919,2062895796],
 [16002,2062896626],
 [14919,2062705796],
 [15012,2062706726],
 [15046,2062707066],
 [15089,2062707496],
 [15142,2062708026],
 [15156,2062708166],
 [15239,2062768996],
 [15296,2062769566],
 [15312,2062769726],
 [15352,2062770126],
 [15432,2062770926],
 [14391,2062580516],
 [14461,2062581216],
 [14478,2062581386],
 [14603,2062642636],
 [14696,2062643566],
 [14822,2062644826],
 [14866,2062645266],
 [14879,2062645396],
 [13725,2062453856],
 [13742,2062454026],
 [13798,2062454586],
 [13823,2062454836],
 [13893,2062455536],
 [13906,2062455666],
 [14031,2062516916],
 [14101,2062517616],
 [14154,2062518146],
 [14258,2062519186],
 [14268,2062519286],
 [13154,2062328146],
 [13267,2062329276],
 [13307,2062329676],
 [13434,2062390946],
 [13517,2062391776],
 [13534,2062391946],
 [13561,2062392216],
 [13599,2062392596],
 [13653,2062393136],
 [12574,2062202346],
 [12614,2062202746],
 [12627,2062202876],
 [12797,2062204576],
 [12991,2062266516],
 [11991,2062076516],
 [12051,2062077116],
 [12117,2062077776],
 [12127,2062077876],
 [12167,2062078276],
 [12254,2062139146],
 [12401,2062140616],
 [11381,2061950416],
 [11394,2061950546],
 [11504,2061951646],
 [11587,2061952476],
 [11657,2062013176],
 [11697,2062013576],
 [11711,2062013716],
 [11727,2062013876],
 [11841,2062015016],
 [11851,2062015116],
 [10731,2061823916],
 [10747,2061824076],
 [10811,2061824716],
 [10837,2061824976],
 [10894,2061825546],
 [10924,2061825846],
 [11034,2061886946],
 [11047,2061887076],
 [11104,2061887646],
 [11117,2061887776],
 [11184,2061888446],
 [11197,2061888576],
 [11284,2061889446],
 [10114,2061697746],
 [10201,2061698616],
 [10227,2061698876],
 [10267,2061699276],
 [10311,2061699716],
 [10324,2061699846],
 [10351,2061700116],
 [10374,2061700346],
 [10461,2061761216],
 [10517,2061761776],
 [10627,2061762876],
 [10684,2061763446],
 [9544,2061572046],
 [9651,2061573116],
 [9697,2061573576],
 [9737,2061573976],
 [9767,2061574276],
 [9947,2061636076],
 [9977,2061636376],
 [10051,2061637116],
 [9211,2061508716],
 [9284,2061509446],
 [9311,2061509716],
 [9337,2061509976],
 [9347,2061510076],
 [9434,2061510946],
 [9477,2061511376],
 [9491,2061511516],
 [8987,2061446476],
 [8614,2061382746],
 [8711,2061383716],
 [8724,2061383846],
 [8741,2061384016],
 [8754,2061384146],
 [8767,2061384276],
 [8797,2061384576],
 [8877,2061385376],
 [8504,2061321646],
 [8561,2061322216],
 [8587,2061322476],
 [8104,2061257646],
 [8201,2061258616],
 [8211,2061258716],
 [7797,2061253576],
 [7851,2061254116],
 [7947,2061255076],
 [7977,2061255376],
 [7631,2061250916],
]);

function parcelEdition(level, seed) {
 const entry=orders.get(level);
 // The revised board supplies its own route while retaining both original seals.
 if(seed!==undefined&&parcelRevisionSeeds.get(level)===seed)return {...entry,seed,opening:[],reverse:undefined};
 return entry;
}

export function parcelLayout(level, variant, seed, fans) {
 const entry = level===15946 && seed===2061279066
   ? {seed,mode:'sequence',seals:[[1,0,12580],[0,0,44]]}
   : parcelEdition(level,seed);
 if (variant !== 6 || entry?.seed !== seed) return {};
 const parcels = entry.seals.map(([lane, above, type]) => {
  const fan = fans[lane];
  return {lane, type, ids: fan.slice(0, fan.length - above)};
 });
 return {parcels, parcelMode:entry.mode ?? (parcels.length===1?'single':'sequence')};
}

export function withParcelPlan(config, plan, seed) {
 const entry = parcelEdition(config.id,seed);
 if (!entry || config.variant !== 6) return plan;
 const rest = plan.route.slice();
 for (const lane of entry.opening) {
  const index=rest.indexOf(lane);
  if (index<0) throw new Error('Parcel opening exceeds pile size at level '+config.id);
  rest.splice(index,1);
 }
 const parcels = entry.seals.map(([lane, above, type])=>({lane, protectedCount:plan.piles[lane].length-above, type}));
 return {...plan, parcels, parcelMode:entry.mode ?? (parcels.length===1?'single':'sequence'),
  route:[...entry.opening,...rest], ...(entry.reverse?{alternateRoute:[...entry.reverse,...rest]}:{})};
}

export function closedParcels(state) {
 return (state.config.layout?.market?.baskets??state.config.layout?.parcels)?.filter(parcel => state.collected[parcel.type] < 3) ?? [];
}

export function sealedIds(state) {
 return new Set(closedParcels(state).flatMap(parcel => parcel.ids));
}
