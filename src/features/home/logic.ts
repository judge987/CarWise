/**
 * Logika ekranu Start – czyste funkcje, bez Reacta.
 * Reguły: Docs/InitialPlan.md sekcja 6 („Reguły”) i 7; słownik: GLOSSARY.md.
 */
import { addMonths, anomalyHints, daysBetween, defaultSchedules } from '@/data';
import type { Car, Deadline, DefaultScheduleItem, IsoDate, OdometerReading, Part } from '@/types';
import { formatNumber } from '@/utils/format';
import type { CarState, SnoozeKey } from '@/state';

export const DUE_SOON_DAYS = 30;
export const DUE_SOON_KM = 1000;
export const ANOMALY_THRESHOLD = 0.1; // +10% spalania
export const ANOMALY_WINDOW_DAYS = 61; // „ostatnie 2 mies.”
const DAYS_PER_MONTH = 30.44;

// --- Formatowanie --------------------------------------------------------------

/** Odmiana liczebników: plural(2, ['sprawa', 'sprawy', 'spraw']) → 'sprawy'. */
export function plural(n: number, [one, few, many]: [string, string, string]): string {
  if (n === 1) return one;
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? few : many;
}

export { formatNumber };

export const formatKm = (n: number) => `${formatNumber(n)} km`;
const round100 = (n: number) => Math.round(n / 100) * 100;

export function formatDays(days: number): string {
  if (days >= 45) {
    const m = Math.round(days / DAYS_PER_MONTH);
    return `~${m} mies.`;
  }
  return `${days} ${plural(days, ['dzień', 'dni', 'dni'])}`;
}

// --- Prognozowany przebieg -----------------------------------------------------

export interface Mileage {
  /** Prognozowany przebieg (zaokrąglony do 100) albo sam Odczyt, gdy jest tylko jeden. */
  km: number;
  isForecast: boolean;
  /** Średnio km/dzień z dwóch ostatnich Odczytów (0, gdy nie da się policzyć). */
  perDay: number;
  lastReading: OdometerReading;
  daysSinceLastReading: number;
}

export function getMileage(car: Car, today: IsoDate): Mileage | null {
  const readings = [...car.odometerReadings].sort((a, b) => a.date.localeCompare(b.date));
  const last = readings.at(-1);
  if (!last) return null;
  const daysSinceLastReading = daysBetween(last.date, today);
  const prev = readings.at(-2);
  const span = prev ? daysBetween(prev.date, last.date) : 0;
  if (!prev || span <= 0) return { km: last.km, isForecast: false, perDay: 0, lastReading: last, daysSinceLastReading };
  const perDay = Math.max(0, (last.km - prev.km) / span);
  const km = round100(last.km + perDay * daysSinceLastReading);
  return { km, isForecast: daysSinceLastReading > 0, perDay, lastReading: last, daysSinceLastReading };
}

// --- Stan Terminu ---------------------------------------------------------------

export type DeadlineState = 'overdue' | 'dueSoon' | 'far' | 'estimated';

export interface DeadlineStatus {
  deadline: Deadline | DefaultScheduleItem;
  key: string;
  state: DeadlineState;
  daysLeft?: number;
  kmLeft?: number;
  /** Co decyduje: km albo data (to, co nastąpi pierwsze). */
  driver?: 'km' | 'date';
  /** 0..1 (może przekroczyć 1 po terminie) – postęp interwału. */
  progress: number;
  /** Krótki opis do wiersza/karty, np. „przekroczona o ~900 km”, „za 21 dni”. */
  valueText: string;
}

