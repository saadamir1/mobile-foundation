import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { AuthGate } from '@/features/auth/AuthGate';
import { AppProviders } from '@/providers/AppProviders';
import { useSettingsStore } from '@/store/settings-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const hydrated = useSettingsStore((s) => s.hydrated);

  useEffect(() => {
    const t = setTimeout(() => {
      void SplashScreen.hideAsync();
    }, 800);
    if (hydrated) {
      void SplashScreen.hideAsync();
    }
    return () => clearTimeout(t);
  }, [hydrated]);

  return (
    <AppProviders>
      <AnimatedSplashOverlay />
      <AuthGate>
        <AppTabs />
      </AuthGate>
    </AppProviders>
  );
}
