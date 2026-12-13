# 04: Typy, dane i szkic README (agent A0)

**What to build:** Jedno źródło prawdy: typy domenowe i lokalne dane JSON dla trzech aut oraz pełny szkic README. Agent A0, start ~0:03, równolegle z 03.

**Blocked by:** None formalnie – start, gdy 03 utworzy projekt (pkt 1 w 03); nie czeka na resztę 03.

**Status:** ready-for-agent

## Prompt

Jesteś agentem A0 w projekcie CarWise. Przygotuj typy, dane i szkic README. Źródła: `Docs/InitialPlan.md` sekcje 6 („Reguły”), 7, 9, 10, 11, 13, 18, 19 oraz `GLOSSARY.md` – nazwy typów i pól biorą się ze słownika (Termin, Anomalia, Odczyt przebiegu…; nigdy „Alert”/„Reminder”).

**Wolno ci tworzyć i zmieniać tylko:** `src/types/`, `src/data/`, `README.md`. Nie instaluj bibliotek. Nie dotykaj tras, motywu ani `src/features/`.

**Typy:** auto (marka, model, wersja, rok, napęd: diesel/benzyna/hybryda, nazwa własna), Odczyt przebiegu (km, data), Termin (interwał km i/lub miesiące, ostatnie wykonanie: data + km – opcjonalne), tankowanie, polisa (zakres, ważność, numer assistance), wskazówka (tekst, kategoria, napęd), podpowiedź anomalii wg napędu, część (nazwa, powiązany Termin, kontekst), opcja zakupu, rozmowa z asystentem, punkt checklisty SOS. Stanów Terminów ani Kart asystenta **nie zapisuj w danych** – liczy je logika z danych.

**Dane (daty względem „dziś” – zapisz jako przesunięcia w dniach albo funkcję liczącą daty przy starcie, żeby demo działało w dowolny dzień):**
- **Auto A** Škoda Octavia 2.0 TDI 2019, chip „Octavia”: odczyty dobrane tak, by prognoza (średnia km/dzień z dwóch ostatnich odczytów, ekstrapolacja, zaokrąglenie do 100) dała ~128 400 km, ostatni odczyt 124 900 km sprzed 112 dni. Terminy: olej *po terminie* o ~900 km wg prognozy; płyn hamulcowy *zbliża się* za ~3 tygodnie; przegląd za ~2 mies. (*daleko*, próg zbliżania: ≤30 dni lub ≤1000 km). Tankowania 6+ mies. ze wzrostem spalania o ~15% w ostatnich 2 mies. → dokładnie 3 karty. Polisa ważna > 30 dni.
- **Auto B** Toyota Yaris Hybrid, chip „Yaris Kasi”, ~60 tys. km: OC kończy się za 18 dni (jedyna karta), pozostałe Terminy *daleko*, spalanie stabilne.
- **Auto C** VW Golf VIII 1.5 TSI 2022, chip „Golf”, „dodane dziś”: brak odczytów, historii, tankowań i polisy.
- Domyślne harmonogramy serwisowe dla każdego napędu (pusty stan, „szacunkowo”).
- ~15 wskazówek dnia z kategorią i napędem; podpowiedzi anomalii spalania wg napędu (sekcja 6).
- Części: najczęściej kupowane dla aut A i B z kontekstem („Wymiana po terminie”, „Przed zimą”); 3 opcje zakupu: Autofixer, Inne sklepy internetowe, Twój warsztat (z URL).
- 3 rozmowy z asystentem (tytuły z sekcji 13), jedna pełna (6–10 wiadomości).
- Checklista SOS kolizji (7 punktów z sekcji 10).

**README (szkic):** uruchomienie w emulatorze Androida (Expo Go), założenia (sekcja 18), opis decyzji (sekcja 19), tabela haptyki (sekcja 12), „Co dalej” (P3 z sekcji 3 + dodawanie auta z sekcji 8), workflow z AI (placeholder do uzupełnienia), miejsce na link do nagrania.

**Gotowe:** `npx tsc --noEmit` przechodzi, dane importowalne jako typowane moduły. **Termin:** do 0:15. **Raport:** co zrobiłeś, czego nie, jakie odczyty/daty dobrałeś dla auta A i jaką prognozę dają.

- [ ] Typy w `src/types/` zgodne ze słownikiem; dane w `src/data/` typowane
- [ ] Auto A daje dokładnie 3 karty (olej po terminie, Anomalia spalania, płyn hamulcowy), prognoza ~128 400 km
- [ ] Auto B: jedna karta OC 18 dni; auto C: brak danych
- [ ] Daty liczone względem dnia uruchomienia
- [ ] Szkic README ze wszystkimi sekcjami
- [ ] `npx tsc --noEmit` przechodzi
