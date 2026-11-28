// Wspólna obsługa zgody na cookies/treści zewnętrzne.
export type Consent = 'all' | 'necessary' | 'none';

const KEY = 'cookie-consent';
const EVENT = 'consent-change';

export function getConsent(): Consent | null {
  try {
    return (localStorage.getItem(KEY) as Consent | null) ?? null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* tryb prywatny – ignorujemy */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}

export function onConsentChange(cb: (value: Consent) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<Consent>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

// Pozwala ponownie otworzyć baner (np. z linku w stopce).
export const OPEN_CONSENT_EVENT = 'open-consent-banner';
export const openConsentBanner = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
