# Skill specification forge-ui

<!-- cspell:words microskills -->

## Objective

Translate intended UI behavior into supported Forge UI components and constraints,
exposing missing implementation work and interaction gaps.

**Method:** work backward from the intended interaction, then trace forward through
the implementation to the observable result.

The interaction trace is the primary deliverable. Producing component code is a
tactic, not the measure of success.

## Audience

Competent developers whose intent is expressed through conversation, a UI
specification, existing behavior, or a combination.

The executing agent can inspect the app. Assume development competence, not
memorized Forge or Atlassian Design System contracts.

### Style & tone

Use concise, task-oriented guidance. Scale explanations and trace detail to the
change. Distinguish platform requirements, practice conventions, proposals, and
verified findings.

## Context

### Trigger & non-trigger contexts

**Trigger when:**

- Translating UI intent into Forge implementation.
- Choosing a supported UI model, surface, or components.
- Changing or reviewing an existing Forge interaction.
- Investigating mismatches between intended and implemented UI behavior.

**Do not trigger merely because UI code is mentioned.** Route documentation-only
questions to reference lookup, mechanical edits to tool execution, and unrelated
backend debugging elsewhere.

### Boundaries & safety

- Inspect existing implementation before proposing changes.
- Accept intent without requiring an approved `UI_SPEC.md`.
- Ask about consequential gaps rather than silently inventing UX requirements.
  Use `to-ui-spec` when substantial design decisions remain.
- Preserve the existing UI model unless requirements warrant changing it.
- For new surfaces, prefer UI Kit when it meets requirements; justify Custom UI
  through concrete needs.
- Verify current module support and component capabilities.
- Own the UI interaction trace. Identify required manifest and backend work; use
  `forge-manifest` for declaration tracing and appropriate practices for
  substantial backend work.
- Do not treat hidden controls or client-supplied identity as authorization.
- Preserve unrelated behavior and configuration.
- Separate local implementation work from authorization to deploy, install, or
  change remote state.
- Never claim validation that did not occur.

## Inputs & outputs

**Inputs:** intended behavior, existing source and manifest, relevant
specifications and tests, authoritative Forge and ADS guidance, and available
validation evidence.

**Outputs:**

- A proportionate trace: **intent → supported surface/components → state and event
  handling → data/backend boundary → observable result**.
- Rationale for material UI-model and component choices.
- Missing connections, unresolved intent, and required manifest or backend work.
- Proposed or applied changes according to the request.
- Validation results, limitations, and remaining follow-through.

### Practice workflow

1. Establish intent and inspect existing patterns.
2. Resolve consequential gaps.
3. Map the interaction to supported Forge surfaces and components.
4. Trace events, state, data access, and trust boundaries.
5. Check relevant populated, empty, loading, error, and permission-denied
   behavior—not every state mechanically.
6. Check accessibility, theme compatibility, and layout behavior appropriate to
   the surface.
7. Obtain evidence appropriate to each claim and report limitations.

### Tool boundary

Follow [Practice–Tool Interface](practice-tool-interface.md), specifying
capability, target, criterion, evidence, failure path, and fix permission.
See the [Tool microskills handoff](tool-microskills.md) for supporting workflow
requirements.

Use:

- `reference-lookup` for current Forge and ADS contracts.
- `static-analysis`, `build-validation`, and `test-execution` for relevant
  implementation evidence.
- `schema-validation`, `compatibility-check`, or `change-review` when warranted.

Explicitly signpost **Forge MCP** and **ADS MCP** as reference resources, leaving
invocation details to tool microskills.

Documentation supports a mapping; static checks and builds support implementation
validity; interaction tests or observed rendering support behavior. These are not
interchangeable. Disclose unavailable checks and provisional mappings.

### Evaluation plan

Compare runs with and without the skill using small fixtures covering:

- New-surface translation and justified UI-model selection.
- Existing changes that preserve the UI model and unrelated behavior.
- Missing wiring, unsafe trust assumptions, or consequential interaction gaps.
- Documentation-only and mechanical-edit near misses.
- Honest reporting when evidence is limited.

Ground expected results in fixture intent and verified official contracts. Use
objective checks for known defects and preservation, and human review for mapping
quality and proportionality.

## Open decisions

No unresolved core decisions.

Reference verification remains prerequisite follow-up for authoring and
platform-dependent evaluation details. Hand off to `research-references`; existing
skill assertions are not verified requirements.

## References

Research candidates:

- [Forge UI Kit documentation](https://developer.atlassian.com/platform/forge/ui-kit/):
  component contracts, composition, and styling.
- [Forge Custom UI documentation](https://developer.atlassian.com/platform/forge/custom-ui/):
  UI-model constraints and runtime behavior.
- [Forge Bridge reference](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/):
  supported frontend interactions and data access.
- [Forge manifest reference](https://developer.atlassian.com/platform/forge/manifest-reference/):
  module support, wiring, and permissions.
- [Atlassian Design System](https://atlassian.design/): component usage,
  accessibility, tokens, and themes.

Verify existing claims about styling restrictions, frontend API access, resolver
authorization, and module quirks before retaining them. The current skill has no
bundled references.

**Naming decision:** retain `forge-ui`; its description should communicate the
translation outcome. `to-ui-spec` remains an upstream design practice, not a
mandatory gate.
