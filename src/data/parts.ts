import type { Part, PurchaseOption } from '@/types';

/** Najczęściej kupowane części dla aut A i B, z kontekstem z danych. */
export const parts: Part[] = [
  { id: 'a-p1', carId: 'a', name: 'Olej silnikowy 5W-30, 5 l', deadlineId: 'a-oil', context: 'Wymiana po terminie' },
  { id: 'a-p2', carId: 'a', name: 'Filtr oleju', deadlineId: 'a-oil', context: 'Wymiana po terminie' },
  { id: 'a-p3', carId: 'a', name: 'Płyn hamulcowy DOT 4, 1 l', deadlineId: 'a-brake-fluid', context: 'Wymiana za ~3 tygodnie' },
  { id: 'a-p4', carId: 'a', name: 'Filtr kabinowy', deadlineId: 'a-cabin-filter', context: 'Wymiana za ~7 000 km' },
  { id: 'a-p5', carId: 'a', name: 'Pióra wycieraczek, komplet', context: 'Przed zimą' },
  { id: 'b-p1', carId: 'b', name: 'Olej silnikowy 0W-16, 4 l', deadlineId: 'b-oil', context: 'Na następną wymianę' },
  { id: 'b-p2', carId: 'b', name: 'Akumulator 12 V', context: 'Przed zimą' },
  { id: 'b-p3', carId: 'b', name: 'Pióra wycieraczek, komplet', context: 'Przed zimą' },
  { id: 'b-p4', carId: 'b', name: 'Filtr kabinowy', context: 'Raz w roku' },
];

/** Opcje w arkuszu „Gdzie kupić” – równorzędne, Autofixer bez wyróżnienia. */
export const purchaseOptions: PurchaseOption[] = [
  { id: 'autofixer', name: 'Autofixer', description: 'Sklep internetowy z częściami', url: 'https://www.autofixer.pl' },
  { id: 'other-shops', name: 'Inne sklepy internetowe', description: 'Porównaj oferty w wyszukiwarce', url: 'https://www.google.com/search?q=części+samochodowe' },
  { id: 'workshop', name: 'Twój warsztat', description: 'Warsztat dobierze i wymieni część', url: 'https://www.google.com/maps/search/warsztat+samochodowy' },
];
