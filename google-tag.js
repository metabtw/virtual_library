export function addGoogleTag(html, config, path) {
  const id = config?.analyticsId;
  const container = config?.tagManagerId;
  if (!/^G-[A-Z0-9]{4,16}$/.test(id ?? '')) return html;

  if (/^GTM-[A-Z0-9]{4,16}$/.test(container ?? '')) {
    html = html.replace(/<head>\s*<meta charset="utf-8">/, head => `${head}
<script>
  window['ga-disable-${id}'] = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('set', {
    page_location: location.origin + '/', page_referrer: '', ignore_referrer: true, send_page_view: false,
    allow_google_signals: false, allow_ad_personalization_signals: false, ads_data_redaction: true
  });
  // The app sends its own page views. Exclude form, history and other auto-captured data.
  window.dataLayer.push({ 'gtm.blocklist': [
    'ccd_em_download', 'ccd_em_form', 'ccd_em_outbound_click', 'ccd_em_page_view',
    'ccd_em_scroll', 'ccd_em_site_search', 'ccd_em_video', 'ogt_1p_data_v2'
  ] });
  gtag('js', new Date());
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=${container}" crossorigin="anonymous" referrerpolicy="no-referrer" data-site-google-tag></script>`);
  }
  if (!path) return html;
  return html.replace('</body>', `<script type="module">
    import { createWebAnalytics } from '/web-analytics.js';
    createWebAnalytics(${JSON.stringify(id)}, ${JSON.stringify(container ?? null)}).page(${JSON.stringify(path)}, document.title);
  </script></body>`);
}
