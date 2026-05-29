# Writer Skills

Reusable skills for formal project writing, contract-style document review, application materials, and final delivery quality control.

## Install

Use the `skills` CLI:

```bash
npm i skills@latest -g
```

List available skills:

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills --list
```

Install all skills:

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills
```

Install one skill:

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills --skill contract-final-review
```

Install globally:

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills -g
```

Replace `YOUR_ACCOUNT` after creating the GitHub repository.

## Skills

- `contract-final-review`: final delivery review for contracts, task books, entrusted-service files, application materials, filled drafts, DOCX exports, Markdown drafts, and style/format notes.

## Structure

Each skill is a top-level folder:

```text
contract-final-review/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── references/
│   └── review-checklist.md
└── scripts/
    └── scan-risk-terms.mjs
```

## Validate

```bash
node scripts/validate-skills.mjs
```

Validate one skill:

```bash
node scripts/validate-skills.mjs contract-final-review
```

## Notes

This repository should contain reusable methods, checklists, and helper scripts only. Do not publish private project files, source contracts, client information, amounts, or unpublished delivery materials.
