# 09: Wykresy (agent A1)

**What to build:** Dwa dopracowane wykresy jako czyste komponenty prezentacyjne: linia spalania z zaznaczonym wzrostem i pierścień „do następnego serwisu”. Agent A1, od ~0:15.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Jesteś agentem A1 w projekcie CarWise. Zbuduj dwa wykresy do drawera według `Docs/InitialPlan.md` sekcja 11. Styl: `Docs/UI.md` (tokeny motywu – żadnych kolorów spoza tokenów). Słownik: `GLOSSARY.md`.

**Wolno ci tworzyć i zmieniać tylko:** `src/components/charts/`. Nie instaluj bibliotek (masz `react-native-svg` i `react-native-reanimated`). Nie dotykaj tras, motywu, `src/types/`, `src/data/` ani ekranu głównego. Typy i dane czytasz, nie zmieniasz.

1. **Linia spalania:** props – punkty (miesiąc, l/100 km) z 6 miesięcy + indeks początku wzrostu; zaznaczony odcinek wzrostu kolorem statusu „anomalia”, podpisy osi minimalne, animowane rysowanie linii przy pojawieniu się.
2. **Pierścień do serwisu:** props – km pozostałe, interwał, nazwa Terminu; animowane wypełnienie, liczba w środku („3 400 km”).
3. **Stan „za mało danych”** dla obu (props puste/za krótkie): tekst „Za mało danych – dodaj 2 tankowania, a pokażę spalanie” / odpowiednik dla pierścienia.
4. Komponenty nie liczą nic z danych auta – tylko rysują to, co dostaną. Dołącz przykładowe użycie w komentarzu albo w raporcie.

**Gotowe:** `npx tsc --noEmit` przechodzi, tylko tokeny motywu, stan pusty działa. **Termin:** zamrożenie pracy agentów o 1:10. **Raport:** co zrobiłeś, czego nie, propsy obu komponentów, potrzebne zmiany w plikach wspólnych.

- [ ] Linia spalania z zaznaczonym wzrostem i animacją
- [ ] Pierścień z animowanym wypełnieniem
- [ ] Stan „za mało danych” dla obu
- [ ] Tylko `src/components/charts/`; `npx tsc --noEmit` przechodzi