export function getDeadlineStatus(d: Deadline, currentKm: number | null, today: IsoDate): DeadlineStatus {
  if (!d.lastDone) return estimatedStatus(d, d.id);

  let daysLeft: number | undefined;
  let progressDate = -1;
  if (d.intervalMonths) {
    const due = addMonths(d.lastDone.date, d.intervalMonths);
    daysLeft = daysBetween(today, due);
    progressDate = 1 - daysLeft / (d.intervalMonths * DAYS_PER_MONTH);
  }
  let kmLeft: number | undefined;
  let progressKm = -1;
  if (d.intervalKm && d.lastDone.km != null && currentKm != null) {
    kmLeft = d.lastDone.km + d.intervalKm - currentKm;
    progressKm = 1 - kmLeft / d.intervalKm;
  }
  const driver: 'km' | 'date' = progressKm > progressDate ? 'km' : 'date';
  const progress = Math.max(progressKm, progressDate, 0);

  const overdue = (daysLeft != null && daysLeft < 0) || (kmLeft != null && kmLeft < 0);
  const dueSoon = (daysLeft != null && daysLeft <= DUE_SOON_DAYS) || (kmLeft != null && kmLeft <= DUE_SOON_KM);
  const state: DeadlineState = overdue ? 'overdue' : dueSoon ? 'dueSoon' : 'far';

  let valueText: string;
  if (driver === 'km' && kmLeft != null) {
    valueText = kmLeft < 0 ? `przekroczona o ~${formatKm(round100(-kmLeft))}` : `za ~${formatKm(round100(kmLeft))}`;
  } else if (daysLeft != null) {
    valueText = daysLeft < 0 ? `po terminie od ${formatDays(-daysLeft)}` : daysLeft === 0 ? 'dziś' : `za ${formatDays(daysLeft)}`;
  } else {
    valueText = '';
  }
  return { deadline: d, key: d.id, state, daysLeft, kmLeft, driver, progress, valueText };
}

function estimatedStatus(d: Deadline | DefaultScheduleItem, key: string): DeadlineStatus {
  const parts = [d.intervalKm && formatKm(d.intervalKm), d.intervalMonths && `${d.intervalMonths} mies.`].filter(Boolean);
  return { deadline: d, key, state: 'estimated', progress: 0, valueText: `co ${parts.join(' / ')}` };
}

// --- Anomalia spalania ---------------------------------------------------------

export interface FuelAnomaly {
  increase: number; // 0.15 = +15%
  recentAvg: number;
  earlierAvg: number;
  refuelCount: number;
  hints: string[];
}

export function getFuelAnomaly(car: Car, today: IsoDate): FuelAnomaly | null {
  const per100 = car.refuelings.map((r) => ({ date: r.date, v: (r.liters / r.distanceKm) * 100 }));
  const recent = per100.filter((r) => daysBetween(r.date, today) <= ANOMALY_WINDOW_DAYS);
  const earlier = per100.filter((r) => daysBetween(r.date, today) > ANOMALY_WINDOW_DAYS);
  if (recent.length < 2 || earlier.length < 3) return null;
  const avg = (xs: { v: number }[]) => xs.reduce((s, x) => s + x.v, 0) / xs.length;
  const recentAvg = avg(recent);
  const earlierAvg = avg(earlier);
  const increase = recentAvg / earlierAvg - 1;
  if (increase < ANOMALY_THRESHOLD) return null;
  return { increase, recentAvg, earlierAvg, refuelCount: per100.length, hints: anomalyHints[car.drivetrain] };
}

export function fuelSeries(car: Car) {
  return car.refuelings.map((r) => ({ date: r.date, value: (r.liters / r.distanceKm) * 100 }));
}

/** Opis części: stan jej Terminu na dziś (np. „Wymiana oleju: za ~15 000 km”); bez Terminu – tekst z danych. */
export function partContext(part: Part, car: Car, today: IsoDate): string {
  const d = car.deadlines.find((x) => x.id === part.deadlineId);
  if (!d?.lastDone) return part.context;
  return `${d.title}: ${getDeadlineStatus(d, getMileage(car, today)?.km ?? null, today).valueText}`;
}

// --- Karty asystenta -----------------------------------------------------------

export type CardKind = 'overdue' | 'anomaly' | 'dueSoon' | 'ok' | 'onboarding';

export interface AssistantCard {
  /** Klucz Odłożenia / identyfikator karty. */
  key: string;
  kind: CardKind;
  label: string;
  title: string;
  body: string;
  /** Rozwinięcie „Dlaczego?”. */
  why?: string[];
  status?: DeadlineStatus;
  anomaly?: FuelAnomaly;
  onboarding?: 'mileage' | 'policy';
}

const fmt1 = (n: number) => n.toFixed(1).replace('.', ',');

