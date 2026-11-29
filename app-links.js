import mobileConfig from './mobile/app.json' with { type: 'json' };

const { bundleIdentifier } = mobileConfig.expo.ios;
const { package: packageName } = mobileConfig.expo.android;

function fingerprints(value = '') {
  return [...new Set(value.split(',').map(entry => entry.trim().toUpperCase()).filter(entry =>
    /^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(entry) || /^[0-9A-F]{64}$/.test(entry))
    .map(entry => entry.replaceAll(':', '').match(/.{2}/g).join(':')))];
}

export function associationFiles(env) {
  const files = new Map();
  const teamId = env.APP_LINK_IOS_TEAM_ID?.trim();
  const signingCertificates = fingerprints(env.APP_LINK_ANDROID_SHA256);
  if (/^[A-Z0-9]{10}$/.test(teamId ?? '')) {
    files.set('apple-app-site-association.json', {
      applinks: { apps: [], details: [{ appID: teamId + '.' + bundleIdentifier, paths: ['/meet/*'] }] },
    });
  }
  if (signingCertificates.length) {
    files.set('assetlinks.json', [{
      relation: ['delegate_permission/common.handle_all_urls'],
      target: { namespace: 'android_app', package_name: packageName, sha256_cert_fingerprints: signingCertificates },
    }]);
  }
  return files;
}
