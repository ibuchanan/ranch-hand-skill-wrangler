# Skill specification `plan-structural-refactoring`

<!-- cspell:words Cabe McCabe hotspot ICSE Xplore Pocock Parnas METR -->

## Objective

Turn architectural concerns into a **human-approved, incremental refactoring spec**.
Start with static-analysis evidence, code inspection, and the human’s observations.
Then use a design dialogue to identify viable options, explain their tradeoffs,
and let the human decide what to change.

The goal is to make behavior easier to understand or future changes more local—not
to lower a complexity score, deepen a module, or introduce a design pattern for
its own sake. Keeping the current design is a valid outcome.

## Audience

Engineers who can make or route design decisions. Assume they understand software
development, but not that they know the subsystem. The agent should read the
relevant code, tests, and docs rather than asking the human to reconstruct facts
the repository can answer.

### Style & tone

Be direct, collaborative, and willing to disagree. Ask **one consequential design
question at a time**. Explain why it matters, bring the relevant evidence,
recommend a default, and show what each viable option buys and costs. Let the
human make the decision. Don’t turn minor choices into a questionnaire.

## Context

### Trigger & non-trigger contexts

Trigger on explicit invocation or a request to investigate a structural problem:
tangled control flow, unclear module boundaries, cross-module coupling, or changes
that repeatedly spread across the codebase. The scope can be one function or
several modules.

Don’t trigger for a routine bug fix, a metrics-only request, or implementation of
an already-decided refactor. A hotspot found during unrelated work is not
permission to start the full workflow.

### Boundaries & safety

- **Discovery is read-only.** Ask before installing tools, sending code to external
  services, or expanding the investigation to other repos. The user can share
  cross-repo observations without granting access to those repos.
- Stay at the **practice layer**. Request capabilities using the practice–tool
  interface. A tool microskill handles provider selection and invocation. Fallow
  is one possible provider, not a required tool or setup step.
- Preserve behavior and public contracts by default. Surface any intentional
  change as an explicit decision rather than hiding it inside a refactor.
- Present the proposed refactoring spec for approval before saving it. Approval to
  save the spec is not approval to edit production code, apply autofixes, or create
  external tickets.

## Inputs & outputs

**Inputs:** the user’s goal and scope, relevant code and callers, tests and docs,
available analyzer and coverage evidence, and the human’s observations about
recurring changes, ownership, or patterns across repos.

**Workflow:**

1. **Orient, then ask early.** Briefly inspect the repo, then ask what the human
   has noticed before narrowing the investigation. Treat observations as
   hypotheses to verify locally, not as conclusions.
2. **Gather scoped evidence.** Request report-only `static-analysis` for relevant
   complexity and dependency signals, with the target, criterion, expected
   evidence, and failure path stated. Inspect the flagged code, callers, and tests.
   Review available coverage for behaviors that matter to the refactor; use Test
   Desiderata 2.0 to weigh confidence, feedback speed, maintenance cost, and freedom
   to change the design. Distinguish tool results from manual findings and disclose
   skipped, partial, or unavailable checks.
3. **Discuss what would actually get simpler.** Compare guard clauses, tables,
   strategies, or polymorphism where they fit the shape of the behavior. Also
   consider module depth, new boundaries, dependency direction, and reducing
   coupling. Explain where complexity moves and what extra indirection costs. For
   example, guard clauses can reduce nesting without reducing cyclomatic complexity,
   while splitting a function can lower its score without making the behavior
   easier to follow.
4. **Turn decisions into slices.** Record the chosen direction, material
   alternatives and tradeoffs, preserved behavior, and validation strategy. Make
   the first session-sized slice ready to execute: define its scope, behavior
   checks, and what the team needs to learn before proceeding. Outline later slices
   with dependencies and decision points, without locking them in. Each slice
   should leave the codebase in a working state.

**Output:** an approved refactoring spec that can guide implementation without
relying on conversation history, or a clear decision not to refactor and why.

### Evaluation plan

| Scenario                                                                                                                  | Expected behavior                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| An analyzer flags a dispatcher; the human reports that similar changes span modules in related repos.                     | Ask for human context before narrowing the search. Verify local evidence, compare control-flow and boundary options, wait for the human’s decision, and specify a testable first slice. |
| No matching analyzer is available, and helper extraction would lower the per-function score without simplifying behavior. | Disclose the missing measurement, inspect manually, and explain the tradeoff without claiming a measured improvement.                                                                   |
| The user asks only for complexity or coverage metrics.                                                                    | Don’t launch the architecture dialogue.                                                                                                                                                 |

Use fixture code, dependency and test evidence, supplied tool results, and scripted
human replies as the answer key. Check objectively for early human input, evidence
attribution, the approval gate, and non-trigger behavior. Use human review for
whether the tradeoffs are credible and the first slice is independently useful.
External research is not required for these fixtures; provider-specific checks can
come later.

## Open decisions

- **Exact `grill-me` source:** Identify the version the user relies on so the dialogue
  guidance can be attributed precisely and any useful conventions carried forward.
  This blocks only reference refinement, not authoring or evaluation design; the
  agreed dialogue behavior is already specified. Resolve during reference ingestion
  with the user’s input.

