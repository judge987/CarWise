import { useEffect } from 'react';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { layout } from '@/theme';

/** Kropka statusu; przy `pulse` delikatnie pulsuje (stan alarmowy – bez haptyki). */
export function StatusDot({ color, pulse = false }: { color: string; pulse?: boolean }) {
  const opacity = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (pulse && !reduceMotion) {
      opacity.value = withRepeat(withSequence(withTiming(0.4, { duration: 800 }), withTiming(1, { duration: 800 })), -1);
    } else {
      cancelAnimation(opacity);
      opacity.value = 1;
    }
  }, [pulse, reduceMotion, opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      style={[{ width: layout.statusDot, height: layout.statusDot, borderRadius: layout.statusDot / 2, backgroundColor: color }, style]}
    />
  );
}
