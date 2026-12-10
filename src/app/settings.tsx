import { Pressable, StyleSheet, View } from 'react-native';

import { Card, Screen } from '@/components/foundation';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { t } from '@/i18n';
import { deviceSummary } from '@/lib/device';
import { env } from '@/lib/env';
import { useSettingsStore, type ThemePreference } from '@/store/settings-store';

const THEMES: ThemePreference[] = ['system', 'light', 'dark'];

export default function SettingsScreen() {
  const copy = t().settings;
  const themePreference = useSettingsStore((s) => s.themePreference);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const device = deviceSummary();

  const themeLabel = (value: ThemePreference) => {
    if (value === 'system') return copy.themeSystem;
    if (value === 'light') return copy.themeLight;
    return copy.themeDark;
  };

  return (
    <Screen>
      <ThemedText type="subtitle">{copy.title}</ThemedText>

      <Card title={copy.appearance}>
        <View style={styles.row}>
          {THEMES.map((value) => {
            const active = themePreference === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => setThemePreference(value)}
                style={[styles.chip, active && styles.chipActive]}>
                <ThemedText type="smallBold">{themeLabel(value)}</ThemedText>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title={copy.device}>
        <ThemedText type="small">
          {device.brand ?? '—'} {device.modelName ?? ''}
        </ThemedText>
        <ThemedText type="small">
          {copy.tier}: {device.tier}
        </ThemedText>
        <ThemedText type="small">
          {copy.onDeviceAi}: {device.canRunOnDeviceModel ? copy.yes : copy.no}
        </ThemedText>
        <ThemedText type="small">
          RAM: {device.totalMemoryGb != null ? `${device.totalMemoryGb} GB` : copy.unknown}
        </ThemedText>
      </Card>

      <Card title={copy.about}>
        <ThemedText type="small">
          {copy.version}: {env.appVersion}
        </ThemedText>
        <ThemedText type="small">
          {copy.env}: {env.appEnv}
        </ThemedText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  chip: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
  chipActive: {
    backgroundColor: 'rgba(32, 138, 239, 0.22)',
  },
});
