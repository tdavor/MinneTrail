const { withProjectBuildGradle } = require('expo/config-plugins');
// Expo's property also selects Compose/KSP. Pin the root plugin classpath so
// React Native's transitive older compiler cannot keep Kotlin at 2.1.
function configure(source) {
  const before="classpath('org.jetbrains.kotlin:kotlin-gradle-plugin')";
  const after="classpath('org.jetbrains.kotlin:kotlin-gradle-plugin:2.2.20')";
  if(source.includes(after))return source;
  if(source.split(before).length!==2)throw Error('Android Kotlin classpath template changed; review AdMob compatibility');
  return source.replace(before,after);
}
module.exports=config=>withProjectBuildGradle(config,config=>{
  if(config.modResults.language!=='groovy')throw Error('Expected the Expo Groovy root build script');
  config.modResults.contents=configure(config.modResults.contents);
  return config;
});
module.exports.configure=configure;
