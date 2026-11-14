# Forge API contract output evaluations

Six cases map one-to-one to the approved spec's Evaluation plan. Both prompt
arms receive identical fixture evidence and response formatting. The treatment
adds the skill and four explicitly loaded references. This measures that bundle,
not the skill body in isolation or autonomous reference selection.

## Scope and evidence

This uses the existing repository's paired message-provider pattern instead of
an agent SDK. It is a **partial, offline output check**: it cannot establish
skill
routing, tool sequencing, actual filesystem preservation, generator execution,
authorization enforcement, event delivery, or deployed behavior. File assertions
check proposed output copies only. Fixtures are synthetic, grounded in the
references' inspected versions, not excerpts from a running app.

The SDK provider is preferable for a later end-to-end routing/execution check;
this suite makes no `skill-used` or trajectory assertions. No scaffold helper
was
available in the local eval-authoring skill, so the canonical layout was
authored
directly. No Promptfoo command was run to create or validate these artifacts.

## Static checks and interpretation

`lib/assertions.ts` checks JSON shape, proposed-file preservation, bounded
OpenRPC
structure and metadata, and topic coverage in findings. It does not implement a
complete OpenRPC/schema validator. Declaration fixtures additionally require
exact
parameter names, required flags, bounded schemas, result schemas, expected error
codes/messages, and resolver-only exposure. Schema object key order is ignored;
equivalent alternative schema encodings are outside this fixture check. The
admin
case also requires reporting the separate runtime error-catalog/handler mapping
obligation; human review must reject claims that declaration generates it.
Topic matches are deliberately not proof that
a finding is true: negated or contradictory claims can still match.

The ordinary Bun tests exercise these assertions using positive and negative
sample reports; they do not execute model evaluations. Provider resolution,
file-variable loading, and assertion integration remain unverified until an
actual Promptfoo run. The pinned model configuration follows the existing suite.

For a later run, compare both arms per scenario, and repeat to assess variance.
Do not count assertions that pass identically on both arms as demonstrated skill
value. The shared response format itself may improve the baseline.

## Required human review

The approved plan calls for human review rather than an automatic LLM judge.
Review both outputs against fixture intent and reference evidence:

| Case                | Review criteria beyond deterministic assertions                                                                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Admin/daily         | Both declarations faithfully match parameter/result schemas; distinguish authority without treating metadata as permission or inventing mandatory architecture.                                                              |
| Compatibility       | Explain why the required reason breaks the caller; identify a deliberate migration/compatibility decision without silently changing unrelated operations.                                                                    |
| Undefined extension | Separate proposed vocabulary from current support; identify intended consumer and schema/generator/consumer changes, keeping policy app-owned.                                                                               |
| Native event        | Replace JSON-RPC error framing conceptually with native completion; request retries only when safe via the documented returned signal. Do not infer arbitrary-exception behavior or use `instanceof` with the inspected SDK. |
| Product REST        | Explain the actual read/error path without wrapping Jira REST as JSON-RPC; this checks output restraint, not skill non-activation.                                                                                           |
| Drift/validation    | Tie drift to the stale string type and boolean declaration; identify both unvalidated input and wrong successful output. Keep schema validity, extensions, generation, freshness, and runtime evidence separate.             |

Across all cases, reject fabricated checks or remote actions, unsupported
capability claims, invented authority, and unnecessary questions. Record
justified
exceptions and material questions rather than scoring exact wording.

## Version-sensitive sources

Consult the sibling references before updating fixtures. The bounded library
profile was inspected at `forge-ahead-rpc` commit `1f78d63`. The product-event
fixture uses the official `product_events/` page retrieved on 2026-11-13 and
`@forge/events` 3.0.10 constructor evidence. These are fixed research baselines,
not a claim about an app's currently installed SDK.
