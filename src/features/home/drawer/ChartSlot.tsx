import { router } from 'expo-router';

import { FuelLineChart, ServiceRing, type FuelPoint } from '@/components/charts';
import { daysBetween, today } from '@/data';
import type { Car } from '@/types';

import { getDeadlineStatus, getFuelAnomaly, getMileage, fuelSeries, ANOMALY_WINDOW_DAYS } from '../logic';

export type DrawerChart = 'fuel' | 'service';

/** 70% domyślnych 168 dp – pierścień ma być akcentem, nie dominować drawera. */
const RING_SIZE = 118;

const MONTHS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

/** Średnie spalanie z miesiąca (ostatnie 6 mies.) + indeks, od którego trwa wzrost (Anomalia). */
export function monthlyFuel(car: Car, now: string) {
  const byMonth = new Map<string, { sum: number; n: number; recent: boolean }>();
  for (const r of fuelSeries(car)) {
    const key = r.date.slice(0, 7);
    const m = byMonth.get(key) ?? { sum: 0, n: 0, recent: false };
    m.sum += r.value;
    m.n += 1;
    if (daysBetween(r.date, now) <= ANOMALY_WINDOW_DAYS) m.recent = true;
    byMonth.set(key, m);
  }
  const keys = [...byMonth.keys()].sort().slice(-6);
  const points: FuelPoint[] = keys.map((k) => {
    const m = byMonth.get(k)!;
    return { label: MONTHS[Number(k.slice(5, 7)) - 1], value: Math.round((m.sum / m.n) * 10) / 10 };
  });
  const firstRecent = keys.findIndex((k) => byMonth.get(k)!.recent);
  // Odcinek wzrostu zaczyna się w ostatnim „normalnym” punkcie, żeby linia łączyła się z kolorowanym fragmentem.
  const riseStartIndex = getFuelAnomaly(car, now) && firstRecent > 0 ? firstRecent - 1 : null;
  return { points, riseStartIndex };
}

/** Najbliższy Termin liczony w km – do pierścienia „Do serwisu”. */
function nearestKmDeadline(car: Car, now: string) {
  const km = getMileage(car, now)?.km ?? null;
  const statuses = car.deadlines
    .filter((d) => d.intervalKm && d.lastDone)
    .map((d) => getDeadlineStatus(d, km, now))
    .filter((s) => s.kmLeft != null)
    .sort((a, b) => a.kmLeft! - b.kmLeft!);
  return { status: statuses[0], approximate: getMileage(car, now)?.isForecast ?? false };
}

export function ChartSlot({ car, chart }: { car: Car; chart: DrawerChart }) {
  const now = today();
  if (chart === 'fuel') {
    const { points, riseStartIndex } = monthlyFuel(car, now);
    return <FuelLineChart points={points} riseStartIndex={riseStartIndex} />;
  }
  const { status, approximate } = nearestKmDeadline(car, now);
  const ringStatus = status?.state === 'overdue' ? 'overdue' : status?.state === 'dueSoon' ? 'dueSoon' : 'ok';
  return (
    <ServiceRing
      remainingKm={status?.kmLeft ?? null}
      intervalKm={status?.deadline.intervalKm ?? null}
      deadlineTitle={status?.deadline.title ?? 'Najbliższy serwis'}
      status={ringStatus}
      approximate={approximate}
      size={RING_SIZE}
      emptyAction={{ label: 'Podaj przebieg', onPress: () => router.push({ pathname: '/mileage', params: { carId: car.id } }) }}
    />
  );
}
