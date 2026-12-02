import {turnRack} from './assets/flip-rack.mjs?rev=toyRestack';
import {currentTeaOrder} from './assets/tea-queue.mjs';
import {toastRecipes,toastServings} from './assets/toast-orders.mjs';
import {fullShelfSide,shelfProgress} from './assets/balance-shelf.mjs';
import {duetView,drumBeat} from './assets/duet-view.mjs';
import {coveredBoard} from './assets/eighth-hundred.mjs?rev=rotating800a';
import {watchGraphics} from './assets/graphics-recovery.mjs?rev=pressResume1';
import {juiceBellView} from './assets/juice-bell-view.mjs?rev=counter569a';
import {marketStallReceipt,showMarketStall} from './assets/market-stall.mjs';
import {hasAnchorPair} from './assets/balloon-wind.mjs';
import {shelfCapacity} from './assets/gift-shelf.mjs';
import {stallView} from './assets/stall-view.mjs';
import {closedStallLane} from './assets/two-stall.mjs';
import {stageForState} from './assets/stage-relay.mjs';
import {campaignConfig,createCampaignState} from './assets/campaign-level.mjs?rev=pace17899';
import {marketBasketView} from './assets/market-basket-view.mjs?rev=ticket1';
import {finishedDrink,pressPreview} from './assets/fruit-press.mjs?rev=juiceClearGlass569';
import {juiceStandView} from './assets/juice-stand-view.mjs?rev=juiceServingColors569';
import {juiceCharges,pourJuice,recipes} from './assets/juice-stand.mjs?rev=juiceMatch';
import {campaignParcelModes} from './assets/parcel-orders.mjs?rev=parcelSearchCurrent';
import {coveredPickGuideMs,parcelView} from './assets/parcel-view.mjs?rev=pace17899&coveredPickGuide=1&sealReveal=1';
import {counterRows} from './assets/breakfast-counter.mjs';
import {availableHeads,breakfastBoard,tapeFlipped,stackOrder} from './assets/stack-order.mjs?rev=twoStalls';
import {variantLooks,variantAppearances} from './assets/real-surfaces/variant-looks.mjs';
import {prepareIndividualAtlas,releaseIndividualAtlases} from './assets/real-surfaces/individual-finish.mjs';
import {prepareSurfaces,photographedAsset,realFinish} from './assets/real-surfaces/materials.mjs?rev=vineTomato1';
import {finishLessonVinyl} from './assets/glazed-objects/lesson-vinyl.mjs';
import {preparePanel} from './assets/glazed-objects/crystal-board.mjs';
import {detailEssentialsKind,makeDetailEssentials} from './assets/glazed-objects/detail-essentials.mjs?rev=bookCoverInk';
import {denseRebuildKind,counterRebuildKind,familyRebuildKind,playroomRebuildKind,makePlayroomRebuild} from './assets/glazed-objects/playroom-rebuild.mjs?rev=schoolKit2';
import {kitchenRebuildKind,makeKitchenRebuild} from './assets/glazed-objects/kitchen-rebuild.mjs';
import {createTrayMatchFeedback} from './assets/tray-match-feedback.mjs?rev=toast1500';
import {captureRound,restoreRound} from './round-save.mjs?rev=toyRestack';
import {renderTools} from './lime-tools.mjs';
import {referenceTableLayout,referenceVisuals} from './assets/glazed-objects/reference-visuals.mjs';
import {sportRebuildKind,makeSportRebuild} from './assets/glazed-objects/sport-rebuild.mjs';
import {dailyRebuildKind,dailyVariantKind,makeDailyRebuild} from './assets/glazed-objects/daily-rebuild.mjs?rev=bookCoverInk';
import {orchardRebuildKind,makeOrchardRebuild} from './assets/glazed-objects/orchard-rebuild.mjs';
import {hasToyGardenRebuild,makeToyGardenRebuild} from './assets/glazed-objects/toy-garden-rebuild.mjs';
import {prepareHouseholdAssets,householdAssetStatus,householdAssetTag,householdAssetKey} from './household-assets.mjs?rev=sharedCatalog';
import {createCollisionPile} from './pile-collision.mjs';
import {createPileInstances} from './instance-pile.mjs?rev=partialInstanceUpload';
import {tripoAssetStatus} from './tripo-assets.mjs?rev=sharedCatalog';
import {buildPile,settlePile} from './pile-geometry.mjs?rev=pace2200-deepTable-parcels';
import {preparePileProfile,profileFor} from './pile-profiles.mjs';
import {make,referenceTexturesReady,releaseReferenceTextures,hasSolidModel} from './models.mjs?rev=sharedCatalog';
import {LEVELS,ITEMS,nextLevelId,getLevelVariants,sequenceAssetLevel} from './data/levels.mjs';
import * as THREE from './node_modules/three/build/three.module.js';
import {createState,pick,blockedTeaPick,undo,vacuum,clearStarStack,ringJuiceBell,tick,resolvedSets,settledGoalRemaining} from './rules.mjs?rev=twoStalls';
import {hasSewnVolleyball,hasMantelClock,hasRotaryTelephone,hasArcadeCabinet,hasCampingMatchbox,solidItemSphereRadius,solidItemDisplayName,solidItemTexturesReady,localizedObjectName} from './solid-items.mjs';
renderTools();
let renderDirty=true;
window.addEventListener("model-texture-ready",()=>{renderDirty=true;});
const frameTimes=[],renderTimes=[];let drawTotal=0,benchmarkUntil=0,recordUntil=0,benchmarkReport=null;
const $=id=>document.getElementById(id),canvas=$('scene');
const mobileProfile=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const pixelRatioCap=mobileProfile?1.75:2;
function boardPixelRatio(width,height){
 if(!mobileProfile||state.level===1)return Math.min(devicePixelRatio,pixelRatioCap);
 if(state.level===719)return Math.min(devicePixelRatio,2.15);
 const pixelBudget=Math.sqrt(1050000/Math.max(1,width*height));
 return Math.min(devicePixelRatio,2.15,Math.max(pixelRatioCap,pixelBudget));
}
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:new URLSearchParams(location.search).has("qa")});renderer.setPixelRatio(Math.min(devicePixelRatio,pixelRatioCap));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.85;
const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,1000);camera.position.set(0,0,400);camera.lookAt(0,0,0);
const tableEnvironments=new WeakMap();
function glossyEnvironment(targetRenderer=renderer){
 if(tableEnvironments.has(targetRenderer))return tableEnvironments.get(targetRenderer);
 const studio=new THREE.Scene();
 studio.background=new THREE.Color().setRGB(.22,.205,.17);
 const windowLight=new THREE.Group();
 windowLight.position.set(-2.15,2.85,6.3);
 windowLight.lookAt(0,0,0);
 studio.add(windowLight);
 for(const x of [-1.13,1.13])for(const y of [-.95,.95]){
  const pane=new THREE.Mesh(new THREE.PlaneGeometry(2.10,1.72),
   new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(17,16.2,14.9)}));
  pane.position.set(x,y,0);
  windowLight.add(pane);
 }
 const bounce=new THREE.Mesh(new THREE.CircleGeometry(1,40),
  new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(1.36,1.13,.81)}));
 bounce.scale.set(2.2,1.7,1);
 bounce.position.set(3.7,-2.25,3.9);
 bounce.lookAt(0,0,0);
 studio.add(bounce);
 const generator=new THREE.PMREMGenerator(targetRenderer);
 const tableEnvironment=generator.fromScene(studio,.008).texture;
 tableEnvironments.set(targetRenderer,tableEnvironment);
 studio.traverse(panel=>{
  if(!panel.isMesh)return;
  panel.geometry.dispose();
  panel.material.dispose();
 });
 generator.dispose();
 return tableEnvironment;
}
const ambient=new THREE.HemisphereLight(0xffffff,0x859bad,1.15);scene.add(ambient);const sun=new THREE.DirectionalLight(0xffffff,1.5);sun.position.set(-18,26,500);sun.castShadow=true;sun.shadow.mapSize.set(mobileProfile?1024:2048,mobileProfile?1024:2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});sun.shadow.normalBias=.03;sun.shadow.radius=4;sun.shadow.intensity=.32;sun.shadow.camera.far=1000;scene.add(sun);const shapeLight=new THREE.DirectionalLight(0xffffff,1.8);shapeLight.position.set(-350,450,500);scene.add(shapeLight);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({color:0x16212d,opacity:.47}));floor.position.z=-1;floor.receiveShadow=true;scene.add(floor);
const shadowCanvas=Object.assign(document.createElement('canvas'),{width:64,height:64});
const shadowContext=shadowCanvas.getContext('2d');
const falloff=shadowContext.createRadialGradient(32,32,2,32,32,31);
falloff.addColorStop(0,'rgba(71,55,24,.56)');
falloff.addColorStop(.55,'rgba(71,55,24,.37)');
falloff.addColorStop(1,'rgba(71,55,24,0)');
shadowContext.fillStyle=falloff;
shadowContext.fillRect(0,0,64,64);
const shadowMap=new THREE.CanvasTexture(shadowCanvas);
shadowMap.colorSpace=THREE.SRGBColorSpace;
const contactShadowGeometry=new THREE.PlaneGeometry(1,1);
const contactShadowMaterial=new THREE.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,toneMapped:false});
let contactShadows;
const shadowPose=new THREE.Object3D();
function prepareContactShadows(count){
 if(!contactShadows||count>contactShadows.instanceMatrix.count){
  if(contactShadows){
   scene.remove(contactShadows);
   contactShadows.dispose();
  }
  contactShadows=new THREE.InstancedMesh(contactShadowGeometry,contactShadowMaterial,Math.max(32,count));
  contactShadows.frustumCulled=false;
  scene.add(contactShadows);
 }
 contactShadows.count=0;
}
const names=ITEMS.map(x=>x.name);
const iconR=new THREE.WebGLRenderer({antialias:true,alpha:true});
iconR.setSize(112,112);
iconR.toneMapping=THREE.NeutralToneMapping;
iconR.toneMappingExposure=.83;
const iconScene=new THREE.Scene();
iconScene.environmentIntensity=1.05;
iconScene.add(new THREE.HemisphereLight(0xfffbf4,0xd3ba93,.66));
const iconKey=new THREE.DirectionalLight(0xfff8ee,2.26);
 iconKey.position.set(-35,45,91);
iconScene.add(iconKey);
const ic=new THREE.OrthographicCamera(-.92,.92,.92,-.92,.1,20);
ic.position.z=5;

function renderItemIcon(item){
 iconScene.environment=glossyEnvironment(iconR);
 iconScene.add(item);
 iconR.render(iconScene,ic);
 iconScene.remove(item);
 return iconR.domElement.toDataURL();
}
const requested=new URLSearchParams(location.search);
const marketStudy=requested.get('study')==='market';
const marketTrial=requested.get('trial')==='2'?'2':'1';
const requestedPair=['cup','orange'].includes(requested.get('pair'))?requested.get('pair'):undefined;
const requestedDeal=['v1','v2'].includes(requested.get('deal'))?requested.get('deal'):undefined;
const studyDeal=requestedDeal??(marketStudy?'v1':undefined);
const marketPreview=!marketStudy&&requestedDeal&&requestedPair;
const juiceStandEntry=requested.get('stand');
const juicePreview=!marketStudy&&['juice','juice-bell','juice-counter'].includes(juiceStandEntry);
// Older online handbook pages link to ordinary level URLs. Mark that entry
// immediately so a reload or the next level keeps the same trial session.
const entryUrl=new URL(location.href);
const handbookDir=new URL('handbook/',entryUrl).href;
const handbookReferral=!requested.has('play')&&requested.has('level')&&document.referrer.startsWith(handbookDir);
if(handbookReferral){
 entryUrl.searchParams.set('play','handbook');
 history.replaceState(history.state,'',entryUrl);
}
const handbookTrial=requested.get('play')==='handbook'||handbookReferral;
const gameStorage=marketStudy||marketPreview||juicePreview||handbookTrial?'sessionStorage':'localStorage';
const studyPrefix=marketStudy?(studyDeal==='v1'?'market-study-':'market-study-v2-')+marketTrial+'-':
 marketPreview?'market-preview-'+requestedDeal+'-'+requestedPair+'-':juicePreview?(juiceStandEntry==='juice-counter'?(requested.get('rev')==='fresh569c'?'juice-press-preview-':'juice-counter-preview-'):juiceStandEntry==='juice-bell'?'juice-bell-preview-':'juice-stand-preview-'):handbookTrial?'handbook-trial-':'';
const canReturnToCampaign=handbookTrial||Boolean(marketPreview)||juicePreview;
const levelsByNumber=new Map(LEVELS.map((config,index)=>[config.id,{config,index}]));
const progressKey=studyPrefix+'goodthings-progress-v2';
const clearedPrefix=progressKey+'/cleared/';
let progress={current:1,completed:[]};
function readProgress(storage){
 try{return JSON.parse(storage.getItem(progressKey));}catch{return null;}
}
function mergeCompleted(storage,storedProgress){
 const completed=new Set(progress.completed);
 if(Array.isArray(storedProgress?.completed)){
  for(const id of storedProgress.completed)if(levelsByNumber.has(id))completed.add(id);
 }
 // Different tabs can finish between a storage read and write. Each win has
 // its own permanent key so both completions survive that interleaving.
 for(const key of Object.keys(storage)){
  if(!key.startsWith(clearedPrefix))continue;
  const id=Number(key.slice(clearedPrefix.length));
  if(levelsByNumber.has(id))completed.add(id);
 }
 progress.completed=[...completed];
}
function markCompleted(id){
 if(!progress.completed.includes(id))progress.completed.push(id);
 try{window[gameStorage].setItem(clearedPrefix+id,'1');}catch{}
}
try{
 const storage=window[gameStorage];
 const p=readProgress(storage);
 if(p&&levelsByNumber.has(p.current)){
  progress.current=p.current;
  progress.variant=getLevelVariants(p.current).some(v=>v.variant===p.variant)?p.variant:undefined;
 }
 mergeCompleted(storage,p);
}catch{}
const requestedLevel=Number(requested.get('level'));if(requested.has('level')&&LEVELS.some(l=>l.id===requestedLevel)){progress.current=requestedLevel;const variant=Number(requested.get('variant'));progress.variant=requested.has('variant')&&getLevelVariants(requestedLevel).some(v=>v.variant===variant)?variant:undefined;}

function saveProgress(){
 try{
  const storage=window[gameStorage];
  mergeCompleted(storage,readProgress(storage));
  storage.setItem(progressKey,JSON.stringify(progress));
 }catch{}
}
function updateLevelAddress(id,variant){
 const url=new URL(location.href);
 url.searchParams.set('level',id);
 if(variant===undefined)url.searchParams.delete('variant');
 else url.searchParams.set('variant',variant);
 history.replaceState(history.state,'',url);
}
// The visual review has its own session save. Never mutate the cached campaign config.
function applyCounterDesign(round){
 const layout=round.config.layout;
 const active=Boolean(layout?.juiceStand&&(layout.juiceStand.trays[0].recipe||juicePreview&&juiceStandEntry==='juice-counter'));
 $('game').classList.toggle('juice-counter',active);
 if(active)round.config={...round.config,layout:{...layout,juiceStand:{...layout.juiceStand,counterDesign:true}}};
 return round;
}
const roundSaveKey=studyPrefix+'goodthings-round-v1';
let knownSave=null;
let savedRound=null,savedBowling=null,savedBoardView=null;
try{
 knownSave=window[gameStorage].getItem(roundSaveKey);
 if(knownSave){
  const checkpoint=JSON.parse(knownSave);
  if(progress.current===1000&&(progress.variant??6)===6&&checkpoint?.level===1000)savedBowling=checkpoint.bowling??null;
  savedRound=restoreRound(checkpoint,progress.current,progress.variant,(id,v)=>createCampaignState(id,v,checkpoint.seed))??restoreRound(checkpoint,progress.current,progress.variant);
  if(savedRound&&progress.current===5){
   const market=savedRound.state.config.layout?.market;
   if((requestedPair&&market?.pair!==requestedPair)||(studyDeal&&market?.edition!==studyDeal))savedRound=null;
  }
  if(!savedRound&&progress.variant===undefined&&!requested.has('level')&&getLevelVariants(progress.current).some(config=>config.introSequence)){
   savedRound=restoreRound(checkpoint,progress.current,0);
   if(savedRound)progress.variant=0;
  }
  if(savedRound)savedBoardView=checkpoint.boardView;
 }
}catch{}
let state=applyCounterDesign(savedRound?.state??createCampaignState(progress.current,progress.variant,undefined,requestedPair,studyDeal));
const observationKey=studyPrefix+'first-outcome-v2';
let firstObservation=null;
function studyingBasketOrders(){
 return marketStudy&&window.parent!==window&&state.config.layout?.market?.kind==='choice';
}
function observeFirstOrder(outcome,type=null){
 if(!studyingBasketOrders()||firstObservation)return;
 firstObservation={kind:'market-observation',trial:marketTrial,pair:state.config.layout.market.pair,edition:state.config.layout.market.edition,
  outcome,first:outcome==='manual'?type:null,status:state.status};
 if(outcome==='vacuum')firstObservation.assistedType=type;
 try{sessionStorage.setItem(observationKey,JSON.stringify(firstObservation));}catch{}
 parent.postMessage(firstObservation,location.origin);
}
if(studyingBasketOrders()){
 try{
  const stored=JSON.parse(sessionStorage.getItem(observationKey));
  if(stored?.kind==='market-observation'&&stored.trial===marketTrial&&stored.pair===state.config.layout.market.pair&&(stored.edition??'v1')===state.config.layout.market.edition)firstObservation=stored;
 }catch{}
 if(firstObservation)parent.postMessage(firstObservation,location.origin);
 else if(savedRound&&state.config.layout.market.baskets.some(b=>state.collected[b.type]>=3))observeFirstOrder('unknown');
}
let groups=new Map(),sound=true,audio,lastTime=performance.now(),lastMatch=0,combo=0,toastTimer,level=progress.current;
let shuffleCount=savedRound?.shuffleCount??0;
let lastCheckpoint=0;
let saveWriter=crypto.getRandomValues(new Uint32Array(4)).join('-');

function saveRound(claim=false,boardOrder=[...groups.keys()]){
 if(!['loading','playing','paused'].includes(state.status))return;
 lastCheckpoint=performance.now();
 try{
  if(!claim&&window[gameStorage].getItem(roundSaveKey)!==knownSave)return;
  if(state.juiceBellUsed&&boardOrder.length!==state.items.length){
   // Later waves remain on screen after the completed order has been committed.
   const remaining=new Set(state.items.map(item=>item.id));
   boardOrder=boardOrder.filter(id=>remaining.has(id));
  }
  const value=JSON.stringify({...captureRound(state,boardOrder),writer:saveWriter,
   ...(canZoomBoard()&&boardZoom>1?{boardView:{
    zoom:boardZoom,
    x:pan.x/((camera.right-camera.left)*boardZoom/2),
    y:pan.y/((camera.top-camera.bottom)*boardZoom/2),
   }}:{})});
  window[gameStorage].setItem(roundSaveKey,value);
  knownSave=value;
 }catch{}
}

function clearRound(){
 try{
  if(window[gameStorage].getItem(roundSaveKey)!==knownSave)return false;
  window[gameStorage].removeItem(roundSaveKey);
  knownSave=null;
  return true;
 }catch{return true;}
}

