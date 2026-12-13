import { StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

import type { DeadlineStatus } from '../logic';
import { deadlineColor } from './tone';

export function UpcomingList({ items, snoozed }: { items: DeadlineStatus[]; snoozed: Set<string> }) {
  if (items.length === 0) return null;
  return (
    <View style={styles.root}>
      <Text style={styles.section}>Nadchodzące</Text>
      {items.map((item, i) => {
        const isSnoozed = snoozed.has(item.key);
        const estimated = item.state === 'estimated';
        const tag = isSnoozed ? 'odłożone' : estimated ? 'szacunkowo' : null;
        const barColor = isSnoozed || item.state === 'far' ? colors.textTertiary : deadlineColor[item.state];
        return (
          <View key={item.key} style={[styles.row, i > 0 && styles.separator]}>
            <View style={styles.line}>
              <View style={styles.titleWrap}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.deadline.title}
                </Text>
                {tag && <Text style={styles.tag}>{tag}</Text>}
              </View>
              <Text style={[styles.value, item.state === 'overdue' && { color: colors.status.overdue }]}>{item.valueText}</Text>
            </View>
            {!estimated && (
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${Math.min(1, Math.max(0.04, item.progress)) * 100}%`, backgroundColor: barColor }]} />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: spacing.md },
  section: { ...typography.sectionTitle, color: colors.textTertiary, marginBottom: spacing.xs },
  row: { minHeight: 56, justifyContent: 'center', paddingVertical: spacing.sm, gap: spacing.xs },
  separator: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  line: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  titleWrap: { flexShrink: 1 },
  title: { ...typography.body, color: colors.textPrimary, flexShrink: 1 },
  tag: { ...typography.caption, color: colors.status.neutral },
  value: { ...typography.number, color: colors.textSecondary },
  track: { height: layout.progressHeight, borderRadius: radius.sm, backgroundColor: colors.surfaceRaised, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.sm },
});
