import type { AnomalyHints, DefaultScheduleItem, Drivetrain } from '@/types';

/** Domyślne harmonogramy serwisowe wg napędu – dla pustego stanu (Szacunkowe terminy, „szacunkowo”). */
export const defaultSchedules: Record<Drivetrain, DefaultScheduleItem[]> = {
  diesel: [
    { kind: 'oil', title: 'Wymiana oleju', intervalKm: 15_000, intervalMonths: 12 },
    { kind: 'inspection', title: 'Przegląd techniczny', intervalMonths: 12 },
    { kind: 'airFilter', title: 'Wymiana filtra powietrza', intervalKm: 30_000, intervalMonths: 24 },
    { kind: 'brakeFluid', title: 'Wymiana płynu hamulcowego', intervalMonths: 24 },
    { kind: 'timingBelt', title: 'Wymiana rozrządu', intervalKm: 180_000, intervalMonths: 60 },
  ],
  petrol: [
    { kind: 'oil', title: 'Wymiana oleju', intervalKm: 15_000, intervalMonths: 12 },
    { kind: 'inspection', title: 'Przegląd techniczny', intervalMonths: 12 },
    { kind: 'cabinFilter', title: 'Wymiana filtra kabinowego', intervalKm: 15_000, intervalMonths: 12 },
    { kind: 'brakeFluid', title: 'Wymiana płynu hamulcowego', intervalMonths: 24 },
    { kind: 'sparkPlugs', title: 'Wymiana świec zapłonowych', intervalKm: 60_000, intervalMonths: 48 },
  ],
  hybrid: [
    { kind: 'oil', title: 'Wymiana oleju', intervalKm: 15_000, intervalMonths: 12 },
    { kind: 'inspection', title: 'Przegląd techniczny', intervalMonths: 12 },
    { kind: 'cabinFilter', title: 'Wymiana filtra kabinowego', intervalKm: 15_000, intervalMonths: 12 },
    { kind: 'brakeFluid', title: 'Wymiana płynu hamulcowego', intervalMonths: 24 },
  ],
};

/** Podpowiedzi przy Anomalii spalania – zależne od napędu (sekcja 6 planu). */
export const anomalyHints: AnomalyHints = {
  diesel: [
    'Sprawdź ciśnienie w oponach',
    'Sprawdź filtr powietrza',
    'Zleć kontrolę wtryskiwaczy',
    'Częste krótkie trasy obciążają filtr DPF',
  ],
  petrol: ['Sprawdź ciśnienie w oponach', 'Sprawdź świece zapłonowe', 'Sprawdź filtr powietrza'],
  hybrid: [
    'Sprawdź ciśnienie w oponach',
    'Zimą spalanie rośnie – łagodniej ruszaj',
    'Sprawdź akumulator 12 V',
  ],
};
