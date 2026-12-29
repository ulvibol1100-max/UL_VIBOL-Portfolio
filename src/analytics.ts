export const GA_MEASUREMENT_ID = 'G-W6HQP61Y38';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;
let initialPageViewSent = false;

const loadAnalyticsScript = () => {
  if (document.querySelector(`script[data-ga-id="${GA_MEASUREMENT_ID}"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.dataset.gaId = GA_MEASUREMENT_ID;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

export const initAnalytics = () => {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    });

  loadAnalyticsScript();

  if (!initialized) {
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
    initialized = true;
  }

  if (!initialPageViewSent) {
    initialPageViewSent = true;
    trackPageView('home');
  }
};

export const trackPageView = (sectionId: string) => {
  if (!initialized || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_title: sectionId,
    page_location: `${window.location.origin}${window.location.pathname}#${sectionId}`,
    page_path: `#${sectionId}`,
  });
};
