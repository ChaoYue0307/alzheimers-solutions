# Alzheimer’s solutions: an open, evidence-checked guide

> **Not medical advice.** This guide is general information compiled by AI agents. It has not been peer reviewed and may contain errors. Do not start, stop or change a medicine because of anything here. If you take a drug mentioned in the guide for another condition, keep taking it and ask your doctor.

**Read it online:** https://chaoyue0307.github.io/alzheimers-solutions/

中文原文和网页：[guide/](guide/) · https://chaoyue0307.github.io/alzheimers-solutions/zh-CN/

Alzheimer’s disease has no cure yet, but much can help. This repository holds an open guide to what can, what cannot and what is still unproven: diagnosis, approved medicines, managing symptoms, care for families, prevention, research and costs, with the evidence behind each statement, in ten languages. The Chinese text is the original; it is translated into nine more languages. The guide is free to read, copy, translate and correct (CC BY 4.0).

## The guide

Each chapter is a Markdown file per language at `guide/<chapter>/<lang>.md` and a page on the site. A chapter is published only after its facts have been checked against their sources. Chapters marked *in preparation* are being written and checked.

| Chapter | Status |
|---|---|
| What it is and how it is diagnosed | in preparation |
| Approved medicines | in preparation |
| Managing symptoms and daily life | in preparation |
| Care, support and planning | in preparation |
| Lowering the risk | in preparation |
| Research, trials and unproven claims | in preparation |
| [Low-cost drugs: the evidence dossier and a path to testing](guide/low-cost-drugs/en.md) | **ready** |
| Costs, coverage and access, with a focus on China | in preparation |

### What the low-cost drugs chapter found

It ranks more than a hundred low-cost drugs, vaccines, supplements and habits by the human evidence behind them, checks 498 factual claims against the sources, and sketches how the most promising candidates could be tested in a trial.

- **No cheap drug is proven to slow established Alzheimer’s disease.** Two rounds of searching and checking found nothing that clears that bar. The best-scoring candidate scores 7 out of 10 and is *prevention* by blood-pressure control, not a treatment.
- **The existing expensive drugs work only modestly** (lecanemab slowed decline by 0.45 points on an 18-point scale over 18 months), so a cheap drug does not need to do much to be comparable. None has shown it can.
- **The pill is cheap; the proof is not.** Detecting a 25% slowing needs roughly 650 people per arm followed for 18 months. A low price is not a reason to take a drug on your own.
- **Cheap and backed by randomised trials:** treating blood pressure that is not under control (this lowers the chance of dementia; there is no evidence for people who already have it, or whose blood pressure is already controlled) and donepezil and memantine (they ease symptoms and do not change the course).
- **Worth testing in a trial, not proven, not for self-medication:** metformin, low-dose lithium (dangerous without monitoring), benfotiamine, butylphthalide and a few others.
- **Many popular options failed or caused harm when tested for preventing or treating Alzheimer’s** (semaglutide, statins started late in life to protect the brain, aspirin, NSAIDs, valaciclovir, fish oil and more). That says nothing against taking them for other conditions: do not stop a medicine your doctor prescribed.
- **Designing a new molecule from scratch is not realistic without a laboratory.**

## Languages

| Language | Web page |
|---|---|
| 简体中文 (original) | [open](https://chaoyue0307.github.io/alzheimers-solutions/zh-CN/) |
| English | [open](https://chaoyue0307.github.io/alzheimers-solutions/en/) |
| 日本語 | [open](https://chaoyue0307.github.io/alzheimers-solutions/ja/) |
| 한국어 | [open](https://chaoyue0307.github.io/alzheimers-solutions/ko/) |
| Deutsch | [open](https://chaoyue0307.github.io/alzheimers-solutions/de/) |
| Français | [open](https://chaoyue0307.github.io/alzheimers-solutions/fr/) |
| Español | [open](https://chaoyue0307.github.io/alzheimers-solutions/es/) |
| Русский | [open](https://chaoyue0307.github.io/alzheimers-solutions/ru/) |
| Português (Brasil) | [open](https://chaoyue0307.github.io/alzheimers-solutions/pt-BR/) |
| हिन्दी | [open](https://chaoyue0307.github.io/alzheimers-solutions/hi/) |

Translations were made by AI from the Chinese original and checked against it by a second AI reviewer. If wording differs, the Chinese original and the data files decide. Spotted a mistake? [Open an issue](../../issues/new/choose).

## Data

| File | Contents |
|---|---|
| [`data/claims.csv`](data/claims.csv) | 498 factual claims (low-cost drugs chapter) with the verifier’s verdict (388 confirmed, 74 corrected, 31 unverifiable, 5 refuted), source id and note |
| [`data/candidates.csv`](data/candidates.csv) | Every candidate assessed in round 2, with adjusted score, strongest argument against and the study that would settle it |
| [`data/additional-candidates.csv`](data/additional-candidates.csv) | Fifteen candidates added by the completeness check |
| [`data/raw/`](data/raw/) | Raw JSON from each round: the sweep, the adversarial verification and the review of the written chapter |

Data behind the other chapters is added with each chapter.

## How it was made, and its limits

Every chapter is made the same way: AI research agents search PubMed, ClinicalTrials.gov, guideline bodies and the web; separate agents try to refute each claim against its source; reviewers check the written chapter for accuracy, safety and readability; independent checkers audit each translation. The prompts are in [`methods/workflows/`](methods/workflows/) and explained in [`methods/README.md`](methods/README.md).

Limits: AI-compiled and not peer reviewed; most checks stopped at abstracts; some 2026 results rest on press releases or conference reports; prices are the weakest numbers; ChiCTR and CNKI were not searched systematically. No clinician, statistician or regulator has signed this off.

## Repository layout

```
guide/        chapters.json (order) and guide/<chapter>/<lang>.md, zh-CN.md is the original
data/         claims, candidates and raw outputs (CSV, JSON); manifest.json lists the downloads
methods/      the agent workflows used and a description of the method
site/         interface text per language, the ladder definition, CSS and JS
tools/        build.mjs (static site), md.mjs (Markdown renderer), check-translations.mjs, check-i18n.mjs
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

Guide, translations, interface text and data: [CC BY 4.0](LICENSE-CONTENT.md). Code: [MIT](LICENSE). Please cite using [CITATION.cff](CITATION.cff).
