/** 128400 → „128 400” (separator tysięcy: spacja niełamiąca). */
export function formatNumber(n: number): string {
  return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
}
