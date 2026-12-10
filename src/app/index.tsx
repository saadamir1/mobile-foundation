import { StyleSheet, View } from 'react-native';

import { Card, Screen } from '@/components/foundation';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { t } from '@/i18n';
import { env } from '@/lib/env';

export default function HomeScreen() {
  const copy = t().home;
  const theme = useTheme();

  return (
    <Screen>
      <View style={styles.hero}>
        <View style={[styles.badge, { backgroundColor: theme.primarySoft }]}>
          <ThemedText type="smallBold" style={{ color: theme.primary }}>
            {copy.badge}
          </ThemedText>
        </View>
        <ThemedText type="subtitle" style={styles.title}>
          {copy.title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {copy.subtitle}
        </ThemedText>
      </View>

      <Card title={copy.cardArchitecture} hint={copy.cardArchitectureHint} accent />
      <Card title={copy.cardData} hint={copy.cardDataHint} />
      <Card title={copy.cardAuth} hint={copy.cardAuthHint} />
      <Card title={copy.cardNext} hint={copy.cardNextHint} />

      <ThemedText type="code" themeColor="textMuted" style={styles.meta}>
        {env.appName} · v{env.appVersion} · {env.appEnv}
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: Spacing.two,
    paddingTop: Spacing.two,
    marginBottom: Spacing.one,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Radius.pill,
  },
  title: {
    letterSpacing: -0.5,
  },
  meta: {
    marginTop: Spacing.two,
    marginBottom: Spacing.two,
  },
});
