import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

export interface CardAction {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
}

const container = {
  primary: { backgroundColor: colors.accent },
  secondary: { backgroundColor: colors.surfaceRaised },
  text: { paddingHorizontal: spacing.sm },
} as const;

const labelColor = {
  primary: colors.onAccent,
  secondary: colors.textPrimary,
  text: colors.accent,
} as const;

/** Maks. dwie akcje na karcie: główna (przycisk) + tekstowa. */
export function CardActions({ actions }: { actions: CardAction[] }) {
  return (
    <View style={styles.row}>
      {actions.map(({ label, onPress, variant = 'secondary' }) => (
        <Pressable
          key={label}
          onPress={onPress}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, container[variant], pressed && styles.pressed]}>
          <Text style={[styles.label, { color: labelColor[variant] }]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  button: { minHeight: layout.touchMin, borderRadius: radius.md, paddingHorizontal: spacing.md, justifyContent: 'center' },
  pressed: { opacity: 0.75 },
  label: { ...typography.button },
});