const localizedIcons=new Map();
const usesMarketStyle=level=>state.config.introSequence||level===1||Object.hasOwn(marketRows,level)||usesLayeredMarket(level);
const usesLayeredMarket=level=>level>=13&&level<=16;
let mappedConfig,modelMapping;
function visualAppearance(type){
 if(!state.config.referenceOnly)return null;
 if(mappedConfig!==state.config){
  modelMapping=referenceVisuals(state.config,getLevelVariants);
  mappedConfig=state.config;
 }
 return modelMapping.get(type);
}
const visualType=type=>visualAppearance(type)?.type??type;
const boardDefinition=type=>ITEMS[visualType(type)];
const appearanceLevel=()=>usesPileLayout()||usesMarketStyle(state.level)?state.level:undefined;
function modelLevel(type){
 if(state.config.introSequence)return sequenceAssetLevel(type)??appearanceLevel();
 return visualAppearance(type)?.level??appearanceLevel();
}
const usesMarketDaylight=()=>state.level===2||state.config.introSequence;
const usesRoomierMarket=()=>state.level===4&&state.config.introSequence;
const starterToyKeys=new Set(['duck','strawberry','watergun']);
const uses1529Finish=()=>state.level===1529&&state.config.variant===1;
const counterAliases = {
  40:['Apple Red','红苹果|苹果','apple',makeOrchardRebuild],
  43:['Banana','香蕉','banana',makeToyGardenRebuild],45:['Cherry','樱桃','cherry',makeToyGardenRebuild],
  53:['Lemon','柠檬','lemon',makeToyGardenRebuild],55:['Pear Green','梨','pear',makeToyGardenRebuild],
  61:['Strawberry','草莓','strawberry',makeToyGardenRebuild],503:['Waffle','华夫饼','waffle',makeKitchenRebuild],
  812:['Puzzle Cube','魔方','rubik',makePlayroomRebuild],569:['Football','足球','soccer',makeSportRebuild],
  532:['Basketball','篮球','basketball',makeSportRebuild],618:['Rugby Ball','橄榄球','rugby',makeSportRebuild],
  626:['Tennis Ball','网球','tennis',makeSportRebuild],
  634:['Volleyball Blue','排球','volley-blue',makeSportRebuild],635:['Volleyball Green','排球','volley-green',makeSportRebuild],
  636:['Volleyball Orange','排球','volley-orange',makeSportRebuild],637:['Volleyball Pink','排球','volley-pink',makeSportRebuild],
  638:['Volleyball White','排球','volley-white',makeSportRebuild],639:['Volleyball Yellow','排球','volley-yellow',makeSportRebuild],
};
const pantryAliases = {
  21:[/搪瓷茶缸/,'enamel-mug',makePlayroomRebuild],
  86:[/搪瓷茶缸/,'enamel-mug',makePlayroomRebuild],
  852:[/小黄鸭|^Duck$/,'duck',makeToyGardenRebuild],
  497:[/三明治|^Sandwich$/,'sandwich',makeKitchenRebuild],
  801:[/礼盒|^Giftbox Purple$/,'giftpurple',makePlayroomRebuild],
  47:[/玉米|^Corn$/,'corn',makePlayroomRebuild],
  42:[/牛油果|^Avocado$/,'avocado',makeKitchenRebuild],
  415:[/可颂|^Croissant$/,'croissant',makeKitchenRebuild],
  62:[/番茄|^Tomato$/,'tomato',makeKitchenRebuild],
  172:[/拨浪鼓/,'pellet-drum',makePlayroomRebuild],
  63:[/西瓜片|^Watermelon$/,'watermelon',makePlayroomRebuild],
  499:[/煎蛋|^Sunny Side Up$/,'friedegg',makeKitchenRebuild],
  399:[/^包子$/,'steamed-bun',makePlayroomRebuild],
};
const rebuildFactories=[
 [(item,level)=>denseRebuildKind(item,level,state.config.variant),makePlayroomRebuild],
 [(item,level)=>dailyVariantKind(item,localizedObjectName(level,item.sourceItemId)),makeDailyRebuild],
 [(item,level)=>detailEssentialsKind(item,localizedObjectName(level,item.sourceItemId)),makeDetailEssentials],
 [(item,level)=>item.sourceItemId===424&&localizedObjectName(level,item.sourceItemId)==='吐司片'?'toast':null,makeKitchenRebuild],
 [(item,level)=>counterRebuildKind(item,localizedObjectName(level,item.sourceItemId)),makePlayroomRebuild],
 [(item,level)=>level===719&&item.sourceItemId===1148&&state.config.variant!==1?'scissors':null,makeDailyRebuild],
 [(item,level)=>familyRebuildKind(item,localizedObjectName(level,item.sourceItemId)),makePlayroomRebuild],
 [({key})=>playroomRebuildKind(key),makePlayroomRebuild],
 [({key})=>kitchenRebuildKind(key),makeKitchenRebuild],
 [({key})=>sportRebuildKind(key),makeSportRebuild],
 [({key})=>hasToyGardenRebuild(key)?key:null,makeToyGardenRebuild],
 [({key,sourceItemId},level)=>orchardRebuildKind(key,level,sourceItemId),makeOrchardRebuild],
 [({key,sourceItemId},level)=>dailyRebuildKind(key,level,sourceItemId),makeDailyRebuild],
];
function rebuiltAsset(definition,level){
 for(const [identify,build] of rebuildFactories){
  const kind=identify(definition,level);
  if(kind)return {kind,build};
 }
 const pantry=pantryAliases[definition.sourceItemId];
 if(pantry&&pantry[0].test(localizedObjectName(level,definition.sourceItemId)??definition.name))return {kind:pantry[1],build:pantry[2]};
 const alias=counterAliases[definition.sourceItemId];
 if(!alias||definition.name!==alias[0])return null;
 const localName=localizedObjectName(level,definition.sourceItemId);
 return !localName||new RegExp(alias[1]).test(localName)?{kind:alias[2],build:alias[3]}:null;
}
const lessonRackets=new Set(['racket-blue','racket-green','pingpong-paddle','badminton-racket']);
const catalogProduce=new Map([
 ['Apple Red','apple'],['Apple Yellow','yellowapple'],['Orange','mandarin'],
 ['Strawberry','strawberry'],['Lemon','lemon'],['Pear Green','pear'],['Peach','peach'],['Tomato','tomato'],
]);
function materialIdentity(type){
 const appearance=visualType(type),definition=ITEMS[appearance],level=modelLevel(type);
 const rebuilt=rebuiltAsset(definition,level);
 const kind=rebuilt?.kind??definition.key;
 let lookId=appearance;
 if(variantAppearances.has(appearance)){
  const local=localizedObjectName(level,definition.sourceItemId)??'';
  const signature=[appearance,kind,local,householdAssetKey(definition,level,state.config.variant)].join('|');
  lookId=variantLooks[signature]??appearance;
 }
 return {appearance,lookId,definition,level,rebuilt,kind,fruit:photographedAsset(kind)??(!definition.detailed?photographedAsset(definition.key):undefined)??(!rebuilt&&!localizedObjectName(level,definition.sourceItemId)?photographedAsset(catalogProduce.get(definition.name)):undefined)};
}
const makeBoardItem=type=>{
 const {appearance,lookId,definition,level,rebuilt,kind,fruit}=materialIdentity(type);
 const produce=fruit?.make();
 if(produce)return produce;
 let model=rebuilt?rebuilt.build(kind):make(appearance,level,state.config.variant,true);
 if(state.config.vinyl)model=finishLessonVinyl(model,kind);
 preparePanel(model,kind);
 return realFinish(model,kind+' '+(localizedObjectName(level,definition.sourceItemId)??definition.name),lookId);
};
const prepareBoardModels=()=>{for(const {type} of state.config.inventory)makeBoardItem(type);};
const localName=(type,level,variant=state.config.variant)=>householdAssetKey(ITEMS[type],level,variant)==='bamboo-steamer'
 ?'竹蒸笼':localizedObjectName(level,ITEMS[type].sourceItemId);
const boardItemName=type=>{
 const appearance=visualType(type);
 return localName(appearance,modelLevel(type))??solidItemDisplayName(ITEMS[appearance].sourceItemId)??names[appearance];
};
function boardItemIcon(type){
 const level=modelLevel(type);
 const appearance=visualType(type);
 const itemId=householdAssetKey(ITEMS[appearance],level,state.config.variant);
 const revision=householdAssetTag(level,itemId);
 const key=`${level}:${state.config.variant}:${itemId}:${revision}:${appearance}`;
 if(!localizedIcons.has(key)){
  const item=makeBoardItem(type);
  const toothbrush=itemId===293;
  item.scale.setScalar(starterToyKeys.has(ITEMS[appearance].key)?1.31:toothbrush?1.72:1.61);
  const assetKind=item.userData.assetKind??'';
  const faceUp=/^(?:letter-block|pool-float|striped-doughnut|cassette|jigsaw-token|record-disc|round-wall-clock|footprint-badge|cinema-ticket|wrapped-chocolate|wrapped-white-chocolate|oat-cereal|glider-doll|numeral-block|camp-matchbox|opera-crown|target-board|cinema-glasses|color-flying-disc|eighth-note|molded-soap|perfume-flacon|gingerbread-figure|snow-pendant|chalk-board|ship-anchor)-/.test(assetKind);
  const television=assetKind==='toytelevision';
  const skateDeck=assetKind==='skate-deck';
  const schoolKit=assetKind==='lunch-tin'||assetKind==='pencil-case';
  const pitch=faceUp?1.28:schoolKit?.64:skateDeck?.83:television?.72:assetKind==='tomato'?.33:.05;
  item.rotation.set(pitch,-.12,faceUp?0:toothbrush?-.68:-.1);
  localizedIcons.set(key,renderItemIcon(item));
 }
 return localizedIcons.get(key);
}
const stalls=stallView($('playfield'),boardPoint,boardItemIcon,toast,text=>{
 if(currentNotice?.text===text){
  clearTimeout(toastTimer);
  currentNotice=null;
  $('toast').classList.remove('visible');
 }
});
const parcels=parcelView($('playfield'),boardItemIcon,boardItemName,toast,boardPoint,guidePickPoint);
const marketBaskets=marketBasketView(scene,$('playfield'),boardItemIcon,boardItemName,toast,boardPoint,()=>{renderDirty=true;});
const juiceStand=juiceStandView(scene,$('playfield'),camera,boardPoint,boardItemName,boardItemIcon,side=>{
 if(!pourJuice(state,side))return;
 layout();pileInstances.rebuild(groups.values());
 if(!state.config.layout.juiceStand.trays.find(tray=>tray.side===side)?.recipe)beep(true);
 finishAction(Promise.resolve());
},()=>{renderDirty=true;},pressSound,saveRound,select,cupLandingSound);
const juiceBell=juiceBellView($('playfield'),boardItemIcon,boardItemName,()=>{
 if(juiceStand.operating)return;
 const orders=ringJuiceBell(state);
 if(!orders.length)return;
 cancelFlights();
 $('combo').classList.remove('show');
 const round=state;
 function takeWave(order){
  if(round!==state)return;
  for(const item of order.fromBoard){
   const model=groups.get(item.id);if(!model)continue;
   groups.delete(item.id);disposeGroup(model);
  }
  for(const item of order.fromTray){
   const previous=trayIcons.get(item.id);if(previous)previous.style.visibility='hidden';
  }
  layout();pileInstances.rebuild(groups.values());renderDirty=true;
 }
 const feedback=juiceBell.serve(state,orders,item=>{
  const model=groups.get(item.id);
  if(model)return boardPoint(model.position);
  const cell=trayIcons.get(item.id)?.parentElement;
  if(cell){const r=cell.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};}
 },takeWave,()=>{
  if(state!==round)return;
  for(const order of orders)if(order.fromBoard.some(item=>groups.has(item.id)))takeWave(order);
  update();
 });
 finishAction(feedback);
},bellTone);
const pileInstances=createPileInstances(scene);
let halfH=5,pile=null,pileKey=null,boardZoom=1,pan={x:0,y:0};
let contactPile=null,drop=null,lastDrop=null,contactMoving=false,contactImpacts=0;
const usesLimeReference=()=>state.config.limeCampaign||state.config.referenceOnly;
const usesPileLayout=()=>state.config.layout?.chainStacks||state.config.vinyl||state.config.detailed||usesLimeReference();
const hasContactPile=()=>usesMarketStyle(state.level)||usesPileLayout();

function createBoardContacts(items,positions,dimensions=new Map()){
 const boundsById=new Map(),sphereRadii=new Map(),compoundShapes=new Map();
 for(const {id,type} of items){
  if(!dimensions.has(type)){const model=makeBoardItem(type);dimensions.set(type,{bounds:new THREE.Box3().setFromObject(model),parts:model.userData.collisionParts});}
  boundsById.set(id,dimensions.get(type).bounds);
  if(dimensions.get(type).parts)compoundShapes.set(id,dimensions.get(type).parts);
  const definition=boardDefinition(type);
  const sourceId=definition.sourceItemId;
  const radius=definition.collisionRadius??solidItemSphereRadius(sourceId);
  if(radius)sphereRadii.set(id,radius);
  else if(state.level===94&&sourceId>=584&&sourceId<=586)sphereRadii.set(id,.491);
  else if(state.level===2986&&sourceId>=534&&sourceId<=540)sphereRadii.set(id,.5);
 }
 return createCollisionPile(positions,boundsById,sphereRadii,compoundShapes);
}

function setDropCamera(angle,center=0){
 camera.position.set(0,-400*Math.sin(angle),center+400*Math.cos(angle));
 camera.lookAt(0,0,center);
 camera.updateMatrixWorld();
 renderDirty=true;
}

function startDrop(){
 contactPile.launch(groups);
 let top=0;
 for(const g of groups.values())top=Math.max(top,g.userData.target.z);
 drop={elapsed:0,center:top*.44,turningPeak:0,slidingPeak:0};
 contactImpacts=0;
 setDropCamera(.42,drop.center);
}

function advanceContacts(dt){
 if(dt<=0||!contactPile||(!drop&&!contactMoving))return;
 const step=Math.min(dt,.05);
 if(drop)drop.elapsed+=step;
 const result=contactPile.advance(groups,step,drop?.elapsed);
 if(drop){
  drop.turningPeak=Math.max(drop.turningPeak,result.turning);
  drop.slidingPeak=Math.max(drop.slidingPeak,result.sliding);
 }
 contactImpacts+=result.impacts;
 contactMoving=result.moving;
 if(result.moving||drop)renderDirty=true;
 if(!drop)return;
 const ease=Math.max(0,Math.min(1,(drop.elapsed-.86)/.47));
 setDropCamera(.42*(1-ease*ease*(3-2*ease)),drop.center*(1-ease));
 if(result.moving||ease<1)return;
 lastDrop=drop;
 drop=null;
 if(state.status==='loading'){
  finishOpening();
  if(state.level===1){
   if(pileKey!=='starter:'+halfH)layout();
   clearTimeout(toastTimer);
   $('toast').classList.remove('visible');
   updateStarterGuide();
  }else{
   if(usesMarketStyle(state.level))layout();
   showLevelTip();
  }
 }
}
function resize(){const r=canvas.getBoundingClientRect();if(r.width<=0||r.height<=0)return;renderer.setPixelRatio(boardPixelRatio(r.width,r.height));renderer.setSize(r.width,r.height,false);fitCamera();if((!usesPileLayout()||state.config.layout?.juiceStand?.counterDesign)&&state.status!=='loading')layout();if(!$('starter-focus').hidden)placeStarterFocus();}new ResizeObserver(resize).observe($('playfield'));
function fitCamera(anchor){
 renderDirty=true;
 const view=canvas.getBoundingClientRect();
 if(!view.width||!view.height)return;
 const aspect=view.height/view.width;
 let halfW=5,centerX=0,centerY=0;
 if(usesPileLayout()){
  const {bounds:[left,top,right,bottom],aspect:layoutAspect}=state.config.layout??referenceTableLayout;
  const height=10/(layoutAspect||.675);
  const limePile=state.level===719;
  const limeFeature=limePile&&state.config.variant===1;
  const wideLimeBoard=limeFeature&&aspect<1.4;
  const reserved=Math.min(wideLimeBoard?55:limeFeature?42:limePile?50:52,view.height*.3);
  const topGutter=limePile?Math.min(wideLimeBoard?22:limeFeature?10:15,reserved/2):0;
  const width=limePile?(limeFeature?9.77:9.63):(right-left)*10+.4;
  halfW=Math.max(width/2+.24,((bottom-top)*height+.4)/2/aspect*view.height/(view.height-reserved));
  centerX=limePile?0:(left+right-1)*5;
  centerY=(1-top-bottom)*height/2-halfW*aspect*(reserved-2*topGutter)/view.height;
 }
 halfH=halfW*aspect;
 const inset=1-1/boardZoom;
 if(anchor){
  pan.x=anchor.worldX-centerX-(anchor.x-view.left-view.width/2)*2*halfW/(view.width*boardZoom);
  pan.y=anchor.worldY-centerY+(anchor.y-view.top-view.height/2)*2*halfH/(view.height*boardZoom);
 }
 pan.x=THREE.MathUtils.clamp(pan.x,-halfW*inset,halfW*inset);
 pan.y=THREE.MathUtils.clamp(pan.y,-halfH*inset,halfH*inset);
 Object.assign(camera,{
  left:-halfW/boardZoom+pan.x+centerX,right:halfW/boardZoom+pan.x+centerX,
  top:halfH/boardZoom+pan.y+centerY,bottom:-halfH/boardZoom+pan.y+centerY,
 });
 camera.updateProjectionMatrix();
}
function changeZoom(value,anchor){
 boardZoom=THREE.MathUtils.clamp(value,1,3);
 const label=String(Number(boardZoom.toFixed(2)))+'×';
 if($('zoom-reset').textContent!==label)$('zoom-reset').textContent=label;
 const enlarged=boardZoom>1,quick=$('quick-zoom');
 if(quick.getAttribute('aria-pressed')!==String(enlarged)){
  quick.textContent=enlarged?'回到全景':'放大盘面';
  quick.setAttribute('aria-pressed',String(enlarged));
 }
 fitCamera(anchor);
}
function canZoomBoard(){return usesPileLayout()&&!state.config.layout?.balanceShelf;}
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
// Widen the middle of the market tables and keep every piece in its opening slot.
const marketRows={
 2:[4,5,6,6,6,5,4],
 3:[4,6,6,6,6,5,3],
 4:[5,7,8,8,9,8,8,7,6],
 5:[5,6,7,8,8,8,7,5],
 6:[5,6,7,8,9,8,8,7,5],
 7:[6,7,8,9,9,9,8,7,6],
 8:[6,8,9,10,11,11,10,9,9,7],
 9:[5,7,8,9,10,10,8,7,5],
 10:[4,6,7,8,9,9,8,7,5],
 11:[6,7,8,9,9,8,7,6],
 12:[6,8,9,10,11,11,10,9,7,6],
 17:[5,7,8,10,10,10,10,10,9,8],
 18:[5,7,8,8,9,8,8,7,6],
 19:[5,6,7,8,9,9,9,8,6,5],
 20:[4,6,6,7,7,6,5,4],
 21:[6,7,8,8,9,9,8,8,7,5],
 22:[4,5,6,6,7,6,5],
 23:[5,6,7,8,8,8,7,5],
 24:[4,5,6,6,7,6,4,4],
 25:[5,6,7,8,8,8,8,7,6],
 26:[4,6,6,7,7,6,5,4],
 27:[5,6,7,8,8,8,8,7,6],
 28:[4,5,6,6,7,6,5],
 29:[4,6,6,7,7,7,7,7],
 30:[6,7,8,9,10,10,9,8,8,6],
 31:[4,6,6,7,7,6,5,4],
 32:[5,6,7,8,9,9,9,8,6,5],
};
const wideMarketRows={
 4:[10,11,12,12,11,10],5:[7,9,11,11,9,7],
 6:[9,10,12,12,11,9],7:[10,11,13,13,12,10],
 8:[12,15,17,17,16,13],9:[10,11,13,13,12,10],
 10:[9,10,12,12,11,9],11:[9,10,11,11,10,9],
 12:[12,14,16,17,15,13],
 17:[12,14,16,17,15,13],18:[10,11,12,12,11,10],
 19:[10,12,14,14,12,10],20:[7,8,8,8,8,6],21:[10,12,15,15,13,10],
 22:[7,8,9,8,7],23:[7,9,11,11,9,7],24:[7,9,10,9,7],
 25:[9,10,12,12,11,9],26:[7,8,8,8,8,6],27:[9,10,12,12,11,9],
 28:[7,8,9,8,7],29:[7,8,10,10,9,7],30:[11,13,16,16,14,11],31:[7,8,8,8,8,6],32:[10,12,14,14,12,10],
};
const introMarketRows={
 2:[4,5,6,5,4],
 3:[4,5,5,5,4,4],
 4:[5,5,5,5,5,5],
 5:[5,5,6,6,6,5],
 6:[4,5,6,6,6,5,4],
 7:[5,5,6,6,6,6,5],
 8:[5,6,6,7,7,6,5],
 9:[5,6,7,7,7,7,6],
 10:[5,6,6,7,7,6,6,5],
};
const sequenceMarketRows={
 45:introMarketRows[9],
 48:[5,6,6,7,7,6,6,5],
 51:[5,6,7,8,7,7,6,5],
 54:[5,6,7,8,8,8,7,5],
};
function marketPositions(level,itemCount){
 const wide=halfH<4;
 const roomy=usesRoomierMarket();
 const landscapeDisplay=roomy&&halfH<3.3;
 const displayRows=landscapeDisplay?[8,7,7,8]:introMarketRows[level];
 const horizontalRows=wide&&!state.config.introSequence?wideMarketRows[level]:null;
 const rows=state.config.introSequence?(displayRows??sequenceMarketRows[itemCount]):horizontalRows??marketRows[level];
 const transpose=wide&&!horizontalRows&&!roomy;
 const denseSequence=state.config.introSequence&&itemCount>=51;
 const columns=Math.max(...rows);
 const rand=rng(state.config.seed+shuffleCount*23);
 const pitchX=(roomy?9.18:8.8)/(transpose?rows.length:columns);
 const verticalInset=wide?(roomy?.40:.62):denseSequence?.88:1.20;
 const pitchY=Math.min(roomy?2.18:1.59,(2*halfH-verticalInset)/(transpose?columns:rows.length));
 const pileScale=level===19||level===22||level===27?1.76:level<=3?1.66:1.61;
 const scale=Math.min(pitchX,pitchY)*(roomy?1.20:wide?1.40:pileScale);
 return rows.flatMap((count,row)=>Array.from({length:count},(_,column)=>{
  const bend=roomy?(row%2===0?-.105:.105):Math.sin(row*.95+level)*.19;
  const horizontal=column-(count-1)/2+bend+(rand()-.5)*(roomy?.13:denseSequence?.29:.47);
  const diagonal=Math.sin(column*1.35+row*1.7+level)*(roomy?.075:.20);
  const vertical=(rows.length-1)/2-row+diagonal+(rand()-.5)*(roomy?.10:denseSequence?.17:.28);
  return {
   x:(transpose?-vertical:horizontal)*pitchX,
   y:(transpose?horizontal:vertical)*pitchY,
   z:rand()*2,
   depth:1,
   scale:scale*(roomy?.94+rand()*.12:denseSequence?.92+rand()*.16:.86+rand()*.28),
   angle:(rand()-.5)*1.38,
   tilt:.08+rand()*.24,
  };
 }));
}
const layeredMarketRows={
 13:{portrait:[[3,4,4,5,5,5,4,4,3],[3,4,4,4,4,4,3,3]],wide:[[9,10,10,8],[7,8,7,7]]},
 14:{portrait:[[4,4,5,5,5,5,4,4,4],[4,5,5,5,5,5,5,4]],wide:[[9,11,11,9],[9,10,10,9]]},
 15:{portrait:[[3,4,5,5,5,5,5,4,4],[2,3,3,4,3,3,3,2]],wide:[[9,11,11,9],[5,6,7,5]]},
 16:{portrait:[[3,3,4,4,4,4,4,4,3],[2,2,3,3,3,3,2]],wide:[[7,9,9,8],[4,5,5,4]]},
};

function layeredMarketPositions(level){
 const wide=halfH<4;
 const [front,back]=layeredMarketRows[level][wide?'wide':'portrait'];
 const rand=rng(state.config.seed+shuffleCount*23);
 return [front,back].flatMap((rows,layer)=>{
  const pitchX=(wide?8.9:8.45)/Math.max(...rows);
  const pitchY=(2*halfH-(wide?.77:1.54))/rows.length;
  const scale=wide?Math.min(pitchX*1.23,pitchY*1.39):Math.min(pitchX*1.48,pitchY*1.68);
  return rows.flatMap((count,row)=>Array.from({length:count},(_,column)=>{
   const stagger=(row%2===layer?.15:-.15)+(rand()-.5)*.23;
   const x=(column-(count-1)/2+stagger)*pitchX;
   const y=((rows.length-1)/2-row+(rand()-.5)*.48)*pitchY;
   return {
    x,y,z:(layer===0?3.45+row*.31:.48+row*.10)+rand()*.57,depth:1-layer,
    scale:scale*(.91+rand()*.19)*(layer===0?1:.94),
    angle:(rand()-.5)*1.27,tilt:(rand()-.34)*.46,
   };
  }));
 });
}

