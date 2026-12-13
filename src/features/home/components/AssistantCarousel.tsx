import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';

import { colors, layout, spacing, typography } from '@/theme';

import type { AssistantCard as Card } from '../logic';
import { AssistantCard } from './AssistantCard';

/** Karuzela Kart asystenta: swipe tylko do przeglądania, wystający brzeg następnej karty, licznik „1 z N”. */
export function AssistantCarousel({ cards, renderFooter }: { cards: Card[]; renderFooter?: (card: Card) => ReactNode }) {
  const { width } = useWindowDimensions();
  const cardWidth = width - layout.screenPadding * 2 - (cards.length > 1 ? layout.cardPeek : 0);
  const step = cardWidth + spacing.sm;
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const current = Math.min(index, cards.length - 1);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.max(0, Math.min(cards.length - 1, Math.round(e.nativeEvent.contentOffset.x / step)));
    if (i !== indexRef.current) {
      indexRef.current = i;
      setIndex(i);
      Haptics.selectionAsync();
    }
  };

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.section}>Asystent</Text>
        {cards.length > 1 && (
          <Text style={styles.counter}>
            {current + 1} z {cards.length}
          </Text>
        )}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={step}
        decelerationRate="fast"
        disableIntervalMomentum
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}>
        {cards.map((card) => (
          <AssistantCard key={card.key} card={card} width={cardWidth} footer={renderFooter?.(card)} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: layout.screenPadding,
    marginBottom: spacing.xs,
  },
  section: { ...typography.sectionTitle, color: colors.textTertiary },
  counter: { ...typography.caption, color: colors.textTertiary, fontVariant: ['tabular-nums'] },
  content: { paddingHorizontal: layout.screenPadding, gap: spacing.sm },
});
