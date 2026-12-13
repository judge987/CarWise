import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { parts, today } from '@/data';
import { partContext } from '@/features/home/logic';
import { useSelectedCar } from '@/state';
import { colors, layout, radius, spacing, typography } from '@/theme';
import type { Car, Part } from '@/types';
import { formatPriceRange } from '@/utils/format';

function openWhereToBuy(part: Part) {
  Haptics.selectionAsync();
  router.push({ pathname: '/parts', params: { partId: part.id } });
}

export default function ServiceView() {
  const car = useSelectedCar();
  const carParts = parts.filter((p) => p.carId === car.id);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <FlatList
        data={carParts}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<Header car={car} hasParts={carParts.length > 0} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<EmptyParts car={car} />}
        renderItem={({ item }) => <PartRow part={item} context={partContext(item, car, today())} />}
      />
    </SafeAreaView>
  );
}

function Header({ car, hasParts }: { car: Car; hasParts: boolean }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Serwis</Text>
      <Text style={styles.subtitle}>
        Pasuje do: {car.make} {car.model} {car.version} {car.year}
      </Text>
      {hasParts && <Text style={[styles.sectionTitle, styles.sectionGap]}>Najczęściej kupowane</Text>}
    </View>
  );
}

function PartRow({ part, context }: { part: Part; context: string }) {
  return (
    <Pressable
      onPress={() => openWhereToBuy(part)}
      accessibilityRole="button"
      accessibilityLabel={`${part.name}, ${context}, orientacyjnie ${formatPriceRange(part.price)}`}
      accessibilityHint="Pokazuje, gdzie kupić"
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      <View style={styles.rowText}>
        <Text style={styles.rowName}>{part.name}</Text>
        <Text style={styles.rowContext}>{context}</Text>
        <Text style={styles.rowPrice}>{formatPriceRange(part.price)}</Text>
      </View>
      <Text style={styles.rowAction}>Gdzie kupić</Text>
      <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textTertiary} />
    </Pressable>
  );
}

function EmptyParts({ car }: { car: Car }) {
  const hasReadings = car.odometerReadings.length > 0;
  return (
    <View style={styles.card}>
      <Text style={styles.emptyTitle}>{hasReadings ? 'Dobiorę części do terminów' : 'Podaj przebieg, a dobiorę części'}</Text>
      <Text style={styles.emptyText}>
        Pokażę, które części będą potrzebne przy najbliższych terminach i gdzie je kupić.
      </Text>
      {!hasReadings && (
        <Pressable
          onPress={() => router.push({ pathname: '/mileage', params: { carId: car.id } })}
          accessibilityRole="button"
          style={({ pressed }) => [styles.secondary, pressed && styles.secondaryPressed]}>
          <Text style={styles.secondaryText}>Podaj przebieg</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: spacing.lg },
  header: { marginTop: spacing.lg, marginBottom: spacing.sm, gap: spacing.xxs },
  title: { ...typography.title, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  sectionTitle: { ...typography.sectionTitle, color: colors.textTertiary },
  sectionGap: { marginTop: spacing.lg },
  separator: { height: 1, backgroundColor: colors.border },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    gap: spacing.xs,
    borderRadius: radius.md,
  },
  rowPressed: { backgroundColor: colors.accentSoft },
  rowText: { flex: 1, gap: spacing.xxs },
  rowName: { ...typography.body, color: colors.textPrimary },
  rowContext: { ...typography.caption, color: colors.textTertiary },
  rowPrice: { ...typography.caption, color: colors.textSecondary },
  rowAction: { ...typography.caption, color: colors.accent },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs, marginTop: spacing.sm },
  emptyTitle: { ...typography.bodyStrong, color: colors.textPrimary },
  emptyText: { ...typography.body, color: colors.textSecondary },
  secondary: {
    marginTop: spacing.xs,
    minHeight: layout.touchMin,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryPressed: { backgroundColor: colors.border },
  secondaryText: { ...typography.button, color: colors.textPrimary },
});
