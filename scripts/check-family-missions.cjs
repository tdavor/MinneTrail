const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),ts=require('typescript');
const cache=new Map();
function load(file){
 file=path.resolve(file);if(cache.has(file))return cache.get(file);
 const out={};cache.set(file,out);
 new Function('exports','require',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText)(out,name=>{
  if(name.startsWith('.'))return load(path.resolve(path.dirname(file),name+'.ts'));
  throw Error('Unexpected import '+name);
 });return out;
}
const {missions,categories}=load('src/missions.ts');
const {missionScoringCopy,missionPointLevels}=load('src/mission-points.ts');
const {familyRewards,rewardCoupon,initialRewards,reachedMilestones,currentRun,totalXP,missionXP,rewardsCopy}=load('src/rewards.ts');
const {completeMission,restoreFamily}=load('src/journal.ts');
const {memoryTitle}=load('src/memory-labels.ts');
const {guideCopy}=load('src/city-copy.ts');
const family=missions.filter(item=>item.category==='family');
assert.equal(missions.length,35);assert.equal(new Set(missions.map(item=>item.id)).size,35);
assert.deepEqual(missions.slice(0,25).map(item=>item.id),Array.from({length:25},(_,i)=>i+1));
assert.deepEqual(family.map(item=>item.id),[26,27,28,29,30,31,32,33,34,35]);
assert.deepEqual(family.map(item=>item.xp),[90,120,120,90,90,90,120,90,60,120]);
assert.equal(missions[0].title.en,'The Giant Leaf');assert.equal(missions[24].title.en,'Star & Moon Gazer');
assert.deepEqual(missionPointLevels,[30,60,90,120]);
for(const mission of missions){assert(missionPointLevels.includes(mission.xp));assert.equal(missionXP([],mission.id,mission.xp),mission.xp);assert.equal(missionXP([{missionId:mission.id}],mission.id,mission.xp),mission.xp/2);}
for(const language of ['sv','en']){
 assert(categories.family[language]);assert(guideCopy[language].suggestPlace.includes('tdavor@gmail.com'));
 for(const mission of family){
  assert(mission.title[language]&&mission.description[language]&&mission.duration[language]&&mission.supplies[language]);
  assert.equal(mission.steps[language].length,4);for(const step of mission.steps[language])assert(step.length>30);
  assert(missionScoringCopy[language].tiers[mission.xp]);
 }
 for(const reward of familyRewards){assert(reward.title[language]&&reward.text[language]);assert.equal(rewardCoupon(reward.id,language).label,reward.title[language]);}
 assert.equal(rewardCoupon('fika',language).text,rewardsCopy[language].fikaDefault);
 assert.equal(rewardCoupon('ticket',language).text,rewardsCopy[language].ticketDefault);
}
assert.deepEqual(familyRewards.map(item=>item.milestone),[300,600,1000,1000,1500]);
const oldMemory={id:'old',missionId:1,xp:550,date:'2026-12-01',photo:'old.jpg',story:'Kept story',coloredPhoto:'artwork-kept.jpg'};
const oldPlayer={id:'a',profile:{name:'Alex',avatar:'fox'},memories:[oldMemory],rewards:{...initialRewards,unlocked:[300],accessories:['binoculars'],captain:false,favorite:'old',texts:{fika:'Our old fika',ticket:'Our old ticket',choice:'My chosen outing'}}};
const draft={id:'new',missionId:26,date:'2026-12-11T12:00:00Z',photo:'new.jpg'};
const result=completeMission(oldPlayer,draft);
assert.deepEqual(completeMission({...oldPlayer,memories:[{...oldMemory,xp:470}],visitedLandmarks:['poseidon']},draft).unlocked,[600]);
assert.equal(result.earned,90);assert.deepEqual(result.unlocked,[600]);assert.equal(result.player.memories[1],oldMemory);
assert.equal(totalXP(result.player.memories),640);assert.equal(result.player.rewards.texts,oldPlayer.rewards.texts);
assert.equal(result.player.rewards.favorite,'old');assert.deepEqual(result.player.rewards.accessories,['binoculars']);
assert.equal(completeMission(result.player,draft).player,result.player);assert.deepEqual(completeMission(result.player,draft).unlocked,[]);
assert.equal(completeMission(result.player,{...draft,id:'repeat'}).earned,45);
assert.equal(completeMission(oldPlayer,{...draft,id:'old-repeat',missionId:1}).earned,15);
assert.equal(completeMission({...oldPlayer,previousRunCount:1},{...draft,id:'restart',missionId:1}).earned,30);
assert.throws(()=>completeMission({...oldPlayer,rewards:initialRewards},{...draft,missionId:21}),/unavailable/);
assert.throws(()=>completeMission(oldPlayer,{...draft,missionId:999}),/unavailable/);
assert.equal(memoryTitle(result.player.memories[0],'en'),family[0].title.en);
assert.equal(memoryTitle(result.player.memories[0],'sv'),family[0].title.sv);
const second={id:'b',profile:{name:'Other',avatar:'moose'},memories:[],rewards:initialRewards};
const restored=restoreFamily(JSON.parse(JSON.stringify({version:2,language:'sv',activeId:'a',players:[result.player,second]})));
assert.equal(restored.players[0].memories[1].xp,550);assert.equal(restored.players[0].memories[1].story,'Kept story');
assert.equal(restored.players[0].memories[1].coloredPhoto,'artwork-kept.jpg');assert.equal(restored.players[0].rewards.texts.choice,'My chosen outing');
assert.deepEqual(restored.players[0].rewards.unlocked,[300,600]);assert.equal(restored.players[1].memories.length,0);
const v1=restoreFamily({version:1,language:'en',profile:oldPlayer.profile,memories:[oldMemory],rewards:oldPlayer.rewards});
assert.equal(v1.players[0].memories[0].xp,550);assert.equal(v1.players[0].rewards.texts.fika,'Our old fika');

