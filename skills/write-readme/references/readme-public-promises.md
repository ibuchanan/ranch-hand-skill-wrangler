---
okf_version: "0.2.0"
type: Research Synthesis
title: "README public promises"
description: >-
  Guidance for grounding README claims in repository evidence, tests, and source-of-truth checks.
sources:
  - id: write-readme-practice
    resource: "../SKILL.md"
    title: "Write README skill guidance"
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# README public promises

Use this reference when a README documents commands, examples, APIs, package
metadata, configuration, support paths, or claims that should stay true over
time. Treat the README as a public contract: if readers rely on it to decide,
install, run, configure, import, or contribute, the claim should be backed by
evidence, automation, or an explicit source of truth.

## Core rule

Classify each README promise by how it can be kept true:

| Promise type    | Examples                                                       | Preferred evidence                                        |
| --------------- | -------------------------------------------------------------- | --------------------------------------------------------- |
| Runnable        | install commands, quick starts, CLI examples, first-run paths  | execute in tests or smoke checks                          |
| Structural      | headings, required sections, links, referenced files           | Markdown/static checks                                    |
| Source-of-truth | package name, scripts, exports, license, env vars, config keys | compare to manifests, schemas, generated docs, or code    |
| Human judgment  | value proposition, caveats, audience fit, support expectations | evidence-check against repo/product facts and keep honest |

Do not document behavior that is not supported by repository evidence,
user-provided facts, or a canonical external source.

## Automation layers

### 1. Hygiene checks

Use basic checks to prevent documentation decay:

- Markdown linting
- spelling
- link checking
- heading order
- no placeholder text such as `TODO`, `TBD`, or fake package names
- no broken relative links or referenced files

These checks prove the README is mechanically healthy, not that it is true.

### 2. Required-section checks

For open-source libraries/packages, statically check that the README includes
the expected baseline unless the repo type makes a section irrelevant:

- title
- install
- usage or quick start
- contributing or contribution link
- license or terms

### 3. Command verification

Classify fenced shell commands before running them:

| Command class                                           | Action                                        |
| ------------------------------------------------------- | --------------------------------------------- |
| read-only or local validation                           | may run when safe                             |
| build/test/lint                                         | may run as targeted validation                |
| install, publish, deploy, destructive, external-service | verify existence or document as manual/opt-in |
| package scripts                                         | verify against `package.json` scripts         |

For npm repositories, check that documented `npm run <script>` commands exist.
Do not assume another package manager unless the repo declares it.

### 4. Example execution

Treat README code examples as public API promises. Prefer one of these patterns:

- keep examples in `examples/` and link them from the README
- compile or run extracted README code blocks in tests
- run CLI snippets in a controlled fixture
- assert documented expected output when present

If examples are illustrative and not executable, label them clearly and avoid
implying they are verified.

### 5. Source-of-truth comparison

Compare README facts to canonical repo sources:

| README fact                           | Source of truth                                     |
| ------------------------------------- | --------------------------------------------------- |
| package name, version policy, license | `package.json`, `LICENSE`                           |
| package scripts                       | `package.json` scripts                              |
| dependency/tooling claims             | manifests, lockfiles, config files                  |
| exports/import paths                  | package entrypoints, TypeScript declarations, tests |
| CLI flags/options                     | CLI parser or generated help                        |
| environment variables/config keys     | schema/config module                                |
| API paths/schemas                     | OpenAPI spec or generated API docs                  |

Prefer generated reference docs or links for large, fast-changing surfaces. Do
not copy exhaustive generated facts into the README unless they are
automatically checked.

### 6. Fresh-install smoke tests

For projects where first-use matters, test the README path in a clean fixture:

1. create or reset a temporary workspace
2. install or link the package using documented steps
3. run the documented first command
4. assert the expected output or success signal

Run expensive smoke tests before release, nightly, or in focused CI jobs rather
than on every small docs edit.

### 7. README-to-test traceability

For important examples, consider stable labels that map README snippets to tests
or fixtures:

```md
<!-- readme-test:id=basic-usage -->
```

Then maintain a corresponding test or example file. This makes it clear which
README promises are automated and which are manual.

## Adjacent skills to load in this monorepo

Use these skills when README promises cross into their domain:

- **`package-json`**: Load when README claims depend on package metadata,
  package name, description, license, exports, engines, package manager,
  workspace placement, publishing fields, or whether `package.json` is
  generated by repo automation.
- **`package-json-scripts`**: Load when validating or designing documented
  `npm run` commands, script naming, script composition, or developer workflow
  commands.
- **`package-json-dependencies`**: Load when README install/setup claims
  involve adding, removing, auditing, or explaining npm dependencies; peer
  dependencies; workspace dependency placement; lockfiles; or
  permissive-license checks.
- **`test-desiderata`**: Load when designing tests for README examples,
  quick-start smoke tests, or deciding tradeoffs between fast feedback,
  production confidence, maintainability, and brittleness.
- **`promptfoo-evals`**: Load when creating evals that judge README review
  quality, agent behavior, or documentation recommendations that cannot be
  checked deterministically.
- **`diataxis`**: Load when README promises have grown into tutorials, how-to
  guides, reference, or explanation that should move into dedicated docs.
- **`describe-in-openapi`**: Load when README API claims should be compared
  with, moved into, or summarized from OpenAPI descriptions and generated API
  reference.
- **`write-readme` references**: Load `readme-validation.md` for exact
  Markdown validation commands, `readmes-and-diataxis.txt` for split
  thresholds, and the Art of README, TGDB, or Standard Readme summaries for
  guidance.

## Review checklist

When reviewing a README as a public promise, ask:

- Which documented commands can be safely run, and which should only be
  verified?
- Do documented package scripts exist?
- Do referenced files, examples, docs, and links exist?
- Do install and first-run instructions work from a clean state?
- Do code examples compile or run against the current package API?
- Do expected outputs match actual outputs?
- Are package name, license, exports, env vars, config keys, and API facts
  sourced from canonical files?
- Are large reference tables generated or linked instead of manually duplicated?
- Are unsupported marketing claims, compatibility claims, or operational
  promises removed or qualified?

## Reporting pattern

Report README validation as evidence, not theater:

- **Checked automatically**: list commands, scripts, examples, links, or
  generated comparisons that ran.
- **Checked statically**: list headings, files, manifests, schemas, or
  source-of-truth comparisons inspected.
- **Not checked**: list destructive, external, expensive, or credentialed
  promises that were not run and why.
- **Recommended automation**: propose the smallest next test, script, fixture,
  generator, or eval that would keep the promise true.
