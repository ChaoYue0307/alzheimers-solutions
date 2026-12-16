# How the guide is made

Every chapter is made with the same recipe, run as multi-agent workflows in Claude Code (the `Workflow` tool): research agents gather evidence, separate agents try to refute each claim, the chapter is written only from claims that survived, reviewers audit the written chapter, and independent checkers audit each translation. The scripts are in
[`workflows/`](workflows/). They are included so you can see exactly what each agent was asked, and so you can
adapt them. They are JavaScript for that tool and will not run on their own; local paths were replaced by
`<repo>` and `<scratch>`.

## Chapter: low-cost drugs (the first chapter, finished first)

| Step | Script | What happened |
|---|---|---|
| 1 | `1-landscape-sweep.js` | Nine research agents, each with a different angle (benchmark drugs, metabolic and cardiovascular, lithium and nutrients, infection and immunity, neuro-geroscience, China, genetics and pharmacoepidemiology, pipeline small molecules, trial pathway), searched PubMed, ClinicalTrials.gov, ChEMBL and the web. Output: [`data/raw/round1-sweep.json`](../data/raw/round1-sweep.json). |
| 2 | `2-adversarial-verification.js` | Ten verifiers, one per theme, tried to refute every claim from step 1, correct numbers and look for missed evidence. A completeness critic searched for missed candidates and retractions. A separate agent assessed designing a new molecule from scratch. Output: [`data/raw/round2-verification.json`](../data/raw/round2-verification.json) and [`data/claims.csv`](../data/claims.csv). |
| 3 | `3-report-review.js` | After the Chinese chapter was written, four reviewers (accuracy of the front half, accuracy of the back half, safety and ethics, lay readability) produced structured findings. Output: [`data/raw/round3-review.json`](../data/raw/round3-review.json). (Paths inside the scripts point to `guide/low-cost-drugs/zh-CN.md`, where the report now lives.) |
| 4 | `4-report-revision.js` | One editor applied the findings; a second, independent agent checked every high and medium finding and audited every number and identifier against the previous version. |
| 5 | (translation) | Translations were made from the Chinese original, each by one agent and then checked by a second against the original. Structure and numbers are checked by `tools/check-translations.mjs`. |

## Evidence rules the agents were given

- Evidence order: randomised trials, then natural experiments, then Mendelian randomisation, then target-trial emulations, then cohort studies, then animal and cell work.
- Every quantitative claim had to carry an identifier the agent had actually retrieved (PMID, NCT, DOI or URL). Anything from memory had to be marked unverified.
- Negative and null trials had to be reported as prominently as positive ones.
- The score (1 to 10) combines strength of causal evidence in people, size of effect, safety in older adults and price. A score of 8 or more needs repeatable human evidence; none reached it.

## What was and was not checked

- Verification tally for the 498 claims: 388 confirmed, 74 corrected, 31 unverifiable, 5 refuted. No fabricated identifier was found among the ones re-checked.
- Most checks read abstracts and registry records. Many full texts are behind paywalls.
- Some 2026 results are known only from press releases or conference reports, and the report says so where it matters.
- Prices are the weakest numbers. ChiCTR and CNKI were not searched. The web-search budget ran out late in round 2.
- Nobody with clinical, statistical or regulatory responsibility has signed this off. Treat it as a well-organised starting point for people who do that work.
