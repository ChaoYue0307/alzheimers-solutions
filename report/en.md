# Cheap Alzheimer’s disease drug candidates: an evidence dossier and a path to verification

Date: 16 December 2026 | Version 1.0 | Two rounds of multi-agent searching and adversarial verification, then review by four reviewer agents

> **Please read first**: This is a review of research evidence, not medical advice. None of the drugs or doses mentioned here should be taken on your own; discuss any decision about medicines with your doctor. The figures come from literature and registries searched in real time and went through independent verification in the second round, but the compilers (AI agents) did not read each paper in full, so errors are still possible (see Section 7).

---

## The conclusions on one page

> Terms and abbreviations used in the text are explained in Section 0.

1. **No cheap drug has so far been proven to slow Alzheimer’s disease (AD) once it has been diagnosed.** Two rounds of searching covered more than a hundred drugs, vaccines, supplements and non-drug approaches, and reached the same conclusion.
2. **Even the expensive drugs are only marginally effective.** Over 18 months, patients given lecanemab worsened only 0.45 points less than those given placebo (the CDR-SB scale has a maximum of 18 points). A 2026 review by Cochrane (the international evidence-based medicine organisation) pooled 17 trials of 7 antibodies (5 of which had long since failed) and concluded that there was ‘almost no difference’ (low certainty of evidence); several peer-reviewed articles have rebutted this pooling. Looking at lecanemab and donanemab alone, the effect is real but small, with a risk of brain swelling (oedema) and brain bleeding, and whether early-stage patients should use them is a decision to weigh up with a specialist. The size of the antibody effect is itself small: for a cheap drug to match it, it would have to reliably achieve about 0.5 points across all patients, without brain swelling or brain bleeding, and a difference of that size may not be noticeable to patients and families; no cheap drug has done so to date.
3. **The tablets themselves are not where the cost lies; the proof is.** Metformin’s price under volume-based procurement (VBP, China’s national bulk-purchase scheme that cuts drug prices) is 0.015–0.03 yuan per tablet, and lithium carbonate costs about 8–16 yuan a month, but a low price does not mean a drug can be taken on your own. What is expensive is the clinical trial: to detect a 25% slowing, each group needs about 650 people followed for 18 months. So what ‘making a cheap drug’ really means is: **pick the right old drug, then carry out the trial.**
4. **Only two kinds of cheap drug have randomised-trial evidence today, and neither is a cure** (lifestyle interventions with very small effects are covered in Tier 2): lowering blood pressure in people whose blood pressure is not well controlled (to prevent dementia: in one Chinese trial about 1.1% versus 1.3% a year developed dementia, 15% fewer in relative terms, and about 7% fewer when several trials were pooled; there is no evidence for people who already have the disease or whose blood pressure is already at target); and donepezil and memantine (which relieve symptoms; 10–26 yuan a month).
5. **The candidates most worth testing in trials** (none has been proven effective; taking them on your own is not recommended, and lithium is especially dangerous): metformin and low-dose lithium carbonate (cheap prescription drugs); benfotiamine (its price and approval status in China could not be found); butylphthalide (already on the market; monthly cost estimated at several hundred yuan, not verified). Next come sodium benzoate (no approved oral medicine), B vitamins for people with high homocysteine, and mirodenafil (AR1001; not approved for AD, no price); vitamin E and the sartan-class blood pressure drugs (ARBs, or angiotensin receptor blockers) come after these.
6. **A long list of popular options has been ruled out by randomised trials, or shown to be harmful, for preventing or treating AD (4a)**: semaglutide, statins started late in life to protect the brain, aspirin, non-steroidal anti-inflammatory drugs (NSAIDs; a class of painkillers, not antibiotics), valaciclovir, fish oil, nicotine patches and others; long-term high-dose valaciclovir and deferiprone even made cognition worse. Others have no controlled evidence or can no longer be bought (4b). **This applies only to use for ‘brain protection’: if you are taking these drugs as prescribed for cardiovascular disease, diabetes, shingles, menopausal symptoms and so on (statins, aspirin, glucose-lowering drugs, antivirals, hormone therapy and so on), do not stop them on your own because of this table; ask your doctor first.**
7. **Designing a new molecule from scratch is unrealistic for individuals or small teams without a laboratory.** Industry figures are about US$5.7 billion and 13 years or more for each approved AD drug, with a historical failure rate of 99.6%.
8. **What you can do now is in Section 6**: for a family member, first check blood pressure, symptomatic drugs, eyesight and hearing with the doctor; to push a cheap drug forward, find a Grade A tertiary hospital (‘sanjia’, the top hospital grade in China) to collaborate with on a trial; if you want to do computational work, do virtual screening.

---

## 0. What this dossier can and cannot do

| Cannot | Can |
|---|---|
| Synthesise drugs, run animal experiments or human trials | Sift through the global evidence and point out which route is most likely to work |
| Guarantee that any candidate drug works | Design trials that could show that it works (or does not) |
| Replace a doctor in giving advice on medicines | Do computational work (virtual screening, re-analysis of data) and hand it to teams with laboratory facilities |

**Common terms**

- **CDR-SB**: the total score of the Clinical Dementia Rating scale (Sum of Boxes), 0–18 points, higher is worse. **Primary endpoint**: the measure specified in advance by a trial to decide whether it succeeds or fails. **ADAS-Cog**: a cognitive scale with a maximum of 70 points (11-item version) or 85 points (13-item version), higher is worse; a change of 2–3 points is usually regarded as small.
- **MCI**: mild cognitive impairment; people can mostly look after themselves in daily life, and some go on to develop dementia. **Symptomatic drugs**: drugs that only relieve symptoms, such as **cholinesterase inhibitors** (the donepezil family).
- **RCT**: randomised controlled trial. **Meta-analysis**: pooling several trials and analysing them again together. **HR / RR / OR**: three kinds of ‘risk ratio’ (hazard ratio, relative risk and odds ratio); a value below 1 means reduced risk, so an RR of 0.85 means about 15% lower; the figures in brackets are the 95% **confidence interval** (CI), and if it crosses 1 the result does not count as significant. **n**: number of people. **P**: below 0.05 is usually counted as significant. **Standard deviation**: how much individuals differ from one another. **Power**: the probability that a trial can detect an effect when the drug really works.
- **Platform trial / treatment arm**: several drugs share one placebo group, and each drug is called an ‘arm’. **Natural experiment**: a policy happens to divide people into two groups in similar circumstances, but not by random allocation. **Active comparator**: the control group is given another effective drug or vaccine.
- **Preprints** and **press releases / conference reports**: none has been through **peer review** (publication only after review by independent experts), and the details are often incomplete.
- **ARIA**: brain swelling (ARIA-E) or microbleeds that antibody drugs can cause. **APOE4**: the strongest genetic risk genotype for AD. **eGFR**: estimated kidney function; the lower, the worse. **VBP**: volume-based procurement, China’s national bulk purchasing of drugs, which cuts drug prices sharply. **Investigator-initiated clinical research**: research started by hospitals and doctors themselves, not intended for drug registration.
- **p-tau217**: a fragment of tau protein found in the blood; a blood draw can stand in for an expensive brain PET scan to confirm AD pathology; it is used only as an aid to diagnosis in people with symptoms and is not suitable for screening healthy people.
- **Mendelian randomisation (MR)**: using the genetic differences people are born with to simulate ‘taking a drug for life’, in order to judge cause and effect.

