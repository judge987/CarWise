import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import type { AssistantCard as Card } from '../logic';
import { StatusDot } from './StatusDot';
import { toneColor } from './tone';

export const CARD_HEIGHT = 212;

export function AssistantCard({ card, width, footer }: { card: Card; width: number; footer?: ReactNode }) {
  const tone = toneColor[card.kind];
  return (
    <View style={[styles.card, { width }]} accessible accessibilityLabel={`${card.label}. ${card.title}. ${card.body}`}>
      <View style={styles.labelRow}>
        <StatusDot color={tone} />
        <Text style={[styles.label, { color: tone }]}>{card.label}</Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {card.title}
      </Text>
      <Text style={styles.body} numberOfLines={3}>
        {card.body}
      </Text>
      <View style={styles.footer}>{footer}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { height: CARD_HEIGHT, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  label: { ...typography.caption, fontWeight: '600' },
  title: { ...typography.title, fontSize: 19, lineHeight: 25, color: colors.textPrimary, marginTop: spacing.xs },
  body: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xxs },
  footer: { marginTop: 'auto' },
});
