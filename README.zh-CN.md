# Writer Skills

用于正式项目文档、合同类材料、申报交付稿和最终交付质检的可复用 Codex skills 仓库。

## 安装

使用 `skills` CLI：

```bash
npm i skills@latest -g
```

仅列出可用 skills：

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills --list
```

安装全部 skills：

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills
```

安装指定 skill：

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills --skill contract-final-review
```

全局安装：

```bash
npx skills add https://github.com/YOUR_ACCOUNT/writer-skills -g
```

创建 GitHub 仓库后，把 `YOUR_ACCOUNT` 替换成你的账号或组织名。

## 已包含的 Skills

- `contract-final-review`：用于合同书、任务书、委托业务文件、申报材料、填充稿、DOCX 导出版、Markdown 草稿和格式说明的最终交付前风险与格式质检。

## 目录结构

每个 skill 使用一个一级目录：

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

## 本地校验

```bash
node scripts/validate-skills.mjs
```

只校验一个 skill：

```bash
node scripts/validate-skills.mjs contract-final-review
```

## 公开发布提醒

本仓库只放可复用方法、检查清单和辅助脚本。不要提交私人项目文件、原始合同、客户信息、金额、未公开交付材料或其他敏感资料。
