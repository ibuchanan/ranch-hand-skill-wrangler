# Forge Manifest microskills

<!-- cspell:words microskill microskills -->

## Objective

Equip Rig Master with tool workflows that support the
[Forge Manifest practice](forge-manifest.md) without duplicating its judgment.
The practice translates intent into Forge declarations, traces wiring and access,
and identifies missing work and unexplained declarations. Microskills obtain
reference material, edit structured files, collect validation evidence, and
execute explicitly authorized activation work.

This is a handoff specification, not an implementation or a commitment to create
four new skills. Reuse existing Rig Master providers where they satisfy the
contract. Candidate names below describe workflow boundaries; Rig Master owns
final naming and packaging.

## Audience

Rig Master maintainers implementing tool microskills and agents matching practice
requests to available providers.

### Style & tone

Give concise, executable directions with explicit preconditions, side effects,
evidence, limitations, and failure handling. Keep tool details here rather than
in the practice. Do not turn conventions into platform requirements.

## Context

Support the agreed practice through four candidate workflow boundaries:

| Candidate | Responsibility | Boundary |
| --- | --- | --- |
| `edit-yaml` | Targeted reads and bounded structural edits | Generic YAML workflow; not Forge-specific |
| `consult-forge-docs` | Forge MCP Server discovery and authoritative reference lookup | Documentation retrieval, not validation |
| `validate-forge-app` | Applicable Forge checks and interpretable diagnostics | Evidence limited to what actually ran |
| `manage-forge-dev-loop` | Authorized deployment, installation, and tunnel workflows | Remote-state actions are not implied by local edits |

### Trigger & non-trigger contexts

Invoke a provider for a bounded tool task or an explicit practice request. A
mechanical YAML edit does not require a manifest design review. Documentation
lookup does not authorize editing. Validation does not authorize fixes or remote
changes. Activation requires the relevant user authorization and target context.

Do not introduce a specialized source-inspection microskill without demonstrated
need. Ordinary repository inspection or existing static-analysis and test
providers may supply wiring evidence.

### Boundaries & safety

- Follow the [Practice–Tool Interface](practice-tool-interface.md), preserving
  capability, target, criterion, evidence, failure path, and fix permission.
- Use read-only execution unless the request authorizes changes. Distinguish
  local file mutation from changes to remote app environments or installations.
- Check actual provider capabilities and supported versions; do not infer them
  from a skill name or successful process exit.
- Preserve unrelated files and user changes. Never silently delete declarations
  that the practice identified as possible orphans.
- Do not broaden permissions or egress merely to silence a diagnostic.
- Never guess a command, manifest path, module property, or required scope.
- Do not install tools, alter authentication, or register an app implicitly.
  Report missing prerequisites and request authorization where necessary.

## Inputs & outputs

Every workflow accepts a bounded target and intended result. Return what was
attempted, what actually ran, evidence with relevant locations, limitations,
changes made, and any required next action. Explicitly distinguish failed,
partial, skipped, and unavailable checks from successful ones.

### YAML workflow

**Inputs:** file, target paths, requested read or structural change, preservation
constraints, and edit permission.

**Required behavior:** inspect the current structure; use supported YAML tooling
for targeted operations; avoid assumptions about missing collections or existing
values; preserve unrelated semantics; check parsing after edits and review the
bounded diff. Identify formatting or comment-preservation limitations before
mutating content when relevant.

**Evidence:** values and paths read, structural changes made, parse result, and
unrelated-content preservation. YAML parsing alone is not Forge schema validation.

Do not require a `run-yq-for-forge-manifest` skill when a generic YAML workflow
suffices. A concrete provider may use `yq`, but must establish the supported
implementation, version, and syntax. Do not copy the old skill's top-level
`.function` examples as authoritative Forge paths.

This is a read/edit workflow, not a new validation capability. Do not advertise
`schema-validation` for parsing alone or `format-check` without checking an
identified formatting convention.

### Forge documentation workflow

**Capability:** `reference-lookup`.

**Inputs:** bounded platform question, relevant module/API/manifest context, and
version or freshness requirements where material.

**Required behavior:** discover available Forge MCP Server tools and their
current schemas. Use the server for relevant manifest, module, and API reference
material. Preserve the question's scope instead of fetching all documentation.
Follow the integration's app-context requirements when applicable. If the server
is unavailable, use current official Forge documentation where accessible.

Candidate tool surfaces include `forge-app-manifest-guide`,
`list-forge-modules`, `search-forge-docs`, and `get-api-required-scopes`;
verify their live contracts rather than embedding an assumed calling sequence.

**Evidence:** relevant findings, source locations, applicable version or freshness
information where available, conflicts, and unanswered questions. A lookup is not
proof that a manifest passes validation. If no authoritative source is accessible,
return that limitation and leave unsupported platform mappings provisional.

