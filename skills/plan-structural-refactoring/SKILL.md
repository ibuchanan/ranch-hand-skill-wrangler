---
name: plan-structural-refactoring
description: Plan incremental refactors and agree on a spec with the user. Use when untangling control flow, rethinking module boundaries, reducing coupling, or investigating changes that span modules. Skip metrics-only reports, routine fixes, and implementation.
---

# Plan structural refactoring

<!-- cspell:words hotspot hotspots -->

Help the user decide what, if anything, should change. Use hotspots to decide
where to look, not what to fix. Aim to make behavior easier to follow or future
changes more local. Keeping the current design is a valid outcome.

## Boundaries

- Use this workflow on explicit invocation or a request to investigate a
  structural problem. Scope can range from one function to several modules.
  Finding a hotspot during unrelated work is not permission to start the workflow.
- Keep discovery read-only. Ask before installing tools, sending code to external
  services, or expanding the investigation to other repositories. A user's
  observations about another repo do not authorize inspecting it.
- Preserve observable behavior and public contracts by default. If a direction
  would intentionally change behavior or an API, surface that as a separate,
  explicit decision. Do not silently include it in a refactor.
- Agree on the design with the user, then obtain explicit approval of the draft
  before saving it. Approval to save the spec does not authorize code edits,
  autofixes, or external tickets. Implementation is a separate handoff.

## 1. Orient and ask early

Briefly inspect the project layout and relevant docs to understand the user's
goal and initial scope. Before narrowing the investigation or committing to an
explanation, ask what the user has noticed that code and tools may miss. For
example: “Which recent change was harder than expected because it touched
multiple places?” If the user already supplied that context, acknowledge it
rather than asking again. Use observations about ownership, recurring changes, or
other repos as hypotheses to test locally; proceed if the user has none to add.

Assume the user can make or route design decisions, not that they know the
subsystem. Look up facts in code, callers, tests, and docs rather than asking the
user to reconstruct them.

## 2. Gather scoped evidence

Request the following at the practice layer. Use a tool skill that explicitly
advertises the capability and supports the target; let that provider choose
invocation details. Check preconditions and side effects before using it. No
particular provider is required.

| Request field  | What to specify                                                                                                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Capability     | `static-analysis`                                                                                                                                                                                   |
| Target         | The relevant paths or modules, with callers or dependency edges as needed to answer the question.                                                                                                   |
| Criterion      | Surface control-flow hotspots and relevant dependency edges or cycles within scope. Apply repository rules where relevant; do not treat lower scores as success.                                    |
| Evidence       | Locations, measures or edges observed, analysis scope and exclusions, and which checks completed, failed, or were unavailable.                                                                      |
| Failure path   | If no provider matches, or the result is partial or fails, disclose what was not measured. Inspect control flow, callers, and dependencies manually; do not present manual findings as tool output. |
| Fix permission | Report only.                                                                                                                                                                                        |

Inspect representative paths and callers behind the findings. Check local change
history when it can confirm or challenge a co-change hypothesis. Identify the
friction, such as duplicated policy, hard-to-follow evaluation order, or edits
that must be synchronized across boundaries. Distinguish tool results, direct
observations, user context, and inference. Prefer one concrete example of a
costly change to a list of scores.

Inspect available coverage and tests for relevant outputs, defaults, errors,
ordering, and side effects. Coverage says what ran, not what was asserted. Use
Test Desiderata 2.0 to weigh production confidence, feedback speed, support for
further design changes, and cost of maintaining the checks. Where behavior is
poorly protected, plan a focused check at a stable boundary before moving it.

## 3. Work through tradeoffs with the user

Compare realistic alternatives against the same behavior or likely future
change. Consider both control flow and module design where relevant:

- A guard clause can clarify the normal path without lowering cyclomatic
  complexity. A lookup table can expose a genuine mapping but hide meaningful
  precedence. A strategy or polymorphism can isolate variants that change
  independently, but selection, lifecycle, and shared policy still live somewhere.
- A deeper module or a new boundary can hide a decision from callers. Trace what
  callers would need to know, where dependencies would point, and which files a
  likely change would touch. Reject moves that just add forwarding or shift
  coupling. Do not extract small helpers solely to lower a per-function score.

Ask **one consequential design question at a time**. Explain why it matters, show
relevant evidence, explain what viable options gain and cost, and recommend the
simplest option that addresses the observed problem. Include keeping the design
when it is a credible alternative. Say where complexity moves; challenge an
option if the extra indirection does not buy enough. Wait for the user's decision
before moving to a dependent question. If the user has not decided, do not
present an agent recommendation as agreement.

## 4. Draft an incremental spec and get approval

If the user decides not to refactor, state the reason and stop. Otherwise show a
standalone draft that captures:

- **Problem and scope:** observed friction, representative code paths or changes,
  evidence limits, and what is out of scope.
- **Decision:** chosen direction, material alternatives and tradeoffs, behavior
  and contracts to preserve, and any explicitly agreed exceptions.
- **First session-sized slice:** a concrete change at a named seam, the callers
  or paths in scope, checks and expected outcomes, and what evidence would justify
  continuing, revising, or stopping. Leave the project working if work pauses.
- **Later slices:** an outline with dependencies and decision points. Keep them
  provisional so the first slice can change the plan. Each should leave the
  codebase working on its own.

For example, if several callers duplicate fallback policy, a first slice might
move policy behind a private seam and migrate just one caller. Check the same
default result and error ordering, then see whether the caller needs to know less
about the policy before planning the remaining migrations.

Ask the user to approve the draft for saving. Revise it if needed; do not save an
unapproved draft or start implementing it. Use the user-designated destination or
an applicable project convention; if neither is clear, ask where to save it.
Hand off the approved spec for a separate implementation session.

## Reference load triggers

- Read [`references/architecture-signals.md`](references/architecture-signals.md)
  when investigating a hotspot or deciding whether a dependency or co-change
  pattern justifies a new boundary.
- Read [`references/refactoring-and-tests.md`](references/refactoring-and-tests.md)
  when comparing control-flow alternatives, choosing behavior checks, or
  sequencing an incremental refactor.
- Read [`references/agent-leverage.md`](references/agent-leverage.md) when
  deciding what to delegate to a coding agent, how much verification is needed,
  or how to assess the value of AI assistance.
