# CarWise

Asystent kierowcy, który pamięta o aucie za właściciela i na ekranie głównym mówi tylko to, co dziś ważne. Gdy nic o aucie nie wie, prowadzi do pierwszych danych.

> Nagranie demo (30–60 s): _link do uzupełnienia_

## Uruchomienie (emulator Androida, Expo Go)

Wymagania: Node.js LTS, Android Studio z emulatorem (AVD) z zainstalowaną aplikacją Expo Go.

```bash
npm install
npx expo start
```

W terminalu Expo naciśnij `a` – aplikacja otworzy się w Expo Go na uruchomionym emulatorze. Na telefonie: zeskanuj kod QR w Expo Go (ta sama sieć Wi-Fi).

Sprawdzenie typów: `npx tsc --noEmit`.

Dane demo liczą daty względem dnia uruchomienia, więc ekran wygląda tak samo w dowolny dzień. Zmiany (Zrobione, Odłożenie, wpisany przebieg) żyją tylko w pamięci – restart je zeruje.

## Co pokazuje demo

- **Octavia** – auto z historią: olej po terminie, wzrost spalania, płyn hamulcowy za ~3 tygodnie (3 karty asystenta).
- **Yaris Kasi** – drugie auto w rodzinie: jedyna sprawa to OC za 18 dni.
- **Golf** – auto „dodane dziś”, bez danych: pusty stan, który prowadzi do wpisania przebiegu i polisy.

## Założenia

- Użytkownik: prywatny właściciel 1–3 aut w rodzinie, nie flota.
- Produkt niezależny od sklepu. Autofixer to osobna usługa, pokazana jako jedna z opcji w „Gdzie kupić” – bez integracji i koszyka; przy części są tylko orientacyjne widełki cenowe (rynek, nie oferta sklepu). Na ekranie głównym nie ma reklam, jest tylko kontekstowa akcja „Części”.
- Źródło danych: docelowo ręczne wpisy + VIN/QR z dowodu, potem paragony (OCR) i OBD-II (BLE); w demo lokalne dane (`src/data/`), zmiany tylko w pamięci sesji.
- Asystent: w demo reguły + szablony tekstów, bez LLM. Docelowo reguły wykrywają, LLM wyjaśnia; dane osobowe (PESEL, VIN, telefon) usuwane przed wysłaniem do LLM.
- Świadomie wycięte (lepiej mniej, a dopracowane) – patrz „Co dalej”; pełna wizja w `Docs/InitialPlanRaw.md`.
- Haptyka: tabela momentów poniżej (emulator jej nie oddaje).
- Dodawanie auta: opisane, nie zbudowane (patrz „Co dalej”).
- Testowane na emulatorze Androida (Windows), Expo Go.

## Opis decyzji

Ekran główny odpowiada na jedno pytanie kierowcy: „czy z moim autem jest coś, czym muszę się zająć?” – linia statusu mówi to w sekundę, a karty asystenta pokazują sprawy od alarmu po „wszystko OK”. AI nie jest tu czatem, tylko proaktywnym filtrem: w demo wnioski liczą jawne reguły, a docelowo model językowy tłumaczyłby je ludzkim językiem – dzięki temu asystent nie wymyśla alarmów. Gdy aplikacja nic o aucie nie wie, ekran nie jest pusty, tylko prowadzi do pierwszych danych i pokazuje, co kierowca zyska. Przycisk „Pomoc” jest zawsze w tym samym miejscu, bo w stresie liczy się najkrótsza ścieżka – prowadzi do wyboru sytuacji (kolizja, potrącenie zwierzęcia, przebita opona), a „Zadzwoń 112” jest na górze każdego z tych ekranów. Nazwa „Pomoc” zamiast „SOS”, żeby nie sugerowała, że przycisk od razu dzwoni. Części można kupić w wybranym sklepie, w tym w Autofixer, ale ekran główny nie jest witryną sklepu.

