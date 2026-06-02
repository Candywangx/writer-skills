---
name: contract-final-review
description: Final delivery review for contracts, task books, entrusted-service files, application materials, filled drafts, DOCX exports, Markdown drafts, and format/style notes. Use when Codex is asked to modify or review 合同书、任务书、委托业务文件、申报材料、填充稿、格式说明, or when the user asks about 风险、会不会给自己挖坑、实际完不成、太具体、同步到 DOCX、格式说明也改一下, especially before final handoff.
---

# Contract Final Review

Use this skill before final delivery or when editing contract-like and application-like documents. The goal is to keep language prudent, deliverables achievable, acceptance pressure controlled, and Markdown/DOCX/style files synchronized.

## Review Stance

- Treat the document as a formal delivery artifact, not a brainstorming draft.
- Prefer broad, steady, evidence-based wording over hard promises or overly detailed implementation commitments.
- Do not invent project names, parties, dates, amounts, deliverables, approval status, standards, or policy conclusions.
- Mark uncertain items with `TODO:` instead of filling gaps from assumption.
- When changing a formal document, inspect nearby context and relevant reference/style files before editing.

## Workflow

1. Identify all target files and their roles: Markdown filled draft, DOCX export, format/style note, budget table, contract/task/application body, and any user-specified companion files.
2. For DOCX/template work, identify the controlling template or confirmed prior draft before editing. Treat the template structure as binding unless the user explicitly asks to change it.
3. Check the requested edit for delivery risk before applying it. If the user's wording increases risk, preserve the intent with safer phrasing.
   - CHECKPOINT: Stop before editing if the request would add unsupported facts, change fixed template clauses, unify conflicting dates or amounts without a source, or create obligations the project cannot control.
4. Edit every file the user asked to keep synchronized. Do not update only Markdown when the DOCX or style note also needs the same change.
5. For DOCX work, inspect the generated document when possible by extracting/rendering/checking structure, not only by assuming conversion succeeded.
6. Verify consistency after edits: core wording, deliverables, acceptance basis, amounts, payment plans, headings, table layout, and style instructions.
7. Report the final status using the completion checklist below.
   - CHECKPOINT: Before final delivery, confirm unresolved facts are marked with `TODO:`, risky retained wording is explained, and any unperformed DOCX/layout checks are named.

## Failure Handling

Use these fallback paths when the requested edit cannot be completed cleanly:

| Trigger | First response | Fallback if still unresolved |
|---|---|---|
| Required source data is missing for project name, parties, dates, amounts, deliverables, approval status, or acceptance conclusion | Leave the field unchanged or mark it with `TODO:`; state which source is missing | Ask the user for the controlling source instead of normalizing or inventing the value |
| User asks to directly unify conflicting dates, amounts, payment conditions, or deliverable lists | Compare every repeated value and identify the controlling document if available | Mark each unresolved conflict with `TODO:` and explain the delivery or acceptance risk |
| User wording creates hard obligations or externally dependent promises | Replace it with safer wording that preserves the intent as research, support, cooperation, or conditional output | If the risky wording must be retained, say why it remains a risk in the completion report |
| DOCX/template inspection, rendering, or regeneration is not available in the environment | Complete the Markdown or text-level update and clearly state which DOCX checks were not performed | Do not claim DOCX layout, tables, cover alignment, or blank paragraphs passed inspection |
| User requests only one file but also asks for synchronization | Search for companion Markdown, DOCX, and style files before editing | If companion files cannot be found or are not requested for editing, report the synchronization gap |

## Risk Checklist

For detailed review terms and safer replacements, read `references/review-checklist.md`.

If scanning files before manual review is useful, run:

```bash
node contract-final-review/scripts/scan-risk-terms.mjs path/to/file.md path/to/file.docx
```

The scanner is only a triage aid. Always apply judgment after reading the surrounding context.

## Content Risk Checks

Flag and soften wording that creates hard-to-control obligations:

- Hard commitments: `建立`, `建成`, `完成`, `制定`, `推动实施`, `实现落地`.
- Overbroad scope: `全行业`, `全链条`, `全过程`, `逐企业`, `逐产品`.
- Over-detailed deliverables: database construction, factor data, certification adoption, industry rules, international cooperation, enterprise capacity building, or similar items written as definite outputs.
- Externally dependent work: expert consultation, enterprise research, meeting organization, third-party adoption, government review, external data provision, or stakeholder cooperation framed as mandatory completion.
- Long-tail obligations: continuous support, long-term tracking, follow-up policy service, or open-ended post-delivery commitments.
- Acceptance pressure: process materials, research, meetings, data lists, communication records, or intermediate evidence written as hard acceptance items.

Preferred replacements:

- Use `开展`, `形成`, `梳理`, `提出`, `支撑`, `研究`, `总结`, `完善`, `配合`, `根据实际情况`.
- Change hard results into research outputs, suggestions, support materials, staged成果, or conditional cooperation where appropriate.
- Keep acceptance language tied to named deliverables, not every process activity.

## Contract Content Principles

