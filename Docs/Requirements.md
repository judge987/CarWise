# Wymagania – zadanie rekrutacyjne

## Zadanie

### O co chodzi

Chcemy zobaczyć, jak wyobrażasz sobie ekran główny produktu z oferty i jak go zbudujesz. Nie szukamy idealnej specyfikacji, tylko Twojego wyczucia smaku: co pokazujesz na pierwszym ekranie, jak to wygląda, jak się porusza i jak „czuje się” w dłoni.

### Co zbudować

#### 1. Aplikacja

- React Native z Expo, TypeScript.
- Uruchamia się w emulatorze iOS albo Android (`npx expo start`).
- Bez backendu i logowania. Dane trzymasz lokalnie (np. plik JSON z danymi przykładowymi).

#### 2. Ekran główny

- Twoja wizja: co kierowca widzi po otwarciu aplikacji.
- Trochę logiki, nie tylko statyczny obrazek, np. stan ekranu zależny od danych, karty albo lista generowane z danych, prosta interakcja, która coś zmienia na ekranie.

#### 3. Przycisk i drawer

- Po kliknięciu przycisku wysuwa się drawer (panel od dołu albo z boku).
- W drawerze: losowy tekst (przy każdym otwarciu inny), obraz (dowolny) i element wykresu (np. linia, słupki, wskaźnik).
- Animacja: płynna, z wyczuciem (np. sprężyste otwieranie, zamykanie gestem, animowane pojawianie się elementów).
- Haptyka (np. `expo-haptics`): przy otwarciu, zamknięciu i tam, gdzie dodaje wrażenia.

Możesz użyć dowolnych bibliotek, np. `react-native-reanimated`, `react-native-gesture-handler`, `@gorhom/bottom-sheet`, `expo-haptics`, `react-native-svg`, `@shopify/react-native-skia`, `victory-native`.

### Jak pracować

- Tak jak na co dzień: z agentami AI (Claude Code, Cursor, Codex albo inne). To jest oczekiwane, nie zakazane.
- Maksymalnie 2 godziny. Lepiej mniej, a dopracowane, niż dużo i surowe.
- Jeśli czegoś nie zdążysz, napisz w README, co byś zrobił(-a) dalej.

### Co odesłać

- Link do repozytorium (GitHub albo inne).
- README: jak uruchomić projekt w emulatorze.
- Krótki opis decyzji (3–5 zdań): co pokazujesz na ekranie głównym i dlaczego.
- Nagranie ekranu z emulatora (30–60 s): ekran główny i otwieranie drawera.
- **OBOWIĄZKOWO:** zrzut sesji z narzędzia AI, w którym budowałeś(-aś) aplikację, z promptami i odpowiedziami (np. eksport rozmowy, w Claude Code: `/export`, albo zrzuty ekranu całej sesji). Bez tego nie oceniamy zadania.
- Twój workflow z AI w kilku zdaniach: jakich narzędzi użyłeś(-aś), co sprawdziłeś(-aś) i poprawiłeś(-aś) sam(a).

### Jak oceniamy

- Smak i detale: typografia, odstępy, kolory, hierarchia.
- Ruch i haptyka: płynność, naturalne animacje, haptyka w sensownych momentach.
- Pomysł na ekran główny: czy ma sens dla kierowcy.
- Kod i logika: czytelna struktura, typy, dane oddzielone od widoku.
- Workflow z AI: na podstawie zrzutu sesji.
- Komunikacja: README, opis decyzji, nagranie.

## Dodatkowe ustalenia z rekruterem

1. To **asystent kierowcy, nie mobilna wersja sklepu**. Produkt jest **niezależny od sklepu**; czy i jak ekran główny się do niego odwołuje, decyduję ja.
2. Użytkownik: **prywatny właściciel auta, nie floty** (kilka aut w rodzinie mieści się w tym założeniu).
3. Źródło danych o aucie: **do wyboru**, opisać w README (w zadaniu i tak lokalny JSON).
4. **Rola AI na pierwszym ekranie: moja decyzja**, „jedno z ciekawszych pytań w tym zadaniu”.
5. Branding: **wolna ręka**.
6. **Założenia w README** to dokładnie to, czego oczekują.
7. Maskowanie ścieżek lokalnych w eksporcie sesji AI jest OK.


