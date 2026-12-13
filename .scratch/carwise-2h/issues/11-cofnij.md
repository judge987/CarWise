# 11: „Cofnij” po akcji na karcie (P1)

**What to build:** Po Odłożeniu lub Zrobione kierowca może jednym tapnięciem cofnąć akcję – karta wraca na miejsce. Główna sesja.

**Blocked by:** 06

**Status:** ready-for-agent

## Prompt

Dodaj snackbar „Cofnij” według `Docs/InitialPlan.md` sekcje 6 i 12.

- Po Odłożeniu / Zrobione: snackbar u dołu (~4 s) z opisem („Odłożono: wymiana oleju”) i akcją „Cofnij”.
- „Cofnij” przywraca poprzedni stan auta (w tym ostatnie wykonanie Terminu po Zrobione); karta wraca na swoje miejsce w karuzeli, light impact; licznik i linia statusu wracają.
- Nowa akcja zastępuje poprzedni snackbar. Zmiana auta chowa snackbar.

- [ ] Odłożenie oleju → „Cofnij” → stan identyczny jak przed akcją
- [ ] Zrobione → „Cofnij” → olej znowu po terminie
- [ ] `npx tsc --noEmit`; commit
