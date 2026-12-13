import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EMERGENCY_NUMBER, sosCollisionChecklist } from '@/data';
import { useSelectedCar } from '@/state';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';

const ASSISTANCE_ITEM_ID = 'sos-7';

function call(number: string) {
  const url = `tel:${number.replace(/\s/g, '')}`;
  Linking.openURL(url).catch(() => {
    Alert.alert('Nie udało się otworzyć telefonu', `Wybierz numer ręcznie: ${number}`);
  });
}

/** Ekran SOS – wypadek lub kolizja. Modal `/sos`, auto = wybrane w przełączniku. */
export default function SosCollisionScreen() {
  const car = useSelectedCar();
  const assistancePhone = car.policy?.assistancePhone ?? null;
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());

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

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Wypadek lub kolizja</Text>
        {sosCollisionChecklist.map((item, i) => {
          const isAssistance = item.id === ASSISTANCE_ITEM_ID;
          const text = isAssistance
            ? assistancePhone
              ? 'Zadzwoń do assistance.'
              : 'Zadzwoń do assistance – numer znajdziesz w polisie.'
            : item.text;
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
      </ScrollView>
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
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: spacing.xs },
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
