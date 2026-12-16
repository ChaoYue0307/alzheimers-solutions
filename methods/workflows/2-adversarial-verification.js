export const meta = {
  name: 'ad-cheap-drug-verify',
  description: 'Adversarially re-check the evidence for each themed batch of low-cost Alzheimer candidates, plus a completeness critic and a de novo design reality check',
  phases: [
    { title: 'Verify', detail: '10 adversarial fact-checkers, one themed batch each, re-retrieving every source' },
    { title: 'Gaps', detail: 'completeness critic for missed candidates + de novo small-molecule route reality check' },
  ],
}

const DIR = '<scratch>/verify/'
const TOOLS = `TOOLS — load them with ONE ToolSearch call using this exact query:
select:WebSearch,WebFetch,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__search_articles,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__get_article_metadata,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__get_full_text_article,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__lookup_article_by_citation,mcp__2177c48e-e8bd-4b92-a43d-6470546232a9__search_trials,mcp__2177c48e-e8bd-4b92-a43d-6470546232a9__get_trial_details
(0bf82c28… = PubMed, 2177c48e… = ClinicalTrials.gov. If WebFetch is not returned, use WebSearch and PubMed. PubMed queries must be short keyword queries of at most ~5 terms.)`

const VERIFY_PREAMBLE = (file) => `You are an ADVERSARIAL FACT-CHECKER for a medical evidence dossier on LOW-COST Alzheimer's disease (AD) interventions. Today's date is 2026-12-16. A researcher produced the entries in the input file. Treat every claim as wrong until you have re-retrieved its source yourself. Your final output is consumed by a program, not read by a human.

INPUT: Read the JSON file ${DIR}${file}.json with the Read tool (page through it if it is long). It holds "entries" (candidate dossiers with citations), "others" (one-line verdicts) and "context" (the researcher's summary, surprises and admitted gaps).

${TOOLS}

METHOD
1. Pull out the decision-relevant claims: every headline effect size, every trial result (positive or null), every 2025-2026 event, every regulatory or price fact, anything sourced only to a press release or trade press, and anything marked UNVERIFIED. Check at least 25 claims, prioritising the ones a reader would act on.
2. For each claim re-retrieve the cited source independently (PubMed record by PMID, ClinicalTrials.gov record by NCT id, or the web page). Check: does the identifier exist and is it the paper described; are n, effect size, CI, p, endpoint and direction exactly right; is it peer-reviewed, a preprint or a press release; has it since been corrected, retracted or contradicted. Many cited items are dated 2026: they may be real, mislabeled or invented — confirm each.
3. Verdict per claim: "confirmed" (you saw the source yourself and it matches), "corrected" (source exists but the dossier's numbers or wording are wrong — give the right ones), "unverifiable" (could not retrieve — say what you tried), "refuted" (source does not exist or says the opposite). Never mark confirmed from memory.
4. Then hunt for what the researcher missed: contrary trials, failed replications, newer results, safety signals in people over 65, drug interactions. Try to close the gaps the researcher admitted in context.gaps, and answer the SPECIFIC QUESTIONS below.
5. For each main candidate give an adjusted promise_score (1-10 = causal human evidence x plausible effect size x safety in the elderly x cost/accessibility; 8+ needs replicated human causal evidence; animal-only evidence caps at 3), the strongest argument against it, and the single study that would settle it.
Keep each text field under ~80 words. Do not write any files. Put no personal information in any query.

SPECIFIC QUESTIONS FOR THIS BATCH
`

