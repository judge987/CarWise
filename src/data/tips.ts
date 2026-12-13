import type { Tip } from '@/types';

/** Wskazówki dnia – losowane w drawerze, filtrowane po napędzie (`all` pasuje do każdego). */
export const tips: Tip[] = [
  { id: 't1', category: 'bezpieczeństwo', drivetrain: 'all', text: 'Sprawdzaj ciśnienie w oponach raz w miesiącu, na zimnych oponach.' },
  { id: 't2', category: 'oszczędność', drivetrain: 'all', text: 'Za niskie ciśnienie w oponach podnosi spalanie nawet o kilka procent.' },
  { id: 't3', category: 'sezon', drivetrain: 'all', text: 'Zimowe opony zakładaj, gdy temperatura spada poniżej 7°C.' },
  { id: 't4', category: 'bezpieczeństwo', drivetrain: 'all', text: 'Trójkąt i kamizelka powinny leżeć tam, gdzie sięgniesz bez rozpakowywania bagażnika.' },
  { id: 't5', category: 'eksploatacja', drivetrain: 'all', text: 'Płyn hamulcowy chłonie wilgoć – wymieniaj go co 2 lata, nawet przy małym przebiegu.' },
  { id: 't6', category: 'sezon', drivetrain: 'all', text: 'Przed zimą sprawdź płyn do spryskiwaczy i stan wycieraczek.' },
  { id: 't7', category: 'oszczędność', drivetrain: 'all', text: 'Bagażnik dachowy bez potrzeby to wyższe spalanie na trasie.' },
  { id: 't8', category: 'eksploatacja', drivetrain: 'diesel', text: 'Raz na kilka tygodni przejedź 20 minut trasą – filtr DPF się wypali.' },
  { id: 't9', category: 'eksploatacja', drivetrain: 'diesel', text: 'Zimą tankuj olej napędowy na dużych stacjach – mają paliwo zimowe.' },
  { id: 't10', category: 'oszczędność', drivetrain: 'diesel', text: 'Diesel najoszczędniej jedzie przy niskich obrotach, bez gwałtownego gazu.' },
  { id: 't11', category: 'eksploatacja', drivetrain: 'petrol', text: 'Silnik turbo po szybkiej jeździe zostaw chwilę na wolnych obrotach.' },
  { id: 't12', category: 'eksploatacja', drivetrain: 'petrol', text: 'Nierówna praca na zimnym silniku to często znak zużytych świec.' },
  { id: 't13', category: 'oszczędność', drivetrain: 'hybrid', text: 'Hamuj wcześnie i łagodnie – hybryda odzyska więcej energii.' },
  { id: 't14', category: 'sezon', drivetrain: 'hybrid', text: 'Zimą hybryda częściej włącza silnik spalinowy – wyższe spalanie jest normalne.' },
  { id: 't15', category: 'eksploatacja', drivetrain: 'hybrid', text: 'Akumulator 12 V w hybrydzie też się zużywa – sprawdź go przed zimą.' },
];
