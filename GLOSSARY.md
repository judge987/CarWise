# CarWise

Asystent kierowcy, który pamięta o aucie za właściciela i na ekranie głównym mówi tylko to, co dziś ważne.

## Język

### Co asystent wie o aucie

**Termin**:
Czynność z harmonogramu auta (np. wymiana oleju, przegląd, OC) określona interwałem w km i/lub miesiącach oraz ostatnim wykonaniem. Ma jeden ze stanów: *po terminie*, *zbliża się* (≤30 dni lub ≤1000 km, co pierwsze), *daleko*.
_Avoid_: alarm, sprawa, pozycja, przypomnienie

**Szacunkowy termin**:
Termin bez znanego ostatniego wykonania, wyliczony z domyślnego harmonogramu dla napędu. Nigdy nie jest *po terminie* ani *zbliża się*.
_Avoid_: domyślny termin

**Anomalia**:
Odchylenie w danych auta (np. wzrost spalania), które nie ma terminu i nie da się go „zrobić”.
_Avoid_: alarm, problem

**Odczyt przebiegu**:
Przebieg wpisany przez kierowcę z datą wpisu.
_Avoid_: stan licznika, kilometraż

**Prognozowany przebieg**:
Szacowany dzisiejszy przebieg, ekstrapolowany ze średniej dziennej między dwoma ostatnimi Odczytami; przy jednym Odczycie go nie ma.
_Avoid_: aktualny przebieg, przebieg

### Jak asystent to pokazuje

**Linia statusu**:
Jedno zdanie pod nagłówkiem auta, opisujące najwyższy poziom wśród Kart asystenta (po terminie → zbliża się → Anomalia → spokój).
_Avoid_: podsumowanie, nagłówek statusu

**Karta asystenta**:
Element kolejki na ekranie głównym, który pokazuje Termin *po terminie* lub *zbliża się*, Anomalię, krok onboardingu albo spokój.
_Avoid_: alert, powiadomienie, wniosek AI

**Nadchodzące**:
Lista Terminów, które nie mają Karty asystenta (w tym odłożone i szacunkowe), według pilności.
_Avoid_: harmonogram, lista zadań

**Odłożenie**:
Ukrycie Karty asystenta na 7 dni; Termin dalej istnieje i trafia do Nadchodzących jako „odłożone”.
_Avoid_: drzemka, zamknięcie, odrzucenie

**Zrobione**:
Zapis ostatniego wykonania Terminu na dziś i prognozowany przebieg, po którym Termin przelicza się na nowo.
_Avoid_: zamknięcie karty
