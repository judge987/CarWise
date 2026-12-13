/** Formatowanie liczb w wykresach – tylko prezentacja, bez logiki domenowej. */

const NBSP = ' ';

/** 3400 → „3 400” (separator tysięcy: spacja niełamiąca). */
export { formatNumber as formatKm } from '@/utils/format';

/** 6.84 → „6,8”. */
export function formatDecimal(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export { NBSP };
