import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { WhereToBuySheet } from '@/components/parts-sheet';
import { cars, parts, purchaseOptions, today } from '@/data';
import { partContext } from '@/features/home/logic';
import { useCar } from '@/state';
import type { Part } from '@/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

/**
 * Modal `/parts` – arkusz „Gdzie kupić”.
 * Kontrakt: `router.push({ pathname: '/parts', params: { partId } })`; auto wynika z `part.carId`.
 */
export default function WhereToBuyScreen() {
  const { partId } = useLocalSearchParams<{ partId: string }>();
  const id = Array.isArray(partId) ? partId[0] : partId;
  const part = parts.find((p) => p.id === id);
  const carKnown = part != null && cars.some((c) => c.id === part.carId);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.handle} />
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Zamknij"
          style={({ pressed }) => [styles.close, pressed && styles.closePressed]}
        >
          <Ionicons name="close" size={26} color={colors.textPrimary} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {part && carKnown ? (
          <PartContent part={part} />
        ) : (
          <View>
            <Text style={styles.emptyTitle}>Nie znalazłem tej części</Text>
            <Text style={styles.emptyText}>Wróć i wybierz część z listy – pokażę, gdzie ją kupić.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function PartContent({ part }: { part: Part }) {
  const car = useCar(part.carId);
  // Opis z aktualnego stanu Terminu, nie ze stałego tekstu w danych.
  return <WhereToBuySheet part={{ ...part, context: partContext(part, car, today()) }} car={car} options={purchaseOptions} />;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface, paddingHorizontal: layout.screenPadding },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginTop: spacing.xs,
  },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end' },
  close: {
    width: layout.touchMin,
    height: layout.touchMin,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: { backgroundColor: colors.surfaceRaised },
  content: { paddingBottom: spacing.xl },
  emptyTitle: { ...typography.bodyStrong, color: colors.textPrimary },
  emptyText: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xxs },
});
