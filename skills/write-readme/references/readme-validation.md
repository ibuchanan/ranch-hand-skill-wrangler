---
okf_version: "0.2.0"
type: Research Synthesis
title: "README validation"
description: >-
  Repo-first workflow and fallback commands for validating README Markdown and spelling.
sources:
  - id: write-readme-skill
    resource: "../SKILL.md"
    title: "Write README skill"
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# README validation

Use this reference when creating or materially changing a README, or when the
user asks how to lint, format, spellcheck, preview, or link-check Markdown.

## Validation workflow

1. **Prefer repo-local evidence.** Inspect `package.json`, task runners, CI
   config, contributor docs, and existing README/docs tooling for README,
   docs, Markdown, lint, format, spellcheck, or test scripts.
2. **Run the narrowest relevant repo command.** Prefer commands that validate
   the touched README or documentation set without triggering unrelated
   checks.
3. **Format before linting when a formatter exists.** If the repo has a
   Markdown-capable formatter such as Prettier, run the repo's formatter or
   format check for the touched README. Do not add formatter dependencies
   unless the user asked for dependency changes.
4. **Use direct default CLIs only when repo-local tooling does not apply.**
   Do not wrap `markdownlint-cli2` or `cspell` in `npm`, `npx`, `npm exec`,
   `yarn`, `pnpm`, or package scripts just to invoke those tools.
5. **Report validation honestly.** Summarize commands run and what changed.
   If a tool is unavailable, too broad, or blocked by unrelated failures, say
   so and fall back to manual checks of headings, links, scripts, and
   commands.

## Default Markdown linting

When no repo-specific Markdown linter is required and `markdownlint-cli2` is
available, prefer direct commands:

```bash
markdownlint-cli2 "README.md"
markdownlint-cli2 "**/*.md" "#node_modules"
```

Use `markdownlint-cli2 --fix ...` only when auto-fixes are safe for the touched
files. Read `markdownlint-cli2.md` before giving advanced glob, config, or
cross-platform shell guidance.

## Default spell checking

When no repo-specific spellcheck is required and `cspell` is available, prefer:

```bash
cspell lint README.md
```

If cspell flags project-specific terms, inspect existing dictionaries or
configuration before changing text. Add dictionary entries only when that is
already the repo pattern or the user approves.

## Manual fallback checks

When tool validation is unavailable or disproportionate, manually verify:

- documented commands exist in repo scripts, tooling docs, or user-provided
  instructions
- paths and links are plausible
- heading order is sensible
- commands and filenames use code formatting
- public READMEs do not expose internal-only details
