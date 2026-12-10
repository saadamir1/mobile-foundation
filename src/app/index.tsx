import { StyleSheet } from 'react-native';

import { Card, Screen } from '@/components/foundation';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { t } from '@/i18n';
import { env } from '@/lib/env';

export default function HomeScreen() {
  const copy = t().home;

  return (
    <Screen>
      <ThemedText type="subtitle" style={styles.title}>
        {copy.title}
      </ThemedText>
      <ThemedText type="small" style={styles.sub}>
        {copy.subtitle}
      </ThemedText>

      <Card title={copy.cardArchitecture} hint={copy.cardArchitectureHint} />
      <Card title={copy.cardOffline} hint={copy.cardOfflineHint} />
      <Card title={copy.cardNext} hint={copy.cardNextHint} />

      <ThemedText type="code" style={styles.meta}>
        {env.appName} · v{env.appVersion} · {env.appEnv}
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: Spacing.two,
  },
  sub: {
    opacity: 0.85,
    marginBottom: Spacing.two,
  },
  meta: {
    marginTop: Spacing.two,
    opacity: 0.7,
  },
});