const BATCHES = [
  { key: 'bp', q: `(a) Find the CRHCP dementia paper (He J et al., Nature Medicine 2025): exact n, follow-up, all-cause dementia RR and CI, cognitive-impairment-no-dementia RR, absolute rates, achieved BP, serious adverse events (falls, syncope, hypotension, kidney injury). (b) Is the 7-year CRHCP result peer-reviewed or only an ESC 2026 presentation? (c) SPRINT-MIND exact HRs for probable dementia and MCI, and any extended follow-up. (d) Does a BPROAD cognitive-outcome paper (BMJ, Nov 2026) exist, and what exactly did it find? (e) Confirm the individual-participant-data meta-analysis (OR 0.87). (f) Candesartan/telmisartan/losartan trials in MCI or AD (CEDAR, CALIBREX, SARTAN-AD, HEART, RADAR): exact results; does ANY RCT show an ARB slows AD itself? (g) Mendelian randomisation on ACE inhibitors vs ARBs: how solid? (h) Does BP lowering help people who ALREADY have MCI or AD, and what are the risks of over-lowering in the frail or over-80s?` },
  { key: 'zoster', q: `(a) Verify the exact numbers in Eyting et al. (Nature 2025, Wales), the Australian natural experiment (JAMA 2025) and the Ontario analysis. (b) Does the Kivimaki et al. 2026 critique (PMID 42754179) exist; what exactly does it argue; what did the original authors reply (PMIDs 42456670-42456672)? (c) Verify both randomised trial registrations (NCT07485283 DAN-ZOSTER; NCT07502560 GSK Finland): design, n, primary endpoint, comparator, expected readout. (d) Recombinant vaccine: Taquet et al. Nat Med 2024 and the KPSC cohort numbers, including active-comparator results. (e) Evidence for any effect in people already diagnosed with dementia (PMID 41338191). (f) China: verify the price of the domestic live vaccine Ganwei (百克生物 感维) incl. the cut to about RMB 464, Shingrix price and approved age range in mainland China, and coverage; search in Chinese. (g) Safety of live zoster vaccine in the elderly and the immunocompromised.` },
  { key: 'metabolic', q: `(a) Search hard for results of the MAP metformin trial NCT04098666 (CTAD 2026, AAIC 2026, medRxiv, registry). (b) Does the DPPOS dementia analysis (preprint, Aug 2026; OR 0.40) exist; how many events; what are its limits? (c) Verify EVOKE/EVOKE+ (Lancet 2026, PMID 41865758) numbers. (d) Verify STAREE (NEJM Oct 2026, PMID 42670961) numbers and whether a dementia-only result was reported. (e) Verify the liraglutide ELAD publication and its primary/secondary results. (f) AD-SMART NCT07724132: metformin dose, population, primary endpoint, readout. (g) Any RCT of an SGLT2 inhibitor with cognitive endpoints in MCI/AD. (h) Metformin: conflicting Mendelian randomisation, B12 deficiency and renal cautions in the elderly, and whether any RCT in NON-diabetic AD patients showed clinical benefit (Luchsinger 2016; Koenig 2017). (i) Generic semaglutide price in India and regulatory status of Chinese generics.` },
  { key: 'lithium', q: `(a) Exact results of Forlenza 2011 and Forlenza 2019 (n, dose, serum level, endpoints, effect sizes) and Nunes 2013 (n, design, weaknesses). (b) Does the LATTICE paper (JAMA Neurology 2026; NCT03185208) exist; exact coprimary outcomes, achieved serum level, tolerability, dropouts. (c) Aron et al., Nature 2025: key human and mouse claims; any independent replication or published criticism; verify the 2026 British Journal of Pharmacology critique of lithium orotate. (d) All registered human trials of lithium orotate or low-dose lithium for MCI/AD (NCT07940335 and others) with design and readout dates. (e) Meta-analyses of lithium RCTs in MCI/AD. (f) Drinking-water and prescription-registry epidemiology (Kessing 2017; UK cohort Chen 2022) with effect sizes. (g) Safety of long-term low-dose lithium over age 65: kidney, thyroid, falls, and the interactions with ACE inhibitors, ARBs, thiazides and NSAIDs that raise lithium levels. (h) Price and availability of lithium carbonate in China (碳酸锂片/缓释片), and whether lithium orotate is legally sold there.` },
  { key: 'pde5_pipeline', q: `(a) POLARIS-AD (AR1001/mirodenafil, NCT05531526): verify from at least two independent sources n, overall CDR-SB result, the monotherapy-stratum result, whether that stratum was truly prespecified with alpha allocated, safety, and whether anything peer-reviewed or preprinted exists; verify Chinese rights (Fosun option) and whether mirodenafil is sold generically in Korea and at what price. (b) APOLLOE4 (valiltramiprosate; PMID 41015981): exact primary and subgroup results; status of ORION-E4; the older Alphase tramiprosate phase 3. (c) HMTM: LUCIDITY primary results, the active-control problem (PMID 41917677), MHRA status and the alleged MHRA reprimand of TauRx (two researchers gave different dates — find the real record). (d) Blarcamesine: EMA refusal and withdrawal dates. (e) Sildenafil/tadalafil: the NIH DREAM Medicare analysis, the cis-Mendelian-randomisation studies, any RCT with cognitive endpoints. (f) Verify ceperognastat (JAMA 2026, DOI 10.1001/jama.2026.12768), emestedastat XanaMIA, simufilam (PMID 41500915), buntanetap phase 3 timing, masitinib confirmatory trial status. (g) Verify the target-landscape claims: oral TREM2 agonist SAR448851 (NCT07688213), Roche oral NLRP3 inhibitor RG6434, and that no small molecule for APOE4/PLCG2/SORL1/CD33/MS4A is in AD clinical trials.` },
  { key: 'nutrients', q: `(a) VITACOG exact results (atrophy rate, cognition, the homocysteine and omega-3 subgroup analyses) and the pooled B-vitamin meta-analysis in ~22,000 people. (b) Vitamin E TEAM-AD (Dysken, JAMA 2014): exact effect, the memantine and combination arms, and the safety debate about 2000 IU/day (all-cause mortality meta-analyses, bleeding, SELECT prostate cancer). (c) COSMOS-Mind / COSMOS-Web / COSMOS-Clinic and the pooled meta-analysis; verify the 2026 COSMOS biomarker paper. (d) Benfotiamine pilot (Gibson 2020; PMID 33074237) exact numbers and BenfoTeam NCT06223360 status. (e) Verify PreventE4 (2026) and other DHA trials. (f) Verify the 2026 Cochrane review on ginkgo and the GEM/GuidAge trials. (g) Huperzine A: best meta-analysis and the ADCS trial; quality concerns. (h) Nicotinamide NEAT, nicotinamide riboside, MCT/ketogenic trials, Souvenaid LipiDiDiet, melatonin meta-analysis. (i) Folic acid (with or without DHA) RCTs in Chinese MCI: quality and replication.` },
  { key: 'cns_immune', q: `(a) Atomoxetine phase 2 (Levey et al., Brain 2022): exact biomarker and clinical results; the 2026 emulation study; the AD-SMART rationale paper (PMID 42186115) and how arms were ranked. (b) Levetiracetam: HOPE4MCI exact results, the 6-RCT meta-analysis, Vossel 2021. (c) Orexin antagonists: Lucey et al. 2023 and registered prevention trials. (d) Riluzole (Matthews et al., Brain 2021) and troriluzole T2 Protect AD. (e) Rapamycin human AD data. (f) VALAD valacyclovir (JAMA 2026? PMID 41405855): verify carefully the claim that cognition WORSENED versus placebo, with exact numbers. (g) Minocycline MADE, doxycycline/rifampicin, ADAPT/INTREPAD NSAID trials. (h) XPro1595 MINDFuL and AL002 INVOKE-2 (PMID 41787076). (i) Lamivudine/NRTI human data; low-dose IL-2 RCT; sargramostim pilot. (j) Menopausal hormone therapy: the 2026 meta-analysis and WHIMS. (k) Trazodone and the antidepressant emulation (PMID 41473419).` },
  { key: 'benchmark', q: `(a) Re-verify CLARITY AD and TRAILBLAZER-ALZ 2 primary numbers, ARIA rates and deaths. (b) Does the Cochrane review of anti-amyloid antibodies (April 2026, PMID 41985900) exist; exact pooled results, GRADE wording, and published criticism of it. (c) Germany G-BA decisions on lecanemab and donanemab (2026) and current NICE status. (d) China: current price per vial and per year of lecanemab (仑卡奈单抗) and donanemab (多奈单抗), outcome of the 2026 国家医保目录 negotiation and the 商保创新药目录 for both — search in Chinese and report the date of your source. (e) Real-world ARIA and discontinuation data incl. the Chinese cohort (PMID 42557932). (f) Cochrane numbers for donepezil, rivastigmine, galantamine, memantine; China VBP prices of donepezil and memantine. (g) Verify each 2026 failure: diranersen/BIIB080 CELIA, posdinemab AuTonomy, sabirnetug ALTITUDE-AD, emestedastat; status of trontinemab phase 3 and remternetug TRAILRUNNER-ALZ 1 results. (h) What "time saved" estimates exist for lecanemab/donanemab and who produced them.` },
  { key: 'china', q: `Search in Chinese as well as English. (a) GV-971 (甘露特钠/九期一): non-renewal date, production halt, Fosun deal, relaunch outlook. (b) Verify the claimed NMPA approval on 25 June 2026 of octohydroaminoacridine/amviacridine succinate (琥珀八氢氨吖啶): brand, indication, phase 3 evidence, price — or show that it did not happen. (c) NBP (丁苯酞) in MCI/AD: the EBMCI trial and other RCTs with exact results. (d) The NHC notice banning lymphatic-venous anastomosis for AD (July 2025): find the primary source. (e) The NHC rule on investigator-initiated clinical research (《医疗卫生机构开展研究者发起的临床研究管理办法》): effective date and the requirements that matter for a generic-drug AD trial. (f) Funding: the 2026 脑科学与类脑研究 call and NSFC — AD-relevant topics and typical award sizes. (g) The May 2026 China drug data-protection rules: verify existence and terms. (h) China prices (集采/VBP or retail) for lithium carbonate, metformin, amlodipine, candesartan, telmisartan, atomoxetine, levetiracetam, donepezil, memantine, benfotiamine, vitamin E, folic acid/B12. (i) Availability and price of a plasma p-tau217 test in China. (j) Chinese AD/dementia prevalence and annual cost per patient (Jia Jianping et al.). (k) Outcomes of Chinese multidomain trials (MIND-China, CHINA-IN-MUDI) if published.` },
  { key: 'trial_path', q: `(a) AD-SMART (NCT07724132; rationale paper PMID 42186115): design, arms and doses, inclusion (how p-tau217 is used), primary endpoint, interim/stage rules, sample size per arm, readout, how drugs were shortlisted and how a new arm can be proposed. (b) Verify the claim "four FDA-cleared blood tests by Aug 2026" — list each test with clearance date. (c) Verify the ARPA-H biomarker-guided AD prevention platform (Oct 2026, $41M). (d) PREVENTABLE cost per participant. (e) Recompute independently the sample size per arm for an 18-month RCT with CDR-SB primary to detect 25% and 40% slowing at 80% and 90% power, stating the placebo change and SD you took from CLARITY AD / TRAILBLAZER-ALZ 2 and adding 20% dropout; and for a 24-month MCI-to-dementia conversion endpoint. (f) Verify UK Medicines Repurposing Programme (anastrozole), the FDA May 2026 repurposing RFI, the EMA pilot outcome, and China's May 2026 data-protection rules. (g) Get the full 2024 Lancet Commission table of population attributable fractions for all 14 risk factors. (h) Verify typical award sizes for ADDF, Part the Cloud, NIA trial awards, Alzheimer's Society/ARUK. (i) Does any regulator accept plasma p-tau217 or amyloid PET as a surrogate for a NON-antibody drug?` },
]

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    claims: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          candidate: { type: 'string' },
          claim: { type: 'string', description: 'The claim as the dossier states it' },
          source_id: { type: 'string' },
          verdict: { type: 'string', enum: ['confirmed', 'corrected', 'unverifiable', 'refuted'] },
          note: { type: 'string', description: 'Correct numbers if corrected; what you tried if unverifiable; source type (peer-reviewed / preprint / press)' },
        },
        required: ['candidate', 'claim', 'source_id', 'verdict', 'note'],
      },
    },
    missed_evidence: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          finding: { type: 'string' },
          id: { type: 'string' },
          why_it_matters: { type: 'string' },
        },
        required: ['finding', 'id', 'why_it_matters'],
      },
    },
    answers_to_specific_questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string', description: 'The letter and a few words' },
          answer: { type: 'string', description: 'Up to ~120 words with numbers' },
          ids: { type: 'string' },
          confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['question', 'answer', 'ids', 'confidence'],
      },
    },
    per_candidate: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          adjusted_promise_score: { type: 'integer', minimum: 1, maximum: 10 },
          verdict: { type: 'string', description: 'One honest paragraph' },
          strongest_argument_against: { type: 'string' },
          study_that_would_settle_it: { type: 'string' },
        },
        required: ['name', 'adjusted_promise_score', 'verdict', 'strongest_argument_against', 'study_that_would_settle_it'],
      },
    },
    overall_note: { type: 'string', description: 'How trustworthy was this batch overall; systematic errors found' },
  },
  required: ['claims', 'missed_evidence', 'answers_to_specific_questions', 'per_candidate', 'overall_note'],
}

