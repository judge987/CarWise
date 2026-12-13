# 07: Pusty stan auta C

**What to build:** Auto, o którym aplikacja nic nie wie, dostaje użyteczny ekran, który prowadzi do pierwszych danych i mówi, co kierowca zyska. Główna sesja.

**Blocked by:** 05

**Status:** ready-for-agent

## Prompt

Zbuduj pusty stan według `Docs/InitialPlan.md` sekcja 7 (tabela + „Po wpisaniu przebiegu”). Słownik: `GLOSSARY.md` (Szacunkowy termin).

- Nagłówek: marka/model/wersja + „Podaj aktualny przebieg” w miejscu liczby.
- Linia statusu: „Uzupełnij 2 rzeczy, a zacznę pilnować terminów” (liczba = brakujące: przebieg, polisa).
- Karty onboardingowe: „Podaj przebieg, a policzę terminy”, „Dodaj polisę – przypomnę o OC” (przycisk przebiegu otworzy okno z 12; polisa – tylko informacja/README).
- Nadchodzące: domyślny harmonogram dla napędu z etykietą „szacunkowo”, bez pasków postępu. Szacunkowe Terminy **nigdy** nie dają karty ani nie liczą się w linii statusu – także później, po wpisaniu przebiegu.
- Logika ma obsłużyć auto z jednym Odczytem (po 12): nagłówek z samym odczytem bez „~”, onboarding tylko „Dodaj polisę”, linia „Uzupełnij 1 rzecz…”.

- [ ] Auto C: nagłówek, linia statusu, 2 karty onboardingowe, szacunkowe Nadchodzące bez pasków
- [ ] Teksty mówią, co kierowca zyska, nie „brak danych”
- [ ] Logika (testowo, np. ręcznie podany Odczyt) daje wariant „Uzupełnij 1 rzecz” bez czerwonych/żółtych kart
- [ ] `npx tsc --noEmit`; commit
