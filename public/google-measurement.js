export function startGoogleMeasurement(id, container, page) {
  window.dataLayer ??= [];
  window.gtag ??= function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  window.gtag('set', {
    ...page, send_page_view: false, ignore_referrer: true,
    allow_google_signals: false, allow_ad_personalization_signals: false,
  });
  window.gtag('js', new Date());
  if (container) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  window.gtag('config', id, { ...page, send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/' + (container ? 'gtm.js?id=' + container : 'gtag/js?id=' + id);
  document.head.append(script);
}

export function measureWithGoogle(id, page) {
  window.gtag('set', page);
  window.gtag('event', 'page_view', { ...page, send_to: id });
}
