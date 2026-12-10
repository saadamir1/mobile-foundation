import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';
import { StyleSheet, useColorScheme } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';
import { t } from '@/i18n';
import { useSettingsStore } from '@/store/settings-store';

export default function AppTabs() {
  const system = useColorScheme();
  const preference = useSettingsStore((s) => s.themePreference);
  const scheme =
    preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;
  const colors = Colors[scheme];
  const tabs = t().tabs;

  return (
    <Tabs style={[styles.root, { backgroundColor: colors.background }]}>
      <TabSlot />
      <TabList style={[styles.list, { borderTopColor: colors.backgroundSelected }]}>
        <TabTrigger name="index" href="/" style={styles.trigger}>
          <ThemedText type="smallBold">{tabs.home}</ThemedText>
        </TabTrigger>
        <TabTrigger name="settings" href="/settings" style={styles.trigger}>
          <ThemedText type="smallBold">{tabs.settings}</ThemedText>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: Spacing.two,
    justifyContent: 'space-around',
  },
  trigger: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
});
