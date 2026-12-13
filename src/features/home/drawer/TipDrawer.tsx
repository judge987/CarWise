import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetSpringConfigs,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import * as Haptics from 'expo-haptics';
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { BackHandler, Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing, springs, typography } from '@/theme';
import type { Car, Tip } from '@/types';

import { ChartSlot, type DrawerChart } from './ChartSlot';
import { pickTip } from './pickTip';

const IMAGES = [require('@/assets/images/drawer-car.png'), require('@/assets/images/drawer-care.png')];
const CASCADE_MS = 60;

export interface TipDrawerHandle {
  /** Otwiera drawer; `chart` wymusza wykres (np. „Pokaż wykres” z karty Anomalii). */
  open: (options?: { chart?: DrawerChart }) => void;
}

interface Content {
  tip: Tip;
  image: number;
  chart: DrawerChart;
  openCount: number;
}

export function TipDrawer({ car, ref }: { car: Car; ref: Ref<TipDrawerHandle> }) {
  const sheet = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // Połowa szerokości treści – obraz to akcent, nie główna treść drawera.
  const imageWidth = (width - spacing.md * 2) / 2;
  const [content, setContent] = useState<Content | null>(null);
  const animationConfigs = useBottomSheetSpringConfigs(springs.drawer);
  const [isOpen, setIsOpen] = useState(false);
  // Osobno od isOpen: tło puszcza dotyk już na starcie zamykania, a „Wstecz” działa do końca animacji.
  const [closing, setClosing] = useState(false);

  // Android „Wstecz” zamyka drawer zamiast całej aplikacji.
  useEffect(() => {
    if (!isOpen) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      sheet.current?.dismiss();
      return true;
    });
    return () => sub.remove();
  }, [isOpen]);

  useImperativeHandle(ref, () => ({
    open: (options) => {
      setContent((prev) => {
        const openCount = (prev?.openCount ?? 0) + 1;
        return {
          tip: pickTip(car.drivetrain, prev?.tip.id ?? null),
          image: IMAGES[openCount % IMAGES.length],
          // Wykresy na zmianę przy kolejnych otwarciach; „Pokaż wykres” wymusza spalanie.
          chart: options?.chart ?? (prev?.chart === 'fuel' ? 'service' : 'fuel'),
          openCount,
        };
      });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setIsOpen(true);
      setClosing(false);
      sheet.current?.present();
    },
  }));

  // Bez tego tło łapało dotyk do końca animacji zamykania i pierwsze stuknięcie w „Wskazówka dnia” ginęło.
  const renderBackdrop = (props: BottomSheetBackdropProps) => (
    <View style={StyleSheet.absoluteFill} pointerEvents={closing ? 'none' : 'auto'}>
      <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.55} pressBehavior="close" />
    </View>
  );

  return (
    <BottomSheetModal
      ref={sheet}
      animationConfigs={animationConfigs}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.handle}
      onDismiss={() => setIsOpen(false)}
      onAnimate={(from, to) => {
        if (from >= 0 && to === -1) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          setClosing(true);
        }
      }}>
      <BottomSheetView style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}>
        {content && (
          <View key={content.openCount} style={styles.blocks}>
            <Animated.View entering={FadeInDown.delay(0).duration(280)}>
              <Text style={styles.section}>Wskazówka dnia</Text>
              <Text style={styles.tip}>{content.tip.text}</Text>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(CASCADE_MS).duration(280)}>
              <Image
                source={content.image}
                style={[styles.image, { width: imageWidth, height: Math.round((imageWidth * 2) / 3) }]}
                resizeMode="cover"
                accessibilityIgnoresInvertColors
              />
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(CASCADE_MS * 2).duration(280)}>
              <Text style={styles.section}>Twoje auto w liczbach</Text>
              <ChartSlot car={car} chart={content.chart} />
            </Animated.View>
          </View>
        )}
      </BottomSheetView>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.surface, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  handle: { backgroundColor: colors.border, width: 36, height: 4 },
  content: { paddingHorizontal: spacing.md, paddingTop: spacing.xs },
  blocks: { gap: spacing.lg },
  section: { ...typography.sectionTitle, color: colors.textTertiary, marginBottom: spacing.xs },
  tip: { ...typography.title, fontSize: 20, lineHeight: 27, color: colors.textPrimary },
  image: { borderRadius: radius.lg, alignSelf: 'center' },
});
