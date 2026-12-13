import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { addOdometerReading, useCar, useSelectedCarId } from '@/state';
import { colors, layout, radius, spacing, typography } from '@/theme';

const MAX_KM = 999_999;
const NBSP = ' ';

/** „128400” → „128 400” (spacja niełamiąca). */
export function formatKm(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** Komunikat błędu albo null, gdy wartość poprawna. */
export function validateKm(digits: string, lastKm: number | undefined): string | null {
  if (digits === '') return 'Wpisz przebieg';
  const km = Number(digits);
  if (!Number.isInteger(km) || km < 0 || km > MAX_KM) return `Przebieg musi mieścić się w zakresie 0–${formatKm(MAX_KM)} km`;
  if (lastKm !== undefined && km < lastKm) return `Przebieg nie może być mniejszy niż ostatni odczyt (${formatKm(lastKm)} km)`;
  return null;
}

/**
 * Okno wpisania przebiegu (trasa `/mileage`, parametr `carId`; bez parametru – wybrane auto).
 * „Zapisz” dopisuje Odczyt przebiegu przez `addOdometerReading` i zamyka okno.
 */
export default function MileageWindow() {
  const params = useLocalSearchParams<{ carId?: string }>();
  const selectedCarId = useSelectedCarId();
  const car = useCar(params.carId ?? selectedCarId);
  const last = car.odometerReadings.at(-1);

  const [digits, setDigits] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const onChange = (text: string) => {
    setDigits(text.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 7));
    setError(null);
  };

  const onSave = () => {
    const err = validateKm(digits, last?.km);
    if (err) {
      setError(err);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    addOdometerReading(car.id, Number(digits));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.caption}>{car.nickname}</Text>
          <Text style={styles.title}>{last ? 'Zaktualizuj przebieg' : 'Podaj przebieg'}</Text>
          <Text style={styles.subtitle}>
            {car.make} {car.model} {car.version} {car.year}
          </Text>
        </View>

        <View style={styles.body}>
          <View style={[styles.field, focused && styles.fieldFocused, error !== null && styles.fieldError]}>
            <TextInput
              style={styles.input}
              value={digits === '' ? '' : formatKm(Number(digits))}
              onChangeText={onChange}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onSubmitEditing={onSave}
              keyboardType="number-pad"
              returnKeyType="done"
              autoFocus
              placeholder="0"
              placeholderTextColor={colors.textTertiary}
              selectionColor={colors.accent}
              accessibilityLabel="Przebieg w kilometrach"
            />
            <Text style={styles.unit}>km</Text>
          </View>
          {error !== null ? (
            <Text style={styles.error} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : (
            <Text style={styles.hint}>
              {last ? `Ostatni odczyt: ${formatKm(last.km)} km` : 'Na tej podstawie policzę terminy serwisowe'}
            </Text>
          )}
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={onSave}
            accessibilityRole="button"
            style={({ pressed }) => [styles.primary, pressed && styles.primaryPressed]}>
            <Text style={styles.primaryText}>Zapisz</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} accessibilityRole="button" style={styles.textButton}>
            <Text style={styles.textButtonText}>Anuluj</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1, paddingHorizontal: layout.screenPadding },
  header: { marginTop: spacing.lg, gap: spacing.xxs },
  caption: { ...typography.sectionTitle, color: colors.textTertiary },
  title: { ...typography.title, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  body: { marginTop: spacing.xl, gap: spacing.xs },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.surfaceRaised,
    paddingHorizontal: spacing.md,
    minHeight: layout.touchMin + spacing.lg,
  },
  fieldFocused: { borderColor: colors.accent },
  fieldError: { borderColor: colors.status.overdue },
  input: { ...typography.hero, flex: 1, color: colors.textPrimary, paddingVertical: spacing.xs },
  unit: { ...typography.status, color: colors.textSecondary, marginLeft: spacing.xs },
  hint: { ...typography.caption, color: colors.textTertiary },
  error: { ...typography.caption, color: colors.status.overdue },
  actions: { marginTop: 'auto', paddingBottom: spacing.md, gap: spacing.xs },
  primary: {
    minHeight: layout.touchMin,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryPressed: { backgroundColor: colors.accentPressed },
  primaryText: { ...typography.button, color: colors.onAccent },
  textButton: { minHeight: layout.touchMin, alignItems: 'center', justifyContent: 'center' },
  textButtonText: { ...typography.button, color: colors.accent },
});
