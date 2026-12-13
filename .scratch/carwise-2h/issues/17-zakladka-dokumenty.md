# 17: Zakładka Dokumenty (P1, agent A2)

**What to build:** Karta polisy wybranego auta: zakres, ważność, assistance z przyciskiem „Zadzwoń”. Agent A2.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Jesteś agentem A2 w projekcie CarWise. Zbuduj zakładkę Dokumenty według `Docs/InitialPlan.md` sekcja 4. Styl: `Docs/UI.md`. Dane: polisa z `src/data/`. Słownik: `GLOSSARY.md`.

**Wolno ci tworzyć i zmieniać tylko:** `src/features/documents/`. Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego. Buduj w nowym pliku, po `npx tsc --noEmit` podmień eksport placeholdera.

- Karta polisy: ubezpieczyciel, zakres (OC/AC/NNW/assistance), ważność z liczbą dni do końca (kolor statusu tylko gdy *zbliża się* ≤30 dni), numer polisy.
- „Zadzwoń do assistance” → `Linking` `tel:`.
- Auto bez polisy (auto C): pusty stan „Dodaj polisę – przypomnę o OC”.
- Wybrane auto: jak w kodzie ekranu Start; jeśli to wymaga zmian wspólnych, użyj auta A i zgłoś w raporcie.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu, pusty stan. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, potrzebne zmiany w plikach wspólnych.

- [ ] Karta polisy z ważnością i „Zadzwoń”
- [ ] Pusty stan dla auta bez polisy
- [ ] Tylko `src/features/documents/`; `npx tsc --noEmit` przechodzi
