export const meta = {
  name: 'ad-report-revise',
  description: 'Apply the 110 reviewer findings to the Chinese report, then independently check that every high/medium finding was addressed and no number changed by accident',
  phases: [
    { title: 'Revise', detail: 'one editor applies the review findings to guide/low-cost-drugs/zh-CN.md' },
    { title: 'Check', detail: 'an independent checker audits the revision against the findings and the old version, and fixes what was missed' },
  ],
}

const REPO = '<repo>/'
const S = '<scratch>/'

const CONTEXT = `Today's date is 2026-12-16. Files:
- REPORT (edit this file in place): ${REPO}guide/low-cost-drugs/zh-CN.md — a Chinese evidence report on low-cost Alzheimer's disease (AD) interventions, about to be published openly and translated into six languages.
- OLD VERSION (read-only backup of the report before revision): ${S}zh-CN.v0.md
- REVIEW FINDINGS: ${S}review.json — shape {ok:[{reviewer, result:{findings:[{section, quote, problem_type, severity, problem, evidence, suggested_fix_zh}], claims_checked, overall}}]}. Four reviewers (accuracy-front, accuracy-back, safety-ethics, lay-reader), 110 findings. Load it with python3 via Bash and print the findings in full; do not skip any.
- VERIFIED DATA (only for looking up facts; 350-510 KB, query with python3, do not Read whole): ${S}verify.json (authoritative) and ${S}sweep.json. verify.json shape {good:[{batch, result}]}; themed batches have {claims, missed_evidence, answers_to_specific_questions, per_candidate, overall_note}; batch "completeness" has {summary, candidates, retractions_and_integrity, missed_2026_events}; batch "denovo" has {summary, targets, cost_and_timeline, open_resources, realistic_entry_points, cautions}.`

const POLICY = `EDITORIAL DECISIONS ALREADY MADE (follow them):
1. Apply every high and medium finding. Apply low findings unless they conflict with another fix or add bulk without value. When two reviewers propose different text for the same passage, merge them, preferring the more cautious and more precise wording.
2. "值得赌" must go everywhere. Tier 3 is about what deserves a TRIAL, not what to take. Retitle it "第三层：最值得用试验去验证的候选（均未被证明，不建议自行服用）" and reword 一页结论 item 5 accordingly. Add a column "价格与可及性" to the tier-3 table so that cheap-and-available candidates (metformin, lithium carbonate, benfotiamine, B vitamins, vitamin E, ARBs) are visibly different from ones that are not cheap or not obtainable (NBP: marketed, price unverified, estimated several hundred yuan a month; AR1001: not approved for AD, no price; sodium benzoate: no licensed oral medicine; ALZ-801: not marketed).
3. Tier 4: retitle "第四层：不值得为护脑花钱" and split it into two tables: "4a 已被随机试验否定或显示有害" and "4b 没有对照证据支持，或已经买不到" (sildenafil/tadalafil, bumetanide, rapamycin, nicotinamide, GV-971, deep cervical lymphatic-venous anastomosis go in 4b, with the corrected wording from the findings). Directly under the tier-4 heading, in 一页结论 item 6 and in section 6-A, state plainly that people taking any of these drugs for another condition (statins, aspirin, diabetes drugs, antivirals, hormone therapy and so on) must not stop them because of this table and should ask their doctor.
4. 一页结论 item 2: add the Cochrane caveat (pools 17 trials of 7 antibodies, 5 already failed; low certainty; published rebuttals) and replace "门槛并不高" with wording that cannot be read as "easy": the existing bar is modest, a cheap drug that reliably achieved about 0.5 points in the whole population without brain swelling or bleeding would be comparable, and none has done so yet.
5. Blood pressure, lithium and the 4.6 trial sketch: use the safety reviewer's replacement text (frail or over-80: do not push systolic below about 130, fracture/fall/syncope harms, benefit fading after 75; lithium arm titrated by tolerability with a dose cap, down-titration and stopping rules and a 3-6 month feasibility run-in; add thiazides to the interaction warning; fuller exclusion criteria; all arms on top of standard care; an independent data monitoring committee; note that the per-arm numbers are unadjusted for multiple comparisons and unequal allocation, so real numbers would be somewhat larger). Section 4.6 cost: say there is no reliable cost benchmark; the USD 4,500 per participant figure comes from a mail-the-drug, phone-follow-up trial and is a floor; a trial with blood screening, MRI, in-person scales and lithium monitoring could cost several times to an order of magnitude more.
6. Lay readability: every technical term must be explained in the glossary in section 0 or at first use (ARIA, eGFR, 集采, 研究者发起的临床研究, 平台试验, 把握度, 自然实验, 活性对照, 主要终点, 预印本, 新闻稿/会议报告 versus 同行评议, 置信区间, 标准差). Replace "读出" with "公布结果". Use names standard in mainland China (非甾体抗炎药 for NSAIDs; "安慰剂、阿托莫西汀、二甲双胍三组比较"; "持续气道正压通气（CPAP）呼吸机"). Make section 6 concrete, with first steps a person can actually take.
7. Add the items Chinese families commonly ask about that the lay-reader reviewer listed as missing (for example 中成药, 脑蛋白水解物 Cerebrolysin, 吡拉西坦, 尼莫地平, 益生菌, 石杉碱甲, 银杏), one short table row each, using ONLY facts present in verify.json or sweep.json.
8. Fix every factual or wording correction from the accuracy reviewers exactly (G-BA comparators and the German price agreement; GV-971 sequence of events; sildenafil row; nicotinamide; OGA versus BACE1; AR1001 patent and prespecification wording and the "61%" sentence; the ALTITUDE-AD screening-cost sourcing caveat; the shared-control saving; DPPOS case count wording; AD-SMART entry criteria; "全球唯一"; ARPA-H; zoster wording; lithium orotate registered trials; vitamin E; BIN1/PICALM/MS4A; retraction note; and the rest).

HARD CONSTRAINTS
- Do not change any number, trial name, identifier or date unless a finding specifically corrects it. Do not introduce any fact that is not in review.json, verify.json or sweep.json; if a fix needs such a fact, skip it and report it.
- Keep the document structure: the same top-level section numbers and order (一页结论, 0-8), GitHub-flavoured Markdown, valid tables (same number of cells in every row of a table; no line breaks inside a cell), the reference list in section 8. Sub-headings may be added inside sections.
- Plain mainland-Chinese prose for a non-specialist. Full sentences. No hype. Total length may grow by at most about 30%.
- Keep the opening notice. Update the header line to "日期：2026-12-16 ｜ 版本 1.0 ｜ 两轮多智能体检索、对抗式核查，并经四名审稿智能体复核".
- Put no personal information anywhere. Do not write any file other than the REPORT.`