---

## 1. How high is the benchmark for ‘effective’?

| Drug | Effect | Main risks | Price in China |
|---|---|---|---|
| Lecanemab (anti-amyloid antibody) | CDR-SB worsened 0.45 points less (95% CI 0.23–0.67), 18 months, n=1,795 | Brain swelling (ARIA-E) 12.6%; pooled real-world rate of any ARIA (brain swelling or microbleeds) about 15% (about 10% in Asia, up to 25% in some US cohorts), about 1.3% symptomatic, about 34% in APOE4 homozygotes; rare fatal brain bleeding | 2,508 yuan/vial, about 130,000–196,000 yuan/year; not on the 2026 National Reimbursement Drug List (NRDL, the list of drugs covered by China’s basic medical insurance) |
| Donanemab (same class) | Worsened 0.70 points less, 76 weeks | Brain swelling 24% | No official price; pharmacy quotes of 5,500–6,990 yuan/vial; first-year cost estimated at 250,000–320,000 yuan |
| Donepezil (symptomatic drug) | ADAS-Cog improved by about 2.7 points (6 months); does not change the course of the disease; no effect in MCI | Higher risk of fainting (HR 1.76), slow heart rate; people already taking it should not stop on their own (see Tier 1) | VBP 0.44 yuan/tablet, about 13–26 yuan/month |
| Memantine (symptomatic drug) | Small benefit in the moderate-to-severe stage; no effect in the mild stage | Well tolerated | VBP 0.16 yuan/tablet, about 10 yuan/month |

A few additional points:

- The effect of the antibody drugs is below the commonly used ‘minimal clinically important difference’ (the smallest change that patients and families can feel; about 1 point in the MCI stage). In 2026 Germany’s Federal Joint Committee (G-BA) found that the two antibodies had ‘no proven added benefit’ (against best supportive care in people with MCI, and against cholinesterase inhibitors in people with mild dementia); on 10 December the manufacturer and the insurers reached a confidential price agreement, and lecanemab continues to be sold in Germany.
- In June 2026 China newly approved a symptomatic drug, octohydroaminoacridine succinate (Chinese name 琥珀酸安维吖啶; brand name Maoantong, 耄安通; also a cholinesterase inhibitor), which has been added to the 2026 NRDL; its phase 3 data have not yet been published.
- **Almost everything in 2025–2026 was a failure**: oral semaglutide (two phase 3 trials, n=3,808) and several new drugs including simufilam, ALZ-801 (that is, valiltramiprosate), diranersen and emestedastat all missed their primary endpoints; blarcamesine was withdrawn after the European medicines regulator recommended refusing approval; the domestically developed sodium oligomannate (GV-971) stopped being produced after its registration certificate expired in November 2024, and in August 2025 the NMPA (National Medical Products Administration, China’s drug regulator) refused its supplementary application.

---

## 2. Summary table by tier

The score (1–10; the higher, the more worthy of attention) combines the strength of the causal evidence, the size of the effect, safety in older people, and price and accessibility. A score of 8 or more requires repeatable causal evidence in humans, and **no item currently reaches 8.** The scores are judgements, not calculated results, and they include price, so they cannot be compared across tiers: a 4 in Tier 3 only means ‘worth running a trial’, and is far less reliable than memantine’s 5.

### Tier 1: randomised-trial evidence, and cheap

| Intervention | Score | Best evidence | Strongest counter-argument | Cost |
|---|---|---|---|---|
| Treating uncontrolled high blood pressure, with a target below 130/80 (the evidence comes from people with an average age of 63 who could look after themselves; the target should be relaxed for frail people or those aged 80 and over, see 3.1) | 7 | CRHCP trial in rural China: n=33,995, 4 years, all-cause dementia RR 0.85 (0.76–0.95); SPRINT-MIND: MCI HR 0.81 | Only one open-label trial reached significance, and its outcome was ‘all-cause dementia’ rather than AD; no evidence for people who already have the disease | Amlodipine 0.05–0.2 yuan/tablet |
| Donepezil / memantine | 6 / 5 | Several Cochrane reviews; the effect is repeatable | They relieve symptoms only, the effect is small, and they do not change the course of the disease; but people who are already taking them and tolerating them should not stop on their own (DOMINO-AD discontinuation trial, moderate-to-severe patients: after stopping donepezil, the risk of entering a care home in the first year roughly doubled, HR 2.09); see a doctor for dizziness, fainting or a heartbeat that is too slow | 10–26 yuan/month |

### Tier 2: cheap, low-risk, with independent reasons to do them anyway; brain benefit not settled

| Intervention | Score | Best evidence | Strongest counter-argument |
|---|---|---|---|
| Cataract surgery, hearing aids | 5 | Cataract surgery cohort: dementia HR 0.71 (0.62–0.83) | The cataract evidence is all observational; both hearing-aid RCTs (ACHIEVE and China’s CHOICE) missed their primary endpoints |
| Structured exercise and multidomain lifestyle | 5 | FINGER and U.S. POINTER: two positive RCTs | Very small effect (0.02–0.03 standard deviations per year); no trial has shown fewer cases of dementia |
| Cognitive training | 5 | ACTIVE trial, 20-year follow-up: speed training plus booster sessions, dementia HR 0.75 | The benefit appeared only in a subgroup defined after randomisation |
| Shingles vaccine | 4–5 | Welsh natural experiment: 3.5 percentage points fewer dementia diagnoses over 7 years (about 20% in relative terms) | A similar analysis in England found no effect; randomised trials will not have results until 2029–2030 (see 3.2) |
| Home continuous positive airway pressure (CPAP) machines for people with sleep apnoea | 4 | Non-randomised controlled studies and cohort studies | No randomised trial has been completed |

### Tier 3: the candidates most worth testing in trials (none proven; not recommended to take on your own)

The table below only shows which drugs are worth running trials on. It is not a suggestion that individuals try them: taking them on your own carries real risks, lithium above all. Among those with the same score of 4, they are ordered by the strength of the trial signal and by whether there have been new results recently.

