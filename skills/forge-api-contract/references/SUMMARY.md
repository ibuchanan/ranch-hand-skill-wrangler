---
okf_version: "0.2.0"
type: Summary
title: "API contract reference map"
description: >-
  Verified Forge contract guidance and explicitly scoped legacy API-first background.
sources:
  - id: approved-contract-practice
    resource: "../../../specs/forge-api-contract.md"
    title: "Approved forge-api-contract specification"
generated:
  by: agent:rovo
  at: "2026-11-13T07:08:00Z"
---

# API contract reference map

<!-- cspell:words rovo openrpc -->

These references support `forge-api-contract`, which replaces
`design-api-first`.
Use the four Forge references for operational guidance. Legacy material below is
retained for scoped background, not as additional requirements.

## Forge contract research

Retrieved and inspected on 2026-11-13. Standards establish normative semantics;
pinned source establishes inspected implementation behavior; the approved spec
establishes practice defaults. None supplies fresh deployed verification.

| Reference                                                              | Purpose                                                                                                                 | Loading trigger                                                          |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [openrpc-jsonrpc-contracts.md](openrpc-jsonrpc-contracts.md)           | OpenRPC 1.3.2 and JSON-RPC 2.0 obligations versus implementation restrictions.                                          | Declaring operations, parameters, results, errors, or protocol behavior. |
| [forge-ahead-rpc-profile.md](forge-ahead-rpc-profile.md)               | Verified bounded schema profile, supported extensions, generator and executor behavior.                                 | Selecting supported declarations or identifying missing tooling support. |
| [command-bindings-and-authority.md](command-bindings-and-authority.md) | Command vocabulary, trusted context, app-owned authority, native completion, and verified product-event retry evidence. | Binding operations to resolvers, web triggers, or native events.         |
| [contract-validation-evidence.md](contract-validation-evidence.md)     | Compatibility review, distinct validation claims, and capability request contract.                                      | Changing contracts, checking drift, or reporting verification.           |

## Remaining acquisition work

- Product-event source verification is complete: the official URL uses
  `product_events/`, not the hyphenated discovery URLs. The binding reference
  records platform limits, the inspected SDK version, and local constructor
  checks. This does not establish live delivery behavior or retry guarantees for
  other event families.
- Recheck implementation claims when the consumer's library revision changes.
- Inspect consumer-specific contracts and tests before authoring concrete
  examples
  or asserting compatibility. This pass inspected source; it did not execute
  upstream tests or validate a deployed app.

## Legacy API-first references

Retained without rewriting or re-verifying their external sources in this pass.
These are background material, not additional mandates for the replacement
skill.
Retain consumer-focused design, contract clarity, and compatibility reasoning
where useful. Do not import generic mocking ceremonies, REST-first defaults,
or organization-wide compliance claims without relevant authority and scope.

| Reference                                          | Original purpose                         | Treatment during replacement                                                                            |
| -------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [core-principles.md](core-principles.md)           | API-first rationale and benefits.        | Salvage consumer focus and contract clarity; do not inherit promotional claims as verified outcomes.    |
| [lifecycle-workflow.md](lifecycle-workflow.md)     | Six-phase design and collaboration loop. | Use selectively; mandatory mock/share ceremonies are not the new workflow.                              |
| [standards-tooling.md](standards-tooling.md)       | OpenAPI/AsyncAPI and tool ecosystem.     | Not the default vocabulary for app-owned Forge Commands; keep concrete invocation outside the practice. |
| [governance-evolution.md](governance-evolution.md) | Versioning and governance.               | Retain applicable compatibility reasoning, not speculative requirements.                                |
| [atlassian-standards.md](atlassian-standards.md)   | AES mindset and Spectral guidance.       | Applicability and original claims need verification; not a blanket Forge-app mandate.                   |
