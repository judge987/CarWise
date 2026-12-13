import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { selectCar, useCars, useSelectedCarId } from '@/state';
import { colors, layout, radius, spacing, typography } from '@/theme';

export function CarSwitcher() {
  const cars = useCars();
  const selectedId = useSelectedCarId();
  return (
    <View style={styles.row}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips} style={styles.scroll}>
        {cars.map((car) => {
          const active = car.id === selectedId;
          return (
            <Pressable
              key={car.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => {
                if (active) return;
                Haptics.selectionAsync();
                selectCar(car.id);
              }}
              style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}>
              <Text style={[styles.chipText, { color: active ? colors.accent : colors.textSecondary }]}>{car.nickname}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Pomoc – co zrobić w sytuacji na drodze"
        onPress={() => router.push('/sos')}
        style={({ pressed }) => [styles.sos, pressed && { opacity: 0.7 }]}>
        <MaterialCommunityIcons name="lifebuoy" size={18} color={colors.sosMuted} />
        <Text style={styles.sosText}>Pomoc</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingRight: layout.screenPadding, gap: spacing.xs },
  scroll: { flexGrow: 1, flexShrink: 1 },
  chips: { paddingLeft: layout.screenPadding, gap: spacing.xs },
  chip: { height: 40, paddingHorizontal: spacing.md, borderRadius: radius.pill, justifyContent: 'center' },
  chipIdle: { borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.accentSoft },
  chipText: { ...typography.button },
  sos: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.sosMutedSoft,
  },
  sosText: { ...typography.button, color: colors.sosMuted, letterSpacing: 0.5 },
});