function layeredMarketOrder(items,positions){
 const goals=new Set(state.config.goals.map(({type})=>type));
 const frontCount=positions.filter(slot=>slot.depth===1).length;
 const targets=items.filter(({type})=>goals.has(type));
 const filler=items.filter(({type})=>!goals.has(type));
 const extra=frontCount-targets.length;
 const front=shuffled([...targets,...filler.slice(0,extra)]);
 const remainingByType=new Map();
 for(const {type} of front)remainingByType.set(type,(remainingByType.get(type)??0)+1);
 const ordered=[];
 while(front.length){
  const here=positions[ordered.length];
  const neighborWeights=new Map();
  for(const [index,{type}] of ordered.entries()){
   const previous=positions[index];
   const distance=Math.hypot(here.x-previous.x,here.y-previous.y)/here.scale;
   const weight=Math.max(0,1.5-distance);
   neighborWeights.set(type,(neighborWeights.get(type)??0)+weight);
  }
  let best=0,bestScore=Infinity;
  front.forEach(({type},index)=>{
   const score=(neighborWeights.get(type)??0)*8-remainingByType.get(type)*.17;
   if(score<bestScore){best=index;bestScore=score;}
  });
  const [next]=front.splice(best,1);
  remainingByType.set(next.type,remainingByType.get(next.type)-1);
  ordered.push(next);
 }
 return [...ordered,...filler.slice(extra)];
}

// Each ID keeps its opening slot while the other items are collected.
const starterSlots=[
 [ .291, .302, -.12, .08, -.04],
 [-.291, .013, -.16, .07,  .10],
 [-.016,-.290,  .13, .06, -.05],
 [ .018, .291, -.07, .04, -.08],
 [ .284, .015,  .17, .03,  .04],
 [-.285,-.287, -.22, .04,  .04],
 [-.288, .298,  .24, .18, -.20],
 [-.012, .008,  .61, .13, -.14],
 [ .286,-.286, -.40, .16, -.22],
];