function deadlineCard(s: DeadlineStatus, car: Car, mileage: Mileage | null, today: IsoDate): AssistantCard {
  const d = s.deadline as Deadline;
  const why: string[] = [];
  if (d.lastDone) {
    const ago = daysBetween(d.lastDone.date, today);
    why.push(
      d.kind === 'insurance'
        ? `Polisa zawarta ${formatDays(ago)} temu, na 12 mies.`
        : `Ostatnio: ${formatDays(ago)} temu${d.lastDone.km != null ? `, ${formatKm(d.lastDone.km)}` : ''}`,
    );
  }
  const interval = [d.intervalKm && formatKm(d.intervalKm), d.intervalMonths && `${d.intervalMonths} mies.`].filter(Boolean);
  if (d.kind !== 'insurance' && interval.length) why.push(`Co ${interval.join(' lub ')}${interval.length > 1 ? ' – co pierwsze' : ''}`);
  if (s.driver === 'km' && mileage?.isForecast) why.push(`Dziś ~${formatKm(mileage.km)} (prognoza z odczytów)`);

  if (s.state === 'overdue') {
    return { key: d.id, kind: 'overdue', label: 'Po terminie', title: `${d.title} ${s.valueText}`, body: overdueBody(d), why, status: s };
  }
  const title = d.kind === 'insurance' ? `OC kończy się ${s.valueText}` : `${d.title} ${s.valueText}`;
  return { key: d.id, kind: 'dueSoon', label: 'Zbliża się', title, body: dueSoonBody(d, car), why, status: s };
}

function overdueBody(d: Deadline): string {
  if (d.kind === 'oil') return 'Stary olej gorzej chroni silnik. Umów wymianę w najbliższych dniach.';
  return 'Ten termin już minął – warto zająć się nim jak najszybciej.';
}

function dueSoonBody(d: Deadline, car: Car): string {
  if (d.kind === 'insurance') return `Odnów polisę ${car.policy?.insurer ? `w ${car.policy.insurer} ` : ''}albo porównaj oferty – jazda bez OC grozi karą.`;
  if (d.kind === 'brakeFluid') return 'Płyn chłonie wilgoć, a to wydłuża drogę hamowania. Wymiana trwa ok. 30 minut.';
  if (d.kind === 'inspection') return 'Umów stację kontroli z wyprzedzeniem.';
  return 'Zaplanuj to w najbliższych tygodniach.';
}

export interface HomeModel {
  car: Car;
  mileage: Mileage | null;
  cards: AssistantCard[];
  upcoming: DeadlineStatus[];
  /** Odłożone klucze (do etykiety „odłożone” w Nadchodzących). */
  snoozed: Set<string>;
  status: { text: string; tone: CardKind };
  /** Auto bez Terminów – pusty stan (Nadchodzące szacunkowe). */
  isEmptyState: boolean;
  anomaly: FuelAnomaly | null;
}

function isSnoozed(s: CarState, key: SnoozeKey, today: IsoDate) {
  const until = s.snoozedUntil[key];
  return until != null && until > today;
}

