import { useEffect, useRef, useState } from 'react';
import { Text, type TextStyle } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { durations } from '@/theme';

import { formatNumber } from '../logic';

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Liczba animowana do nowej wartości (np. przebieg po wpisaniu). `from` – wartość startowa przy pierwszym renderze. */
export function AnimatedNumber({ value, from, style }: { value: number; from?: number; style?: TextStyle }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(from ?? value);
  const shownRef = useRef(shown);

  useEffect(() => {
    const start = shownRef.current;
    if (start === value || reduceMotion) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const t0 = Date.now();
    let frame = 0;
    const tick = () => {
      const p = Math.min(1, (Date.now() - t0) / durations.counter);
      const v = Math.round(start + (value - start) * easeOut(p));
      shownRef.current = v;
      setShown(v);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduceMotion]);

  return <Text style={style}>{formatNumber(shown)}</Text>;
}
