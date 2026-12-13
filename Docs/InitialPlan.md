# CarWise – plan przed sesją kodującą

Doprecyzowanie `InitialPlanRaw.md` z użyciem asystenta AI, po przeglądzie dwóch agentów-recenzentów (tech lead: harmonogram, product owner: zakres). Skupiamy się na koncepcie i organizacji pracy; technikalia ustalamy w sesji kodującej.

**Limit: 2 godziny realizacji z AI, łącznie z README, nagraniem i eksportem sesji.**

---

## 1. Teza produktu

**CarWise to asystent, który pamięta o aucie za kierowcę i mówi mu tylko to, co dziś ważne. Gdy nic nie wie, prowadzi do danych.**

Filtr dla ekranu głównego: pokazujemy tylko to, co wymaga uwagi albo daje spokój. Historia, dokumenty i rozmowy są w zakładkach.

## 2. Podjęte decyzje

| Obszar | Decyzja |
|---|---|
| Motyw | Ciemny, jeden kolor akcentu, kolory statusów tylko dla stanów |
| Platforma | Android (emulator na Windows), Expo Go |
| Nawigacja | Expo Router, **cienka**: 4 zakładki z treścią, szablon tras z pustymi plikami gotowy w P0 (sekcja 16) |
| Auta w danych | **Trzy**: główne (alarmy), drugie (termin OC), trzecie „dodane dziś” (pusty stan) |
| AI na ekranie głównym | Proaktywne karty asystenta, bez czatu; w demo reguły + szablony, bez LLM – mówimy to wprost |
| Czat | Zakładka Asystent: historia rozmów (statyczna) |
| Drawer | Losowa wskazówka + obraz + 2 rotujące wykresy (spalanie, do serwisu) |
| Sytuacje krytyczne | Przycisk SOS → **jeden scenariusz** (kolizja) z checklistą i stałym „Zadzwoń 112” |
| Zakup części | Arkusz „Gdzie kupić” z 3 opcjami, Autofixer jako jedna z nich, bez wyróżnienia i integracji |
| Dodawanie auta | **Tylko README** – pusty stan pokazuje trzecie auto z danych |
| Obrazy | **Dwa** – prompty w `Docs/ImagePrompts.md` |
| Praca z agentami | A0: typy + dane + szkic README (jedno źródło prawdy); A1, A2 od ~0:15; zamrożenie pracy agentów o 1:10 |
| Zapas czasu | **20 min bufora** w harmonogramie (sekcja 15) |

## 3. Zakres i priorytety

Zasada z zadania: **„lepiej mniej, a dopracowane”**. Oceniający patrzą przede wszystkim na ekran główny i drawer – każdy surowy ekran obniża ocenę całości.

### P0 – rdzeń oceny
1. Ekran główny (sekcja 5): przełącznik 3 aut, nagłówek, **linia statusu**, karty asystenta ze swipe'em i akcjami, „Nadchodzące”, przycisk SOS.
2. **Pusty stan** trzeciego auta (sekcja 7).
3. Drawer (sekcja 11), w tym **„Pokaż wykres”** z karty anomalii.
4. Szablon tras Expo Router z pustymi ekranami (fundament dla agentów).
5. README, opis decyzji, nagranie, eksport sesji.

### P1 – po P0, tnie się według kolejności od dołu
1. **„Cofnij”** po „Zrobione” / „Przypomnij” (snackbar).
2. **Wpisanie przebiegu** – pusty stan zamienia się w pełny (sekcja 7; okno robi agent A2, podpięcie główna sesja).
3. SOS: checklista kolizji (agent A1).
4. Arkusz „Gdzie kupić” + akcja „Części” przy oleju (agent A1).
5. Zakładka Serwis: najczęściej kupowane części (agent A2).
6. Zakładka Asystent: historia rozmów (agent A2).
7. Zakładka Dokumenty: polisa (agent A2).

### P3 – tylko README („Co dalej”)
**Dodawanie auta** (formularz z katalogu, VIN z walidacją 17 znaków, symulacja skanu QR – opis w sekcji 8), garaż, historia serwisów i budżet auta, pełny czat i diagnoza (zdjęcie kontrolki, dźwięk), pozostałe scenariusze SOS, OCR paragonów i faktur, analiza polisy przez LLM z anonimizacją, serwisy w okolicy, OBD-II (BLE), connected car, paszport pojazdu, zapis danych między uruchomieniami, koszty w drawerze, animowane „przewijanie” liczb, ikona aplikacji i splash.