const LOG_SCHEMA = {
  type: 'object',
  properties: {
    applied: { type: 'integer' },
    skipped: {
      type: 'array',
      items: {
        type: 'object',
        properties: { finding: { type: 'string' }, reason: { type: 'string' } },
        required: ['finding', 'reason'],
      },
    },
    notable_changes: { type: 'array', items: { type: 'string' }, description: 'Up to 25 one-line descriptions of the most significant edits' },
    numbers_changed: { type: 'array', items: { type: 'string' }, description: 'Every number, date or identifier that was changed, added or removed, with the reason' },
    new_length_chars: { type: 'integer' },
  },
  required: ['applied', 'skipped', 'notable_changes', 'numbers_changed', 'new_length_chars'],
}

const CHECK_SCHEMA = {
  type: 'object',
  properties: {
    high_medium_total: { type: 'integer' },
    high_medium_addressed: { type: 'integer' },
    fixed_by_checker: { type: 'array', items: { type: 'string' }, description: 'One line per issue you corrected yourself in the report' },
    still_open: { type: 'array', items: { type: 'string' }, description: 'Issues you could not resolve, with why' },
    number_audit: { type: 'string', description: 'Result of comparing every number/identifier in the old and new versions: what was added, removed or changed and whether each is justified by a finding or the data' },
    markdown_valid: { type: 'boolean' },
    unsupported_new_claims: { type: 'array', items: { type: 'string' } },
    verdict: { type: 'string' },
  },
  required: ['high_medium_total', 'high_medium_addressed', 'fixed_by_checker', 'still_open', 'number_audit', 'markdown_valid', 'unsupported_new_claims', 'verdict'],
}

phase('Revise')
const log1 = await agent(`You are the revising editor of a medical evidence report. ${CONTEXT}

TASK: read the REPORT and all 110 findings, then revise the REPORT in place so that the findings are resolved. Work section by section. Use the reviewers' suggested_fix_zh text as the starting point and smooth it into the surrounding prose.

${POLICY}

When finished, re-read the whole revised REPORT once from top to bottom to catch contradictions between sections (the one-page summary must agree with the body; scores must agree between tables and text). Your final output is a change log consumed by a program.`, { label: 'revise:zh', phase: 'Revise', schema: LOG_SCHEMA })

phase('Check')
const check = await agent(`You are an independent checker. Another editor has just revised a medical evidence report against a list of reviewer findings. Do not trust the editor's change log; audit the result yourself. ${CONTEXT}

The editor's change log, for orientation only: ${JSON.stringify(log1).slice(0, 6000)}

${POLICY}

YOUR TASKS
1. For every finding with severity high or medium in review.json, check whether the current REPORT resolves it. Where it does not, fix the REPORT yourself (in place), following the editorial decisions above.
2. Number audit: with python3, extract every number, percentage, PMID, NCT id, DOI, year and currency amount from the OLD VERSION and from the REPORT, and diff the two sets. For each value added, removed or changed, decide whether a finding or the verified data justifies it. Restore anything changed by accident; remove or correct anything unsupported.
3. Structure audit: every Markdown table must have the same number of cells in each row and a valid separator row; headings 一页结论 and 0-8 must all be present in order; no stray code fences; the three "do not stop medicines taken for other reasons" warnings must be present (under the tier-4 heading, in 一页结论 item 6, in section 6-A); "值得赌" and "读出" must no longer appear.
4. Read the whole REPORT once as a non-specialist Chinese reader and as a cautious clinician; fix any remaining sentence that could be read as advice to start or stop a medicine, any undefined term, and any contradiction between sections.
Report what you fixed and what remains. Your final output is consumed by a program.`, { label: 'check:zh', phase: 'Check', schema: CHECK_SCHEMA })

return { revise: log1, check }
