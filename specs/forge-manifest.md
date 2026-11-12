# Skill specification forge-manifest

<!-- cspell:words Diátaxis microskills -->

## Objective

Translate intended app behavior into a traceable Forge manifest, exposing missing
work and orphaned declarations so every entry point connects to its
implementation, every declaration serves an identified purpose, and every access
grant is justified.

**Method:** work backward from behavior, then trace the wiring forward.

The trace is the primary deliverable. Adding or changing declarations is a tactic,
not the measure of success.

## Audience

Developers who know the capability they want to build, expressed in session
conversation, written specifications, or both. The executing agent can inspect the
existing manifest and relevant implementation.

Assume development competence, not memorized Forge schema knowledge. Identify
missing intent or implementation context rather than inventing requirements or
silently taking over app architecture.

### Style & tone

Use concise, goal-oriented directions for competent developers, following the
Diátaxis how-to model. Organize guidance around accomplishing the task, not
cataloguing manifest fields.

Scale explanations and output to the change. Distinguish platform requirements,
practice conventions, proposals, and verified findings.

## Context

Use this practice as a translation layer between app intent and the Forge concepts
declared in its manifest.

### Trigger & non-trigger contexts

**Trigger when:**

- Translating a capability into Forge declarations.
- Extending or changing an existing manifest to support intended behavior.
- Reviewing whether declarations faithfully connect intent to implementation.
- Investigating declaration or wiring mismatches.
- Explicitly reviewing the whole manifest for orphaned declarations.

**Do not trigger merely because `manifest.yml` is mentioned.**

Route mechanical YAML operations to tool execution, documentation-only questions
to reference lookup, and unrelated runtime debugging elsewhere.

### Boundaries & safety

- Inspect existing declarations and relevant source before proposing changes.
- Preserve unrelated configuration and naming.
- Treat unexplained declarations as findings to investigate, not automatic
  deletion candidates.
- Default orphan detection to the changed capability and connected declarations.
  Review the entire manifest when requested.
- Do not invent unsupported modules, properties, scope requirements, or platform
  constraints.
- Separate local edits from authorization to deploy, upgrade installations, or
  change remote state.
- Never claim validation or activation that did not occur.

## Inputs & outputs

**Inputs:**

- Intended behavior from conversation or specifications.
- Existing manifest and relevant implementation, resources, and tests.
- Relevant environment and activation context.
- Authoritative Forge documentation and available validation evidence.

**Outputs:**

- A concise trace from intent through extension point, applicable resource/function
  references, and implementation.
- Justification for required scopes, egress, and content permissions.
- Missing work, broken connections, and declarations whose purpose is unresolved.
- Proposed or applied changes, according to the user's request.
- Validation results, limitations, and required activation follow-through.

### Practice workflow

1. **Establish the intended capability and entry point.** Map how it starts to an
   appropriate Forge extension point.
2. **Trace the implementation path.** Resolve applicable references to resources,
   functions, handlers, and exports. Expose missing connections.
3. **Use meaningful names.** Prefer concise verb–noun function keys; use `on<Event>`
   for discrete event handlers. Keep reference correctness distinct from naming
   consistency. Function keys and handler export names need not be identical.
4. **Derive access from behavior.** Justify declarations from the APIs, external
   requests, and content dependencies actually required.
5. **Trace declarations back to purpose.** Identify unexplained declarations within
   the review scope without assuming they are safe to remove.
6. **Validate the relevant claims.** Distinguish valid structure, correct wiring,
   and working runtime behavior.
7. **Identify activation work.** Explain applicable build, deployment,
   installation, or development-session follow-up without assuming authorization
   to execute it.

### Tool boundary

Follow [Practice–Tool Interface](practice-tool-interface.md). Requests specify
capability, target, criterion, evidence, failure path, and fix permission.
The [Tool microskills handoff](tool-microskills.md) defines the supporting
workflow requirements for Rig Master.

- **`reference-lookup`:** resolve platform questions using authoritative sources.
  Explicitly signpost the Forge MCP Server as a documentation resource; delegate
  its invocation to tool microskills.
- **`schema-validation`:** check declarations against the applicable Forge
  contract.
- **`static-analysis` / `test-execution`:** obtain relevant wiring or behavior
  evidence where supported.
- **`build-validation` / `change-review`:** request when needed for the affected
  capability.

Documentation retrieval is not artifact validation. If a provider or authoritative
source is unavailable, disclose the limitation, use a suitable official-source or
manual fallback where possible, and label unsupported mappings as provisional.

Exact YAML editing, MCP invocation, validation commands, and development-loop
workflows belong in Rig Master—not this practice.

### Evaluation plan

Compare runs with and without the skill using small fixtures containing known
intent, declarations, and implementation.

Cover:

- Plausible declarations hiding missing implementation connections or access
  requirements.
- Orphan findings without automatic deletion or disturbance of unrelated
  capabilities.
- Useful naming conventions without false key/export equality requirements.
- Honest distinctions between documentation, schema, wiring, runtime, and
  activation evidence.
- Mechanical YAML near misses that do not provoke unsolicited app reviews.

Use deterministic checks for expected findings and preserved files; human review
for trace quality, justified access, and appropriate scope.

Ground expected behavior in fixture contracts, official platform documentation,
and explicitly identified practice conventions. Verify platform-dependent
expectations before implementing evaluations.

## Open decisions

No unresolved core decisions.

Reference verification is prerequisite follow-up for authoring and
platform-dependent evaluation details. Hand off acquisition to
`research-references`; do not treat existing skill assertions as verified
requirements.

## References

- Existing provenance-backed references under
  `skills/forge-manifest/references/manifest-reference/`: overview, function, and
  permissions.
- [Official manifest reference](https://developer.atlassian.com/platform/forge/manifest-reference/):
  structure and current platform constraints.
- [Function module reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/function/):
  keys, handlers, and wiring constraints.
- [Permissions reference](https://developer.atlassian.com/platform/forge/manifest-reference/permissions/):
  scopes, egress, and CSP.
- Relevant official module and lifecycle documentation, selected for the scenarios
  during research.
- Local [Diátaxis guidance](../skills/diataxis/diataxis/SKILL.md) for goal-oriented
  how-to structure.

Research must verify key/handler relationships, egress versus CSP, and
change-specific activation requirements. Tracing, orphan detection, and naming are
practice conventions—not asserted platform mandates.

**Naming decision:** retain `forge-manifest` because it names the recognizable
artifact; communicate the trace-oriented outcome in the description.
