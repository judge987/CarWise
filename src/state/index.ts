import { useSyncExternalStore } from 'react';

import { cars as baseCars, today } from '@/data';
import type { Car, CarId, DeadlineId, IsoDate, LastDone } from '@/types';

/**
 * Stan aplikacji w pamięci (bez zapisu między uruchomieniami).
 * Osobny dla każdego auta: dopisane Odczyty, Odłożenia, Zrobione (nadpisane ostatnie wykonanie).
 * Zmiana auta zachowuje stan; restart go zeruje.
 */

/** Klucz Odłożenia: id Terminu albo `anomaly:fuel`. */
export type SnoozeKey = DeadlineId | 'anomaly:fuel';

export interface CarState {
  extraReadings: { date: IsoDate; km: number }[];
  /** Odłożenia: klucz → data, do której karta jest ukryta. */
  snoozedUntil: Partial<Record<SnoozeKey, IsoDate>>;
  /** Zrobione: id Terminu → nowe ostatnie wykonanie. */
  lastDoneOverrides: Partial<Record<DeadlineId, LastDone>>;
}

export interface AppState {
  selectedCarId: CarId;
  byCar: Record<CarId, CarState>;
}

const emptyCarState = (): CarState => ({ extraReadings: [], snoozedUntil: {}, lastDoneOverrides: {} });

let state: AppState = {
  selectedCarId: baseCars[0].id,
  byCar: Object.fromEntries(baseCars.map((c) => [c.id, emptyCarState()])),
};

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function getState(): AppState {
  return state;
}

/** Podmienia cały stan (np. „Cofnij” przywraca poprzedni snapshot). */
export function setState(next: AppState) {
  state = next;
  listeners.forEach((l) => l());
}

export function updateCarState(carId: CarId, fn: (s: CarState) => CarState) {
  setState({ ...state, byCar: { ...state.byCar, [carId]: fn(state.byCar[carId]) } });
}

export function useAppState<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state));
}

// --- Auto z nałożonym stanem -------------------------------------------------

const mergedCache = new WeakMap<CarState, Map<CarId, Car>>();

/** Auto z danych z dopisanymi Odczytami i nadpisanymi ostatnimi wykonaniami (Zrobione). */
export function mergeCar(car: Car, s: CarState): Car {
  let perState = mergedCache.get(s);
  const cached = perState?.get(car.id);
  if (cached) return cached;
  const merged: Car = {
    ...car,
    odometerReadings: [...car.odometerReadings, ...s.extraReadings],
    deadlines: car.deadlines.map((d) => {
      const override = s.lastDoneOverrides[d.id];
      return override ? { ...d, lastDone: override } : d;
    }),
  };
  if (!perState) mergedCache.set(s, (perState = new Map()));
  perState.set(car.id, merged);
  return merged;
}

export function getCar(carId: CarId): Car {
  const car = baseCars.find((c) => c.id === carId);
  if (!car) throw new Error(`Nieznane auto: ${carId}`);
  return mergeCar(car, state.byCar[carId]);
}

/** Wszystkie auta (kolejność jak w danych). */
export function useCars(): Car[] {
  const byCar = useAppState((s) => s.byCar);
  return baseCars.map((c) => mergeCar(c, byCar[c.id]));
}

export function useCar(carId: CarId): Car {
  // Liczone z wartości z subskrypcji (nie z getCar), żeby React Compiler nie zapamiętał starego auta.
  const carState = useAppState((s) => s.byCar[carId]);
  const car = baseCars.find((c) => c.id === carId);
  if (!car || !carState) throw new Error(`Nieznane auto: ${carId}`);
  return mergeCar(car, carState);
}

export function useSelectedCarId(): CarId {
  return useAppState((s) => s.selectedCarId);
}

/** Auto wybrane w przełączniku na ekranie Start – używaj w zakładkach i modalach. */
export function useSelectedCar(): Car {
  return useCar(useSelectedCarId());
}

// --- Akcje -------------------------------------------------------------------

export function selectCar(carId: CarId) {
  setState({ ...state, selectedCarId: carId });
}

/** Dopisuje Odczyt przebiegu z dzisiejszą datą (okno przebiegu: „Podaj przebieg” / „Zaktualizuj”). */
export function addOdometerReading(carId: CarId, km: number) {
  updateCarState(carId, (s) => ({ ...s, extraReadings: [...s.extraReadings, { date: today(), km }] }));
}

const SNOOZE_DAYS = 7;

/** Odłożenie karty na 7 dni. Zwraca poprzedni stan (do „Cofnij”). */
export function snooze(carId: CarId, key: SnoozeKey): AppState {
  const prev = state;
  const until = addDays(today(), SNOOZE_DAYS);
  updateCarState(carId, (s) => ({ ...s, snoozedUntil: { ...s.snoozedUntil, [key]: until } }));
  return prev;
}

/** Zrobione: ostatnie wykonanie Terminu = dziś (+ przebieg). Zwraca poprzedni stan (do „Cofnij”). */
export function markDone(carId: CarId, deadlineId: DeadlineId, km: number | undefined): AppState {
  const prev = state;
  updateCarState(carId, (s) => ({
    ...s,
    lastDoneOverrides: { ...s.lastDoneOverrides, [deadlineId]: km != null ? { date: today(), km } : { date: today() } },
  }));
  return prev;
}

function addDays(iso: IsoDate, n: number): IsoDate {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d + n);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
