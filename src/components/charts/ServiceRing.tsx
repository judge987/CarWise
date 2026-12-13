import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G } from 'react-native-svg';

import { colors, spacing, typography } from '@/theme';

import { ChartEmpty, type ChartEmptyAction } from './ChartEmpty';
import { formatKm, NBSP } from './format';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Stan Terminu – decyduje wywołujący (logika), pierścień tylko dobiera kolor. */
export type ServiceRingStatus = 'ok' | 'dueSoon' | 'overdue';

export interface ServiceRingProps {
  /** Km pozostałe do Terminu. Ujemne = po terminie. `null` → stan „za mało danych”. */
  remainingKm: number | null;
  /** Interwał Terminu w km (np. 15 000). `null`/≤ 0 → stan „za mało danych”. */
  intervalKm: number | null;
  /** Nazwa Terminu, np. „Wymiana oleju”. */
  deadlineTitle: string;
  /** Stan Terminu (kolor wypełnienia). Domyślnie `ok`. */
  status?: ServiceRingStatus;
  /** Wartość szacunkowa (z Prognozowanego przebiegu) → „~” przed liczbą. */
  approximate?: boolean;
  /** Średnica pierścienia w dp (domyślnie 168). */
  size?: number;
  /** Opcjonalna akcja w stanie „za mało danych” (np. „Podaj przebieg”). */
  emptyAction?: ChartEmptyAction;
}

const FILL_MS = 900;
const STROKE = 12;

const statusColor: Record<ServiceRingStatus, string> = {
  ok: colors.status.ok,
  dueSoon: colors.status.dueSoon,
  overdue: colors.status.overdue,
};

/**
 * Pierścień „do następnego serwisu”: ile km zostało z interwału.
 * Czysty komponent: nic nie liczy z danych auta – rysuje to, co dostanie.
 *
 * @example
 * <ServiceRing remainingKm={3400} intervalKm={15000} deadlineTitle="Wymiana oleju" approximate />
 * <ServiceRing remainingKm={-900} intervalKm={15000} deadlineTitle="Wymiana oleju" status="overdue" approximate />
 */
export function ServiceRing({
  remainingKm,
  intervalKm,
  deadlineTitle,
  status = 'ok',
  approximate = false,
  size = 168,
  emptyAction,
}: ServiceRingProps) {
  const reduceMotion = useReducedMotion();
  const hasData = remainingKm != null && Number.isFinite(remainingKm) && intervalKm != null && intervalKm > 0;
  const overdue = hasData && remainingKm < 0;
  const fraction = !hasData ? 0 : overdue ? 1 : Math.min(1, remainingKm / intervalKm);

  const progress = useSharedValue(reduceMotion ? fraction : 0);
  useEffect(() => {
    if (reduceMotion) {
      progress.set(fraction);
      return;
    }
    progress.set(withTiming(fraction, { duration: FILL_MS, easing: Easing.out(Easing.cubic) }));
  }, [fraction, reduceMotion, progress]);

  const r = (size - STROKE) / 2;
  const c = size / 2;
  const circumference = 2 * Math.PI * r;
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.get()),
    strokeOpacity: progress.get() > 0.005 ? 1 : 0,
  }));

  if (!hasData) {
    return <ChartEmpty text="Za mało danych – podaj przebieg, a pokażę, ile km zostało do serwisu" action={emptyAction} />;
  }

  const color = statusColor[overdue ? 'overdue' : status];
  const number = `${approximate ? '~' : ''}${formatKm(remainingKm)}${NBSP}km`;
  const sub = overdue ? 'po terminie' : 'zostało';

  return (
    <View
      style={styles.root}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${deadlineTitle}: ${number} ${sub}, interwał co ${formatKm(intervalKm)} km`}
    >
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle cx={c} cy={c} r={r} stroke={colors.surfaceRaised} strokeWidth={STROKE} fill="none" />
          <G rotation={-90} origin={`${c}, ${c}`}>
            <AnimatedCircle
              cx={c}
              cy={c}
              r={r}
              stroke={color}
              strokeWidth={STROKE}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={[circumference, circumference]}
              animatedProps={animatedProps}
            />
          </G>
        </Svg>
        <View style={styles.center} pointerEvents="none">
          <Text style={[styles.number, overdue && { color }]} numberOfLines={1} adjustsFontSizeToFit>
            {number}
          </Text>
          <Text style={styles.sub}>{sub}</Text>
        </View>
      </View>
      <Text style={styles.title}>{deadlineTitle}</Text>
      <Text style={styles.caption}>Interwał co {formatKm(intervalKm)}{NBSP}km</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center' },
  center: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: STROKE + spacing.xs,
  },
  number: { ...typography.title, fontVariant: ['tabular-nums'], color: colors.textPrimary },
  sub: { ...typography.caption, color: colors.textTertiary },
  title: { ...typography.bodyStrong, color: colors.textPrimary, marginTop: spacing.sm },
  caption: { ...typography.caption, color: colors.textTertiary, marginTop: spacing.xxs },
});
