## Pomysły do implementacji


## Decyzje

1. Na początek dane zbieramy przez wpisywanie:
    - dane samochodu,
    - pierwotne dodanie samochodu:
        - ręczny formularz: rok, marka, model, rodzaj silnika itd.,
        - dekodowanie VIN,
        - skan QR z dowodu rejestracyjnego,
    - wpisywany przebieg,
    - decyzje zakupowe,
    - usterki.
2. Kolejny etap: rozszerzenie o OBD-II (BLE) – mniejsza liczba użytkowników, ale potencjalnie cenne dane do analizy samochodu.
3. Connected car – konieczne rozpoznanie stosunku pracy do efektu (różne samochody = różne podejścia).


## Ekran główny

1. Proaktywny AI na podstawie danych:
    - zbliża się termin wymiany,
    - „Twoje spalanie wzrosło o 15%, sprawdź zbieżność lub świece zapłonowe”,
    - alarm, gdy coś jest po terminie,
    - do zastanowienia: czy komunikat pokazywać cały czas, czy dać możliwość zamknięcia lub przypomnienia za X dni.
2. Zbliżające się przeglądy i wymiany (Nadchodzące).
3. Przełącznik garażu na górze strony (domyślnie wchodzimy na główny pojazd).
4. Nagłówek: model, prognozowany przebieg, ostatni realny odczyt.


## Drawer (wymóg z zadania)

- Wskazówka dnia, za każdym razem inna (cel: budowanie świadomości kierowcy, zwiększanie wiedzy na temat pojazdu).
- Obraz/wykres: informacja na temat samochodu.
- Przycisk drawera: haptyka i sprężyste otwieranie.


## Zakładki

1. **Garaż**
    - Opcje dodania pojazdu:
        - ręczny formularz: rok, marka, model, rodzaj silnika itd. (jak baza Eurotax),
        - dekodowanie VIN,
        - skan QR z dowodu rejestracyjnego.
    - Możliwość dodania drugiego samochodu (etykieta „główny” dla wybranego, domyślnego na ekranie).
        - Np. drugi samochód nieużywany na co dzień albo samochód partnera/partnerki (bo to my pilnujemy serwisów itd.); docelowo, na później, możliwość połączenia kont.

2. **Serwis i koszty**
    - Wpis: data, przebieg, czynności (np. wymiana klocków, filtry, OC), kto robił: sam czy serwis.
    - Podsumowanie za ostatnie 12 miesięcy.
    - AI porównuje koszt z typowymi widełkami, podpowiada, jakie naprawy warto wykonać razem.
    - Możliwość wyeksportowania danych (paszport pojazdu do sprzedaży).

3. **Paragony i faktury**
    - Tankowanie: zdjęcie paragonu + opcjonalne zdjęcie licznika.
    - Serwis: zdjęcie faktury, AI rozpoznaje pozycje i tworzy wpis.
    - Na podstawie danych: spalanie na 100 km na karcie głównej.

4. **Polisa**
    - Wrzucamy zdjęcie lub PDF, AI wyciąga najważniejsze informacje:
        - zakres, kontakt do assistance, data,
        - najważniejsze pozycje w OWU.
    - Na kolejnym etapie koniecznie zadbać o wycinanie danych takich jak PESEL, VIN, telefon, zanim trafią do LLM-a.

5. **Diagnoza AI**
    - Znane usterki (typowe dla pojazdu); docelowo do rozważenia zbudowanie własnej bazy (coś w rodzaju Autocentrum).
    - Zdjęcie kontrolki.
    - Nagranie dźwięku.
    - AI podaje prawdopodobne przyczyny.

6. **Serwisy w okolicy**
    - Lista polecanych.
    - Na późniejszym etapie do zastanowienia, jakie mamy możliwości zbudowania bazy warsztatów.

7. **Sytuacje krytyczne**
    - Łatwe przejście z ekranu głównego.
    - Lista punktów do odhaczenia, jak postępować w sytuacji krytycznej:
        - Wypadek lub kolizja: bezpieczeństwo (zabezpiecz miejsce), skrót do numeru alarmowego, zrób zdjęcia, zbierz dane itp.
            - Na kolejnym etapie: na podstawie zebranych danych przygotowanie opisu dla ubezpieczyciela.
        - Potrąciłem zwierzę – co dalej: bezpieczeństwo, gdzie zadzwonić.
        - Złapałem gumę.

8. **Budżet auta**
    - Prognoza na 12 miesięcy: nadchodzące serwisy, koniec polisy, opony sezonowe, znane usterki jako ryzyko wystąpienia.
    - Podajemy jako widełki: scenariusz pomyślny, średni, negatywny.
