import type { Car, Policy } from '@/types';
import { addMonths, daysAgo, daysFromNow, today } from './dates';

/**
 * Trzy auta demo. Wartości dobrane pod reguły z `Docs/InitialPlan.md` (sekcje 6, 7, 13).
 *
 * Auto A (Octavia): odczyty 312 dni temu 118 650 km, 112 dni temu 124 900 km
 *   → 6 250 km / 200 dni = 31,25 km/dzień → prognoza 124 900 + 31,25 × 112 = 128 400 km.
 *   Olej: 112 500 + 15 000 = 127 500 → po terminie o ~900 km (data: za ~7 mies.).
 *   Płyn hamulcowy: za 21 dni (zbliża się). Przegląd: za 60 dni, OC: za 140 dni,
 *   filtr kabinowy: ~7 000 km / ~110 dni (daleko). Spalanie: ~5,6 → ~6,45 l/100 km (+15%)
 *   w 3 ostatnich tankowaniach (ostatnie ~2 mies.). Razem 3 karty.
 * Auto B (Yaris): prognoza 59 200 + 30 × 40 = 60 400 km. OC za 18 dni – jedyna karta.
 * Auto C (Golf): dodane dziś, bez danych – pusty stan, Terminy z `defaultSchedules`.
 */

/** Polisa ważna 12 mies. kończąca się za `daysLeft` dni; validUntil = validFrom + 12 mies. (jak Termin OC). */
function policyEnding(daysLeft: number, rest: Omit<Policy, 'validFrom' | 'validUntil'>): Policy {
  const validFrom = addMonths(daysFromNow(daysLeft), -12);
  return { ...rest, validFrom, validUntil: addMonths(validFrom, 12) };
}

const octaviaPolicy = policyEnding(140, {
  insurer: 'TU Spokojna Droga',
  policyNumber: 'SD/2025/0481173',
  coverage: ['OC', 'AC', 'NNW', 'Assistance'],
  assistancePhone: '+48 22 100 20 30',
  deadlineId: 'a-oc',
});

const yarisPolicy = policyEnding(18, {
  insurer: 'TU Spokojna Droga',
  policyNumber: 'SD/2025/0517920',
  coverage: ['OC', 'Assistance'],
  assistancePhone: '+48 22 100 20 30',
  deadlineId: 'b-oc',
});

export const cars: Car[] = [
  {
    id: 'a',
    make: 'Škoda',
    model: 'Octavia',
    version: '2.0 TDI',
    year: 2019,
    drivetrain: 'diesel',
    nickname: 'Octavia',
    addedAt: daysAgo(620),
    odometerReadings: [
      { date: daysAgo(600), km: 109_800 },
      { date: daysAgo(312), km: 118_650 },
      { date: daysAgo(112), km: 124_900 },
    ],
    deadlines: [
      {
        id: 'a-oil',
        kind: 'oil',
        title: 'Wymiana oleju',
        intervalKm: 15_000,
        intervalMonths: 24,
        lastDone: { date: daysAgo(509), km: 112_500 },
      },
      {
        id: 'a-brake-fluid',
        kind: 'brakeFluid',
        title: 'Wymiana płynu hamulcowego',
        intervalMonths: 24,
        lastDone: { date: addMonths(daysFromNow(21), -24), km: 106_500 },
      },
      {
        id: 'a-inspection',
        kind: 'inspection',
        title: 'Przegląd techniczny',
        intervalMonths: 12,
        lastDone: { date: addMonths(daysFromNow(60), -12), km: 118_900 },
      },
      {
        id: 'a-cabin-filter',
        kind: 'cabinFilter',
        title: 'Wymiana filtra kabinowego',
        intervalKm: 15_000,
        intervalMonths: 12,
        lastDone: { date: daysAgo(255), km: 120_400 },
      },
      {
        id: 'a-oc',
        kind: 'insurance',
        title: 'OC',
        intervalMonths: 12,
        lastDone: { date: octaviaPolicy.validFrom },
      },
    ],
    refuelings: [
      { date: daysAgo(195), liters: 35.3, distanceKm: 630 },
      { date: daysAgo(175), liters: 34.4, distanceKm: 610 },
      { date: daysAgo(155), liters: 35.6, distanceKm: 640 },
      { date: daysAgo(135), liters: 34.9, distanceKm: 620 },
      { date: daysAgo(115), liters: 34.8, distanceKm: 625 },
      { date: daysAgo(95), liters: 34.5, distanceKm: 615 },
      { date: daysAgo(75), liters: 35.2, distanceKm: 630 },
      { date: daysAgo(55), liters: 40.0, distanceKm: 620 },
      { date: daysAgo(35), liters: 41.0, distanceKm: 635 },
      { date: daysAgo(15), liters: 39.3, distanceKm: 610 },
    ],
    policy: octaviaPolicy,
  },
  {
    id: 'b',
    make: 'Toyota',
    model: 'Yaris',
    version: '1.5 Hybrid',
    year: 2020,
    drivetrain: 'hybrid',
    nickname: 'Yaris Kasi',
    addedAt: daysAgo(240),
    odometerReadings: [
      { date: daysAgo(220), km: 53_800 },
      { date: daysAgo(130), km: 56_500 },
      { date: daysAgo(40), km: 59_200 },
    ],
    deadlines: [
      {
        id: 'b-oil',
        kind: 'oil',
        title: 'Wymiana oleju',
        intervalKm: 15_000,
        intervalMonths: 12,
        lastDone: { date: daysAgo(80), km: 58_000 },
      },
      {
        id: 'b-brake-fluid',
        kind: 'brakeFluid',
        title: 'Wymiana płynu hamulcowego',
        intervalMonths: 24,
        lastDone: { date: addMonths(daysFromNow(300), -24), km: 47_500 },
      },
      {
        id: 'b-inspection',
        kind: 'inspection',
        title: 'Przegląd techniczny',
        intervalMonths: 12,
        lastDone: { date: addMonths(daysFromNow(150), -12), km: 53_950 },
      },
      {
        id: 'b-oc',
        kind: 'insurance',
        title: 'OC',
        intervalMonths: 12,
        lastDone: { date: yarisPolicy.validFrom },
      },
    ],
    refuelings: [
      { date: daysAgo(195), liters: 32.4, distanceKm: 750 },
      { date: daysAgo(170), liters: 31.5, distanceKm: 740 },
      { date: daysAgo(145), liters: 33.0, distanceKm: 760 },
      { date: daysAgo(120), liters: 32.1, distanceKm: 745 },
      { date: daysAgo(95), liters: 32.6, distanceKm: 755 },
      { date: daysAgo(70), liters: 31.9, distanceKm: 740 },
      { date: daysAgo(45), liters: 32.5, distanceKm: 750 },
      { date: daysAgo(20), liters: 32.2, distanceKm: 745 },
    ],
    policy: yarisPolicy,
  },
  {
    id: 'c',
    make: 'Volkswagen',
    model: 'Golf VIII',
    version: '1.5 TSI',
    year: 2022,
    drivetrain: 'petrol',
    nickname: 'Golf',
    addedAt: today(),
    odometerReadings: [],
    deadlines: [],
    refuelings: [],
    policy: null,
  },
];
