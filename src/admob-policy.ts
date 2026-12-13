// Configure every request before SDK initialization; never pass child/profile data.
export const childAdConfiguration = {
  ageRestrictedTreatment: 'child' as const,
  tagForChildDirectedTreatment: true,
  tagForUnderAgeOfConsent: true,
  maxAdContentRating: 'G' as const,
};
export const childBannerRequest = { requestNonPersonalizedAdsOnly: true };
export const adCopy = {
  sv: { label: 'Annons', testLabel: 'Testannons', statusTitle: 'Annonsstatus', stageLabel: 'Steg', stages: { configuration: 'Annonsinställningar', privacy: 'Integritetskontroll', initialization: 'Start av annonstjänsten', banner: 'Hämtning av annons' }, errorCode: 'Felkod', retry: 'Försök ladda annonsen igen', test: 'Visa Googles testannons', retryNotice: 'Ett nytt försök görs efter en paus när startskärmen är öppen.', testNotice: 'Testläget återställs när appen startas om. Testet använder samma barn- och integritetsinställningar.', phases: { idle: 'Välj en barnprofil och öppna startskärmen för att ladda en annons.', preparing: 'Kontrollerar integritet och förbereder annonser…', blocked: 'Integritetskontrollen tillåter inte annonsförfrågningar. Ingen annons laddas.', loading: 'Begär en annons från Google…', loaded: 'Annonsen har laddats.', noFill: 'Google har ingen annons att visa just nu.', error: 'Annonsen kunde inte laddas. Felinformationen visas nedan.' }, privacy: 'Om annonser', detail: 'På startskärmen kan en liten annons från Google AdMob visas. Annonsförfrågningar märks för barn och skickas utan barnets namn, foton eller uppdrag från appen.' },
  en: { label: 'Advertisement', testLabel: 'Test advertisement', statusTitle: 'Advertisement status', stageLabel: 'Step', stages: { configuration: 'Advertisement configuration', privacy: 'Privacy check', initialization: 'Starting the ad service', banner: 'Loading the advertisement' }, errorCode: 'Error code', retry: 'Try loading the advertisement again', test: 'Show Google test advertisement', retryNotice: 'Another attempt will be made after a pause while Home is open.', testNotice: 'Test mode resets when the app restarts. The same child and privacy settings apply.', phases: { idle: 'Choose a child profile and open Home to load an advertisement.', preparing: 'Checking privacy and preparing advertisements…', blocked: 'The privacy check does not allow ad requests. No advertisement is loaded.', loading: 'Requesting an advertisement from Google…', loaded: 'Advertisement loaded.', noFill: 'Google has no advertisement available right now.', error: 'Could not load the advertisement. Error information appears below.' }, privacy: 'About advertisements', detail: 'A small Google AdMob banner may appear on the home screen. Ad requests are marked for children and do not include the child’s name, photos or missions from the app.' },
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
