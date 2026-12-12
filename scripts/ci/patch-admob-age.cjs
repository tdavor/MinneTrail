// Pinned 16.5.0 exposes lowercase JS enum values but Android matches uppercase.
// Normalize only that switch; preserve upstream child treatment on Android.
const fs=require('node:fs'),path=require('node:path');
function normalize(source){
 const before='when (ageRestrictedTreatment) {';
 const after='when (ageRestrictedTreatment?.uppercase()) {';
 if(source.includes(after))return source;
 if(source.split(before).length!==2)throw Error('AdMob age-treatment bridge changed; review before building');
 return source.replace(before,after);
}
function patch(){
 const root=path.resolve(__dirname,'../../node_modules/react-native-google-mobile-ads');
 const version=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version;
 if(version!=='16.5.0')throw Error('Review AdMob age bridge patch when upgrading '+version);
 const file=path.join(root,'android/src/main/java/io/invertase/googlemobileads/ReactNativeGoogleMobileAdsModule.kt');
 const original=fs.readFileSync(file,'utf8'),updated=normalize(original);
 if(updated!==original)fs.writeFileSync(file,updated);
}
module.exports={normalize};
if(require.main===module)patch();