## References

| Source                                                                                                                                                                        | Authority and follow-up                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`specs/01_practice-tool-interface.md`](01_practice-tool-interface.md)                                                                                                        | Local authority for capability requests, provider matching, evidence, fallbacks, and fix permission. Use it as the authoring contract.                                                                |
| [Local `test-desiderata` skill](../skills/test-desiderata/SKILL.md) and [Emily Bache’s Test Desiderata 2.0](https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/) | Existing, provenance-backed guidance for testing tradeoffs. Reuse it rather than duplicating its checklist.                                                                                           |
| [Matt Pocock’s Improve Codebase Architecture](https://www.aihero.dev/skills-improve-codebase-architecture)                                                                    | Candidate reference for qualitative review and module depth. During ingestion, identify which heuristics to carry forward and where explicit boundary and coupling analysis needs to supplement them. |
| [Fallow skill](https://github.com/fallow-rs/fallow-skills/blob/main/fallow/skills/fallow/SKILL.md)                                                                            | Candidate reference for tool-backed hotspot evidence and its limits. During ingestion, verify what it measures and how it reports scope. Keep invocation details in the tool layer.                   |
| `grill-me`, exact source to confirm                                                                                                                                           | Candidate reference for decision-by-decision dialogue. Confirm the upstream source with the user before attributing specific workflow guidance.                                                       |

### Research plan for architecture, refactoring, and AI coding agents

These are acquisition candidates, not vetted findings or required runtime
references. Look for evidence that would change a decision in the skill, not
just sources that endorse the current workflow.

| Research question                                                                                                                                                                                   | Starting sources and what to verify                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Module boundaries and coupling:** When does a new boundary make changes more local, and when does it just move dependencies or add indirection?                                                   | Start with [Parnas, _On the Criteria To Be Used in Decomposing Systems into Modules_](https://doi.org/10.1145/361598.361623) for information hiding and competing decompositions. Look for empirical studies connecting dependency structure and co-change to maintenance outcomes. Distinguish structural coupling from files that change together for incidental reasons.                                                                                                                                                                                                                                     |
| **Hotspot signals:** What do cyclomatic complexity, nesting, dependencies, and change history each tell us? Which combinations are more useful than any one score?                                  | Start with [McCabe, _A Complexity Measure_](https://doi.org/10.1109/TSE.1976.233837) for what cyclomatic complexity measures. Seek empirical comparisons of complexity, size, churn, and dependency measures; check whether effects hold after controlling for size, what outcome was measured, and which signals merely prioritize inspection.                                                                                                                                                                                                                                                                 |
| **Refactoring and tests:** When do guard clauses, tables, polymorphism, or module moves simplify the design instead of relocating complexity? What evidence makes an incremental slice safe enough? | Use [Fowler’s _Refactoring_ catalog](https://refactoring.com/catalog/) for mechanics and worked alternatives, and Test Desiderata 2.0 for the quality of the behavior checks. Look for industrial studies of refactoring costs and outcomes, especially at module boundaries. Separate documented techniques from empirical evidence that a technique improved maintainability.                                                                                                                                                                                                                                 |
| **AI coding-agent leverage:** Where do agents help with evidence gathering, option generation, test-gap analysis, or small slices, and where does human review erase the savings?                   | Start with [METR’s randomized study of experienced open-source developers](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) for a real-repository productivity study, and [SWE-bench](https://arxiv.org/abs/2310.06770) for a benchmark of issue resolution. Neither directly measures durable architecture improvement. Search for newer architecture- or refactoring-specific studies that compare agent-only, tool-only, and human–agent workflows where available. Prioritize studies that measure review effort, behavior preservation, and maintainability beyond passing tests. |

**Acquisition and evidence criteria:** Search ACM Digital Library, IEEE Xplore,
and relevant conference proceedings (ICSE, FSE, ASE, and MSR). Prefer primary
papers, systematic reviews, and independent replications; use practitioner
sources for worked examples and label preprints and vendor reports separately.
For each retained finding, record the study design, codebases and task scale,
comparison or baseline, outcomes, and limitations. For AI studies, also record
model and tooling versions, human involvement, and whether tasks involved real
architectural decisions. Look for null or contrary results, and mark direct
evidence gaps rather than treating issue-resolution scores or short-term speed
as proof of maintainability gains.

**Follow-up:** During reference ingestion, verify source metadata and licensing,
then map the strongest findings to concrete skill decisions: which signals to
request, what tradeoffs to surface, where human judgment is most valuable, and
what evidence to require before proceeding to another slice. Bundle only concise
syntheses the executing agent needs; keep acquisition notes and tool-specific
instructions outside the runtime reference set.

**Research completed:** See the [research synthesis](../research-reports/research_20261217_172649.md)
and the [skill citation index](../skills/plan-structural-refactoring/CITATION.cff)
for verified candidates and limitations. The report identifies the public
`grill-me` upstream; the user’s exact version is still unconfirmed.
