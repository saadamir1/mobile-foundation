import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { t } from '@/i18n';
import { logger } from '@/lib/logger';

type Props = {
  children: React.ReactNode;
  onReset?: () => void;
};

type State = {
  hasError: boolean;
  message?: string;
};

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('ErrorBoundary caught', { error, info });
  }

  private reset = () => {
    this.setState({ hasError: false, message: undefined });
    this.props.onReset?.();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    const copy = t().common;
    return (
      <ThemedView style={styles.wrap}>
        <View style={styles.card}>
          <ThemedText type="subtitle">{copy.errorTitle}</ThemedText>
          <ThemedText type="small" style={styles.body}>
            {copy.errorBody}
          </ThemedText>
          {__DEV__ && this.state.message ? (
            <ThemedText type="code" style={styles.dev}>
              {this.state.message}
            </ThemedText>
          ) : null}
          <Pressable onPress={this.reset} style={styles.btn} accessibilityRole="button">
            <ThemedText type="defaultSemiBold">{copy.retry}</ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    );
  }
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.four,
  },
  card: {
    gap: Spacing.two,
  },
  body: {
    opacity: 0.85,
  },
  dev: {
    marginTop: Spacing.two,
  },
  btn: {
    marginTop: Spacing.three,
    alignSelf: 'flex-start',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 10,
    backgroundColor: 'rgba(32, 138, 239, 0.18)',
  },
});
