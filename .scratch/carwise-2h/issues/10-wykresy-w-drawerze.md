# 10: Wykresy w drawerze i „Pokaż wykres”

**What to build:** Drawer pokazuje „Twoje auto w liczbach” z wykresami zmieniającymi się przy kolejnych otwarciach, a karta Anomalii otwiera go od razu z wykresem spalania – karta, dane i drawer tworzą jedną historię. Główna sesja.

**Blocked by:** 06, 08, 09

**Status:** ready-for-agent

## Prompt

Podepnij wykresy z `src/components/charts/` (raport A1) do drawera według `Docs/InitialPlan.md` sekcje 6 i 11.

- Dane dla wykresów licz w logice ekranu (spalanie z tankowań wybranego auta; km do najbliższego Terminu serwisowego od prognozowanego przebiegu) i przekazuj propsami.
- Przy kolejnych otwarciach na zmianę: spalanie ↔ pierścień.
- Przycisk „Pokaż wykres” na karcie Anomalii → drawer otwiera się od razu z wykresem spalania.
- Auto C → stan „za mało danych”.

- [ ] Otwarcie przyciskiem dwa razy → dwa różne wykresy
- [ ] „Pokaż wykres” z karty spalania auta A → drawer z linią spalania i zaznaczonym wzrostem
- [ ] Auto C → pusty stan wykresu
- [ ] `npx tsc --noEmit`; commit
