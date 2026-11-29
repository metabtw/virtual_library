module.exports = ({ config }) => {
  const projectId = process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
  const googleServicesFile = process.env.GOOGLE_SERVICES_JSON;
  const organization = process.env.SENTRY_ORG;
  const project = process.env.SENTRY_PROJECT;
  const declarations = [...config.ios.privacyManifests.NSPrivacyCollectedDataTypes];
  function declare(type, purpose, linked = false) {
    declarations.push({
      NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataType' + type,
      NSPrivacyCollectedDataTypeLinked: linked,
      NSPrivacyCollectedDataTypeTracking: false,
      NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurpose' + purpose],
    });
  }
  if (process.env.EXPO_PUBLIC_POSTHOG_KEY && process.env.EXPO_PUBLIC_POSTHOG_HOST)
    declare('ProductInteraction', 'Analytics');
  if (process.env.EXPO_PUBLIC_SENTRY_DSN)
    declare('CrashData', 'AppFunctionality');
  if (process.env.ADMOB_IOS_APP_ID)
    declare('AdvertisingData', 'ThirdPartyAdvertising');
  config.ios = {
    ...config.ios,
    privacyManifests: { ...config.ios.privacyManifests, NSPrivacyCollectedDataTypes: declarations },
  };

  config.plugins = [...(config.plugins ?? []), ['react-native-google-mobile-ads', {
    androidAppId: process.env.ADMOB_ANDROID_APP_ID || 'ca-app-pub-3940256099942544~3347511713',
    iosAppId: process.env.ADMOB_IOS_APP_ID || 'ca-app-pub-3940256099942544~1458002511',
    delayAppMeasurementInit: true,
  }]];

  if (projectId) config.extra = { ...config.extra, eas: { ...config.extra?.eas, projectId } };
  if (googleServicesFile) config.android = { ...config.android, googleServicesFile };
  if (organization && project) {
    config.plugins = [...(config.plugins ?? []), ['@sentry/react-native/expo', { organization, project }]];
  }
  return config;
};