## 4. Nawigacja

| Zakładka | Zawartość | Priorytet |
|---|---|---|
| **Start** | Ekran główny | P0 |
| **Serwis** | Najczęściej kupowane części → „Gdzie kupić” | P1 |
| **Asystent** | Historia rozmów + jedna otwarta rozmowa | P1 |
| **Dokumenty** | Karta polisy: zakres, ważność, assistance („Zadzwoń”) | P1 |

- **SOS nie jest zakładką** – to przycisk na ekranie głównym, zawsze w tym samym miejscu; ekran SOS otwiera się jako modal.
- **Bez ekranów „Wkrótce”.** Zakładka, której agent nie skończy do 1:10, znika z paska (jedna zmiana w układzie zakładek), a jej opis trafia do README.
- Garażu nie ma jako zakładki – przełącznik aut jest na ekranie głównym.

## 5. Ekran główny – kolejność od góry

1. **Pasek górny:** przełącznik aut (3 chipy, np. „Octavia” / „Yaris Kasi” / „Golf”) + **przycisk SOS** po prawej. Zmiana auta przelicza cały ekran (płynne przejście treści – crossfade; „przewijanie” liczb tylko z bufora).
2. **Nagłówek auta:** marka/model/rok; duża liczba – **prognozowany przebieg** („~ 128 400 km”); pod nią „odczyt sprzed 112 dni: 124 900 km” + akcja **„Zaktualizuj”** (to samo okno wpisania przebiegu co w pustym stanie).
3. **Linia statusu:** odpowiedź na pytanie kierowcy w 1 sekundę – „1 sprawa wymaga uwagi” / „2 terminy w tym miesiącu” / „Wszystko w porządku”.
4. **Karty asystenta (swipe)** – sekcja 6.
5. **Nadchodzące:** 3–4 pozycje wg pilności, z paskiem postępu („co pierwsze: km albo data”).
   - **Bez duplikatów:** pozycja, która jest na karcie asystenta, nie pojawia się na liście.
   - Pozycja z częściami (np. olej) ma dyskretną akcję **„Części”** → „Gdzie kupić” (P1).
6. **Przycisk drawera** u dołu: „Wskazówka dnia”.

## 6. Karty asystenta (AI na ekranie głównym)

- **Bez czatu na ekranie głównym** – kierowca chce wiedzieć, czy coś wymaga działania, a nie rozmawiać.
- **Kolejka priorytetów** z danych auta:
  1. 🔴 Po terminie – „Wymiana oleju przekroczona o ~900 km”.
  2. 🟠 Anomalia – „Spalanie wzrosło o 15% w 2 mies.” + podpowiedzi **zależne od napędu**:
     - diesel: ciśnienie w oponach, filtr powietrza, wtryskiwacze, częste krótkie trasy (DPF),
     - benzyna: ciśnienie w oponach, świece zapłonowe, filtr powietrza,
     - hybryda: ciśnienie w oponach, styl jazdy zimą, akumulator 12 V.
  3. 🟡 Zbliża się termin – „OC kończy się za 18 dni”.
  4. 🟢 Spokój – „Wszystko w porządku. Następna rzecz: przegląd za ~2 mies.” (zawsze najbliższy Termin, także odłożony).
  5. ⚪ Onboarding (pusty stan) – sekcja 7.
- **Wiele kart:** swipe w poziomie, wystający brzeg następnej karty + licznik „1 z 3”. Swipe służy tylko do przeglądania, akcje są przyciskami. Przy zmianie auta karuzela wraca do karty 1.
- **Akcje:** „Przypomnij za 7 dni” / „Zrobione” → karta odjeżdża, licznik i linia statusu się aktualizują, pojawia się snackbar **„Cofnij”** (P1). Alarmu po terminie nie da się zamknąć na stałe – tylko odłożyć.
  - **„Zrobione”** (tylko Termin) zapisuje ostatnie wykonanie = dziś / prognozowany przebieg; Termin przelicza się (ta sama funkcja co przy wpisaniu przebiegu) i wraca do Nadchodzących jako *daleko*. „Cofnij” przywraca poprzednie ostatnie wykonanie.
  - **„Przypomnij za 7 dni”** (Odłożenie) ukrywa kartę na 7 dni; Termin trafia do Nadchodzących z dopiskiem „odłożone” i nie liczy się w linii statusu.
  - **Anomalia** ma tylko „Przypomnij za 7 dni” i „Pokaż wykres” – bez „Zrobione”.

