# 12: Wpisanie przebiegu (P1)

**What to build:** Kierowca wpisuje przebieg, a ekran się wypełnia: liczba w nagłówku animuje się do wartości, Nadchodzące się przeliczają, karta onboardingowa znika. Najmocniejszy dowód logiki zależnej od danych. Okno – agent A2; podpięcie – główna sesja.

**Blocked by:** 07 (podpięcie). Część A2 (okno) może startować po 03 i 04.

**Status:** ready-for-agent

## Prompt – część A2 (okno)

Jesteś agentem A2 w projekcie CarWise. Zbuduj okno wpisania przebiegu według `Docs/InitialPlan.md` sekcja 7. Styl: `Docs/UI.md`. Słownik: `GLOSSARY.md` (Odczyt przebiegu).

**Wolno ci tworzyć i zmieniać tylko:** `src/features/mileage/`. Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego. Buduj ekran w nowym pliku i dopiero na końcu, po `npx tsc --noEmit`, podmień eksport placeholdera.

- Pole liczbowe (klawiatura numeryczna, separator tysięcy przy wyświetlaniu), nazwa auta w nagłówku okna, przycisk „Zapisz”.
- Walidacja: liczba całkowita 0–999 999; nie mniejsza niż ostatni Odczyt (gdy jest) – komunikat po polsku pod polem.
- Okno nie zmienia stanu aplikacji samo: przyjmuje props/parametry (auto, ostatni Odczyt) i zwraca wpisaną wartość callbackiem albo parametrem trasy – opisz kontrakt w raporcie.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, kontrakt wejścia/wyjścia, potrzebne zmiany w plikach wspólnych.

## Prompt – część główna (podpięcie, po 1:10)

Podepnij okno z `src/features/mileage/` (kontrakt z raportu A2) do karty „Podaj przebieg” i akcji „Zaktualizuj” w nagłówku. Zapis dodaje Odczyt przebiegu do stanu auta; liczba w nagłówku animuje się do wartości, Nadchodzące przeliczają się, success haptic. Auto C po wpisaniu zachowuje się jak w sekcji 7 („Po wpisaniu przebiegu”).

- [ ] Auto C: wpisanie przebiegu → nagłówek z odczytem bez „~”, Nadchodzące „szacunkowo”, zostaje karta „Dodaj polisę”, linia „Uzupełnij 1 rzecz…”
- [ ] Auto A: „Zaktualizuj” z wyższym przebiegiem → nowa prognoza, stany Terminów przeliczone
- [ ] Walidacja odrzuca wartość mniejszą niż ostatni Odczyt
- [ ] `npx tsc --noEmit`; commit
