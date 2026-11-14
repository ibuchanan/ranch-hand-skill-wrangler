---
okf_version: "0.2.0"
type: Guide
title: "Reference-app documentation source provenance and evidence gaps"
description: >-
  Local Diátaxis provenance, candidate library revisions, source evaluation, and unresolved acquisition work; not a completed implementation audit.
sources:
  - id: local-diataxis-citation
    resource: "../../diataxis/CITATION.cff"
    title: "Diátaxis Agent Skill citation metadata"
  - id: local-diataxis-readme
    resource: "../../diataxis/README.md"
    title: "Diátaxis Agent Skill"
  - id: local-diataxis-skill
    resource: "../../diataxis/diataxis/SKILL.md"
    title: "Nested Diátaxis skill"
generated:
  by: agent:rovo
  at: "2026-11-13T16:08:46Z"
---

# Reference-app documentation source provenance and evidence gaps

## Status and authority

This register records the bounded research pass of November 13, 2026, with a
later local inspection of one peer Forge app. It is not a general audit of
reference-app implementations. Local files, delegated repository inspection,
and official Forge documentation search have different evidence strengths;
preserve those distinctions during later authoring.

The installed skill instructions define editorial scope and safety; this
register
is source context, not a source of Forge platform contracts. The three companion
references capture the bounded platform subset:

- [First-run lifecycle and configuration](forge-first-run-and-configuration.md)
- [Remote prerequisites and trust boundaries](forge-remote-documentation.md)
- [Module-dependent journeys](forge-module-dependent-journeys.md)

## Diátaxis provenance and preservation

The locally inspected [citation metadata](../../diataxis/CITATION.cff) and
[README](../../diataxis/README.md) identify:

- The skill's declared upstream repository:
  <https://github.com/keithpatton/diataxis-agent-skill>, attributed to Keith
  Patton.
- The authoritative framework site: <https://diataxis.fr/>, attributed to
  Daniele Procida.
- The framework repository:
  <https://github.com/evildmp/diataxis-documentation-framework>.
- A declared CC-BY-SA-4.0 license and attribution requirements for the imported
  material. Preserve the existing license and provenance; do not assume that
  merely linking to methodology determines the license of independent material.

The nested skill remains at
[`skills/diataxis/diataxis/`](../../diataxis/diataxis/SKILL.md), with supporting
`quadrants.md`, `compass.md`, and `anti-patterns.md` references. Use it for
general
documentation methodology rather than recreating those references here.

These upstream URLs are provenance leads from local metadata, not independently
HTTP-verified captures in this pass. The exact upstream revision represented by
the local import was not established. A commit in the enclosing repository must
not be substituted for that upstream revision. Preserve the imported structure
and files unchanged; this research does not authorize reformatting them.

## Candidate library inventory

Delegated local inspection reported the following repository origins and HEAD
revisions. These are useful acquisition anchors, not independently verified
remote availability or proof of specific implementation claims. Recheck
file-level
evidence before citing a function, behavior, setup command, or production
benefit.

