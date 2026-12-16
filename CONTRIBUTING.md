# Contributing

This guide is only useful if it stays correct. The most valuable contributions are corrections.

## Report an error or new evidence

Open an issue with the **Error or new evidence** template. Give the language, chapter and section,
what is wrong, and a source (a PMID, NCT number, DOI or link to an official page). A result,
approval, price or guideline published after 16 December 2026 that changes a statement is exactly what we want.

Please do not post personal medical details.

## Fix or add a translation

- The **Chinese text, `guide/<chapter>/zh-CN.md`, is the original.** Every other file in a chapter folder is a translation of it.
- Edit `guide/<chapter>/<lang>.md` and, for interface text, `site/i18n/<lang>.json`.
- Keep the structure identical to the original: the same headings, tables and lists, the same source tags such as `[S12]`, and the same numbers and identifiers. Run:

  ```bash
  node tools/check-translations.mjs <lang>
  node tools/check-i18n.mjs <lang>
  ```

  The first fails if headings, table shapes or blockquotes differ from the original, and compares numbers line by line (amounts written with 万/億, or with spaces as thousands separators, are converted first, so a handful of differences caused by "million"/"billion" wording are expected; anything else needs a look). The second fails if the interface file has different keys from `site/i18n/en.json`.
- To add a language: copy each `guide/<chapter>/en.md` to `guide/<chapter>/<code>.md` and translate it, copy `site/i18n/en.json` to `site/i18n/<code>.json` and translate the values, then add the code to `ORDER` in `tools/build.mjs`.

## Change a chapter

Change `guide/<chapter>/zh-CN.md` and say which source supports the change. Changes to the Chinese original
need to be carried into the translations; say so in the pull request and we will do it or ask for help.

Keep the rules the guide already follows:

1. Never write a sentence that a reader could take as advice to start, stop or change a medicine. Describe; do not prescribe.
2. Every number and every approval, price or guideline statement needs a source: an inline tag such as `[S12]` that points to an entry in the chapter's Sources section (PMID, NCT, DOI or an official URL). The chapter on low-cost drugs predates this and keeps its sources in its section 8 and in `data/claims.csv`.
3. Say what is unproven. Report null and negative results as prominently as positive ones, and harms as prominently as benefits.
4. Label region-specific facts (China, United States, EU, UK, Japan, Korea) with their region and year.

## Build the site locally

You need Node 18 or newer. There is nothing to install.

```bash
node tools/build.mjs          # writes dist/
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000/. Pushing to `main` rebuilds and deploys the site with GitHub Actions.