### Reguły (słownik: `GLOSSARY.md`)

- **Stan Terminu:** *po terminie* / *zbliża się* (≤30 dni lub ≤1000 km, co pierwsze) / *daleko*. Karta tylko dla *po terminie* i *zbliża się*; reszta w Nadchodzących.
- **Prognozowany przebieg:** średnia km/dzień z dwóch ostatnich odczytów, ekstrapolowana do dziś, zaokrąglona do 100, z „~”. Przy jednym odczycie – sam odczyt, bez „~”. Stany Terminów liczone od prognozy.
- **Linia statusu** opisuje tylko najwyższy poziom wśród kart (odłożone się nie liczą):
  - jest Termin *po terminie* → „1 sprawa wymaga uwagi” / „2 sprawy wymagają uwagi” (liczy tylko te),
  - inaczej *zbliża się* → „1 termin w ciągu miesiąca” / „2 terminy w ciągu miesiąca”,
  - inaczej tylko Anomalia → „Asystent zauważył zmianę w spalaniu”,
  - inaczej → „Wszystko w porządku”.
  - Odmiana liczebników (1 sprawa / 2 sprawy / 5 spraw) – mała funkcja `plural`.
- **Stan aut** (Odłożenia, Zrobione, wpisane przebiegi) – osobny dla każdego auta, w pamięci; zmiana auta go zachowuje, restart zeruje.
- **„Dlaczego?”** – podstawa wniosku („na podstawie 6 ostatnich tankowań”). Etykieta „Asystent” zamiast „AI”.
- **„Pokaż wykres”** na karcie anomalii → otwiera drawer od razu z wykresem spalania. Spina kartę, dane i drawer w jedną historię.
- **Uczciwość (README i opis decyzji):** w demo wnioski liczą lokalne reguły + szablony tekstów, bez LLM. W produkcji: reguły wykrywają, LLM wyjaśnia na zanonimizowanych danych – AI nie „wymyśla” alarmów.

## 7. Pusty stan i wpisanie przebiegu

Test koncepcji: **ekran ma być użyteczny także dla auta, o którym nic nie wiemy.** Pokazuje go trzecie auto z danych: VW Golf VIII 1.5 TSI 2022, „dodane dziś”, bez przebiegu i historii.

| Sekcja | Stan z danymi | Stan pusty |
|---|---|---|
| Nagłówek | prognozowany przebieg + ostatni odczyt | marka/model/wersja + **„Podaj aktualny przebieg”** w miejscu liczby |
| Linia statusu | liczba spraw | „Uzupełnij 2 rzeczy, a zacznę pilnować terminów” |
| Karty asystenta | alarmy, anomalie, terminy | karty onboardingowe: „Podaj przebieg, a policzę terminy”, „Dodaj polisę – przypomnę o OC” |
| Nadchodzące | lista z paskami postępu | domyślny harmonogram dla napędu, „szacunkowo”, bez pasków |
| Drawer – wskazówka | dopasowana do auta | dopasowana do napędu (działa od razu) |
| Drawer – wykres | dane | „Za mało danych – dodaj 2 tankowania, a pokażę spalanie” |
| SOS | bez zmian | bez zmian |

Zasada: pusty stan mówi, **co zyskasz**, a nie tylko „brak danych”.

**Wpisanie przebiegu (P1):** karta „Podaj przebieg” → okno z polem liczbowym → liczba w nagłówku animuje się do wartości, „Nadchodzące” przeliczają się z interwałów, karta onboardingowa znika, linia statusu się zmienia (success haptic). Najmocniejszy dowód „logiki zależnej od danych”. To samo okno obsługuje „Zaktualizuj” w nagłówku.

