# Prompty do grafik

Dwa obrazy do drawera, wygenerowane w zewnętrznym narzędziu **przed startem zegara**. Prompty są po angielsku, bo większość generatorów lepiej je rozumie. Oba obrazy z tym samym blokiem stylu, żeby były spójne.

## Wspólny styl (doklej na początku każdego promptu)

```
Minimal flat-3D illustration for a dark-mode mobile app. Soft studio lighting, subtle gradients, clean geometric shapes, no text, no logos, no brand badges, no watermark. Color palette: graphite and slate greys with a single teal accent (#2DD4BF) and soft warm highlights. Background: solid dark graphite #121417 (or transparent if supported). Centered composition with generous empty space around the subject.
```

Format: 3:2, np. 1200×800, PNG. Zapis: `assets/images/…`. Jeśli narzędzie nie robi przezroczystości, tło dokładnie `#121417` (zgodne z tłem aplikacji).

## 1. drawer-car.png – „Twoje auto”

Ogólna ilustracja auta, pasuje do każdego auta w garażu i do wskazówek ogólnych.

```
A generic modern compact car, dark metallic grey paint, three-quarter front view, slightly elevated camera, soft teal rim light, soft reflection on the ground, no badges or license plate text.
```

## 2. drawer-care.png – „Dbaj o auto”

Ilustracja do wskazówek serwisowych (opony, olej, hamulce, zima).

```
A neat still life of car maintenance items: a tire with a pressure gauge, an engine oil bottle and a wrench, arranged on a dark surface, teal glow on the pressure gauge.
```

## Odrzucone (do README „Co dalej”, jeśli potrzeba)

Osobne zdjęcia aut w nagłówku, obraz na każdą kategorię wskazówek, ilustracje stanów, ikona aplikacji – zbyt wiele grafik AI trudno utrzymać w jednym stylu, a nagłówek broni się typografią.
