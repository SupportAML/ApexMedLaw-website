/**
 * Google tag (GA4 / Google Ads) loader.
 *
 * Inert until VITE_GA_ID is set in the Vercel project's environment
 * (for example G-XXXXXXX or AW-XXXXXXX). Optional VITE_ADS_CONVERSION is the
 * Google Ads "send_to" value (AW-XXXXXXX/abcDEF) for the case-inquiry conversion.
 */
const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
const ADS_CONVERSION = import.meta.env.VITE_ADS_CONVERSION as string | undefined;

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const AD_CLICK_KEY = 'aml_ad_click';
const AD_CLICK_DAYS = 90;

/** Remember which ad brought this visitor, so an inquiry sent later still says so. */
function rememberAdClick(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const parts = ['utm_source', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid']
      .filter((k) => q.get(k))
      .map((k) => `${k}=${q.get(k)!.slice(0, 200).replace(/[\s;]+/g, '+')}`);
    if (!parts.length) return;
    const value = [`date=${new Date().toISOString().slice(0, 10)}`, `page=${window.location.pathname}`, ...parts].join('; ');
    window.localStorage.setItem(AD_CLICK_KEY, JSON.stringify({ at: Date.now(), value }));
  } catch {
    // Storage can be blocked; the inquiry still sends.
  }
}

/** The ad click to send with an inquiry, or '' when there was none in the last 90 days. */
export function adClick(): string {
  try {
    const saved = JSON.parse(window.localStorage.getItem(AD_CLICK_KEY) || 'null');
    return saved && Date.now() - saved.at < AD_CLICK_DAYS * 86400000 ? saved.value : '';
  } catch {
    return '';
  }
}

export function initAnalytics(): void {
  if (typeof window !== 'undefined') rememberAdClick();
  if (typeof window === 'undefined' || !GA_ID || window.gtag) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

/** Call after a case inquiry form is accepted by the server. */
export function trackLead(formName: string): void {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'generate_lead', { form_name: formName });
  if (ADS_CONVERSION) window.gtag('event', 'conversion', { send_to: ADS_CONVERSION });
}
