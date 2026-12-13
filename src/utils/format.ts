/** 128400 → „128 400” (separator tysięcy: spacja niełamiąca). */
export function formatNumber(n: number): string {
  return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
}

/** Widełki cenowe: { min: 120, max: 220 } → „120–220 zł”. */
export function formatPriceRange({ min, max }: { min: number; max: number }): string {
  return `${formatNumber(min)}–${formatNumber(max)}\u00a0zł`;
}
