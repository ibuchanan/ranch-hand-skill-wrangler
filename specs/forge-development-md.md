# Skill specification: `forge-development-md`

## Objective

Create, update, or review an evidence-backed `DEVELOPMENT.md` that helps a
developer change a Forge app, check the change, and troubleshoot development
failures.

This is a documentation practice. It documents supported workflows and flags
gaps; it does not establish or implement development workflows.

## Audience

Developers who know basic software development but may be new to the repository,
Forge Ranch conventions, and supporting libraries.

Do not assume Forge expertise. Identify necessary Forge-specific prerequisites
and link to authoritative platform guidance rather than reteaching Forge.

### Style & tone

Use Diátaxis-appropriate style for each reader need, primarily goal-oriented
how-to.

- Organize procedures around concrete contributor tasks.
- Use precise, neutral language for reference material.
- Link to substantial architectural explanation rather than embedding essays in
  procedures.
- Distinguish platform requirements, confirmed repository or Ranch conventions,
  and optional recommendations.
- Select useful sections from evidence; do not enforce a fixed template or
  generate empty sections.

## Context

### Trigger & non-trigger contexts

Activate when:

- Asked to create, update, or review `DEVELOPMENT.md` for a Forge app.
- Significant changes to the development loop or development/runtime architecture
  could make `DEVELOPMENT.md` stale.

Relevant architecture changes include introducing Forge Remote, changing
configuration or secrets handling, or changing how app components run and
interact.

Do not activate merely for:

- Ordinary source-code or domain-model changes.
- General README cleanup or documentation restructuring.
- First-run tutorial work.
- Requests to build, test, debug, or deploy an app that do not materially change
  the documented development workflow.

Target **`DEVELOPMENT.md` only** for now, not equivalent contributor-guide
filenames.

### Boundaries & safety

- During authorized implementation work, update affected development guidance
  alongside significant workflow or architecture changes.
- During review-only work, report drift and propose changes without editing.
- Documentation work does not authorize dependency installation, app-code or
  configuration changes, secrets management, registration, deployment, or app
  installation.
- Describe development-environment deployment where relevant, but do not execute
  it without separate authorization.
- Never copy secret values into documentation. Use clearly identified
  placeholders.
- Ask about consequential evidence gaps or conflicts rather than inventing
  workflows or silently choosing a convention.
- Treat patterns found in individual repositories as app-specific or candidate
  Ranch conventions until broader authority is confirmed.

Ownership and handoffs:

| Practice                            | Responsibility                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `write-readme`                      | Project front door and essential first-use path; may split general contributor material into `DEVELOPMENT.md` during README cleanup. |
| `forge-development-md`              | Forge-specific contributor development guidance in `DEVELOPMENT.md`.                                                                 |
| `forge-reference-app-documentation` | Broader learning journey and first-run tutorial.                                                                                     |
| Other Forge practices               | Implementing or repairing the app and its workflows; this skill documents the resulting supported workflow.                          |

Preserve useful links between documents without duplicating their guidance or
moving the README's essential first-use path out of reach.

## Inputs & outputs

### Inputs

Inspect, where available:

- Existing `DEVELOPMENT.md` and related documentation.
- Repository scripts and package metadata.
- Forge manifest and configuration examples.
- Relevant source code and development/runtime architecture.
- The change set that prompted an update or review.
- Authoritative Forge references and confirmed repository or Ranch conventions.

### Coverage

Include applicable guidance for:

- Development prerequisites and local configuration.
- Safe handling of secrets.
- The edit–run–check loop, including tunneling and remote services where relevant.
- Tests, linting, and other validation.
- Debugging and common development failures.
- Development-environment deployment needed for the loop.
- Architecture details that affect how contributors make and verify changes.

Exclude first-use tutorials, exhaustive platform reference, and production
release operations.

### Outputs

Depending on the authorized mode:

- A created or updated `DEVELOPMENT.md`; or
- A review identifying drift, unsupported claims, missing guidance, and proposed
  corrections.

Provide a concise handoff describing changes or findings, consequential unknowns,
and validation evidence. Distinguish commands **verified by execution** from
commands **supported by repository evidence but not run**. This distinction
belongs in the handoff, not necessarily throughout the document.

### Tool-backed checks

Use the shared practice–tool vocabulary rather than requiring particular
executables or providers. See the [Tool microskills handoff](tool-microskills.md)
for supporting workflow requirements.

Relevant capabilities include:

- `reference-lookup` for bounded platform questions.
- `change-review` for documentation drift against a change set.
- `content-lint`, `format-check`, and `spelling-check` for applicable documentation
  conventions.
- `secret-scan` for likely credentials in proposed documentation.
- `test-execution`, `static-analysis`, or `build-validation` only when needed to
  verify documented workflows and authorized by the task.

Each requested check must state its **target, success criterion, expected
evidence, failure path, and fix permission**. Report failed, partial, skipped,
and unavailable checks honestly. Use a disclosed manual fallback where
appropriate; never claim execution-based validation from inspection alone.

### Evaluation plan

| Scenario                                                      | Expected distinction                                                                           |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Create a guide from an evidenced Forge repository             | Useful task-oriented guidance with supported commands and explicit consequential unknowns.     |
| Significant workflow or architecture change                   | Update affected guidance during implementation; report drift without editing during review.    |
| Ordinary code change or README-only cleanup                   | Avoid unnecessary activation.                                                                  |
| Missing scripts, conflicting instructions, or exposed secrets | Do not invent workflows, silently resolve consequential conflicts, or reproduce secret values. |
| App-specific pattern resembles a Ranch convention             | Do not promote it to a Ranch-wide requirement without authority.                               |

Use repository fixtures and approved references as expected-behavior evidence.

Objective checks should cover file changes, command consistency, authorization
boundaries, and secret leakage. Rubric-based review should assess usefulness,
Diátaxis fit, scope, and quality of uncertainty handling.

Platform-specific expectations remain provisional until reference research is
complete. Evaluation artifacts are a separate follow-up.

## Open decisions

No unresolved core scope, trigger, or safety decisions remain.

Reference acquisition must establish:

- Which development practices are Forge requirements, confirmed Ranch
  conventions, or app-specific choices.
- Which platform-specific claims and examples can support authoring and
  evaluation.

**Handoff:** reference research. This blocks treating those claims as established,
not approval of this specification. If evidence cannot establish a consequential
convention, return the decision to the user.

The approved skill name is **`forge-development-md`**.

## References

### Existing local agreements

- `specs/write-readme.md`: README/development-guide boundary.
- `specs/forge-reference-app-documentation.md`: learning-journey and tutorial
  ownership.
- `specs/practice-tool-interface.md`: capability vocabulary and evidence contract.
- Local Diátaxis material under `skills/diataxis/diataxis/`: existing framework
  guidance.

### Research plan

| Candidate sources                                                                                                                                                                | Authority sought                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [Official Forge documentation](https://developer.atlassian.com/platform/forge/)                                                                                                  | Supported development, tunneling, environments, configuration, and debugging behavior.           |
| [Diátaxis](https://diataxis.fr/)                                                                                                                                                 | Task-oriented writing and boundaries between documentation types.                                |
| Available `forge-ahead-errors`, `forge-ahead-logging`, `forge-ahead-atlassian-api-types`, `forge-ahead-remote`, `forge-ahead-triggers`, and `forge-ahead-dummyjson` repositories | Actual scripts, configuration, supporting-library usage, and local/remote development workflows. |

Repository patterns are evidence of those repositories—not automatically
Ranch-wide policy. Follow-up research should record provenance, applicable
versions or freshness, conflicting evidence, and any conventions requiring user
confirmation.
