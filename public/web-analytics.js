import { measureWithGoogle, startGoogleMeasurement } from './google-measurement.js';

const storageKey = 'vsc-web-measurement';

export function createWebAnalytics(id, container) {
  if (!id) return { control: () => '', page: () => {}, setAllowed: () => {} };
  const hasContainer = Boolean(document.querySelector('script[data-site-google-tag]'));
  const authCallback = location.pathname === '/' && new URLSearchParams(location.search).has('code');
  const canMeasureHere = !authCallback && (!container || hasContainer);
  let allowed = false;
  try { allowed = localStorage.getItem(storageKey) === 'yes'; } catch {}
  let currentPage;
  let previousPage;
  let initialized = false;
  const disabled = 'ga-disable-' + id;

  function send() {
    if (!canMeasureHere || !allowed || !currentPage || previousPage?.url === currentPage.url) return;
    const entry = { page_title: currentPage.title, page_location: currentPage.url, page_referrer: '' };
    const resume = window[disabled];
    window[disabled] = false;
    if (!initialized) {
      initialized = true;
      startGoogleMeasurement(id, entry, hasContainer);
    } else if (resume) {
      window.gtag('set', entry);
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
    }
    measureWithGoogle(id, entry);
    previousPage = currentPage;
  }

  function pauseGoogle() {
    if (window[disabled]) return;
    window[disabled] = true;
    previousPage = undefined;
    if (initialized) window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }

  function refreshControls() {
    for (const button of document.querySelectorAll('[data-analytics-toggle]')) button.setAttribute('aria-checked', String(allowed));
  }

  window[disabled] = true;
  function setAllowed(value, persist = true) {
    if (allowed === value) return;
    allowed = value;
    if (persist) {
      try { localStorage.setItem(storageKey, allowed ? 'yes' : 'no'); } catch {}
    }
    if (!allowed) {
      pauseGoogle();
      const canonical = 'virtualstudycrew.com';
      const domain = location.hostname === canonical || location.hostname.endsWith('.' + canonical) ? '; Domain=' + canonical : '';
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) continue;
        document.cookie = name + '=; Max-Age=0; Path=/';
        if (domain) document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
    refreshControls();
    send();
  }

  document.addEventListener('click', event => {
    if (event.target.closest?.('[data-analytics-toggle]')) setAllowed(!allowed);
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) setAllowed(event.newValue === 'yes', false);
  });
  return {
    setAllowed,
    control(label) {
      return `<button type="button" class="secondary analytics-preference" role="switch" aria-checked="${allowed}" data-analytics-toggle>${label}</button>`;
    },
    page(path, title) {
      currentPage = path ? { url: location.origin + path, title } : undefined;
      if (currentPage) send();
      else pauseGoogle();
    },
  };
}