| Candidate | Score | Best evidence | Strongest counter-argument | Price and accessibility | Next key milestone |
|---|---|---|---|---|---|
| Metformin | 4 | 80-person pilot RCT, partly positive; DPPOS follow-up (preprint): dementia OR 0.40, seemingly 60% fewer | Not peer reviewed, with very few cases (about 33 in the subgroup); two genetic studies gave opposite results; semaglutide was likewise favoured on observational evidence and failed in phase 3 | Cheap: prescription drug, VBP price 0.015–0.03 yuan/tablet; people without diabetes should not take it on their own | MAP (n=326) awaiting publication; AD-SMART 2030–31 |
| Low-dose lithium carbonate | 4 | São Paulo RCT (n=61, 2 years): benefit on CDR-SB | The independent LATTICE trial (n=80) missed all six primary endpoints (older people often cannot reach the target blood lithium level); results are mixed and have not been replicated | Cheap: prescription drug, about 8–16 yuan/month (0.25 g × 100 tablets about 25–52 yuan, weaker source); narrow safe range, do not take on your own | No large trial yet |
| Benfotiamine | 4 | 70-person pilot: less worsening on the CDR (p=0.034) | Primary endpoint not met (p=0.125) | About US$21–42/month in the US; price and approval status in China not found | BenfoTeam (n=406), after December 2027 |
| Butylphthalide (NBP) | 4 | EBMCI trial (n=270, MCI due to AD, 12 months): ADAS-cog12 difference of 2.04 points | After more than two years there is still only a conference abstract; abnormal liver function reported | Already on the market (stroke indication); estimated at several hundred yuan/month, not verified | Independent multicentre replication needed |
| Mirodenafil (AR1001) | 4 | Phase 3, monotherapy population (n=604): CDR-SB worsened 0.44 points less | Overall population (n=1,535) missed the target; press release only; development rights belong to AriBio/Fosun, patent status not verified | Cannot be bought: not approved for AD, no price | A second trial is needed |
| Sodium benzoate | 4 | Pooled analysis of 3 RCTs (n=306, mild AD): ADAS-cog difference of 2.13 points, with the effect coming mainly from one small trial | All from the same Taiwanese team; the benefit in MCI was seen only in women; another 97-person, 6-week trial showed no effect | No approved oral medicine; do not buy food-grade raw material on your own | Independent replication needed |
| B vitamins (only for MCI with high homocysteine) | 4 | VITACOG: rate of brain atrophy 0.76% versus 1.08% per year | Independent replication trial in Hong Kong (n=279): no effect on clinical endpoints | Cheap, over the counter, price not verified; do not take on your own, a doctor must assess you first | Multicentre trial needed |
| Vitamin E 2,000 IU/day (mild-to-moderate AD dementia) | 4 | TEAM-AD (n=613): slower decline in daily function | Not replicated by anyone in 12 years; no effect on cognition; 97% were men; haemorrhagic stroke signal | Over the counter, price not verified; do not take on your own; people using anticoagulants in particular must not | Independent replication needed |
| Candesartan and other ARBs (blood pressure drugs) | 4 | Two small phase 2 trials showed a signal | Five large trials (more than 50,000 people in total) found no effect on cognitive outcomes | Cheap prescription drugs (losartan about 22–30 yuan/month, Guangdong 2021 list; candesartan price not verified); not an AD treatment | A trial in people with a biomarker-confirmed diagnosis is needed |
| Homotaurine / ALZ-801 (APOE4 homozygotes only) | 3 | Phase 3: nominally significant in an MCI subgroup | The primary endpoints of both generations of the drug failed | Cannot be bought: not on the market | ORION-E4 (not yet registered) |

**Common options scoring 3** (the evidence is not enough to recommend them):

| Option | Evidence and problems |
|---|---|
| Probiotics | Pooled analysis of 10 RCTs (n=739): cognitive tests improved, but with very low certainty and no endpoint of conversion to dementia; an earlier positive meta-analysis has been retracted |
| Huperzine A (symptomatic) | Most trials have a high risk of bias, and the only rigorous US phase 2 trial (n=210) missed its primary endpoint; it belongs to the same class of cholinesterase inhibitors as donepezil and octohydroaminoacridine, so do not combine it with them (the risks of slow heart rate and fainting add up) |
| Ginkgo extract (symptomatic) | 2026 Cochrane review: possible small-to-moderate benefit in the dementia stage (low certainty), almost no effect in the MCI stage; the positive results mostly come from trials in which manufacturers took part |

Also scoring 3 are levetiracetam, atomoxetine, medium-chain triglycerides (MCT oil) and the daily multivitamin. Lithium orotate scores 2; the reason is given in 3.4.

### Tier 4: not worth spending money on to protect the brain

**The tables below assess only one use, ‘to prevent or treat Alzheimer’s disease’. If you are taking any of these drugs (for example statins, aspirin, glucose-lowering drugs, antivirals or hormone therapy) for another condition (cardiovascular disease, diabetes, infection, menopausal symptoms and so on), do not stop it on your own because of these tables; ask your doctor first.**

#### 4a Ruled out by randomised trials, or shown to be harmful

| Intervention | Result |
|---|---|
| Oral semaglutide | Two phase 3 trials (n=3,808, 104 weeks): no difference in CDR-SB; liraglutide also missed its primary endpoint |
| Statins started late in life (to protect the brain) | STAREE (n=9,971): composite endpoint of death, dementia or disability HR 0.94 (0.84–1.05), no effect; the result for dementia alone could not be verified; PREVENTABLE (20,000 people) is awaiting publication. Taking them for cardiovascular reasons is still beneficial |
| Aspirin, non-steroidal anti-inflammatory drugs (NSAIDs: painkillers such as naproxen and celecoxib, not antibiotics) | Several large prevention trials found no effect, and the risk of bleeding increased |
| Valaciclovir, deferiprone | Cognition was **worse** than with placebo in both. VALAD (valaciclovir, n=120, 78 weeks, 4 g per day): ADAS-Cog worsened by 3.93 points more; this differs from the short course used for shingles |
| Minocycline, doxycycline, rifampicin, hydroxychloroquine, etanercept, oxiracetam, idebenone | RCTs showed no effect (the first three were tested in two larger RCTs) |
| Fish oil / DHA | High-quality evidence shows no effect; more than 1 g a day increases the risk of atrial fibrillation |
| Vitamin D, curcumin, resveratrol, spermidine | RCTs showed no effect (only small trials for curcumin and spermidine); the resveratrol group lost more brain volume |
| Nicotine patches, sodium cromoglicate + ibuprofen, pioglitazone, intranasal insulin | Nicotine: MIND (n=348, 2 years, reported in September 2026) showed no effect; sodium cromoglicate plus ibuprofen: phase 3 (n=619) showed no effect; pioglitazone and intranasal insulin: phase 3 or phase 2/3 showed no effect |
| Postmenopausal hormone therapy (started after age 65) | WHIMS: the risk of dementia doubled |
| Methylene blue derivative HMTM | The phase 3 primary analysis was not met; still not approved in the UK |
| Ginkgo (used for prevention) | Two large trials (5,923 people in total) showed no effect |
| 40 Hz sound-and-light stimulation | The pivotal trial (n=673, November 2026) missed its primary endpoint |
| BACE1 inhibitors (a class of drugs that reduce amyloid production) | Several drugs made cognition worse |
| OGA inhibitors (aimed at tau protein) | Ceperognastat, the only one to complete a phase 2 trial, did not slow the disease; the high-dose group worsened faster and the low-dose group had no benefit |

#### 4b No controlled evidence supports them, or they can no longer be bought

These have not been ruled out by trials; rather, the evidence is insufficient or they cannot be bought. That does not mean they work, and it does not mean they do not work.

