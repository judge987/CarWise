# 15: Zakładka Serwis (P1, agent A2)

**What to build:** Zakładka z najczęściej kupowanymi częściami dla wybranego auta, z kontekstem z danych; każda prowadzi do „Gdzie kupić”. Agent A2.

**Blocked by:** 14

**Status:** ready-for-agent

## Prompt

Jesteś agentem A2 w projekcie CarWise. Zbuduj zakładkę Serwis według `Docs/InitialPlan.md` sekcje 4 i 9. Styl: `Docs/UI.md`. Dane: części z `src/data/`. Słownik: `GLOSSARY.md`.

**Wolno ci tworzyć i zmieniać tylko:** `src/features/service/`. Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego ani `src/features/parts/`. Buduj w nowym pliku, po `npx tsc --noEmit` podmień eksport placeholdera.

- Lista części dla wybranego auta (jak zdobyć wybrane auto – sprawdź w kodzie ekranu Start; jeśli nie da się bez zmian wspólnych, użyj auta A i zgłoś to w raporcie).
- Każdy wiersz: nazwa, kontekst („Wymiana po terminie”, „Przed zimą”), tapnięcie → arkusz „Gdzie kupić” (kontrakt z 14).
- Auto bez danych: pusty stan mówiący, co kierowca zyska.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu, pusty stan. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, potrzebne zmiany w plikach wspólnych.

- [ ] Lista części z kontekstem; tapnięcie otwiera „Gdzie kupić”
- [ ] Pusty stan
- [ ] Tylko `src/features/service/`; `npx tsc --noEmit` przechodzi
