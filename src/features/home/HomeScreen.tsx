import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { parts } from '@/data';
import { markDone, snooze, type SnoozeKey } from '@/state';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';
import type { Deadline } from '@/types';

import { AssistantCarousel } from './components/AssistantCarousel';
import { CarHeader } from './components/CarHeader';
import { CardActions, type CardAction } from './components/CardActions';
import { CarSwitcher } from './components/CarSwitcher';
import { Snackbar } from './components/Snackbar';
import { StatusLine } from './components/StatusLine';
import { UpcomingList } from './components/UpcomingList';
import { TipDrawer, type TipDrawerHandle } from './drawer/TipDrawer';
import type { AssistantCard } from './logic';
import { useHomeModel } from './useHomeModel';

const SUCCESS_MS = 400;
const SNACKBAR_MS = 4000;

interface Undo {
  id: number;
  message: string;
  revert: () => void;
}

export default function HomeScreen() {
  const model = useHomeModel();
  const { car, mileage } = model;
  const [successKey, setSuccessKey] = useState<string | null>(null);
  const drawer = useRef<TipDrawerHandle>(null);
  const [undo, setUndo] = useState<Undo | null>(null);

  // Snackbar znika po ~4 s albo przy zmianie auta.
  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), SNACKBAR_MS);
    return () => clearTimeout(t);
  }, [undo]);
  useEffect(() => setUndo(null), [car.id]);

  const offerUndo = (message: string, revert: () => void) => setUndo({ id: Date.now(), message, revert });
  const onUndo = () => {
    if (!undo) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    undo.revert();
    setUndo(null);
  };

  const onSnooze = (card: AssistantCard) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    offerUndo(`Odłożono: ${shortTitle(card)}`, snooze(car.id, card.key as SnoozeKey));
  };

  const onDone = (card: AssistantCard) => {
    const deadline = card.status?.deadline as Deadline | undefined;
    // Drugie stuknięcie w trakcie animacji sukcesu nie zapisuje „Zrobione” drugi raz.
    if (!deadline || successKey) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSuccessKey(card.key);
    setTimeout(() => {
      const revert = markDone(car.id, deadline.id, deadline.intervalKm ? mileage?.km : undefined);
      offerUndo(`Zrobione: ${deadline.title.toLowerCase()}`, revert);
      setSuccessKey(null);
    }, SUCCESS_MS);
  };

  const actionsFor = (card: AssistantCard): CardAction[] => {
    const later: CardAction = { label: 'Przypomnij za 7 dni', variant: 'text', onPress: () => onSnooze(card) };
    switch (card.kind) {
      case 'overdue':
      case 'dueSoon': {
        const part = parts.find((p) => p.deadlineId === (card.status?.deadline as Deadline | undefined)?.id);
        const partsAction: CardAction[] = part
          ? [{ label: 'Części', variant: 'text', onPress: () => router.push({ pathname: '/parts', params: { partId: part.id } }) }]
          : [];
        return [{ label: 'Zrobione', onPress: () => onDone(card) }, later, ...partsAction];
      }
      case 'anomaly':
        return [{ label: 'Pokaż wykres', onPress: () => drawer.current?.open({ chart: 'fuel' }) }, later];
      case 'onboarding':
        return card.onboarding === 'mileage'
          ? [{ label: 'Podaj przebieg', variant: 'primary', onPress: () => router.push({ pathname: '/mileage', params: { carId: car.id } }) }]
          : [{ label: 'Dodaj polisę', onPress: () => router.push('/documents') }];
      default:
        return [];
    }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.top}>
        <CarSwitcher />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* key = auto: zmiana auta → crossfade treści i karuzela od karty 1 */}
        <Animated.View key={car.id} entering={FadeIn.duration(durations.base)} style={styles.content}>
          <CarHeader car={car} mileage={mileage} />
          <StatusLine text={model.status.text} tone={model.status.tone} />
          <AssistantCarousel
            cards={model.cards}
            successKey={successKey}
            renderFooter={(card) => {
              const actions = actionsFor(card);
              return actions.length ? <CardActions actions={actions} /> : null;
            }}
          />
          <UpcomingList items={model.upcoming} snoozed={model.snoozed} />
        </Animated.View>
      </ScrollView>
      <View style={styles.bottomBar} pointerEvents="box-none">
        {undo && (
          <View style={styles.snackbar}>
            <Snackbar key={undo.id} message={undo.message} onUndo={onUndo} />
          </View>
        )}
        <Pressable
          onPress={() => drawer.current?.open()}
          accessibilityRole="button"
          style={({ pressed }) => [styles.tipButton, pressed && { opacity: 0.8 }]}>
          <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color={colors.accent} />
          <Text style={styles.tipButtonText}>Wskazówka dnia</Text>
        </Pressable>
      </View>
      <TipDrawer ref={drawer} car={car} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  top: { paddingTop: spacing.xs, paddingBottom: spacing.sm },
  scroll: { paddingBottom: spacing.xxl + layout.touchMin + spacing.md },
  content: { gap: spacing.lg, paddingTop: spacing.xs },
  bottomBar: { position: 'absolute', left: 0, right: 0, bottom: spacing.md, alignItems: 'center', gap: spacing.xs },
  snackbar: { alignSelf: 'stretch', paddingHorizontal: spacing.md },
  tipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    height: layout.touchMin,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipButtonText: { ...typography.button, color: colors.textPrimary },
});

function shortTitle(card: AssistantCard): string {
  if (card.kind === 'anomaly') return 'wzrost spalania';
  const d = card.status?.deadline;
  return d ? d.title.toLowerCase() : card.title.toLowerCase();
}