function starterPositions(){
 const scale=Math.min(2.10,halfH*.448);
 return starterSlots.map(([x,y,angle,tilt,turn],id)=>({
  x:x*10,y:y*2*halfH,z:id*.01,scale:scale*(id>=3&&id<=5?1.12:1),
  angle,tilt,turn,depth:0,
 }));
}
// Approximate the loss of ambient light immediately under another piece.
function shadeCoveredPieces(roots){
 const pieces=[...roots].filter(group=>!group.userData.returning);
 const daylight=usesMarketDaylight();
 for(const group of pieces){
  const {target,baseScale}=group.userData;
  let coverage=0;
  for(const neighbor of pieces){
   const upper=neighbor.userData.target;
   const height=upper.z-target.z;
   if(height<.25||height>baseScale*1.65)continue;
   const reach=(baseScale+neighbor.userData.baseScale)*.52;
   const distance=Math.hypot(target.x-upper.x,target.y-upper.y);
   if(distance>=reach)continue;
   const overlap=1-distance/reach;
   const feather=overlap*overlap*(3-2*overlap);
   coverage=Math.max(coverage,feather*(1-height/(baseScale*1.85)));
  }
  group.userData.ambientOcclusion=1-Math.min(daylight?.22:.25,coverage*.53);
 }
}
const trayNormal=new THREE.Vector3(0,0,1);
const lessonGuitarFace=new THREE.Vector3(0,1,0).applyEuler(new THREE.Euler(1.04,-.18,-.09));
function readablePose(id,face,pose,lessonGuitar=false){
 if(!face)return pose;
 const orientation=new THREE.Quaternion().setFromEuler(new THREE.Euler(pose.tiltX,pose.tiltY,pose.rotation));
 const normal=face.clone().applyQuaternion(orientation);
 // Double-sided panels can present either face without flipping their artwork.
 if(!lessonGuitar && normal.z<0)normal.negate();
 const limit=(lessonGuitar?.39:.47)+.05*Math.sin(id);
 const turn=normal.angleTo(trayNormal)-limit;
 if(turn<=0)return pose;
 const axis=normal.cross(trayNormal).normalize();
 orientation.premultiply(new THREE.Quaternion().setFromAxisAngle(axis,turn));
 const rest=new THREE.Euler().setFromQuaternion(orientation);
 Object.assign(pose,{tiltX:rest.x,tiltY:rest.y,rotation:rest.z});
 return pose;
}
function settlePanelPoses(items,positions){
 const faces=new Map();
 for(const {id,type} of items){
  if(!faces.has(type))faces.set(type,(groups.get(id)??makeBoardItem(type)).userData.panelNormal);
  const guitar=state.level===2955 && ITEMS[type].key==='detail-2454';
  readablePose(id,guitar?lessonGuitarFace:faces.get(type),positions.get(id),guitar);
 }
}
// Keep the active piece and the next one visible on each shelf. All deeper
// stock retains its ID and stack order and comes forward when a piece is taken.
function exposedCounterPieces(layout,positions,sealed){
 const exposed=new Map(),previews=new Set(layout.juiceStand.trays.map(t=>t.previewId));
 const width=(camera.right-camera.left)*boardZoom,height=halfH*2;
 const rowFromTop=[.164,.495,.755],centerY=(camera.top+camera.bottom)/2-pan.y;
 const span=Math.min(width,height*1.12),size=Math.min(span*.265,height*.241)/2.98;
 for(const fan of layout.fans){
  const remaining=fan.filter(id=>groups.has(id)&&!sealed.has(id)).slice(-2);
  remaining.forEach((id,index)=>{
   const pose=positions.get(id),front=index===remaining.length-1;
   const side=pose.x<0?-1:1,isPreview=previews.has(id);
   const x=side*span*.235,y=centerY+height*(.5-rowFromTop[pose.counterRow]);
   exposed.set(id,{...pose,front,counterSize:size,x:x+side*(isPreview?.23:front?0:.68)*size,
    y:y+(isPreview?-.26:front?0:.35)*size,scale:pose.scale*size*(isPreview?.79:front?1:.79)});
  });
 }
 return exposed;
}
function pileConfig(){
 return state.config.referenceOnly&&!state.config.layout?.chainStacks?{...state.config,layout:referenceTableLayout,openingGoalSets:2}:state.config;
}
function layout(){
 prepareContactShadows(groups.size);
 if(usesPileLayout()){
  const flipped=tapeFlipped(state.config.layout,state.collected);
  const counterDesign=state.config.layout?.juiceStand?.counterDesign;
  const key=state.level+':'+state.config.variant+':'+shuffleCount+':'+flipped+(counterDesign?':counter':'')+(state.config.layout?.flipRack?':rack'+state.rackSide:'');
  if(pileKey!==key){
   const opening=createState(state.level,state.config.variant,state.config).items;
   const geometryConfig=pileConfig();
   const profile=profileFor(geometryConfig,usesLimeReference())?.resolve(geometryConfig,shuffleCount);
   pile=buildPile(opening,geometryConfig,shuffleCount,{solid:true,tapeFlipped:flipped,rackSide:state.rackSide,foregroundGoals:usesLimeReference(),studio:state.level!==719},profile);
   if(state.config.vinyl){
    for(const {id,type} of opening){
     const pose=pile.positions.get(id);
     const kind=rebuiltAsset(ITEMS[visualType(type)],modelLevel(type))?.kind;
     if(kind==='mandarin'||kind==='strawberry'){
      pose.tiltX=0;
      pose.tiltY=0;
      if(kind==='mandarin')pose.rotation=0;
     }
     if(ITEMS[type].key==='duck')pose.tiltY+=Math.PI;
    }
   }else settlePanelPoses(opening,pile.positions);
   if(state.config.layout?.spreadTriples||state.config.layout?.chainStacks){
    // Size the visible face, so short objects get as much room as long ones.
    for(const {id,type} of opening){
     const probe=makeBoardItem(type),pose=pile.positions.get(id);
     probe.rotation.set(pose.tiltX,pose.tiltY,pose.rotation);
     const size=new THREE.Box3().setFromObject(probe,true).getSize(new THREE.Vector3());
     pose.scale=(state.config.layout.chainStacks?2.98:state.config.vinyl?2.82:2.48)/Math.max(size.x,size.y,.01);
    }
   }
   if(counterDesign)pile.counterDimensions=new Map();
   else contactPile=createBoardContacts(opening,pile.positions);
   pileKey=key;
  }
  const limeReference=usesLimeReference();
  const useGroundContacts=counterDesign||state.config.vinyl||limeReference||state.level===719&&state.config.variant===1;
  const insideBaskets=new Set();
  for(const basket of state.config.layout?.market?.baskets??[]){
   if(state.collected[basket.type]>=3)continue;
   for(const id of basket.ids)if(id!==basket.previewId)insideBaskets.add(id);
  }
  for(const tray of state.config.layout?.juiceStand?.trays??[]){
   if(state.juicePours.includes(tray.side))continue;
   for(const id of tray.ids)if(id!==tray.previewId)insideBaskets.add(id);
  }
  const exposed=counterDesign?exposedCounterPieces(state.config.layout,pile.positions,insideBaskets):null;
  if(exposed)contactPile=createBoardContacts(Array.from(exposed.keys(),id=>groups.get(id).userData),exposed,pile.counterDimensions);
  const heights=contactPile?.settle(groups.keys());
  const positions=heights?pile.positions:settlePile(pile.positions,groups.keys());
  for(const g of groups.values()){
   const id=g.userData.id,p=exposed?.get(id)??positions.get(id);
   const visible=exposed?exposed.has(id):!insideBaskets.has(id);
   g.userData.baseScale=p.scale;
   g.scale.setScalar(visible?p.scale:0);
   g.userData.target=new THREE.Vector3(p.x,p.y,heights?.get(id)??p.z);
   if(counterDesign||state.config.layout.restack){g.position.x=p.x;g.position.y=p.y;}
   if(counterDesign)g.userData.counterSize=p.counterSize;
   const solid=g.userData.solid||hasSolidModel(g.userData.type);
   g.rotation.set(solid?p.tiltX:0,solid?p.tiltY:0,p.rotation);
   g.userData.depth=p.depth;
   g.userData.featured=Boolean(p.featured);
   if(visible&&useGroundContacts&&(exposed?p.front:state.config.vinyl||(limeReference?p.depth<10:p.referenceAnchor))&&!g.userData.returning){
    shadowPose.position.set(p.x+p.scale*.025,p.y-p.scale*.074,limeReference?-1.02:-.83);
    shadowPose.rotation.z=p.rotation;
    shadowPose.scale.set(p.scale*1.27,p.scale*1.14,1);
    if(exposed)shadowPose.scale.set(3.45*p.counterSize,2.68*p.counterSize,1);
    shadowPose.updateMatrix();
    contactShadows.setMatrixAt(contactShadows.count++,shadowPose.matrix);
   }
  }
  if(useGroundContacts)contactShadows.instanceMatrix.needsUpdate=true;
  shadeCoveredPieces(exposed?Array.from(exposed.keys(),id=>groups.get(id)):groups.values());
  contactMoving=Boolean(contactPile);
  return;
 }
 if(!groups.size){contactPile=null;return;}
 // Keep the early boards in their opening slots when a piece is picked.
 const firstLevel=state.level===1;
 const layered=!state.config.introSequence&&usesLayeredMarket(state.level);
 const citrusMarket=usesMarketDaylight();
 const roomy=usesRoomierMarket();
 const opening=usesMarketStyle(state.level)?createState(state.level,state.config.variant,state.config).items:null;
 const order=opening&&!firstLevel?shuffled(opening):opening;
 const market=firstLevel?starterPositions():layered?layeredMarketPositions(state.level):opening?marketPositions(state.level,opening.length):null;
 const positionedOrder=layered?layeredMarketOrder(order,market):order;
 const slots=positionedOrder?positionedOrder.map(({id})=>groups.get(id)):[...groups.values()];
 const rand=rng(state.config.seed+shuffleCount);
 const height=Math.max(.5,halfH*2-Math.min(2.3,halfH*.5));
 const cols=Math.max(3,Math.ceil(Math.sqrt(slots.length*8.2/height)));
 const rows=Math.ceil(slots.length/cols);
 const cell=Math.min(8.2/cols,height/rows);
 const warmTable=Boolean(market);
 const marketKey=firstLevel?'starter:'+halfH:'market:'+state.level+':'+shuffleCount+':'+halfH;
 const contactPoses=market&&(pileKey!==marketKey||!contactPile)?new Map():null;
 const goalTypes=contactPoses?new Set(state.goals.map(({type})=>type)):null;
 if(!market)contactPile=null;
 slots.forEach((group,index)=>{
  const slot=market?.[index];
  const item=positionedOrder?.[index];
  const itemDefinition=item&&ITEMS[item.type];
  const spacing=roomy?(itemDefinition.key==='duck'?.82:.89):firstLevel?1:citrusMarket?.91:layered?.94:.97;
  const scale=slot?slot.scale*spacing:Math.min(1.15,cell/1.22);
  const row=Math.floor(index/cols);
  const jitter=market?0:cell*.16;
  let x=(slot?.x??(index%cols-(cols-1)/2)*cell)+(rand()-.5)*jitter;
  let y=(slot?.y??((rows-1)/2-row)*cell)+(rand()-.5)*jitter;
  if(market&&!firstLevel){
   const inset=state.config.introSequence?.22+scale*.68:.12+scale*.52;
   x=Math.max(-5+inset,Math.min(5-inset,x));
   y=Math.max(-halfH+inset,Math.min(halfH-inset,y));
  }
  const z=slot?.z??((warmTable?.45:.1)+rand()*.25);
  const tiltX=(rand()-.5)*.5,tiltY=(rand()-.5)*.5,rotation=slot?.angle??(rand()-.5)*1.8;
  const sourceId=itemDefinition?.sourceItemId;
  const boxAngle=sourceId===1441?.27:0;
  const citrusTilt=sourceId===1048?(citrusMarket?.60:.30):0;
  const laidPin=state.level===10&&itemDefinition?.key.startsWith('pin')&&item.id%3!==0;
  let rx=firstLevel?slot.tilt:market?slot.tilt+boxAngle*.45+citrusTilt*.55+(laidPin?.83:0):tiltX;
  let ry=firstLevel?slot.turn:market?tiltY*.65:tiltY;
  let rz=rotation;
  if(state.level===19 && lessonRackets.has(itemDefinition?.key)){
   // Turn the face towards the tray camera before applying the slot's in-plane spin.
   const rest=new THREE.Euler(.84+.11*Math.sin(item.id*1.7),ry*.45,rz,'ZXY');
   rest.reorder('XYZ');
   rx=rest.x;ry=rest.y;rz=rest.z;
  }else if(group?.userData.panelNormal){
   const rest=readablePose(group.userData.id,group.userData.panelNormal,{tiltX:rx,tiltY:ry,rotation:rz});
   rx=rest.tiltX;ry=rest.tiltY;rz=rest.rotation;
  }
  if(contactPoses){
   // Let goal pieces rest on fillers so the player can find a first match immediately.
   const foregroundGoal=goalTypes.has(item.type)&&(state.level!==2||item.id%3!==0);
   const bottleAccent=citrusMarket&&sourceId===1126&&item.id%3===0;
   const supportOrder=slot.depth*100+(foregroundGoal?100:bottleAccent?76:0)+slot.z;
   contactPoses.set(item.id,{x,y,z,scale,tiltX:rx,tiltY:ry,rotation:rz,depth:slot.depth,supportOrder});
  }
  if(!group)return;
  group.userData.baseScale=scale;
  group.userData.depth=slot?.depth??0;
  group.scale.setScalar(scale);
  group.userData.target=new THREE.Vector3(x,y,z);
  group.rotation.set(rx,ry,rz);
  if(market){group.position.x=x;group.position.y=y;}
  if(warmTable&&!citrusMarket&&!group.userData.returning&&(!layered||slot.depth===0)){
   shadowPose.position.set(x+(firstLevel?.10:.046)*scale,y-(firstLevel?.15:.105)*scale,firstLevel?-1.02:-.83);
   shadowPose.rotation.z=rotation*.45;
   shadowPose.scale.set(scale*(firstLevel?1.67:1.30),scale*(firstLevel?1.46:1.09),1);
   shadowPose.updateMatrix();
   contactShadows.setMatrixAt(contactShadows.count++,shadowPose.matrix);
  }
 });
 if(market){
  if(contactPoses){
   const bySupport=new Map([...contactPoses].sort((a,b)=>a[1].supportOrder-b[1].supportOrder));
   contactPile=createBoardContacts(positionedOrder,bySupport);
   pileKey=marketKey;
  }
  const heights=contactPile.settle(groups.keys());
  for(const [id,group] of groups){
   const {target,baseScale}=group.userData;
   target.z=heights.get(id);
   if(citrusMarket&&target.z<baseScale*.12&&!group.userData.returning){
    shadowPose.position.set(target.x+baseScale*(roomy?.17:.11),target.y-baseScale*(roomy?.22:.16),-.997);
    shadowPose.rotation.z=group.rotation.z;
    shadowPose.scale.set(baseScale*(roomy?1.84:1.57),baseScale*(roomy?1.64:1.38),1);
    shadowPose.updateMatrix();
    contactShadows.setMatrixAt(contactShadows.count++,shadowPose.matrix);
   }
  }
  if(!firstLevel)shadeCoveredPieces(groups.values());
  contactMoving=true;
 }
 contactShadows.instanceMatrix.needsUpdate=true;
}
function shuffled(a){const rand=rng(state.config.seed+shuffleCount);for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function disposeGroup(g){renderDirty=true;scene.remove(g);g.traverse(o=>{if(o.geometry&&!o.userData.sharedGeometry)o.geometry.dispose();if(o.material?.transparent&&o.material.opacity===0)o.material.dispose();});}
function rebuild(animateDrop=false,boardOrder){
 const {width,height}=canvas.getBoundingClientRect();
 const pixelRatio=boardPixelRatio(width,height);
 if(renderer.getPixelRatio()!==pixelRatio)renderer.setPixelRatio(pixelRatio);
 const starter=state.level===1;
 const warmTable=usesMarketStyle(state.level)||usesLimeReference();
 const referenceStyle=state.config.detailed&&state.level===719;
 const featured=uses1529Finish();
 const crowded=state.config.inventory.reduce((count,item)=>count+item.count,0)>=240 && state.level!==719 && !featured;
 const citrusMarket=usesMarketDaylight();
 ambient.intensity=citrusMarket?.48:.61;
 ambient.color.set('#fffbf4');
 ambient.groundColor.set('#c3a781');
 scene.environment=glossyEnvironment();
 scene.environmentIntensity=1.13;
 renderer.toneMapping=THREE.NeutralToneMapping;
 renderer.toneMappingExposure=starter?.81:.83;
 shapeLight.intensity=.40;
 sun.color.set('#fff8ee');
 sun.position.set(-35,45,91);
 sun.intensity=citrusMarket?2.03:2.15;
 sun.shadow.intensity=citrusMarket?.43:starter?.53:featured?.37:crowded?.39:.49;
 sun.shadow.camera.far=starter||referenceStyle&&warmTable?150:165;
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.normalBias=starter||referenceStyle&&warmTable?.016:.028;
 sun.shadow.radius=(featured||crowded)?(mobileProfile?18:29):(mobileProfile?14:25);
 floor.material.color.set('#67532b');
 floor.visible=citrusMarket||!warmTable;
 contactShadowMaterial.opacity=usesRoomierMarket()?.72:citrusMarket?.49:starter?.77:referenceStyle?(warmTable?.54:.39):featured?.31:crowded?.35:.50;
 floor.material.opacity=citrusMarket?.11:.31;
 if(state.config.vinyl){
  ambient.intensity=.72;ambient.groundColor.set('#d5c9b8');
  sun.color.set('#fff8ef');sun.intensity=1.82;scene.environmentIntensity=.80;
  contactShadowMaterial.opacity=.45;
  floor.material.opacity=.21;
 }
 const itemsById=new Map(state.items.map(item=>[item.id,item]));
 const items=boardOrder?boardOrder.map(id=>itemsById.get(id)):shuffled([...state.items]);
 cancelFlights();
 pileInstances.clear();
 for(const group of groups.values())disposeGroup(group);
 groups.clear();
 releaseReferenceTextures(state.config.inventory.map(item=>visualType(item.type)));
 releaseIndividualAtlases(new Set(state.config.inventory.map(({type})=>materialIdentity(type).lookId)));
 for(const {id,type} of items){
  const group=makeBoardItem(type);
  group.userData.id=id;
  group.userData.type=type;
  groups.set(id,group);
  scene.add(group);
 }
 update();
 fitCamera();
 layout();
 for(const group of groups.values())group.position.copy(group.userData.target);
 if(animateDrop)startDrop();
 pileInstances.rebuild(groups.values());
}
const goalViews=new Map();
const traySlots=Array.from({length:7},()=>{
 const slot=document.createElement('div');
 slot.className='slot';
 $('tray').append(slot);
 return slot;
});
const trayIcons=new Map();
const flights=new Map();
const trayMatches=createTrayMatchFeedback($('game'));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let pendingResult=null;
let lastTimer={};

function updateTimer(){
 const entry=canKeyboardPick()?0:-1;
 if(canvas.tabIndex!==entry)canvas.tabIndex=entry;
 const seconds=Math.ceil(state.remaining);
 const frozenSeconds=Math.ceil(state.frozen);
 const frozen=frozenSeconds>0;
 const duration=state.config.seconds;
 const timer=$('timer');
 if(seconds!==lastTimer.seconds){
  const minutes=String(Math.floor(seconds/60)).padStart(2,'0');
  timer.textContent=minutes+':'+String(seconds%60).padStart(2,'0');
  timer.classList.toggle('urgent',seconds<30);
 }
 if(frozen!==lastTimer.frozen){
  timer.classList.toggle('frozen',frozen);
  $('freeze-counter').hidden=!frozen;
 }
 if(frozenSeconds!==lastTimer.frozenSeconds&&frozen){
  $('freeze-counter').textContent=frozenSeconds+'秒';
  $('freeze-counter').setAttribute('aria-label','倒计时冻结剩余 '+frozenSeconds+' 秒');
 }
 if(seconds!==lastTimer.seconds||duration!==lastTimer.duration)$('timer-meter').value=seconds/duration;
 lastTimer.seconds=seconds;
 lastTimer.frozen=frozen;
 lastTimer.frozenSeconds=frozenSeconds;
 lastTimer.duration=duration;
}

function updateItemImage(image,type){
 const src=boardItemIcon(type);
 if(image.getAttribute('src')!==src)image.src=src;
 image.alt=boardItemName(type);
}

function updateGoals(){
 const container=$('targets');
 const kit=state.config.layout?.ballKit;
 container.parentElement.classList.toggle('sports-score',Boolean(kit));
 let heading=state.config.layout?.juiceStand?.counterDesign?'点单':'收集目标';
 if(kit){
  const missing=kit.filter(type=>!state.tray.some(item=>item.type===type));
  heading=state.status==='won'?'三组配齐':missing.length===1?'再收一个'+boardItemName(missing[0])+'得一分':'三种目标球各收一个得一分';
 }
 if($('target-heading').textContent!==heading)$('target-heading').textContent=heading;
 container.classList.toggle('compact',state.goals.length>3);
 container.classList.toggle('many-targets',state.goals.length>=5);
 container.style.setProperty('--goal-count',state.goals.length);
 const types=new Set(state.goals.map(goal=>goal.type));
 for(const [type,view] of goalViews){
  if(types.has(type))continue;
  view.card.remove();
  goalViews.delete(type);
 }
 state.goals.forEach((goal,index)=>{
  let view=goalViews.get(goal.type);
  if(!view){
   view={card:document.createElement('button'),image:new Image(),name:document.createElement('span'),count:document.createElement('b')};
   view.card.className='target';
   view.card.type='button';
   view.card.onclick=()=>{
    if(state.status==='playing')toast(view.card.getAttribute('aria-label'));
   };
   view.name.className='target-name';
   view.name.setAttribute('aria-hidden','true');
   view.card.append(view.image,view.name,view.count);
   goalViews.set(goal.type,view);
  }
  if(container.children[index]!==view.card)container.insertBefore(view.card,container.children[index]??null);
  updateItemImage(view.image,goal.type);
  if(view.name.textContent!==view.image.alt){
   view.name.textContent=view.image.alt;
   view.card.classList.toggle('long-name',Array.from(view.image.alt).length>=5);
  }
  const remaining=settledGoalRemaining(state,goal.type);
  view.card.classList.toggle('done',remaining===0);
  const inTray=state.tray.filter(item=>item.type===goal.type).length;
  const layout=state.config.layout;
  const finalSet=remaining===3&&inTray>0&&inTray<3&&!kit&&!layout?.duet&&!layout?.breakfast?.includes(goal.type);
  view.card.classList.toggle('last-set',finalSet);
  const held=kit&&inTray>0;
  view.card.classList.toggle('kit-held',Boolean(held));view.card.classList.toggle('kit-ball',Boolean(kit));
  const title=finalSet?view.image.alt+' · 槽中已有'+inTray+'件，再拿'+(3-inTray)+'件收齐':kit?view.image.alt+(held?' · 本组已有':' · 本组待收'):view.image.alt+(remaining===0?' · 已收齐':' · 剩余 '+remaining+' 件');
  const detail=finalSet?title:remaining===0?view.image.alt+'已收齐':kit&&inTray>1?view.image.alt+'已收'+inTray+'个，得分时用一个':kit?title:
   view.image.alt+' · 目标还差'+remaining+'件'+(inTray?'，槽中已有'+inTray+'件':'');
  if(view.card.getAttribute('aria-label')!==detail)view.card.setAttribute('aria-label',detail);
  if(view.card.title!==title)view.card.title=title;
  const label=finalSet?'差'+(3-inTray):kit?(inTray>1?'已收×'+inTray:held||remaining===0?'已收':'待收'):remaining===0?'✓':String(remaining);
  if(view.count.textContent!==label)view.count.textContent=label;
 });
}

function updateTray(){
 const visibleIds=new Set(state.tray.map(item=>item.id));
 for(const [id,image] of trayIcons){
  if(visibleIds.has(id))continue;
  image.remove();
  trayIcons.delete(id);
 }
 state.tray.forEach((item,index)=>{
  let image=trayIcons.get(item.id);
  if(!image){
   image=new Image();
   trayIcons.set(item.id,image);
  }
  updateItemImage(image,item.type);
  image.classList.toggle('in-transit',flights.has(item.id));
  if(image.parentNode!==traySlots[index])traySlots[index].append(image);
 });
 const keys=state.config.layout?.shelfKeys;
 const limit=shelfCapacity(keys,state.collected,state.config.capacity);
 const locked=keys?.filter(k=>state.collected[k]<3)??[];
 const pendingJuices=state.config.layout?.juiceStand?.trays.filter(
  tray=>tray.recipe&&!state.juicePours.includes(tray.side)
 );
 traySlots.forEach((cell,i)=>{
  cell.hidden=Boolean(state.config.layout?.restack)&&i>=limit;
  const balloons=state.config.layout?.balloons,type=state.tray[i]?.type;
  cell.classList.toggle('wind-pair',Boolean(balloons&&type!==undefined&&!balloons.includes(type)&&state.tray.filter(item=>item.type===type).length===2));
  const flavor=pendingJuices?.find(tray=>recipes[tray.recipe].type===type)?.recipe;
  if(flavor){
   cell.dataset.juiceFlavor=flavor;
   cell.style.setProperty('--juice-slot-accent',recipes[flavor].color);
   cell.style.setProperty('--juice-slot-tint',recipes[flavor].tint);
  }else if(cell.dataset.juiceFlavor){
   delete cell.dataset.juiceFlavor;
   cell.style.removeProperty('--juice-slot-accent');
   cell.style.removeProperty('--juice-slot-tint');
  }
  if(i>=limit&&keys)cell.dataset.ribbon=locked[i-limit]===55?'黄':'绿';
  else delete cell.dataset.ribbon;
 });
 $('tray').classList.toggle('near-capacity',state.tray.length>=limit-2);
 $('gift-counter').hidden=!keys;
 if(keys){
  const counter=$('gift-counter');
  const ribbons=keys.map(type=>{
   const name=type===55?'黄盒':'绿盒';
   if(state.collected[type]>=3)return name+'已开';
   return name+' '+state.tray.filter(item=>item.type===type).length+'/3';
  });
  const caption=locked.length?ribbons.join(' · ')+'｜凑齐开格':'两格全开，收完剩余目标';
  const heading='可用 '+limit+'/7 格';
  if(counter.firstElementChild.textContent!==heading)counter.firstElementChild.textContent=heading;
  if(counter.lastElementChild.textContent!==caption)counter.lastElementChild.textContent=caption;
 }
}

let starterFocusTimer=0,starterFocusKey='',starterFocusType=null;
function placeStarterFocus(){
 const focus=$('starter-focus'),field=$('playfield');
 const candidates=pickableGroups().filter(group=>group.userData.type===starterFocusType);
 const hit=candidates.map(guidePickPoint).find(Boolean);
 if(!hit){focus.hidden=true;return;}
 const bounds=field.getBoundingClientRect();
 focus.style.left=hit.x-bounds.left-field.clientLeft+'px';
 focus.style.top=hit.y-bounds.top-field.clientTop+'px';
 focus.style.setProperty('--focus-size',Math.min(140,bounds.width*.27)+'px');
 focus.hidden=false;
}
function scheduleStarterFocus(target){
 const firstMatchPending=state.goals.every(goal=>!state.collected[goal.type]);
 const type=state.level===1&&state.status==='playing'&&firstMatchPending&&state.tray.length?target?.type:null;
 const key=type==null?'':type+'/'+state.tray.length;
 if(starterFocusKey===key)return;
 clearTimeout(starterFocusTimer);
 $('starter-focus').hidden=true;
 starterFocusKey=key;
 starterFocusType=type;
 if(key)starterFocusTimer=setTimeout(()=>{
  if(state.status==='playing'&&state.level===1&&!document.hidden)placeStarterFocus();
 },900);
}

function updateStarterGuide(){
 const guide=$('starter-guide');
 guide.hidden=state.level!==1||state.status!=='playing';
 if(guide.hidden){scheduleStarterFocus(null);return;}
 const remaining=state.goals.filter(goal=>settledGoalRemaining(state,goal.type)>0);
 const counts=new Map();
 for(const item of state.tray)counts.set(item.type,(counts.get(item.type)??0)+1);
 const pair=state.tray.findLast(item=>counts.get(item.type)===2);
 const target=pair??state.tray.at(-1)??(remaining.length===1?remaining[0]:null);
 scheduleStarterFocus(target);
 let text='找出桌上 3 件一样的物品';
 if(target){
  const unit={4:'只',6:'颗',7:'把'}[target.type]??'个';
  text=`再找 ${3-(counts.get(target.type)??0)} ${unit}${boardItemName(target.type)}`;
 }else if(remaining.length===state.goals.length-1){
  const done=state.goals.find(goal=>settledGoalRemaining(state,goal.type)===0);
  text=boardItemName(done.type)+'收齐了，还剩 '+remaining.length+' 种';
 }
 if(guide.textContent!==text)guide.textContent=text;
}

let servingRows=[];
for(const [i,button] of Array.from($('order-rows').children).entries()){
 button.onclick=()=>{
  if(state.status!=='playing'||!servingRows[i])return;
  starArmed=false;select(servingRows[i][0]);
 };
}
function updateCounter(){
 const food=state.config.layout?.breakfast,panel=$('breakfast');
 panel.hidden=!food;
 servingRows=[];
 if(!food){$('order-rows').hidden=true;return;}
 const orders=state.collected[food[0]];
 panel.querySelector('b').textContent='出餐 '+orders+'/3';
 const {heads,partners}=breakfastBoard(state);
 servingRows=counterRows.map(([a,b])=>heads[a]&&partners.has(heads[a].id)?[heads[a].id,heads[b].id]:null);
 const rowNames=['上排','中排','下排'];
 const ready=rowNames.filter((_,i)=>servingRows[i]);
 const caption=panel.querySelector('span');
 let instruction='清开堆顶，让同排露出咖啡和甜甜圈';
 if(orders===3)instruction='早餐已出齐，收完剩余目标';
 else if(ready.length)instruction=ready.join('、')+'可出餐，点早餐或出餐牌';
 else {
  for(const [i,[a,b]] of counterRows.entries()){
   const foodOnLeft=food.includes(heads[a]?.type),foodOnRight=food.includes(heads[b]?.type);
   if(!heads[a]||!heads[b]||foodOnLeft===foodOnRight)continue;
   const row=rowNames[i];
   instruction=row+'已有'+boardItemName(heads[foodOnLeft?a:b].type)+'，清开'+(foodOnLeft?'右':'左')+'堆';
   break;
  }
 }
 if(caption.textContent!==instruction)caption.textContent=instruction;
 $('order-rows').hidden=state.status!=='playing';
 Array.from($('order-rows').children).forEach((label,i)=>label.hidden=!servingRows[i]);
 positionOrders();
}
function positionOrders(){
 if(!servingRows.length||$('order-rows').hidden)return;
 const rect=canvas.getBoundingClientRect();
 servingRows.forEach((ids,i)=>{
  if(!ids)return;
  const a=groups.get(ids[0]),b=groups.get(ids[1]);if(!a||!b)return;
  const l=boardPoint(a.position),r=boardPoint(b.position),label=$('order-rows').children[i];
  label.style.left=((l.x+r.x)/2-rect.left)+'px';label.style.top=((l.y+r.y)/2-rect.top)+'px';
 });
}
const servingLid=document.createElement('button');
servingLid.id='serving-lid';
servingLid.type='button';
servingLid.hidden=true;
servingLid.setAttribute('aria-label','查看餐罩下物件的取法');
servingLid.onclick=()=>{
 if(state.status!=='playing'||coveredHead===null)return;
 toast(servingLid.getAttribute('aria-label'),'先消一组\n移开餐罩');
};
$('playfield').append(servingLid);
const nextStation=document.createElement('span');
nextStation.id='next-station';
nextStation.textContent='下次盖这里';
nextStation.hidden=true;
$('playfield').append(nextStation);
let coveredHead=null,nextHead=null;
function positionLid(){
 const next=groups.get(nextHead);
 nextStation.hidden=!next;
 if(next){const pt=boardPoint(next.position),r=$('playfield').getBoundingClientRect();nextStation.style.left=(pt.x-r.left)+'px';nextStation.style.top=(pt.y-r.top)+'px';}
 const item=groups.get(coveredHead);
 if(!item||coveredHead===null){servingLid.hidden=true;return;}
 const {x,y}=boardPoint(item.position),box=$('playfield').getBoundingClientRect();
 servingLid.style.left=(x-box.left)+'px';
 servingLid.style.top=(y-box.top)+'px';
 servingLid.hidden=false;
}
const musicDesk=duetView($('duet-score'),boardItemIcon);
function voiceFeedback(type,phrase){
 if(phrase)musicDesk.play(phrase);
 if(!sound)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();
  (phrase??[type]).forEach((note,i)=>drumBeat(audio,note===state.config.layout.duet[0],audio.currentTime+i*.15));
 }catch{}
}
function updateFlipRack(){
 const panel=$('flip-rack'),layout=state.config.layout;
 panel.hidden=!layout?.flipRack;
 $('rack-divider').hidden=panel.hidden;
 if(panel.hidden)return;
 if(layout.restack){updateBorrowPanel(panel,layout);return;}
 panel.setAttribute('aria-label','翻面玩具架');
 const hint=state.rackSide===null?'看底层预览，选一侧翻面。整局只翻一次。':(state.rackSide===0?'左架':'右架')+'已翻，原先藏在底部的物件到了上面。';
 panel.firstElementChild.textContent=hint;
 const fans=stackOrder(layout,shuffleCount,false,state.rackSide),pieces=new Map(state.items.map(item=>[item.id,item]));
 const sideHeads=[[],[]],turnable=[false,false];
 const shortNames={'游戏手柄':'手柄','掌上游戏机':'掌机','玩具卡车':'卡车','玩具士兵':'士兵','蓝色电视':'电视','玉米罐头':'玉米罐','番茄罐头':'番茄罐','青柠罐头':'青柠罐','玉米卷饼':'卷饼'};
 for(const [lane,fan] of fans.entries()){
  const stock=fan.filter(id=>pieces.has(id));
  if(stock.length>1){
   turnable[lane%2]=true;
   sideHeads[lane%2].push(pieces.get(stock[0]).type);
  }
 }
 for(const [side,button] of Array.from(panel.lastElementChild.children).entries()){
  const sideName=side===0?'左架':'右架',label=button.firstElementChild,images=button.lastElementChild;
  button.disabled=state.rackSide!==null||!turnable[side];
  button.dataset.turned=String(state.rackSide===side);
  label.textContent=state.rackSide===side?sideName+'已翻':state.rackSide===null?'翻'+sideName:sideName+'保持原样';
  const types=state.rackSide===null?sideHeads[side]:[];
  const key=types.join(',');
  if(images.dataset.types!==key){
   images.dataset.types=key;
   images.replaceChildren(...types.map(type=>{
    const entry=document.createElement('span'),img=new Image();
    updateItemImage(img,type);
    img.alt=boardItemName(type);
    const name=document.createElement('small');name.textContent=shortNames[img.alt]??img.alt;
    entry.append(img,name);return entry;
   }));
  }
  button.setAttribute('aria-label',types.length?label.textContent+'，底层有'+types.map(boardItemName).join('、'):label.textContent);
 }
}
function updateBorrowPanel(panel,layout){
 panel.setAttribute('aria-label','玩具借位');
 const choice=state.rackSide,unused=choice===null;
 const available=unused&&state.items.length===layout.fans.flat().length&&shuffleCount===0;
 panel.firstElementChild.textContent=available?'选一侧，把上排堆顶移到同侧中排。':unused?'直接收集，本局已跳过借位。':'借位完成，优先看看刚露出的玩具。';
 for(const [side,button] of Array.from(panel.lastElementChild.children).entries()){
  const label=button.firstElementChild,preview=button.lastElementChild;
  const direction=side===0?'左侧':'右侧';
  button.dataset.turned=String(choice===side);
  button.disabled=!available;
  label.textContent=available?direction+'借位':choice===side?direction+'已借位':direction;
  const next=available?groups.get(layout.fans[side].at(-2))?.userData.type:undefined;
  const key=next===undefined?'':String(next);
  if(preview.dataset.types!==key){
   preview.dataset.types=key;
   preview.replaceChildren();
   if(next!==undefined){
    const entry=document.createElement('span'),img=new Image(),text=document.createElement('small');
    updateItemImage(img,next);img.alt=boardItemName(next);text.textContent='露出'+img.alt;
    entry.append(img,text);preview.append(entry);
   }
  }
  button.setAttribute('aria-label',label.textContent+(next===undefined?'':'，露出'+boardItemName(next)));
 }
}
for(const [side,button] of Array.from($('flip-rack').lastElementChild.children).entries()){
 button.onclick=()=>{
  if(!turnRack(state,side))return;
  cancelFlights();
  starArmed=false;
  layout();pileInstances.rebuild(groups.values());renderDirty=true;
  if(!reduceMotion.matches)$('rack-divider').children[side].animate([
   {opacity:0,transform:'scaleX(.86)'},{opacity:1,offset:.38,transform:'scaleX(1)'},
   {opacity:0,transform:'scaleX(1)'},
  ],{duration:540,easing:'ease-out'});
  beep(true);
  if(state.config.layout.restack)toast('堆顶已借位，看看刚露出的玩具','堆顶已借位');
  else toast('玩具架已翻面，看看原来的底层','玩具架已翻');
  update();
  saveRound();
 };
}
function updateTeaQueue(){
 const panel=$('tea-queue'),orders=state.config.layout?.teaQueue;
 panel.hidden=!orders;
 if(!orders){panel.lastElementChild.replaceChildren();return;}
 const cards=panel.lastElementChild;
 if(!cards.children.length){
  for(const type of orders){
   const card=document.createElement('li');
   const image=new Image();updateItemImage(image,type);
   image.alt='';
   const title=document.createElement('strong');title.textContent=boardItemName(type);
   card.append(image,title,document.createElement('b'));cards.append(card);
  }
 }
 const issued=new Map();let next=true;
 for(const [index,type] of orders.entries()){
  const previous=issued.get(type)??0;
  issued.set(type,previous+3);
  const card=cards.children[index],delivered=state.collected[type]>=previous+3;
  const status=delivered?'done':next?'active':'waiting';
  if(!delivered)next=false;
  const count=delivered?3:state.collected[type]<previous?0:Math.min(2,state.tray.filter(piece=>piece.type===type).length);
  card.dataset.status=status;
  card.lastElementChild.textContent=delivered?'已上桌':status==='active'?count+'/3':count?'已留 '+count:'待上桌';
  if(status==='active')card.setAttribute('aria-current','step');else card.removeAttribute('aria-current');
 }
}
function updateToastOrders(){
 const menu=$('toast-orders'),active=Boolean(state.config.layout?.toastOrders);
 menu.hidden=!active;
 if(!active){menu.replaceChildren();return;}
 if(!menu.children.length){
  for(const recipe of toastRecipes){
   const card=document.createElement('div');card.className='toast-ticket';card.dataset.recipe=recipe.key;
   const label=document.createElement('strong');label.textContent=recipe.name;
   const count=document.createElement('b'),parts=document.createElement('div');parts.className='toast-parts';
   for(const [index,type] of recipe.types.entries()){
    if(index){const plus=document.createElement('span');plus.textContent='+';plus.setAttribute('aria-hidden','true');parts.append(plus);}
    const icon=new Image();updateItemImage(icon,type);parts.append(icon);
   }
   card.append(label,count,parts);menu.append(card);
  }
  const remainder=document.createElement('div');remainder.className='toast-stool';
  const stool=new Image();updateItemImage(stool,32);
  remainder.append(stool,document.createElement('b'));menu.append(remainder);
 }
 for(const [index,recipe] of toastRecipes.entries()){
  const card=menu.children[index],count=toastServings(recipe,state.collected);
  const arrived=Number(card.dataset.served??0)<count;
  card.dataset.served=count;card.children[1].textContent=count+'/2';
  for(const [i,type] of recipe.types.entries()){
   card.lastElementChild.children[2*i].classList.toggle('toast-held',count===2||state.tray.some(item=>item.type===type));
  }
  if(arrived&&!reduceMotion.matches)card.animate([
   {transform:'scale(1)',boxShadow:'0 0 0 1px #f8e6a7'},
   {transform:'scale(1.04)',boxShadow:'0 0 0 4px #eba92f88'},
   {transform:'scale(1)',boxShadow:'0 0 0 0 #eba92f00'},
  ],{duration:500,easing:'ease-out'});
 }
 const stool=settledGoalRemaining(state,32);
 menu.lastElementChild.lastElementChild.textContent=stool?'×'+stool:'✓';
}

function updateBalanceShelf(){
 const panel=$('balance-shelf'),orders=$('shelf-orders');
 const quotas=state.config.layout?.balanceShelf;
 panel.hidden=orders.hidden=!quotas;
 if(!quotas){orders.replaceChildren();return;}
 for(const [index,{type}] of state.goals.filter(goal=>quotas[goal.type]).entries()){
  const quota=quotas[type];
  let ticket=orders.children[index];
  if(!ticket){
   ticket=document.createElement('div');
   ticket.className='shelf-ticket';
   const icon=new Image();icon.alt='';icon.src=boardItemIcon(type);
   ticket.append(icon,document.createElement('span'));
   orders.append(ticket);
  }
  const remaining=settledGoalRemaining(state,type);
  const held=shelfProgress(state,type);
  const orderName=boardItemName(type);
  const description=remaining===0?orderName+'已送齐':`左 ${held[0]}/${quota[0]}　右 ${held[1]}/${quota[1]}`;
  ticket.classList.toggle('filled',remaining===0);
  ticket.setAttribute('aria-label',orderName+' '+description);
  if(ticket.lastElementChild.textContent!==description)ticket.lastElementChild.textContent=description;
 }
}

