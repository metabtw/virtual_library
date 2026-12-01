import { measureWithGoogle, startGoogleMeasurement } from './google-measurement.js';

const storageKey = 'vsc-web-measurement';
const framePath = '/measurement-frame.html';

export function createWebAnalytics(id, container, { publicPage = false } = {}) {
  if (!id) return { control: () => '', page: () => {}, setAllowed: () => {} };
  let allowed = false;
  try { allowed = localStorage.getItem(storageKey) === 'yes'; } catch {}
  let currentPage;
  let previousPage;
  let initialized = false;
  let frame;
  let frameReady = false;
  let queued = [];
  const verifiedContainer = /^GTM-[A-Z0-9]{4,16}$/.test(container ?? '');
  const disabled = 'ga-disable-' + id;

  function send() {
    if (!allowed || !currentPage || previousPage?.url === currentPage.url) return;
    const entry = { page_title: currentPage.title, page_location: currentPage.url, page_referrer: '' };
    if (verifiedContainer && !publicPage) {
      sendToContainer(entry);
      previousPage = currentPage;
      return;
    }
    if (!initialized) {
      initialized = true;
      startGoogleMeasurement(id, verifiedContainer ? container : undefined, entry);
    }
    measureWithGoogle(id, entry);
    previousPage = currentPage;
  }

  function sendToContainer(page) {
    if (frameReady) {
      frame.contentWindow.postMessage({ type: 'vsc:measurement:page', page }, location.origin);
      return;
    }
    queued.push(page);
    if (frame) return;

    // Keep automatic form and link listeners scoped to a document with no app content.
    const viewer = document.createElement('iframe');
    frame = viewer;
    viewer.title = 'Site measurement';
    viewer.setAttribute('aria-hidden', 'true');
    viewer.tabIndex = -1;
    viewer.style.cssText = 'position:fixed;left:-10px;top:0;width:1px;height:1px;border:0';
    viewer.referrerPolicy = 'no-referrer';
    viewer.src = framePath;
    viewer.addEventListener('load', () => {
      if (frame !== viewer || !allowed) return;
      const [first, ...remaining] = queued;
      frameReady = true;
      queued = [];
      viewer.contentWindow.postMessage({
        type: 'vsc:measurement:start', id, container, page: first,
      }, location.origin);
      for (const page of remaining) sendToContainer(page);
    }, { once: true });
    document.body.append(viewer);
  }

  function refreshControls() {
    for (const button of document.querySelectorAll('[data-analytics-toggle]')) button.setAttribute('aria-checked', String(allowed));
  }

  window[disabled] = !allowed;
  function setAllowed(value) {
    if (allowed === value) return;
    allowed = value;
    try { localStorage.setItem(storageKey, allowed ? 'yes' : 'no'); } catch {}
    window[disabled] = !allowed;
    previousPage = undefined;
    if (initialized) window.gtag('consent', 'update', { analytics_storage: allowed ? 'granted' : 'denied' });
    if (!allowed) {
      frame?.remove();
      frame = undefined;
      frameReady = false;
      queued = [];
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
  return {
    setAllowed,
    control(label) {
      return `<button type="button" class="secondary analytics-preference" role="switch" aria-checked="${allowed}" data-analytics-toggle>${label}</button>`;
    },
    page(path, title) {
      currentPage = path ? { url: location.origin + path, title } : undefined;
      send();
    },
  };
}
