# 14: „Gdzie kupić” i akcja „Części” (P1)

**What to build:** Przy Terminie z częściami (olej) kierowca widzi dyskretną akcję „Części”, która otwiera arkusz z trzema równorzędnymi opcjami zakupu dopasowanymi do auta. Arkusz – agent A1; akcja na ekranie głównym – główna sesja.

**Blocked by:** 03, 04, 05

**Status:** ready-for-agent

## Prompt – część A1 (arkusz)

Jesteś agentem A1 w projekcie CarWise. Zbuduj wspólny arkusz „Gdzie kupić” według `Docs/InitialPlan.md` sekcja 9. Styl: `Docs/UI.md`. Dane: części i opcje zakupu z `src/data/`.

**Wolno ci tworzyć i zmieniać tylko:** `src/features/parts/` (i `src/components/parts-sheet/`, jeśli wydzielasz komponent). Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego. Buduj w nowym pliku, po `npx tsc --noEmit` podmień eksport placeholdera.

- Wejście: identyfikator części + auto (parametry trasy – opisz kontrakt w raporcie).
- Nagłówek: nazwa części + „pasuje do: Octavia 2.0 TDI 2019”.
- 3 równorzędne opcje: Autofixer, Inne sklepy internetowe, Twój warsztat. Autofixer może być pierwszy, **bez wyróżnienia graficznego**. Bez koszyka i cen.
- Tapnięcie: podświetlenie wiersza + selection haptic → `Linking.openURL`, z podpisem „Otworzy się w przeglądarce”.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, kontrakt wejścia, potrzebne zmiany w plikach wspólnych.

## Prompt – część główna

Dodaj dyskretną akcję „Części” do pozycji Nadchodzących (i karty), których Termin ma powiązane części; otwiera arkusz z kontraktem z raportu A1. Na ekranie głównym żadnych banerów sklepu.

- [ ] Olej auta A → „Części” → arkusz z 3 równorzędnymi opcjami
- [ ] Tapnięcie opcji otwiera przeglądarkę
- [ ] `npx tsc --noEmit`; commit