function update(){
 musicDesk.refresh(state);
 const cover=state.config.layout?.carousel?coveredBoard(state):null;
 coveredHead=cover?.head??null;nextHead=cover?.nextHead??null;
 if(nextHead===null)nextStation.hidden=true;
 if(coveredHead===null)servingLid.hidden=true;
 else {
  const item=state.items.find(item=>item.id===coveredHead);
  servingLid.setAttribute('aria-label',boardItemName(item.type)+'在餐罩下，先在其他盘凑齐一组');
 }
 const balloons=state.config.layout?.balloons,windPanel=$('wind-counter');
 windPanel.hidden=!balloons;
 if(balloons){
  const types=state.tray.map(i=>i.type),open=hasAnchorPair(balloons,types);
  const remaining=state.items.filter(item=>balloons.includes(item.type));
  let heading='气球系住',caption='槽里放两个相同的普通物件';
  if(!remaining.length){
   heading='气球已取完';caption='继续收齐剩余目标';
  }else if(open){
   const heads=availableHeads(state);
   const exposed=remaining.some(item=>heads===null||heads.has(item.id));
   const pair=types.find(type=>!balloons.includes(type)&&types.indexOf(type)!==types.lastIndexOf(type));
   heading=exposed?'气球可取':'气球已解开';
   caption='留住'+boardItemName(pair)+'对子，'+(exposed?'点堆顶气球':'先清开堆顶');
  }
  windPanel.dataset.open=String(open&&remaining.length>0);
  const title=windPanel.querySelector('b'),detail=windPanel.querySelector('span');
  if(title.textContent!==heading)title.textContent=heading;
  if(detail.textContent!==caption)detail.textContent=caption;
 }
 updateCounter();
 renderDirty=true;
 const tape=state.config.layout?.tapeTrigger,tapePanel=$('cassette');
 tapePanel.hidden=tape===undefined;
 if(tape!==undefined){
  const flipped=tapeFlipped(state.config.layout,state.collected);
  const side=flipped?'B':'A';
  tapePanel.dataset.side=side;
  const label=side+' 面',caption=flipped?'从原堆底取物':'沙锤 '+state.tray.filter(item=>item.type===tape).length+'/3 · 收齐翻面';
  if(tapePanel.firstElementChild.textContent!==label)tapePanel.firstElementChild.textContent=label;
  if(tapePanel.lastElementChild.textContent!==caption)tapePanel.lastElementChild.textContent=caption;
 }
 const relay=Boolean(state.config.layout?.stageRelay),panel=$('relay-stages');
 panel.hidden=!relay;
 if(relay){
  const stage=stageForState(state);
  for(const [i,side] of Array.from(panel.children).entries()){
   const caption=(i===0?'灯台':'鼓台')+(i===stage?' · 可取':' · 候场');
   side.classList.toggle('active',i===stage);
   if(side.firstChild.textContent!==caption)side.firstChild.textContent=caption;
  }
 }
 const seals=state.config.layout?.parcels;
 $('level').textContent=state.config.layout?.parcelMode==='picnic'
  ?'第100关 · 野餐盒 '+seals.filter(p=>state.collected[p.type]>=3).length+'/3':state.config.layout?.breakfast?'第500关 · 街角早餐铺':state.config.layout?.duet?'第900关 · 鼓沙合奏':state.config.layout?.carousel?'第800关 · 旋转餐罩':state.config.layout?.balloons?'第700关 · 气球游园会':state.config.layout?.shelfKeys?'第600关 · 礼物包装台':tape!==undefined?'第400关 · 双面录音带':state.config.layout?.ballKit?'三球全能赛 · '+state.collected[state.goals[0].type]+'/3 分':relay?'第200关 · 庙会换台':`第${state.level}关`;
 if(state.config.layout?.juiceStand?.counterDesign){
  const levelNumber=document.createElement('small');
  levelNumber.textContent='第 '+state.level+' 关';
  const title=document.createElement('span');
  title.textContent='鲜榨果汁摊';
  $('level').replaceChildren(levelNumber,title);
 }else if(state.config.layout?.juiceStand)$('level').textContent='第569关 · 鲜榨果汁摊';
 if(state.config.layout?.stallGates)$('level').textContent='第'+state.level+'关 · '+state.config.title;
 if(state.config.layout?.stocktake)$('level').textContent='第1300关 · 双路理货';
 if(state.config.layout?.flipRack)$('level').textContent='第'+state.level+'关 · '+state.config.title;
 if(state.config.layout?.teaQueue)$('level').textContent='第1600关 · 茶点接单';
 if(state.config.layout?.toastOrders)$('level').textContent='第1500关 · 双色吐司铺';
 if(state.config.layout?.balanceShelf)$('level').textContent='第1400关 · 双仓配货';
 $('game').classList.toggle('super-hard',state.level===719&&!state.config.introSequence);
 $('game').classList.toggle('vinyl-lesson',Boolean(state.config.vinyl));
 $('game').classList.toggle('starter-scene',state.level===1);
 updateTimer();
 if(!juiceBell.busy){updateGoals();updateTray();}
 updateStarterGuide();
 updateBalanceShelf();
 updateToastOrders();
 updateTeaQueue();
 updateFlipRack();
 stalls.update(state);
 stalls.position(state,groups,shuffleCount);
 marketBaskets.refresh(state,groups);
 juiceStand.refresh(state,groups);
 juiceBell.refresh(state);
 parcels.refresh(state);
 parcels.position(state,groups);
 $('capacity').textContent=`收纳槽 ${state.tray.length} / ${shelfCapacity(state.config.layout?.shelfKeys,state.collected,state.config.capacity)}`;
 for(const [key,unlock] of Object.entries({hint:3,undo:5,shuffle:7,freeze:9})){
  const button=$(key), locked=state.level<unlock;
  const remaining=state.uses[key];
  const undoUnavailable=key==='undo'&&!state.last;
  let detail=locked?`第 ${unlock} 关开启`:`剩余 ${remaining} 次`;
  if(key==='undo'&&!locked&&remaining>0){
   detail+=undoUnavailable?'，暂无可撤回的物件':'，放回'+boardItemName(state.last.type);
  }
  button.querySelector('small').textContent=locked?'':remaining;
  button.disabled=locked||remaining===0||undoUnavailable;
  button.classList.toggle('locked',locked);
  button.title=detail;
  button.setAttribute('aria-label',`${button.querySelector('.booster-name').textContent}，${detail}`);
 }
 $('source-link').href=state.config.source;
 $('source-link').textContent=usesMarketStyle(state.level)?'查看玩法参考 ↗':'查看本关配置来源 ↗';
 $('level-quality').textContent=state.config.referenceOnly?'亮釉立体盘面 · 录像目标数量':usesPileLayout()?state.config.accuracy:usesMarketStyle(state.level)?state.config.title:'盘面数量与布局仍在校准';
}
const compactHud=matchMedia('(orientation:portrait) and (max-width:420px), (orientation:portrait) and (max-width:760px) and (min-height:700px)');
const boardFeedback=$('board-feedback');
const comboNotice=$('combo');
comboNotice.addEventListener('animationend',()=>comboNotice.classList.remove('show'));
let currentNotice=null;
function placeNotice(){
 if(!currentNotice)return;
 const notice=$('toast');
 if(compactHud.matches&&currentNotice.compact){
  const hud=document.querySelector('.game-hud');
  if(notice.parentElement!==hud)hud.append(notice);
  notice.textContent=currentNotice.compact;
 }else{
  if(notice.parentElement!==boardFeedback)boardFeedback.prepend(notice);
  notice.textContent=currentNotice.text;
 }
}
compactHud.addEventListener('change',placeNotice);
function toast(text,compact,pointedId,covered=false){
 if(currentNotice?.covered)parcels.clearCoveredGuide();
 currentNotice={text,compact,pointedId,covered};
 placeNotice();
 $('toast').classList.add('visible');
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{
  $('toast').classList.remove('visible');
  if(covered)currentNotice=null;
 },covered ? coveredPickGuideMs : pointedId===undefined ? 2600 : 1050);
}
function beep(match=false){if(!sound)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();[0,...(match?[.09,.18]:[])].forEach((delay,i)=>{const o=audio.createOscillator(),gain=audio.createGain();o.type='sine';o.frequency.value=(match?660:440)*[1,1.25,1.5][i];gain.gain.setValueAtTime(.07,audio.currentTime+delay);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+delay+.18);o.connect(gain);gain.connect(audio.destination);o.start(audio.currentTime+delay);o.stop(audio.currentTime+delay+.19);});}catch{}}
let juiceVoice=null,juiceNoise=null;
function pressSound(flow,recipe,volume){
 // The tiny tail below this threshold is also invisible at the spout.
 if(!sound||flow<=.025){
  if(juiceVoice){
   const {source,gain}=juiceVoice,now=audio.currentTime;
   gain.gain.setTargetAtTime(0,now,.012);
   source.stop(now+.07);
   juiceVoice=null;
  }
  return;
 }
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  const now=audio.currentTime;
  if(!juiceVoice){
   audio.resume().catch(()=>{});
   if(!juiceNoise){
    juiceNoise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
    const samples=juiceNoise.getChannelData(0);
    for(let i=0;i<samples.length;i++){
     const t=i/samples.length;
     const ripple=.72+.18*Math.sin(t*2*Math.PI*13)+.10*Math.sin(t*2*Math.PI*21);
     samples[i]=(Math.random()*2-1)*ripple;
    }
   }
   const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
   source.buffer=juiceNoise;source.loop=true;
   filter.type='bandpass';filter.Q.value=.68;gain.gain.value=0;
   source.connect(filter);filter.connect(gain);gain.connect(audio.destination);
   source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};
   source.start(now);juiceVoice={source,filter,gain};
  }
  // Thick berry pulp pulses more slowly. As the air space shrinks,
  // the resonant band rises while the stream still follows the lever.
  const berry=recipe.type===6;
  const frequency=berry ? 390+flow*450+volume*250 : 830+flow*820+volume*420;
  juiceVoice.source.playbackRate.setTargetAtTime(berry ? .49 : 1.15,now,.04);
  juiceVoice.filter.frequency.setTargetAtTime(frequency,now,.035);
  juiceVoice.gain.gain.setTargetAtTime(.19*Math.sqrt(flow),now,.025);
 }catch{}
}
function cupLandingSound(){
 if(!sound||!audio||audio.state!=='running')return;
 const now=audio.currentTime;
 for(const [frequency,amplitude,duration] of [[760,.048,.08],[1870,.023,.19]]){
  const tone=audio.createOscillator(),gain=audio.createGain();
  tone.frequency.value=frequency;
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(amplitude,now+.005);
  gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  tone.connect(gain);gain.connect(audio.destination);
  tone.onended=()=>{tone.disconnect();gain.disconnect();};
  tone.start(now);tone.stop(now+duration);
 }
}
function bellTone(step){
 if(!sound)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  audio.resume();
  const start=audio.currentTime,fundamental=740*[1,1.25,1.5][step];
  for(const [partial,volume,decay] of [[1,.085,.53],[2.55,.035,.29],[4.1,.016,.12]]){
   const oscillator=audio.createOscillator(),gain=audio.createGain();
   oscillator.frequency.value=fundamental*partial;
   gain.gain.setValueAtTime(.001,start);
   gain.gain.exponentialRampToValueAtTime(volume,start+.009);
   gain.gain.exponentialRampToValueAtTime(.001,start+decay);
   oscillator.connect(gain);gain.connect(audio.destination);
   oscillator.start(start);oscillator.stop(start+decay+.01);
  }
 }catch{}
}
function settleFlight(id,flight){
 flight.element.remove();
 if(flights.get(id)!==flight)return;
 flights.delete(id);
 flight.onLand?.();
}

function cancelFlights(){
 trayMatches.clear();
 for(const [id,flight] of flights){
  flight.animation.cancel();
  settleFlight(id,flight);
 }
}

function boardPoint(position){
 const point=position.clone().project(camera);
 const rect=canvas.getBoundingClientRect();
 return {x:rect.left+(point.x+1)*rect.width/2,y:rect.top+(1-point.y)*rect.height/2};
}

// Centre the guide on an actual touch target for hollow and concave models.
function guidePickPoint(group){
 const board=canvas.getBoundingClientRect();
 if(!board.width||!board.height)return null;
 const point=visiblePickPoint(group,pickableGroups(),board,guideRay,usesLimeReference());
 return point&&{x:Math.round(board.left+(point.x+1)*board.width/2),y:Math.round(board.top+(1-point.y)*board.height/2)};
}

function flyItem(item,start,end,size,endScale,onLand,className=''){
 const dx=end.x-start.x,dy=end.y-start.y;
 const element=new Image(size,size);
 element.className=className?'tray-flight '+className:'tray-flight';
 element.setAttribute('aria-hidden','true');
 element.alt='';
 element.src=boardItemIcon(item.type);
 element.style.left=start.x-size/2+'px';
 element.style.top=start.y-size/2+'px';
 $('game').append(element);
 const animation=element.animate([
  {transform:'translate(0,0) scale(1.05)',opacity:.93},
  {transform:`translate(${dx*.48}px,${dy*.44-18}px) scale(1.12)`,offset:.48},
  {transform:`translate(${dx}px,${dy}px) scale(${endScale})`,opacity:1},
 ],{duration:240,easing:'cubic-bezier(.17,.65,.37,1)',fill:'forwards'});
 const flight={element,animation,onLand};
 flights.set(item.id,flight);
 return animation.finished.catch(()=>{}).then(()=>settleFlight(item.id,flight));
}

function removeToTray(item,index,destination=traySlots[index]){
 const group=groups.get(item.id);
 const start=boardPoint(group.position);
 groups.delete(item.id);
 disposeGroup(group);
 if(reduceMotion.matches||document.hidden)return Promise.resolve();
 const slot=destination.getBoundingClientRect();
 const end={x:slot.left+slot.width/2,y:slot.top+slot.height/2};
 const size=Math.min(58,Math.max(32,slot.width*1.15));
 return flyItem(item,start,end,size,Math.min(slot.width,slot.height)/size,
  ()=>trayIcons.get(item.id)?.classList.remove('in-transit'));
}

let stallReceipt=null;
function finishAction(feedback){
 update();
 if(state.status==='playing'){
  saveRound();
  return;
 }
 const ownsSave=clearRound();
 const firstClear=state.status==='won'&&!progress.completed.includes(level);
 if(state.status==='won'){
  stallReceipt=marketStallReceipt(state,boardItemIcon,gameStorage,studyPrefix);
  markCompleted(level);
  progress.current=nextLevelId(level)??level;
  progress.variant=undefined;
  if(ownsSave){
   saveProgress();
   updateLevelAddress(progress.current,progress.variant);
  }
 }
 const round=state;
 pendingResult=round;
 feedback.then(()=>{
  if(state!==round||pendingResult!==round)return;
  pendingResult=null;
  showResult(firstClear);
 });
}

function pickableGroups(){const heads=availableHeads(state);return [...groups.values()].filter(group=>!group.userData.returning&&(!heads||heads.has(group.userData.id)));}
function hitBoardGroup(raycaster,selectable,allowAssist=true){
 const hits=raycaster.intersectObjects(selectable,true);
 const hit=hits.find(({object})=>!object.userData.pickAssist)??(allowAssist?hits[0]:null);
 if(!hit)return null;
 let root=hit.object;
 while(root.parent!==scene)root=root.parent;
 return root;
}


