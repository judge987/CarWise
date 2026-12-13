import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';
import type { Car } from '@/types';

import { formatNumber, plural, type Mileage } from '../logic';

export function CarHeader({ car, mileage }: { car: Car; mileage: Mileage | null }) {
  const openMileage = () => router.push({ pathname: '/mileage', params: { carId: car.id } });
  return (
    <View style={styles.root}>
      <Text style={styles.model}>
        {car.make} {car.model} {car.version} · {car.year}
      </Text>
      {mileage ? (
        <>
          <View style={styles.heroRow} accessible accessibilityLabel={`Przebieg ${mileage.isForecast ? 'około ' : ''}${mileage.km} kilometrów`}>
            {mileage.isForecast && <Text style={styles.tilde}>~</Text>}
            <Text style={styles.hero}>{formatNumber(mileage.km)}</Text>
            <Text style={styles.unit}>km</Text>
          </View>
          <View style={styles.readingRow}>
            <Text style={styles.reading}>
              {mileage.daysSinceLastReading > 0
                ? `odczyt sprzed ${mileage.daysSinceLastReading} ${plural(mileage.daysSinceLastReading, ['dnia', 'dni', 'dni'])}: ${formatNumber(mileage.lastReading.km)} km`
                : 'odczyt z dziś'}
            </Text>
            <Pressable onPress={openMileage} hitSlop={12} accessibilityRole="button">
              <Text style={styles.link}>Zaktualizuj</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Pressable onPress={openMileage} accessibilityRole="button" style={styles.emptyHero}>
          <Text style={styles.emptyHeroText}>Podaj aktualny przebieg</Text>
          <Text style={styles.reading}>Dodane dziś · bez historii</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { paddingHorizontal: spacing.md },
  model: { ...typography.body, color: colors.textSecondary },
  heroRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: spacing.xxs },
  tilde: { ...typography.title, color: colors.textTertiary, marginRight: spacing.xxs },
  hero: { ...typography.hero, color: colors.textPrimary },
  unit: { ...typography.title, color: colors.textSecondary, marginLeft: spacing.xs },
  readingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xxs },
  reading: { ...typography.caption, color: colors.textTertiary },
  link: { ...typography.caption, fontWeight: '600', color: colors.accent },
  emptyHero: { marginTop: spacing.xs, paddingVertical: spacing.xxs },
  emptyHeroText: { ...typography.title, fontSize: 28, lineHeight: 34, color: colors.accent },
});
