# 06: Akcje Kart asystenta

**What to build:** Kierowca może odłożyć kartę lub oznaczyć Termin jako zrobiony, a ekran przelicza się na żywo; „Dlaczego?” pokazuje podstawę wniosku. Główna sesja.

**Blocked by:** 05

**Status:** ready-for-agent

## Prompt

Dodaj akcje do Kart asystenta według `Docs/InitialPlan.md` sekcja 6 („Akcje”, „Reguły”) i tabeli ruchu w sekcji 12. Słownik: `GLOSSARY.md`.

- **„Przypomnij za 7 dni”** (Odłożenie; Termin i Anomalia): karta odjeżdża, light impact; Termin trafia do Nadchodzących z dopiskiem „odłożone” i nie liczy się w linii statusu; licznik „1 z N” i linia statusu się aktualizują.
- **„Zrobione”** (tylko Termin): ostatnie wykonanie = dziś / prognozowany przebieg, Termin przelicza się tą samą funkcją co w 05 i wraca do Nadchodzących jako *daleko*; krótki stan sukcesu, success haptic.
- Karta spokoju, gdy kolejka pusta: „Wszystko w porządku. Następna rzecz: <najbliższy Termin, także odłożony>”.
- **„Dlaczego?”**: rozwija podstawę wniosku (np. „na podstawie 6 ostatnich tankowań”, „ostatnia wymiana: 112 dni temu przy 113 000 km”).
- Stan jest osobny dla każdego auta: A → B → A zachowuje Odłożenia auta A.
- Projektuj zmiany stanu tak, żeby 11 („Cofnij”) mógł przywrócić poprzedni stan jednym wywołaniem.

- [ ] Auto A: odłożenie oleju → „1 z 2”, linia „1 termin w ciągu miesiąca”, olej w Nadchodzących jako „odłożone”
- [ ] Auto B: odłożenie OC → „Wszystko w porządku. Następna rzecz: OC za 18 dni”
- [ ] „Zrobione” na oleju → olej znika z kart, w Nadchodzących jako *daleko*
- [ ] Anomalia nie ma „Zrobione”
- [ ] Haptyka zgodnie z sekcją 12; `npx tsc --noEmit`; commit
