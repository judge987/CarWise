# CarWise – zasady UI

Wzorzec dla głównej sesji i agentów. Źródła: `Docs/InitialPlan.md` (sekcje 6, 12, 14), słownik: `GLOSSARY.md`.

**Trzy zasady nadrzędne**
1. **Jeden akcent** (turkus) – dla akcji i elementów interaktywnych. Kolory statusów **tylko** dla stanów (Termin, Anomalia, spokój), nigdy dla dekoracji.
2. **Liczba przebiegu jest bohaterem** ekranu głównego – największy element typograficzny w aplikacji.
3. **Żadnych wartości spoza tokenów** – kolory, odstępy, promienie i style tekstu tylko z `theme`.

---

## 1. Tokeny motywu

Gotowe do wklejenia jako `theme.ts`. Tło `#121417` i akcent `#2DD4BF` są zgodne z obrazami (`Docs/ImagePrompts.md`).

```ts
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
} as const;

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
```

> W kodzie (`src/theme/index.ts`) `typography` jest typowane przez `satisfies Record<string, TextStyle>` – style rozkłada się w `StyleSheet` bez rzutowań.

## 2. Kontrast (WCAG 2.1, wymagane AA ≥ 4,5:1)

| Tekst \ tło | `bg` | `surface` | `surfaceRaised` |
|---|---|---|---|
| `textPrimary` | 16,75 | 15,03 | 13,11 |
| `textSecondary` | 8,42 | 7,55 | 6,59 |
| `textTertiary` | 6,00 | 5,39 | 4,70 |
| `accent` | 9,91 | 8,90 | 7,76 |
| `status.overdue` | 6,65 | 5,97 | 5,20 |
| `status.anomaly` | 9,69 | 8,70 | 7,59 |
| `status.dueSoon` | 12,94 | 11,62 | 10,13 |
| `status.ok` | 9,20 | 8,25 | 7,20 |
| `status.neutral` | 7,32 | 6,57 | 5,73 |
| `sosMuted` | 6,41 | 5,76 | 5,02 |

Pary specjalne: `onAccent` na `accent` – 8,21; `onSos` na `sosStrong` – 6,54.
Kolory na półprzezroczystych tłach (`accentSoft`, `sosMutedSoft`) leżą na `surface`/`bg` – tekst na nich używa `textPrimary` albo koloru, którego dotyczy (zachowują AA, bo tło ściemnia się minimalnie).

## 3. Komponenty bazowe

**Karta** – `surface`, `radius.lg`, padding `spacing.md`, bez cienia i bez obrysu (na ciemnym tle hierarchię daje jasność warstwy). Odstęp między kartami w liście: `spacing.sm`.

**Karta asystenta**
- Szerokość: ekran − `screenPadding` − `cardPeek` (widać brzeg następnej). Wysokość stała w karuzeli – teksty się przycinają, nie rozpychają.
- Kolor statusu **tylko jako akcent**: kropka `statusDot` + etykieta stanu w kolorze statusu nad tytułem („Po terminie”, „Zbliża się”, „Asystent zauważył”, „Wszystko w porządku”). Tło karty zawsze `surface`.
- Układ: etykieta (caption) → tytuł (bodyStrong / title przy krótkim) → jedno zdanie wyjaśnienia (body, `textSecondary`) → „Dlaczego?” (przycisk tekstowy) → akcje na dole.
- Akcje: maks. dwie; główna jako przycisk drugorzędny („Zrobione”), druga tekstowa („Przypomnij za 7 dni”). Na karcie Anomalii: „Pokaż wykres” + „Przypomnij za 7 dni”.
- Licznik „1 z 3” – caption, `textTertiary`, nad karuzelą po prawej.

**Chip auta** – wysokość `touchMin`, `radius.pill`, padding poziomy `spacing.md`. Nieaktywny: tło przezroczyste, obrys `border`, tekst `textSecondary`. Aktywny: tło `accentSoft`, tekst `accent`, bez obrysu.

**Przyciski** (wysokość min. `touchMin`, `radius.md`, tekst `button`)
- Główny: tło `accent`, tekst `onAccent`; wciśnięty `accentPressed`. Maks. jeden na ekran/oknie.
- Drugorzędny: tło `surfaceRaised`, tekst `textPrimary`.
- Tekstowy: bez tła, tekst `accent`, cel dotyku nadal ≥ `touchMin`.
- SOS na ekranie głównym: tło `sosMutedSoft`, tekst/ikona `sosMuted`, `radius.pill` – widoczny, ale nie krzyczy.

**Wiersz listy (Nadchodzące, części)** – wysokość min. 56, nazwa (body) po lewej, wartość (number) po prawej, pod spodem pasek postępu `progressHeight`, `radius.sm`: tor `surfaceRaised`, wypełnienie kolorem statusu tylko gdy Termin *zbliża się* / *po terminie*, inaczej `textTertiary`. Szacunkowe Terminy: bez paska, etykieta „szacunkowo” (caption, `status.neutral`). Odłożone: etykieta „odłożone” (caption, `status.neutral`). Separatory `border` 1 px między wierszami, bez kart wokół każdego wiersza.

**Snackbar** – `surfaceRaised`, `radius.md`, nad dolnym paskiem z marginesem `spacing.md`, tekst body + akcja tekstowa „Cofnij” w `accent`. ~4 s.

