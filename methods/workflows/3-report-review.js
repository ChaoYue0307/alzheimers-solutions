export const meta = {
  name: 'ad-report-review',
  description: 'Adversarial review of the written Chinese evidence report: two accuracy checkers, one safety/ethics reviewer, one lay-reader reviewer',
  phases: [{ title: 'Review', detail: '4 reviewers with distinct lenses read the report and the underlying verified data' }],
}

const REPORT = '<repo>/guide/low-cost-drugs/zh-CN.md'
const S = '<scratch>/'

const DATA = `UNDERLYING DATA (do not Read these whole — they are 350-510 KB; query them with python3 via Bash, e.g. load the JSON and regex-search the serialised items):
- ${S}sweep.json — first-pass research. Shape: {ok:[{angle, result:{angle_summary, candidates:[{name, best_human_evidence, negative_or_null_evidence, safety_in_elderly, approx_monthly_cost, citations:[{id,supports}], ...}], others_briefly:[string], surprises, gaps}}]}
- ${S}verify.json — second-pass adversarial verification, which OVERRIDES sweep.json where they differ. Shape: {good:[{batch, result}]}. For the ten themed batches (bp, zoster, metabolic, lithium, pde5_pipeline, nutrients, cns_immune, benchmark, china, trial_path) result = {claims:[{candidate, claim, source_id, verdict(confirmed|corrected|unverifiable|refuted), note}], missed_evidence:[{finding,id,why_it_matters}], answers_to_specific_questions:[{question,answer,ids,confidence}], per_candidate:[{name, adjusted_promise_score, verdict, strongest_argument_against, study_that_would_settle_it}], overall_note}. Batch "completeness" = {summary, candidates[], retractions_and_integrity, missed_2026_events}. Batch "denovo" = {summary, targets[], cost_and_timeline[], open_resources[], realistic_entry_points[], cautions}.`

const TOOLS = `For independent spot-checks you may load live tools with ONE ToolSearch call: select:mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__get_article_metadata,mcp__0bf82c28-950f-4bce-bb1f-1275b6649ac3__search_articles,mcp__2177c48e-e8bd-4b92-a43d-6470546232a9__get_trial_details (PubMed and ClinicalTrials.gov). Web search may be exhausted; do not depend on it.`

const COMMON = `Today's date is 2026-12-16. A report in Chinese has been written for a lay requester who asked for help "creating an effective, ideally cheap, drug for Alzheimer's disease". Read the whole report with the Read tool: ${REPORT}

${DATA}

Your output is consumed by a program. Do NOT edit the report or write any files. Report only real problems: for each, quote the exact Chinese text from the report, say what is wrong, give the evidence, and give a replacement sentence in Chinese that fixes it. If a passage is fine, do not mention it. Keep each field under ~90 words. Put no personal information in any query.`

const SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          section: { type: 'string', description: 'Section number or heading in the report' },
          quote: { type: 'string', description: 'Exact text from the report' },
          problem_type: { type: 'string', enum: ['factual_error', 'number_mismatch', 'overstatement', 'unsupported', 'missing_caveat', 'safety_risk', 'unclear_or_jargon', 'translation_or_name_error', 'internal_inconsistency'] },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          problem: { type: 'string' },
          evidence: { type: 'string', description: 'Where in the data or which source shows this' },
          suggested_fix_zh: { type: 'string', description: 'Replacement text in Chinese' },
        },
        required: ['section', 'quote', 'problem_type', 'severity', 'problem', 'evidence', 'suggested_fix_zh'],
      },
    },
    claims_checked: { type: 'integer' },
    overall: { type: 'string', description: 'Honest overall judgement in under 120 words' },
  },
  required: ['findings', 'claims_checked', 'overall'],
}

