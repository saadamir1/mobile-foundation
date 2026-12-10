import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { ReactNode, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { ErrorBoundary } from '@/components/foundation';
import { useSettingsStore } from '@/store/settings-store';

type Props = {
  children: ReactNode;
};

/**
 * Root providers for every screen.
 * Add QueryClientProvider / AuthProvider here in product forks.
 */
export function AppProviders({ children }: Props) {
  const system = useColorScheme();
  const preference = useSettingsStore((s) => s.themePreference);

  const scheme = useMemo(() => {
    if (preference === 'system') return system === 'dark' ? 'dark' : 'light';
    return preference;
  }, [preference, system]);

  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ErrorBoundary>{children}</ErrorBoundary>
    </ThemeProvider>
  );
}