**Pusty stan** – zawsze mówi, co kierowca **zyska**, i ma jedną akcję. Tytuł (bodyStrong) + zdanie (body, `textSecondary`) + przycisk drugorzędny. Bez ikon „pustego pudełka”.

**Drawer** – `surface`, górne rogi `radius.xl`, uchwyt 36×4 `border` na górze, tło pod spodem `scrim`. Odstęp między blokami `spacing.lg`. Obraz w proporcji 3:2, `radius.lg`.

**Ekran SOS** – tło `bg`; „Zadzwoń 112” na całą szerokość, wysokość 64, tło `sosStrong`, tekst `onSos` w stylu `title`. Punkty checklisty: cel `touchSos`, tekst `bodyStrong` w `textPrimary`; odhaczony – przekreślenie i `textTertiary`.

## 4. Ruch i haptyka

Biblioteki: `react-native-reanimated` (sprężyny, `withTiming`), `expo-haptics`. Haptyka **tylko jako odpowiedź na akcję użytkownika** – nigdy przy samym wyświetleniu stanu.

| Moment | Animacja | Haptyka (`expo-haptics`) |
|---|---|---|
| Zmiana auta | crossfade treści 220 ms (`out` 100 ms → `in` 160 ms), karty fade + slide 12 px | `selectionAsync()` |
| Swipe kart asystenta | dociągnięcie sprężyną `springs.snap` | `selectionAsync()` przy zmianie karty |
| „Przypomnij za 7 dni” | karta odjeżdża w górę + fade 240 ms, reszta dosuwa się `springs.snap`, licznik i linia statusu crossfade | `impactAsync(Light)` |
| „Zrobione” | krótki stan sukcesu (✓ w kolorze `status.ok`, 400 ms), potem jak wyżej | `notificationAsync(Success)` |
| „Cofnij” | karta wraca `springs.snap` | `impactAsync(Light)` |
| Wpisanie przebiegu | liczba animuje się do wartości 600 ms (ease-out), lista crossfade | `notificationAsync(Success)` |
| Otwarcie drawera | `springs.drawer` + kaskada: każdy blok fade + translateY 16 px, opóźnienie 60 ms na blok | `impactAsync(Medium)` |
| Zamknięcie drawera gestem | podąża za palcem; zamyka po przeciągnięciu > 30% wysokości lub prędkości > 800 | `impactAsync(Light)` |
| Odhaczenie punktu SOS | przekreślenie + przygaszenie 200 ms | `notificationAsync(Success)` |
| Wybór opcji w „Gdzie kupić” | podświetlenie wiersza `accentSoft` 150 ms | `selectionAsync()` |
| Stan alarmowy (Termin po terminie) | delikatny puls kropki statusu: opacity 1 → 0,4 → 1, 1600 ms, w pętli | **brak** |

Parametry sprężyn (reanimated `withSpring`):

```ts
export const springs = {
  drawer: { damping: 20, stiffness: 180, mass: 1 }, // wyraźna sprężystość bez długiego bujania
  snap: { damping: 22, stiffness: 260, mass: 0.8 }, // karty, powroty – szybko i pewnie
} as const;

export const durations = { fast: 150, base: 220, slow: 400, counter: 600 } as const;
```

Szacunek dla ustawień systemu: jeśli `AccessibilityInfo.isReduceMotionEnabled()` – crossfade zamiast przesunięć, bez pulsu.

## 5. Ton tekstów

- **Polski, do kierowcy na „ty”**, krótko: tytuł karty ≤ 40 znaków, zdanie wyjaśnienia ≤ 80.
- **Konkret z liczbą** zamiast ogólnika: „Wymiana oleju przekroczona o ~900 km”, nie „Zbliża się serwis”.
- **„~”** przy każdej wartości szacunkowej (prognozowany przebieg, km po terminie). Liczby z separatorem tysięcy spacją niełamiącą: „128 400 km”.
- **„Asystent”, nigdy „AI”.** Asystent mówi o tym, co **wie z danych** („na podstawie 6 ostatnich tankowań”), nie zgaduje.
- **Słownictwo z `GLOSSARY.md`**: Termin, Anomalia, Nadchodzące, „odłożone”, „szacunkowo”. W UI nie używamy słowa „alarm”.
- **Pusty stan mówi, co zyskasz**: „Podaj przebieg, a policzę terminy”, nie „Brak danych”.
- **Ekran SOS**: tryb rozkazujący, jedno polecenie w punkcie, bez wyjaśnień („Ustaw trójkąt ostrzegawczy”).
- **Bez wykrzykników i emoji** w UI; spokojny ton także przy Terminie po terminie.
- **Odmiana liczebników** – jedna funkcja `plural(n, ['sprawa', 'sprawy', 'spraw'])`:
  - 1 → forma 1 („1 sprawa”),
  - 2–4, 22–24, 32–34… (bez 12–14) → forma 2 („2 sprawy”),
  - pozostałe, w tym 0, 5–21, 25–31 → forma 3 („5 spraw”).
- Gotowe frazy linii statusu: „1 sprawa wymaga uwagi” / „2 sprawy wymagają uwagi”, „1 termin w ciągu miesiąca” / „2 terminy w ciągu miesiąca”, „Asystent zauważył zmianę w spalaniu”, „Wszystko w porządku”, „Uzupełnij 2 rzeczy, a zacznę pilnować terminów” / „Uzupełnij 1 rzecz, a zacznę pilnować terminów”.
