import type { ExpoConfig, ConfigContext } from 'expo/config';

/**
 * Dynamic Expo config — prefer this over static-only app.json for forks.
 * Keep secrets out of EXPO_PUBLIC_* (they ship in the binary).
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'Mobile Foundation',
  slug: config.slug ?? 'mobile-foundation',
  version: config.version ?? '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: config.scheme ?? 'mobilefoundation',
  userInterfaceStyle: 'automatic',
  extra: {
    ...(config.extra ?? {}),
    appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
    apiUrl: process.env.EXPO_PUBLIC_API_URL ?? '',
    eas: {
      projectId: process.env.EAS_PROJECT_ID,
    },
  },
  ios: {
    ...(config.ios ?? {}),
    supportsTablet: true,
    bundleIdentifier:
      process.env.IOS_BUNDLE_ID ?? 'com.saadamir1.mobilefoundation',
  },
  android: {
    ...(config.android ?? {}),
    adaptiveIcon: {
      backgroundColor: '#0F6E8C',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    package: process.env.ANDROID_PACKAGE ?? 'com.saadamir1.mobilefoundation',
  },
  web: {
    ...(config.web ?? {}),
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#0F6E8C',
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
});
