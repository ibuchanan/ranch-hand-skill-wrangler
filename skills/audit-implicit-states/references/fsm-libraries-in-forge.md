---
okf_version: "0.2.0"
type: Source synthesis
title: "Choosing a TypeScript FSM library in Forge"
description: "Compare a local transition function, Robot3, and XState without assuming platform compatibility."
sources:
  - id: xstate-quick-start
    resource: "https://stately.ai/docs/quick-start"
    title: "XState Quick Start"
    author: "org:Stately"
  - id: xstate-persistence
    resource: "https://stately.ai/docs/persistence"
    title: "XState Persistence"
    author: "org:Stately"
  - id: xstate-repository
    resource: "https://github.com/statelyai/xstate"
    title: "XState repository"
    author: "org:Stately"
  - id: robot-repository
    resource: "https://github.com/matthewp/robot"
    title: "Robot repository"
    author: "org:Robot contributors"
  - id: forge-node
    resource: "https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/"
    title: "Forge Node.js runtime"
    author: "org:Atlassian"
    last_modified: "2026-12-11"
  - id: forge-limits
    resource: "https://developer.atlassian.com/platform/forge/platform-quotas-and-limits/"
    title: "Forge platform quotas and limits"
    author: "org:Atlassian"
    last_modified: "2026-12-16"
generated:
  by: agent:rovo
  at: "2026-12-28T16:46:40Z"
---

# Choosing a TypeScript FSM library in Forge

<!-- cspell:words statechart -->

Start with a union and pure transition function. Add a dependency only when its
model or tooling addresses a recurring complexity that the app would otherwise
need to maintain itself.

| Option        | Useful when                                                                                    | Qualification                                                                                                    |
| ------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| No dependency | A small lifecycle has a few states, events, and guards.                                        | Keep an explicit test matrix for legal and rejected transitions.                                                 |
| Robot3        | The team wants a small declarative FSM and interpreter rather than writing its own.            | Verify the pinned package's type inference, module loading, and tooling against the target.                      |
| XState        | Hierarchical or parallel states, invoked actors, or statechart tooling justify a richer model. | Use docs for the installed major version. Snapshot restoration is not background execution or a retry guarantee. |

## Verify the target, not just the type checker

- Identify the host: Forge backend Node.js, Custom UI browser, or UI Kit.
  Check the relevant bundler, package exports and dependencies, size limits,
  and actual build/deploy/runtime behavior for the pinned package. Backend
  support for third-party Node packages does not verify a specific package or
  establish compatibility with a frontend host.
- For a backend invocation, don't depend on a live actor, timer, or a promise you did not await
  continuing after the handler returns. Keep long-lived execution in
  a platform-supported mechanism; see [Forge Workflows](forge-workflows.md).
- If persisting XState snapshots, the application owns storage, serialization,
  versioning, and coordination of concurrent updates. On restoration, XState
  documents that machine actions are not re-executed and invocations restart.
  Test those semantics against duplicate effects and recovery requirements.

These are candidates, not a Forge compatibility matrix. No package has been
installed, bundled, or exercised in a Forge app for this reference.
