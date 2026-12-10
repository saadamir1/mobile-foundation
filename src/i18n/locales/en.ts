export const en = {
  common: {
    appName: 'Mobile Foundation',
    ok: 'OK',
    cancel: 'Cancel',
    retry: 'Retry',
    loading: 'Loading…',
    errorTitle: 'Something went wrong',
    errorBody: 'The screen hit an unexpected error. Try again.',
  },
  tabs: {
    home: 'Home',
    settings: 'Settings',
  },
  home: {
    title: 'Foundation ready',
    subtitle: 'Reusable Expo template for your next mobile apps.',
    cardArchitecture: 'Architecture',
    cardArchitectureHint: 'Features, lib, i18n, providers — fork and ship.',
    cardOffline: 'Offline-first hooks',
    cardOfflineHint: 'Storage + device tier helpers included.',
    cardNext: 'Next product',
    cardNextHint: 'Add a feature module under src/features/.',
  },
  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    device: 'Device',
    about: 'About',
    version: 'Version',
    env: 'Environment',
    tier: 'Capability tier',
    onDeviceAi: 'On-device AI capable',
    yes: 'Yes',
    no: 'No',
    unknown: 'Unknown',
  },
} as const;

export type Dictionary = typeof en;
