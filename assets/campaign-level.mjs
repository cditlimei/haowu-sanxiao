import {restackDeal} from './restack.mjs';
import {flipRackDeal} from './flip-rack.mjs';
import {teaQueueDeal} from './tea-queue.mjs';
import {fifteenthHundredDeal} from './fifteenth-hundred.mjs';
import {fourteenthHundredDeal} from './fourteenth-hundred.mjs';
import {thirteenthHundredDeal,isRevisedChapterBuffer} from './thirteenth-hundred.mjs';
import {authoredRecovery} from './level-workshop/recovery-layouts.mjs?rev=pace17899';
import {cadenceVariation} from './cadence-variation.mjs?rev=lateRhythm';
import {twelfthHundredDeal} from './twelfth-hundred.mjs';
import {eleventhHundredDeal} from './eleventh-hundred.mjs';
import {tenthHundredDeal} from './tenth-hundred.mjs';
import {ninthHundredDeal} from './ninth-hundred.mjs';
import {eighthHundredDeal} from './eighth-hundred.mjs?rev=rotating800a';
import {isJuiceDeal,juiceSeed} from './juice-stand.mjs?rev=fresh569c';
import {marketEdition,marketSeed} from './market-stalls.mjs?rev=breakfast6';
import {seventhHundredDeal} from './seventh-hundred.mjs';
import {sixthHundredDeal} from './sixth-hundred.mjs';
import {fifthHundredDeal} from './fifth-hundred.mjs';
import {fourthHundredDeal} from './fourth-hundred.mjs';
import {thirdHundredDeal} from './third-hundred.mjs';
import {secondHundredDeal} from './second-hundred.mjs';
import {firstHundredDeal} from './front-century.mjs';
import {curveOffset} from './level-workshop/curve-offsets.mjs?rev=opening25';
import {getLevel} from '../data/levels.mjs';
import {createState} from '../rules.mjs?rev=twoStalls';
import {design,recoveryEdition,hasShortRest,hasTwoGoalOpening,hasChallengeDeal,hasSampleStacks,usesCadence,usesOpeningChallenge,usesLateChallenge,transitionOffsets,strategyOffsets} from './level-workshop/design.mjs?rev=pace17899';

import {parcelLayout} from './parcel-orders.mjs?rev=pace17899';

