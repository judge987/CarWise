import { useEffect, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { ChartEmpty, type ChartEmptyAction } from './ChartEmpty';
import { formatDecimal } from './format';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Jeden punkt wykresu: miesiąc (podpis osi X) i średnie spalanie w l/100 km. */
export interface FuelPoint {
  /** Krótki podpis miesiąca, np. „lip”. */
  label: string;
  /** Spalanie w l/100 km. */
  value: number;
}

export interface FuelLineChartProps {
  /** Punkty w kolejności chronologicznej (zwykle 6 miesięcy). Mniej niż 2 → stan „za mało danych”. */
  points: FuelPoint[];
  /**
   * Indeks punktu, od którego zaczyna się wzrost (Anomalia). Odcinek od tego punktu do końca
   * jest rysowany kolorem `status.anomaly`. `null`/brak albo indeks poza zakresem → bez zaznaczenia.
   */
  riseStartIndex?: number | null;
  /** Wysokość obszaru wykresu w dp (domyślnie 168). Szerokość – cała dostępna. */
  height?: number;
  /** Opcjonalna akcja w stanie „za mało danych” (np. „Dodaj tankowanie”). */
  emptyAction?: ChartEmptyAction;
}

const DRAW_MS = 900;
const PAD_X = spacing.md;
const PAD_TOP = spacing.lg + spacing.xxs; // miejsce na podpis wartości nad punktem
const PAD_BOTTOM = spacing.lg; // miejsce na podpisy miesięcy
const STROKE = 3;

/**
 * Linia spalania z ostatnich miesięcy z zaznaczonym wzrostem.
 * Czysty komponent: nic nie liczy z danych auta – rysuje dokładnie to, co dostanie.
 *
 * @example
 * <FuelLineChart
 *   points={[
 *     { label: 'lip', value: 5.6 }, { label: 'sie', value: 5.5 }, { label: 'wrz', value: 5.7 },
 *     { label: 'paź', value: 5.6 }, { label: 'lis', value: 6.4 }, { label: 'gru', value: 6.9 },
 *   ]}
 *   riseStartIndex={3}
 * />
 */
export function FuelLineChart({ points, riseStartIndex = null, height = 168, emptyAction }: FuelLineChartProps) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(Math.round(e.nativeEvent.layout.width));

  const valid = points.filter((p) => Number.isFinite(p.value));
  if (valid.length < 2) {
    return (
      <ChartEmpty
        text="Za mało danych – dodaj 2 tankowania, a pokażę spalanie"
        action={emptyAction}
      />
    );
  }

  const n = valid.length;
  const rise = riseStartIndex != null && riseStartIndex >= 0 && riseStartIndex < n - 1 ? riseStartIndex : null;
  const last = valid[n - 1];

  const summary =
    rise != null
      ? `Wzrost od ${valid[rise].label}: ${formatDecimal(valid[rise].value)} → ${formatDecimal(last.value)} l/100 km`
      : `Ostatnio ${formatDecimal(last.value)} l/100 km`;

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Spalanie w ostatnich miesiącach. ${summary}`}
    >
      <View style={{ height }} onLayout={onLayout}>
        {width > 0 && <Plot points={valid} rise={rise} width={width} height={height} />}
      </View>
      <View style={styles.legend}>
        <View style={[styles.legendDot, { backgroundColor: rise != null ? colors.status.anomaly : colors.textSecondary }]} />
        <Text style={[styles.legendText, rise != null && { color: colors.status.anomaly }]}>{summary}</Text>
      </View>
    </View>
  );
}

function Plot({ points, rise, width, height }: { points: FuelPoint[]; rise: number | null; width: number; height: number }) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  const dataKey = points.map((p) => `${p.label}:${p.value}`).join('|') + `#${rise}`;

  useEffect(() => {
    if (reduceMotion) {
      progress.set(1);
      return;
    }
    progress.set(0);
    progress.set(withTiming(1, { duration: DRAW_MS, easing: Easing.out(Easing.cubic) }));
  }, [dataKey, reduceMotion, progress]);

  // --- geometria ---
  const n = points.length;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const plotH = height - PAD_TOP - PAD_BOTTOM;
  const baseY = PAD_TOP + plotH;
  const stepX = (width - PAD_X * 2) / (n - 1);

  const xy = points.map((p, i) => ({
    x: PAD_X + i * stepX,
    y: PAD_TOP + (1 - (p.value - lo) / (hi - lo)) * plotH,
  }));

  // długości skumulowane – do rysowania linii przez strokeDashoffset
  const cum: number[] = [0];
  for (let i = 1; i < n; i++) {
    cum.push(cum[i - 1] + Math.hypot(xy[i].x - xy[i - 1].x, xy[i].y - xy[i - 1].y));
  }
  const total = cum[n - 1];

  const toD = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const lineD = toD(xy);
  const risePts = rise != null ? xy.slice(rise) : [];
  const riseD = risePts.length > 1 ? toD(risePts) : null;
  const riseStart = rise != null ? cum[rise] : 0;
  const riseLen = total - riseStart;
  const areaD =
    riseD != null
      ? `${riseD} L${risePts[risePts.length - 1].x.toFixed(1)} ${baseY} L${risePts[0].x.toFixed(1)} ${baseY} Z`
      : null;

  const lastIdx = n - 1;
  const labelFor = (i: number) => formatDecimal(points[i].value);

  return (
    <Svg width={width} height={height}>
      <Line x1={PAD_X} x2={width - PAD_X} y1={baseY} y2={baseY} stroke={colors.border} strokeWidth={1} />

      {areaD != null && <RiseArea d={areaD} progress={progress} />}

      <DrawnPath d={lineD} length={total} progress={progress} color={colors.textSecondary} />
      {riseD != null && (
        <DrawnPath
          d={riseD}
          length={riseLen}
          progress={progress}
          color={colors.status.anomaly}
          window={{ start: riseStart / total, end: 1 }}
        />
      )}

      {xy.map((p, i) => (
        <Dot
          key={i}
          x={p.x}
          y={p.y}
          at={total ? cum[i] / total : 1}
          progress={progress}
          emphasis={i === lastIdx || i === rise}
          color={rise != null && i >= rise ? colors.status.anomaly : colors.textSecondary}
        />
      ))}

      {/* minimalne podpisy: wartość pierwszego, początku wzrostu i ostatniego punktu */}
      {[0, rise, lastIdx]
        .filter((i): i is number => i != null)
        .filter((i, k, arr) => arr.indexOf(i) === k)
        .map((i) => (
          <SvgText
            key={`v${i}`}
            x={xy[i].x}
            y={xy[i].y - spacing.sm}
            fontSize={typography.caption.fontSize}
            fontWeight={i === lastIdx ? '600' : '400'}
            fill={rise != null && i >= rise ? colors.status.anomaly : colors.textSecondary}
            textAnchor={i === 0 ? 'start' : i === lastIdx ? 'end' : 'middle'}
            dx={i === 0 ? -spacing.xxs : i === lastIdx ? spacing.xxs : 0}
          >
            {labelFor(i)}
          </SvgText>
        ))}

      {xy.map((p, i) => (
        <SvgText
          key={`m${i}`}
          x={p.x}
          y={height - spacing.xxs}
          fontSize={typography.caption.fontSize}
          fill={colors.textTertiary}
          textAnchor={i === 0 ? 'start' : i === lastIdx ? 'end' : 'middle'}
          dx={i === 0 ? -spacing.xxs : i === lastIdx ? spacing.xxs : 0}
        >
          {points[i].label}
        </SvgText>
      ))}
    </Svg>
  );
}

