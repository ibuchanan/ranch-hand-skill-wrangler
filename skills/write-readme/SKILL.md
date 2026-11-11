---
name: write-readme
description: Use this skill when creating, updating, or reviewing README files for code repositories, packages, services, examples, or documentation projects. It guides repository inspection, README structure, Atlassian conventions, Diátaxis boundaries, README versus DEVELOPMENT.md splits, preservation of existing content, and validation of commands, links, ownership, setup, testing, and contribution guidance.
compatibility: Requires README validation with repo-local Markdown tooling when available; otherwise use direct `markdownlint-cli2` for Markdown linting and `cspell lint` for spell checking. No LLM API key required.
license: Apache-2.0
metadata:
  author: Ian Buchanan
  version: "1.0"
---

# Write README

> Paths like `references/...`, `scripts/...`, and `assets/...` in this file are relative to this `SKILL.md`'s directory.

Use this skill to make a README useful as the front door to a project. A good README helps readers identify, evaluate, use, and engage with the project: what is this, should I use it, how do I get it running, how do I verify it works, and where should I go next?

## Art of README principles

Apply these principles before adding detail:

- **Front door, not archive.** Help readers identify, evaluate, try, and route onward quickly.
- **Brief but sufficient.** Make the README as short as possible without hiding what readers need.
- **Cognitive funneling.** Order from broad evaluation to deeper detail: purpose, fit, runnable example, setup, essential facts, then links.
- **Show it in action.** Prefer a runnable example or shortest verification path over abstract claims.
- **Respect reader time.** Be honest about fit, limitations, caveats, and license; do not bury decisions under history, rationale, or exhaustive reference.

## Scope

Use this skill for:

- creating a new `README.md`
- updating a stale or incomplete README
- reviewing a README for accuracy, usefulness, or scope creep
- splitting developer-loop and codebase-structure details into `DEVELOPMENT.md`
- adapting README content for internal, public, package, service, example-app, or documentation repositories

Do not turn the README into a full documentation set or contributor manual. Link out to `DEVELOPMENT.md` for the inner development loop and codebase structure. Link to dedicated tutorials, how-to guides, API references, architecture explanations, ADRs, runbooks, contribution guides, or generated docs when those details would overwhelm the README.

## Core workflow

1. **Inspect before writing.** Read the existing `README.md` first if it exists, then inspect repo evidence such as package metadata, configs, entrypoints, docs, tests, examples, owners, license, and contribution files.
2. **Infer audience and purpose.** Identify whether the README serves package consumers, app users, service contributors, example-app users, internal maintainers, public open-source users, or documentation authors.
3. **Funnel the reader.** Put fast evaluation first: name, one-line purpose, fit/non-fit, runnable example or verification path, then the setup needed to run the project. Push contributor internals, background, exhaustive options, and acknowledgements later or out to linked docs.
4. **Preserve and draft from evidence.** Keep accurate existing badges, install snippets, license/contribution links, support details, caveats, and canonical docs. Document commands, paths, owners, support channels, deployment steps, fresh-install paths, first-run commands, and expected output only when evidence supports them.
5. **Prefer proof over claims.** Include a runnable example, verification command, screenshot, or expected output when evidence supports it. Avoid unsupported marketing language.
6. **Keep the README bounded.** Include orientation, quickstart, first-use setup, the top one to three reader workflows, compact reference facts, and deeper links. Keep implementation-oriented contributor material in `DEVELOPMENT.md`. Keep long tutorials, operational docs, generated/reference tables, and architecture rationale in dedicated docs.
7. **Validate before finishing.** Check documented commands, paths, links, heading order, code formatting, and public/internal boundaries. Prefer repo-local README/Markdown validation first.

## Recommended README shape

Use this as a starting point, not a mandatory template:

- project name and one-paragraph purpose
- status, ownership, and support when known
- quickstart or shortest verification path
- prerequisites
- installation or setup needed to run the project
- basic usage or first meaningful workflow
- configuration essentials for first run
- development handoff link to `DEVELOPMENT.md` when contributors need an inner loop or structure guide
- links to deeper documentation
- contribution, support, feedback, or issue-reporting paths when relevant
- license, when relevant

Omit sections that do not apply. Prefer a shorter accurate README over a complete-looking README with guessed content. For open-source libraries and packages, treat install, usage, contributing, and license as default-required sections unless the repository type or existing docs clearly make one irrelevant. Adjust depth to project stage: early projects may need only name, purpose, dependencies, install/run steps, and license; mature projects usually need stronger links to contribution, support, troubleshooting, and deeper docs.

## README vs DEVELOPMENT.md

Default to this split when a repository has both user-facing setup and contributor workflow detail:

