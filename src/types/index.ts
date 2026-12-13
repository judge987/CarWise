/**
 * Typy domenowe CarWise – jedno źródło prawdy dla danych w `src/data/`.
 *
 * Mapowanie słownik (GLOSSARY.md) → kod:
 * - Auto                    → `Car`
 * - Odczyt przebiegu        → `OdometerReading`
 * - Termin                  → `Deadline` (także OC – patrz niżej)
 * - ostatnie wykonanie      → `Deadline.lastDone` (`LastDone`)
 * - Szacunkowy termin       → `DefaultScheduleItem` (domyślny harmonogram dla napędu, bez `lastDone`)
 * - Tankowanie              → `Refueling`
 * - Polisa                  → `Policy`
 * - Wskazówka dnia          → `Tip`
 * - podpowiedź Anomalii     → `AnomalyHints` (wg napędu)
 * - Część                   → `Part`
 * - Opcja „Gdzie kupić”     → `PurchaseOption`
 * - Rozmowa z Asystentem    → `Conversation` / `ConversationMessage`
 * - Punkt checklisty SOS    → `SosChecklistItem`
 *
 * Czego NIE ma w danych (liczy logika): stan Terminu (po terminie / zbliża się / daleko),
 * Prognozowany przebieg, Anomalia (wynika z `Refueling`), Karta asystenta, Linia statusu,
 * Nadchodzące, Odłożenie, Zrobione.
 *
 * OC jako Termin: polisa ma powiązany `Deadline` (kind `insurance`, `intervalMonths: 12`,
 * `lastDone.date` = początek ważności polisy). Termin = lastDone.date + 12 mies. = koniec
 * ważności, więc ta sama funkcja stanów obsługuje olej i OC. „Zrobione” na OC = odnowienie dziś.
 *
 * Daty: string ISO `YYYY-MM-DD` (data lokalna), liczone względem dnia uruchomienia (`src/data/dates.ts`).
 */

/** Data lokalna w formacie `YYYY-MM-DD`. */
export type IsoDate = string;

export type Drivetrain = 'diesel' | 'petrol' | 'hybrid';

export type CarId = string;
export type DeadlineId = string;

/** Odczyt przebiegu – przebieg wpisany przez kierowcę z datą wpisu. */
export interface OdometerReading {
  date: IsoDate;
  km: number;
}

export type DeadlineKind =
  | 'oil'
  | 'brakeFluid'
  | 'inspection'
  | 'insurance'
  | 'cabinFilter'
  | 'airFilter'
  | 'sparkPlugs'
  | 'timingBelt';

/** Ostatnie wykonanie Terminu. `km` opcjonalne (np. OC, przegląd techniczny). */
export interface LastDone {
  date: IsoDate;
  km?: number;
}

/**
 * Termin – czynność z harmonogramu auta. Interwał w km i/lub miesiącach (co najmniej jeden).
 * Brak `lastDone` = Szacunkowy termin (nigdy *po terminie* ani *zbliża się*).
 */
export interface Deadline {
  id: DeadlineId;
  kind: DeadlineKind;
  /** Nazwa do UI, np. „Wymiana oleju”. */
  title: string;
  intervalKm?: number;
  intervalMonths?: number;
  lastDone?: LastDone;
}

/** Pozycja domyślnego harmonogramu dla napędu (pusty stan, „szacunkowo”). */
export interface DefaultScheduleItem {
  kind: DeadlineKind;
  title: string;
  intervalKm?: number;
  intervalMonths?: number;
}

/** Tankowanie do pełna. Spalanie = liters / distanceKm * 100. */
export interface Refueling {
  date: IsoDate;
  liters: number;
  /** Km przejechane od poprzedniego tankowania. */
  distanceKm: number;
}

export type PolicyCoverage = 'OC' | 'AC' | 'NNW' | 'Assistance';

export interface Policy {
  insurer: string;
  policyNumber: string;
  coverage: PolicyCoverage[];
  validFrom: IsoDate;
  validUntil: IsoDate;
  /** Numer assistance do „Zadzwoń”. */
  assistancePhone: string;
  /** Termin OC powiązany z polisą (źródło stanu). */
  deadlineId: DeadlineId;
}

export interface Car {
  id: CarId;
  make: string;
  model: string;
  /** Wersja silnikowa, np. „2.0 TDI”. */
  version: string;
  year: number;
  drivetrain: Drivetrain;
  /** Nazwa własna na chipie przełącznika aut. */
  nickname: string;
  addedAt: IsoDate;
  /** Rosnąco po dacie. Pusta = pusty stan. */
  odometerReadings: OdometerReading[];
  deadlines: Deadline[];
  /** Rosnąco po dacie. */
  refuelings: Refueling[];
  policy: Policy | null;
}

export type TipCategory = 'eksploatacja' | 'bezpieczeństwo' | 'oszczędność' | 'sezon';

export interface Tip {
  id: string;
  text: string;
  category: TipCategory;
  /** `all` = pasuje do każdego napędu. */
  drivetrain: Drivetrain | 'all';
}

export type AnomalyHints = Record<Drivetrain, string[]>;

export interface Part {
  id: string;
  carId: CarId;
  name: string;
  /** Powiązany Termin (np. olej → filtr oleju). */
  deadlineId?: DeadlineId;
  /** Kontekst z danych, np. „Wymiana po terminie”, „Przed zimą”. */
  context: string;
  /** Orientacyjne widełki cenowe w zł (rynek, nie oferta konkretnego sklepu). */
  price: { min: number; max: number };
}

export interface PurchaseOption {
  id: string;
  name: string;
  description: string;
  url: string;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export interface Conversation {
  id: string;
  title: string;
  carId?: CarId;
  updatedAt: IsoDate;
  messages: ConversationMessage[];
}

export interface SosChecklistItem {
  id: string;
  text: string;
  /** Punkt „zadzwoń do assistance” – pod nim przycisk z numerem z polisy. */
  assistance?: boolean;
}

/** Sytuacja na drodze z własną checklistą (ekran Pomoc). */
export interface SosScenario {
  id: 'collision' | 'animal' | 'tire';
  title: string;
  hint: string;
  items: SosChecklistItem[];
}
