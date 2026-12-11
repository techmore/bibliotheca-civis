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
