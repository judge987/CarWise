import type { Conversation } from '@/types';
import { daysAgo } from './dates';

/** Historia rozmów z Asystentem (statyczna). Pierwsza – pełna. */
export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    title: 'Dziwny dźwięk w silniku przy zimnym starcie',
    carId: 'a',
    updatedAt: daysAgo(3),
    messages: [
      { id: 'm1', role: 'user', text: 'Rano po odpaleniu silnik przez kilka sekund klekocze, potem cichnie. Co to może być?' },
      { id: 'm2', role: 'assistant', text: 'Przy zimnym starcie w dieslu to częste. Jak długo trwa dźwięk i czy zmienia się z obrotami?' },
      { id: 'm3', role: 'user', text: 'Jakieś 5 sekund. Przy gazie robi się szybszy.' },
      { id: 'm4', role: 'assistant', text: 'To wskazuje na luzy zaworowe albo napinacz rozrządu, zanim olej dojdzie pod ciśnieniem. Twój olej jest po terminie o ~900 km – stary olej gorzej smaruje na zimno.' },
      { id: 'm5', role: 'user', text: 'Czyli najpierw wymienić olej?' },
      { id: 'm6', role: 'assistant', text: 'Tak. Wymień olej i filtr oleju. Jeśli dźwięk zostanie po wymianie, poproś warsztat o sprawdzenie napinacza rozrządu.' },
      { id: 'm7', role: 'user', text: 'Mogę jeździć do tego czasu?' },
      { id: 'm8', role: 'assistant', text: 'Tak, jeśli dźwięk znika po kilku sekundach i nie świeci się kontrolka oleju. Nie jedź ostro na zimnym silniku i umów wymianę w ciągu tygodnia.' },
    ],
  },
  {
    id: 'conv-2',
    title: 'Kontrolka ciśnienia w oponach',
    carId: 'b',
    updatedAt: daysAgo(12),
    messages: [
      { id: 'm1', role: 'user', text: 'Zapaliła się kontrolka ciśnienia w oponach.' },
      { id: 'm2', role: 'assistant', text: 'Sprawdź ciśnienie na najbliższej stacji, na zimnych oponach. Wartości znajdziesz na naklejce w drzwiach kierowcy.' },
    ],
  },
  {
    id: 'conv-3',
    title: 'Czy wymienić rozrząd razem z pompą wody?',
    carId: 'a',
    updatedAt: daysAgo(40),
    messages: [
      { id: 'm1', role: 'user', text: 'Czy przy rozrządzie wymieniać też pompę wody?' },
      { id: 'm2', role: 'assistant', text: 'Tak, w Twoim silniku pompę napędza pasek rozrządu. Wymiana razem kosztuje niewiele więcej, a oszczędza drugą robociznę.' },
    ],
  },
];