**Po wpisaniu przebiegu (auto C):** nagłówek pokazuje sam odczyt (bez „~” – jeden odczyt to za mało na prognozę). Terminy bez znanego ostatniego wykonania są **szacunkowe**: w Nadchodzących z etykietą „szacunkowo”, **nigdy** jako karta czerwona ani żółta – asystent nie wymyśla alarmów z założeń. Zostaje jedna karta onboardingowa „Dodaj polisę – przypomnę o OC”, linia statusu: „Uzupełnij 1 rzecz, a zacznę pilnować terminów”.

Okno (pole liczbowe, walidacja, przycisk) buduje agent A2 we własnym folderze; funkcję zmieniającą stan auta i animację nagłówka robi główna sesja.

## 8. Dodawanie auta – tylko README („Co dalej”)

Świadomie wycięte z realizacji; pusty stan pokazuje trzecie auto z danych. Opis do README:

- Wejście: chip „+” w przełączniku aut.
- Trzy ścieżki: **formularz** (marka → model → wersja z katalogu), **VIN** (w demo walidacja tylko długości 17 znaków, potem wybór wersji z listy), **skan QR z dowodu** (w demo okno „Symulacja skanu QR”).
- Ekran potwierdzenia: nazwa własna, „Ustaw jako główne”, bez przebiegu → nowe auto trafia na ekran główny w pustym stanie (ten sam stan, który pokazuje auto C).
- Przykładowy katalog (rocznik 2022): VW Golf VIII (1.5 TSI / 2.0 TDI), Kia Sportage V (1.6 T-GDI / 1.6 HEV), Toyota Corolla XII (1.8 Hybrid / 2.0 Hybrid).

## 9. Części i „Gdzie kupić” (P1)

**Założenie:** sklep Autofixer to osobna usługa. CarWise nie jest jego mobilną wersją – pokazuje go jako **jedną z opcji**. Wartość dla kierowcy: asystent wie, **jakie części pasują do auta i kiedy będą potrzebne**; gdzie kupi – to jego wybór.

- **Zakładka Serwis:** najczęściej kupowane części dla wybranego auta, z kontekstem z danych („Wymiana po terminie”, „Przed zimą”); powiązane z „Nadchodzącymi” na górze.
- **Arkusz „Gdzie kupić”** (wspólny komponent – jeden właściciel: agent A1), otwierany z listy części i z akcji „Części” na ekranie głównym:
  - nagłówek: część + „pasuje do: Octavia 2.0 TDI 2019”,
  - 3 równorzędne opcje: **Autofixer**, **Inne sklepy internetowe**, **Twój warsztat**,
  - tapnięcie → link zewnętrzny albo komunikat „Otworzy się w przeglądarce”; bez koszyka i cen.
- Autofixer może być pierwszy na liście, ale **bez wyróżnienia graficznego**.
- Na ekranie głównym **żadnych banerów ani reklam sklepu**.

## 10. Sytuacje krytyczne (P1)

Założenie: **użytkownik jest w stresie** → minimum decyzji, duże cele dotyku, krótkie zdania, wysoki kontrast.

- Wejście: przycisk SOS na ekranie głównym → modal.
- **Jeden scenariusz: wypadek lub kolizja.** Pozostałe (potrącenie zwierzęcia, guma) – README.
- Na górze stały, duży przycisk **„Zadzwoń 112”**.
- Checklista do odhaczania:
  1. Włącz światła awaryjne, załóż kamizelkę.
  2. Ustaw trójkąt ostrzegawczy.
  3. Sprawdź, czy ktoś jest ranny – jeśli tak, dzwoń 112.
  4. Zrób zdjęcia: pojazdy, tablice, miejsce zdarzenia.
  5. Spisz dane drugiego kierowcy i jego polisy.
  6. Wypełnij oświadczenie sprawcy lub wezwij policję.
  7. Zadzwoń do assistance – numer z Twojej polisy.
- Odhaczenie punktu: przekreślenie + success haptic. Bez zapisu stanu.
- Jeśli A1 nie skończy: przycisk SOS otwiera sam ekran z „Zadzwoń 112” i numerem assistance – **martwy przycisk SOS jest gorszy niż jego brak.**

## 11. Drawer

