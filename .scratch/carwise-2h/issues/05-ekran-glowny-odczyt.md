# 05: Ekran główny – podgląd aut A i B

**What to build:** Kierowca otwiera aplikację i w sekundę wie, co z autem: przełącznik 3 aut, nagłówek z prognozowanym przebiegiem, linia statusu, karuzela Kart asystenta, Nadchodzące i przycisk SOS. Bez akcji na kartach. Główna sesja, od 0:15.

**Blocked by:** 03, 04

**Status:** ready-for-agent

## Prompt

Zbuduj ekran Start według `Docs/InitialPlan.md` sekcje 5 i 6 (w tym „Reguły”). Styl: `Docs/UI.md`. Słownictwo: `GLOSSARY.md`. Typy i dane z `src/types/`, `src/data/` – tylko do odczytu.

1. **Logika (czyste funkcje, oddzielone od widoku):** prognozowany przebieg; stan Terminu (*po terminie* / *zbliża się* ≤30 dni lub ≤1000 km / *daleko*, liczone od prognozy); Anomalia spalania (ostatnie 2 mies. vs wcześniejsze, próg +10%); kolejka Kart asystenta (po terminie → Anomalia → zbliża się → spokój z najbliższym Terminem); Nadchodzące (Terminy bez karty, wg pilności, pasek postępu „co pierwsze: km albo data”, bez duplikatów z kartami); linia statusu (tylko najwyższy poziom) + funkcja `plural`.
2. **Stan aut** w pamięci, osobny dla każdego auta (przygotuj pod Odłożenia, Zrobione i Odczyty w 06/07/12), wybrane auto.
3. **Widok:** pasek górny (chipy aut + przycisk SOS otwierający modal), nagłówek (marka/model/rok, „~ 128 400 km”, „odczyt sprzed 112 dni: 124 900 km”, akcja „Zaktualizuj” – na razie nieaktywna), linia statusu, karuzela kart (swipe, wystający brzeg następnej, licznik „1 z N”, sprężyste dociągnięcie, haptyka selection przy zmianie karty), Nadchodzące (3–4 pozycje), przycisk „Wskazówka dnia” u dołu (podpinany w 08). Zmiana auta: crossfade, karuzela wraca do karty 1, haptyka selection.
4. Auto C może na razie pokazywać cokolwiek bez crasha (pełny pusty stan w 07).

- [ ] Auto A: „1 sprawa wymaga uwagi”, karty olej / spalanie / płyn hamulcowy, „1 z 3”; przegląd w Nadchodzących
- [ ] Auto B: „1 termin w ciągu miesiąca”, jedna karta OC
- [ ] Żaden Termin nie jest jednocześnie na karcie i w Nadchodzących
- [ ] Zmiana auta: crossfade + selection haptic, karuzela od karty 1
- [ ] Logika jako czyste funkcje poza komponentami; `npx tsc --noEmit` przechodzi
- [ ] Commit
