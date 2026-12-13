const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),ts=require('typescript');
function load(file,mocks={}){const e={};new Function('exports','require','__DEV__','setTimeout','clearTimeout',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText)(e,n=>{if(n in mocks)return mocks[n];throw Error(n)},false,mocks.__timers?.setTimeout||setTimeout,mocks.__timers?.clearTimeout||clearTimeout);return e;}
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

 const {createAdRuntime}=load('src/ad-runtime.ts',{'./admob-policy':policy});
 let now=1000,checks=0,init=0,allow=false;
 const runtime=createAdRuntime({configure:client.configure,consentInfo:async()=>{checks++;return{canRequestAds:allow}},initialize:async()=>{init++}},()=>now);
 let notices=0;const unsubscribe=runtime.subscribe(()=>notices++);
 const pendingPrepare=runtime.prepare();assert.equal(runtime.prepare(),pendingPrepare,'preparation is single-flight');
 assert.equal(await pendingPrepare,false);assert.equal(runtime.getSnapshot().phase,'blocked');assert.equal(runtime.getSnapshot().detail,'');assert.equal(init,0);
 assert.equal(await runtime.prepare(),false);assert.equal(checks,1,'privacy denial must not be bypassed');
 now+=60000;assert(runtime.retryAutomatically());allow=true;
 assert.equal(await runtime.prepare(),true);assert.equal(init,1);assert.equal(checks,2,'a denied preparation is not permanently cached');
 let request=runtime.getSnapshot().requestId;
 runtime.failed(request,{code:'googleMobileAds/error-code-no-fill',message:'No inventory'});
 assert.equal(runtime.getSnapshot().phase,'noFill');assert.equal(runtime.getSnapshot().code,'googleMobileAds/error-code-no-fill');
 assert.equal(runtime.getSnapshot().failures,2);assert.equal(runtime.getSnapshot().retryAt,now+120000);
 assert.equal(runtime.retryAutomatically(),false);now+=120000;assert(runtime.retryAutomatically());
 assert.equal(await runtime.prepare(),true);assert.equal(init,1,'banner retries reuse the initialized SDK');
 runtime.failed(request,{code:'stale'});assert.equal(runtime.getSnapshot().phase,'loading','ignore callbacks from an old request');
 request=runtime.getSnapshot().requestId;runtime.failed(request,{code:'network',message:'offline'});
 assert.equal(runtime.getSnapshot().retryAt,0,'automatic attempts are bounded');assert.equal(runtime.getSnapshot().failures,3);
 now+=300000;assert.equal(runtime.retryAutomatically(),false);assert.equal(await runtime.prepare(),false,'focus changes cannot bypass the retry limit');
 assert(runtime.retryManually(true));assert.equal(runtime.retryManually(false),false,'manual double taps are throttled');
 await runtime.prepare();assert.equal(runtime.getSnapshot().testMode,true);assert.equal(init,1);
 runtime.loaded(runtime.getSnapshot().requestId);assert.equal(runtime.getSnapshot().phase,'loaded');assert.equal(runtime.getSnapshot().failures,0);
 unsubscribe();const count=notices;now+=5000;runtime.retryManually(false);assert.equal(notices,count);
 let offline=true;const recover=createAdRuntime({...client,consentInfo:async()=>{if(offline)throw {code:'privacy-network',message:'offline'};return {canRequestAds:true}}},()=>now);
 assert.equal(await recover.prepare(),false);assert.equal(recover.getSnapshot().stage,'privacy');assert.equal(recover.getSnapshot().code,'privacy-network');
 offline=false;assert(recover.retryManually());assert.equal(await recover.prepare(),true,'transient UMP errors recover without app restart');
 // Exercise the actual footer and About diagnostics with deterministic hook/timer mocks.
 let slots=[],cursor=0,pending=[],focusedCallback,listener,width=360,requests=0,underAge,initializes=0,timerId=0;
 const timers=new Map();const timerApi={setTimeout:(fn,delay)=>{const id=++timerId;timers.set(id,{fn,delay});return id},clearTimeout:id=>timers.delete(id)};
 const hooks={useRef:v=>{const i=cursor++;if(!(i in slots))slots[i]={current:v};return slots[i]},useState:v=>{const i=cursor++;if(!(i in slots))slots[i]=typeof v==='function'?v():v;return[slots[i],n=>slots[i]=typeof n==='function'?n(slots[i]):n]},useCallback:fn=>fn,useSyncExternalStore:(_,get)=>get(),useEffect:(fn,deps)=>{const i=cursor++;if(!slots[i]||deps.some((d,j)=>d!==slots[i].deps[j]))pending.push(()=>{slots[i]?.cleanup?.();slots[i]={deps,cleanup:fn()}})}};
 const jsx={jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})};
 const ads=()=>({setRequestConfiguration:async settings=>assert.equal(settings.tagForChildDirectedTreatment,true),initialize:async()=>{initializes++}});
 const constants={default:{expoConfig:{extra:{admobBannerId:'live-banner'}}}};
 const screen=load('src/ad-banner.tsx',{'react':hooks,'react/jsx-runtime':jsx,'expo-router':{useFocusEffect:fn=>focusedCallback=fn},'react-native':{AppState:{currentState:'active',addEventListener:(_,fn)=>{listener=fn;return{remove(){listener=undefined}}}},Platform:{OS:'android'},Text:'Text',View:'View',useWindowDimensions:()=>({width})},'expo-constants':constants,'react-native-google-mobile-ads':{default:ads,AgeRestrictedTreatment:{CHILD:'child'},BannerAd:'BannerAd',BannerAdSize:{BANNER:'BANNER'},MaxAdContentRating:{G:'G'},AdsConsent:{requestInfoUpdate:async options=>{requests++;underAge=options.tagForUnderAgeOfConsent;return{canRequestAds:true}}}},'./admob-policy':policy,'./ad-runtime':{createAdRuntime},'./ui':{Button:'Button',styles:{}},__timers:timerApi});
 let visible=true,language='sv';function render(){cursor=0;pending=[];const out=screen.HomeAdBanner({language,visible});pending.forEach(fn=>fn());return out}async function flush(){await new Promise(r=>setImmediate(r))}function nodes(n){if(!n||typeof n!=='object')return[];return[n,...(Array.isArray(n.props?.children)?n.props.children:[n.props?.children]).flatMap(nodes)]}
 assert.equal(render(),null);assert.equal(requests,0,'unfocused screen cannot initialize ads');
 const blur=focusedCallback();render();await flush();let tree=render();assert.equal(requests,1);assert.equal(underAge,true);assert.equal(initializes,1);
 let banner=nodes(tree).find(n=>n.type==='BannerAd');assert(banner);assert.equal(banner.props.unitId,'live-banner');assert.equal(banner.props.requestOptions.requestNonPersonalizedAdsOnly,true);
 assert(nodes(tree).some(n=>n.props?.children==='Annons'));language='en';assert(nodes(render()).some(n=>n.props?.children==='Advertisement'));
 banner.props.onAdFailedToLoad({code:'googleMobileAds/error-code-no-fill',message:'No inventory'});assert.equal(render(),null);assert.equal(timers.size,1);
 const status=screen.adRuntime.getSnapshot();assert.equal(status.phase,'noFill');
 for(const lang of ['sv','en']){const diag=screen.AdDiagnostics({language:lang,canRetry:true,onRetry(){}});assert(nodes(diag).some(n=>n.props?.children===policy.adCopy[lang].phases.noFill));assert(nodes(diag).some(n=>n.props?.title===policy.adCopy[lang].test));}
 listener('background');assert.equal(render(),null);assert.equal(timers.size,0,'background cancels retry timer');listener('active');render();assert.equal(timers.size,1);
 visible=false;render();assert.equal(timers.size,0,'settings cancel automatic retry');visible=true;
 assert(screen.adRuntime.retryManually(true));render();await flush();tree=render();
 banner=nodes(tree).find(n=>n.type==='BannerAd');assert(banner);assert.equal(banner.props.unitId,'ca-app-pub-3940256099942544/6300978111');assert.equal(underAge,true);assert.equal(initializes,1);
 banner.props.onAdLoaded();assert.equal(screen.adRuntime.getSnapshot().phase,'loaded');
 visible=false;render();banner.props.onAdFailedToLoad({code:'stale-hidden'});assert.equal(screen.adRuntime.getSnapshot().phase,'loaded','ignore callbacks from hidden native views');visible=true;
 width=319;assert.equal(render(),null);width=360;blur();assert.equal(render(),null);
 for(const slot of slots)slot?.cleanup?.();assert.equal(timers.size,0,'unmount clears pending timers');
 const home=fs.readFileSync('app/index.tsx','utf8');assert(home.includes('visible={Boolean(profile) && !settings}'));assert(home.includes("authorize('settings') && adRuntime.retryManually(test)"));
 const ui=fs.readFileSync('src/ui.tsx','utf8');assert(ui.indexOf('</ScrollView>')<ui.indexOf('{footer}'),'footer must not overlay scrolling mission controls');
 assert.deepEqual(Object.keys(policy.adCopy.sv.phases).sort(),Object.keys(policy.adCopy.en.phases).sort());
 console.log('AdMob passed: child/privacy flags, denial/network recovery without restart, single-flight SDK init, bounded backoff/manual retries, stale callbacks, no-fill diagnostics, focus/background/settings cleanup, Google test mode, SV/EN labels and separate footer.');
})().catch(e=>{console.error(e);process.exitCode=1});