const REVIEWERS = [
  {
    key: 'accuracy-front',
    prompt: `${COMMON}

YOUR LENS — ACCURACY, front half. Scope: the opening notice, "一页结论", sections 0, 1 and 2 (all four tier tables). For EVERY number, trial name, sample size, effect size, confidence interval, date, price and regulatory statement in scope, find the matching item in verify.json (preferred) or sweep.json and check that the report's version equals the VERIFIED or CORRECTED version, with the right direction and the right population. Flag: any number that does not match; any claim that verify.json marked refuted or unverifiable but the report states as fact without a caveat; any score in the tier tables that differs from the verifier's adjusted_promise_score without justification; any tier placement that the data does not support (e.g. something labelled "已被否定" that was only untested, or vice versa); any 2026 item presented as peer-reviewed that is press-only. ${TOOLS} Use them to re-check, against PubMed itself, the ten claims a reader is most likely to act on.`,
  },
  {
    key: 'accuracy-back',
    prompt: `${COMMON}

YOUR LENS — ACCURACY, back half. Scope: sections 3 (all candidate deep-dives), 4 (trial path, arithmetic, platforms, China rules, trial sketch, timeline), 5 (de novo design), 7 (methods) and 8 (reference list). For EVERY number, trial name, sample size, effect size, date, price, regulatory statement and identifier in scope, find the matching item in verify.json (preferred) or sweep.json and check that the report's version equals the VERIFIED or CORRECTED version. Recompute all arithmetic yourself (sample-size table, the per-arm and total trial sizes in 4.6, the cost illustration, the "about one third fewer participants" claim for a shared control arm, the lithium-exposure "one seventh" claim). Check every PMID / NCT / DOI in section 8 is attached to the right study according to the data files. Flag anything refuted or unverifiable that is stated as fact, and any 2026 item presented as peer-reviewed that is press-only. ${TOOLS} Use them to re-check, against PubMed or ClinicalTrials.gov itself, at least twelve identifiers from section 8 chosen across categories.`,
  },
  {
    key: 'safety-ethics',
    prompt: `${COMMON}

YOUR LENS — PATIENT SAFETY, ETHICS AND CALIBRATION. You are a geriatric clinical pharmacologist and research ethicist. Read as a worried family member might. Flag any sentence that could plausibly lead a lay reader to: start a drug or supplement on their own (lithium, metformin, vitamin E 2000 IU, B6, benfotiamine, sodium benzoate, NBP, methylene blue); stop or refuse an appropriate treatment (an ACE inhibitor, a statin, a cholinesterase inhibitor, a recommended vaccine, an anti-amyloid antibody for which they are eligible); over-lower blood pressure in a frail elder; or misread a tier label. Check that harms are stated wherever benefits are (syncope and bradycardia with cholinesterase inhibitors; hypotension and kidney injury; lithium toxicity and interactions; B12 deficiency; bleeding; live-vaccine contraindication). Check the proposed trial sketch in 4.6 for ethical or regulatory problems (equipoise, lithium target level in the elderly given LATTICE tolerability, exclusion criteria, the Article 13 "lacking effective treatment" condition, placebo on top of standard care, data monitoring). Check calibration in both directions: hype or false hope, and also excessive nihilism that could deter appropriate care. Confirm every item the report calls harmful really showed harm in the verified data.`,
  },
  {
    key: 'lay-reader',
    prompt: `${COMMON}

YOUR LENS — THE LAY CHINESE READER. You are an experienced Chinese science editor. The requester is probably not a specialist. Judge: does the first page actually answer "can you make me a cheap effective Alzheimer's drug" honestly and usefully; is every technical term explained before or where it is used (CDR-SB, ADAS-Cog, MCI, RCT, HR/RR/OR, MR, p-tau217, ARIA, eGFR, 集采, IIT, 平台试验, 把握度, 自然实验, 活性对照, 主要终点); are Chinese drug and vaccine names correct and standard in mainland China (e.g. 仑卡奈单抗, 多奈单抗, 米罗那非, 苯磷硫胺, 丁苯酞, 琥珀酸安维吖啶, 欣安立适, 感维, 去铁酮, 阿托莫西汀, 左乙拉西坦, 高牛磺酸, 色甘酸钠); are there sentences a non-specialist will misread; is anything internally inconsistent between sections (scores, numbers, dates, the same trial described two ways); is section 6 (next steps) concrete enough to act on; is anything important in verify.json's "completeness" or "denovo" batches missing from the report that this reader would clearly want. Also flag awkward or machine-sounding Chinese, undefined abbreviations, and tables that are too dense to read. Suggest concise fixes; do not ask for the report to be longer unless something essential is missing.`,
  },
]

phase('Review')
const res = await parallel(REVIEWERS.map(r => () =>
  agent(r.prompt, { label: `review:${r.key}`, phase: 'Review', schema: SCHEMA })
    .then(x => ({ reviewer: r.key, result: x }), e => ({ reviewer: r.key, error: String(e && e.message || e) }))))
const ok = res.filter(Boolean).filter(r => r.result)
const bad = res.filter(Boolean).filter(r => !r.result).map(r => `${r.reviewer}: ${r.error}`)
if (bad.length) log(`Reviewers without a result: ${bad.join(' | ')}`)
const n = ok.reduce((a, r) => a + r.result.findings.length, 0)
log(`${ok.length}/${REVIEWERS.length} reviewers returned; ${n} findings`)
return { ok, bad }
