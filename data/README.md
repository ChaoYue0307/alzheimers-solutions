# Data

Everything behind the chapter on low-cost drugs (`guide/low-cost-drugs/`). Data for the other chapters is added with each chapter. All files are open under CC BY 4.0 (see [`../LICENSE-CONTENT.md`](../LICENSE-CONTENT.md)). The content was produced by AI agents and can contain errors; the `verdict` columns say how much each claim was tested.

## `claims.csv` (498 rows)

One row per factual claim that the round-2 verifiers re-checked against PubMed, ClinicalTrials.gov, ChEMBL and the web.

| Column | Meaning |
|---|---|
| `batch` | The verification theme: `bp`, `zoster`, `metabolic`, `lithium`, `pde5_pipeline`, `nutrients`, `cns_immune`, `benchmark`, `china`, `trial_path` |
| `candidate` | The drug or intervention the claim is about |
| `claim` | The claim, as first written in round 1 |
| `verdict` | `confirmed` (388), `corrected` (74), `unverifiable` (31) or `refuted` (5) |
| `source_id` | PMID, NCT number, DOI or URL the verifier used |
| `verifier_note` | What the verifier found. For `corrected` rows this holds the corrected fact; always read it before quoting a `claim` |

## `candidates.csv` (91 rows)

Every candidate (or group of candidates) assessed in round 2.

| Column | Meaning |
|---|---|
| `batch` | Verification theme |
| `candidate` | Drug or intervention |
| `adjusted_score_1to10` | Score after adversarial checking. 1 to 10: strength of causal evidence in people × size of effect × safety in older adults × price and availability. 8 or more needs repeatable human evidence; none reached it |
| `verdict` | The verifier's judgement in a few sentences |
| `strongest_argument_against` | The best reason to doubt it |
| `study_that_would_settle_it` | The study that would settle the question |

The same candidate can appear in more than one batch. The scores in the report (section 2) are the authoritative ones; they were set after reading all batches.

## `additional-candidates.csv` (15 rows)

Candidates added by the round-2 completeness check (for example cataract surgery, hearing aids, exercise, cognitive training, sodium benzoate, CPAP, probiotics, Cerebrolysin), with best human evidence, null evidence, safety in older adults, approximate monthly cost and a score.

## `raw/`

The unedited structured output of each round, as JSON.

| File | Round | What |
|---|---|---|
| `round1-sweep.json` | 1 | Nine research angles; 108 candidate dossiers and 139 short notes, with citations |
| `round2-verification.json` | 2 | Twelve batches: ten adversarial verification batches, the completeness critic (including retractions and missed 2026 events) and the de novo design reality check |
| `round3-review.json` | 3 | 110 findings from the four reviewers of the written report |

Local file paths were removed from these files; nothing else was changed.
