const base = require('./app.json').expo;
const admobAppId = 'ca-app-pub-5491165047819615~4232739416';
const admobBannerId = 'ca-app-pub-5491165047819615/2728086056';
const adPermissions = ['com.google.android.gms.permission.AD_ID', 'android.permission.ACCESS_ADSERVICES_AD_ID', 'android.permission.ACCESS_ADSERVICES_ATTRIBUTION', 'android.permission.ACCESS_ADSERVICES_TOPICS'];
module.exports = () => {
  const play = process.env.EXPO_PUBLIC_DISTRIBUTION === 'play';
  const blocked = ['android.permission.ACCESS_FINE_LOCATION', 'android.permission.ACCESS_COARSE_LOCATION', 'android.permission.ACCESS_BACKGROUND_LOCATION', 'android.permission.REQUEST_INSTALL_PACKAGES'];
  return {
    ...base,
    extra: { ...base.extra, distribution: play ? 'play' : 'github', admobBannerId },
    android: { ...base.android,
      permissions: play ? base.android.permissions.filter(p => !['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION', 'ACCESS_BACKGROUND_LOCATION', 'REQUEST_INSTALL_PACKAGES'].includes(p)) : base.android.permissions,
      blockedPermissions: [...new Set([...(base.android.blockedPermissions || []), ...adPermissions, ...(play ? blocked : [])])],
    },
    plugins: [...(play ? base.plugins.filter(p => (Array.isArray(p) ? p[0] : p) !== 'expo-location') : base.plugins),
      ['react-native-google-mobile-ads', { androidAppId: admobAppId, delayAppMeasurementInit: true }],
      ['expo-build-properties', { android: { kotlinVersion: '2.2.20' } }], './plugins/with-admob-kotlin.cjs'],
  };
};
