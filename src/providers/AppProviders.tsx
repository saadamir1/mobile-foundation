import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from '@/components/foundation';
import { useAuthStore } from '@/features/auth/auth-store';
import { useResolvedColorScheme } from '@/hooks/use-theme';
import { createQueryClient, wireQueryLifecycle } from '@/lib/query-client';

type Props = {
  children: ReactNode;
};

/**
 * Root providers for every screen.
 * Auth bootstraps here; AuthGate is opt-in via requireAuth (default off).
 */
export function AppProviders({ children }: Props) {
  const [queryClient] = useState(createQueryClient);
  const scheme = useResolvedColorScheme();
  const bootstrapAuth = useAuthStore((s) => s.bootstrap);

  useEffect(() => {
    void bootstrapAuth();
  }, [bootstrapAuth]);

  useEffect(() => wireQueryLifecycle(), []);

  const navTheme = useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: scheme === 'dark' ? '#3DB8D9' : '#0F6E8C',
        background: scheme === 'dark' ? '#0B1118' : '#F4F6F9',
        card: scheme === 'dark' ? '#141C26' : '#FFFFFF',
        text: scheme === 'dark' ? '#F3F6FB' : '#0B1220',
        border: scheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
      },
    };
  }, [scheme]);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={navTheme}>
          <ErrorBoundary>{children}</ErrorBoundary>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
