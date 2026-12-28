# Skill specification write-readme

## Objective

Create, update, or review a README as a concise, evidence-backed project front
door. Help readers identify the project, evaluate fit, reach first meaningful
use, and find deeper documentation.

Keep the name `write-readme`: it remains accurate and discoverable.

## Audience

Support repositories for packages, services, apps, examples, and documentation
projects.

Infer the README's audience and purpose from repository evidence. Ask only when
competing interpretations would materially change the document.

### Style & tone

Use concise, practical, approachable prose. Prefer concrete examples and honest
limitations over marketing claims. Adapt structure to the reader and repository;
do not impose a complete-looking template.

## Context

### Trigger & non-trigger contexts

Trigger for:

- Creating, updating, or reviewing a README.
- Checking README claims against repository evidence.
- Splitting an overloaded README while preserving its front-door purpose.

Do not trigger solely for:

- Writing a standalone tutorial, reference, architecture document, or contributor
  guide.
- Implementing executable-documentation tooling.
- Defining Forge-specific development workflows.

### Boundaries & safety

- Inspect the existing README and repository before drafting.
- Preserve useful content unless it is obsolete, duplicated, unsafe, or
  unsupported.
- Do not invent commands, expected outputs, ownership, support channels,
  compatibility, or deployment facts.
- Keep public/internal information boundaries intact.
- Do not execute README snippets, examples, or setup/build/test/deploy
  instructions to validate them. Compare them with repository evidence instead.
- Run documentation-quality checkers through matching tool microskills. A check
  must not execute embedded examples or unrelated workflows.
- Do not install tooling, alter dependencies, or introduce
  executable-documentation automation automatically.
- Recommend dedicated tooling as a separate follow-up when observed failures or
  recurring drift justify it.

## Inputs & outputs

**Inputs:** the requested task, existing documentation, repository metadata,
source/configuration, examples, tests, conventions, and user-provided facts.

**Outputs:**

- A README draft, edits, or review findings appropriate to the request.
- Supporting general documentation changes when needed for a sensible split.
- An evidence summary distinguishing inspected claims, tool-backed quality
  checks, findings, and unchecked or uncertain items.

### Document ownership

- `README.md`: purpose, audience, fit, essential prerequisites/setup, first
  meaningful use, evidence-backed examples or verification instructions,
  caveats, support/contribution entry points, license, and links onward—as
  relevant.
- `DEVELOPMENT.md`: contributor environment, development loop, codebase
  structure, build/test/debug workflows, and contributor troubleshooting.
- Dedicated documents: extensive tutorials, reference, architecture rationale,
  runbooks, and collaboration policies.

`write-readme` may create or update a general `DEVELOPMENT.md` when splitting an
overloaded README. Keep essential first-use guidance in the README and link the
documents rather than duplicating them.

Forge-specific development-guide guidance belongs to the planned
`forge-development-md` skill. Ordinary README cleanup must not depend on that
skill.

### Tool-backed quality checks

For created or materially changed documentation, request:

| Capability       | Criterion                                       |
| ---------------- | ----------------------------------------------- |
| `content-lint`   | Applicable repository documentation conventions |
| `spelling-check` | Appropriate language and project vocabulary     |
| `format-check`   | Applicable repository formatting rules          |

Each request specifies target, criterion, expected evidence, failure path, and
fix permission, following [the practice–tool interface](practice-tool-interface.md).
The [Tool microskills handoff](tool-microskills.md) defines the supporting
workflow requirements.

- Delegate provider selection and invocation to tool microskills with explicit
  capability claims.
- Report check scope, results, and findings with locations where available.
- Default to report-only unless changes are authorized; do not silently rewrite
  unfamiliar names or project terms.
- If a check is unavailable, partial, or blocked, state the limitation and
  perform an appropriate manual review. Do not claim an automated pass.
- Do not name mandatory checker products, executables, or package-manager
  invocation patterns in the practice.

### Evaluation plan

Retain useful existing scenarios and test these behaviors:

1. **Evidence-backed creation/update:** appropriate audience and content; no
   invented facts.
2. **Proportionate structure:** concise READMEs stay concise; overloaded ones are
   split sensibly.
3. **Document boundary:** contributor details move to `DEVELOPMENT.md` without
   hiding first use or imposing Forge requirements.
4. **Capability delegation:** quality-check requests carry the required contract
   fields without hard-coded checker selection.
5. **Unavailable or partial provider:** honest reporting and manual fallback,
   not a false pass.
6. **Inspection-only validation:** compare snippets with repository evidence
   without executing them.
7. **Near misses:** standalone Forge development-guide work or
   executable-documentation implementation is routed outside this practice.
8. **Preservation and disclosure:** preserve useful content and avoid leaking
   internal information into public documentation.

**Evidence:** this approved spec, the practice–tool interface, repository
fixtures, and retained reader-centered references.

Use objective assertions for capability contracts, non-execution, and fixture
facts; rubric-based judgment for usefulness, audience fit, preservation, and
document boundaries. Replace the existing eval that rewards specific CLI names.

No additional research blocks evaluation design. Detailed eval artifacts remain
a separate handoff.

## Open decisions

No unresolved core decisions.

The contents and conventions of `forge-development-md` remain outside scope,
tracked in [ticket 14](../.scratch/skill-respec/issues/14-spec-forge-development-md.md).

## References

Retain and selectively load the existing materials under
`skills/write-readme/references/`:

- **Art of README:** front-door purpose, brevity, examples, and reader-first
  ordering. Existing summary: `art-of-readme-summary.md`; vendored source:
  `art-of-readme/`. Candidate upstream:
  <https://github.com/noffle/art-of-readme>.
- **The Good Docs Project:** identify/evaluate/use/engage coverage and adaptable
  section selection. Existing summary: `tgdb-summary.md`; vendored materials:
  `tgdb/`. Candidate upstream: <https://gitlab.com/tgdp/templates>.
- **Standard Readme:** predictable package/OSS structure where applicable, not a
  universal template. Existing summary: `standard-readme-summary.md`; vendored
  source: `standard-readme/`. Candidate upstream:
  <https://github.com/RichardLitt/standard-readme>.
- **Diátaxis:** boundaries between README orientation and deeper documentation.
  Existing synthesis: `readmes-and-diataxis.txt`. Candidate upstream:
  <https://diataxis.fr>.
- **Existing Atlassian conventions and OSS template:**
  `atlassian-readme-conventions.txt` and `oss-templates/README.md`; apply only in
  the relevant ownership/publication context.
- **`specs/practice-tool-interface.md`:** authority for capability requests and
  tool-microskill handoffs.

Follow-up reference work during revision:

- Reconcile `readme-validation.md` and `readme-public-promises.md` with capability
  delegation and inspection-only validation.
- Remove tool-specific invocation guidance from the practice's active reference
  path; assess relocation to the tool layer and update citation metadata
  accordingly.
- Verify exact provenance before refreshing Atlassian-specific guidance; broad
  homepage citations do not establish individual requirements. The precise
  source locations remain a reference-refresh question, not a blocker for this
  spec or evaluation design; the reference-research follow-up owns resolution.
- Use `research-references` if acquiring or replacing sources. No new source
  acquisition is required to approve this spec.