### Forge validation workflow

**Capabilities:** `schema-validation`; advertise `static-analysis`,
`test-execution`, or `build-validation` only for the checks actually supported.

**Inputs:** app root, manifest and affected implementation, requested criterion,
relevant runtime/environment context, and fix permission.

**Required behavior:** inspect available tooling and project configuration;
select the narrowest applicable checks; execute them without implicit fixes;
interpret diagnostics by target and scope. The current Forge lint workflow is a
candidate, not evidence that every requested check is supported. Distinguish
validation from any build or remote action.

**Evidence:** checks executed, targets, results, diagnostics with locations,
tool/version context where material, and blind spots. Separate YAML parsing,
manifest-contract validation, source/resource wiring checks, build results, and
runtime evidence. A structurally valid manifest can still contain missing work or
unexplained declarations.

If a requested check is unavailable or only partially supported, disclose that
fact. Do not replace it with a materially different check without explanation.
Only apply fixes within the user's authorized scope; retain evidence of any
remaining failure.

### Forge development-loop workflow

**Inputs:** requested activation action, app identity, target environment and
installation/site where relevant, current development-session state, and explicit
authorization for side effects.

**Required behavior:** determine the applicable sequence from current official
Forge documentation and installed CLI support. Cover deployment, installation
upgrades, and tunnel lifecycle as needed, but do not universally prescribe
reinstallation or tunnel restart for every change. Identify changed access and
other activation implications without inheriting unverified rules from the old
skill.

**Evidence:** target, actions performed, results, relevant deployed or installation
state, and steps still needed. Do not equate successful deployment with successful
installation activation or working runtime behavior. Stop and report failures
before claiming dependent steps completed.

This is an authorized action workflow, not a reason to invent a validation
capability. A read-only follow-through request produces a plan, not remote writes.

### Evaluation plan

Use controlled local fixtures and mocked integration responses for deterministic
checks; use explicitly authorized sandbox integration tests for live behavior.
Do not deploy or change installations merely to evaluate the spec.

Cover:

- YAML reads and edits with absent paths, existing values, unrelated declarations,
  and unsupported parser variants; malformed input must not cause silent damage.
- Relevant official documentation retrieval, unavailable MCP fallback, missing
  authoritative sources, and lookup results that must not be called validation.
- Passing, failing, partial, and unavailable validation; valid YAML with broken
  wiring; successful commands that do not satisfy the requested criterion.
- Read-only requests, denied or missing remote authorization, ambiguous targets,
  activation failures, and successful actions with remaining follow-through.
- Near misses: mechanical edits do not initiate design reviews; documentation and
  validation do not trigger mutations that were not requested.

Compare behavior with and without each implemented microskill. Assert file
preservation, calls made or avoided, result categories, and evidence fields
objectively. Review diagnostic usefulness and scope fidelity with a human rubric.
Ground command and platform expectations in current official documentation and
verified tool contracts, not the legacy skill's recipes.

## Open decisions

Rig Master owns the following before implementation:

- **Provider inventory and packaging:** which existing providers already cover
  these workflows, and which new microskills are actually needed? This blocks
  choosing implementation scope. Inspect Rig Master before creating new skills.
- **Tool contracts:** supported YAML tooling variants, Forge CLI versions, MCP
  interfaces, prerequisites, and output formats. This blocks executable guidance
  and integration-test design; verify live interfaces and official sources.
- **Reference acquisition:** acquire or refresh the sources needed to verify
  command syntax and activation conditions. This blocks platform-dependent
  instructions; hand off research to the reference-acquisition workflow.

The shared `reference-lookup` capability is defined in
`specs/practice-tool-interface.md`. No additional capability is proposed here.

## References

- [Approved Forge Manifest practice specification](forge-manifest.md): reasoning,
  scope, conventions, and expected evidence that providers must preserve.
- [Practice–Tool Interface](practice-tool-interface.md): provider contracts and
  shared capability definitions, including `reference-lookup`.
- Existing manifest reference snapshots under
  `skills/forge-manifest/references/manifest-reference/`: provenance-backed
  starting material, subject to freshness verification.
- [Forge manifest reference](https://developer.atlassian.com/platform/forge/manifest-reference/):
  current declarations and constraints.
- [Forge CLI reference](https://developer.atlassian.com/platform/forge/cli-reference/):
  candidate source for lint, deployment, installation, and tunnel commands.
- The live Forge MCP Server tool schemas and documentation: source for current
  tool discovery, invocation, context requirements, and limitations.
- The selected YAML tool's official documentation: Rig Master must identify its
  exact implementation and version before acquiring syntax-specific references.

Research must establish actual check coverage, file-preservation behavior, and
change-specific activation conditions. The old `skills/forge-manifest/SKILL.md`
is a migration inventory, not authority for those claims.