- Otwierany przyciskiem „Wskazówka dnia” lub z karty anomalii („Pokaż wykres”); od dołu, sprężyście; zamykany gestem w dół lub tapnięciem w tło.
- **Zawartość (kaskadowe pojawianie się):**
  1. **Wskazówka dnia** – losowa, nigdy ta sama dwa razy z rzędu, dopasowana do napędu.
  2. **Obraz** – jedna z dwóch ilustracji (sekcja 14).
  3. **„Twoje auto w liczbach”** – na zmianę 2 wykresy (przy kolejnym otwarciu drugi):
     - **spalanie** – linia z 6 mies. z zaznaczonym wzrostem (domyślny przy „Pokaż wykres”),
     - **do następnego serwisu** – pierścień: ile km zostało.
- Wykresy to czyste komponenty prezentacyjne (dane przez propsy) – buduje je agent A1; główna sesja robi drawer, animacje i losowanie.
- Auto bez danych: pusty stan wykresu (sekcja 7).
- Plan awaryjny: jeśli gotowy komponent bottom sheet nie zadziała w 5-minutowym teście w setupie – własny drawer na animacjach i gestach.

## 12. Ruch i haptyka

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
| Odhaczenie punktu SOS | przekreślenie, punkt przygasa | success |
| Wybór opcji w „Gdzie kupić” | podświetlenie wiersza | selection |
| Stan alarmowy | delikatny puls kropki statusu | **brak** |

Zasada: haptyka tylko jako odpowiedź na akcję użytkownika. Emulator nie oddaje wibracji – w README tabela momentów haptyki; jeśli to możliwe, sprawdzenie na telefonie przez Expo Go.

## 13. Dane (lokalny JSON)

Typy i dane przygotowuje **agent A0 w jednym kroku** – jedno źródło prawdy, bez rozjazdu między typami a JSON-em.

- **Auto A – główne:** Škoda Octavia 2.0 TDI 2019, ~128 tys. km. Olej po terminie o ~900 km wg prognozy (🔴), spalanie +15% (🟠), **płyn hamulcowy za ~3 tygodnie (🟡)** → dokładnie 3 karty („1 z 3”). Przegląd za ~2 mies. jest *daleko* → Nadchodzące. Odczyty przebiegu dobrać tak, żeby prognoza dała ~128 400 km, a ostatni odczyt był sprzed 112 dni (124 900 km).
- **Auto B – partnera/partnerki:** Toyota Yaris Hybrid, ~60 tys. km. OC za 18 dni (🟡) jako jedyna karta; pozostałe Terminy *daleko* → po odłożeniu OC: „Wszystko w porządku. Następna rzecz: OC za 18 dni”.
- **Auto C – „dodane dziś”:** VW Golf VIII 1.5 TSI 2022, bez przebiegu i historii → pusty stan.

Dla aut A i B: odczyty przebiegu, harmonogram serwisowy (interwał km/miesiące + ostatnie wykonanie), tankowania (6+ mies.), polisa (zakres, ważność, numer assistance).

Dodatkowo:
- domyślne harmonogramy serwisowe wg napędu (dla pustego stanu),
- wskazówki dnia: ~15 tekstów z kategorią i typem napędu,
- podpowiedzi przy anomalii spalania wg napędu (sekcja 6),
- części: lista najczęściej kupowanych dla aut + 3 opcje zakupowe,
- rozmowy z asystentem: 3 wątki („Dziwny dźwięk w silniku przy zimnym starcie”, „Kontrolka ciśnienia w oponach”, „Czy wymienić rozrząd razem z pompą wody?”), jeden pełny,
- checklista SOS dla kolizji.

## 14. Wygląd

- **Motyw ciemny:** tło grafitowe (nie czysta czerń), karty o ton jaśniejsze, jeden akcent (turkus).
- **Statusy:** czerwony / pomarańczowy / żółty / zielony – tylko dla stanów.
- **SOS:** stonowana czerwień na ekranie głównym, pełny kontrast w ekranie SOS.
- **Typografia:** jedna rodzina, liczba przebiegu jako „bohater” ekranu.
- **Obrazy: tylko dwa**, w jednym stylu (niespójne grafiki AI psują wrażenie). Nagłówek auta bez zdjęć – typografia i liczba wystarczą.
- **Język UI:** polski. **Branding:** „CarWise”, znak tekstowy.
- Zasady UI (tokeny, komponenty, ton tekstów) zapisujemy w pliku przed startem – to wzorzec dla agentów.

