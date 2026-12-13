import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

export interface ChartEmptyAction {
  label: string;
  onPress: () => void;
}

/** Stan „za mało danych” wykresu: mówi, co kierowca zyska; opcjonalnie jedna akcja. */
export function ChartEmpty({ text, action }: { text: string; action?: ChartEmptyAction }) {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>{text}</Text>
      {action && (
        <Pressable
          onPress={action.onPress}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>{action.label}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  text: { ...typography.body, color: colors.textSecondary },
  button: {
    minHeight: layout.touchMin,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
  },
  buttonPressed: { backgroundColor: colors.bg },
  buttonText: { ...typography.button, color: colors.textPrimary },
});
