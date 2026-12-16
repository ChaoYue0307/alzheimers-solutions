# Contributing

This dossier is only useful if it stays correct. The most valuable contributions are corrections.

## Report an error or new evidence

Open an issue with the **Error or new evidence** template. Give the language and section,
what is wrong, and a source (a PMID, NCT number, DOI or link). A result published after
16 December 2026 that changes a score is exactly what we want.

Please do not post personal medical details.

## Fix or add a translation

- The **Chinese text, `report/zh-CN.md`, is the original.** Every other file in `report/` is a translation of it.
- Edit `report/<lang>.md` and, for interface text, `site/i18n/<lang>.json`.
- Keep the structure identical to the original: the same headings, tables and lists, and the same numbers and identifiers. Run:

  ```bash
  node tools/check-translations.mjs <lang>
  ```

  It fails if headings, table shapes or blockquotes differ, and it compares numbers line by line (amounts written with 万/億, or with spaces as thousands separators, are converted first, so a handful of differences caused by "million"/"billion" wording are expected; anything else needs a look).
- To add a language: copy `report/en.md` to `report/<code>.md`, translate it, copy `site/i18n/en.json` to `site/i18n/<code>.json`, translate the values, then add the code to `ORDER` in `tools/build.mjs`.

## Change the report

Change `report/zh-CN.md` and say which source supports the change. Changes to the Chinese original
need to be carried into the translations; say so in the pull request and we will do it or ask for help.

Keep two rules the report already follows:

1. Never write a sentence that a reader could take as advice to start, stop or change a medicine.
2. Every number needs an identifier (PMID, NCT, DOI) in section 8 or in `data/claims.csv`.

## Build the site locally

You need Node 18 or newer. There is nothing to install.

```bash
node tools/build.mjs          # writes dist/
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000/. Pushing to `main` rebuilds and deploys the site with GitHub Actions.