## 15. Plan 2 godzin

### Przed startem zegara (warunek konieczny)
- [ ] Dwa obrazy wygenerowane (`Docs/ImagePrompts.md`).
- [ ] Plik z zasadami UI (kolory, odstępy, typografia, komponenty, ton tekstów).
- [ ] Gotowe prompty dla agentów A0–A2.
- [ ] **Rozgrzewka środowiska** (bez kodu projektu): próbne `create-expo-app` w folderze tymczasowym, żeby pobrać pakiety do cache npm i sprawdzić, że Expo Go łączy się z emulatorem. Folder potem usuwamy.
- [ ] Emulator Androida uruchomiony, Expo Go zainstalowane, w opcjach dewelopera włączone „Pokazuj dotknięcia” (do nagrania).

### Skąd 20 minut zapasu

| Zmiana | Oszczędność (główna sesja) |
|---|---|
| Dodawanie auta (A3) tylko w README – bez przeglądu i funkcji w stanie | ~7 min |
| Bez słupków kosztów w drawerze | ~5 min |
| Typy + dane w A0 – główna sesja nie definiuje modelu danych | ~5 min |
| Wykresy (linia, pierścień) jako komponenty od A1 | ~10 min |
| Okno wpisania przebiegu od A2 | ~8 min |
| Pełny szkic README od A0 (uruchomienie, założenia, tabela haptyki, „Co dalej”) | ~5 min |
| Crossfade zamiast „przewijania” liczb przy zmianie auta | ~5 min |
| Bez ikony aplikacji i splasha | ~5 min |
| Rozgrzewka środowiska przed zegarem | ~5 min |
| Zamrożenie pracy agentów o 1:10 zamiast 1:25 – integracja wcześniej | ~5 min |

Bufor jest **realny tylko wtedy, gdy nie wydajemy go na dodatki** – służy na nieprzewidziane problemy (emulator, wersje bibliotek, przeciągnięty ekran główny). Jeśli o 1:45 bufor jest nietknięty, można z niego wziąć „przewijanie” liczb.

### Harmonogram z punktami kontrolnymi

| Czas | Główna sesja | Agenci |
|---|---|---|
| 0:00–0:15 | Utworzenie projektu, biblioteki, motyw (tokeny z pliku zasad UI), **szablon tras z pustymi ekranami**, 5-min test bottom sheet, `git init` + commit | **A0** (od ~0:03): typy + dane JSON + szkic README |
| **CP 0:15** | Aplikacja z zakładkami działa w emulatorze, A0 skończył → commit. Jeśli nie – bez gotowego bottom sheet, cel: działający start. | start **A1** i **A2** |
| 0:15–0:50 | Ekran główny: stan aut, nagłówek, linia statusu, karty (swipe, akcje, „Dlaczego?”), Nadchodzące, SOS, pusty stan | A1: SOS, „Gdzie kupić”, wykresy; A2: Serwis, Asystent, Dokumenty, okno przebiegu |
| **CP 0:50** | Jeśli pusty stan nie działa – upraszczamy go do kart onboardingowych. | |
| 0:50–1:10 | Drawer: animacje, gest, wskazówka, obraz, podpięcie wykresów od A1, „Pokaż wykres” | A1, A2 kończą |
| **1:10 – zamrożenie pracy agentów** | | |
| 1:10–1:25 | Integracja (tylko to, co przechodzi `tsc` i wygląda spójnie), podpięcie okna przebiegu, „Cofnij”, haptyka | |
| **1:25–1:45 – BUFOR (20 min)** | Na nieprzewidziane problemy. Jeśli niewykorzystany: szlif ścieżki z nagrania. | |
| **1:45 – code freeze (najpóźniej)** | commit + push | |
| 1:45–1:52 | Nagranie (jedna próba + nagranie) | |
| 1:52–2:00 | README (uzupełnienie szkicu A0), opis decyzji, `/export` + maskowanie ścieżek | |

**Kolejność cięcia**, gdy bufor się skończy: Dokumenty → Asystent → wpisanie przebiegu → „Cofnij” → pierścień w drawerze (zostaje sam wykres spalania). Nigdy: szlif ekranu głównego i drawera.

