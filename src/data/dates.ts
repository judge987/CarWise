import type { IsoDate } from '@/types';

/** Helpery dat względnych – dane liczą się względem dnia uruchomienia, więc demo działa w dowolny dzień. */

const pad = (n: number) => String(n).padStart(2, '0');

export function toIsoDate(d: Date): IsoDate {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseIsoDate(iso: IsoDate): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function today(): IsoDate {
  return toIsoDate(new Date());
}

export function daysFromNow(n: number): IsoDate {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return toIsoDate(d);
}

/** Data przesunięta o `n` dni (kalendarzowo, bez problemu zmiany czasu). */
export function addDays(iso: IsoDate, n: number): IsoDate {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + n);
  return toIsoDate(d);
}

export function daysAgo(n: number): IsoDate {
  return daysFromNow(-n);
}

/** Dodaje miesiące; dzień przycinany do końca miesiąca (31 sty + 1 mies. = 28/29 lut). */
export function addMonths(iso: IsoDate, months: number): IsoDate {
  const d = parseIsoDate(iso);
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months);
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, lastDay));
  return toIsoDate(d);
}

/** Liczba pełnych dni od `from` do `to` (ujemna, gdy `to` jest wcześniej). */
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return Math.round((parseIsoDate(to).getTime() - parseIsoDate(from).getTime()) / 86_400_000);
}
