/**
 * Sprawdzenie reguł ekranu Start na danych demo: `npm run check`.
 * Bez frameworka testów – rzuca błąd przy pierwszej niezgodności.
 */
import { cars, parts, today } from '@/data';
import { buildHomeModel, getDeadlineStatus, getMileage, partContext } from '@/features/home/logic';
import { getCar, getState, markDone, snooze } from '@/state';
import type { CarState } from '@/state';

function check(name: string, actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`${name}: oczekiwano ${JSON.stringify(expected)}, jest ${JSON.stringify(actual)}`);
  }
  console.log(`ok  ${name}`);
}

const now = today();
const empty: CarState = { extraReadings: [], snoozedUntil: {}, lastDoneOverrides: {} };
const [octavia, yaris, golf] = cars;

// Prognozowany przebieg: dwa ostatnie odczyty, zaokrąglenie do 100.
check('Octavia: prognoza', getMileage(octavia, now)?.km, 128_400);
check('Octavia: prognoza oznaczona ~', getMileage(octavia, now)?.isForecast, true);
check('Golf: brak odczytu', getMileage(golf, now), null);

// Termin: olej po terminie o ~900 km, decyduje przebieg.
const oil = octavia.deadlines.find((d) => d.id === 'a-oil')!;
const oilStatus = getDeadlineStatus(oil, 128_400, now);
check('olej: stan', oilStatus.state, 'overdue');
check('olej: tekst', oilStatus.valueText, 'przekroczona o ~900\u00a0km');

// Ekran Start: liczba spraw, Linia statusu, pusty stan.
check('Octavia: karty', buildHomeModel(octavia, empty, now).cards.map((c) => c.kind), ['overdue', 'anomaly', 'dueSoon']);
check('Octavia: status', buildHomeModel(octavia, empty, now).status.text, '1 sprawa wymaga uwagi');
check('Yaris: status', buildHomeModel(yaris, empty, now).status.text, '1 termin w ciągu miesiąca');
check('Golf: pusty stan', buildHomeModel(golf, empty, now).isEmptyState, true);

// Odłożenie i Zrobione + Cofnij, które przywraca tylko swój klucz.
const undoSnooze = snooze('a', 'a-oil');
check('odłożony olej znika z kart', buildHomeModel(getCar('a'), getStateFor('a'), now).cards.some((c) => c.key === 'a-oil'), false);
undoSnooze();
check('Cofnij przywraca kartę oleju', buildHomeModel(getCar('a'), getStateFor('a'), now).cards[0].key, 'a-oil');

const undoDone = markDone('a', 'a-oil', 128_400);
check('Zrobione: opis części', partContext(parts.find((p) => p.id === 'a-p1')!, getCar('a'), now), 'Wymiana oleju: za ~15\u00a0000\u00a0km');
undoDone();
check('Cofnij Zrobione', getCar('a').deadlines.find((d) => d.id === 'a-oil')!.lastDone, oil.lastDone);

function getStateFor(carId: string): CarState {
  return getState().byCar[carId];
}

console.log('\nWszystko się zgadza.');