## 16. Praca z agentami

### Podział

| Agent | Start | Zakres | Pliki |
|---|---|---|---|
| **A0** | ~0:03 | **Typy + dane JSON** (jedno źródło prawdy) + pełny szkic README | `src/types/`, `src/data/`, `README.md` |
| **A1** | ~0:15 | Ekran SOS (kolizja), wspólny arkusz „Gdzie kupić”, **wykresy** (linia spalania, pierścień do serwisu) | `src/features/sos/`, `src/components/parts-sheet/`, `src/components/charts/` |
| **A2** | ~0:15 | Zakładki Serwis (części), Asystent, Dokumenty + **okno wpisania przebiegu** | `src/features/service/`, `src/features/assistant/`, `src/features/documents/`, `src/features/mileage/` |

Po A0 typy i dane są **tylko do odczytu** dla wszystkich (także głównej sesji) – zmianę zgłasza się i wprowadza w jednym miejscu, żeby uniknąć rozjazdu.

Wszyscy agenci są uruchamiani **z głównej sesji Claude Code** – dzięki temu eksport sesji zawiera prompty do agentów i ich raporty. Podział pracy opisujemy w README.

### Szablon tras – jak unikamy konfliktów (P0)

Przygotowujemy go w setupie:
- Główna sesja tworzy **wszystkie trasy Expo Router od razu** (zakładki, modal SOS, „Gdzie kupić”, okno przebiegu) jako cienkie pliki, które tylko importują ekran z folderu `src/features/…`.
- Każdy ekran w `src/features/…` startuje jako prosty placeholder.
- Agent pracuje **wyłącznie w swoim folderze** i nie dotyka tras, układu zakładek, motywu, typów ani danych – potrzebne zmiany zgłasza w raporcie.
- Ryzyko: plik z błędem składni u agenta wyświetla czerwony ekran błędu całej aplikacji. Zabezpieczenie: agent buduje ekran w nowym pliku i dopiero na końcu, po `tsc`, podmienia eksport placeholdera.
- Wyłączenie zakładki przy cięciu to jedna zmiana w układzie zakładek – robi ją główna sesja.

### Pozostałe zabezpieczenia

- Wszystkie biblioteki instalujemy w setupie (tylko kompatybilne z Expo Go, wykresy na SVG); agentom nie wolno instalować.
- Wzorzec stylu: plik z zasadami UI i tokeny motywu – nie trzeba czekać na ekran główny.
- Commit przed startem agentów – łatwe cofnięcie zmian.
- Agent nie widzi emulatora – wygląd sprawdza człowiek przy integracji.

### Każdy prompt do agenta zawiera

- cel ekranu w jednym zdaniu i odnośnik do sekcji tego planu,
- listę plików, które wolno mu tworzyć i zmieniać,
- zakaz instalowania bibliotek i zmian w plikach wspólnych,
- źródło danych i wzorzec stylu,
- definicję „gotowe”: przechodzi `tsc`, używa tokenów motywu, ma stan pusty, jeśli dotyczy,
- termin: zamrożenie pracy o 1:10,
- format raportu: co zrobił, czego nie zrobił, jakich zmian we wspólnych plikach potrzebuje.

## 17. Nagranie 30–60 s – scenariusz (~50 s)

1. Auto A: linia statusu „1 sprawa wymaga uwagi”, karta czerwona, „1 z 3”, wystający brzeg następnej karty.
2. Swipe do anomalii → „Dlaczego?” → „Pokaż wykres” → drawer: wskazówka, obraz, linia spalania (sprężyna, kaskada).
3. Zamknięcie gestem, ponowne otwarcie przyciskiem → inna wskazówka i inny wykres.
4. Powrót do karty oleju → „Przypomnij za 7 dni” → karta odjeżdża, licznik „1 z 2”, linia statusu zmienia się na „1 termin w ciągu miesiąca”, olej w Nadchodzących jako „odłożone”. (Odłożenie anomalii zmieniłoby tylko licznik, nie linię statusu.)
5. Auto B: ekran płynnie się podmienia, karta OC → odłożenie → zielone „Wszystko w porządku. Następna rzecz: OC za 18 dni”.
6. Auto C (pusty stan): karty onboardingowe → wpisanie przebiegu → Nadchodzące wypełniają się jako „szacunkowo”, zostaje karta „Dodaj polisę”, linia statusu: „Uzupełnij 1 rzecz…”.
7. (opcjonalnie, ~5 s) SOS → odhaczenie punktu.