| Intervention | Current status |
|---|---|
| Sildenafil, tadalafil | No randomised trial of efficacy in AD; every observational and genetic design able to control for confounding showed no effect; the only short RCT to have measured cognition (tadalafil, 76 people with cerebral small vessel disease) found no difference |
| Bumetanide | No results from a randomised trial in AD (a 40-person trial has not been published); the only longitudinal analysis (a health-insurance cohort of 830,000 people) showed no effect |
| Rapamycin (sirolimus) | No controlled efficacy data; in two uncontrolled studies, markers of nerve damage actually rose; the REACH randomised trial (40 people) has not been published |
| Nicotinamide | Only one 47-person trial: the biomarker primary endpoint was not met, and CDR-SB was nominally favourable (p=0.03, uncorrected); the evidence is insufficient, and it has not been ruled out |
| Sodium oligomannate (GV-971) | The only phase 3 trial was positive but has not been replicated; production stopped after the registration certificate expired and it cannot be bought; a confirmatory trial will report in 2029 at the earliest |
| Deep cervical lymphatic–venous anastomosis | No controlled evidence; halted by China’s National Health Commission in July 2025 |
| Chinese patent medicines (proprietary traditional Chinese medicines: Tianzhi granules, Wujia Yizhi granules, Shenwu capsules, Sailuotong) | No placebo-controlled evidence yet in AD: the best trial of Tianzhi granules was in vascular dementia, the Shenwu capsule trial had no placebo group, and the phase 3 trials of Wujia Yizhi granules and Sailuotong have no results yet; the safety of long-term combined use has not been studied |
| Cerebroprotein hydrolysate (Cerebrolysin, intravenous infusion) | Pooled analysis of 6 placebo-controlled trials: cognition improved at 4 weeks but not significantly at 6 months; the trials are old and many were funded by the manufacturer |
| Piracetam | Cochrane: global impression improved, but there was no benefit on specific cognitive tests; the evidence does not support it |
| Nimodipine | Cochrane (12 weeks): cognitive tests improved but daily function did not; the short-term benefit is not enough to support long-term use |

---

## 3. The leading candidates in detail

### 3.1 Blood pressure control (prevention, not treatment)

- **Evidence**: in the CRHCP trial, village doctors treated people step by step with ordinary blood pressure drugs, in 326 villages, with 33,995 people over 4 years; blood pressure fell by a net 22/9 mmHg and all-cause dementia RR was 0.85 (0.76–0.95), but the benefit had almost disappeared in people aged 75 and over (RR 0.95, from a media report). The 7-year follow-up result (RR 0.85) currently exists only as a conference report from the European Society of Cardiology in 2026. SPRINT-MIND (n=9,361): dementia HR 0.83 (not significant), MCI HR 0.81 (significant). Pooled individual-participant data from 5 placebo-controlled trials: OR 0.87 (0.75–0.99); a meta-analysis of 12 trials gave OR 0.93 (0.88–0.98), about 7% fewer.
- **Evidence against**: in 2026, BPROAD (people with diabetes, lowering to 120 versus 140) found dementia or MCI HR 0.96, no effect. Most of the genetic evidence does not support a causal link between blood pressure and AD itself, but it is not consistent (one study suggested the opposite, OR 0.96). The reliable conclusion is ‘treat uncontrolled high blood pressure’, not ‘the lower the blood pressure, the better’.
- **For people who already have MCI or AD**: no randomised trial has shown that lowering blood pressure slows the disease, but stopping the drugs does not help either: in the DANTON trial, in care-home residents with moderate-to-severe dementia, serious adverse events after stopping were 36% versus 24% (the difference was not significant, and the trial was stopped early). Blood pressure drugs are also used to prevent stroke and heart disease; do not stop them or reduce the dose on your own.
- **Safety**: in people aged 75 and over, the intensive blood pressure treatment group had hypotension in 2.4% versus 1.4% and acute kidney injury in 5.5% versus 4.0%. Frail older people, those living in care homes, and those aged 80 and over should not have their systolic blood pressure lowered to below about 130; in such people, fractures (HR 2.42, and 3.28 in those with dementia), falls and fainting increase after a new blood pressure drug is added. The specific target is for the doctor to decide.
- **Choice of drug**: genetic data suggest that ACE inhibitors (the ‘pril’ drugs) may not be as good as ARBs (the ‘sartan’ drugs) or calcium channel blockers, but this is only a hypothesis (in ONTARGET, the only large head-to-head trial, the difference was not significant); there are clear reasons to use ACE inhibitors in heart failure, after a heart attack, or in kidney disease with protein in the urine, so do not refuse them, or switch drugs on your own, because of this.

### 3.2 Shingles vaccine

- **Evidence**: in Wales, eligibility for vaccination was set by date of birth, creating a natural control group; among 280,000 people over 7 years, vaccinated people had 3.5 percentage points fewer dementia diagnoses (about 20% fewer in relative terms). Australia and Ontario have similar analyses. Note: this study used the old live attenuated vaccine Zostavax (no longer sold in most countries), not Shingrix and not the domestically made Ganwei.
- **Two blows in 2026**: first, an independent team pointed out that the Australian and Canadian data imply a risk reduction among vaccinated people of 84%–177%, of which two figures are above 100%, which is mathematically impossible, and another is also implausibly large, so that only the Welsh estimate is reasonable; second, an analysis from England (preprint) in which the original authors took part showed that shingles fell but dementia did not change (−0.06 percentage points).
- **Recombinant vaccine (Shingrix)**: observational evidence only; when compared with recipients of other vaccines (an active comparator), the association shrinks to 0.73–0.86 (1 means no difference), and most of the studies involved the manufacturer.
- **Two randomised trials are under way, and both test Shingrix**: DAN-ZOSTER in Denmark (168,460 people, open-label, results in 2029) and the GlaxoSmithKline trial in Finland (35,000 people, placebo-controlled and blinded, results in 2030); the latter is more reliable.
- **Prices in China**: the domestic live attenuated vaccine ‘Ganwei’ launched at about 1,369 yuan, and Jiangxi cut the price to 464 yuan in December 2025; Shingrix costs about 3,260 yuan for the two doses. The domestic live vaccine has no dementia data; its overall efficacy is 57.6%, and the subgroup aged 70 and over was small (18.6%, interval −80.4% to 64.0%), so it can neither prove effectiveness nor prove ineffectiveness. Live vaccines are contraindicated in people with weakened immune function, so the recombinant vaccine should be chosen.
- **Judgement**: vaccination to prevent shingles is reasonable; the brain benefit cannot be treated as proven.

### 3.3 Metformin

- **Evidence**: an 80-person pilot trial in MCI without diabetes, in which one of the two primary measures was positive after adjustment. A DPPOS preprint of August 2026 (1,483 people followed up after 22–24 years) reported dementia OR 0.40 (0.17–0.97), but the cases were very few (about 33 in total across the three groups in the subgroup with p-tau217 data), overall cognition did not differ, and an analysis of the same cohort in 2017 was negative.
- **Evidence against**: two Mendelian randomisation studies reached opposite conclusions (one suggested lower risk, the other a 26% higher risk); two cohorts showed a higher risk of AD in people taking it; long-term use can lead to vitamin B12 deficiency (about 19% had low B12 after 5 years, versus 9.5% in the placebo group), and B12 deficiency itself impairs cognition.
- **Key milestone**: the MAP trial (n=326, 18 months) completed its main follow-up in April 2026 and has not yet been published.
- **Safety**: contraindicated when kidney function (eGFR) is below 30; starting it is not recommended at 30–45. Gastrointestinal side effects are common, and in the pilot trial only 10% of people could tolerate 2,000 mg/day. Older people without diabetes should not take it on their own.

