import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { colors, layout, radius, spacing, typography } from '@/theme';

export function Snackbar({ message, onUndo }: { message: string; onUndo: () => void }) {
  return (
    <Animated.View entering={FadeInDown.duration(200)} exiting={FadeOutDown.duration(160)} style={styles.root} accessibilityLiveRegion="polite">
      <Text style={styles.text} numberOfLines={1}>
        {message}
      </Text>
      <Pressable onPress={onUndo} hitSlop={12} accessibilityRole="button" style={styles.action}>
        <Text style={styles.actionText}>Cofnij</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.touchMin,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { ...typography.body, color: colors.textPrimary, flex: 1 },
  action: { paddingHorizontal: spacing.sm, minHeight: layout.touchMin, justifyContent: 'center' },
  actionText: { ...typography.button, color: colors.accent },
});
