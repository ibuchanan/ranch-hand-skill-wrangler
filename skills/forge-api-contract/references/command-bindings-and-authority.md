---
okf_version: "0.2.0"
type: Research Synthesis
title: "Command bindings, authority, and native completion"
description: >-
  Architecture vocabulary and verified Forge boundaries without conflating shared operations and permission.
sources:
  - id: backbone-glossary
    resource: "https://github.com/ibuchanan/explore-forge-json-rpc-backbone/blob/ba6a83d9fff021c14b65d91dc0ba33c68343719e/GLOSSARY.md"
    title: "Command architecture glossary"
  - id: backbone-explanation
    resource: "https://github.com/ibuchanan/explore-forge-json-rpc-backbone/blob/ba6a83d9fff021c14b65d91dc0ba33c68343719e/docs/explanation/explanation.md"
    title: "Command architecture explanation"
  - id: backbone-decision
    resource: "https://github.com/ibuchanan/explore-forge-json-rpc-backbone/blob/ba6a83d9fff021c14b65d91dc0ba33c68343719e/specs/command-architecture-decision.md"
    title: "Command architecture decision and deferred work"
  - id: forge-context-security
    resource: "https://developer.atlassian.com/platform/forge/app-context-security/"
    title: "App context security"
  - id: forge-web-trigger
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/web-trigger/"
    title: "Web triggers"
  - id: forge-async-events
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/async-events-api/"
    title: "Async events API"
  - id: forge-product-events
    resource: "https://developer.atlassian.com/platform/forge/events-reference/product_events/"
    title: "Atlassian app events: retry app and platform errors"
    last_modified: "2026-08-06"
  - id: forge-events-sdk
    resource: "https://registry.npmjs.org/@forge/events/3.0.10"
    title: "Published @forge/events 3.0.10 package metadata"
  - id: forge-events-sdk-artifact
    resource: "https://registry.npmjs.org/@forge/events/-/events-3.0.10.tgz"
    title: "Published @forge/events 3.0.10 types and JavaScript"
  - id: rpc-webtrigger-adapter
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/webtrigger.ts"
    title: "App-composed authenticated webtrigger adapter"
generated:
  by: agent:rovo
  at: "2026-11-13T07:08:00Z"
---

# Command bindings, authority, and native completion

<!-- cspell:words rovo webtrigger -->

Load when connecting a declared operation to a resolver, HTTP ingress, or native
Forge event. Sources were inspected on 2026-11-13. Pinned repository documents
are project evidence, not universal Forge policy. Official platform pages are
living contracts and should be rechecked for the relevant entry point.

## Vocabulary from the exploration

- **Command:** a named application operation with explicit input, successful
  output, and possible failures. Includes read-only operations; does not require
  a class hierarchy or CQRS architecture.
- **Outcome:** application success or failure, distinct from the caller's
  acknowledgement or response rules.
- **Adapter:** translates an invocation and its completion rules to Command
  input
  and outcome.
- **Binding:** deliberately selects a Command for a kind of invocation.
- **Addressability:** being able to name an operation, not permission to
  perform it.
- **Write uncertainty:** not knowing whether a change persisted. It is neither
  evidence of rollback nor permission to retry.

The exploration demonstrates shared operations with distinct caller authority.
Its decision record also retains historical experiments and unapplied upstream
work. Do not turn deferred trigger-library adoption, recorded test results, or
proposed abstractions into current package guarantees. This research did not
rerun those tests.

## Keep authority outside contract metadata

For each binding, identify:

1. Which operation and inputs are selected, and which fields are caller
   supplied.
2. Which installation, tenant, and principal values come from trusted sources.
3. Which app-owned authorization and business rules permit execution.
4. How the application outcome becomes the caller's response or native
   completion.
5. Whether repetition is safe and who decides retry policy.

Forge's app-context security documentation distinguishes secure resolver context
from browser-modifiable Bridge `getContext` values. Use the documented trusted
resolver context for authorization decisions; never promote browser payload
identity into that role. Trustworthy identity still requires an authorization
decision for the requested action.

Forge web-trigger URLs do not provide platform authentication. The inspected
library adapter requires app-provided installation resolution, authentication,
and construction of context from verified values. It also exposes audit hooks;
critical web policy requires an audit publisher. Metadata alone supplies none
of these application decisions.

