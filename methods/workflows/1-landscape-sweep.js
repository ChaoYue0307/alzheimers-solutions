export const meta = {
  name: 'ad-cheap-drug-landscape',
  description: 'Parallel evidence sweep for low-cost Alzheimer disease drug candidates across 9 independent angles',
  phases: [{ title: 'Sweep', detail: '9 researchers, one evidence angle each, live PubMed / ClinicalTrials.gov / web' }],
}

const PREAMBLE = `You are a biomedical evidence researcher on a team building a rigorous dossier answering: "Which LOW-COST interventions have the best real human evidence of treating, slowing or preventing Alzheimer's disease (AD), and what would it take to prove one works?" Today's date is 2026-12-16. Your final output is consumed by a program, not read by a human.

TOOLS — first load them with ONE ToolSearch call using this exact query:
select:WebSearch,WebFetch,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__search_articles,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__get_article_metadata,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__get_full_text_article,mcp__2177c48e-e8bd-4b92-a43d-6470546232a9__search_trials,mcp__2177c48e-e8bd-4b92-a43d-6470546232a9__get_trial_details,mcp__e87a9310-7126-42b7-aee1-dd9ae06cdc9f__drug_search,mcp__e87a9310-7126-42b7-aee1-dd9ae06cdc9f__get_mechanism
(0bf82c28… = PubMed, 2177c48e… = ClinicalTrials.gov, e87a9310… = ChEMBL. If WebFetch is not returned, rely on WebSearch and PubMed full text. PubMed queries must be short keyword queries, max ~5 terms, not sentences.)

RULES
- Evidence hierarchy: RCTs > natural experiments / quasi-experiments > Mendelian randomisation > target-trial emulations > cohort studies > animal/cell data. Lead with the best human evidence.
- The field moved a lot in 2025-2026. For every candidate, explicitly search for the newest status (results posted, trial terminated, regulatory decision, retraction, failed replication). Sort PubMed by pub_date for at least one query per candidate.
- Every quantitative claim must carry an identifier you actually retrieved in this session (PMID, NCT id, DOI or URL). Anything you state from memory without confirming it must be prefixed "UNVERIFIED:".
- Report null and negative trials as prominently as positive ones. No hype. If the honest answer is "this does not work", say so.
- Cost: give the approximate real-world monthly cost of the cheapest legitimate form (USD; add China RMB if you can find it).
- Keep every text field under ~70 words. Return at most 12 candidates, ranked by promise_score (best first). Put anything else worth a mention in others_briefly.
- promise_score (1-10) = your honest probability-weighted value of this as a CHEAP and EFFECTIVE AD intervention: strength of causal human evidence x plausible effect size x safety in the elderly x cost/accessibility. A score of 8+ needs replicated human causal evidence. Animal-only evidence caps at 3.
- Do not write any files. Do not put any personal information in any query.

YOUR ANGLE
`