### 3.4 Lithium

- **Evidence**: there is only one positive RCT (São Paulo, 61 people, blood lithium 0.25–0.5 mmol/L, 2 years, benefit on CDR-SB). The ‘two positive trials’ that are often cited are in fact the interim and final reports of the same trial.
- **Independent replication did not confirm it**: LATTICE (JAMA Neurology 2026, 80 people, 2 years) missed all six primary endpoints. But its blood lithium level only reached 0.17, far below the target; older people could not tolerate more than 300 mg/day, and even at a level of 0.17 there was more diarrhoea (29% versus 15%) and tremor (24% versus 15%). So it can be said neither that lithium does not work nor that a higher dose would work; all that can be said is ‘results are mixed and have not been replicated’.
- **Lithium orotate**: a 2025 paper in Nature showed it to be better than lithium carbonate in mice, and it has not been independently replicated in the 16 months since; a 2026 commentary in The British Journal of Psychiatry (with no new experiments) argued that it dissociates into lithium ions in the stomach and is no different from lithium carbonate. Of the three registered human trials, two (LiDS and LiO-AD) are short-term safety studies, and LIORA (NCT07947953, 200 people, 18 months) nominally tests efficacy but is run by a private clinic and is weakly designed. The lithium exposure from the 5 mg dose sold on the market is about one-seventh of that in LATTICE, and LATTICE itself did not detect an effect.
- **Safety (this is the key point)**: lithium carbonate is a prescription drug with a narrow safe range. In older people, long-term use requires monitoring of kidney function, thyroid, blood lithium, electrocardiogram, blood glucose and weight: in the 4-year follow-up of the São Paulo trial, the lithium group had more cases of raised thyroid-stimulating hormone, weight gain, new-onset diabetes and arrhythmia. Within a month of a newly added ACE inhibitor, the risk of hospital admission for lithium toxicity rises to 7.6 times, and to 5.5 times with a newly added loop diuretic; thiazide diuretics (such as hydrochlorothiazide) and NSAIDs (painkillers) can raise blood lithium by 25–40%, and these are exactly the drugs older people use most commonly.

### 3.5 Benfotiamine, butylphthalide, mirodenafil

- **Benfotiamine** (a fat-soluble precursor of vitamin B1): in the 70-person pilot, the primary endpoint ADAS-Cog worsened 43% less but not significantly (p=0.125), and the CDR worsened less (p=0.034). In 34 people who took it for 12 months, no obvious safety problem was seen, but the sample is too small, the safety of long-term high-dose use in older people is unknown, and buying it on your own is not recommended at present. BenfoTeam (n=406, 72 weeks) has finished enrolling, with results due after December 2027; the US retail price is about US$21–42 a month, and the price and approval status in China could not be found.
- **Butylphthalide (NBP)**: EBMCI trial (China, 270 cases of MCI due to AD, 200 mg three times a day, 12 months): ADAS-cog12 −1.30 versus +0.73, a difference of 2.04 points (P=0.0001). Weaknesses: since 2024 there has been only a conference abstract, and the other secondary endpoints have not been disclosed; abnormal liver function and nausea have been reported; there is no RCT in the AD dementia stage. It is already marketed in China (stroke indication); the monthly cost has not been verified and is estimated at several hundred yuan.
- **Mirodenafil (AR1001)**: in the POLARIS-AD phase 3 trial (n=1,535, 52 weeks, reported in November 2026), the overall population had a CDR-SB difference of −0.11 (P=0.40), which missed the target; in the population not also taking donepezil or memantine (n=604) it was −0.44 (P=0.027). The company says that the pre-specified significance threshold was 0.03 (0.02 for the overall population) and that by this threshold the target was met, but it could not be verified when that population was designated a primary endpoint, and the registry entry also defines ‘monotherapy’ differently from the company. Weaknesses: only a press release, with no confidence intervals; a phase 2 trial failed; genetic and cohort evidence for similar drugs does not support it. It is an erectile dysfunction drug marketed in South Korea since 2007; the rights to develop it for AD belong to AriBio and Fosun (Fosun holds the rights for mainland China, Hong Kong, Macao and ASEAN), and it could not be verified whether the patent has expired.

### 3.6 Key points on the remaining candidates

- **Sodium benzoate**: a food preservative that is also a D-amino acid oxidase inhibitor. The pooled analysis of three small RCTs was positive, but the effect came mainly from one of them, and all came from the same team; the benefit in MCI was seen only in 84 women, and 49 men showed no effect. The trials lasted at most 24 weeks; there are no data on the safety of long-term use of 750–1,000 mg/day in people aged 65 and over, and the sodium load in people with heart failure or kidney impairment has not been assessed.
- **B vitamins**: there is evidence of slower brain atrophy only in MCI with high homocysteine; a pooled analysis of trials involving 22,000 people showed no effect on cognition. The B6 dose in VITACOG (20 mg) exceeds the adult upper limit set in Europe in 2023 (12 mg; long-term excess can cause peripheral neuropathy); in two Norwegian randomised trials (6,837 people), folic acid plus B12 raised cancer incidence by 21% and cancer deaths by 38%.
- **Vitamin E**: the functional benefit in TEAM-AD (ADCS-ADL difference of 3.15 points) has not been replicated by anyone in 12 years. A meta-analysis of vitamin E trials showed an increase in haemorrhagic stroke (RR 1.22, 1.00–1.48; not specifically for 2,000 IU); 400 IU has been associated with more prostate cancer, 2,000 IU is five times that, and the long-term risk has not been quantified. People taking anticoagulants or antiplatelet drugs in particular should not take it on their own.

---

## 4. How to ‘make’ a cheap drug

### 4.1 The arithmetic

Taking the placebo group of the lecanemab phase 3 trial as the reference (worsening of 1.66 points over 18 months, standard deviation about 2.38), with two-sided α=0.05 (allowing a 5% false-positive rate):

| Effect to be detected | People per group (80% power) | Allowing for 20% dropout |
|---|---|---|
| Slowing of 40% | 202 | 253 |
| Slowing of 25% | 517 | 646 |
| Slowing of 20% | 808 | about 1,010 |

The effect of a cheap old drug is likely to be smaller than that of the antibody drugs; if it is only 10–15%, each group would need several thousand people.

### 4.2 Three cost-saving levers

