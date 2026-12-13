import type { SosChecklistItem, SosScenario } from '@/types';

/** Checklista SOS – wypadek lub kolizja (sekcja 10 planu). */
export const sosCollisionChecklist: SosChecklistItem[] = [
  { id: 'sos-1', text: 'Włącz światła awaryjne, załóż kamizelkę.' },
  { id: 'sos-2', text: 'Ustaw trójkąt ostrzegawczy.' },
  { id: 'sos-3', text: 'Sprawdź, czy ktoś jest ranny – jeśli tak, dzwoń 112.' },
  { id: 'sos-4', text: 'Zrób zdjęcia: pojazdy, tablice, miejsce zdarzenia.' },
  { id: 'sos-5', text: 'Spisz dane drugiego kierowcy i jego polisy.' },
  { id: 'sos-6', text: 'Wypełnij oświadczenie sprawcy lub wezwij policję.' },
  { id: 'sos-7', text: 'Zadzwoń do assistance.', assistance: true },
];

export const sosScenarios: SosScenario[] = [
  { id: 'collision', title: 'Wypadek lub kolizja', hint: 'Zderzenie z innym autem lub przeszkodą', items: sosCollisionChecklist },
  {
    id: 'animal',
    title: 'Potrącenie zwierzęcia',
    hint: 'Sarna, dzik, pies na drodze',
    items: [
      { id: 'animal-1', text: 'Zatrzymaj się bezpiecznie, włącz światła awaryjne, załóż kamizelkę.' },
      { id: 'animal-2', text: 'Ustaw trójkąt ostrzegawczy.' },
      { id: 'animal-3', text: 'Nie podchodź do rannego zwierzęcia – może zaatakować.' },
      { id: 'animal-4', text: 'Zadzwoń 112 i zgłoś zdarzenie – służby zajmą się zwierzęciem.' },
      { id: 'animal-5', text: 'Zrób zdjęcia: auto, zwierzę, miejsce zdarzenia.' },
      { id: 'animal-6', text: 'Poproś policję o notatkę – przyda się przy zgłoszeniu szkody z AC.' },
      { id: 'animal-7', text: 'Zadzwoń do assistance, jeśli auto nie nadaje się do jazdy.', assistance: true },
    ],
  },
  {
    id: 'tire',
    title: 'Przebita opona',
    hint: 'Wymiana koła na poboczu',
    items: [
      { id: 'tire-1', text: 'Zjedź jak najdalej od ruchu, na równe i twarde podłoże.' },
      { id: 'tire-2', text: 'Włącz światła awaryjne, załóż kamizelkę, ustaw trójkąt.' },
      { id: 'tire-3', text: 'Na autostradzie lub bez zapasu nie wymieniaj koła sam – zadzwoń do assistance.', assistance: true },
      { id: 'tire-4', text: 'Zaciągnij hamulec ręczny i wrzuć bieg.' },
      { id: 'tire-5', text: 'Poluzuj śruby, zanim podniesiesz auto lewarkiem.' },
      { id: 'tire-6', text: 'Załóż koło zapasowe, dokręć śruby na krzyż.' },
      { id: 'tire-7', text: 'Po ~50 km sprawdź dokręcenie śrub i ciśnienie w zapasie.' },
    ],
  },
];

export const EMERGENCY_NUMBER = '112';