const ANGLES = [
  {
    key: 'benchmark',
    prompt: `BENCHMARK — what "effective" means today and what it costs. Cover: (1) approved disease-modifying drugs (lecanemab, donanemab; aducanumab history) — effect size on CDR-SB and other endpoints, ARIA rates, deaths, real-world uptake, list price in US / EU / China, monitoring costs, subcutaneous forms; (2) symptomatic drugs (donepezil, rivastigmine, galantamine, memantine) — effect sizes and generic cost; (3) EVERY phase 3 (or pivotal phase 2/3) AD readout from Nov 2024 to Dec 2026: oral semaglutide (EVOKE/EVOKE+), AR1001/mirodenafil (POLARIS-AD), valiltramiprosate/ALZ-801 (APOLLOE4), blarcamesine, remternetug, trontinemab, gantenerumab/DIAN-TU, simufilam, masitinib, hydromethylthionine (HMTM), buntanetap, tau agents (BIIB080, E2814), and any others you find. For each give the actual primary-endpoint result. Treat each drug as a "candidate" entry so we have the bar that a cheap drug must clear. Also state in angle_summary the minimal clinically important difference debate for CDR-SB.`,
  },
  {
    key: 'metabolic_cv',
    prompt: `REPURPOSED METABOLIC AND CARDIOVASCULAR GENERICS. Cover at least: metformin (MAP trial NCT04098666 results if out; UCL AD-SMART NCT07724132), GLP-1 receptor agonists (semaglutide EVOKE failure; liraglutide ELAD; generic liraglutide/semaglutide availability), SGLT2 inhibitors (empagliflozin, dapagliflozin), pioglitazone (TOMMORROW), statins, antihypertensives (ARBs such as telmisartan/candesartan/losartan, calcium channel blockers incl. nilvadipine NILVAD, ACE inhibitors), INTENSIVE BLOOD PRESSURE CONTROL as an intervention (SPRINT-MIND; the China Rural Hypertension Control Project dementia outcome published ~2025 — get exact numbers), bumetanide (APOE4), intranasal insulin (SNIFF), aspirin (ASPREE), CETP inhibitor obicetrapib p-tau217 signal, cilostazol, PCSK9 inhibitors, allopurinol/urate. For each: best RCT evidence on cognition/dementia incidence/AD biomarkers, with numbers.`,
  },
  {
    key: 'lithium_nutrients',
    prompt: `LITHIUM, VITAMINS, NUTRIENTS AND SUPPLEMENTS. Cover at least: lithium in all forms — carbonate (Forlenza trials; LATTICE NCT03185208 results), microdose lithium (Nunes), lithium orotate (Aron et al., Nature 2025, lithium deficiency; MGH trial NCT07940335), AL001, drinking-water lithium epidemiology, renal/thyroid safety in the elderly at low dose; benfotiamine (Gibson pilot; BenfoTeam phase 2 status/results); B vitamins/homocysteine (VITACOG and its omega-3 interaction); omega-3/DHA (incl. APOE4 trials such as PreventE4); vitamin D; multivitamin (COSMOS-Mind/COSMOS-Web); nicotinamide, NR, NMN; creatine; MCT/ketone esters/tricaprilin; Souvenaid/Fortasyn (LipiDiDiet); homotaurine/tramiprosate as a supplement; curcumin; resveratrol; melatonin; citicoline; urolithin A; spermidine; ginkgo EGb761; huperzine A. Give real trial numbers and be ruthless about small-trial hype.`,
  },
  {
    key: 'infection_immune',
    prompt: `VACCINES, ANTI-INFECTIVES AND IMMUNE MODULATORS. Cover at least: herpes zoster vaccination — live (Zostavax) natural experiments in Wales (Eyting et al., Nature 2025), Australia, any 2025-2026 replications (Ontario, US, etc.) and the Cell 2025 paper on effects in people already living with dementia; recombinant vaccine (Shingrix; Taquet Nat Med 2024); the AS01 adjuvant hypothesis (RSV vaccine Arexvy signal); BCG (bladder-cancer cohorts; any RCT); influenza, Tdap, pneumococcal vaccines; any prospective RCT of a vaccine for dementia now registered. Antivirals (valacyclovir VALAD result; Taiwanese/Swedish cohorts); antibiotics (minocycline MADE; doxycycline/rifampicin; gingipain inhibitor atuzaginstat); NRTIs (lamivudine, emtricitabine); JAK inhibitors (baricitinib); TNF blockers (etanercept, XPro1595/pegipanermin MINDFuL); NSAIDs (ADAPT, INTREPAD); montelukast; sargramostim/GM-CSF; low-dose IL-2; colchicine; hydroxychloroquine; TREM2 agonist failures. Quantify effect sizes and scrutinise healthy-vaccinee bias.`,
  },
  {
    key: 'neuro_geroscience',
    prompt: `CNS GENERICS, PDE5 INHIBITORS AND GEROSCIENCE DRUGS. Cover at least: levetiracetam/AGB101 (HOPE4MCI, LEV-AD, ILiAD, LAPSE); riluzole and troriluzole; rasagiline; atomoxetine (and why UCL AD-SMART NCT07724132 chose it); sildenafil/tadalafil cohorts and AR1001/mirodenafil POLARIS-AD phase 3 (Nov 2026 readout — get details); rapamycin/sirolimus trials (REACH, ERAP, others); senolytics dasatinib+quercetin (SToMP-AD); nilotinib, bosutinib; methylene blue/LMTM/HMTM (LUCIDITY; regulatory status); trazodone; orexin antagonists (suvorexant, lemborexant — amyloid/tau CSF trials, prevention trials); sodium phenylbutyrate+taurursodiol (PEGASUS); fasudil; edaravone; lenalidomide; hormone therapy (estradiol timing hypothesis, 2025-2026 evidence); allopregnanolone; cannabinoids; low-dose naltrexone; xanomeline-trospium (for AD psychosis, not modification). Give real numbers; flag which are off-patent and cheap.`,
  },
  {
    key: 'china',
    prompt: `CHINA-SPECIFIC LANDSCAPE (the requester is in China and wants something affordable there). Search in both English and Chinese (use Chinese queries in WebSearch, e.g. "仑卡奈单抗 价格 医保", "多奈单抗 价格", "甘露特钠 九期一 停产 复产", "阿尔茨海默病 新药 III期 中国 2026", "带状疱疹疫苗 价格 痴呆"). Cover: (1) NMPA-approved AD drugs, their current China prices, NRDL (国家医保目录) and 商保创新药目录 status for lecanemab and donanemab as of 2026; VBP (集采) prices of donepezil, memantine, rivastigmine, galantamine, metformin, lithium carbonate; (2) GV-971/sodium oligomannate — approval lapse, the terminated global GREEN MEMORY trial, any 2025-2026 status; (3) China-origin or China-popular candidates with RCT evidence: DL-3-n-butylphthalide (NBP) for MCI/AD, huperzine A, octohydroaminoacridine succinate, ginkgo, gastrodin, TCM formulas with registered phase 3, domestic anti-amyloid antibodies and other domestic pipeline; (4) the 2025 NHC ban on lymphatic-venous anastomosis surgery for AD (as a cautionary tale); (5) Chinese RCT/cohort evidence on cheap prevention (China Rural Hypertension Control Project dementia results; FINGER-type trials); (6) zoster vaccine availability and price in China (Shingrix; domestic live vaccine 感维) and coverage rate; (7) how an investigator-initiated trial (IIT) of a repurposed generic is set up and regulated in China, and realistic funding channels (NSFC, 科技创新2030 脑科学与类脑研究, local programmes).`,
  },
  {
    key: 'genetics_pharmacoepi',
    prompt: `HUMAN CAUSAL EVIDENCE WITHOUT RCTs, AND SYSTEMATIC REPURPOSING SCREENS. Cover: (1) drug-target Mendelian randomisation for AD of cheap-drug targets (antihypertensive targets, HMGCR/NPC1L1/PCSK9/CETP, SGLT2, GLP1R, metformin targets/AMPK, IL6R, TNF, PDE5A, GSK3B, etc.) — which have genetic support and which do not; (2) systematic pharmacoepidemiology and repurposing screens: the DREAM study, Cheng-lab network-medicine nominations (sildenafil, bumetanide, etc.) and their replication failures, large claims/EHR screens and systematic reviews 2024-2026 (e.g. Underwood et al. 2025 on antimicrobials, vaccines and anti-inflammatories), target-trial emulations for GLP-1RA, SGLT2i, metformin, TNF inhibitors, zoster vaccines; (3) the 2025 Delphi consensus on priority repurposing candidates for AD (Alzheimer's Society / Exeter group) — get the exact shortlist and rationale; (4) the general statistic on how human genetic support changes clinical success probability; (5) lessons where strong observational signals failed in RCTs (statins, NSAIDs, HRT, semaglutide) — what distinguishes signals that survive. In candidates, list the interventions with the strongest non-RCT causal evidence, with effect sizes and the specific design that makes them credible.`,
  },
  {
    key: 'pipeline_small_molecules',
    prompt: `NOVEL ORAL SMALL MOLECULES THAT COULD BE CHEAP TO MAKE. Start from the newest annual "Alzheimer's disease drug development pipeline" review (Cummings et al., 2025 and 2026 editions in Alzheimer's & Dementia: TRCI) and ClinicalTrials.gov phase 2/3 listings. For oral small molecules in phase 2b/3 or recently read out — blarcamesine (EMA outcome), valiltramiprosate/ALZ-801 and its cheap relative homotaurine, buntanetap, hydromethylthionine, masitinib, AR1001/mirodenafil, CT1812/zervimesine, neflamapimod, bezisterim/NE3107, simufilam (failed), fosgonimeton, varoglutamstat, OGA inhibitors, troriluzole, nilotinib BE, piromelatine, tricaprilin, obicetrapib, semaglutide, xanomeline, sabirnetug is NOT small-molecule so skip antibodies except to note cost — report: latest efficacy result with numbers, chemistry complexity / expected cost of goods, patent status and expiry, and whether a cheap generic-like version is plausible. Also identify which validated or genetically supported AD targets (e.g. TREM2, APOE4, PLCG2, tau aggregation, GSK3, sigma-1, p38a, LRRK2, NLRP3, OGA, CD33, MS4A, SORL1/retromer, TYK2) currently have NO good cheap small molecule — i.e. where de novo design would matter most.`,
  },
  {
    key: 'trial_path',
    prompt: `HOW A CHEAP DRUG ACTUALLY GETS PROVEN AND REACHES PATIENTS. This angle is about feasibility, not a specific molecule. Cover with real, cited numbers: (1) the cheapest credible trial designs for an AD repurposing candidate in 2026: plasma p-tau217 for screening/enrichment and as a pharmacodynamic endpoint, regulatory stance of FDA/EMA/NMPA on biomarkers as surrogate endpoints, sample sizes needed for CDR-SB or dementia-conversion endpoints at 18-24 months, decentralised/remote cognitive endpoints, cost per participant; (2) existing platform trials that accept repurposed generics and how arms get nominated: UCL AD-SMART (NCT07724132), Alzheimer's Tau Platform, DIAN-TU, PSP/ALS platform analogues (MND-SMART, HEALEY), any Chinese platform; (3) funders that pay for generic-drug AD trials (ADDF, NIA, Alzheimer's Society, Alzheimer's Association Part the Cloud, Cure Alzheimer's Fund, Wellcome, Gates Ventures/AD Data Initiative, China NSFC) with typical grant sizes; (4) regulatory routes to add an AD indication to an off-patent drug (US 505(b)(2), EMA repurposing pilot, UK Medicines Repurposing Programme, China new-indication category) and the incentive problem; precedents where non-profits got a generic repurposed; (5) prevention arithmetic from the 2024 Lancet Commission (share of dementia attributable to modifiable risks) and which of those levers are pharmacological and cheap (BP, LDL, diabetes, vaccination, hearing, vision). In candidates, list the concrete designs/platforms/funders as entries (name = the design or platform; put cost and timelines in the fields that fit; use category "trial infrastructure").`,
  },
]

