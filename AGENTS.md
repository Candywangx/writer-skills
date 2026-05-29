# AGENTS.md

This repository maintains reusable Codex skills for formal project document writing, contract-like deliverables, and final delivery review.

## Repository Rules

- Keep each skill in a top-level directory named with lowercase hyphen-case.
- Every skill must include `SKILL.md` with YAML frontmatter containing only `name` and `description`.
- Prefer concise `SKILL.md` files. Move detailed reusable checklists, examples, schemas, or templates into `references/`.
- Put deterministic helper commands in `scripts/` and document when to run them from `SKILL.md`.
- Keep `agents/openai.yaml` aligned with the skill purpose and default prompt.
- Do not include project-private source documents, contracts, amounts, client names, or unpublished materials in this public skills repository.
- Run `node scripts/validate-skills.mjs` before publishing changes.

## Suggested Skill Layout

```text
skill-name/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── references/
└── scripts/
```
