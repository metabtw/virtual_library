(() => {
  if (parent === window) return;
  let connected = false;
  let measurementId;

  function measure(page) {
    window.gtag('set', page);
    window.gtag('event', 'page_view', { ...page, send_to: measurementId });
  }

  window.addEventListener('message', ({ source, origin, data }) => {
    if (source !== parent || origin !== location.origin || !data) return;
    if (data.type === 'vsc:measurement:start' && !connected
      && /^GTM-[A-Z0-9]{4,16}$/.test(data.container) && /^G-[A-Z0-9]{4,16}$/.test(data.id)) {
      connected = true;
      measurementId = data.id;
      window.dataLayer = [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      });
      window.gtag('set', {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        ...data.page, ignore_referrer: true,
      });
      window.gtag('js', new Date());
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      window.gtag('config', measurementId, { send_page_view: false, ...data.page });
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(data.container);
      document.head.append(script);
      measure(data.page);
    } else if (data.type === 'vsc:measurement:page' && connected) {
      measure(data.page);
    }
  });
})();