- Do not copy application/proposal language into a contract verbatim when it contains fine-grained research dimensions, long lists of stakeholders, industry-by-industry commitments, databases, certification adoption, policy innovation, or broad implementation effects. Contracts should usually be narrower and more acceptance-safe than proposals.
- When a user asks to make a contract section "the same as" another document, distinguish between content, wording, headings, table schema, and template framework. Preserve the contract template's fixed headings, tables, clauses, and field layout unless the user explicitly says to alter the framework.
- For acceptance sections, keep the hierarchy clear: named deliverables should lead; report contents, submission notes, and cooperation with acceptance are subordinate descriptions, not separate equal acceptance items unless the template requires them.
- Replace vague or awkward report-structure labels with clearer terms when useful, but avoid making the contract more specific than the confirmed work scope. For example, prefer broad phrases such as `国际规则影响分析` or `相关重点领域的潜在影响` over exhaustive lists of impact channels.
- If a requested wording may create new obligations but the user intent is reasonable, use a compromise expression that preserves intent while lowering delivery risk.

## Red-Line Anti-Patterns

Do not take these shortcuts:

- Do not fill missing contract facts from memory, project background, or likely values.
- Do not silently convert proposal promises into contract obligations.
- Do not make process activities equal to acceptance deliverables unless the template or confirmed source requires it.
- Do not change fixed headings, table schemas, clauses, reserved rows, page setup, headers, footers, or cover layout to make drafting easier.
- Do not claim DOCX layout, table pagination, cover centering, or blank paragraph cleanup succeeded without inspecting the generated file.
- Do not resolve conflicting dates, amounts, deliverables, payment terms, or acceptance conditions by choosing the most convenient value.
- Do not leave Markdown, DOCX, and style notes inconsistent when the user asked for synchronization.

## DOCX Format Checks

When the target includes DOCX or asks to sync/export to DOCX, check:

- Preserve the original template framework: table structure, row count, column count, fixed section titles, fixed clauses, page setup, headers/footers, and known required blank/reserved rows. Do not change these merely to make content easier to fit.
- Preserve the original template title font and avoid mixed heading styles.
- For contract or task-book cover fields, ensure filled values are aligned according to the template, especially centered field values such as project names, party names, organization leaders, project leads, contact names, and similar cover-page entries.
- Remove template placeholder blank paragraphs and abnormal large empty areas.
- Ensure tables do not have abnormal page breaks, section breaks, or stranded rows.
- Keep short first-page fields such as 负责人 and 联系电话 on the same line where possible.
- Adjust budget-table column widths to fit content.
- Confirm budget total, contract total amount, and payment schedule are consistent.
- Strictly verify key time information inside the contract: project start/end dates, stage months, deliverable submission dates, acceptance timing, payment conditions, signature dates, and any repeated date fields. If dates conflict or lack source support, mark them with `TODO:` instead of silently normalizing them.

Use existing project scripts or document tooling if present. If DOCX cannot be inspected or regenerated in the environment, state that limitation clearly.

## DOCX Template Layout Principles

- Treat visible template titles and table headers as fixed unless explicitly instructed otherwise. If the user says to change "content" to match another file, do not automatically change fixed headings or table schemas.
- Keep comparable section headings visually consistent with the template: same font family, size, weight, and alignment unless the user gives a new rule. If a heading contains explanatory parenthetical text, preserve or explicitly set the parenthetical style separately when the template does so.
- Keep repeated or adjacent form sections visually continuous when the template intends a continuous form area. Avoid inserting blank paragraphs, page breaks, section breaks, or new tables between related form rows unless requested.
- For budget and payment tables, preserve required columns, reserved blank rows, total rows, and notes. Column widths may be adjusted for readability, but the schema should not change.
- Allocate table widths according to content density: narrow identifier columns can be smaller, amount/date columns should be wide enough to keep headers on one line, and description/measurement columns should receive the most space.
- "Center the table content" means align text inside cells; it does not imply centering the table object or changing the table structure.
- For form covers, preserve underline/field-line styling. Filled values should generally remain on the field line and follow the template's alignment; where the template presents centered cover fields, filled values should be centered within the field area. Unconfirmed fields should retain blank underlined space.
- Keep same-line cover fields on one line when practical. If a filled value causes crowding or wrapping, shorten the underlined fill space first; only split fields across lines when same-line layout cannot be made readable.
- When standardizing punctuation in form labels, apply it consistently across related fields, but avoid changing legal/fixed clauses unless the user asks.
- Page breaks should be intentional: use them for major sections only when required by the template or user, and verify they do not create stranded headings or large blank areas.

## Multi-File Synchronization

When the user mentions synchronization, DOCX export, format notes, or style changes, check all applicable files together:

- Markdown filled draft or section draft.
- DOCX export or formal delivery file.
- `styles/` or other format说明/style-rule file.

After a content change, search related terms across the involved files and update repeated language where necessary. Avoid creating disagreement between the formal document and the format instructions.

When new format rules are discovered during review, generalize them before writing them into a reusable skill. Put project-specific file paths, titles, and one-off choices in the project's `styles/` or equivalent format note instead of in the skill.

## Completion Report

After finishing, briefly state:

1. Whether content risk has been narrowed.
2. Which hard or overly specific expressions were replaced or retained with reason.
3. Whether DOCX format checks passed or were limited by tooling.
4. Whether tables and blank paragraphs look normal.
5. Whether amounts are consistent.
6. Whether Markdown, DOCX, and style files are synchronized.