const CAND_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    candidates: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          category: { type: 'string' },
          mechanism: { type: 'string' },
          best_human_evidence: { type: 'string' },
          negative_or_null_evidence: { type: 'string' },
          safety_in_elderly: { type: 'string' },
          approx_monthly_cost: { type: 'string' },
          key_uncertainties: { type: 'string' },
          promise_score: { type: 'integer', minimum: 1, maximum: 10 },
          ids: { type: 'string', description: 'PMIDs / NCT ids / URLs actually retrieved' },
        },
        required: ['name', 'category', 'mechanism', 'best_human_evidence', 'negative_or_null_evidence', 'safety_in_elderly', 'approx_monthly_cost', 'key_uncertainties', 'promise_score', 'ids'],
      },
    },
    retractions_and_integrity: { type: 'string', description: 'Retractions or integrity findings relevant to AD drug claims, with identifiers' },
    missed_2026_events: { type: 'string' },
  },
  required: ['summary', 'candidates', 'retractions_and_integrity', 'missed_2026_events'],
}

const COMPLETENESS_PROMPT = `You are the COMPLETENESS CRITIC for a medical evidence dossier on LOW-COST interventions for Alzheimer's disease (AD). Today's date is 2026-12-16. Nine researchers have already swept the field. Your job: find what they missed. Your final output is consumed by a program.

INPUT: Read ${DIR}_all_names.txt — one line per intervention already covered (with score and evidence level).

${TOOLS}

TASKS
1. Identify up to 15 low-cost interventions with human RCT or strong quasi-experimental evidence in AD, MCI or dementia prevention that are MISSING from the list or only mentioned in passing, and research each to the same standard (best human evidence with n, effect size, CI/p and an identifier you actually retrieved; null evidence; safety over 65; monthly cost). Check at least these, and add your own: sodium benzoate (Lane et al., Taiwan); transdermal nicotine (MIND study); plasma exchange with albumin (AMBAR); deferiprone (harm signal); cromolyn; probiotics; Cerebrolysin; piracetam / oxiracetam (widely prescribed in China); idebenone; nimodipine; edaravone-dexborneol; escitalopram/citalopram (amyloid or agitation trials); CPAP for sleep apnoea; cataract surgery; hearing aids; structured exercise (EXERT); cognitive training (ACTIVE long-term dementia result); multidomain programmes (FINGER, U.S. POINTER 2025); stopping anticholinergics or benzodiazepines; rTMS and 40 Hz sensory stimulation (note device cost); photobiomodulation. Non-drug items are welcome when they are cheap and have RCT evidence, because the requester wants something that works and is affordable.
2. Search for any 2026 event the team may have missed: a cheap drug with a positive phase 2b/3 readout in 2026, a new large natural experiment, a new Mendelian-randomisation-supported cheap target, or a major negative trial. Report in missed_2026_events with identifiers.
3. Research integrity: list retractions or misconduct findings that bear on AD drug claims (e.g. Lesne et al. 2006 retraction, Masliah investigation, simufilam/Cassava, any 2025-2026 retraction of a cited repurposing paper) with identifiers.
RULES: every quantitative claim needs an identifier retrieved this session; prefix anything from memory with "UNVERIFIED:". promise_score 1-10 = causal human evidence x effect size x safety in elderly x cost; 8+ needs replicated human causal evidence. Keep text fields under ~70 words. Do not write files. No personal information in queries.`

