import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, FadeOutUp, LinearTransition } from 'react-native-reanimated';

import { colors, durations, radius, spacing, springs, typography } from '@/theme';

import type { AssistantCard as Card } from '../logic';
import { StatusDot } from './StatusDot';
import { toneColor } from './tone';

export const CARD_HEIGHT = 232;

interface Props {
  card: Card;
  width: number;
  /** Stan sukcesu po „Zrobione” (krótki ✓ przed odjazdem karty). */
  success?: boolean;
  footer?: ReactNode;
}

export function AssistantCard({ card, width, success = false, footer }: Props) {
  const [showWhy, setShowWhy] = useState(false);
  const tone = toneColor[card.kind];
  return (
    <Animated.View
      exiting={FadeOutUp.duration(240)}
      layout={LinearTransition.springify().damping(springs.snap.damping).stiffness(springs.snap.stiffness)}
      style={[styles.card, { width }]}>
      <View style={styles.labelRow}>
        <StatusDot color={tone} />
        <Text style={[styles.label, { color: tone }]}>{card.label}</Text>
        {card.why && (
          <Pressable onPress={() => setShowWhy((v) => !v)} hitSlop={12} style={styles.whyButton} accessibilityRole="button">
            <Text style={styles.whyText}>{showWhy ? 'Ukryj' : 'Dlaczego?'}</Text>
          </Pressable>
        )}
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {card.title}
      </Text>
      {showWhy && card.why ? (
        <Animated.View key="why" entering={FadeIn.duration(durations.fast)} style={styles.whyBox}>
          {card.why.slice(0, 3).map((line) => (
            <Text key={line} style={styles.whyLine} numberOfLines={1}>
              {line}
            </Text>
          ))}
        </Animated.View>
      ) : (
        <Animated.Text key="body" entering={FadeIn.duration(durations.fast)} style={styles.body} numberOfLines={3}>
          {card.body}
        </Animated.Text>
      )}
      <View style={styles.footer}>{footer}</View>
      {success && (
        <Animated.View entering={FadeIn.duration(durations.fast)} exiting={FadeOut} style={styles.success}>
          <MaterialCommunityIcons name="check-circle" size={44} color={colors.status.ok} />
          <Text style={styles.successText}>Zrobione</Text>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { height: CARD_HEIGHT, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, overflow: 'hidden' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  label: { ...typography.caption, fontWeight: '600' },
  whyButton: { marginLeft: 'auto' },
  whyText: { ...typography.caption, fontWeight: '600', color: colors.accent },
  title: { ...typography.title, fontSize: 19, lineHeight: 25, color: colors.textPrimary, marginTop: spacing.xs },
  body: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xxs },
  whyBox: { marginTop: spacing.xxs, gap: 2 },
  whyLine: { ...typography.caption, color: colors.textSecondary },
  footer: { marginTop: 'auto' },
  success: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  successText: { ...typography.bodyStrong, color: colors.status.ok },
});
