---
okf_version: "0.2.0"
type: Research Synthesis
title: "Contract compatibility and validation evidence"
description: >-
  Separate declaration validity, supported generation, artifact freshness, and runtime claims.
sources:
  - id: approved-practice
    resource: "../../../specs/forge-api-contract.md"
    title: "Approved forge-api-contract specification"
  - id: practice-tool-interface
    resource: "../../../specs/practice-tool-interface.md"
    title: "Practice–Tool Interface"
  - id: rpc-generator
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/generator.ts"
    title: "Contract generator"
  - id: rpc-executor
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/executor.ts"
    title: "Command executor"
  - id: rpc-readme
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/README.md"
    title: "forge-ahead-rpc consumer workflow and limitations"
generated:
  by: agent:rovo
  at: "2026-11-13T07:08:00Z"
---

# Contract compatibility and validation evidence

<!-- cspell:words rovo requiredness -->

Load when changing an existing contract, reviewing generation drift, or
reporting
validation. Sources were inspected on 2026-11-13; no upstream tests or deployed
checks were executed during this research.

## Five independent claims

| Claim                        | Appropriate evidence                                            | Does not establish                                |
| ---------------------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| OpenRPC validity             | Validation against the applicable standard/meta-schema          | Supported library profile or runtime behavior     |
| Extension validity           | Validation against the inspected extension vocabulary           | Authentication, exposure, or permission           |
| Generator support            | Generation with the consumer's actual version and declaration   | Full standards conformance or artifact freshness  |
| Generated-artifact freshness | Non-writing drift comparison against the declaration            | Correct handlers or native bindings               |
| Runtime behavior             | Focused tests of input, output, expected failures, and bindings | Deployed Forge behavior when only local tests ran |

Type checking supports agreement among generated types, handlers, and callers;
it does not replace runtime validation of untrusted input or successful output.
The inspected executor validates both. OpenRPC expected errors still require
explicit runtime catalog and handler mappings.

## Review compatibility through consumers

Inspect existing consumers, generated interfaces, validators, entry-point
bindings, and app policy before declaring compatibility. Review changes to:

- Operation names and availability.
- Parameter requiredness, accepted values, and unknown-field treatment.
- Successful result shape and semantics.
- Expected failures and their public mappings.
- Exposure, execution-mode, and audit metadata.
- Trusted context and native acknowledgement/retry obligations.

Judge changes through actual consumer requirements, not names alone. A narrower
accepted input can reject existing callers. A changed result can break readers.
Metadata changes can alter reachable operations without changing TypeScript
signatures. Do not silently migrate unrelated operations or assume a version
number proves compatibility.

When requirements exceed the supported profile, explain the requirement and
identify the needed tooling work or a justified alternative. Never create a
second competing contract source to conceal a generator limitation.

## Tool-neutral requests

Use the [Practice–Tool Interface](../../../specs/practice-tool-interface.md).
Each request names capability, target, success criterion, expected evidence,
failure path, and fix permission. For example:

- **Capability:** `compatibility-check`.
- **Target:** changed operations, baseline declaration, and identified
  consumers.
- **Criterion:** existing supported calls and outcome handling remain
  compatible,
  or breaking changes are explicitly identified.
- **Evidence:** findings tied to declarations, consumers, and relevant tests.
- **Failure path:** report partial or unavailable checks and perform a bounded
  manual comparison; do not claim a pass.
- **Fix permission:** report only unless the user authorized changes.

Use `schema-validation`, `static-analysis`, `test-execution`,
`build-validation`,
and `change-review` only for claims they can support. Exact provider commands
belong in tool guidance, not mandatory practice instructions.

The spec's supporting `tool-microskills.md` link was absent from this checkout
during research. The existing interface supplies the request contract; do not
invent provider availability or let that missing handoff imply successful
checks.

## Report limitations honestly

Distinguish inspected source, executed local checks, and deployed verification.
Do not inherit pass counts from upstream documentation as fresh results.
At the inspected revision, the library README says the package is not published;
do not invent a registry installation command. Prefer the library when it fits,
without requiring adoption or treating its current restrictions as Forge rules.

Contract authoring does not authorize deployment, installation, publishing,
remote-state changes, or live retry experiments.