1. **Use a blood draw instead of PET to screen participants.** An amyloid PET scan costs US$4,000–8,000 each, and screening accounts for 50–70% of the cost per participant (both figures from a 2020 white paper). The US already has four approved plasma tau tests. A conference abstract (ALTITUDE-AD) says that p-tau217 pre-screening could cut the screening budget from about US$25 million to about US$15 million, but the full text could not be read and there is no second source, so this is unverified. Poor kidney function inflates the values by 31–55%.
2. **Several drugs share one placebo group.** If 4 drugs share a control, the total number of people is about 38% lower than in 4 separate trials (5 groups versus 8); if a correction is made for multiple comparisons, the number per group has to increase, and the saving shrinks to about 10%.
3. **Pragmatic design.** The budget of the US PREVENTABLE trial (20,000 people) is about US$4,500 per planned participant, relying on mailing the drug and telephone follow-up, so it cannot be applied directly to the draft in 4.6.

No regulator accepts plasma p-tau217 as a surrogate endpoint (a laboratory measure standing in for a clinical outcome); semaglutide is a case in which biomarkers improved but there was no clinical benefit. So a blood test is used only to screen people and for interim judgements, and the final decision still rests on the clinical scales.

### 4.3 Existing platforms

- **AD-SMART (University College London, NCT07724132)**: recruitment began in July 2026; 1,200 people; a three-group comparison of placebo, atomoxetine (an old drug for attention-deficit hyperactivity disorder, ADHD) and metformin; 18 months; results due in 2030–31. Entry requires a positive or intermediate plasma p-tau217 value, or a positive amyloid PET scan or cerebrospinal fluid test. The candidate drugs were chosen by 9 experts who each voted for their top three (maximum 27 points): atomoxetine 15, metformin 14, levetiracetam and isosorbide mononitrate 7 each; this is a vote, not evidence of efficacy, and is unrelated to the scores in this report; atomoxetine scores only 3 in this report because the only trial found that looked at a clinical outcome (92 people, 2009) showed no effect. There is no public channel for nominating drugs; the only way is to contact the trial team directly. **Within the scope of this search (mainly ClinicalTrials.gov), this is the only phase 3 AD platform found that is currently running and is specifically testing cheap old drugs.**
- **The US ARPA-H platform** (ARPA-H is the US Advanced Research Projects Agency for Health): announced in October 2026, up to US$41 million over four years, aimed at people with normal cognition or mild impairment who already have early biomarker changes (leaning towards prevention), screening old drugs, natural products or AI-selected combinations, with p-tau217 as the main outcome measure. There is only one press release from the agency and no registration information yet.
- No comparable platform in China was found (the Chinese Clinical Trial Registry, ChiCTR, was not searched systematically).

### 4.4 How to do it in China

- **Regulation**: the Measures for the Administration of Investigator-Initiated Clinical Research Conducted by Medical and Health Institutions (National Health Commission document Guo Wei Ke Jiao Fa [2024] No. 32, in force from 1 October 2024). Interventional studies must be led by a tertiary hospital; off-label use of a drug must be led by a Grade A tertiary hospital and must meet conditions such as ‘serious disease, lack of effective or accessible treatment, preliminary evidence, and a safety basis for the dose’. Of these, ‘lack of effective or accessible treatment’ may be challenged (antibody drugs and symptomatic drugs are already approved) and has to be argued on the basis of ‘poor accessibility and small benefit’; the preliminary evidence and dose-safety basis for lithium are rather weak; and the approval status and labelled dose of benfotiamine in China have not been verified. The study must also undergo a scientific review that includes external experts and be registered on the national platform; participants must not be charged; insurance must be taken out for participants and a mechanism for compensation for injury established (Article 37). Studies of this kind cannot be used for drug registration, and even a positive result cannot directly change the drug label.
- **Funding**: the specific topics and amounts in the relevant 2026 guidelines of the National Natural Science Foundation of China could not be verified; the 2026 guidelines of the Beijing municipal joint fund have only one key AD topic (non-invasive diagnosis plus ethnic-minority medicine, 1,000,000–3,000,000 yuan), which is not a good fit for trials of old drugs. Charitable funds usually only cover a phase 2-sized study (the US Alzheimer’s Drug Discovery Foundation, ADDF, gives up to US$5 million), and phase 3 needs government funding.
- **Data protection**: the rules on the protection of drug trial data that came into force in May 2026 give improved new drugs 4 years of protection, but they protect only new data that demonstrate a ‘clear clinical advantage’, and cannot stop other generic drugs from being used off-label.

### 4.5 The last mile: who changes the drug label

No manufacturer is willing to pay to apply for a new indication for an old drug. The UK’s medicines repurposing programme is the clearest precedent found, but since it was set up in 2021 only one approval could be verified (anastrozole in 2023, for preventing breast cancer), and that came after phase 3 evidence; in May 2026 the US Food and Drug Administration (FDA) invited comments on repurposing old drugs, with no follow-up yet; and of the 9 projects in a European pilot, only 1 led to an approval.

### 4.6 A concrete draft trial design

If the goal is to test cheap drugs in China, one workable design is the following (a draft that clinicians, statisticians, an independent data safety monitoring committee and an ethics committee would need to finalise):

- **Population**: aged 55–85, MCI or mild AD dementia, plasma p-tau217 positive, eGFR >45 (stricter for the lithium arm, for example eGFR ≥60). **Exclude**: people taking ACE inhibitors, loop diuretics, thiazide diuretics or long-term NSAIDs (there are no data on ARBs, so they must be assessed strictly); people who have used an antibody drug within the past 26 weeks (the approach used in AD-SMART).
- **Treatment arms** (sharing one placebo group; everyone receives the trial drug or placebo on top of usual care, donepezil and memantine continue as usual and participants are stratified accordingly; at informed consent the option of the approved antibody drugs is explained, and nobody is required to give up or stop existing treatment in order to take part in the trial):
  1. Low-dose lithium carbonate, titrated slowly according to tolerability (starting with a small dose and increasing it step by step), with a target blood lithium of 0.25–0.5 mmol/L (the average in the São Paulo trial was about 0.39), and with a maximum dose and rules for dose reduction and stopping. The lesson of LATTICE: if the target concentration is not reached, it amounts to not having tested the drug at all, and older people often cannot tolerate more than 300 mg/day; so a 3–6-month feasibility run-in period should come first, and enrolment should be widened only after confirming that most people can reach the target safely.
  2. Metformin extended-release tablets (whether this arm is kept depends on the MAP result).
  3. Benfotiamine 600 mg/day (its approval status in China and the labelled dose must be confirmed first).
  4. Butylphthalide (there is already an EBMCI signal; independent replication is needed).
