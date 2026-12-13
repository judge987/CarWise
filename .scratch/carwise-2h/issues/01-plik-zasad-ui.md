# 01: Plik z zasadami UI

**What to build:** Jeden plik z zasadami wyglądu i tonu, który jest wzorcem stylu dla głównej sesji i wszystkich agentów. Powstaje przed startem zegara.

**Blocked by:** None (can start immediately)

**Status:** done

## Prompt

Przygotuj plik `Docs/UI.md`: zasady UI aplikacji CarWise (React Native + Expo, TypeScript). Źródło: `Docs/InitialPlan.md` sekcje 12 i 14, słownik: `GLOSSARY.md`. Nie twórz kodu aplikacji.

Plik ma zawierać:
- **Tokeny motywu** jako gotowy do wklejenia obiekt TypeScript (`theme.ts`): kolory (tło grafitowe, nie czysta czerń; karty o ton jaśniejsze; tekst główny/drugorzędny; jeden akcent – turkus; statusy czerwony/pomarańczowy/żółty/zielony/neutralny; stonowana czerwień SOS i pełna czerwień ekranu SOS), odstępy (skala 4/8), promienie, typografia (jedna rodzina systemowa; style: liczba-bohater przebiegu, tytuł, nagłówek sekcji, treść, podpis, etykieta przycisku).
- **Kontrast:** każda para tekst/tło z tokenów spełnia WCAG AA – podaj stosunki.
- **Komponenty bazowe** (opis, nie kod): karta, karta asystenta (kolor statusu tylko jako akcent – pasek/kropka, nie tło), chip auta, przycisk główny/drugorzędny/tekstowy, wiersz listy z paskiem postępu, snackbar, pusty stan.
- **Ruch i haptyka:** tabela z sekcji 12 planu + parametry sprężyn (damping/stiffness dla drawera i kart) i czasy crossfade.
- **Ton tekstów:** polski, krótko, do kierowcy na „ty”, konkret z liczbą („Wymiana oleju przekroczona o ~900 km”), etykieta „Asystent”, nigdy „AI”; słownictwo z `GLOSSARY.md` (bez „alarm” w UI). Odmiana liczebników (1 sprawa / 2 sprawy / 5 spraw).

- [x] `Docs/UI.md` istnieje, tokeny są obiektem TS gotowym do wklejenia
- [x] Kolory statusów używane tylko dla stanów; jeden akcent
- [x] Kontrast AA potwierdzony dla par tekst/tło
- [x] Sekcje: tokeny, komponenty, ruch i haptyka, ton tekstów