Consuming Jira or Confluence REST APIs remains consumption of their existing
contracts. Shared app Commands do not require wrapping product APIs in JSON-RPC.

## Preserve native completion semantics

A native Forge entry point may call the executor directly. Do not manufacture a
JSON-RPC envelope merely to reuse application behavior. Translate the outcome
into the contract for that entry point rather than returning application failure
objects and assuming Forge interprets them as retry requests.

The official Async events API documents retry requests using `InvocationError`
and limits them by the event retention window. This is evidence for async
events,
not a universal rule for product, lifecycle, or scheduled events. Keep retry
permission, repeat safety, and write uncertainty separate.

## Verified product-event retry contract

The official [Atlassian app events
reference](https://developer.atlassian.com/platform/forge/events-reference/product_events/)
was fetched directly with HTTP 200 on 2026-11-13. It displays a last-updated
date
of 2026-08-06. Its URL uses an underscore; the hyphenated URLs returned by MCP
discovery were broken. This resolves the source-access gap, not deployed
behavior.

### App-requested and platform retries are different

- An app requests retry by **returning** `new InvocationError(options)` from the
  product-event handler. A business failure object or JSON-RPC error envelope is
  not that completion signal.
- The documented app-requested retry maximum is four retries. Do not apply
  async-event retention-window rules to this event family.
- `retryAfter` is in seconds; the platform caps values above 900 at 900.
- The documented `retryData` maximum is 4 KB, with enforcement dated 2025-11-13.
  The page also warns that non-object data may be lost because of ECO-734.
  Use object data conservatively; the bug's current status was not independently
  checked.
- App-requested reasons are `FUNCTION_UPSTREAM_RATE_LIMITED` and
  `FUNCTION_RETRY_REQUEST`.
- A retry adds `event.retryContext` with `retryCount`, `retryReason`, and
  `retryData`. The reason and data reflect the retry request.
- Forge documents automatic retries for platform failures such as out-of-memory
  and timeouts, with separate platform reason codes. This does not authorize
  synthesizing those codes as app retry policy.

The page does not explicitly establish what arbitrary thrown application errors
or rejected promises do. Do not promise automatic retry for them or assert that
all exceptions are terminal. Use the documented returned signal when requesting
an app retry. Its ordinary handler example returns no value; do not add JSON-RPC
success framing. This is not evidence for every possible completion value.

### SDK cross-check: `@forge/events` 3.0.10

The npm `latest` tag resolved to 3.0.10 on 2026-11-13. The downloaded artifact
matched its published SHA-512 integrity metadata. Inspected files were
`out/index.d.ts`, `out/invocationError.{js,d.ts}`,
`out/invocationErrorCode.{js,d.ts}`, `out/retryOptions.{js,d.ts}`, and
`out/queueResponse.js`. This is a research baseline, not an installed consumer
version or a reason to upgrade an app automatically.

- Public exports include `InvocationError`, `InvocationErrorCode`, and
  `RetryOptions`. Explicit options require `retryAfter` and `retryReason`;
  `retryData` is optional. Omitting the entire options object defaults to one
  second and `FUNCTION_RETRY_REQUEST`.
- The constructor returns a plain serialized object with `_retry: true` and
  `retryOptions`; it is not an instance of `InvocationError`. Test returned
  shape,
  not `instanceof`, for this revision. Prefer the public constructor rather than
  handcrafting a private wire object.
- The constructor normalizes delays of zero or less to one second. It does not
  clamp 901 to 900; the upper cap is documented platform behavior, not SDK
  validation.
- The enum exposes both app and platform reason codes. Its broad type does not
  establish permission to request every code from application logic.
- These constructor files do not enforce retry counts or retry-data size. Type
  checking and local construction therefore cannot prove platform acceptance.

A fresh, isolated Node check loaded the published constructor and its direct
modules without installing packages. Default, zero-delay, and 901-second inputs
returned delays of 1, 1, and 901 respectively; all returned objects failed the
`instanceof InvocationError` check. No event was delivered and no retry
occurred.

Before authoring consumer fixtures, compare the app's actual locked SDK version.
Keep authorization, repeat safety, idempotency, and uncertain writes explicit;
a retry mechanism is not proof that repeating a Command is safe.
