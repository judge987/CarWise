import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { colors, durations, spacing, typography } from '@/theme';

import type { CardKind } from '../logic';
import { StatusDot } from './StatusDot';
import { toneColor } from './tone';

export function StatusLine({ text, tone }: { text: string; tone: CardKind }) {
  return (
    <View style={styles.root} accessibilityRole="summary" accessibilityLiveRegion="polite">
      <Animated.View key={text} entering={FadeIn.duration(durations.base)} style={styles.row}>
        <View style={styles.dot}>
          <StatusDot color={toneColor[tone]} pulse={tone === 'overdue'} />
        </View>
        <Text style={styles.text}>{text}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: spacing.md, minHeight: 24 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
  dot: { marginTop: 8 },
  text: { ...typography.status, color: colors.textPrimary, flexShrink: 1 },
});
