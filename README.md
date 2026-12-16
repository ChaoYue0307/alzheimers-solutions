# Cheap Alzheimer's drug candidates: an evidence dossier

> **Not medical advice.** This is a research summary compiled by AI agents. It has not been peer reviewed and may contain errors. Do not start, stop or change a medicine because of anything here. If you take a drug listed in the report for another condition, keep taking it and ask your doctor.

**Read it online:** https://chaoyue0307.github.io/ad-cheap-drug-evidence/

中文原文和网页：[report/zh-CN.md](report/zh-CN.md) · https://chaoyue0307.github.io/ad-cheap-drug-evidence/zh-CN/

No cheap drug has been proven to slow Alzheimer's disease yet (a few cheap drugs ease symptoms; none changes the course). This repository holds a report that ranks more than a hundred low-cost drugs, vaccines, supplements and habits by the human evidence behind them, checks 498 factual claims against the sources, and sketches how the most promising candidates could be tested in a trial. The Chinese text is the original; it is translated into nine more languages. The people who compiled it cannot run the later steps (the trials) themselves. It is published so that someone who can, may.

## What it found

- **No cheap drug is proven to slow established Alzheimer's disease.** Two rounds of searching and checking found nothing that clears that bar. The best-scoring candidate scores 7 out of 10 and is *prevention* by blood-pressure control, not a treatment.
- **The existing expensive drugs work only modestly** (lecanemab slowed decline by 0.45 points on an 18-point scale over 18 months), so a cheap drug does not need to do much to be comparable. None has shown it can.
- **The pill is cheap; the proof is not.** Detecting a 25% slowing needs roughly 650 people per arm followed for 18 months. Choosing one old drug and running that trial is the real work. A low price is not a reason to take a drug on your own.
- **Cheap and backed by randomised trials:** treating blood pressure that is not under control (this lowers the chance of dementia; there is no evidence for people who already have it, or whose blood pressure is already controlled) and donepezil and memantine (they ease symptoms and do not change the course).
- **Worth testing in a trial, not proven, not for self-medication:** metformin, low-dose lithium (dangerous without monitoring), benfotiamine, butylphthalide and a few others.
- **Many popular options failed or caused harm when tested for preventing or treating Alzheimer's** (semaglutide, statins started late in life to protect the brain, aspirin, NSAIDs, valaciclovir, fish oil and more). That says nothing against taking them for other conditions: do not stop a medicine your doctor prescribed.
- **Designing a new molecule from scratch is not realistic without a laboratory.**

The exact wording, numbers and caveats are in the report. Start with the one-page conclusions at its top.

## Languages

| Language | Report | Web page |
|---|---|---|
| 简体中文 (original) | [report/zh-CN.md](report/zh-CN.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/zh-CN/) |
| English | [report/en.md](report/en.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/en/) |
| 日本語 | [report/ja.md](report/ja.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/ja/) |
| 한국어 | [report/ko.md](report/ko.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/ko/) |
| Deutsch | [report/de.md](report/de.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/de/) |
| Français | [report/fr.md](report/fr.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/fr/) |
| Español | [report/es.md](report/es.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/es/) |
| Русский | [report/ru.md](report/ru.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/ru/) |
| Português (Brasil) | [report/pt-BR.md](report/pt-BR.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/pt-BR/) |
| हिन्दी | [report/hi.md](report/hi.md) | [open](https://chaoyue0307.github.io/ad-cheap-drug-evidence/hi/) |

Translations were made by AI from the Chinese original and checked against it by a second AI reviewer. If wording differs, the Chinese original and the data files decide. Spotted a mistake? [Open an issue](../../issues/new/choose).

## Use it

| You are | Go to |
|---|---|
| A patient or family member | Report sections 2 and 6, to prepare questions for your doctor |
| Able to run or fund trials | Report section 4: sample sizes, cost levers, existing platforms, a draft multi-arm design |
| Working with data or computation | Report section 5 and the files in [`data/`](data/) |

## Data

| File | Contents |
|---|---|
| [`data/claims.csv`](data/claims.csv) | 498 factual claims with the verifier's verdict (388 confirmed, 74 corrected, 31 unverifiable, 5 refuted), source id and note |
| [`data/candidates.csv`](data/candidates.csv) | Every candidate assessed in round 2, with adjusted score, strongest argument against and the study that would settle it |
| [`data/additional-candidates.csv`](data/additional-candidates.csv) | Fifteen candidates added by the completeness check |
| [`data/raw/`](data/raw/) | Raw JSON from each round: the sweep, the adversarial verification and the review of the written report |

## How it was made, and its limits

Nine research agents searched PubMed, ClinicalTrials.gov, ChEMBL and the web (round 1). Ten adversarial verifiers tried to refute each claim and a completeness critic looked for what was missed (round 2). Four reviewers then audited the written report for accuracy, safety and readability (round 3); all 52 high- and medium-severity findings were applied and a separate agent re-checked the result. The prompts are in [`methods/workflows/`](methods/workflows/) and explained in [`methods/README.md`](methods/README.md).

Limits: AI-compiled and not peer reviewed; most checks stopped at abstracts; some 2026 results rest on press releases or conference reports; prices are the weakest numbers; ChiCTR and CNKI were not searched systematically. No clinician, statistician or regulator has signed this off.

## Repository layout

```
report/       the report: zh-CN.md (original) and one translation per language
data/         claims, candidates and raw outputs (CSV, JSON)
methods/      the agent workflows used and a description of the method
site/         interface text per language, the ladder definition, CSS and JS
tools/        build.mjs (static site), md.mjs (Markdown renderer), check-translations.mjs
.github/      GitHub Pages deployment and issue templates
```

## Build the site yourself

Node 18 or newer, no packages to install:

```bash
node tools/build.mjs
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/. Every push to `main` rebuilds and deploys the site with GitHub Actions.

## Contribute

Corrections matter most. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to report an error, add evidence published after 16 December 2026, fix a translation, or add a language.

## License

Report, translations, interface text and data: [CC BY 4.0](LICENSE-CONTENT.md). Code: [MIT](LICENSE). Please cite using [CITATION.cff](CITATION.cff).
