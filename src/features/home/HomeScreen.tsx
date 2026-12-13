import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { markDone, snooze, type SnoozeKey } from '@/state';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';
import type { Deadline } from '@/types';

import { AssistantCarousel } from './components/AssistantCarousel';
import { CarHeader } from './components/CarHeader';
import { CardActions, type CardAction } from './components/CardActions';
import { CarSwitcher } from './components/CarSwitcher';
import { StatusLine } from './components/StatusLine';
import { UpcomingList } from './components/UpcomingList';
import { TipDrawer, type TipDrawerHandle } from './drawer/TipDrawer';
import type { AssistantCard } from './logic';
import { useHomeModel } from './useHomeModel';

const SUCCESS_MS = 400;

export default function HomeScreen() {
  const model = useHomeModel();
  const { car, mileage } = model;
  const [successKey, setSuccessKey] = useState<string | null>(null);
  const drawer = useRef<TipDrawerHandle>(null);

  const onSnooze = (card: AssistantCard) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    snooze(car.id, card.key as SnoozeKey);
  };

  const onDone = (card: AssistantCard) => {
    const deadline = card.status?.deadline as Deadline | undefined;
    if (!deadline) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSuccessKey(card.key);
    setTimeout(() => {
      markDone(car.id, deadline.id, deadline.intervalKm ? mileage?.km : undefined);
      setSuccessKey(null);
    }, SUCCESS_MS);
  };

  const actionsFor = (card: AssistantCard): CardAction[] => {
    const later: CardAction = { label: 'Przypomnij za 7 dni', variant: 'text', onPress: () => onSnooze(card) };
    switch (card.kind) {
      case 'overdue':
      case 'dueSoon':
        return [{ label: 'Zrobione', onPress: () => onDone(card) }, later];
      case 'anomaly':
        return [later];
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
  bottomBar: { position: 'absolute', left: 0, right: 0, bottom: spacing.md, alignItems: 'center' },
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
