# Skill specification forge-api-contract

<!-- cspell:words OpenRPC CQRS -->

## Objective

Translate human intent into a precise, machine-readable contract for Forge
application operations.

**Default:** model app-owned operations as Commands, declare them in OpenRPC with
supported Forge-specific extensions, and use generation to keep JSON-RPC
interfaces, types, and runtime validators aligned.

The declaration is the binding artifact between intent and implementation. Design
advice alone is not the primary deliverable.

## Audience

Developers who understand the intended capability and can review OpenRPC, but are
not assumed fluent enough to author it or know the available Forge-specific
extensions.

### Style & tone

Use concise, goal-oriented explanations. Explain consequential mappings and ask
about missing intent. Distinguish standards, practice defaults, implementation
constraints, proposed extensions, and verified findings.

## Context

### Trigger & non-trigger contexts

**Trigger when:**

- Translating intended Forge behavior into operation contracts.
- Defining or changing Commands and their OpenRPC declarations.
- Mapping business intent into supported Forge-specific extensions.
- Reviewing whether contracts faithfully represent intent or remain compatible
  with consumers.

Do not trigger merely because an API is mentioned. Mechanical generation belongs
to tool execution; documentation-only questions to reference lookup; unrelated
runtime debugging elsewhere.

### Boundaries & safety

- Inspect existing contracts, extensions, generators, consumers, and relevant
  implementation before proposing changes.
- Commands include reads as well as mutations; no class hierarchy or CQRS
  architecture is required.
- Prefer OpenRPC and generated JSON-RPC interfaces for app-owned operations.
  Justify alternatives through concrete consumer or integration requirements.
- Native Forge entry points may invoke shared Commands through adapters without
  manufacturing JSON-RPC envelopes. Preserve their identity, acknowledgement, and
  retry semantics.
- Consume product APIs according to their existing contracts; do not redesign
  them as JSON-RPC.
- Keep authorization and business policy app-owned. Shared registration,
  generated types, or extension metadata do not grant permission.
- Prefer `forge-ahead-rpc` when its supported profile fits, without requiring the
  package. Do not distort business intent to fit tooling or create a competing
  contract source.
- Do not silently migrate unrelated operations or break consumers.
- Separate contract work from permission to deploy, install, publish, or change
  remote state.

## Inputs & outputs

**Inputs:** intent from conversation or specifications; existing contracts and
source; consumer needs; supported extension definitions; generator capabilities;
authoritative references; available validation evidence.

**Outputs:**

- Proposed or applied machine-readable contract declarations, according to the
  request.
- A concise trace: **intent → Command → standard contract and Forge extensions →
  consumers and entry-point bindings → implementation obligations**.
- Explanations of material choices, unresolved intent, compatibility risks, and
  unsupported requirements.
- Validation results and limitations.

### Practice workflow

1. Establish intended operations, consumers, and business context.
2. Inspect existing declarations and implementation conventions.
3. Resolve consequential ambiguity before encoding requirements.
4. Declare named Commands, parameters, successful results, and expected failures.
5. Translate intent into supported Forge-specific extensions.
6. Identify bindings, trusted context, authorization obligations, and relevant
   native completion semantics.
7. Check compatibility and obtain evidence appropriate to the requested change.

### Extension evolution

Treat supported extensions as first-class declaration vocabulary.

When intent requires an undefined extension:

- Explain the missing concept and intended consumer.
- Propose its meaning and vocabulary for agreement.
- Distinguish proposed metadata from metadata supported by current tooling.
- Identify required schema, generator, or downstream-consumer work.

For example, a future `use-context` attribute could distinguish
installation/configuration/admin activities from day-to-day use and supply inputs
to cost analysis. Its name, vocabulary, and interpretation are **not yet
established**, and declaring it would not itself constitute a cost analysis.

### Tool boundary

Follow [Practice–Tool Interface](practice-tool-interface.md) and the supporting
[Tool microskills handoff](tool-microskills.md).

Request capabilities such as `reference-lookup`, `schema-validation`,
`compatibility-check`, `static-analysis`, `test-execution`,
`build-validation`, and `change-review`. Keep exact commands and provider
invocation outside the practice.

Distinguish OpenRPC validity, extension validity, generator support,
generated-artifact freshness, and runtime behavior. None alone establishes the
others.

### Evaluation plan

Compare runs with and without the skill using small fixtures with known intent,
contracts, and implementation.

Cover:

- Admin/configuration versus day-to-day capabilities, using supported extension
  definitions.
- Existing Command changes with compatibility consequences.
- Undefined extensions requiring a proposal rather than invented support.
- Native event bindings preserving acknowledgement and retry behavior.
- Product REST API consumption as a near miss.
- Generation drift and runtime input/output validation when implementation is
  present.

Use deterministic checks for declaration structure, supported metadata, expected
findings, and preserved files. Use human review for fidelity to intent,
appropriate questions, and justified exceptions.

Ground expectations in fixture intent, applicable standards, current extension
definitions, and inspected implementation evidence. Verify version-dependent
expectations before authoring evaluations.

## Open decisions

No unresolved core decisions.

Reference acquisition and reconciliation remain prerequisites for skill authoring
and version-dependent evaluations. Future extension semantics require separate
agreement when needed; this spec does not predefine them.

## References

Research and structure:

- [OpenRPC specification](https://spec.open-rpc.org/): standard contract vocabulary.
- [JSON-RPC 2.0 specification](https://www.jsonrpc.org/specification): protocol
  semantics, distinct from local supported profiles.
- [explore-forge-json-rpc-backbone](https://github.com/ibuchanan/explore-forge-json-rpc-backbone),
  inspected at `ba6a83d`: Command vocabulary, shared operations, distinct authority,
  adapter and completion boundaries. Start with `GLOSSARY.md`,
  `docs/explanation/explanation.md`, and the historical
  `specs/command-architecture-decision.md`; distinguish historical findings from
  current implementation.
- [forge-ahead-rpc](https://github.com/ibuchanan/forge-ahead-rpc), inspected at
  `1f78d63`: current generation, runtime validation, bounded OpenRPC profile, and
  Forge-specific metadata. Start with `docs/reference/openrpc-profile.md`,
  `src/generator.ts`, and `src/executor.ts`.
- [Official Forge documentation](https://developer.atlassian.com/platform/forge/):
  resolver context, product API access, web-trigger security, and native event
  completion/retry behavior. Select the relevant official contracts during
  reference acquisition.
- Retained [API-first references](../skills/forge-api-contract/references/SUMMARY.md):
  assess provenance and retain applicable principles rather than importing generic
  tooling mandates.

Reconcile historical exploration documentation with current implementation.
Separate demonstrated behavior from proposals and local evidence from deployed
verification. Hand off acquisition to `research-references`.

**Naming decision:** adopt `forge-api-contract`, replacing `design-api-first`.
The skill directory and reference links now use the approved name.