const SCHEMA = {
  type: 'object',
  properties: {
    angle_summary: { type: 'string', description: 'The 5-8 most important conclusions of this angle, plain and unhyped, under 250 words' },
    candidates: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          category: { type: 'string', description: 'e.g. repurposed generic, vaccine, supplement, novel small molecule, biologic, non-drug intervention, trial infrastructure' },
          mechanism: { type: 'string' },
          best_human_evidence: { type: 'string', description: 'Design, n, endpoint, effect size with CI/p, year, identifier' },
          evidence_level: { type: 'string', enum: ['positive_phase3_rct', 'mixed_or_subgroup_phase3', 'positive_phase2_rct', 'negative_rct', 'natural_experiment', 'mendelian_randomization', 'observational', 'preclinical_only', 'not_applicable'] },
          negative_or_null_evidence: { type: 'string' },
          genetic_or_mechanistic_support: { type: 'string' },
          safety_in_elderly: { type: 'string' },
          approx_monthly_cost: { type: 'string' },
          ip_and_availability: { type: 'string' },
          ongoing_trials: { type: 'string', description: 'NCT ids, phase, expected readout' },
          key_uncertainties: { type: 'string' },
          promise_score: { type: 'integer', minimum: 1, maximum: 10 },
          citations: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string', description: 'PMID:xxxx, NCTxxxx, DOI or URL actually retrieved' },
                supports: { type: 'string', description: 'The specific claim this source supports, under 30 words' },
              },
              required: ['id', 'supports'],
            },
          },
        },
        required: ['name', 'category', 'mechanism', 'best_human_evidence', 'evidence_level', 'negative_or_null_evidence', 'safety_in_elderly', 'approx_monthly_cost', 'key_uncertainties', 'promise_score', 'citations'],
      },
    },
    others_briefly: { type: 'array', items: { type: 'string' }, description: 'One line each: name — verdict — identifier' },
    surprises: { type: 'string', description: 'Anything from 2025-2026 that contradicts common belief or that the team may not know' },
    gaps: { type: 'string', description: 'What you could not find or verify' },
  },
  required: ['angle_summary', 'candidates', 'others_briefly', 'surprises', 'gaps'],
}

phase('Sweep')
log(`Launching ${ANGLES.length} researchers`)
const results = await parallel(ANGLES.map(a => () =>
  agent(PREAMBLE + a.prompt, { label: `sweep:${a.key}`, phase: 'Sweep', schema: SCHEMA })
    .then(r => ({ angle: a.key, result: r }))
))
const ok = results.filter(Boolean).filter(r => r.result)
const failed = ANGLES.map(a => a.key).filter(k => !ok.find(r => r.angle === k))
if (failed.length) log(`Angles with no result: ${failed.join(', ')}`)
log(`${ok.length}/${ANGLES.length} angles returned; ${ok.reduce((n, r) => n + r.result.candidates.length, 0)} candidate entries`)
return { ok, failed }
