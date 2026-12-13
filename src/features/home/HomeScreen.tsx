import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, durations, spacing } from '@/theme';

import { AssistantCarousel } from './components/AssistantCarousel';
import { CarHeader } from './components/CarHeader';
import { CarSwitcher } from './components/CarSwitcher';
import { StatusLine } from './components/StatusLine';
import { UpcomingList } from './components/UpcomingList';
import { useHomeModel } from './useHomeModel';

export default function HomeScreen() {
  const model = useHomeModel();
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.top}>
        <CarSwitcher />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* key = auto: zmiana auta → crossfade treści i karuzela od karty 1 */}
        <Animated.View key={model.car.id} entering={FadeIn.duration(durations.base)} style={styles.content}>
          <CarHeader car={model.car} mileage={model.mileage} />
          <StatusLine text={model.status.text} tone={model.status.tone} />
          <AssistantCarousel cards={model.cards} />
          <UpcomingList items={model.upcoming} snoozed={model.snoozed} />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  top: { paddingTop: spacing.xs, paddingBottom: spacing.sm },
  scroll: { paddingBottom: spacing.xxl },
  content: { gap: spacing.lg, paddingTop: spacing.xs },
});