let starArmed=false;
const starButton=document.createElement('button');
starButton.className='chain-star';
starButton.style.cssText='left:8px;bottom:6px;top:auto;transform:none';
starButton.hidden=true;$('playfield').append(starButton);
starButton.onclick=()=>{starArmed=!starArmed;if(state.config.layout?.juiceStand)setBoardTools(false);syncChainButtons();};
function explainUnavailableGroup(){
 const layout=state.config.layout;
 if(layout?.stageRelay){
  const stage=stageForState(state)===0?'灯台':'鼓台';
  toast('当前台凑不齐目标，先在'+stage+'消一组换台',stage+'先消一组\n再换台');
 }else if(layout?.carousel){
  toast('目标还在餐罩下，先在罩外消一组移开餐罩','罩外先消一组\n移开餐罩');
 }else if(layout?.parcels){
  toast('当前凑不齐一组，先收封签上的物件开包','先收封签物件\n打开包裹');
 }else{
  toast('当前凑不齐一组，先拿露出的物件','先拿堆顶\n再试道具');
 }
}
function syncChainButtons(){
 const home=state.config.layout?.juiceStand?$('board-tools'):$('playfield');
 if(starButton.parentElement!==home)home.append(starButton);
 starButton.hidden=!state.config.boosters.star||state.status!=='playing';
 starButton.setAttribute('aria-pressed',String(starArmed));
 if(starButton.hidden)return;
 const charge=state.config.layout.starAfter??2;
 const progress=Math.min(charge,resolvedSets(state));
 starButton.disabled=!state.uses.star||progress<charge;
 const caption=!state.uses.star?'★ 已用':progress<charge?'★ 连消 '+progress+'/'+charge:starArmed?'选择要连消的堆顶':'★ 连消一次';
 if(starButton.textContent!==caption)starButton.textContent=caption;
}
let shownUndoLesson=false;
function select(id){
 if(juiceStand.covers(id))return;
 if(state.config.layout?.teaQueue){
  const item=state.items.find(piece=>piece.id===id);
  if(item&&blockedTeaPick(state,item)){
   const order=boardItemName(currentTeaOrder(state.config.layout.teaQueue,state.collected));
   toast('先给当前客人上'+order+'，后单可以先留两件','先上'+order,id);
   return;
  }
 }
 if(state.config.layout?.balanceShelf){
  const item=state.items.find(piece=>piece.id===id);
  const filled=item?fullShelfSide(state,item):null;
  if(filled!==null){
   const missing=filled===0?'右仓':'左仓',name=boardItemName(item.type);
   toast('这边够了，去'+missing+'取'+name,'去'+missing+'找同款');
   return;
  }
 }
 if(state.config.layout?.chainStacks&&starArmed){
  const result=clearStarStack(state,id);
  if(!result){
   const preview=structuredClone(state);
   const target=pickableGroups().find(group=>clearStarStack(preview,group.userData.id));
   if(target){
    const {id,type}=target.userData;
    parcels.pointTo(id);
    parcels.position(state,groups);
    toast('点圈里的'+boardItemName(type)+'，可以收齐一组','点圈里的'+boardItemName(type)+'\n可用连消',id);
   }else{
    starArmed=false;
    syncChainButtons();
    explainUnavailableGroup();
   }
   return;
  }
  starArmed=false;
  const feedback=Promise.all(result.fromBoard.map((item,i)=>removeToTray(item,i,result.served?$('breakfast').firstElementChild:traySlots[i])));
  layout();pileInstances.rebuild(groups.values());syncChainButtons();
  if(result.phrase)voiceFeedback(result.type,result.phrase);else beep(true);toast(result.toastOrder?result.toastOrder+'上桌！':result.phrase?'三拍合奏！':result.served?'早餐已送出！':result.kitScored?'三球配齐，得一分！':'连消！收齐三个'+boardItemName(result.type));finishAction(feedback);return;
 }
 const priorTray=state.tray.slice();
 const slot=priorTray.length;
 const result=pick(state,id);
 if(!result)return;
 if(currentNotice?.covered||currentNotice?.pointedId===id){
  if(currentNotice.covered)parcels.clearCoveredGuide();
  clearTimeout(toastTimer);
  currentNotice=null;
  $('toast').classList.remove('visible');
  $('toast').textContent='';
 }
 if(state.level===5&&!marketStudy&&!shownUndoLesson&&state.status==='playing'&&state.last&&state.uses.undo>0){
  shownUndoLesson=true;
  const name=boardItemName(state.last.type);
  toast('点撤回，可以放回刚拿起的'+name,(name.length<=3?name:'物件')+'已入槽\n可点撤回');
 }
 const voices=state.config.layout?.duet;
 if(!result.matched&&voices?.includes(result.item.type)&&state.tray.filter(i=>i.type===result.item.type).length===3){
  toast(result.item.type===voices[0]?'鼓手齐了，取一只沙锤加入合奏':'沙锤齐了，取一只拨浪鼓加入合奏');
 }
 const deliveredBasket=result.matched&&state.config.layout?.market?.baskets.some(b=>b.type===result.item.type&&state.collected[b.type]===3);
 const stand=state.config.layout?.juiceStand;
 const pressedFruit=result.matched&&stand&&stand.trays.some(t=>result.item.type===(recipes[t.recipe]?.type??stand.orangeType));
 if(pressedFruit)$('combo').classList.remove('show');
 if(deliveredBasket){
  observeFirstOrder('manual',result.item.type);
  $('combo').classList.remove('show');
 }else if(state.status==='lost')observeFirstOrder('lost');
 const teaDelivery=result.matched&&state.config.layout?.teaQueue?.includes(result.item.type);
 const teaCard=teaDelivery?$('tea-queue').querySelector('[aria-current="step"]'):null;
 if(teaDelivery){
  const next=currentTeaOrder(state.config.layout.teaQueue,state.collected);
  const delivered=boardItemName(result.item.type)+'已上桌';
  toast(next===undefined?delivered:delivered+'，接着收'+boardItemName(next),next===undefined?'四单上桌':'接着收'+boardItemName(next));
 }
 const arrival=result.served?Promise.all(result.fromBoard.map(i=>removeToTray(i,0,$('breakfast').firstElementChild))):removeToTray(result.item,slot);
 const simpleMatch=!result.phrase&&result.matched&&!result.served&&!result.kitScored&&!deliveredBasket&&!pressedFruit
   &&result.item.type!==state.config.layout?.tapeTrigger&&!reduceMotion.matches&&!document.hidden;
 let trio=null;
 if(simpleMatch){
  const members=priorTray.flatMap((item,index)=>(result.toastMembers?result.toastMembers.includes(item):item.type===result.item.type)?[{id:item.id,index,...(result.toastOrder?{icon:boardItemIcon(item.type)}:{})}]:[]);
  members.push({id:result.item.id,index:slot,...(result.toastOrder?{icon:boardItemIcon(result.item.type)}:{})});
  const recipe=result.toastOrder&&toastRecipes.find(recipe=>recipe.name===result.toastOrder);
  const plated=recipe?$('toast-orders').querySelector('[data-recipe="'+recipe.key+'"]'):null;
  if(members.length===3)trio=trayMatches.play(members,traySlots,flights,boardItemIcon(recipe?35:result.item.type),true,plated??teaCard);
 }
 layout();
 pileInstances.rebuild(groups.values());
 if(state.config.layout?.duet?.includes(result.item.type))voiceFeedback(result.item.type,result.phrase);else beep();
 const round=state;
 const feedback=result.matched?arrival.then(()=>{
  if(state!==round)return;
  if(!result.phrase)beep(true);
  combo=performance.now()-lastMatch<5000?combo+1:1;
  lastMatch=performance.now();
  if(deliveredBasket||pressedFruit)return;
  if(round.level!==1){
   $('combo').textContent=teaDelivery?boardItemName(result.item.type)+'上桌！':result.toastOrder?result.toastOrder+'上桌！':result.phrase?(result.phrase[0]===state.config.layout.duet[0]?'咚 · 咚 · 沙':'沙 · 沙 · 咚'):result.served?'早餐出单！':result.item.type===round.config.layout?.tapeTrigger?'翻到 B 面！':result.kitScored?'三球配齐，得一分！':combo>1?`${combo} 连消！`:'三个一组！';
   $('combo').classList.remove('show');
   void $('combo').offsetWidth;
   $('combo').classList.add('show');
  }
  if(trio)return trio;
  if(!result.served&&!reduceMotion.matches&&!document.hidden){
   const animation=traySlots[slot].animate([
    {boxShadow:'inset 0 0 0 2px #fff4b3, 0 0 10px #f6e887'},
    {boxShadow:'inset 0 0 0 1px transparent, 0 0 0 transparent'},
   ],{duration:180,easing:'ease-out'});
   return animation.finished.catch(()=>{});
  }
 }):arrival;
 finishAction(feedback);
}
// Suppress the compatibility click when a touch opens the result dialog.
canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
const guideRay=new THREE.Raycaster();
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
const zoomFingers=new Map();
let press=null,pinch=null;
function worldAtScreenPoint(view,x,y){
 return {worldX:camera.left+(x-view.left)/view.width*(camera.right-camera.left),
  worldY:camera.top-(y-view.top)/view.height*(camera.top-camera.bottom)};
}
function pinchFrame(){
 const [a,b]=zoomFingers.values();
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.hypot(a.x-b.x,a.y-b.y)};
}
const gestureField=canvas.closest('#playfield');
gestureField.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch'||state.status!=='playing'||!canZoomBoard()||!$('board-tools').hidden)return;
 if(e.target!==canvas&&!e.target.closest('.sealed-parcel:not(.unwrapping)'))return;
 if(zoomFingers.size>=2)return;
 zoomFingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(zoomFingers.size<2)return;
 e.preventDefault();
 // A finger can start on a seal. Capture both touches only after a pinch begins.
 for(const id of zoomFingers.keys())canvas.setPointerCapture(id);
 press=null;
 const {x,y,span}=pinchFrame(),view=canvas.getBoundingClientRect();
 pinch={zoom:boardZoom,span:Math.max(1,span),...worldAtScreenPoint(view,x,y)};
},true);
for(const event of ['pointerup','pointercancel']){
 gestureField.addEventListener(event,e=>{
  if(e.target!==canvas)releaseZoomFinger(e.pointerId);
 },true);
}
canvas.addEventListener('pointerdown',e=>{
 if(state.status!=='playing'||e.button!==0||pinch)return;
 if(!$('board-tools').hidden){
  e.preventDefault();
  setBoardTools(false);
  return;
 }
 if(!e.isPrimary)return;
 e.preventDefault();
 canvas.setPointerCapture(e.pointerId);
 press={id:e.pointerId,x:e.clientX,y:e.clientY,pan:{...pan},dragged:false};
});
canvas.addEventListener('pointermove',e=>{
 if(state.status!=='playing')return;
 if(zoomFingers.has(e.pointerId)){
  zoomFingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch){
   const {x,y,span}=pinchFrame();
   changeZoom(pinch.zoom*span/pinch.span,{x,y,worldX:pinch.worldX,worldY:pinch.worldY});
   return;
  }
 }
 if(!press||press.id!==e.pointerId)return;
 const dx=e.clientX-press.x,dy=e.clientY-press.y;
 if(Math.hypot(dx,dy)>7)press.dragged=true;
 if(!press.dragged||boardZoom<=1)return;
 const view=canvas.getBoundingClientRect();
 pan.x=press.pan.x-dx/view.width*(camera.right-camera.left);
 pan.y=press.pan.y+dy/view.height*(camera.top-camera.bottom);
 fitCamera();
});
function releaseZoomFinger(pointerId){
 if(zoomFingers.delete(pointerId)&&pinch){pinch=null;return true;}
 return false;
}
// Exact surface hits win. In the open grid, also accept a finger near the slot centre.
function nearbyTouchTarget(event,rect,groups){
 if(!state.config.layout?.chainStacks&&(event.pointerType!=='touch'||!state.config.layout?.spreadTriples))return null;
 let nearest=null,distance=Infinity;
 for(const group of groups){
  const point=group.position.clone().project(camera);
  const dx=event.clientX-rect.left-(point.x+1)*rect.width/2;
  const dy=event.clientY-rect.top-(1-point.y)*rect.height/2;
  const d=dx*dx+dy*dy;
  if(Math.max(Math.abs(dx),Math.abs(dy))<=28 && d<distance){nearest=group;distance=d;}
 }
 return nearest;
}
// Keep exposed lower pieces distinct from empty tabletop when extending a tap target.
function boardSurfaces(){return [...groups.values()].filter(item=>!item.userData.returning&&item.scale.x>0);}
function chainSurface(raycaster,surfaces){
 if(!state.config.layout?.chainStacks)return null;
 return hitBoardGroup(raycaster,surfaces??boardSurfaces(),false);
}
canvas.addEventListener('pointerup',e=>{
 if(releaseZoomFinger(e.pointerId))return;
 if(!press||press.id!==e.pointerId)return;
 const start=press;
 press=null;
 if(start.dragged||Math.hypot(e.clientX-start.x,e.clientY-start.y)>7||state.status!=='playing')return;
 const rect=canvas.getBoundingClientRect(),candidates=pickableGroups();
 function aim(x,y){
  pointer.set((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2);
  ray.setFromCamera(pointer,camera);
 }
 function handleSurface(x,y){
  const surface=chainSurface(ray);
  // A covered item can sit in front of a selectable object in a neighbouring pile.
  // Only use the approximate pick surface in empty space.
  const group=surface??hitBoardGroup(ray,candidates);
  if(group&&(!surface||candidates.includes(group))){select(group.userData.id);return true;}
  if(coveredHead!==null&&(surface?surface.userData.id===coveredHead:hitBoardGroup(ray,[groups.get(coveredHead)]))){servingLid.click();return true;}
  const under=surface;
  if(under){
   const layout=state.config.layout;
   const fans=layout.restack?stackOrder(layout,shuffleCount,false,state.rackSide):layout.fans;
   const fan=fans.find(ids=>ids.includes(under.userData.id));
   const top=fan&&candidates.find(item=>fan.includes(item.userData.id));
   if(layout.stallGates&&fan===layout.fans[closedStallLane(layout.stallGates,state.collected)]){
    $('closed-stall').click();
    return true;
   }
   if(top){
    if(e.pointerType==='touch' && currentNotice?.pointedId===top.userData.id && parcels.containsMarker(top.userData.id,x,y)){
     select(top.userData.id);
     return true;
    }
    toast('这件被压住了，先拿圈里的'+boardItemName(top.userData.type),'被压住了\n先拿圈里',top.userData.id,true);
    parcels.pointTo(top.userData.id,true);
    parcels.position(state,groups);
   }
   return true;
  }
  return false;
 }
 // Use the first surface touched, including a covered item, despite small lift-off drift.
 if(e.pointerType==='touch'&&(start.x!==e.clientX||start.y!==e.clientY)){
  aim(start.x,start.y);
  if(handleSurface(start.x,start.y))return;
 }
 aim(e.clientX,e.clientY);
 if(handleSurface(e.clientX,e.clientY))return;
 const near=nearbyTouchTarget(e,rect,candidates);
 if(near)select(near.userData.id);
});
function cancelBoardPointer(e){
 releaseZoomFinger(e.pointerId);
 if(press?.id===e.pointerId)press=null;
}
canvas.addEventListener('pointercancel',cancelBoardPointer);
canvas.addEventListener('lostpointercapture',cancelBoardPointer);
const keyboardDirections={
 ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]
};
const keyboardFocus=$('board-key-focus'),keyboardStatus=$('board-key-status');
let keyboardTarget=null,keyboardOffset=null;

function canKeyboardPick(){
 return state.status==='playing'&&$('modal').hidden&&$('level-menu').hidden&&$('reference-panel').hidden&&$('board-tools').hidden;
}
function clearKeyboardPick(){
 keyboardTarget=null;
 keyboardOffset=null;
 keyboardFocus.hidden=true;
 keyboardStatus.textContent='';
}
function positionKeyboardPick(){
 if(!keyboardTarget)return;
 const rect=canvas.getBoundingClientRect(),field=$('playfield');
 const bounds=field.getBoundingClientRect(),centre=boardPoint(keyboardTarget.position);
 const x=centre.x+keyboardOffset.x*rect.width,y=centre.y+keyboardOffset.y*rect.height;
 keyboardFocus.hidden=x<rect.left||x>=rect.right||y<rect.top||y>=rect.bottom;
 if(keyboardFocus.hidden)return;
 keyboardFocus.style.left=x-bounds.left-field.clientLeft+'px';
 keyboardFocus.style.top=y-bounds.top-field.clientTop+'px';
}
function keyboardPickPoint(group){
 const point=guidePickPoint(group);
 return point&&document.elementFromPoint(point.x,point.y)===canvas?point:null;
}
function focusBoardGroup(group,point){
 const rect=canvas.getBoundingClientRect(),centre=boardPoint(group.position);
 keyboardTarget=group;
 keyboardOffset={x:(point.x-centre.x)/rect.width,y:(point.y-centre.y)/rect.height};
 keyboardStatus.textContent=boardItemName(group.userData.type);
 positionKeyboardPick();
}
canvas.addEventListener('blur',clearKeyboardPick);
canvas.addEventListener('pointerdown',clearKeyboardPick);
canvas.addEventListener('keydown',event=>{
 const direction=keyboardDirections[event.key];
 const collect=event.key==='Enter'||event.key===' ';
 const edge=event.key==='Home'?1:event.key==='End'?-1:0;
 if(!direction&&!collect&&!edge)return;
 event.preventDefault();
 if(!canKeyboardPick()||graphicsRecovery.active)return;
 if(collect&&event.repeat)return;
 const candidates=pickableGroups().filter(group=>!juiceStand.covers(group.userData.id));
 if(edge||!candidates.includes(keyboardTarget))clearKeyboardPick();
 if(collect&&keyboardTarget){
  const target=keyboardTarget;
  if(!keyboardPickPoint(target)){clearKeyboardPick();return;}
  clearKeyboardPick();
  select(target.userData.id);
  return;
 }
 const origin=keyboardTarget&&boardPoint(keyboardTarget.position);
 const rank=group=>{
  const point=boardPoint(group.position);
  if(!origin||!direction)return (edge||1)*(point.y+point.x/1000);
  const [dx,dy]=direction,x=point.x-origin.x,y=point.y-origin.y;
  const forward=x*dx+y*dy;
  return forward>4?forward+2.2*Math.abs(x*dy-y*dx):Infinity;
 };
 const ordered=candidates.filter(group=>group!==keyboardTarget)
  .map(group=>({group,score:rank(group)})).filter(({score})=>Number.isFinite(score))
  .sort((a,b)=>a.score-b.score);
 for(const {group} of ordered){
  const point=keyboardPickPoint(group);
  if(!point)continue;
  focusBoardGroup(group,point);
  break;
 }
});

function setBoardTools(open){
 const panel=$('board-tools');
 if(panel.hidden===!open)return;
 panel.hidden=!open;
 $('board-tools-toggle').setAttribute('aria-expanded',String(open));
}
$('board-tools-toggle').onclick=()=>setBoardTools($('board-tools').hidden);
document.addEventListener('pointerdown',event=>{
 if(!$('board-controls').contains(event.target))setBoardTools(false);
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!$('board-tools').hidden){
  event.preventDefault();
  setBoardTools(false);
  $('board-tools-toggle').focus();
 }
});
$('quick-zoom').onclick=()=>{
 setBoardTools(false);
 const revealed=boardZoom===1?parcels.revealedPoint():null;
 if(revealed){
  const view=canvas.getBoundingClientRect();
  const anchor=worldAtScreenPoint(view,revealed.x,revealed.y);
  changeZoom(2,{...anchor,x:view.left+view.width/2,y:view.top+view.height/2});
  return;
 }
 changeZoom(boardZoom>1?1:2);
 if(boardZoom>1)toast('拖动查看，双指缩放','拖动查看 · 双指缩放');
};
$('zoom-in').onclick=()=>changeZoom(boardZoom+.5);
$('zoom-out').onclick=()=>changeZoom(boardZoom-.5);
$('zoom-reset').onclick=()=>changeZoom(1);
$('configuration').onchange=event=>{
 setBoardTools(false);
 start(level,Number(event.target.value));
};

let referencePreviousStatus='playing';
$('board-reference').onclick=()=>{
 if(state.status==='loading'||pendingResult)return;
 setBoardTools(false);
 referencePreviousStatus=state.status;
 if(state.status==='playing'){
  state.status='paused';
  saveRound();
 }
 $('reference-image').src=state.config.boardReference;
 $('reference-source').href=state.config.source;
 $('reference-summary').textContent=`配置 ${state.config.variant} · ${state.config.seconds} 秒 · ${state.config.inventory.reduce((count,item)=>count+item.count,0)} 件物品`;
 $('reference-panel').hidden=false;
 $('reference-close').focus();
};
$('reference-close').onclick=()=>{
 $('reference-panel').hidden=true;
 state.status=referencePreviousStatus;
 lastTime=performance.now();
 $('board-tools-toggle').focus();
};

function updateConfiguration(){
 const variants=getLevelVariants(level);
 const options=$('configuration');
 options.replaceChildren(...variants.map(config=>
  new Option(config.introSequence?(config===variants[0]?config.title:'上版连续挑战'):config.detailed?'资料配置 '+config.variant:variants[0].introSequence?config.title:config.referenceOnly?'录像计数 · 立体盘面':'录像参考',config.variant??0)));
 options.value=state.config.variant??0;
 const canSwitch=variants.length>1;
 const canZoom=canZoomBoard();
 $('quick-zoom').hidden=!canZoom||Boolean(state.config.layout?.juiceStand?.counterDesign);
 const hasReference=false;
 $('board-controls').hidden=!(canSwitch||canZoom||hasReference);
 $('configuration-row').hidden=!canSwitch;
 $('zoom-controls').hidden=!canZoom;
 $('board-reference').hidden=!hasReference;
 setBoardTools(false);
}

function focusCover(){
 queueMicrotask(()=>{
  const cover=$('modal'),primary=$('primary');
  if(!cover.hidden&&!document.hidden&&!primary.disabled&&$('level-menu').hidden){
   primary.focus({preventScroll:true});
  }
 });
}
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.isComposing||graphicsRecovery.active)return;
 const cover=$('modal'),menu=$('level-menu');
 if(event.key==='Escape'&&state.status==='playing'&&cover.hidden&&menu.hidden&&
    $('reference-panel').hidden&&$('board-tools').hidden&&!document.querySelector('.fruit-press:not([hidden])')){
  event.preventDefault();
  pauseRound();
  return;
 }
 if(event.key!=='Tab')return;
 const dialog=!menu.hidden?menu:!cover.hidden?cover:null;
 if(!dialog)return;
 const controls=[...dialog.querySelectorAll('button,a[href],input,select,[tabindex]')].filter(node=>
  !node.disabled&&node.tabIndex>=0&&!node.closest('[hidden],[inert]')&&
  node.getClientRects().length&&getComputedStyle(node).visibility==='visible');
 if(!controls.length){event.preventDefault();return;}
 const first=controls[0],last=controls.at(-1),active=document.activeElement;
 const outside=!controls.includes(active),edge=active===(event.shiftKey?first:last);
 if(outside||edge){
  event.preventDefault();
  (event.shiftKey?last:first).focus({preventScroll:true});
 }
});

function modal(title,text,primary,fn,secondary=false){
 closeRetryBoard();
 clearKeyboardPick();
 $('modal').classList.remove('retry-summary');
 $('retry-review').hidden=true;
 if(state.level===1)updateStarterGuide();$('next-table').hidden=true;$('modal-levels').hidden=false;$('modal-text').classList.remove('retry-details');$('modal').classList.remove('victory','market-victory','campaign-finale');setBoardTools(false);$('modal').querySelector('.press-preview')?.remove();$('sound').hidden=!secondary;$('modal-title').textContent=title;$('modal-text').innerHTML=text;$('primary').textContent=primary;$('primary').onclick=fn;$('secondary').hidden=!secondary;$('secondary').onclick=()=>start(level,state.config.variant);$('modal').hidden=false;
 focusCover();
}
function finishOpening(){
 // Asset preparation and falling objects may finish behind the level menu.
 if(levelMenuReturn){
  state.status='paused';
  levelMenuReturn.fromRound=true;
 }else{
  state.status='playing';
  if(document.hidden){pauseRound();return;}
 }
 saveRound();
}
let bowlingFrame;
function enterBowling(){
 const initial=savedBowling;
 const frame=document.createElement('iframe');
 frame.title='第1000关 · 千关保龄球';
 frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:10000;background:#14382f';
 bowlingFrame=frame;
 state.status='bowling';
 $('game').inert=true;
 let terminal=false;
 window.connectBowling=child=>{
  if(child!==frame.contentWindow||frame!==bowlingFrame)return null;
  return {
   checkpoint:initial,
   save(data,status){
    if(frame!==bowlingFrame||terminal)return;
    if(status==='won'){
     terminal=true;
     const owns=clearRound();
     const firstClear=!progress.completed.includes(1000);
     markCompleted(1000);
     if(owns){progress.current=1001;progress.variant=undefined;saveProgress();updateLevelAddress(1001);}
     if(firstClear&&progress.completed.length===LEVELS.length){
      queueMicrotask(()=>{
       if(frame!==bowlingFrame)return;
       frame.remove();bowlingFrame=null;delete window.connectBowling;$('game').inert=false;
       state.status='won';stallReceipt=null;showResult(true);
      });
     }
    }else if(status==='playing'){
     try{
      const storage=window[gameStorage];
      if(storage.getItem(roundSaveKey)!==knownSave)return;
      const value=JSON.stringify({bowling:data,level:1000,variant:6,writer:saveWriter});
      storage.setItem(roundSaveKey,value);knownSave=value;
     }catch{}
    }else clearRound();
   },
   next(){if(terminal)start(1001);},
   home(){location.reload();}
  };
 };
 frame.src='./bowling.html?play=campaign';
 document.body.append(frame);frame.focus();
}
let loadingEpoch=0;
async function start(l=1,variant,keepCover=false){
 closeRetryBoard();
 const epoch=++loadingEpoch;
 shownUndoLesson=false;
 if(bowlingFrame){bowlingFrame.remove();bowlingFrame=null;delete window.connectBowling;$('game').inert=false;}
 pendingResult=null;
 savedRound=null;
 saveWriter=crypto.getRandomValues(new Uint32Array(4)).join('-');
 cancelFlights();
 drop=null;
 lastDrop=null;
 contactPile=null;
 setDropCamera(0);
 level=l;
 const priorDeal=l===state.level?state.config.layout?.market:undefined;
 state=applyCounterDesign(createCampaignState(l,variant,undefined,requestedPair??priorDeal?.pair,studyDeal??priorDeal?.edition));
 starArmed=false;
 shuffleCount=0;
 pileKey=null;
 changeZoom(1);
 updateConfiguration();
 $('combo').textContent='';
 $('combo').classList.remove('show');
 combo=0;
 lastMatch=0;
 progress.current=l;
 progress.variant=state.config.variant;
 saveProgress();
 updateLevelAddress(l,progress.variant);
 $('level-menu').hidden=true;
 if(l===1000&&state.config.variant===6){
  $('modal').hidden=true;enterBowling();savedBowling=null;return;
 }
 savedBowling=null;
 state.status='loading';
 saveRound(true,shuffled([...state.items]).map(item=>item.id));
 if(!keepCover){
  $('modal').hidden=true;
  toast('正在准备物件…');
 }
 try{await prepareRoundAssets();}catch(error){
  if(epoch!==loadingEpoch)return;
  console.error('Round assets unavailable',error);
  closeLevels(false);
  state.status='ready';
  modal('关卡未能加载','请检查网络后再试。','重新加载',()=>location.reload());
  return;
 }
 if(graphicsRecovery.active)await graphicsRecovery.waiting;
 if(epoch!==loadingEpoch)return;
 localizedIcons.clear();
 lastTime=performance.now();
 $('modal').hidden=true;
 rebuild(hasContactPile()&&!reduceMotion.matches);
 if(!drop){
  finishOpening();
  updateStarterGuide();
  if(state.level===1){
   clearTimeout(toastTimer);
   $('toast').classList.remove('visible');
  }else showLevelTip();
 }
}