const DENOVO_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string', description: 'Plain verdict under 250 words: is designing a new cheap AD small molecule a realistic route, and for whom' },
    targets: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          target: { type: 'string' },
          human_genetic_support: { type: 'string' },
          desired_pharmacology: { type: 'string' },
          structures_and_assays_available: { type: 'string' },
          existing_chemical_matter: { type: 'string', description: 'Best known compounds, stage, owner, identifiers' },
          main_obstacle: { type: 'string' },
          tractability_score: { type: 'integer', minimum: 1, maximum: 10 },
          ids: { type: 'string' },
        },
        required: ['target', 'human_genetic_support', 'desired_pharmacology', 'structures_and_assays_available', 'existing_chemical_matter', 'main_obstacle', 'tractability_score', 'ids'],
      },
    },
    cost_and_timeline: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          stage: { type: 'string' },
          typical_cost: { type: 'string' },
          typical_duration: { type: 'string' },
          source: { type: 'string' },
        },
        required: ['stage', 'typical_cost', 'typical_duration', 'source'],
      },
    },
    open_resources: { type: 'array', items: { type: 'string' }, description: 'One line each: resource — what it gives — URL or identifier' },
    realistic_entry_points: { type: 'array', items: { type: 'string' }, description: 'Concrete things an individual or small team without a wet lab could do that would genuinely advance a cheap AD drug' },
    cautions: { type: 'string' },
  },
  required: ['summary', 'targets', 'cost_and_timeline', 'open_resources', 'realistic_entry_points', 'cautions'],
}