- **Primary endpoint**: CDR-SB at 18 months. Secondary endpoints: ADAS-Cog13, daily function, plasma p-tau217, magnetic resonance imaging (MRI).
- **Interim analysis and monitoring**: an independent data safety monitoring committee reviews the safety of each arm at regular intervals, with pre-specified criteria for stopping an arm early on safety grounds, and at 12 months drops any treatment arm that shows no activity; the capacity to give informed consent is assessed at enrolment, and consent is signed jointly by the participant and the carer. In the lithium arm, kidney function, thyroid, blood lithium, electrocardiogram, blood glucose and weight are checked regularly, and if an ACE inhibitor, thiazide diuretic or loop diuretic is newly added during the trial, or diarrhoea or dehydration occurs, blood lithium is rechecked immediately and the dose is reduced or stopped; in the metformin arm, B12 and kidney function are checked; in the butylphthalide arm, liver function.
- **Size**: aiming to detect a 25% slowing needs about 650 people per arm, about 3,250 across the five arms; aiming for 40% needs about 250 per arm, about 1,250 in all. These figures are not corrected for multiple comparisons and do not allow for unequal allocation of people between arms; with a Bonferroni correction for 4 comparisons (tightening the significance threshold according to the number of comparisons), they become about 920 per arm (about 4,600 in all) and about 360 per arm (about 1,800 in all) respectively. A 40% effect is larger than that of any approved drug (lecanemab is 27%) and is an optimistic assumption; if the true effect is only 10–15%, neither size could detect it, and the 1,250-person design is suitable only as a first stage with rules for expansion.
- **Cost**: the cost of the drugs is negligible, but there is no reliable cost benchmark for the trial as a whole, and no public costs for investigator-initiated trials in China were found. The roughly US$4,500 per person for PREVENTABLE relies on mailed drugs and telephone follow-up, with no blood-test screening, MRI, face-to-face rating scales or blood lithium monitoring; this draft needs all of these, so the real cost could be several times as high or even an order of magnitude higher, and the figures of US$5.6 million (1,250 people) and US$14.6 million (3,250 people) calculated on that basis are only lower bounds.

### 4.7 Timeline of results due over the coming years

The nearest milestones: the result of the metformin MAP trial (may be published at any time); PREVENTABLE (statins in people aged 75 and over, 20,000 people, after the end of 2026), an independent check on the negative STAREE result; the lithium orotate dose study (Massachusetts General Hospital, mid-2027, which will answer only the safety question); benfotiamine BenfoTeam (after December 2027), the next cheap-candidate result with a clear date; the Danish and GlaxoSmithKline Finnish shingles vaccine trials (2029 and 2030); the GV-971 confirmatory trial (2029 at the earliest); and AD-SMART (2030–31).

---

## 5. Designing new molecules from scratch: a reality check

**Conclusion: for individuals or small teams without a laboratory, this route does not lead to a drug.** Production cost has never been the bottleneck: a generic small molecule costs only a few fen (hundredths of a yuan) per tablet; the bottleneck is development and trials.

- Industry costs of AD drug development: about US$79 million for phase 1, US$141 million for phase 2 and US$462 million for phase 3; counting the failures, about US$5.7 billion and 13 years or more for each approved drug. The failure rate of the 413 AD trials in 2002–2012 was 99.6%.
- There are currently no data to support the idea that ‘AI makes drug development cheaper’: for AI-first companies, the median from founding to entering phase 1 is 6.5 years and US$187 million raised; the phase 2 success rate is 19.5%, and so far none has been approved.
- The targets with the strongest genetic evidence are either already occupied by large companies or have no usable pharmacological tools yet. The table below is written for readers who know medicinal chemistry, and others can skip it; in one sentence: the easiest place for an outside team to start is INPP5D (public fragment structures and assay methods exist). The scores are unrelated to those in Section 2.

| Target | Genetic support | Current status | Feasibility for outside teams (1–10) |
|---|---|---|---|
| INPP5D / SHIP1 | Moderate | About 100 public fragment crystal structures and open assay methods; no clinical candidate; whether to inhibit or activate it is still disputed | 6 |
| PLCG2 (mimicking the protective variant) | Strong, with a clear direction | The screening platform is public; no lead compound | 5 |
| APOE4, TREM2, SORL1 / retromer, γ-secretase modulators | Strong (APOE4 the strongest) | APOE4 has only tool compounds, and everything in clinical development is a biologic; the only oral TREM2 agonist belongs to Sanofi (phase 2 under way; the antibody route has failed); SORL1 has only one old, weak compound; among γ-secretase modulators Roche leads, and has reached phase 3 in combination therapy | 4 |
| BACE1 (amyloid production), OGA (tau modification) | BACE1 has genetic support (APP A673T), OGA only indirect support | The whole class of BACE1 inhibitors made cognition worse; in the 3 mg group of the OGA inhibitor ceperognastat, progression was 32% faster | 2–3 |
| BIN1, PICALM, MS4A | Strong | BIN1 and PICALM have domain structures but no druggable pocket, and MS4A does not even have a structure; none of the three has an assay method for screening or tool compounds | 1–2 |

**Genuinely useful things that can be done without a laboratory:**

1. Run an ultra-large-scale virtual screen against INPP5D (public fragment structures PDB 5RW2–5RYL plus the free Enamine REAL database of 16.1 billion compounds) and hand 50–200 purchasable candidates to an academic laboratory that already has an assay system (such as the TREAT-AD centre). The cost is computing power plus the purchase of compounds, roughly US$10,000 to a few tens of thousands of US dollars, with assay costs extra.
2. Systematically re-analyse public data (such as the AD Knowledge Portal) to answer ‘should INPP5D be inhibited or activated?’ A clear answer could change the direction in which others invest their experiments.
3. Build an open dossier of AD targets: line up the more than 950 nominated targets on Agora with existing compounds, structures and trial results, and mark the gaps.
4. Fund rather than found a company: put money or analysis into open projects at existing laboratories.

---

## 6. Next steps: three routes

**A. If this is for a family member or yourself** (none of the steps below requires buying any ‘brain-protecting drug’)

1. **Take them to an outpatient clinic** (neurology or a memory clinic): check with the doctor whether blood pressure is at target (the target should be relaxed for frail people or those aged 80 and over; do not add or reduce drugs on your own), whether donepezil or memantine is suitable, whether an early-stage patient is suitable for an antibody drug, whether eyesight and hearing need correcting, and whether there is sleep apnoea.
2. **Ask the doctor or pharmacist to go through all the medicines and health supplements being taken**: whether anticholinergic drugs and benzodiazepine-type sleeping pills can be reduced or stopped (the evidence is weak; this must be done under guidance, and you should not stop them on your own). People with a confirmed diagnosis can ask about cognitive stimulation activities (a pooled analysis of 37 trials found cognitive test scores about 2 points higher; the effect is small).
3. **Do not take any of the Tier 3 candidates on your own**, especially lithium (a prescription drug with a narrow safe range that interacts with commonly used blood pressure drugs); the same goes for things that can be bought off the shelf, such as vitamin E and B vitamins.
4. **Tier 4 only says that these things are not worth buying for brain protection.** If you are taking any of those drugs as prescribed for another illness (for example statins, aspirin or glucose-lowering drugs), or are taking donepezil, memantine or blood pressure drugs, do not stop them on your own; ask your doctor first.
5. **When someone recommends Chinese patent medicines, cerebroprotein hydrolysate, piracetam, nimodipine, ginkgo, huperzine A or probiotics**, first check them against the 4a and 4b tables in Section 2 and the ‘Common options scoring 3’ table, and ask your doctor; do not combine huperzine A with donepezil.
6. **If you want to take part in a clinical trial**: search for recruiting trials by city and ‘Alzheimer’s disease’ on the Chinese Clinical Trial Registry (chictr.org.cn), the NMPA’s drug clinical trial registration and information disclosure platform (chinadrugtrials.org.cn) or ClinicalTrials.gov, and ask the doctor in charge whether a trial is suitable.

