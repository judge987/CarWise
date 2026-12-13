import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';
import type { Car } from '@/types';

export type DrawerChart = 'fuel' | 'service';

/** Miejsce na wykres w drawerze – podpinane w tiku 10 (wykresy od A1). */
export function ChartSlot({ chart }: { car: Car; chart: DrawerChart }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{chart === 'fuel' ? 'Spalanie' : 'Do serwisu'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: 160, borderRadius: radius.lg, backgroundColor: colors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  text: { ...typography.caption, color: colors.textTertiary, padding: spacing.md },
});
