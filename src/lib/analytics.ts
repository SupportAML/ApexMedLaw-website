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

export function initAnalytics(): void {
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
