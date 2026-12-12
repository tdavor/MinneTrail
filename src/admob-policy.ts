// Configure every request before SDK initialization; never pass child/profile data.
export const childAdConfiguration = {
  ageRestrictedTreatment: 'child' as const,
  tagForChildDirectedTreatment: true,
  tagForUnderAgeOfConsent: true,
  maxAdContentRating: 'G' as const,
};
export const childBannerRequest = { requestNonPersonalizedAdsOnly: true };
export const adCopy = {
  sv: { label: 'Annons', privacy: 'Om annonser', detail: 'På startskärmen kan en liten annons från Google AdMob visas. Annonsförfrågningar märks för barn och skickas utan barnets namn, foton eller uppdrag från appen.' },
  en: { label: 'Advertisement', privacy: 'About advertisements', detail: 'A small Google AdMob banner may appear on the home screen. Ad requests are marked for children and do not include the child’s name, photos or missions from the app.' },
};

type AdsClient = {
  configure: (settings: typeof childAdConfiguration) => Promise<unknown>;
  consentInfo: () => Promise<{ canRequestAds: boolean }>;
  initialize: () => Promise<unknown>;
};
export async function initializeChildAds(client: AdsClient): Promise<boolean> {
  await client.configure(childAdConfiguration);
  const consent = await client.consentInfo();
  if (!consent.canRequestAds) return false;
  await client.initialize();
  return true;
}
