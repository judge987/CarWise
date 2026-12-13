# 03: Szkielet aplikacji

**What to build:** Aplikacja Expo z 4 zakładkami uruchamia się w emulatorze; wszystkie trasy istnieją jako cienkie pliki z placeholderami, więc agenci mogą pracować równolegle bez konfliktów. Główna sesja, 0:00–0:15.

**Blocked by:** 01, 02

**Status:** ready-for-agent

## Prompt

Zbuduj fundament aplikacji CarWise według `Docs/InitialPlan.md` sekcje 4 i 16 („Szablon tras”). Styl: `Docs/UI.md`.

1. Projekt Expo (TypeScript, Expo Router) w katalogu głównym repo, obok `Docs/`. Jeśli `create-expo-app` odmówi przez niepusty folder – utwórz w podfolderze tymczasowym i przenieś pliki. Usuń przykładowe ekrany szablonu.
2. Biblioteki przez `npx expo install` (tylko zgodne z Expo Go): `react-native-reanimated`, `react-native-gesture-handler`, `@gorhom/bottom-sheet`, `expo-haptics`, `react-native-svg`. Po tym kroku nikt inny nie instaluje bibliotek.
3. Motyw: tokeny z `Docs/UI.md` jako jeden moduł; ciemny `StatusBar`.
4. Trasy: zakładki Start / Serwis / Asystent / Dokumenty, modal SOS, arkusz „Gdzie kupić”, okno wpisania przebiegu. Każdy plik trasy tylko importuje ekran z `src/features/<nazwa>/`; każdy ekran w `src/features/` to prosty placeholder z tytułem. Foldery: `src/app/`, `src/features/{home,sos,service,assistant,documents,mileage,parts}/`, `src/components/`, `src/types/`, `src/data/`, `assets/images/` (obrazy `drawer-car.png` i `drawer-care.png` już tam są – nie nadpisuj).
5. Test bottom sheet (max 5 min): `@gorhom/bottom-sheet` otwiera się w Expo Go. Jeśli nie – zanotuj w raporcie; drawer w 08 będzie własny (reanimated + gesture-handler).
6. `git init`, `.gitignore`, commit, remote `https://github.com/judge987/CarWise.git` (z 02), push.

- [ ] `npx expo start` → aplikacja z 4 zakładkami w emulatorze, bez czerwonych ekranów
- [ ] Wszystkie trasy z pkt 4 otwierają placeholder
- [ ] `npx tsc --noEmit` przechodzi
- [ ] Wynik testu bottom sheet zapisany (działa / plan awaryjny)
- [ ] Commit + push
