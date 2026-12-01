import { measureWithGoogle, startGoogleMeasurement } from './google-measurement.js';

if (parent !== window) {
  let measurementId;

  window.addEventListener('message', ({ source, origin, data }) => {
    if (source !== parent || origin !== location.origin || !data) return;
    if (data.type === 'vsc:measurement:start' && !measurementId
      && /^GTM-[A-Z0-9]{4,16}$/.test(data.container) && /^G-[A-Z0-9]{4,16}$/.test(data.id)) {
      measurementId = data.id;
      startGoogleMeasurement(measurementId, data.container, data.page);
      measureWithGoogle(measurementId, data.page);
    } else if (data.type === 'vsc:measurement:page' && measurementId) {
      measureWithGoogle(measurementId, data.page);
    }
  });
}
