# Home banner

MinneTrail 1.7.15 adds one fixed 320×50 banner beneath the Home scroll area, above the system navigation inset. It is labelled Annons/Advertisement, separated from controls, and hidden before a profile exists, in settings, when Home loses focus, in the background, on screens narrower than 320dp, or while waiting after a loading failure. Missions, camera, album, colouring and slideshow have no banner.

The app and banner IDs are configured in app.config.js. They are public AdMob identifiers, not credentials. Debug builds use Google's fixed-size test banner; release builds use the configured publisher banner. No mediation adapters, fullscreen ads, analytics package or rewards for ad interaction are added.

Before SDK initialization, requests receive child age treatment (TFAT CHILD), COPPA/under-age flags, maximum content rating G and non-personalized banner requests. UMP is queried with under-age treatment; only canRequestAds=true permits initialization. Privacy errors/denial hide the banner and do not block the app. Version 1.7.16 retries preparation and banner failures after 60 and 120 seconds, at most three automatic attempts per failure sequence, only while Home is visible and the app is active. Failed preparation is no longer cached until process restart. An initialized SDK is reused. Successful loading resets the failure count. Stale callbacks from a previous request are ignored. No profile name, photos, missions or location data are attached by MinneTrail. Measurement initialization is delayed in native config. Ad ID and AdServices identifier/topic/attribution permissions are removed from both distributions.

Dependency: react-native-google-mobile-ads 16.5.0 with Expo 54. expo-build-properties pins Kotlin 2.2.20 (supported by Expo 54’s KSP lookup), which can read the Kotlin 2.3 metadata in Google Mobile Ads 25.4.0. The previous default Kotlin 2.1 rejected that metadata. A local Expo plugin also pins the root Kotlin Gradle plugin classpath to 2.2.20 so React Native’s older transitive compiler cannot override the property. Both transformations are idempotent and reject a changed template. This pinned release's JS age enum is lowercase while its Android bridge compares uppercase. scripts/ci/patch-admob-age.cjs normalizes that single native switch during npm postinstall, is idempotent and fails if the pinned bridge changes. The upstream copyright/license remain in place. Review/remove this workaround when upgrading the dependency.

Checks: node scripts/check-admob.cjs covers ordering, privacy failures, focus/background state, identifier blocking, bilingual labels, banner failure and native bridge normalization. Expo prebuild confirms APPLICATION_ID, DELAY_APP_MEASUREMENT_INIT and permission-removal markers. The Windows builder includes the ad check and still defaults to APK only.

Publisher setup before Google Play distribution: declare that the app contains ads, review the target audience/Families and Data safety answers for Google Mobile Ads, keep the linked privacy policy current, and configure the app's privacy messaging in AdMob. Actual delivery depends on AdMob account/app approval and available inventory. This configuration is not a certification of compliance.

Primary references checked 2026-12-12:
- https://developers.google.com/admob/android/targeting
- https://support.google.com/admob/answer/6223431
- https://developers.google.com/admob/android/test-ads
- https://docs.page/invertase/react-native-google-mobile-ads/installation/expo
- https://docs.page/invertase/react-native-google-mobile-ads/initialization
- https://docs.page/invertase/react-native-google-mobile-ads/european-user-consent


## Troubleshooting from 1.7.16

About now shows the last advertisement status, failure stage/code and SDK message (transient memory only). A parent can request another attempt or use Google's fixed-size test banner, then return to Home. Test mode is not persisted across app restarts. Both test and live modes use the same child/privacy flags and require UMP to permit requests; the test does not bypass privacy. Buttons use the existing settings parent gate in the Play edition. Test banner delivery validates integration separately from live inventory/account readiness, but still depends on network and SDK/UMP availability.

The runtime deduplicates concurrent initialization, applies bounded backoff and cancels retry timers on background, settings, lost focus and unmount. Manual retries are throttled to prevent duplicate taps. Mission/album/XP storage is untouched.
