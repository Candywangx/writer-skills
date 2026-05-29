---
name: contract-final-review
description: Final delivery review for contracts, task books, entrusted-service files, application materials, filled drafts, DOCX exports, Markdown drafts, and format/style notes. Use when Codex is asked to modify or review 合同书、任务书、委托业务文件、申报材料、填充稿、格式说明, or when the user asks about 风险、会不会给自己挖坑、实际完不成、太具体、同步到 DOCX、格式说明也改一下, especially before final handoff.
---

# Contract Final Review

Use this skill before final delivery or when editing contract-like and application-like documents. Keep language prudent, deliverables achievable, acceptance pressure controlled, and Markdown/DOCX/style files synchronized.

## Review Stance

- Treat the document as a formal delivery artifact, not a brainstorming draft.
- Prefer broad, steady, evidence-based wording over hard promises or overly detailed implementation commitments.
- Do not invent project names, parties, dates, amounts, deliverables, approval status, standards, or policy conclusions.
- Mark uncertain items with `TODO:` instead of filling gaps from assumption.
- When changing a formal document, inspect nearby context and relevant reference/style files before editing.

## Workflow

1. Identify all target files and their roles: Markdown filled draft, DOCX export, format/style note, budget table, contract/task/application body, and any user-specified companion files.
2. Check the requested edit for delivery risk before applying it. If the user's wording increases risk, preserve the intent with safer phrasing.
3. Edit every file the user asked to keep synchronized. Do not update only Markdown when the DOCX or style note also needs the same change.
4. For DOCX work, inspect the generated document when possible by extracting/rendering/checking structure, not only by assuming conversion succeeded.
5. Verify consistency after edits: core wording, deliverables, acceptance basis, amounts, payment plans, headings, table layout, and style instructions.
6. Report the final status using the completion checklist below.

## Risk Checklist

For detailed review terms and safer replacements, read `references/review-checklist.md`.

If scanning files before manual review is useful, run:

```bash
node contract-final-review/scripts/scan-risk-terms.mjs path/to/file.md path/to/file.docx
```

The scanner is only a triage aid. Always apply judgment after reading the surrounding context.

## DOCX Format Checks

When the target includes DOCX or asks to sync/export to DOCX, check:

- Preserve the original template title font and avoid mixed heading styles.
- Remove template placeholder blank paragraphs and abnormal large empty areas.
- Ensure tables do not have abnormal page breaks, section breaks, or stranded rows.
- Keep short first-page fields such as 负责人 and 联系电话 on the same line where possible.
- Adjust budget-table column widths to fit content.
- Confirm budget total, contract total amount, and payment schedule are consistent.

Use existing project scripts or document tooling if present. If DOCX cannot be inspected or regenerated in the environment, state that limitation clearly.

## Multi-File Synchronization

When the user mentions synchronization, DOCX export, format notes, or style changes, check all applicable files together:

- Markdown filled draft or section draft.
- DOCX export or formal delivery file.
- `styles/` or other format说明/style-rule file.

After a content change, search related terms across the involved files and update repeated language where necessary. Avoid creating disagreement between the formal document and the format instructions.

## Completion Report

After finishing, briefly state:

1. Whether content risk has been narrowed.
2. Which hard or overly specific expressions were replaced or retained with reason.
3. Whether DOCX format checks passed or were limited by tooling.
4. Whether tables and blank paragraphs look normal.
5. Whether amounts are consistent.
6. Whether Markdown, DOCX, and style files are synchronized.