const compiled=new WeakMap();
function savedMarketDeal(base,seed){
 for(const edition of ['v2','v1']){
  for(const pair of ['cup','orange']){
   if(marketSeed(base,pair,edition)===seed)return {edition,pair};
  }
 }
}
export function campaignConfig(level,variant,savedSeed,pair='cup',studyEdition='v2'){
 const base=getLevel(level,variant);
 if(level===2924 && base.variant===1 && (savedSeed===undefined || savedSeed===base.seed+1)){
  return {...base,seed:base.seed+1,layout:{...base.layout,snowboardFan:true}};
 }
 if(level<=2||base.layout?.chainStacks||base.layout?.spreadTriples)return base;
 const restackSeed=base.seed+35039000;
 const restackEdit=(savedSeed===undefined||savedSeed===restackSeed)?restackDeal(base):undefined;
 const rackSeed=base.seed+35038000;
 const rackEdit=(savedSeed===undefined||savedSeed===rackSeed)?flipRackDeal(base):undefined;
 const teaSeed=base.seed+35037000;
 const teaEdit=(savedSeed===undefined||savedSeed===teaSeed)?teaQueueDeal(base):undefined;
 const breakfastSeed=base.seed+35036000;
 const toastEdit=(savedSeed===undefined||savedSeed===breakfastSeed)?fifteenthHundredDeal(base):undefined;
 const scalesSeed=base.seed+35035000;
 const weighing=(savedSeed===undefined||savedSeed===scalesSeed)?fourteenthHundredDeal(base):undefined;
 const originalChapter=thirteenthHundredDeal(base,true);
 const revisedChapter=isRevisedChapterBuffer(base);
 const chapterOffset=revisedChapter?35034100:35034000;
 const useUpdatedBuffer=revisedChapter&&(savedSeed===undefined||savedSeed===base.seed+chapterOffset);
 const legacyChapter=revisedChapter&&savedSeed===base.seed+35034000&&originalChapter;
 const authored=useUpdatedBuffer?undefined:authoredRecovery(base);
 const revision=useUpdatedBuffer?undefined:savedSeed===undefined?authored:authoredRecovery(base,savedSeed);
 if(revision)savedSeed=undefined;
 const {seed:restSeed,deal:restDeal}=recoveryEdition(base,savedSeed);
 const thirteenth=thirteenthHundredDeal(base,Boolean(legacyChapter));
 const useNewChapter=Boolean(thirteenth&&(savedSeed===undefined||savedSeed===base.seed+chapterOffset||legacyChapter));
 const shortRest=!useNewChapter&&hasShortRest(base)&&(savedSeed===undefined||savedSeed===restSeed);
 if(shortRest)savedSeed=undefined;
 const juiceBoard=isJuiceDeal(base),legacyJuice=juiceBoard&&savedSeed===juiceSeed(base,true);
 const useJuice=juiceBoard&&(legacyJuice||savedSeed===undefined||savedSeed===juiceSeed(base));
 const marketBoard=marketEdition(base);
 const saved=marketBoard&&level===5&&savedSeed!==undefined?savedMarketDeal(base,savedSeed):null;
 const breakfastEdition=level===6&&savedSeed!==marketSeed(base,'cup','v2')?'breakfast':null;
 const edition=breakfastEdition??saved?.edition??(level===5&&studyEdition==='v1'?'v1':'v2');
 pair=saved?.pair??(pair==='orange'?'orange':'cup');
 const useMarket=marketBoard&&(savedSeed===undefined||savedSeed===marketSeed(base,pair,edition));
 const variation=cadenceVariation(base),twelfth=twelfthHundredDeal(base),eleventh=eleventhHundredDeal(base),tenth=tenthHundredDeal(base),ninth=ninthHundredDeal(base),eighth=eighthHundredDeal(base),seventh=seventhHundredDeal(base),sixth=sixthHundredDeal(base),fifth=fifthHundredDeal(base),fourth=fourthHundredDeal(base),third=thirdHundredDeal(base),second=secondHundredDeal(base),front=(useNewChapter?thirteenth:undefined)??variation??twelfth??eleventh??tenth??ninth??eighth??seventh??sixth??fifth??fourth??third??second??firstHundredDeal(base);
 const frontSeed=base.seed+(useNewChapter?(legacyChapter?35034000:chapterOffset):variation?35025000:twelfth?35024000:eleventh?35023000:tenth?35022000:ninth?35019000:eighth?35018000:seventh?35017000:sixth?35016000:fifth?35015000:fourth?35014000:third?35013000:second?35012000:35011000);
 const useFront=Boolean(front&&(useMarket||savedSeed===undefined||savedSeed===frontSeed));
 const priorSeed=useFront||useMarket?undefined:savedSeed;
 const hasCurve=curveOffset(base)!==undefined;
 const previousCurveSeed=base.seed+35008000;
 const revisedOpening=hasTwoGoalOpening(base);
 const legacyOpening=revisedOpening&&priorSeed===previousCurveSeed;
 const revisedParcel=level===15946&&base.variant===6;
 const legacyParcel=revisedParcel&&priorSeed===previousCurveSeed;
 const curveSeed=revisedParcel&&!legacyParcel?base.seed+35026000:revisedOpening&&!legacyOpening?base.seed+35009000:previousCurveSeed;
 const useCurve=hasCurve&&(priorSeed===undefined||priorSeed===curveSeed);
 // A resumed curve deal uses the same baseline as a fresh deal.
 const baselineSeed=useCurve?undefined:priorSeed;
 const oldSeed=base.seed+([1529,1530].includes(level)?35001000:35000000);
 const tuned=hasChallengeDeal(base)&&baselineSeed!==oldSeed;
 const historical=hasChallengeDeal(base)&&!tuned;
 const sample=hasSampleStacks(base);
 const sampleSeed=base.seed+35003000;
 const useSample=sample&&(baselineSeed===undefined||baselineSeed===sampleSeed);
 const cadence=usesCadence(base);
 const cadenceSeed=base.seed+35004000;
 const opening=usesOpeningChallenge(base);
 const openingSeed=base.seed+35005000;
 const useOpening=opening&&(baselineSeed===undefined||baselineSeed===openingSeed);
 const late=usesLateChallenge(base);
 const revised=late&&(Object.hasOwn(transitionOffsets,level)||Object.hasOwn(strategyOffsets,level));
 const previousLateSeed=base.seed+35006000;
 const originalTransition=revised&&baselineSeed===previousLateSeed;
 const lateSeed=revised&&!originalTransition?base.seed+35007000:previousLateSeed;
 const useLate=late&&(baselineSeed===undefined||baselineSeed===lateSeed);
 const useCadence=cadence&&(baselineSeed===undefined||baselineSeed===cadenceSeed||useOpening||useLate);
 const cacheable=!((base.id===1800||base.id===1801)&&base.variant===6&&!restackEdit)&&!((base.id===1700||base.id===1701)&&base.variant===6&&!rackEdit)&&!((base.id===1600||base.id===1601)&&base.variant===6&&!teaEdit)&&!(base.id===1500&&base.variant===6&&!toastEdit)&&!(base.id===1400&&base.variant===6&&!weighing)&&(!thirteenth||useNewChapter&&!legacyChapter)&&(!authored||revision?.seed===authored.seed)&&!restDeal&&(!hasShortRest(base)||shortRest)&&(!juiceBoard||useJuice&&!legacyJuice)&&(!marketBoard||useMarket&&pair==='cup'&&edition===(level===6?'breakfast':'v2'))&&(!front||useFront)&&!legacyOpening&&!legacyParcel&&(!hasCurve||useCurve)&&!originalTransition&&(!late||useLate)&&(!opening||useOpening)&&(!cadence||useCadence)&&!historical&&(!sample||useSample);
 if(cacheable&&compiled.has(base))return compiled.get(base);
 const plan=design(base,!historical,useSample,useCadence,useOpening,useLate,originalTransition,useCurve,!legacyOpening,useFront,useMarket,pair,edition,useJuice,legacyJuice,shortRest,restDeal,revision,useNewChapter?thirteenth:undefined,weighing,toastEdit,teaEdit,restackEdit??rackEdit);
 const piles=plan.piles;
 const counts=new Map();
 for(const type of piles.flat())counts.set(type,(counts.get(type)??0)+1);
 const inventory=[...counts].map(([type,count])=>({type,count}));
 let id=0;
 const ids=new Map(inventory.map(({type,count})=>[type,Array.from({length:count},()=>id++)]));
 const fans=piles.map(pile=>pile.map(type=>ids.get(type).pop()));
 for(const type of plan.initialTray??[])inventory.find(row=>row.type===type).count++;
 const market=plan.market&&{...plan.market,edition,dealSeed:marketSeed(base,'cup',edition),initialTray:plan.initialTray??[],baskets:plan.market.baskets.map(b=>({...b,ids:[...fans[b.lane]],previewId:fans[b.lane].at(-1)}))};
 const juiceStand=plan.juiceStand&&{...plan.juiceStand,trays:plan.juiceStand.trays.map(t=>({...t,ids:[...fans[t.lane]],previewId:fans[t.lane].at(-1)}))};
 const seed=restackEdit?restackSeed:rackEdit?rackSeed:teaEdit?teaSeed:toastEdit?breakfastSeed:weighing?scalesSeed:revision?revision.seed:shortRest?restSeed:useJuice?juiceSeed(base,legacyJuice):useMarket?marketSeed(base,pair,edition):useFront?frontSeed:useCurve?curveSeed:useLate?lateSeed:useOpening?openingSeed:useCadence?cadenceSeed:useSample?sampleSeed:tuned?base.seed+35002000:oldSeed;
 const config={...base,...(revision?.layout?.title?{title:revision.layout.title,introducedType:revision.layout.introducedType}:{}),...(plan.stallGates?{title:'双摊接单'}:{}),...(restackEdit?{title:plan.restack?"玩具借位":"玩具收桌"}:{}),...(rackEdit?{title:plan.flipRack?"翻面玩具架":"玩具归位"}:{}),...(teaEdit?{title:plan.teaQueue?"茶点接单":"茶歇收桌"}:{}),...(plan.toastOrders?{title:"双色吐司铺"}:{}),...(plan.balanceShelf?{title:"双仓配货"}:{}),...(plan.stocktake?{title:"双路理货"}:{}),...(plan.duet?{title:"鼓沙合奏"}:{}),...(plan.carousel?{title:"旋转餐罩"}:{}),...(juiceStand?{title:'鲜榨果汁摊'}:{}),...(market?{title:market.kind==='tutorial'?'草莓开筐':market.kind==='choice'?'赶集双货单':'早餐摊开张'}:{}),...(plan.balloons?{title:'气球游园会'}:{}),...(plan.shelfKeys?{title:'礼物包装台'}:{}),...(useFront&&level===100?{title:'百关野餐盒'}:{}),...(plan.breakfast?{title:'街角早餐铺'}:{}),...(plan.tapeTrigger!==undefined?{title:'双面录音带'}:{}),...(plan.ballKit?{title:'三球全能赛'}:{}),...(plan.stageRelay?{title:'庙会换台'}:{}),seed,inventory,
  goals:plan.goals,...(plan.restack?{capacity:plan.capacity}:{}),boosters:{...base.boosters,star:plan.starAfter?1:0},
  layout:{...base.layout,...(plan.stallGates?{stallGates:plan.stallGates}:{}),...(plan.restack?{restack:true}:{}),...(plan.flipRack?{flipRack:true}:{}),...(plan.teaQueue?{teaQueue:plan.teaQueue}:{}),...(plan.toastOrders?{toastOrders:true}:{}),...(plan.balanceShelf?{balanceShelf:plan.balanceShelf}:{}),...(plan.stocktake?{stocktake:plan.stocktake}:{}),...(plan.duet?{duet:plan.duet}:{}),...(plan.carousel?{carousel:true}:{}),aspect:.675,bounds:[.035,.08,.965,.89],fans,...(juiceStand?{juiceStand}:{}),...(market?{market}:{}),...(plan.balloons?{balloons:plan.balloons}:{}),...(plan.shelfKeys?{shelfKeys:plan.shelfKeys}:{}),...(plan.breakfast?{breakfast:plan.breakfast}:{}),...(plan.tapeTrigger!==undefined?{tapeTrigger:plan.tapeTrigger}:{}),...(plan.ballKit?{ballKit:plan.ballKit}:{}),...(plan.stageRelay?{stageRelay:true}:{}),...parcelLayout(level,base.variant,seed,fans),chainStacks:true,...(plan.edgeSafe?{edgeSafe:true}:{}),starAfter:plan.starAfter},
  accuracy:plan.pace+' · '+(plan.stallGates?'双摊接单':plan.restack?'玩具借位':plan.flipRack?'翻面玩具架':plan.teaQueue?'茶点接单':plan.toastOrders?'双色吐司铺':plan.balanceShelf?'双仓配货':'分层拆堆'),notes:plan.stallGates?'先收三颗梨，右摊开、左摊暂关。再收三架玩具直升机，两摊都开，找齐最后的甜甜圈。':restackEdit?(plan.restack?'开局任选左侧或右侧借位，把上排最上方的玩具移到同侧中排，露出下面的物件。':'自由收集上一关的相机、机器人和礼盒。'):rackEdit?(plan.flipRack?'两边任选一边翻面，把那侧三堆的底层转到上面。':'自由收集原色玩具，开局任选一个三件组。'):teaEdit?(plan.teaQueue?'从左到右交付茶点。后面的单可以先留两件，轮到再取第三件。':'自由收集茶杯和茶点，三个同款消一组。'):plan.toastOrders?'一片吐司搭一个煎蛋，再配番茄或牛油果。两种各做两份。':plan.balanceShelf?'两张货单可任选先做，每组三件须按标注的左右数量取物。':plan.stocktake?'先收任意一个理货目标，再取分散在各堆的物件。':juiceStand?.trays[0].recipe?'三颗同种水果配一杯，橘子压橙汁，草莓压红汁。':juiceStand?'收齐三个橘子榨一杯汁，自选左盘或右盘，再取露出的物件。':plan.breakfast?'同排两侧露出咖啡和甜甜圈时，点一件送出一份早餐。':plan.tapeTrigger!==undefined?'收齐三个沙锤，六堆物件一起翻面，已收入槽中的物件保留。':plan.ballKit?'网球、橄榄球和足球各收一个得一分，得三分通关。':'点取各堆最上方的物件，凑齐三个同款。'};
 if(cacheable)compiled.set(base,config);
 return config;
}
export function createCampaignState(level,variant,savedSeed,pair,studyEdition){
 return createState(level,variant,campaignConfig(level,variant,savedSeed,pair,studyEdition));
}
