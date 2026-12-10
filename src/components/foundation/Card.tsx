import { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type Props = {
  title: string;
  hint?: string;
  children?: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

export function Card({ title, hint, children, onPress, style }: Props) {
  const content = (
    <ThemedView type="backgroundElement" style={[styles.card, style]}>
      <ThemedText type="defaultSemiBold">{title}</ThemedText>
      {hint ? (
        <ThemedText type="small" style={styles.hint}>
          {hint}
        </ThemedText>
      ) : null}
      {children ? <View style={styles.body}>{children}</View> : null}
    </ThemedView>
  );

  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 14,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  hint: {
    opacity: 0.85,
  },
  body: {
    marginTop: Spacing.two,
    gap: Spacing.two,
  },
});
