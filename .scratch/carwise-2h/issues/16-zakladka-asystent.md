# 16: Zakładka Asystent (P1, agent A2)

**What to build:** Historia rozmów z asystentem i jedna otwarta rozmowa – statycznie, z danych. Agent A2.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Jesteś agentem A2 w projekcie CarWise. Zbuduj zakładkę Asystent według `Docs/InitialPlan.md` sekcje 4 i 13. Styl: `Docs/UI.md`. Dane: rozmowy z `src/data/`. Etykieta „Asystent”, nigdy „AI”.

**Wolno ci tworzyć i zmieniać tylko:** `src/features/assistant/`. Nie instaluj bibliotek. Nie dotykaj tras, motywu, `src/types/`, `src/data/`, ekranu głównego. Buduj w nowym pliku, po `npx tsc --noEmit` podmień eksport placeholdera.

- Lista 3 wątków (tytuł, data, pierwsze zdanie); tapnięcie pełnego wątku → widok rozmowy w tym samym ekranie (bez nowych tras); pozostałe dwa – tylko podgląd.
- Widok rozmowy: dymki kierowcy i asystenta, czytelna hierarchia; pole wpisywania nieaktywne z podpisem „Pełny czat – w kolejnej wersji”.

**Gotowe:** `npx tsc --noEmit`, tokeny motywu. **Termin:** 1:10. **Raport:** co zrobiłeś, czego nie, potrzebne zmiany w plikach wspólnych.

- [ ] Lista wątków i jedna pełna rozmowa
- [ ] Tylko `src/features/assistant/`; `npx tsc --noEmit` przechodzi
