// Źródło: Docs/UI.md – zmiany wprowadzaj najpierw tam.
import type { TextStyle } from 'react-native';

export const colors = {
  // tła – grafit, nie czysta czerń; każda warstwa o ton jaśniejsza
  bg: '#121417',
  surface: '#1B1F24', // karty, drawer
  surfaceRaised: '#252A31', // chipy, pola, wiersze wciśnięte
  border: '#2E343C', // separatory, obrys nieaktywnego chipa
  scrim: 'rgba(0,0,0,0.55)', // tło pod drawerem / modalem

  // tekst
  textPrimary: '#F2F4F7',
  textSecondary: '#A7B0BC',
  textTertiary: '#8A94A1', // podpisy, daty; nadal AA na każdym tle

  // akcent (jedyny)
  accent: '#2DD4BF',
  accentPressed: '#22B3A1',
  accentSoft: 'rgba(45,212,191,0.14)', // tło wybranego chipa, podświetlenie wiersza
  onAccent: '#0B2A26', // tekst na przycisku głównym

  // statusy – tylko dla stanów
  status: {
    overdue: '#FF6B6B', // Termin po terminie
    anomaly: '#FFA94D', // Anomalia
    dueSoon: '#FFD43B', // Termin zbliża się
    ok: '#51CF66', // spokój
    neutral: '#9AA4B2', // onboarding, szacunkowo, odłożone
  },

  // SOS
  sosMuted: '#E5787A', // przycisk SOS na ekranie głównym (tekst/obrys)
  sosMutedSoft: 'rgba(229,120,122,0.14)', // tło przycisku SOS na ekranie głównym
  sosStrong: '#B3261E', // „Zadzwoń 112” na ekranie SOS (białe litery)
  onSos: '#FFFFFF',
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16, // padding karty, margines ekranu
  lg: 24, // odstęp między sekcjami ekranu
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8, // chip, pasek postępu
  md: 12, // przycisk, wiersz
  lg: 20, // karta, karta asystenta
  xl: 28, // górne rogi drawera
  pill: 999,
} as const;

export const typography = {
  // jedna rodzina: systemowa (Roboto na Androidzie) – bez fontów do ładowania
  hero: { fontSize: 44, lineHeight: 50, fontWeight: '700', letterSpacing: -1, fontVariant: ['tabular-nums'] },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.3 },
  status: { fontSize: 17, lineHeight: 24, fontWeight: '600' }, // linia statusu
  sectionTitle: { fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.8, textTransform: 'uppercase' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  button: { fontSize: 15, lineHeight: 20, fontWeight: '600' },
  number: { fontSize: 15, lineHeight: 22, fontWeight: '600', fontVariant: ['tabular-nums'] }, // km, dni w wierszach
} satisfies Record<string, TextStyle>;

export const layout = {
  screenPadding: spacing.md,
  touchMin: 48, // minimalny cel dotyku
  touchSos: 56, // cele dotyku na ekranie SOS
  cardPeek: 24, // wystający brzeg następnej karty asystenta
  progressHeight: 4,
  statusDot: 8,
} as const;

export const theme = { colors, spacing, radius, typography, layout } as const;
export type Theme = typeof theme;
export const springs = {
  drawer: { damping: 20, stiffness: 180, mass: 1 }, // wyraźna sprężystość bez długiego bujania
  snap: { damping: 22, stiffness: 260, mass: 0.8 }, // karty, powroty – szybko i pewnie
} as const;

export const durations = { fast: 150, base: 220, slow: 400, counter: 600 } as const;
