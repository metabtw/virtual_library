export function startGoogleMeasurement(id, page, hasContainer) {
  if (!hasContainer) {
    window.dataLayer ??= [];
    window.gtag ??= function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    });
  }
  window.gtag('set', {
    ...page, send_page_view: false, ignore_referrer: true,
    allow_google_signals: false, allow_ad_personalization_signals: false, ads_data_redaction: true,
  });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  if (!hasContainer) window.gtag('js', new Date());
  window.gtag('config', id, { ...page, send_page_view: false });

  if (hasContainer) return;
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
}

export function measureWithGoogle(id, page) {
  window.gtag('set', page);
  window.gtag('event', 'page_view', { ...page, send_to: id });
}
