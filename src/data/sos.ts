import type { SosChecklistItem } from '@/types';

/** Checklista SOS – wypadek lub kolizja (sekcja 10 planu). */
export const sosCollisionChecklist: SosChecklistItem[] = [
  { id: 'sos-1', text: 'Włącz światła awaryjne, załóż kamizelkę.' },
  { id: 'sos-2', text: 'Ustaw trójkąt ostrzegawczy.' },
  { id: 'sos-3', text: 'Sprawdź, czy ktoś jest ranny – jeśli tak, dzwoń 112.' },
  { id: 'sos-4', text: 'Zrób zdjęcia: pojazdy, tablice, miejsce zdarzenia.' },
  { id: 'sos-5', text: 'Spisz dane drugiego kierowcy i jego polisy.' },
  { id: 'sos-6', text: 'Wypełnij oświadczenie sprawcy lub wezwij policję.' },
  { id: 'sos-7', text: 'Zadzwoń do assistance – numer z Twojej polisy.' },
];

export const EMERGENCY_NUMBER = '112';
