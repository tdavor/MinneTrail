import Constants from 'expo-constants';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AppState, Platform, Text, useWindowDimensions, View } from 'react-native';
import mobileAds, { AgeRestrictedTreatment, AdsConsent, BannerAd, BannerAdSize, MaxAdContentRating } from 'react-native-google-mobile-ads';
import type { Language } from './missions';
import { adCopy, childBannerRequest } from './admob-policy';
import { createAdRuntime } from './ad-runtime';
import { Button, styles } from './ui';

export const adRuntime = createAdRuntime({
  configure: settings => mobileAds().setRequestConfiguration({ ...settings, ageRestrictedTreatment: AgeRestrictedTreatment.CHILD, maxAdContentRating: MaxAdContentRating.G }),
  consentInfo: () => AdsConsent.requestInfoUpdate({ tagForUnderAgeOfConsent: true }),
  initialize: () => mobileAds().initialize(),
});
function useAdStatus() { return useSyncExternalStore(adRuntime.subscribe, adRuntime.getSnapshot, adRuntime.getSnapshot); }

export function HomeAdBanner({ language, visible }: { language: Language; visible: boolean }) {
  const { width } = useWindowDimensions();
  const state = useAdStatus();
  const activeRequest = useRef<number | null>(null);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(AppState.currentState === 'active');
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', status => setActive(status === 'active'));
    return () => subscription.remove();
  }, []);
  const test = __DEV__ || state.testMode;
  const bannerId = test ? 'ca-app-pub-3940256099942544/6300978111' : Constants.expoConfig?.extra?.admobBannerId;
  const enabled = visible && focused && active && Platform.OS === 'android' && width >= 320;
  useEffect(() => {
    if (!enabled) return;
    if (typeof bannerId !== 'string' || !bannerId.trim()) {
      adRuntime.configurationFailed({ code: 'missing-banner-id' });
      return;
    }
    void adRuntime.prepare();
  }, [enabled, state.retryGeneration, bannerId]);
  useEffect(() => {
    if (!enabled || !state.retryAt) return;
    const timer = setTimeout(() => adRuntime.retryAutomatically(), Math.max(0, state.retryAt - Date.now()));
    return () => clearTimeout(timer);
  }, [enabled, state.retryAt]);
  const showBanner = enabled && ['loading', 'loaded'].includes(state.phase) && typeof bannerId === 'string';
  activeRequest.current = showBanner ? state.requestId : null;
  if (!showBanner || typeof bannerId !== 'string') return null;
  const requestId = state.requestId;
  return <View style={{ alignItems: 'center', paddingTop: 16, paddingBottom: 8, gap: 6, borderTopWidth: 1, borderTopColor: '#DDDCC3' }}>
    <Text style={{ color: '#4D6559', fontSize: 12 }}>{test ? adCopy[language].testLabel : adCopy[language].label}</Text>
    <View style={{ width: 320, height: 50 }}>
      <BannerAd key={requestId} unitId={bannerId} size={BannerAdSize.BANNER} requestOptions={childBannerRequest}
        onAdLoaded={() => { if (activeRequest.current === requestId) adRuntime.loaded(requestId); }}
        onAdFailedToLoad={error => { if (activeRequest.current === requestId) adRuntime.failed(requestId, error); }} />
    </View>
  </View>;
}

export function AdDiagnostics({ language, canRetry, onRetry }: { language: Language; canRetry: boolean; onRetry: (test: boolean) => void }) {
  const state = useAdStatus();
  const t = adCopy[language];
  return <View style={{ gap: 8 }}>
    <Text style={styles.heading}>{t.statusTitle}</Text>
    <Text accessibilityLiveRegion="polite" style={styles.small}>{t.phases[state.phase]}</Text>
    {['error', 'blocked', 'noFill'].includes(state.phase) && <Text style={styles.small}>{t.stageLabel}: {t.stages[state.stage]}</Text>}
    {state.code && <Text selectable style={styles.small}>{t.errorCode}: {state.code}</Text>}
    {state.detail && <Text selectable style={styles.small}>{state.detail}</Text>}
    {state.retryAt > 0 && <Text style={styles.small}>{t.retryNotice}</Text>}
    {state.testMode && <Text style={styles.small}>{t.testNotice}</Text>}
    <Button title={t.retry} icon="reload" tone="quiet" disabled={!canRetry || state.phase === 'preparing'} onPress={() => onRetry(false)} />
    <Button title={t.test} icon="flask-outline" tone="quiet" disabled={!canRetry || state.phase === 'preparing'} onPress={() => onRetry(true)} />
  </View>;
}