## Reguły asystenta (w skrócie)

- **Termin** (olej, płyn hamulcowy, przegląd, OC…) ma stan: *po terminie*, *zbliża się* (≤30 dni lub ≤1000 km, co pierwsze) albo *daleko*. Kartę dostają tylko dwa pierwsze.
- **Prognozowany przebieg**: średnia km/dzień z dwóch ostatnich odczytów, ekstrapolowana do dziś, zaokrąglona do 100.
- **Anomalia**: wzrost spalania w ostatnich tankowaniach, z podpowiedziami zależnymi od napędu.
- Termin bez znanego ostatniego wykonania jest **szacunkowy** – nigdy nie staje się alarmem.

Pojęcia: `GLOSSARY.md`.

## Ruch i haptyka

| Moment | Animacja | Haptyka |
|---|---|---|
| Zmiana auta | crossfade treści, karty fade/slide | selection |
| Swipe kart asystenta | sprężyste dociągnięcie do karty | selection przy zmianie karty |
| „Przypomnij później” | karta odjeżdża, licznik i status się aktualizują | light impact |
| „Zrobione” | krótki stan sukcesu | success |
| „Cofnij” | karta wraca na miejsce | light impact |
| Wpisanie przebiegu | liczba animuje się do wartości, lista się przelicza | success |
| Otwarcie drawera | sprężyna + kaskada elementów | medium impact |
| Zamknięcie drawera gestem | podąża za palcem, sprężyna | light impact |
| Odhaczenie punktu checklisty Pomoc | przekreślenie, punkt przygasa | success |
| Wybór opcji w „Gdzie kupić” | podświetlenie wiersza | selection |
| Stan alarmowy | delikatny puls kropki statusu | brak |

Haptyka tylko jako odpowiedź na akcję użytkownika.

## Co dalej

**Dodawanie auta** (świadomie niezbudowane – pusty stan pokazuje auto „Golf” z danych):

- Wejście: chip „+” w przełączniku aut.
- Trzy ścieżki: **formularz** (marka → model → wersja z katalogu), **VIN** (walidacja 17 znaków, potem wybór wersji z listy), **skan QR z dowodu rejestracyjnego**.
- Ekran potwierdzenia: nazwa własna, „Ustaw jako główne”, bez przebiegu → nowe auto trafia na ekran główny w pustym stanie.
- Przykładowy katalog (rocznik 2022): VW Golf VIII (1.5 TSI / 2.0 TDI), Kia Sportage V (1.6 T-GDI / 1.6 HEV), Toyota Corolla XII (1.8 Hybrid / 2.0 Hybrid).

**Pozostałe:**

- garaż, historia serwisów i budżet auta,
- pełny czat z Asystentem i diagnoza (zdjęcie kontrolki, dźwięk silnika),
- OCR paragonów i faktur,
- analiza polisy przez LLM z anonimizacją danych,
- serwisy w okolicy,
- OBD-II (BLE), connected car, paszport pojazdu,
- zapis danych między uruchomieniami,
- koszty w drawerze, animowane „przewijanie” liczb,
- ikona aplikacji i splash.

## Workflow z AI

_Do uzupełnienia po sesji._ Szkic: fundament i ekran główny w głównej sesji Claude Code, typy i dane od jednego agenta, zakładki równolegle przez agentów uruchamianych z tej sesji, plan zrecenzowany przez dwóch agentów (tech lead, product owner), integracja i ocena wizualna ręcznie.

- Eksport sesji: _link / plik do uzupełnienia_

## Struktura

- `src/app/` – trasy Expo Router
- `src/features/` – ekrany i logika funkcji
- `src/components/`, `src/theme/` – wspólne komponenty i motyw
- `src/types/` – typy domenowe (mapowanie słownik → kod na górze `index.ts`)
- `src/data/` – dane demo jako typowane moduły TS
