# Bibliotheca Civis

A twelve-year humanities library for families and independent readers.

[Open the library](https://techmore.github.io/bibliotheca-civis/) · [Reading paths](https://techmore.github.io/bibliotheca-civis/#read) · [Catalogue](https://techmore.github.io/bibliotheca-civis/#shelf) · [Print budget](https://techmore.github.io/bibliotheca-civis/#cost)

## Running the guide

Open `index.html` in a browser. All styles, illustrations, reading prompts and calculations live in this file. External reading links need a connection. Progress stays in the browser’s local storage when available.

GitHub Pages serves the root of the main branch. The site has no dependency on a parent website, theme, framework or build service.

## Maintaining the collection

The catalogue lists 49 proposed volumes. Six page counts come from digital proofs. The other 43 are estimates. The [print room](https://techmore.github.io/bibliotheca-civis/#editions) includes Augustine reading proofs, the format study and a removable jacket pattern in the editions directory. Other manuscripts remain outside this repository.

The inline `catalogue` entries contain the year, title, contents, pages, facing-language flag, digital-proof flag and mixed-edition hardcover flag. Keep the print-plan comparison figures in `calculate()` in sync with changes to the catalogue. Check the default paperback estimate against the sum of the individual title prices.

The family path offers a starting conversation for each grade. The adult path provides twelve weekly discussions. Both are introductions to the larger library.

## Daily prayer

Open [the daily reader](https://techmore.github.io/bibliotheca-civis/diurnal/daily/). Each hour opens with collapsed book cues and keeps no prayer progress. The Guide button shows or hides the beginner notes in guide.js and remembers that one choice in local storage. Page hints compare each day with the plain weekdays listed in daily.js, so review plainDays, feasts and lookUp when the calendar range changes. Approximate durations use the English word count at 95–125 words per minute. The bundled calendar covers 2026-12-16 through 2027-03-15 in the Monastic 1963 general calendar. It does not select diocesan observances.

To reproduce the data, use a fresh working directory, copy the Python scripts from diurnal/daily into a subdirectory, and work there. Use Python 3 and the upstream Perl dependencies. Set DO_ROOT to a full checkout of https://github.com/DivinumOfficium/divinum-officium at ec4aea90acbe2c49ab6c381042304be116bf3b1d including web/www/missa for Gospel readings. Run generate.py, pack.py, check.py and counts.py. The sibling raw folder caches intermediate HTML. Publish counts.js and the texts directory after checking the results. The MIT license for the source appears in diurnal/daily/source-license.txt. The local adapter supplies English for a few untranslated passages, breaks text into sections and ends Prime before the choir chapter office. Review the translation mappings, date configuration, page hints and feast labels before changing the calendar range.
