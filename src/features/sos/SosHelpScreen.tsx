import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useReducedMotion, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EMERGENCY_NUMBER, sosScenarios } from '@/data';
import { useSelectedCar } from '@/state';
import type { SosScenario } from '@/types';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';
import { callNumber as call } from '@/utils/phone';


const SCENARIO_ICONS: Record<SosScenario['id'], keyof typeof MaterialCommunityIcons.glyphMap> = {
  collision: 'car-emergency',
  animal: 'paw',
  tire: 'car-tire-alert',
};

/** Ekran Pomoc (modal `/sos`): wybór sytuacji, potem jej checklista. „Zadzwoń 112” zawsze na górze. */
export default function SosHelpScreen() {
  const car = useSelectedCar();
  const assistancePhone = car.policy?.assistancePhone ?? null;
  const [scenario, setScenario] = useState<SosScenario | null>(null);
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());

  const choose = (next: SosScenario | null) => {
    void Haptics.selectionAsync();
    setDone(new Set());
    setScenario(next);
  };

  // „Wstecz” z checklisty wraca do wyboru sytuacji, nie zamyka ekranu.
  useEffect(() => {
    if (!scenario) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setScenario(null);
      return true;
    });
    return () => sub.remove();
  }, [scenario]);

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setDone(next);
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        {scenario && (
          <Pressable
            onPress={() => choose(null)}
            accessibilityRole="button"
            accessibilityLabel="Wróć do wyboru sytuacji"
            hitSlop={spacing.xs}
            style={({ pressed }) => [styles.back, pressed && styles.closePressed]}
          >
            <Ionicons name="chevron-back" size={24} color={colors.textSecondary} />
            <Text style={styles.backText}>Inna sytuacja</Text>
          </Pressable>
        )}
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Zamknij"
          hitSlop={spacing.xs}
          style={({ pressed }) => [styles.close, pressed && styles.closePressed]}
        >
          <Ionicons name="close" size={28} color={colors.textPrimary} />
        </Pressable>
      </View>

      <Pressable
        onPress={() => call(EMERGENCY_NUMBER)}
        accessibilityRole="button"
        accessibilityLabel={`Zadzwoń ${EMERGENCY_NUMBER}`}
        style={({ pressed }) => [styles.call112, pressed && styles.call112Pressed]}
      >
        <Ionicons name="call" size={24} color={colors.onSos} />
        <Text style={styles.call112Text}>Zadzwoń {EMERGENCY_NUMBER}</Text>
      </Pressable>

      {!scenario ? (
        <Animated.View key="choose" entering={FadeIn.duration(durations.base)} style={styles.content}>
          <Text style={styles.title}>Co się stało?</Text>
          {sosScenarios.map((sc) => (
            <Pressable
              key={sc.id}
              onPress={() => choose(sc)}
              accessibilityRole="button"
              accessibilityLabel={`${sc.title}. ${sc.hint}`}
              style={({ pressed }) => [styles.tile, pressed && styles.tilePressed]}
            >
              <MaterialCommunityIcons name={SCENARIO_ICONS[sc.id]} size={28} color={colors.sosMuted} />
              <View style={styles.tileText}>
                <Text style={styles.tileTitle}>{sc.title}</Text>
                <Text style={styles.tileHint}>{sc.hint}</Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={colors.textTertiary} />
            </Pressable>
          ))}
        </Animated.View>
      ) : (
      <Animated.ScrollView key={scenario.id} entering={FadeIn.duration(durations.base)} contentContainerStyle={styles.content}>
        <Text style={styles.title}>{scenario.title}</Text>
        {scenario.items.map((item, i) => {
          const isAssistance = item.assistance === true;
          const text = isAssistance && !assistancePhone ? `${item.text} Numer znajdziesz w polisie.` : item.text;
          return (
            <View key={item.id}>
              {i > 0 && <View style={styles.separator} />}
              <ChecklistRow text={text} checked={done.has(item.id)} onToggle={() => toggle(item.id)} />
              {isAssistance && assistancePhone && (
                <Pressable
                  onPress={() => call(assistancePhone)}
                  accessibilityRole="button"
                  accessibilityLabel={`Zadzwoń do assistance ${assistancePhone}`}
                  style={({ pressed }) => [styles.assistance, pressed && styles.assistancePressed]}
                >
                  <Ionicons name="call-outline" size={20} color={colors.textPrimary} />
                  <Text style={styles.assistanceText}>{assistancePhone}</Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </Animated.ScrollView>
      )}
    </SafeAreaView>
  );
}

function ChecklistRow({ text, checked, onToggle }: { text: string; checked: boolean; onToggle: () => void }) {
  const reduceMotion = useReducedMotion();
  const dimStyle = useAnimatedStyle(() => ({
    opacity: withTiming(checked ? 0.6 : 1, { duration: reduceMotion ? 0 : durations.base - 20 }),
  }));

  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Animated.View style={[styles.rowInner, dimStyle]}>
        <Ionicons
          name={checked ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={checked ? colors.textTertiary : colors.textSecondary}
        />
        <Text style={[styles.rowText, checked && styles.rowTextDone]}>{text}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: layout.screenPadding },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginBottom: spacing.xs },
  back: { flexDirection: 'row', alignItems: 'center', minHeight: layout.touchMin, paddingRight: spacing.sm, borderRadius: radius.pill, marginRight: 'auto' },
  backText: { ...typography.button, color: colors.textSecondary },
  tile: {
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  tilePressed: { backgroundColor: colors.surfaceRaised },
  tileText: { flex: 1, gap: spacing.xxs },
  tileTitle: { ...typography.bodyStrong, color: colors.textPrimary },
  tileHint: { ...typography.caption, color: colors.textSecondary },
  close: {
    width: layout.touchMin,
    height: layout.touchMin,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: { backgroundColor: colors.surfaceRaised },
  call112: {
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.sosStrong,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  call112Pressed: { opacity: 0.85 },
  call112Text: { ...typography.title, color: colors.onSos },
  content: { paddingTop: spacing.lg, paddingBottom: spacing.xl },
  title: { ...typography.title, color: colors.textPrimary, marginBottom: spacing.sm },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
  row: { minHeight: layout.touchSos, borderRadius: radius.md, justifyContent: 'center' },
  rowPressed: { backgroundColor: colors.surface },
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xxs,
  },
  rowText: { ...typography.bodyStrong, color: colors.textPrimary, flex: 1 },
  rowTextDone: { color: colors.textTertiary, textDecorationLine: 'line-through' },
  assistance: {
    minHeight: layout.touchSos,
    marginLeft: 28 + spacing.sm + spacing.xxs,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
  },
  assistancePressed: { backgroundColor: colors.border },
  assistanceText: { ...typography.status, color: colors.textPrimary, fontVariant: ['tabular-nums'] },
});
