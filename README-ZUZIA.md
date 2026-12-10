# Twoja strona — instrukcja obsługi

Strona jest zrobiona tak, żebyś **sama ją prowadziła**, bez programowania.
Wszystko, co zmieniasz, robisz w przeglądarce na GitHubie. Po zapisaniu strona
przebudowuje się sama w ciągu około 2 minut.

---

## 1. Gdzie co leży

| Co chcesz zmienić | Plik |
|---|---|
| Teksty kategorii, podpisy zdjęć | `src/data/content.json` |
| Zdjęcia | katalog `public/photos/` |
| Adres e-mail, Instagram | `src/data/content.json` (sekcja `site`) |
| Dane do Impressum | `public/impressum.html` |
| Datenschutz | `public/datenschutz.html` |

Kategorie na stronie: **CD Covers · Personal · Press · Video · Studio**.

---

## 2. Jak dodać zdjęcia

1. Wejdź na GitHubie w katalog `public/photos/` i wybierz kategorię
   (np. `personal`).
2. Kliknij **Add file → Upload files**.
3. Przeciągnij zdjęcia. **Nazwij je prosto i bez spacji**, np. `01.jpg`,
   `02.jpg`, `03.jpg` — małymi literami.
4. Kliknij **Commit changes**.

Zdjęcia powinny być:
- **dłuższy bok ok. 2000 px** (nie więcej — inaczej strona będzie wolna),
- format **JPG**, jakość 80–85 %,
- rozmiar **do 500 kB** na zdjęcie.

---

## 3. Jak podpiąć zdjęcie do strony

Otwórz `src/data/content.json`, znajdź kategorię (np. `"id": "personal"`)
i w liście `photos` wpisz ścieżkę do pliku:

```json
{ "file": "photos/personal/01.jpg", "ratio": "4:5",
  "caption": { "en": "Portrait — Anna, 2026",
               "de": "Porträt — Anna, 2026",
               "pl": "Portret — Anna, 2026" } }
```

- `file` — ścieżka **bez** `public/`, zaczyna się od `photos/`.
- `ratio` — proporcje: `4:5` (pion), `3:2` (poziom), `1:1` (kwadrat), `16:9`.
- `caption` — podpis w trzech językach. Jeśli pominiesz `de` lub `pl`,
  użyje się wersji angielskiej.

**Puste `"file": ""` oznacza szary placeholder** — strona pokaże, że brakuje zdjęcia.

### Żeby dodać kolejne zdjęcie
Skopiuj cały blok `{ ... }` z przecinkiem i wklej pod spodem.

### Żeby usunąć zdjęcie
Usuń cały jego blok `{ ... }` (pamiętaj o przecinkach między blokami).

---

## 4. Jak zmienić teksty

W tym samym pliku `content.json` każde `"text"` ma trzy wersje językowe:

```json
"text": {
  "en": { "title": "Personal", "year": "Ongoing", "note": "..." },
  "de": { "title": "Personal", "year": "Fortlaufend", "note": "..." },
  "pl": { "title": "Personalne", "year": "Ciąg dalszy", "note": "..." }
}
```

Zmieniasz tylko to, co chcesz. **Uważaj na cudzysłowy i przecinki** — to JSON,
więc jedna zgubiona kreska potrafi zatrzymać publikację. Jeśli strona przestanie
się aktualizować, najpierw sprawdź, czy plik nie ma błędu: GitHub pokaże
czerwony krzyżyk przy ostatniej zmianie (zakładka **Actions**).

---

## 5. Co MUSISZ uzupełnić przed pokazaniem strony światu

W Niemczech strona firmowa bez Impressum jest niezgodna z prawem.
W plikach `public/impressum.html` i `public/datenschutz.html`
są pola oznaczone `[ ]` — uzupełnij je:

- `[STRASSE UND HAUSNUMMER]` — ulica i numer
- `[PLZ]` — kod pocztowy
- `[USt-IdNr. ...]` — jeśli masz; jeśli nie, usuń cały akapit
- `[DATUM EINTRAGEN]` — data w Datenschutz

To nie jest porada prawna — w razie wątpliwości zapytaj prawnika.

---

## 6. Gdzie zobaczyć stronę

Po każdej zmianie: zakładka **Actions** → ostatni przebieg → link
„github-pages". Publikacja trwa zwykle 1–2 minuty.

---

## 7. Czego lepiej nie ruszać

- `src/components/` — wygląd i układ
- `src/data/i18n.ts` — etykiety przycisków i menu
- `vite.config.ts`, `package.json` — konfiguracja

Jeśli coś w tych plikach trzeba zmienić — napisz do Macieja.