- `README.md`: audience, purpose, status, prerequisites, install/setup, first run, shortest verification path, basic usage, essential configuration, support, contribution entry point, license, and links onward.
- `DEVELOPMENT.md`: development environment details, inner dev loop, repository structure, important files, package/workspace layout, build/test/lint/debug commands, generated-code workflows, local services, release chores, and troubleshooting for contributors.
- `CONTRIBUTING.md`: collaboration rules, pull request process, code review expectations, governance, community conduct, and issue triage.

For apps and examples, assume readers want to get the project running before they start coding. Keep that path in the README. Add or update `DEVELOPMENT.md` when the developer loop would make the README slower to scan, when project structure needs explanation, or when there are multiple test/build/debug paths. Link to it from the README instead of duplicating it.

## Length and split budgets

Use these as review heuristics, not hard limits:

| Size                                                                   | Guidance                                                                                                                                           |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Under 100 lines or about 1,200 words                                   | Usually README-sized. Table of contents optional.                                                                                                  |
| 100-200 lines, about 1,200-2,500 words, or more than 10 major sections | Review for scope creep; move contributor-loop details into `DEVELOPMENT.md` and secondary workflows or long explanations into dedicated docs.      |
| Over 200 lines, over 2,500 words, or over 15 major sections            | Strong signal that the README is becoming a documentation set; keep the front door and create or link `DEVELOPMENT.md` and `docs/` as appropriate. |

Load `references/readmes-and-diataxis.txt` for detailed section-level split rules, the README/`DEVELOPMENT.md` boundary, and Diátaxis routing.

## README validation

When creating or materially changing a README, validate proportionately:

- Prefer repo-local README/docs/Markdown scripts or CI checks; run the narrowest relevant command.
- Format before linting when a Markdown-capable formatter exists.
- If no repo-specific Markdown tooling applies, use direct `markdownlint-cli2` and `cspell` commands when available; do not invoke them through package managers just to run the tool.
- Report commands, results, unavailable tools, and manual fallbacks honestly.

Load `references/readme-validation.md` before giving exact validation commands or troubleshooting Markdown tooling.

## Guardrails

- Do not invent owners, support channels, Jira projects, Slack channels, production environments, deployment steps, commands, package names, or compatibility claims.
- Do not document a command unless it exists in repository scripts, tooling docs, or user-provided instructions.
- Do not expose internal-only links, support channels, or operational details in a public-facing README.
- Do not hide the only first-run path in `DEVELOPMENT.md`; the README must still help a reader get the project running.
- Do not duplicate `DEVELOPMENT.md`, `CONTRIBUTING.md`, `SECURITY.md`, generated API docs, runbooks, architecture docs, or full `docs/` pages; summarize and link instead.
- When updating an existing README, avoid deleting useful content unless you can explain why it is obsolete, duplicated, unsafe, or unsupported by the repository.

## Reference load triggers

- Read `references/atlassian-readme-conventions.txt` when working on Atlassian-owned repositories, public/open-source readiness, ownership/support sections, repo-readiness expectations, or the Atlassian README/`DEVELOPMENT.md` split.
- Read `references/oss-templates/README.md` after the Atlassian conventions when creating or reviewing a public Atlassian open-source README and you need the default OSS template sections, badges, contribution language, license text, or banner pattern.
- Read `references/readmes-and-diataxis.txt` when a README is sprawling, mixing tutorials/how-tos/reference/explanation, overloading developer workflows, or needs restructuring as a front door.
- Read `references/art-of-readme-summary.md` when a README lacks a strong front-door purpose, runnable example, cognitive funnel, brevity, caveats, or respect for reader time. Read `references/art-of-readme/README.md` only when the full source article or examples are needed.
- Read `references/tgdb-summary.md` when a README needs practical template sections, identify/evaluate/use/engage coverage, first-run research, contribution/support guidance, or maintenance/split signals from The Good Docs Project materials.
- Read `references/standard-readme-summary.md` when an open-source library README needs predictable structure, required/optional section review, table-of-contents guidance, or Standard Readme-style consistency.
- Read `references/readme-public-promises.md` when README claims about commands, examples, APIs, package metadata, configuration, install paths, or support promises should be backed by tests, static checks, generated docs, or adjacent skills.
- Read `references/readme-validation.md` before giving exact validation commands or troubleshooting Markdown tooling.
- Read `references/markdown-tools.txt` when choosing among broader Markdown tooling options such as formatters, previewers, link checkers, or repo-specific documentation stacks.
- Read `references/markdownlint-cli2.md` before running or recommending markdownlint-cli2 commands, especially for globs, config discovery, `--fix`, or cross-platform shell quoting.
- Read `references/cspell.md` before running or recommending cspell commands, especially for lint/check/trace/suggestions workflows.
