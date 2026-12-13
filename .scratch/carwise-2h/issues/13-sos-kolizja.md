# 13: SOS – kolizja (P1, agent A1)

**What to build:** Przycisk SOS otwiera ekran dla kierowcy w stresie: duże „Zadzwoń 112” i checklista po kolizji do odhaczania. Agent A1.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Jesteś agentem A1 w projekcie CarWise. Zbuduj ekran SOS według `Docs/InitialPlan.md` sekcja 10. Styl: `Docs/UI.md` (pełny kontrast SOS). Dane: checklista i numer assistance z polisy wybranego auta z `src/data/`.

**Wolno ci tworzyć i zmieniać tylko:** `src/features/sos/`. Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego. Buduj ekran w nowym pliku i dopiero na końcu, po `npx tsc --noEmit`, podmień eksport placeholdera.

- Na górze stały, duży przycisk „Zadzwoń 112” (`Linking` → `tel:112`).
- Tytuł „Wypadek lub kolizja”, checklista 7 punktów; odhaczenie: przekreślenie, punkt przygasa, success haptic. Bez zapisu stanu.
- Punkt 7: „Zadzwoń do assistance” z numerem z polisy; gdy auto nie ma polisy (auto C) – sam tekst bez numeru.
- Minimum decyzji, duże cele dotyku (≥ 56 dp), krótkie zdania.
- **Najpierw** zrób wersję minimalną (112 + assistance) i podmień placeholder; dopiero potem checklista – martwy przycisk SOS jest gorszy niż jego brak.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, potrzebne zmiany w plikach wspólnych (np. jak przekazać wybrane auto do modala).

- [ ] Przycisk SOS na ekranie głównym otwiera działający ekran (co najmniej 112 + assistance)
- [ ] Checklista z odhaczaniem i haptyką
- [ ] Tylko `src/features/sos/`; `npx tsc --noEmit` przechodzi
