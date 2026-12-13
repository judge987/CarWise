import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { addMonths, daysBetween, today } from '@/data';
import { useSelectedCar } from '@/state';
import { colors, layout, radius, spacing, typography } from '@/theme';
import type { Car, Policy } from '@/types';
import { callNumber } from '@/utils/phone';

const DUE_SOON_DAYS = 30;

/** Odmiana: 1 dzień, 2 dni, 5 dni. */
function daysLabel(n: number): string {
  return Math.abs(n) === 1 ? 'dzień' : 'dni';
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function validity(days: number): string {
  if (days < 0) return `Wygasła ${-days} ${daysLabel(days)} temu`;
  if (days === 0) return 'Wygasa dziś';
  return `Jeszcze ${days} ${daysLabel(days)}`;
}

function callAssistance(phone: string) {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  callNumber(phone);
}

/** Koniec ważności z Terminu OC (po „Zrobione” przesuwa się o rok); bez Terminu – z polisy. */
function policyValidUntil(car: Car, policy: Policy): string {
  const d = car.deadlines.find((x) => x.id === policy.deadlineId);
  return d?.lastDone ? addMonths(d.lastDone.date, d.intervalMonths ?? 12) : policy.validUntil;
}

export default function DocumentsView() {
  const car = useSelectedCar();

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Dokumenty</Text>
          <Text style={styles.subtitle}>
            {car.nickname} · {car.make} {car.model} {car.version}
          </Text>
        </View>
        {car.policy ? <PolicyCard policy={car.policy} validUntil={policyValidUntil(car, car.policy)} /> : <EmptyPolicy />}
      </ScrollView>
    </SafeAreaView>
  );
}

function PolicyCard({ policy, validUntil }: { policy: Policy; validUntil: string }) {
  const days = daysBetween(today(), validUntil);
  const dueSoon = days <= DUE_SOON_DAYS;
  const hasAssistance = policy.coverage.includes('Assistance');

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Polisa</Text>
      <Text style={styles.insurer}>{policy.insurer}</Text>

      <View style={styles.chips}>
        {policy.coverage.map((c) => (
          <View key={c} style={styles.chip}>
            <Text style={styles.chipText}>{c}</Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>Ważna do</Text>
        <Text style={styles.value}>{formatDate(validUntil)}</Text>
      </View>
      <View style={styles.validity}>
        {dueSoon && <View style={styles.dot} />}
        <Text style={[styles.validityText, dueSoon && styles.validityDueSoon]}>
          {validity(days)}
          {dueSoon && days >= 0 ? ' – zbliża się odnowienie OC' : ''}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Numer polisy</Text>
        <Text style={styles.value} selectable>
          {policy.policyNumber}
        </Text>
      </View>

      {hasAssistance && (
        <>
          <View style={styles.divider} />
          <Text style={styles.label}>Assistance, całą dobę</Text>
          <Text style={styles.value}>{policy.assistancePhone}</Text>
          <Pressable
            onPress={() => callAssistance(policy.assistancePhone)}
            accessibilityRole="button"
            accessibilityLabel={`Zadzwoń do assistance, ${policy.assistancePhone}`}
            style={({ pressed }) => [styles.primary, pressed && styles.primaryPressed]}>
            <MaterialCommunityIcons name="phone" size={20} color={colors.onAccent} />
            <Text style={styles.primaryText}>Zadzwoń do assistance</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

function EmptyPolicy() {
  return (
    <View style={styles.card}>
      <Text style={styles.emptyTitle}>Dodaj polisę – przypomnę o OC</Text>
      <Text style={styles.emptyText}>Pokażę zakres i ważność, a numer assistance będzie pod ręką.</Text>
      <Pressable
        onPress={() => Alert.alert('Dodawanie polisy', 'Dodawanie polisy pojawi się w kolejnej wersji.')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.secondary, pressed && styles.secondaryPressed]}>
        <Text style={styles.secondaryText}>Dodaj polisę</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: spacing.lg },
  header: { marginTop: spacing.lg, marginBottom: spacing.lg, gap: spacing.xxs },
  title: { ...typography.title, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs },
  sectionTitle: { ...typography.sectionTitle, color: colors.textTertiary },
  insurer: { ...typography.title, color: colors.textPrimary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xxs },
  chip: { backgroundColor: colors.surfaceRaised, borderRadius: radius.sm, paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs },
  chipText: { ...typography.caption, color: colors.textPrimary },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: spacing.sm },
  label: { ...typography.caption, color: colors.textTertiary },
  value: { ...typography.number, color: colors.textPrimary },
  validity: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs },
  dot: { width: layout.statusDot, height: layout.statusDot, borderRadius: radius.pill, backgroundColor: colors.status.dueSoon },
  validityText: { ...typography.body, color: colors.textSecondary },
  validityDueSoon: { color: colors.status.dueSoon },
  primary: {
    marginTop: spacing.sm,
    minHeight: layout.touchMin,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  primaryPressed: { backgroundColor: colors.accentPressed },
  primaryText: { ...typography.button, color: colors.onAccent },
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