const openingTips=new Map([
 [1599,{seed:2065334596,text:'这关找茶杯，下一关第一单也要它'}],
 [1699,{seed:2065335596,text:'这关找魔方，下一关翻架后也要收'}],
 [4308,{seed:2061179686,text:'留意叠在一起的吐司，取走一片再看下面'}],
 [15011,{seed:2061269716,text:'先收堆顶的三只可颂'}],
 [15012,{seed:2061269726,text:'留一个槽位，看看蓝椅子下面'}],
 [15013,{seed:2061270736,text:'先收吐司，再找露出的煎蛋'}],
]);
function showLevelTip(){
 if(state.config.layout?.flipRack||state.config.layout?.stallGates){$('toast').classList.remove('visible');return;}
 if(state.config.layout?.teaQueue){toast('先收亮着的茶点，后面的单可先留两件','先做亮着的单');return;}
 if(state.config.layout?.toastOrders){toast('拿一片吐司和一个煎蛋，再配番茄或牛油果','按菜单各拿一件');return;}
 if(state.config.layout?.balanceShelf){toast('按货签的左右数量取物，两单任选先做','按货签配货');return;}
 if(state.config.layout?.duet){toast('先选主奏：两只拨浪鼓配一只沙锤，或反过来');return;}
 if(state.config.layout?.carousel){toast('每消一组，玻璃餐罩就顺时针移到下一盘','消一组\n餐罩移位');return;}
 if(state.config.layout?.juiceStand){
  if(state.config.layout.juiceStand.counterDesign)juiceBell.refresh(state);
  clearTimeout(toastTimer);$('toast').classList.remove('visible');$('toast').textContent='';return;
 }
 if(state.config.layout?.balloons){clearTimeout(toastTimer);$('toast').classList.remove('visible');return;}
 if(state.config.layout?.shelfKeys){clearTimeout(toastTimer);$('toast').classList.remove('visible');return;}
 if(state.config.layout?.breakfast){clearTimeout(toastTimer);$('toast').classList.remove('visible');return;}
 if(state.config.layout?.tapeTrigger!==undefined){
  toast(tapeFlipped(state.config.layout,state.collected)?'B 面从原堆底取物，接着凑槽里的对子':'第三个沙锤会翻转六堆，槽里已有的物件会留下');return;
 }
 if(state.config.layout?.ballKit){toast('网球、橄榄球、足球各收一个得一分。其余同款三消','三种球\n配齐得分');return;}
 if(state.config.layout?.stageRelay){toast('取亮台堆顶，凑三换台。槽里的对子会留下');return;}
 const market=state.config.layout?.market;
 if(market){
  if(market.kind==='tutorial')toast('收齐货签上的三件货，竹筐就会提起');
  if(market.kind==='choice'&&!marketStudy)toast('看筐底露出的物件，选先交哪单');
  return;
 }
 if(state.config.layout?.parcels){parcels.showTip(state);return;}
 const tip=openingTips.get(state.level);
 if(tip?.seed===state.config.seed&&state.config.variant===6){toast(tip.text);return;}
 if(state.level===3&&state.config.layout?.chainStacks&&state.config.boosters.hint){
  toast('从堆顶取物，吸尘器可收一组目标','先取堆顶\n吸尘器可用');return;
 }
 if(state.level===7&&state.uses.shuffle>0&&state.uses.shuffle===state.config.boosters.shuffle){
  if(state.config.layout?.chainStacks)toast('点重排可以翻堆，让底下的物件到堆顶','重排已解锁\n翻堆换顶');
  else toast('点重排可重新摆放桌上的物件','重排已解锁\n重摆盘面');
  return;
 }
 if(state.level===9&&state.uses.freeze>0&&state.uses.freeze===state.config.boosters.freeze){
  toast('点冰冻可暂停倒计时 10 秒，仍然能取物','冰冻已解锁\n停表 10 秒');return;
 }
 if(state.config.layout?.chainStacks){
  const count=state.config.layout.starAfter??2;
  if(state.config.boosters.star)toast('先取堆顶，消 '+count+' 组可用连消','先取堆顶\n消'+count+'组开连消');
  else toast('先取堆顶，三个同款消一组','先取堆顶\n同款三消');
 }
 else if(state.level===2){
  if(state.goals.length===1)toast('收齐'+boardItemName(state.goals[0].type)+'就能过关');
  else toast('这桌多了橘子，收齐上方 '+state.goals.length+' 样目标','这桌多了橘子\n收齐 '+state.goals.length+' 样目标');
 }
 else if(state.level===3)toast('吸尘器已解锁，可收走一组目标');
 else if(state.level===4)toast(state.config.introSequence?'这一关多了热水瓶':'红苹果和黄苹果各收齐 9 个');
 else if(state.level===5)toast('撤回已解锁，可以放回最近拿起的物件');
 else if(state.level===6&&state.config.introSequence)toast('这一关多了剪刀');
 else if(state.level===8&&state.config.introSequence)toast('这一关多了书本');
 else if(state.level===10&&state.config.introSequence)toast('这一关多了甜甜圈');
 else if(state.config.introducedType!==undefined)toast('这一关多了'+boardItemName(state.config.introducedType));
 else toast('点三个一样的物件，收齐上方目标','同款三消\n收齐目标');
}

async function prepareRoundAssets(){
 // Preparing the audio device can block the UI thread on the first use.
 // Allocate it while the board assets are loading. Playback still starts on input.
 if(sound&&!audio)setTimeout(()=>{
  if(sound&&!audio&&!document.hidden){
   try{audio=new (window.AudioContext||window.webkitAudioContext)();}catch{}
  }
 },0);
 const recipes=state.config.inventory.map(({type})=>materialIdentity(type));
 await Promise.all([usesPileLayout()&&preparePileProfile(pileConfig(),usesLimeReference()),prepareSurfaces(),...recipes.map(({appearance,lookId,fruit})=>
  fruit?fruit.prepare():prepareIndividualAtlas(lookId))]);
 prepareBoardModels();
 await referenceTexturesReady();
 if(state.level===1)return;
 const byLevel=new Map();
 for(const {type} of state.config.inventory){
  const level=modelLevel(type),definition=boardDefinition(type),id=definition.sourceItemId;
  if(rebuiltAsset(definition,level))continue;
  if(!byLevel.has(level))byLevel.set(level,[]);
  byLevel.get(level).push(definition);
 }
 await Promise.all([
  ...[...byLevel].map(([level,items])=>prepareHouseholdAssets(level,items,state.config.variant)),
 ]);
 await solidItemTexturesReady();

}

function interruptedJuice(){
 const side=state.juicePressSide;
 if(!side)return null;
 const tray=state.config.layout?.juiceStand?.trays.find(t=>t.side===side);
 return recipes[tray?.recipe]?.juice;
}
function showPressCover(){
 const side=state.juicePressSide;
 const tray=state.config.layout?.juiceStand?.trays.find(t=>t.side===side);
 const recipe=recipes[tray?.recipe];
 if(recipe)$('modal-text').after(pressPreview(recipe,state.juiceStrokes?.[side]??0,boardItemIcon));
}
function resume(event){
 savedRound=null;
 state.status='playing';
 $('modal').hidden=true;
 renderDirty=true;
 marketBaskets.refresh(state,groups);
 juiceStand.refresh(state,groups);
 juiceBell.refresh(state);
 parcels.refresh(state);
 parcels.position(state,groups);
 stalls.position(state,groups,shuffleCount);
 lastTime=performance.now();
 if(state.config.layout?.parcels){
  if(parcels.resumeReveal(state))parcels.position(state,groups);
  else parcels.showTip(state);
 }
 updateStarterGuide();
 saveRound();
 if(event?.detail===0){
  canvas.tabIndex=0;
  canvas.focus({preventScroll:true});
 }
}
function applyCoverTitle(paused=false){
 const heading=$('modal-title');
 const title=document.createElement('span');
 title.className=paused?'opening-title pause-title':'opening-title';
 title.textContent=heading.textContent;
 heading.replaceChildren(title);
}
function nextRoundLabel(next){
 if(next===null)return '查看我的关卡';
 if(next===1000)return '第 1000 关 · 千关保龄球';
 const config=campaignConfig(next);
 const mode=config.layout;
 const namedChallenge=mode?.parcelMode==='picnic'||mode?.stageRelay||mode?.ballKit||
  mode?.tapeTrigger!==undefined||mode?.breakfast||mode?.juiceStand||mode?.shelfKeys||
  mode?.balloons||mode?.carousel||mode?.duet||mode?.stocktake||mode?.balanceShelf||
  mode?.toastOrders||mode?.teaQueue||mode?.flipRack||mode?.stallGates;
 if(namedChallenge)return '第 '+next+' 关 · '+config.title;
 const pace=config.accuracy?.split(' · ')[0];
 const challenge=['挑战','深堆挑战','交错深堆','压轴收集'].includes(pace);
 const action=challenge?'挑战开局':pace==='缓冲'?'轻松收集':'继续收集';
 return '第 '+next+' 关 · '+action;
}
let retryReviewNodes=[];
function closeRetryBoard(restoreResult=false){
 if($('retry-board').hidden)return;
 $('retry-board').hidden=true;
 for(const entry of retryReviewNodes)entry.inert=false;
 retryReviewNodes=[];
 if(restoreResult){
  $('modal').hidden=false;
  $('retry-review').focus();
 }
}
$('retry-review').onclick=()=>{
 const modal=$('modal'),bar=$('retry-board'),footer=bar.parentElement;
 const regions=[...$('game').children].filter(node=>node!==modal&&node!==footer&&!node.matches('.tray-wrap'));
 retryReviewNodes=[...regions,...footer.querySelectorAll(':scope > button')].filter(node=>!node.inert);
 for(const entry of retryReviewNodes)entry.inert=true;
 modal.hidden=true;
 bar.hidden=false;
 $('retry-back').focus();
};
$('retry-back').onclick=()=>closeRetryBoard(true);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!$('retry-board').hidden){
  event.preventDefault();
  closeRetryBoard(true);
 }
});
function showRetryDetails(){
 const timedOut=state.status==='timeout';
 const held=new Map();
 for(const item of state.tray)held.set(item.type,(held.get(item.type)??0)+1);
 const rows=timedOut?state.goals.map(({type})=>[type,settledGoalRemaining(state,type)])
  .filter(([,count])=>count>0).sort((a,b)=>a[1]-b[1]):[...held].sort((a,b)=>b[1]-a[1]);
 const text=$('modal-text');
 const heading=document.createElement('strong');
 heading.textContent='第 '+level+' 关 · '+(timedOut?'尚未收齐的目标':'槽中留下 '+state.tray.length+' 件');
 const lockedPair=!timedOut && rows.find(([type,count])=>count===2
  && state.config.layout?.shelfKeys?.includes(type) && state.collected[type]<3);
 if(lockedPair)heading.textContent='第 '+level+' 关 · 先凑齐'+boardItemName(lockedPair[0])+'可多开一格';
 const list=document.createElement('span');
 list.className='retry-items';
 for(const [type,count] of rows.slice(0,3)){
  const chip=document.createElement('span');
  const icon=new Image();icon.src=boardItemIcon(type);icon.alt='';
  const label=document.createElement('span');label.textContent=boardItemName(type)+' ×'+count;
  chip.append(icon,label);list.append(chip);
 }
 if(rows.length>3){
  const extra=document.createElement('small');extra.textContent='另有 '+(rows.length-3)+' 种';list.append(extra);
 }
 text.replaceChildren(heading,list);
 text.classList.add('retry-details');
}
function showNextTable(next){
 const card=$('next-table');
 card.hidden=true;
 if(state.level>2||next!==state.level+1)return;
 const familiar=new Set(state.config.inventory.map(item=>item.type));
 const nextConfig=campaignConfig(next);
 const newcomer=nextConfig.goals.find(goal=>!familiar.has(goal.type));
 if(!newcomer)return;
 const completed=state;
 const show=()=>{
  if(state!==completed||!$('modal').classList.contains('victory')||$('modal').hidden)return;
  card.querySelector('img').src=boardItemIcon(newcomer.type);
  card.querySelector('b').textContent=boardItemName(newcomer.type);
  card.hidden=false;
 };
 const fruit=materialIdentity(newcomer.type).fruit;
 if(fruit)fruit.prepare().then(show,show);else show();
}
function showResult(firstClear=false){
 const win=state.status==='won',next=nextLevelId(level);
 const completeCollection=win&&!handbookTrial&&progress.completed.length===LEVELS.length;
 const finishJourney=win&&(next===null||(firstClear&&completeCollection));
 const trialFinish=finishJourney&&handbookTrial;
 const offerMissing=finishJourney&&!trialFinish&&!completeCollection;
 $('modal-icon').textContent=win?'✓':'↻';
 modal(
  win?'收齐啦，漂亮！':state.status==='timeout'?'时间到了':state.config.layout?.balloons&&state.tray.length<state.config.capacity?'气球都系住了':'收纳槽满了',
  win?`第 ${level} 关目标全部收齐。`:state.status==='timeout'?'第 '+level+' 关 · 先找目标物件':state.config.layout?.balloons&&state.tray.length<state.config.capacity?'下次留一对普通物件，再取堆顶气球':'第 '+level+' 关 · 先凑齐槽里的对子',
  win?(trialFinish?'再选一关试玩':offerMissing?'查看未通关关卡':nextRoundLabel(finishJourney?null:next)):'再试一次',
  ()=>finishJourney?openLevels(offerMissing):start(win?next:level,win?undefined:state.config.variant),
 );
 if(win){
  $('modal').classList.add('victory');
  const picnic=state.config.layout?.parcelMode==='picnic';
  const fair=state.config.layout?.stageRelay;
  $('modal-title').textContent=state.config.layout?.breakfast?'早餐出齐啦！':state.config.layout?.balloons?'游园好物收齐啦！':state.config.layout?.shelfKeys?'礼物包好啦！':state.config.layout?.tapeTrigger!==undefined?'双面录制完成！':state.config.layout?.ballKit?'全能赛夺冠！':fair?'庙会圆满！':picnic?'野餐盒集齐！':'好物收齐！';
  $('modal-text').textContent=state.config.layout?.breakfast?'五百关达成 · 三份早餐已上桌':state.config.layout?.balloons?'七百关达成 · 气球游园会圆满收场':state.config.layout?.shelfKeys?'六百关达成 · 礼物打包完毕':state.config.layout?.tapeTrigger!==undefined?'四百关达成 · A、B 两面收录完成':state.config.layout?.ballKit?'三百关达成 · 三组配球全部完成':fair?'二百关达成 · 两台好物收齐':picnic?'百关达成 · 三道封签全开':'第 '+level+' 关完成';
  if(state.config.layout?.restack){$('modal-title').textContent='玩具归位！';$('modal-text').textContent='相机、电视和礼盒已收齐';}
  else if(state.config.layout?.flipRack){$('modal-title').textContent='玩具架收好啦！';$('modal-text').textContent='魔方、玩具士兵和相机全部归位';}
  if(state.config.layout?.teaQueue){$('modal-title').textContent='四单茶点都上桌了！';$('modal-text').textContent='茶杯、纸杯蛋糕、华夫饼、茶杯，依次送齐';}
  if(state.config.layout?.toastOrders){$('modal-title').textContent='四份吐司上桌！';$('modal-text').textContent='番茄蛋与牛油果蛋吐司各两份';}
  if(state.config.layout?.balanceShelf){$('modal-title').textContent='双仓配齐！';$('modal-text').textContent='第 1400 关 · 两边货单全部送达';}
 if(state.config.layout?.duet){$('modal-title').textContent='两句合奏完成！';$('modal-text').textContent='九百关达成 · 鼓沙合奏';}
  if(state.config.layout?.carousel){$('modal-title').textContent='旋转餐台收齐啦！';$('modal-text').textContent='八百关达成 · 旋转餐罩';}
  if(state.config.layout?.juiceStand&&state.juiceBellGroups){
   const groups=state.juiceBellGroups;
   $('modal-title').textContent=groups===3?'出餐铃三连！':groups===2?'双单齐出！':'出餐完成！';
   $('modal-text').textContent='鲜榨果汁摊 · 一次打包 '+(groups*3)+' 件';
  }
  if(finishJourney){
   $('modal').classList.add('campaign-finale');
   $('modal-title').textContent=completeCollection?'全关收齐！':'最后一桌收齐！';
   const total=LEVELS.length.toLocaleString('zh-CN');
   $('modal-text').textContent=trialFinish?'最后一关试玩完成':
    completeCollection?total+' 关全部通关':'主线已通关 '+progress.completed.length.toLocaleString('zh-CN')+' / '+total+' 关';
   $('modal-levels').hidden=!canReturnToCampaign;
  }
  const figures=state.goals.slice(0,4).map(({type},i)=>{
   const img=new Image();img.alt='';img.src=boardItemIcon(type);
   img.style.setProperty('--entry-delay',i*75+'ms');return img;
  });
  const stand=state.config.layout?.juiceStand;
  const drinks=(state.juicePours??[]).map(side=>recipes[stand?.trays.find(tray=>tray.side===side)?.recipe]).filter(Boolean);
  if(drinks.length){
   if(!finishJourney&&!state.juiceBellGroups){
    $('modal-title').textContent='鲜榨出杯！';
    $('modal-text').textContent=drinks.length===2?'先榨'+drinks[0].juice+'，再榨'+drinks[1].juice:drinks[0].juice+'已上桌';
   }
   const cups=stand.trays.filter(tray=>drinks.includes(recipes[tray.recipe])).map(tray=>{
    const recipe=recipes[tray.recipe],cup=finishedDrink(recipe,boardItemIcon);
    cup.style.setProperty('--entry-delay',drinks.indexOf(recipe)*100+'ms');
    return cup;
   });
   $('victory-items').replaceChildren(...cups);
  }else $('victory-items').replaceChildren(...figures);
  if(!finishJourney)showNextTable(next);
  showMarketStall(stallReceipt,$('modal'),$('tray').getBoundingClientRect());
 }else{
  applyCoverTitle();
  $('modal').classList.add('retry-summary');
  $('retry-review').hidden=false;
  if(!(state.status==='lost'&&state.config.layout?.balloons&&state.tray.length<state.config.capacity))showRetryDetails();
 }

}
if(state.config.layout?.juiceStand?.counterDesign){
 document.querySelector('#modal-title .opening-title').textContent='鲜榨果汁摊';
 $('modal-text').textContent=state.config.layout.juiceStand.trays[0].recipe?'橘子配橙杯，草莓配红杯。凑齐三个，自己压汁。':'凑齐三个橘子榨汁，倒满一杯就端走一盘';
}
if(state.config.layout?.duet){
 document.querySelector('#modal-title .opening-title').textContent='鼓沙合奏';
 $('modal-text').textContent='两鼓一沙，两沙一鼓。先奏哪一句由你选。';
}
if(level===1000&&state.config.variant===6&&!savedRound){
 document.querySelector('#modal-title .opening-title').textContent='千关保龄球';
 $('modal-text').textContent=savedBowling?'接着收集，已开的球道和收纳槽都会保留。':'先投一球打开后堆。每消两组同款，再得一次投球。';
}
if(savedRound)$('modal-text').textContent=interruptedJuice()?'第 '+level+' 关 · 杯量已保留':'第 '+level+' 关 · 接着收集';
function pauseRound(){
 if(state.status!=='playing')return;
 parcels.pauseReveal();
 juiceStand.closePress();juiceBell.stop();
 state.status='paused';
 saveRound();
 updateTimer();
 const counter=state.config.layout?.juiceStand?.counterDesign;
 const juice=interruptedJuice();
 modal(counter?'鲜榨果汁摊':'游戏暂停',(juice?'杯量已保留 · ':counter?'已暂停 · ':'第 '+level+' 关 · ')+'剩余 '+$('timer').textContent,juice?'继续压'+juice:'继续游戏',resume,true);
 applyCoverTitle(true);
 if(juice)showPressCover();
}
$('pause').onclick=pauseRound;
window.addEventListener('blur',()=>{
 if(!graphicsRecovery.active&&state.status==='playing'&&interruptedJuice())pauseRound();
});
document.addEventListener('visibilitychange',()=>{
 lastTime=performance.now();
 if(graphicsRecovery.active)return;
 if(!document.hidden){
  if(!$('modal').hidden)focusCover();
  return;
 }
 cancelFlights();
 updateTray();
 pauseRound();
});
window.addEventListener('pagehide',()=>{if(state.status==='playing'||state.status==='paused')saveRound();});
$('undo').onclick=()=>{
 const item=undo(state);
 if(!item){toast('只能撤回最近一次未消除的物件');return;}
 const previous=flights.get(item.id);
 const origin=previous?.element.getBoundingClientRect()??traySlots[state.tray.length].getBoundingClientRect();
 if(previous){
  previous.animation.cancel();
  settleFlight(item.id,previous);
 }
 const group=makeBoardItem(item.type);
 const animate=(usesMarketStyle(state.level)||usesLimeReference())&&state.level!==1&&!reduceMotion.matches&&!document.hidden;
 group.userData.id=item.id;
 group.userData.type=item.type;
 group.userData.returning=animate;
 groups.set(item.id,group);
 scene.add(group);
 layout();
 group.position.copy(group.userData.target);
 if(contactPile)contactPile.advance(groups,0);
 if(animate){
  const start={x:origin.left+origin.width/2,y:origin.top+origin.height/2};
  const end=boardPoint(group.position);
  const size=Math.min(54,Math.max(28,Math.min(origin.width,origin.height)));
  flyItem(item,start,end,size,1,()=>{
   if(groups.get(item.id)!==group)return;
   group.userData.returning=false;
   layout();
   group.position.copy(group.userData.target);
   pileInstances.rebuild(groups.values());
   renderDirty=true;
  },'return-flight');
 }
 pileInstances.rebuild(groups.values());
 update();
 saveRound();
 toast('已撤回，剩余 '+state.uses.undo+' 次');
};
$('hint').onclick=()=>{
 const result=vacuum(state);
 if(!result){
  if(state.status==='playing'&&state.uses.hint>0)explainUnavailableGroup();
  return;
 }
 if(state.config.layout?.market?.baskets.some(b=>b.type===result.type&&state.collected[b.type]===3))observeFirstOrder('vacuum',result.type);
 const feedback=Promise.all(result.fromBoard.map((item,index)=>removeToTray(item,index,result.served?$('breakfast').firstElementChild:traySlots[index])));
 layout();
 pileInstances.rebuild(groups.values());
 if(result.phrase)voiceFeedback(result.type,result.phrase);else beep(true);
 toast(result.toastOrder?result.toastOrder+'上桌！':result.phrase?'三拍合奏！':result.served?'早餐已送出！':result.kitScored?'三球配齐，得一分！':`已收走一组${boardItemName(result.type)}`);
 finishAction(feedback);
};
$('shuffle').onclick=()=>{if(state.status!=='playing'||state.uses.shuffle===0)return;cancelFlights();state.uses.shuffle--;shuffleCount++;groups=new Map(shuffled([...groups]));layout();update();saveRound();
 if(contactPile){state.status='loading';startDrop();}
 else toast('翻好啦，换个位置再找找');};