export function buildHomeModel(car: Car, carState: CarState, today: IsoDate): HomeModel {
  const mileage = getMileage(car, today);
  const statuses = car.deadlines.map((d) => getDeadlineStatus(d, mileage?.km ?? null, today));
  /** Pilność = szacowana liczba dni do terminu (km przeliczone średnią dzienną); mniej = pilniejsze. */
  const urgency = (s: DeadlineStatus) =>
    Math.min(s.daysLeft ?? Infinity, s.kmLeft != null && mileage?.perDay ? s.kmLeft / mileage.perDay : Infinity);
  const snoozed = new Set(statuses.filter((s) => isSnoozed(carState, s.key, today)).map((s) => s.key));
  const active = statuses.filter((s) => !snoozed.has(s.key));
  const rawAnomaly = getFuelAnomaly(car, today);
  const anomalySnoozed = isSnoozed(carState, 'anomaly:fuel', today);
  const anomaly = anomalySnoozed ? null : rawAnomaly;
  const isEmptyState = car.deadlines.length === 0;

  const cards: AssistantCard[] = [];
  if (isEmptyState) {
    if (!mileage) {
      cards.push({
        key: 'onboarding:mileage',
        kind: 'onboarding',
        label: 'Zacznijmy',
        title: 'Podaj przebieg, a policzę terminy',
        body: 'Wystarczy liczba z licznika – resztę oszacuję dla Twojego silnika.',
        onboarding: 'mileage',
      });
    }
    if (!car.policy) {
      cards.push({
        key: 'onboarding:policy',
        kind: 'onboarding',
        label: 'Zacznijmy',
        title: 'Dodaj polisę – przypomnę o OC',
        body: 'Powiem Ci z wyprzedzeniem, kiedy kończy się ubezpieczenie.',
        onboarding: 'policy',
      });
    }
  } else {
    const byProgress = (a: DeadlineStatus, b: DeadlineStatus) => urgency(a) - urgency(b);
    active.filter((s) => s.state === 'overdue').sort(byProgress).forEach((s) => cards.push(deadlineCard(s, car, mileage, today)));
    if (anomaly) {
      cards.push({
        key: 'anomaly:fuel',
        kind: 'anomaly',
        label: 'Asystent zauważył',
        title: `Spalanie wzrosło o ${Math.round(anomaly.increase * 100)}% w 2 mies.`,
        body: `Średnio ${fmt1(anomaly.recentAvg)} zamiast ${fmt1(anomaly.earlierAvg)} l/100 km. Na początek: ${anomaly.hints[0]
          .charAt(0)
          .toLowerCase()}${anomaly.hints[0].slice(1)}.`,
        why: [
          `Na podstawie ${anomaly.refuelCount} ostatnich tankowań`,
          `2 mies.: ${fmt1(anomaly.recentAvg)}, wcześniej ${fmt1(anomaly.earlierAvg)} l/100 km`,
          `Następnie: ${anomaly.hints[1].charAt(0).toLowerCase()}${anomaly.hints[1].slice(1)}`,
        ],
        anomaly,
      });
    }
    active.filter((s) => s.state === 'dueSoon').sort(byProgress).forEach((s) => cards.push(deadlineCard(s, car, mileage, today)));
  }

  // Nadchodzące: Terminy bez karty (także odłożone), wg pilności.
  const onCard = new Set(cards.map((c) => c.key));
  const upcoming = isEmptyState
    ? defaultSchedules[car.drivetrain].map((d) => estimatedStatus(d, `default:${d.kind}`))
    : statuses.filter((s) => !onCard.has(s.key)).sort((a, b) => urgency(a) - urgency(b));

  if (!isEmptyState && cards.length === 0) {
    const next = upcoming[0];
    const nextText = next
      ? (next.deadline as Deadline).kind === 'insurance'
        ? `OC ${next.valueText}`
        : `${next.deadline.title.toLowerCase()} ${next.valueText}`
      : null;
    cards.push({
      key: 'ok',
      kind: 'ok',
      label: 'Wszystko w porządku',
      title: 'Nic nie wymaga dziś Twojej uwagi',
      body: nextText ? `Następna rzecz: ${nextText}.` : 'Pilnuję terminów za Ciebie.',
    });
  }

  return { car, mileage, cards, upcoming: upcoming.slice(0, 4), snoozed, status: statusLine(car, cards, mileage), isEmptyState, anomaly: rawAnomaly };
}

function statusLine(car: Car, cards: AssistantCard[], mileage: Mileage | null): { text: string; tone: CardKind } {
  if (car.deadlines.length === 0) {
    const missing = (mileage ? 0 : 1) + (car.policy ? 0 : 1);
    if (missing > 0) {
      return { text: `Uzupełnij ${missing} ${plural(missing, ['rzecz', 'rzeczy', 'rzeczy'])}, a zacznę pilnować terminów`, tone: 'onboarding' };
    }
  }
  const count = (k: CardKind) => cards.filter((c) => c.kind === k).length;
  const overdue = count('overdue');
  if (overdue) return { text: `${overdue} ${plural(overdue, ['sprawa wymaga', 'sprawy wymagają', 'spraw wymaga'])} uwagi`, tone: 'overdue' };
  const soon = count('dueSoon');
  if (soon) return { text: `${soon} ${plural(soon, ['termin', 'terminy', 'terminów'])} w ciągu miesiąca`, tone: 'dueSoon' };
  if (count('anomaly')) return { text: 'Asystent zauważył zmianę w spalaniu', tone: 'anomaly' };
  return { text: 'Wszystko w porządku', tone: 'ok' };
}