Jedna historia: **„asystent mówi, co dziś ważne, a gdy nic nie wie, prowadzi do danych”.**

## 18. Założenia do README (szkic)

- Użytkownik: prywatny właściciel 1–3 aut w rodzinie, nie flota.
- Produkt niezależny od sklepu. Autofixer to osobna usługa, pokazana jako jedna z opcji w „Gdzie kupić” – bez integracji, koszyka i cen. Na ekranie głównym nie ma reklam, jest tylko kontekstowa akcja „Części”.
- Źródło danych: docelowo ręczne wpisy + VIN/QR z dowodu, potem paragony (OCR) i OBD-II (BLE); w demo lokalny JSON, zmiany tylko w pamięci sesji.
- AI: w demo reguły + szablony tekstów, bez LLM. Docelowo reguły wykrywają, LLM wyjaśnia; dane osobowe (PESEL, VIN, telefon) usuwane przed wysłaniem do LLM.
- Świadomie wycięte (lepiej mniej, a dopracowane) – lista z P3 z krótkim uzasadnieniem; pełna wizja w `Docs/InitialPlanRaw.md`.
- Haptyka: tabela momentów (emulator jej nie oddaje).
- Dodawanie auta: opisane, nie zbudowane (sekcja 8 planu).
- Workflow: fundament i ekran główny w głównej sesji Claude Code, typy i dane od jednego agenta, zakładki równolegle przez agentów uruchamianych z tej sesji, plan zrecenzowany przez dwóch agentów (tech lead, product owner), integracja i ocena wizualna ręcznie.
- Testowane na emulatorze Androida (Windows), Expo Go.

## 19. Szkic opisu decyzji (3–5 zdań)

> Ekran główny odpowiada na jedno pytanie kierowcy: „czy z moim autem jest coś, czym muszę się zająć?” – linia statusu mówi to w sekundę, a karty asystenta pokazują sprawy od alarmu po „wszystko OK”. AI nie jest tu czatem, tylko proaktywnym filtrem: w demo wnioski liczą jawne reguły, a docelowo model językowy tłumaczyłby je ludzkim językiem – dzięki temu asystent nie wymyśla alarmów. Gdy aplikacja nic o aucie nie wie, ekran nie jest pusty, tylko prowadzi do pierwszych danych i pokazuje, co kierowca zyska. Przycisk SOS jest zawsze w tym samym miejscu, bo w stresie liczy się najkrótsza ścieżka. Części można kupić w wybranym sklepie, w tym w Autofixer, ale ekran główny nie jest witryną sklepu.

## 20. Do zrobienia – część techniczna (przed sesją kodującą)

Koncept jest zamknięty. Kolejny krok to przygotowanie techniczne:

- [ ] **Plik z zasadami UI**: tokeny motywu (kolory, odstępy, promienie, typografia), kolory statusów, podstawowe komponenty (karta, chip, przycisk, wiersz listy), ton i długość tekstów w UI. Wzorzec dla głównej sesji i agentów.
- [ ] **Prompty dla agentów A0–A2** według listy „Każdy prompt do agenta zawiera” (sekcja 16): zakres, dozwolone pliki, źródło danych, definicja „gotowe”, termin 1:10, format raportu.
- [ ] **Decyzje techniczne do potwierdzenia na starcie**: wersja Expo SDK, biblioteki zgodne z Expo Go (animacje, gesty, bottom sheet, SVG, haptyka), struktura folderów (`src/app/`, `src/features/`, `src/components/`, `src/types/`, `src/data/`), sposób trzymania stanu aut.
- [ ] **Dwa obrazy** z `Docs/ImagePrompts.md`.
- [ ] **Rozgrzewka środowiska**: emulator Androida, Expo Go, próbne `create-expo-app` w folderze tymczasowym (do usunięcia), „Pokazuj dotknięcia” włączone.
- [ ] **Repozytorium na GitHubie** gotowe do pierwszego pusha.
