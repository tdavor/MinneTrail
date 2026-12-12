const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),ts=require('typescript');
function load(file,mocks={}){const e={};new Function('exports','require','__DEV__',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText)(e,n=>{if(n in mocks)return mocks[n];throw Error(n)},false);return e;}
const policy=load('src/admob-policy.ts');
const {normalize}=require('./ci/patch-admob-age.cjs');
const {configure}=require('../plugins/with-admob-kotlin.cjs');
const gradle=configure("classpath('org.jetbrains.kotlin:kotlin-gradle-plugin')");
assert(gradle.includes('kotlin-gradle-plugin:2.2.20'));
assert.equal(configure(gradle),gradle);
assert.throws(()=>configure('changed build script'));

const fixture='when (ageRestrictedTreatment) { \"CHILD\" -> child }';
assert(normalize(fixture).includes('ageRestrictedTreatment?.uppercase()'));
assert.equal(normalize(normalize(fixture)),normalize(fixture));
assert.throws(()=>normalize('changed native bridge'));

const config=require('../app.config.js');
for(const distribution of ['github','play']){
 process.env.EXPO_PUBLIC_DISTRIBUTION=distribution;const c=config();
 assert.equal(c.plugins.find(p=>Array.isArray(p)&&p[0]==='expo-build-properties')[1].android.kotlinVersion,'2.2.20');
 const plugin=c.plugins.find(p=>Array.isArray(p)&&p[0]==='react-native-google-mobile-ads');
 assert.equal(plugin[1].androidAppId,'ca-app-pub-5491165047819615~4232739416');assert.equal(plugin[1].delayAppMeasurementInit,true);
 assert.equal(c.extra.admobBannerId,'ca-app-pub-5491165047819615/2728086056');
 for(const name of ['com.google.android.gms.permission.AD_ID','android.permission.ACCESS_ADSERVICES_AD_ID','android.permission.ACCESS_ADSERVICES_ATTRIBUTION','android.permission.ACCESS_ADSERVICES_TOPICS'])assert(c.android.blockedPermissions.includes(name));
}
delete process.env.EXPO_PUBLIC_DISTRIBUTION;
(async()=>{
 let events=[];const client={configure:async s=>{assert.deepEqual(s,{ageRestrictedTreatment:'child',tagForChildDirectedTreatment:true,tagForUnderAgeOfConsent:true,maxAdContentRating:'G'});events.push('configure')},consentInfo:async()=>{events.push('consent');return{canRequestAds:true}},initialize:async()=>events.push('initialize')};
 assert.equal(await policy.initializeChildAds(client),true);assert.deepEqual(events,['configure','consent','initialize']);
 events=[];assert.equal(await policy.initializeChildAds({...client,consentInfo:async()=>({canRequestAds:false})}),false);assert.deepEqual(events,['configure']);
 events=[];await assert.rejects(policy.initializeChildAds({...client,consentInfo:async()=>{throw Error('offline')}}),/offline/);assert.deepEqual(events,['configure']);
 events=[];await assert.rejects(policy.initializeChildAds({...client,configure:async()=>{throw Error('configuration')}}),/configuration/);assert.deepEqual(events,[]);
 assert.deepEqual(policy.childBannerRequest,{requestNonPersonalizedAdsOnly:true});
 // Exercise the real footer's focus, foreground, size, failure and unmount behaviour.
 let slots=[],cursor=0,pending=[],focusedCallback,listener,width=360,requests=0,underAge,initializes=0;
 const hooks={useState:v=>{const i=cursor++;if(!(i in slots))slots[i]=typeof v==='function'?v():v;return[slots[i],n=>slots[i]=typeof n==='function'?n(slots[i]):n]},useCallback:fn=>fn,useEffect:(fn,deps)=>{const i=cursor++;if(!slots[i]||deps.some((d,j)=>d!==slots[i].deps[j]))pending.push(()=>{slots[i]?.cleanup?.();slots[i]={deps,cleanup:fn()}})}};
 const jsx={jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})};
 const ads=()=>({setRequestConfiguration:async settings=>assert.equal(settings.tagForChildDirectedTreatment,true),initialize:async()=>{initializes++}});
 const screen=load('src/ad-banner.tsx',{'react':hooks,'react/jsx-runtime':jsx,'expo-router':{useFocusEffect:fn=>focusedCallback=fn},'react-native':{AppState:{currentState:'active',addEventListener:(_,fn)=>{listener=fn;return{remove(){listener=undefined}}}},Platform:{OS:'android'},Text:'Text',View:'View',useWindowDimensions:()=>({width})},'expo-constants':{default:{expoConfig:{extra:{admobBannerId:'live-banner'}}}},'react-native-google-mobile-ads':{default:ads,AgeRestrictedTreatment:{CHILD:'child'},BannerAd:'BannerAd',BannerAdSize:{BANNER:'BANNER'},MaxAdContentRating:{G:'G'},AdsConsent:{requestInfoUpdate:async options=>{requests++;underAge=options.tagForUnderAgeOfConsent;return{canRequestAds:true}}}},'./admob-policy':policy});
 let visible=true,language='sv';function render(){cursor=0;pending=[];const out=screen.HomeAdBanner({language,visible});pending.forEach(fn=>fn());return out}async function flush(){await new Promise(r=>setImmediate(r))}function nodes(n){if(!n||typeof n!=='object')return[];return[n,...(Array.isArray(n.props?.children)?n.props.children:[n.props?.children]).flatMap(nodes)]}
 assert.equal(render(),null);assert.equal(requests,0,'unfocused screen cannot initialize ads');
 const blur=focusedCallback();render();await flush();let tree=render();assert.equal(requests,1);assert.equal(underAge,true);assert.equal(initializes,1);
 let banner=nodes(tree).find(n=>n.type==='BannerAd');assert(banner);assert.equal(banner.props.unitId,'live-banner');assert.equal(banner.props.requestOptions.requestNonPersonalizedAdsOnly,true);
 assert(nodes(tree).some(n=>n.props?.children==='Annons'));language='en';assert(nodes(render()).some(n=>n.props?.children==='Advertisement'));
 listener('background');assert.equal(render(),null);listener('active');render();await flush();assert(nodes(render()).some(n=>n.type==='BannerAd'));assert.equal(initializes,1);
 width=319;assert.equal(render(),null);width=360;
 visible=false;assert.equal(render(),null);visible=true;blur();assert.equal(render(),null);
 focusedCallback();render();await flush();tree=render();banner=nodes(tree).find(n=>n.type==='BannerAd');banner.props.onAdFailedToLoad();assert.equal(render(),null);
 const home=fs.readFileSync('app/index.tsx','utf8');assert(home.includes('visible={Boolean(profile) && !settings}'));
 const ui=fs.readFileSync('src/ui.tsx','utf8');assert(ui.indexOf('</ScrollView>')<ui.indexOf('{footer}'),'footer must not overlay scrolling mission controls');
 console.log('AdMob passed: IDs, delayed measurement, blocked identifiers, child/non-personalized flags before init, privacy denial/errors, focus/background, narrow screens, hidden settings, load failure, SV/EN labels and separate footer.');
})().catch(e=>{console.error(e);process.exitCode=1});
