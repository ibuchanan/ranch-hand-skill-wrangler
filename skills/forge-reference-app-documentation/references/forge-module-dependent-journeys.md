---
okf_version: "0.2.0"
type: Web Scrape
title: "Module-dependent Forge documentation journeys"
description: "Scheduled-trigger contracts illustrate how setup, observation, explanation, and adaptations must follow the actual Forge modules."
sources:
  - id: forge-scheduled-trigger
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/modules/scheduled-trigger/"
    title: "Scheduled trigger"
    author: "org:Atlassian"
  - id: forge-scheduled-trigger-tutorial
    resource: "https://developer.atlassian.com/platform/forge/add-scheduled-trigger/"
    title: "Extending your app with a scheduled trigger"
    author: "org:Atlassian"
  - id: forge-scheduled-trigger-limits
    resource: "https://developer.atlassian.com/platform/forge/limits-scheduled-trigger/"
    title: "Scheduled trigger limits"
    author: "org:Atlassian"
  - id: forge-cost-optimisation
    resource: "https://developer.atlassian.com/platform/forge/optimise-forge-costs/"
    title: "Optimise Forge platform costs"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T16:07:55Z"
---

# Module-dependent Forge documentation journeys

## Provenance and source quality

Official Forge content was retrieved through Forge documentation search on
November 13, 2026. The module reference is primary evidence for its contract;
related tutorials illustrate workflows rather than proving an example app uses
them. Page revisions were not exposed. Recheck current module and limits pages
before publishing precise timing, quotas, or configuration values.

## Scheduled-trigger expectations

The [scheduled-trigger reference][module] establishes that:

- A `scheduledTrigger` invokes a function or references a Remote endpoint on a
  configured interval. The retrieved contract lists `fiveMinute`, `hour`, `day`,
  and `week`.
- Scheduled execution runs without a user context. Do not describe a scheduled
  invocation as having a current interactive user's identity.
- A function return value is ignored. A thrown error does not cause an automatic
  retry; the function is invoked again when its schedule is next due.
- Duplicate invocations are possible and must be considered by application code.
- Changing scheduled-trigger declarations recreates schedules and resets their
  start times. Invocations are distributed across installations rather than
  occurring simultaneously everywhere.

The [tutorial][tutorial] illustrates using a web trigger during development to
invoke a function without waiting for its schedule. This is an example technique,
not evidence that every scheduled app implements a web trigger or should add one.

## Source disagreement and selection

A retrieved [cost-optimisation guide][costs] example comment used `fiveMinutes`,
whereas the module reference, tutorial, and [limits page][limits] used
`fiveMinute`. Prefer the module contract for the literal manifest value. Do not
silently propagate incidental example spellings or treat multiple official pages
as automatically consistent.

The retrieved limits page also adds interval-specific restrictions beyond the
overall trigger count. Link to the current limits rather than reproducing a
partial numeric table that may become stale.

## Implications across reader needs

The following placement guidance applies the approved
[editorial specification](../../../specs/forge-reference-app-documentation.md).
It is not an additional platform contract or a replacement for upstream Diátaxis.

| Reader need | Evidence-backed content for a scheduled app                                                                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Explanation | Explain why scheduled work fits this example; contrast with a product event or another viable architecture without claiming it was evaluated unless evidence says so.                  |
| Tutorial    | Guide supported setup, deployment, installation, and observation; describe waiting and observable effects accurately. Do not promise immediate execution or fabricated success output. |
| Reference   | Map manifest module keys to the relevant function or Remote endpoint, describe app-specific interval/configuration choices, and link to the platform contract.                         |
| How-to      | Describe a supported variation or label it as a proposed adaptation. Revisit identity, duplicate handling, retry behavior, and observation when the execution model changes.           |

Consider all four needs without requiring four files or folders. Keep shared
setup canonical. The README remains the front door; changing code, running
checks, debugging, and maintenance belong with the contributor-guide
specialization rather than being expanded here.

## Limits of generalisation

This example does not establish web-trigger authentication, product-event retry
semantics, or UI module behavior. Inspect each app's actual manifest and handlers
and retrieve the corresponding module contracts. Do not generalise scheduled
trigger behavior to other trigger types.

No scheduled app or trigger was run during research. The six candidate libraries
are not runnable observation evidence; see
[source provenance and gaps](source-provenance-and-gaps.md).

[module]: https://developer.atlassian.com/platform/forge/manifest-reference/modules/scheduled-trigger/
[tutorial]: https://developer.atlassian.com/platform/forge/add-scheduled-trigger/
[limits]: https://developer.atlassian.com/platform/forge/limits-scheduled-trigger/
[costs]: https://developer.atlassian.com/platform/forge/optimise-forge-costs/
