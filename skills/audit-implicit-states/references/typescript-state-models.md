---
okf_version: "0.2.0"
type: Source synthesis
title: "State machine implementation styles in TypeScript"
description: "Compare representations and separate domain transitions from effects."
sources:
  - id: typescript-narrowing
    resource: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    title: "TypeScript Handbook: Narrowing"
    author: "org:Microsoft"
  - id: typescript-optional
    resource: "https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html"
    title: "Exact Optional Property Types"
    author: "org:Microsoft"
  - id: state-pattern-overview
    resource: "https://refactoring.guru/design-patterns/state"
    title: "State"
    author: "org:Refactoring.Guru"
  - id: state-pattern
    resource: "https://refactoring.guru/design-patterns/state/typescript/example"
    title: "State in TypeScript"
    author: "org:Refactoring.Guru"
  - id: local-sans-io
    resource: "https://github.com/ibuchanan/ranch-hand-skill-wrangler/blob/a543859452e8c86a7b3ad0cf67e44f4681ebcb70/skills/design-sans-io/SKILL.md"
    title: "Design Sans-I/O: Push I/O to the Edges"
    author: "org:Ranch Forge contributors"
generated:
  by: agent:rovo
  at: "2026-12-28T16:46:40Z"
---

# State machine implementation styles in TypeScript

A machine makes the current state and incoming event explicit, along with any
conditions that affect the outcome. A configuration mode is not necessarily a
lifecycle state: use a named mode like `'strict' | 'lenient'`
when it clarifies a policy choice, and keep an independent predicate boolean.

| Style                                            | Prefer when                                                                     | Watch for                                                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Discriminated union and pure transition function | A scoped lifecycle has variants with different required data or legal events.   | State exhaustiveness does not test the behavior of each state/event pair.                                             |
| Transition table                                 | The topology is mostly a mapping from a known state/event pair to a next state. | Guards and effects can obscure the mapping if embedded in table entries; make missing entries deliberate.             |
| State objects (the State pattern)                | Distinct variants own substantial behaviors that benefit from delegation.       | State objects can hide the graph and add indirection to a small lifecycle; class instances are not plain stored data. |

## Model the invariant, not the payload space

For example, `loading | ready | failed` may be three lifecycle alternatives even
if the data attached to `ready` has arbitrarily many values. Make that data
required on the `ready` variant rather than optional on all variants. Count only
identified finite dimensions, and distinguish type-admitted, observed reachable,
and intended states. Document whether absence and explicit `undefined` are
separate in the current code. With `exactOptionalPropertyTypes`, `field?: T`
does not allow writing explicit `undefined` unless the declared value type
allows it; reading an absent optional field can still yield `undefined`. Check
the project's compiler settings and the actual presence checks.

## Keep decisions pure, effects at the boundary

Use `assertNever` (or an equivalent `never` assignment) to catch omitted members
of a closed union. Separately decide what happens for a known event in a state
that does not accept it: ignore, reject, defer, or otherwise preserve the
observed behavior. A pure transition can return the next state and descriptions
of effects; the caller performs I/O and feeds resulting events back. Preserve
ordering and failure behavior in the proposal. TypeScript exhaustiveness does
not validate untrusted persisted or external data and does not prevent stale
async completions by itself.