// Sound belongs to the browser, including when a trial uses an isolated round save.
const soundPreferenceKey='goodthings-sound-enabled';
function applySoundPreference(enabled){
 sound=enabled;
 if(!sound&&audio){
  pressSound(0);
  audio.close().catch(()=>{});
  audio=null;
 }
 $('sound').setAttribute('aria-pressed',String(sound));
 $('sound').querySelector('small').textContent=sound?'已开启':'已关闭';
}
function readSoundPreference(){
 try{applySoundPreference(localStorage.getItem(soundPreferenceKey)!=='false');}catch{}
}
readSoundPreference();
window.addEventListener('storage',event=>{
 if(event.key===soundPreferenceKey||event.key===null)readSoundPreference();
});
$('sound').onclick=()=>{
 applySoundPreference(!sound);
 try{localStorage.setItem(soundPreferenceKey,String(sound));}catch{}
};
$('freeze').onclick=()=>{if(state.status!=='playing'||state.uses.freeze<=0)return;state.uses.freeze--;state.frozen+=10;update();saveRound();toast('倒计时已暂停，可以继续取物','停表中\n可以继续取物');};
const levelsPerPage=24;
let levelPage=0;
let levelMenuReturn=null;

window.addEventListener('storage',event=>{
 if(!event.key?.startsWith(clearedPrefix)||event.newValue!=='1')return;
 const id=Number(event.key.slice(clearedPrefix.length));
 if(!levelsByNumber.has(id)||progress.completed.includes(id))return;
 progress.completed.push(id);
 if(!$('level-menu').hidden)renderLevelList();
});

function openLevels(onlyMissing=false){
 if(pendingResult||levelMenuReturn||!$('reference-panel').hidden)return;
 setBoardTools(false);
 const fromRound=state.status==='playing';
 const controls=[...$('game').children].filter(child=>child!==$('level-menu'));
 levelMenuReturn={fromRound,controls:controls.map(child=>[child,child.inert]),modalVisible:!$('modal').hidden,focus:document.activeElement};
 if(fromRound){
  state.status='paused';
  if(state.level===1)updateStarterGuide();
  saveRound();
 }
 $('modal').hidden=true;
 $('level-menu').hidden=false;
 for(const child of controls)child.inert=true;
 $('level-search').value=onlyMissing===true?'未通关':'';
 levelPage=onlyMissing===true?0:Math.floor(levelsByNumber.get(progress.current).index/levelsPerPage);
 renderLevelList();
 $('level-list').querySelector('[aria-current]')?.scrollIntoView({block:'center'});
 $('close-levels').focus({preventScroll:true});
}

function closeLevels(restore=true){
 if(!levelMenuReturn)return;
 const {fromRound,modalVisible,focus,controls}=levelMenuReturn;
 levelMenuReturn=null;
 $('level-menu').hidden=true;
 for(const [child,wasInert] of controls)child.inert=wasInert;
 if(!restore)return;
 $('modal').hidden=!modalVisible;
 if(fromRound)resume();
 focus?.focus({preventScroll:true});
}

// Keep featured activities searchable even when their original catalogue title differs.
const activityKeywords=new Map([
 [4,'赶集 竹筐 草莓'],[5,'赶集 拆筐 双货单'],[6,'赶集 早餐'],
 [100,'拆包 野餐'],[200,'换台'],[300,'配球'],[400,'翻面'],
 [500,'早餐 出餐'],[569,'榨汁 橙汁 草莓汁 压杆 出餐铃'],
 [600,'礼盒 打包 扩槽'],[700,'解绳 气球'],[800,'餐罩 转盘'],[900,'合奏 音乐'],[1000,'保龄球']
]);
function activityTitle(id,config){
 return id===1000&&config.variant===6?'千关保龄球':config.title;
}
const parcelNames={sequence:'顺序拆包',choice:'自由选包',single:'单包入门',picnic:'百关野餐盒'};
const parcelTerms={sequence:'顺序拆包 顺序开包',choice:'自由拆包 自由选包',single:'单包入门 单包拆包',picnic:'野餐盒 拆包'};
let activityIndex;
function searchableActivities(){
 if(activityIndex)return activityIndex;
 const rows=new Map([...activityKeywords].map(([id,keywords])=>[id,activityTitle(id,campaignConfig(id))+' '+keywords]));
 for(const [id,mode] of campaignParcelModes())rows.set(id,(rows.get(id)??'')+' '+parcelTerms[mode]);
 activityIndex=[...rows].sort(([a],[b])=>a-b).map(([id,terms])=>({id,terms}));
 return activityIndex;
}
function renderLevelList(){
 const search=$('level-search').value.trim().normalize('NFKC');
 const number=/^(?:第\s*)?(\d+)(?:\s*关)?$/.exec(search);
 const completed=new Set(progress.completed);
 const missing=search==='未通关'||handbookTrial&&search==='本次未通关';
 for(const filter of levelFilters){
  const active=filter.dataset.query==='未通关'?missing:filter.dataset.query===search;
  filter.setAttribute('aria-pressed',String(active));
 }
 let results=LEVELS;
 if(missing)results=LEVELS.filter(config=>!completed.has(config.id));
 else if(number){
  const config=levelsByNumber.get(Number(number[1]))?.config;
  results=config?[config]:[];
 }else if(search)results=searchableActivities().filter(row=>row.terms.includes(search));
 const lastPage=Math.max(0,Math.ceil(results.length/levelsPerPage)-1);
 levelPage=Math.min(levelPage,lastPage);
 const first=levelPage*levelsPerPage;
 const visible=results.slice(first,first+levelsPerPage);
 const offerTrials=Boolean(gameStorage==='localStorage'&&(savedRound||state.status==='paused'));
 const buttons=visible.map(({id})=>{
  const config=id===level&&(state.status==='paused'||savedRound)?state.config:campaignConfig(id);
  const {title,seconds,goals,detailed,referenceOnly,introSequence}=config;
  const appearances=referenceOnly?referenceVisuals(config,getLevelVariants):null;
  const current=id===progress.current;
  const time=`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
  const button=document.createElement('button');
  const number=document.createElement('b');
  const content=document.createElement('span');
  const targets=document.createElement('small');
  const marker=document.createElement('i');
  button.type='button';
  button.dataset.level=id;
  if(current)button.setAttribute('aria-current','true');
  number.textContent=String(id).padStart(2,'0');
  const targetNames=goals.map(goal=>{
   const appearance=appearances?.get(goal.type);
   const type=appearance?.type??goal.type;
   const sourceLevel=appearance?.level??(introSequence?sequenceAssetLevel(type)??id:id);
   return localName(type,sourceLevel,config.variant)??solidItemDisplayName(ITEMS[type].sourceItemId)??names[type];
  });
  const named=targetNames.filter(name=>/[\u3400-\u9fff]/u.test(name));
  const goalSummary=named.length===targetNames.length?named.join('、'):`收集 ${goals.length} 类物件`;
  const heading=document.createElement('strong');
  heading.textContent=activityKeywords.has(id)?activityTitle(id,config):detailed||referenceOnly?goalSummary:title;
  const total=goals.reduce((sum,goal)=>sum+goal.count,0);
  targets.textContent=detailed||referenceOnly?`${time} · ${total} 件目标`:goalSummary;
  if(config.layout?.juiceStand?.trays.some(tray=>tray.recipe))targets.textContent='收同种水果，压橙汁或草莓汁';
  if(search&&config.layout?.parcelMode)targets.textContent=parcelNames[config.layout.parcelMode]+' · '+total+' 件目标';
  const offerTrial=offerTrials&&id!==level;
  marker.textContent=offerTrial?'切换主线':completed.has(id)?'已过关':current?'当前':'›';
  if(marker.textContent==='›')marker.setAttribute('aria-hidden','true');
  content.append(heading,targets);
  button.append(number,content,marker);
  button.onclick=()=>{
   if(id===level&&(state.status==='paused'||state.status==='loading'||savedRound)){
    closeLevels();
    return;
   }
   closeLevels(false);
   start(id);
  };
  if(!offerTrial)return button;
  const row=document.createElement('div'),trial=document.createElement('a');
  const expanded=search&&results.length<=2;
  row.className=expanded?'trial-choice':'trial-choice browse-choice';
  const url=new URL('./',location.href);
  url.searchParams.set('level',id);url.searchParams.set('play','handbook');
  trial.href=url.href;
  const trialName='试玩第 '+id+' 关 · 保留主线';
  trial.textContent=expanded?trialName:'试玩';trial.setAttribute('aria-label',trialName);
  row.append(button,trial);
  return row;
 });
 const list=$('level-list');
 list.replaceChildren(...buttons);
 list.scrollTop=0;
 $('level-prev').disabled=levelPage===0;
 $('level-next').disabled=levelPage===lastPage;
 $('level-range').textContent=`第 ${levelPage+1} / ${lastPage+1} 页`;
 $('level-pages').hidden=Boolean(search)&&lastPage===0;
 $('level-search-status').hidden=!search;
 $('level-search-status').textContent=missing?(results.length?
  (handbookTrial?'本次试玩还有 ':'还有 ')+results.length+' 关未通关':
  (handbookTrial?'本次试玩已通关全部关卡':'全部关卡已通关')):results.length?'找到 '+results.length+' 关':number?'没有找到这个关号':'没有找到这个玩法，可输入关号查找';
}

const levelFilters=$('level-filters').querySelectorAll('button');
for(const filter of levelFilters){
 const query=handbookTrial&&filter.dataset.query==='未通关'?'本次未通关':filter.dataset.query;
 if(query==='本次未通关')filter.textContent=query;
 filter.onclick=()=>{
  $('level-search').value=query;
  updateLevelSearch();
 };
}
 function updateLevelSearch(){
 levelPage=$('level-search').value.trim()?0:Math.floor(levelsByNumber.get(progress.current).index/levelsPerPage);
 renderLevelList();
}
$('level-search').oninput=updateLevelSearch;
$('level-search').onkeydown=event=>{
 if(event.key!=='Enter'||event.isComposing||event.keyCode===229||!$('level-search').value.trim()||!$('level-pages').hidden||$('level-list').childElementCount!==1)return;
 event.preventDefault();
 const list=$('level-list');
 (list.querySelector('a')??list.querySelector('button')).click();
};
$('levels').onclick=openLevels;
if(canReturnToCampaign){
 $('modal-levels').textContent='回到我的主线';
 $('modal-levels').onclick=()=>location.assign(new URL('./',location.href));
}else $('modal-levels').onclick=openLevels;
$('close-levels').onclick=()=>closeLevels();
$('level-prev').onclick=()=>{levelPage--;renderLevelList();};
$('level-next').onclick=()=>{levelPage++;renderLevelList();};
$('level-menu').addEventListener('keydown',event=>{
 if(event.key==='Escape'){event.preventDefault();closeLevels();}
});
const graphicsRecovery=watchGraphics([canvas,iconR.domElement],{
 onHold(){
  juiceStand.closePress();
  juiceBell.stop();
  cancelFlights();
  if(state.status==='playing'||state.status==='paused')saveRound();
 },
 onRestore(surfaces){
  // Re-bake the softbox reflections; render-target contents are lost with the context.
  for(const [surface,target,world] of [[canvas,renderer,scene],[iconR.domElement,iconR,iconScene]]){
   if(!surfaces.has(surface))continue;
   tableEnvironments.get(target)?.renderTarget?.dispose();
   tableEnvironments.delete(target);
   world.environment=glossyEnvironment(target);
  }
  renderer.shadowMap.needsUpdate=true;
  renderDirty=true;
 },
 onReturn(){
  lastTime=performance.now();
  if(state.status==='playing'&&interruptedJuice())juiceStand.refresh(state,groups);
 }
});
function frame(now){if(bowlingFrame){lastTime=now;requestAnimationFrame(frame);return;}if(graphicsRecovery.active){requestAnimationFrame(frame);return;}if(now<recordUntil)renderDirty=true;if(benchmarkUntil&&now>=benchmarkUntil){benchmarkReport={level:state.level,frameSamples:frameTimes.length,frameMedianMs:percentile(frameTimes,.5),frameP95Ms:percentile(frameTimes,.95),renderSubmitP95Ms:percentile(renderTimes,.95),viewport:[innerWidth,innerHeight],active:[...groups.values()].filter(g=>g.userData.tripo).length};benchmarkUntil=0;}const dt=(now-lastTime)/1000;lastTime=now;if(dt>0&&dt<1){frameTimes.push(dt*1000);if(frameTimes.length>300)frameTimes.shift();}if(now<benchmarkUntil){renderDirty=true;scene.rotation.z=Math.sin(now*.002)*.025;}else if(scene.rotation.z!==0){scene.rotation.z=0;renderDirty=true;}const prev=state.status;tick(state,dt);advanceContacts(dt);if(prev==='playing'&&state.status==='timeout'){observeFirstOrder('timeout');juiceStand.closePress();clearRound();showResult();}if(state.status==='playing'&&now-lastCheckpoint>=3000)saveRound();updateTimer();for(const g of groups.values()){if(!contactPile&&g.userData.target&&g.position.distanceToSquared(g.userData.target)>0.000001){g.position.lerp(g.userData.target,.14);renderDirty=true;}}if(renderDirty||marketBaskets.moving)marketBaskets.frame(state,groups,now);if(renderDirty||juiceStand.moving)juiceStand.frame(state,groups,now);if(renderDirty){positionKeyboardPick();if(coveredHead!==null||nextHead!==null)positionLid();if(servingRows.length)positionOrders();parcels.position(state,groups);stalls.position(state,groups,shuffleCount);const renderStart=performance.now();pileInstances.sync();syncChainButtons();renderer.render(scene,camera);renderTimes.push(performance.now()-renderStart);if(renderTimes.length>300)renderTimes.shift();drawTotal++;renderDirty=false;}requestAnimationFrame(frame);}
$('secondary').disabled=true;
const directEntry=handbookTrial&&requested.get('start')==='1';
if(directEntry){
 const url=new URL(location.href);
 url.searchParams.delete('start');
 history.replaceState(history.state,'',url);
}
if(directEntry&&!savedRound&&!savedBowling){
 await start(progress.current,progress.variant,true);
}else{
 await prepareRoundAssets();
 if(graphicsRecovery.active)await graphicsRecovery.waiting;
 localizedIcons.clear();
 updateConfiguration();
 lastTime=performance.now();
 rebuild(false,savedRound?.boardOrder);
 if(canZoomBoard()&&savedBoardView){
  const {zoom,x,y}=savedBoardView;
  if(Number.isFinite(zoom)&&zoom>1&&zoom<=3&&Number.isFinite(x)&&Math.abs(x)<=1&&Number.isFinite(y)&&Math.abs(y)<=1){
   fitCamera();
   pan.x=x*(camera.right-camera.left)/2;
   pan.y=y*(camera.top-camera.bottom)/2;
   changeZoom(zoom);
  }
 }
 if(savedRound&&interruptedJuice())showPressCover();
 $('primary').textContent=savedRound&&interruptedJuice()?'继续压'+interruptedJuice():savedRound||savedBowling?'继续上次游戏':`开始第 ${progress.current} 关`;
 $('primary').onclick=savedRound?resume:()=>start(progress.current,progress.variant);
}
$('primary').removeAttribute('aria-busy');
$('primary').disabled=false;
$('secondary').disabled=false;
$('modal-levels').disabled=false;
$('levels').disabled=false;
if(document.activeElement===document.body)focusCover();
requestAnimationFrame(frame);
function visiblePickPoint(group,selectable,board,ray,lime){
 const type=group.userData.type;
 // Use the same whole CSS pixel for the probe ray and the reported touch coordinate.
 function aimAtPixel(point){
  const x=Math.round(board.left+(point.x+1)*board.width/2);
  const y=Math.round(board.top+(1-point.y)*board.height/2);
  if(x<=board.left||x>=board.right||y<=board.top||y>=board.bottom)return false;
  point.x=(x-board.left)*2/board.width-1;
  point.y=1-(y-board.top)*2/board.height;
  ray.setFromCamera(new THREE.Vector2(point.x,point.y),camera);
  return true;
 }
 const scale=lime?group.scale.x:usesMarketStyle(state.level)?Math.min(1,group.scale.x):1;
 const fineProbe=group.userData.hasPickAssist||state.level===37&&boardDefinition(type).sourceItemId===18;
 const offsets=fineProbe?[0,-.09,.09,-.2,.2,-.32,.32,-.44,.44]:[0,-.2,.2,-.4,.4];
 const chained=Boolean(state.config.layout?.chainStacks);
 const surfaces=chained?boardSurfaces():null;
 let fallback=null;
 for(const dx of offsets)for(const dy of offsets){
  const point=group.position.clone().add(new THREE.Vector3(dx*scale,dy*scale,0)).project(camera);
  if(!aimAtPixel(point))continue;
  const surface=chained?chainSurface(ray,surfaces):null;
  if(surface===group)return point;
  if(surface)continue;
  const hit=hitBoardGroup(ray,selectable);
  if(!chained&&hit===group)return point;
  if(chained&&!fallback&&(hit===group||!hit&&nearbyTouchTarget({
   clientX:board.left+(point.x+1)*board.width/2,clientY:board.top+(1-point.y)*board.height/2
  },board,selectable)===group))fallback=point;
 }
 // A hollow frame can surround another item. Probe its projected rim as well as its centre.
 if(state.config.layout?.chainStacks){
  const bounds=new THREE.Box3().setFromObject(group,true);
  const centre=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
  const rim=[-.42,.42,-.31,.31,-.2,.2,0];
  for(const u of rim)for(const v of rim){
   const point=centre.clone().add(new THREE.Vector3(u*size.x,v*size.y,0)).project(camera);
   if(!aimAtPixel(point))continue;
   if(chainSurface(ray,surfaces)!==group)continue;
   return point;
  }
 }
 return fallback;
}
window.prototypeState=(options={})=>{
 const topDepth=Math.max(...[...groups.values()].map(group=>group.userData.depth??0));
 const board=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();
 const selectable=pickableGroups();
 const lime=usesLimeReference();
 const probeTypes=options.types&&new Set(options.types);
 const items=[...groups.values()].map(group=>{
  const {id,type,depth=0}=group.userData;
  let sample=group.position.clone().project(camera),clickable=false;
  if(selectable.includes(group)&&(!probeTypes||probeTypes.has(type))&&(!options.topOnly||depth===topDepth)){
   const point=visiblePickPoint(group,selectable,board,ray,lime);
   if(point){sample=point;clickable=true;}
  }
  return {id,type,assetRevision:group.userData.assetRevision,assetKind:group.userData.assetKind,featured:group.userData.featured??false,visualType:visualType(type),solid:group.children.length>0&&!group.userData.referenceModel,depth,clickable,x:Math.round(board.left+(sample.x+1)*board.width/2),y:Math.round(board.top+(1-sample.y)*board.height/2)};
 });
 return {level:state.level,variant:state.config.variant,...(state.config.layout?.juiceStand?{juicePours:[...state.juicePours],juiceCharges:juiceCharges(state),juiceBellUsed:Boolean(state.juiceBellUsed),juiceBellGroups:state.juiceBellGroups??0}:{}),layoutStatus:state.config.layoutStatus,zoom:boardZoom,
  title:state.config.title,frozen:state.frozen,source:state.config.source,status:state.status,remaining:state.remaining,
  tray:state.tray.map(item=>({...item})),collected:[...state.collected],goals:state.goals,uses:{...state.uses},items};
};

window.tripoRuntime=()=>({...tripoAssetStatus(),household:householdAssetStatus(),level:state.level,status:state.status,benchmarkReport,drawTotal,frameSamples:frameTimes.length,frameMedianMs:percentile(frameTimes,.5),frameP95Ms:percentile(frameTimes,.95),renderSubmitP95Ms:percentile(renderTimes,.95),viewport:[innerWidth,innerHeight],drop:drop?{seconds:drop.elapsed,impacts:contactImpacts}:null,lastDrop,contactImpacts,contactMoving,active:[...groups.values()].filter(g=>g.userData.tripo).length,triangles:renderer.info.render.triangles,drawCalls:renderer.info.render.calls,textures:renderer.info.memory.textures,geometries:renderer.info.memory.geometries,pixelRatio:renderer.getPixelRatio(),mobileProfile});

if(requested.has('qa')){const panel=document.createElement('pre');panel.id='render-stats';panel.style.cssText='position:fixed;bottom:0;left:0;z-index:99;background:#fff;padding:8px;font-size:11px;pointer-events:none';document.body.append(panel);setInterval(()=>panel.textContent=JSON.stringify(window.tripoRuntime()),1000);}

if(requested.has('qa')){const capture=document.createElement('button');capture.id='capture-scene';capture.textContent='检查盘面图';capture.style.cssText='position:fixed;top:0;right:0;z-index:100';const img=document.createElement('img');img.id='captured-scene';img.style.display='none';capture.onclick=()=>{pileInstances.sync();syncChainButtons();renderer.render(scene,camera);img.src=canvas.toDataURL('image/png');};document.body.append(capture,img);}

function percentile(values,p){if(!values.length)return null;return Math.round([...values].sort((a,b)=>a-b)[Math.floor((values.length-1)*p)]*100)/100;}
if(requested.has('qa')){const stress=document.createElement('button');stress.id='stress-render';stress.textContent='连续渲染测试10秒';stress.style.cssText='position:fixed;top:28px;right:0;z-index:100';stress.onclick=()=>{frameTimes.length=0;renderTimes.length=0;benchmarkUntil=performance.now()+10000;};document.body.append(stress);}
if(requested.has('qa')&&canvas.captureStream&&window.MediaRecorder){
 const record=document.createElement('button');record.textContent='录制盘面6秒';record.style.cssText='position:fixed;top:66px;right:0;z-index:100';
 const video=document.createElement('a');video.id='recorded-scene';video.hidden=true;
 record.onclick=()=>{record.disabled=true;recordUntil=performance.now()+6000;const stream=canvas.captureStream(30),mimeType=['video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));const recorder=new MediaRecorder(stream,mimeType?{mimeType}:{}),chunks=[];
 recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const reader=new FileReader();reader.onload=()=>{video.href=reader.result;video.textContent=recorder.mimeType;record.disabled=false;};reader.readAsDataURL(new Blob(chunks,{type:recorder.mimeType}));};recorder.start();setTimeout(()=>recorder.stop(),6000);
 };document.body.append(record,video);
}
