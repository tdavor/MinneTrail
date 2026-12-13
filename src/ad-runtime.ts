import { initializeChildAds } from './admob-policy';

type Client = Parameters<typeof initializeChildAds>[0];
export type AdPhase = 'idle' | 'preparing' | 'blocked' | 'loading' | 'loaded' | 'noFill' | 'error';
export type AdState = {
  phase: AdPhase; stage: 'configuration' | 'privacy' | 'initialization' | 'banner';
  code: string; detail: string; failures: number; retryAt: number;
  requestId: number; retryGeneration: number; testMode: boolean;
};
const retryDelays = [60_000, 120_000];
function errorText(error: unknown): { code: string; detail: string } {
  const value = error && typeof error === 'object' ? error as { code?: unknown; message?: unknown } : {};
  return {
    code: typeof value.code === 'string' || typeof value.code === 'number' ? String(value.code).slice(0, 100) : 'unknown',
    detail: (typeof value.message === 'string' ? value.message : typeof error === 'string' ? error : '').replace(/\s+/g, ' ').slice(0, 500),
  };
}

// One SDK initialization; failed preparation is retryable, never cached forever.
// This store contains only transient SDK diagnostics, not child or photo data.
export function createAdRuntime(client: Client, now: () => number = Date.now) {
  let state: AdState = { phase: 'idle', stage: 'privacy', code: '', detail: '', failures: 0, retryAt: 0, requestId: 0, retryGeneration: 0, testMode: false };
  let initialized = false;
  let pending: Promise<boolean> | undefined;
  let lastManualRetry = -Infinity;
  const listeners = new Set<() => void>();
  const update = (patch: Partial<AdState>) => { state = { ...state, ...patch }; listeners.forEach(listener => listener()); };
  function fail(phase: AdPhase, stage: AdState['stage'], error?: unknown) {
    const failures = state.failures + 1;
    update({ phase, stage, ...errorText(error), failures, retryAt: retryDelays[failures - 1] ? now() + retryDelays[failures - 1] : 0 });
  }
  function prepare(): Promise<boolean> {
    if (pending) return pending;
    if (['error', 'blocked', 'noFill'].includes(state.phase) || state.retryAt > now()) return Promise.resolve(false);
    if (initialized) { update({ phase: 'loading', stage: 'banner', code: '', detail: '', retryAt: 0, requestId: state.requestId + 1 }); return Promise.resolve(true); }
    update({ phase: 'preparing', stage: 'configuration', code: '', detail: '', retryAt: 0 });
    pending = (async () => {
      let stage: AdState['stage'] = 'configuration';
      try {
        const allowed = await initializeChildAds({
          configure: settings => client.configure(settings),
          consentInfo: () => { stage = 'privacy'; update({ stage }); return client.consentInfo(); },
          initialize: () => { stage = 'initialization'; update({ stage }); return client.initialize(); },
        });
        if (!allowed) { fail('blocked', 'privacy', { code: 'consent-not-permitted' }); return false; }
        initialized = true;
        update({ phase: 'loading', stage: 'banner', code: '', detail: '', retryAt: 0, requestId: state.requestId + 1 });
        return true;
      } catch (error) { fail('error', stage, error); return false; }
      finally { pending = undefined; }
    })();
    return pending;
  }
  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    prepare,
    configurationFailed(error: unknown) { fail('error', 'configuration', error); },
    retryAutomatically() {
      if (pending || !state.retryAt || state.retryAt > now()) return false;
      update({ phase: 'idle', retryAt: 0, retryGeneration: state.retryGeneration + 1 });
      return true;
    },
    retryManually(testMode = false) {
      if (pending || now() - lastManualRetry < 5_000) return false;
      lastManualRetry = now();
      update({ phase: 'idle', code: '', detail: '', failures: 0, retryAt: 0, testMode, retryGeneration: state.retryGeneration + 1 });
      return true;
    },
    loaded(requestId: number) {
      if (requestId !== state.requestId || state.phase !== 'loading') return;
      update({ phase: 'loaded', code: '', detail: '', failures: 0, retryAt: 0 });
    },
    failed(requestId: number, error: unknown) {
      if (requestId !== state.requestId || !['loading', 'loaded'].includes(state.phase)) return;
      const code = errorText(error).code;
      fail(/no.?fill|error-code-3|^3$/i.test(code) ? 'noFill' : 'error', 'banner', error);
    },
  };
}