// Render the real screens and exercise family selection, camera/save and coupon editing.
let language='en',player,slots=[],cursor=0,savedPhoto,uuid=0;
function fresh(){player={id:'ui',profile:{name:'Alex',avatar:'fox'},memories:[],rewards:{...initialRewards,texts:{}}};slots=[];cursor=0;}
const uiCache=new Map();
const react={useState:initial=>{const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return[slots[i],v=>{slots[i]=typeof v==='function'?v(slots[i]):v}];},useRef:initial=>{const i=cursor++;return slots[i]??(slots[i]={current:initial});},useEffect:()=>{}};
function uiLoad(file){
 file=path.resolve(file);if(uiCache.has(file))return uiCache.get(file);
 if(file.endsWith(path.join('src','ui.tsx')))return {Button:'Button',Chip:'Chip',Page:'Page',ExplorerAvatar:'ExplorerAvatar',styles:{},colors:{}};
 if(file.endsWith(path.join('src','distribution.ts')))return {isPlayBuild:true};
 if(file.endsWith(path.join('src','location.ts')))return {locate:async()=>undefined};
 if(file.endsWith(path.join('src','parent-gate.tsx')))return {useParentalGate:()=>({authorize:async()=>true})};
 if(file.endsWith(path.join('src','memory.tsx')))return {MemoryPhoto:'MemoryPhoto'};
 if(file.endsWith(path.join('src','store.tsx')))return {
  savePhoto:(uri,name)=>{savedPhoto={uri,name};},
  useJournal:()=>({journal:{...player,language},xp:totalXP(player.memories),activeMemories:currentRun(player.memories),
   addMemory:async draft=>{const result=completeMission(player,draft);player=result.player;return result;},
   updateRewards:async change=>{player={...player,rewards:change(player.rewards)};},
  }),
 };
 const out={};uiCache.set(file,out);
 new Function('exports','require',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText)(out,name=>{
  if(name==='react')return react;
  if(name==='react/jsx-runtime')return {jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props}),Fragment:'Fragment'};
  if(name==='react-native')return {Text:'Text',View:'View',Image:'Image',Pressable:'Pressable',TextInput:'TextInput',Modal:'Modal',Alert:{alert(){}},Linking:{openSettings:async()=>{}},BackHandler:{addEventListener:()=>({remove(){}})}};
  if(name==='@expo/vector-icons/Ionicons')return {default:'Icon'};
  if(name==='expo-router')return {router:{back(){},push(){},replace(){}}};
  if(name==='expo-crypto')return {randomUUID:()=>`family-photo-${++uuid}`};
  if(name==='expo-image-picker')return {requestCameraPermissionsAsync:async()=>({granted:true}),launchCameraAsync:async()=>({canceled:false,assets:[{uri:'file:///family.jpg',mimeType:'image/jpeg'}]})};
  if(name==='expo-location')return {};
  if(name==='expo-sharing')return {isAvailableAsync:async()=>true,shareAsync:async()=>{}};
  if(name==='react-native-view-shot')return {captureRef:async()=>''};
  if(name.startsWith('.')){const base=path.resolve(path.dirname(file),name);return uiLoad(fs.existsSync(base+'.ts')?base+'.ts':base+'.tsx');}
  throw Error('Unexpected UI import '+name);
 });return out;
}
function nodes(node){if(!node||typeof node!=='object')return[];if(Array.isArray(node))return node.flatMap(nodes);return[node,...nodes(node.props?.children)];}
function text(node){if(node==null||typeof node==='boolean')return '';if(typeof node==='string'||typeof node==='number')return String(node);if(Array.isArray(node))return node.map(text).join(' ');return [node.props?.title,node.props?.label,text(node.props?.children)].filter(Boolean).join(' ');}
const MissionScreen=uiLoad('app/mission.tsx').default,RewardsScreen=uiLoad('app/rewards.tsx').default;
const {copy}=load('src/text.ts');
function render(screen){cursor=0;return screen();}
function button(tree,title){const item=nodes(tree).find(n=>n.type==='Button'&&n.props.title===title);assert(item,'Missing button '+title);return item.props;}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 const random=Math.random;Math.random=()=>0;
 try {
  for(const lang of ['sv','en']){
   language=lang;fresh();let tree=render(MissionScreen);
   const chip=nodes(tree).find(n=>n.type==='Chip'&&n.props.label===categories.family[lang]);assert(chip);chip.props.onPress();
   tree=render(MissionScreen);assert(text(tree).includes(family[0].title[lang]));
   for(const step of family[0].steps[lang])assert(text(tree).includes(step));
   for(const points of missionPointLevels)assert(text(tree).includes(missionScoringCopy[lang].tiers[points]));
   button(tree,copy[lang].camera).onPress();await flush();tree=render(MissionScreen);
   assert(nodes(tree).some(n=>n.type==='Image'));button(tree,copy[lang].skip).onPress();await flush();
   assert.equal(player.memories[0].missionId,26);assert.equal(player.memories[0].xp,90);assert.equal(player.memories[0].photo,savedPhoto.name);
   assert.equal(memoryTitle(player.memories[0],lang),family[0].title[lang]);
   // Locked tiers do not show redeemable/editable family coupons.
   fresh();assert.equal(nodes(render(RewardsScreen)).filter(n=>n.type==='Pressable'&&n.props.delayLongPress===3000).length,0);
   player={...oldPlayer,rewards:{...oldPlayer.rewards,unlocked:reachedMilestones(1500),texts:{...oldPlayer.rewards.texts}}};slots=[];
   const r=rewardsCopy[lang];tree=render(RewardsScreen);assert(text(tree).includes(r.familyIntro));
   assert.equal(nodes(tree).filter(n=>n.type==='Pressable'&&n.props.delayLongPress===3000).length,7);
   for(const reward of familyRewards){
    tree=render(RewardsScreen);const label=reward.title[lang];
    const card=nodes(tree).find(n=>n.type==='View'&&Array.isArray(n.props?.children)&&n.props.children.some(c=>c?.type==='Text'&&c.props.children===label));assert(card,'Missing coupon '+label);
    nodes(card).find(n=>n.type==='Pressable'&&n.props.delayLongPress===3000).props.onLongPress();
    tree=render(RewardsScreen);const input=nodes(tree).find(n=>n.type==='TextInput'&&n.props.accessibilityLabel===label);assert(input);input.props.onChangeText('Family choice '+reward.id);
    button(render(RewardsScreen),r.save).onPress();await flush();assert.equal(player.rewards.texts[reward.id],'Family choice '+reward.id);
   }
   assert.equal(player.rewards.texts.fika,'Our old fika');assert.equal(player.rewards.texts.ticket,'Our old ticket');
   assert.equal(player.rewards.favorite,'old');
  }
 } finally {Math.random=random;}
 console.log('Family missions passed: 10 bilingual projects, four XP tiers, existing XP/reward migration, repeat/double-tap rules, camera/album completion and five editable reward coupons in both languages.');
})().catch(error=>{console.error(error);process.exitCode=1;});