/** Ścieżka rysowana wraz z postępem; `window` – fragment postępu (0–1), w którym ma się narysować. */
function DrawnPath({
  d,
  length,
  progress,
  color,
  window = { start: 0, end: 1 },
}: {
  d: string;
  length: number;
  progress: SharedValue<number>;
  color: string;
  window?: { start: number; end: number };
}) {
  const { start, end } = window;
  const animatedProps = useAnimatedProps(() => {
    const p = progress.get();
    const f = end > start ? Math.min(1, Math.max(0, (p - start) / (end - start))) : 1;
    return { strokeDashoffset: length * (1 - f) };
  });
  return (
    <AnimatedPath
      d={d}
      stroke={color}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      strokeDasharray={[length, length]}
      animatedProps={animatedProps}
    />
  );
}

function RiseArea({ d, progress }: { d: string; progress: SharedValue<number> }) {
  const animatedProps = useAnimatedProps(() => ({
    fillOpacity: Math.max(0, (progress.get() - 0.85) / 0.15) * 0.14,
  }));
  return <AnimatedPath d={d} fill={colors.status.anomaly} fillOpacity={0} animatedProps={animatedProps} />;
}

function Dot({
  x,
  y,
  at,
  progress,
  emphasis,
  color,
}: {
  x: number;
  y: number;
  at: number;
  progress: SharedValue<number>;
  emphasis: boolean;
  color: string;
}) {
  const animatedProps = useAnimatedProps(() => ({
    opacity: progress.get() >= at - 0.001 ? 1 : 0,
  }));
  return (
    <AnimatedCircle
      cx={x}
      cy={y}
      r={emphasis ? 5 : 3}
      fill={emphasis ? color : colors.surface}
      stroke={color}
      strokeWidth={emphasis ? 0 : 2}
      opacity={0}
      animatedProps={animatedProps}
    />
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  legendDot: { width: layout.statusDot, height: layout.statusDot, borderRadius: radius.pill },
  legendText: { ...typography.caption, color: colors.textSecondary, flexShrink: 1 },
});
