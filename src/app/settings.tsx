import { Pressable, StyleSheet, View } from 'react-native';

import { Button, Card, Screen } from '@/components/foundation';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useAuthStore } from '@/features/auth/auth-store';
import { useTheme } from '@/hooks/use-theme';
import { t } from '@/i18n';
import { deviceSummary } from '@/lib/device';
import { env } from '@/lib/env';
import { useSettingsStore, type ThemePreference } from '@/store/settings-store';

const THEMES: ThemePreference[] = ['system', 'light', 'dark'];

export default function SettingsScreen() {
  const copy = t().settings;
  const authCopy = t().auth;
  const theme = useTheme();
  const themePreference = useSettingsStore((s) => s.themePreference);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const user = useAuthStore((s) => s.user);
  const clearSession = useAuthStore((s) => s.clearSession);
  const setSession = useAuthStore((s) => s.setSession);
  const device = deviceSummary();

  const themeLabel = (value: ThemePreference) => {
    if (value === 'system') return copy.themeSystem;
    if (value === 'light') return copy.themeLight;
    return copy.themeDark;
  };

  return (
    <Screen>
      <ThemedText type="subtitle" style={styles.title}>
        {copy.title}
      </ThemedText>

      <Card title={copy.appearance}>
        <View style={styles.row}>
          {THEMES.map((value) => {
            const active = themePreference === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => setThemePreference(value)}
                style={[
                  styles.chip,
                  { backgroundColor: theme.backgroundElement },
                  active && {
                    backgroundColor: theme.primarySoft,
                    borderColor: theme.primary,
                    borderWidth: 1,
                  },
                ]}>
                <ThemedText
                  type="smallBold"
                  style={active ? { color: theme.primary } : undefined}>
                  {themeLabel(value)}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title={authCopy.sessionTitle} hint={authCopy.sessionHint}>
        <ThemedText type="small" themeColor="textSecondary">
          {user
            ? `${user.displayName ?? user.email ?? user.id}`
            : authCopy.signedOut}
        </ThemedText>
        {user ? (
          <Button
            label={authCopy.signOut}
            variant="secondary"
            onPress={() => void clearSession()}
          />
        ) : (
          <Button
            label={authCopy.demoSignIn}
            variant="secondary"
            onPress={() =>
              void setSession(
                { id: 'demo-user', displayName: 'Demo', email: 'demo@example.com' },
                'demo-access-token',
              )
            }
          />
        )}
      </Card>

      <Card title={copy.device}>
        <Row label={copy.model} value={`${device.brand ?? '—'} ${device.modelName ?? ''}`.trim()} />
        <Row label={copy.tier} value={device.tier} />
        <Row
          label={copy.onDeviceAi}
          value={device.canRunOnDeviceModel ? copy.yes : copy.no}
        />
        <Row
          label={copy.ram}
          value={
            device.totalMemoryGb != null ? `${device.totalMemoryGb} GB` : copy.unknown
          }
        />
      </Card>

      <Card title={copy.about}>
        <Row label={copy.version} value={env.appVersion} />
        <Row label={copy.env} value={env.appEnv} />
      </Card>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <ThemedText type="small" themeColor="textMuted">
        {label}
      </ThemedText>
      <ThemedText type="small">{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    letterSpacing: -0.4,
    marginTop: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  chip: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.pill,
  },
  fact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
    paddingVertical: 2,
  },
});