| Repository                                                                                      | Reported local HEAD                        | Reported working tree         |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------- |
| [forge-ahead-errors](https://github.com/ibuchanan/forge-ahead-errors)                           | `a1dc9a41aa0d57830f5158ad6564e9984dc73390` | Clean                         |
| [forge-ahead-logging](https://github.com/ibuchanan/forge-ahead-logging)                         | `6f159f790354cd10148d9ae8cf4959f48409f114` | Clean                         |
| [forge-ahead-atlassian-api-types](https://github.com/ibuchanan/forge-ahead-atlassian-api-types) | `99ce3e9878a46abd0c158786c0499559adafe1c7` | Clean                         |
| [forge-ahead-remote](https://github.com/ibuchanan/forge-ahead-remote)                           | `7342b8b489fd10eae9f3ba7160a68ec2eb571fad` | Clean                         |
| [forge-ahead-triggers](https://github.com/ibuchanan/forge-ahead-triggers)                       | `885e0e329b40af744d8f8177dc85e9888cee87b1` | One uncommitted file reported |
| [forge-ahead-dummyjson](https://github.com/ibuchanan/forge-ahead-dummyjson)                     | `6fdefe043eedd74f0a9d34daf47266a9802a596e` | Clean                         |

Inspection classified all six as libraries rather than deployable reference
apps. They are candidates for error handling, logging, API types, Remote,
triggers, and external-client explanations respectively. They do not establish
an app manifest or a complete register/configure/deploy/install/observe journey.
The dirty triggers working tree cannot be represented entirely by its HEAD;
exclude uncommitted material from revision-pinned claims unless separately
reviewed and identified.

## Inspected peer app

The [explore-forge-json-rpc-backbone
repository](https://github.com/ibuchanan/explore-forge-json-rpc-backbone)
was inspected locally at commit `ba6a83d9fff021c14b65d91dc0ba33c68343719e`.
It is a private Forge app repository with Jira admin UI modules and a v2 web
trigger, not a published service package. Its README identifies local tests,
architecture documentation, runtime reference, and development guidance. Source
and docs provide app-specific evidence for its RPC, authorization, storage, and
configuration claims; check the pinned files directly before relying on a
detail.

The app's README explicitly says local tests pass, but its current deployed web
trigger and installed UI remain unverified. Treat the old operator-reported run
as stale evidence because it used a retired bearer credential. The local
tutorial
is credential-free and does not prove registration, deployment, installation, or
live behavior. This app closes the gap of identifying a consuming Forge app; it
does not close live-verification or generalization gaps.

Its README and development guide document SecretSpec and Fence Rider use for
this repository. That is evidence of app configuration conventions, not by
itself proof of upstream behavior or security guarantees. Repository maintainers
are primary authorities for their own code and design intent, not for universal
Forge requirements. Neither a README claim nor a library name alone establishes
security guarantees, operational reliability, or readiness for a customer's
production context.

## Source evaluation applied

- **Currency:** retain retrieval dates and reported revisions. Official Forge
  search did not expose publication dates or page revisions. Local HEAD does not
  establish the latest upstream version.
- **Relevance:** distinguish executable app evidence from supporting libraries;
  distinguish general methodology from Forge-specific editorial decisions.
- **Authority:** use official module/CLI contracts for platform behavior and
  implementation sources for app behavior. The approved spec owns editorial
  boundaries.
- **Accuracy:** cross-check claims against contracts and code. The scheduled
  trigger reference resolved an interval-spelling inconsistency in an incidental
  official example. Missing code pointers remain gaps, not inferred support.
- **Purpose:** platform docs explain supported use; library docs explain or
  promote adoption of an implementation. Neither purpose proves production
  fitness or successful verification.

## Deferred acquisition

| Unresolved item                          | Evidence required before capture or detailed evaluation design                                                                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exact upstream Diátaxis revision         | Import provenance or a verified upstream tree match; independently verify the original framework sources as needed.                                                           |
| SecretSpec                               | Resolve and retrieve authoritative upstream documentation; establish revision, configuration model, supported workflows, and limits without reading secret values.            |
| Fence Rider                              | Verify upstream origin/revision and exact documentation/code pointers for its SecretSpec/Forge integration. Preliminary inspection is not sufficient for accepted guarantees. |
| `forge-ahead` implementation foundations | Verify exact file-level behavior and revisions, then distinguish present foundations from teaching simplifications and specific remaining gaps.                               |
| Runnable consuming app                   | Identified; deployed verification remains open.                                                                                                                               |
| Cloned-app registration                  | Retrieve the current official command contract and check how the app manages its identity; no exact procedure was established here.                                           |
| Remote local setup                       | Verify service startup, endpoint exposure, configuration, ordering, and observation from current platform guidance and the consuming app.                                     |

The earlier library research did not obtain permission for shell inspection,
and later file-tool reads of sibling repositories were blocked. Those
restrictions were not bypassed. The peer app above was subsequently inspected
through the explicitly accessible external path; this does not change the
provenance limitations for the six library repositories. Preliminary SecretSpec
and Fence Rider research remains a lead, not an upstream technical synthesis.

## Safety and verification status

No app was registered, deployed, installed, or started for this research. No
secret values were intentionally inspected or captured. No successful first-run
or production verification is claimed. This capture does not authorize skill
implementation, evaluation fixtures, application edits, upstream Diátaxis
changes, or citation-file updates.