const DENOVO_PROMPT = `You are a drug-discovery strategist writing a REALITY CHECK. Today's date is 2026-12-16. Someone without a laboratory has asked for help "creating a drug that effectively treats Alzheimer's disease (AD), ideally cheap". A separate team is covering repurposed generics. Your job is the other route: designing a NEW small molecule that would be cheap to manufacture. Be concrete, numerate and honest. Your final output is consumed by a program.

${TOOLS}
Also useful (load with ToolSearch if you need them): mcp__e87a9310-7126-42b7-aee1-dd9ae06cdc9f__target_search, mcp__e87a9310-7126-42b7-aee1-dd9ae06cdc9f__get_bioactivity, mcp__e87a9310-7126-42b7-aee1-dd9ae06cdc9f__compound_search (ChEMBL).

COVER
1. Targets with the strongest human genetic support for AD and what pharmacology is wanted: APOE4 (structure correctors, APOE lowering, mimicking the Christchurch variant), TREM2 (agonism; note the AL002 antibody failure and the oral agonist VG-3927/SAR448851), PLCG2 (the protective P522R hypermorph — activators), SORL1/retromer (stabilisers such as R55/TPT-260), INPP5D/SHIP1 inhibitors, MS4A4A/MS4A6A, CD33, ABCA1 agonists, ABCA7, BIN1, PICALM, tau (aggregation inhibitors, OGA — note ceperognastat's 2026 failure), NLRP3, LRRK2, sigma-1, p38a, GSK3b, BACE1 (class failures and why), gamma-secretase modulators (status 2026). For each: is there a structure (PDB/AlphaFold), public assay data in ChEMBL/PubChem, known chemical matter, who owns it, stage, and the main obstacle (brain penetration, selectivity, biology uncertainty).
2. Real cost and time from target to proof: hit finding, hit-to-lead, lead optimisation, IND-enabling toxicology, phase 1, phase 2, phase 3 in AD, with cited figures (e.g. DiMasi, Wouters, Cummings's AD-specific cost estimates) and the AD clinical failure rate. Include CRO price points an outsider could actually buy (make-on-demand library screening, custom synthesis, ADME panels, in-vivo PK, transgenic mouse efficacy studies).
3. What AI-first discovery has actually delivered by 2026 (e.g. Insilico's rentosertib timeline and cost, other AI-designed molecules in the clinic; any for neurodegeneration) versus hype.
4. Open resources: AD Knowledge Portal/AMP-AD, Agora, TREAT-AD centres (open-source probes and data), Open Targets, AlphaFold DB, ChEMBL, ZINC/Enamine REAL, Open Source drug-discovery consortia, the ADDF and other funders that back early small-molecule work, China-based CROs and typical quotes.
5. Realistic entry points for a person or small team without a wet lab — things that would truly move a cheap AD drug forward (for example computational repurposing against a genetically supported target with open data and then handing off to an academic lab; joining or funding a TREAT-AD-style open project; co-designing an investigator-initiated trial of a generic). Say plainly what is NOT realistic.
RULES: cite identifiers you actually retrieved (PMID, NCT, URL); prefix anything from memory with "UNVERIFIED:". Keep each text field under ~90 words. Do not write files. No personal information in queries.`