**B. If you want to really push a cheap drug forward**: first write a 2–3-page outline (which drug, why, the population, the endpoints), arrange to meet the lead researcher of the memory clinic or neurology department at a Grade A tertiary hospital and ask them to lead; then expand the draft in 4.6 into a full protocol with a sample-size calculation, and first seek funding for a small phase 2 trial (charitable funds usually only cover phase 2, and phase 3 relies on government funding, see 4.4); you could also write directly to the University College London team of AD-SMART with a proposal.

**C. If you want to do computational drug discovery**: start with item 1 or 2 of Section 5 and hand the results to the TREAT-AD centre or an academic laboratory that already has an assay system; the goal is a list of candidates or a re-analysis paper.

---

## 7. Methods and limitations

**How it was done**

- Two rounds of searching: in the first round, 9 agents each took one angle (efficacy benchmarks, old drugs, lithium and nutrients, vaccines, the situation in China, genetics, small molecules in development, the path to trials and so on), searching PubMed, ClinicalTrials.gov, ChEMBL and the web in real time, with about 870 queries, producing 108 candidate profiles and 139 brief assessments. In the second round, 10 independent verifiers re-retrieved each source by topic and went through it item by item looking for errors, while 2 more agents filled gaps and assessed the new-molecule route, with about 1,200 queries.
- Verification results: of 498 claims, 388 were confirmed, 74 corrected, 31 could not be verified and 5 were refuted. No fabricated reference numbers were found. The errors were mainly omissions of contrary evidence and over-optimistic wording, and the report uses the corrected versions.
- Review: four reviewer agents (two checking facts, one checking safety and ethics, one checking from the point of view of an ordinary reader) raised 110 findings in total, and this version has been revised accordingly.

**Limitations**

- The compilers (AI agents) did not read each paper in full; most checks stopped at the abstract, and some full texts are behind paywalls.
- Many results from 2026 come only from press releases or conference reports and have not been peer reviewed: the mirodenafil phase 3 trial, the 7-year dementia result of CRHCP, emestedastat, the 40 Hz trial, diranersen and others.
- Prices in China mostly come from compilations by brokerages or from financial media, and some are VBP prices from several years ago; the prices of butylphthalide, lithium carbonate, benfotiamine, B vitamins and vitamin E could not be reliably verified. ‘Neither antibody is on the 2026 NRDL’ is inferred from three consistent sources; the complete list was not read directly.
- ChiCTR, CNKI (China National Knowledge Infrastructure, the main Chinese academic database) and Wanfang (another Chinese academic database) were not searched systematically, so trials published only in Chinese may have been missed.
- Late in the second round the web-search quota ran out, so news from the second half of 2026 announced only at conferences may have been missed; the scores are overall judgements, and different people would give results that differ by 1–2 points.
- A screen for retracted studies in this field was carried out (Lesné 2006, several papers by Masliah, a Chinese trial of folic acid plus DHA, a probiotics meta-analysis and others). A spot check of 40 cited references for retraction notices and expressions of concern found no problems, and a further 8 records could not be read; the remaining references were not checked one by one.

---

## 8. Main references and registration numbers

Plain numbers are PubMed identifiers (PMIDs); NCT numbers are clinical trial registration numbers, and DOIs are article identifiers.

**Benchmarks**
Lecanemab CLARITY AD: 36449413 | Donanemab TRAILBLAZER-ALZ 2: 37459141 | Cochrane anti-amyloid antibodies (2026): 41985900; rebuttal articles: 42405563, 42625495 | Donepezil Cochrane: 29923184 | Memantine Cochrane: 30891742 | Cholinesterase inhibitors and fainting: 19433698 | DOMINO-AD: 26515660 | Semaglutide EVOKE: 41865758 | Liraglutide ELAD: 41326666 | Ceperognastat: 42441396

**Blood pressure**
CRHCP dementia outcome: 40258956 | CRHCP cardiovascular outcome: 36871573 | SPRINT-MIND: 30688979; 7-year follow-up 39819096 | Individual-participant-data meta-analysis: 36282295 | Meta-analysis of 12 trials: 32427305 | BPROAD cognitive outcome: 43020520 | SPRINT aged 75 and over: 27195814 | Blood pressure treatment and fractures in care homes: 38648065 | DANTON: 38970547 | ONTARGET cognition: 20980201 | CALIBREX: 32761160 | CEDAR: 36440097

**Vaccines**
Wales: 40175543 | Australia: 40267506 | Ontario: 41579903 | Kivimaki critique: 42754179 | England preprint: DOI 10.64898/2026.07.20.26358345 | DAN-ZOSTER: NCT07485283 | GlaxoSmithKline Finland trial: NCT07502560

**Metformin and metabolic drugs**
Pilot RCT: 26890736 | DPPOS preprint: 42620159 | MAP: NCT04098666 | AD-SMART: NCT07724132; selection method 42186115 | MR: 35902387, 40064559 | STAREE: 42670961

**Lithium**
São Paulo trial: 21525519, 30947755; 4-year follow-up 25093483 | LATTICE: 41770546 | Aron et al., Nature 2025: 40770094; commentary in The British Journal of Psychiatry: 42312809 | Lithium toxicity and co-medication in older people: 15086664 | Massachusetts General Hospital lithium orotate study: NCT07940335; LIORA: NCT07947953

**Other candidates**
Benfotiamine pilot: 33074237; BenfoTeam: NCT06223360 | Butylphthalide EBMCI: DOI 10.1002/alz.088925 | Mirodenafil POLARIS-AD: NCT05531526 | Sodium benzoate: 39450675, 41858175 | VITACOG: 20838622, 21780182; Hong Kong trial: 31787369; Norwegian folic acid plus B12 trial: 19920236 | Vitamin E TEAM-AD: 24381967; vitamin E meta-analysis: 21051774 | ALZ-801: 41015981 | Probiotics: 43003143 | Huperzine A: 24086396 | Ginkgo Cochrane (2026): 41641880 | Cerebroprotein hydrolysate: 25832905 | Piracetam: 11405971 | Nimodipine: 12137606 | Tianzhi granules: 32054507

**Negative results**
Valaciclovir VALAD: 41405855 | Deferiprone: 39495531 | Nicotine MIND: NCT02720445 | Sodium cromoglicate plus ibuprofen: 42920249 | Hearing aids ACHIEVE: 37478886; CHOICE: 42804222 | Nicotinamide: 39671543

**Non-drug interventions**
Cataract surgery: 34870676 | U.S. POINTER: 40720610 | FINGER: 25771249 | ACTIVE 20 years: 41669119 | Cognitive stimulation Cochrane: 39804128 | Lancet Commission on dementia 2024: 39096926

**Development costs and routes**
AD development costs: 34581499 | AD trial failure rate: 25024750 | Track record of AI-first drug development: 42874241 | Genetic support and probability of approval: 38632401 | Prevalence of dementia in China: 33271079; costs: 29433981 | Measures for the administration of investigator-initiated clinical research in China: Guo Wei Ke Jiao Fa [2024] No. 32
