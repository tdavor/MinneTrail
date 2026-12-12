import Constants from 'expo-constants';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { AppState, Platform, Text, useWindowDimensions, View } from 'react-native';
import mobileAds, { AgeRestrictedTreatment, AdsConsent, BannerAd, BannerAdSize, MaxAdContentRating } from 'react-native-google-mobile-ads';
import type { Language } from './missions';
import { adCopy, childBannerRequest, initializeChildAds } from './admob-policy';

let initialization: Promise<boolean> | undefined;
function prepareAds(): Promise<boolean> {
  if (!initialization) {
    initialization = initializeChildAds({
      configure: settings => mobileAds().setRequestConfiguration({ ...settings, ageRestrictedTreatment: AgeRestrictedTreatment.CHILD, maxAdContentRating: MaxAdContentRating.G }),
      // All profiles are children: do not ask a child to accept an adult consent form.
      // If UMP cannot permit requests (including offline/errors), show no banner.
      consentInfo: () => AdsConsent.requestInfoUpdate({ tagForUnderAgeOfConsent: true }),
      initialize: () => mobileAds().initialize(),
    }).catch(() => false);
  }
  return initialization;
}

export function HomeAdBanner({ language, visible }: { language: Language; visible: boolean }) {
  const { width } = useWindowDimensions();
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => setActive(state === 'active'));
    return () => subscription.remove();
  }, []);
  const enabled = visible && focused && active && Platform.OS === 'android' && width >= 320;
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    void prepareAds().then(value => { if (alive) setReady(value); });
    return () => { alive = false; };
  }, [enabled]);
  const bannerId = __DEV__ ? 'ca-app-pub-3940256099942544/6300978111' : Constants.expoConfig?.extra?.admobBannerId;
  if (!enabled || !ready || failed || typeof bannerId !== 'string') return null;
  return <View style={{ alignItems: 'center', paddingTop: 16, paddingBottom: 8, gap: 6, borderTopWidth: 1, borderTopColor: '#DDDCC3' }}>
    <Text style={{ color: '#4D6559', fontSize: 11 }}>{adCopy[language].label}</Text>
    <View style={{ width: 320, height: 50 }}>
      <BannerAd unitId={bannerId} size={BannerAdSize.BANNER} requestOptions={childBannerRequest}
        onAdFailedToLoad={() => setFailed(true)} />
    </View>
  </View>;
}