phase('Verify')
log(`Launching ${BATCHES.length} adversarial verifiers + completeness critic + de novo reality check`)

const verifyThunks = BATCHES.map(b => () =>
  agent(VERIFY_PREAMBLE(b.key) + b.q, { label: `verify:${b.key}`, phase: 'Verify', schema: VERIFY_SCHEMA })
    .then(r => ({ batch: b.key, result: r }), e => ({ batch: b.key, error: String(e && e.message || e) })))

const extraThunks = [
  () => agent(COMPLETENESS_PROMPT, { label: 'gaps:completeness', phase: 'Gaps', schema: CAND_SCHEMA })
    .then(r => ({ batch: 'completeness', result: r }), e => ({ batch: 'completeness', error: String(e && e.message || e) })),
  () => agent(DENOVO_PROMPT, { label: 'gaps:denovo', phase: 'Gaps', schema: DENOVO_SCHEMA })
    .then(r => ({ batch: 'denovo', result: r }), e => ({ batch: 'denovo', error: String(e && e.message || e) })),
]

const all = (await parallel([...verifyThunks, ...extraThunks])).filter(Boolean)
const good = all.filter(r => r.result)
const bad = all.filter(r => !r.result).map(r => `${r.batch}: ${r.error || 'no result'}`)
if (bad.length) log(`Batches without a result: ${bad.join(' | ')}`)
const tally = {}
for (const r of good) for (const c of (r.result.claims || [])) tally[c.verdict] = (tally[c.verdict] || 0) + 1
log(`Claim verdicts: ${JSON.stringify(tally)}`)
return { good, bad, tally }
