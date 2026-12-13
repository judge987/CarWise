# 08: Drawer „Wskazówka dnia”

**What to build:** Przycisk na dole ekranu głównego wysuwa sprężysty drawer z losową wskazówką, obrazem i miejscem na wykres; zamyka się gestem. To główny element oceny – ma być dopracowany. Główna sesja.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Zbuduj drawer według `Docs/InitialPlan.md` sekcja 11 i tabeli ruchu w sekcji 12. Styl: `Docs/UI.md`. Komponent: `@gorhom/bottom-sheet`, albo własny na reanimated + gesture-handler, jeśli test w 03 nie przeszedł.

- Otwarcie przyciskiem „Wskazówka dnia”: sprężyna, medium impact, kaskadowe pojawianie się elementów.
- Zamknięcie gestem w dół (podąża za palcem, sprężyna, light impact) lub tapnięciem w tło.
- **Wskazówka:** losowa przy każdym otwarciu, nigdy ta sama dwa razy z rzędu, dopasowana do napędu wybranego auta (auto C też – po napędzie).
- **Obraz:** jeden z dwóch z `assets/images/`.
- **Miejsce na wykres** „Twoje auto w liczbach”: na razie placeholder o docelowej wysokości (wykresy w 09, podpięcie w 10).
- API otwierania z zewnątrz z parametrem (np. „otwórz z wykresem spalania”) – użyje go 10.

- [ ] Otwarcie i zamknięcie płynne w emulatorze, kaskada widoczna
- [ ] Dwa kolejne otwarcia nigdy nie dają tej samej wskazówki
- [ ] Haptyka: otwarcie medium, zamknięcie gestem light
- [ ] `npx tsc --noEmit`; commit
