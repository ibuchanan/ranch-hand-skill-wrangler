---
okf_version: "0.2.0"
type: Research Synthesis
title: "Test Desiderata 2.0 terminology reference"
description: "Secondary terminology reference for Test Desiderata 2.0."
sources:
  - id: local-reference
    resource: "https://www.atlassian.com/"
    title: "Test Desiderata 2.0 terminology reference"
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# Introduction

Emily Bache published the blog article _“Test Desiderata 2.0”_ on her website
**Coding Is Like Cooking**, where she presents a structured, updated vocabulary
for reasoning about software tests and test suites. The article clearly
distinguishes properties of entire test suites from properties of individual
tests, making trade-offs and tensions between different testing goals explicit.
By consolidating and naming these qualities in a coherent way, the article
provides a practical reference framework that helps teams discuss, evaluate, and
design tests more deliberately and with greater shared understanding.

Source: <https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/>

## Test Desiderata 2.0 — terminology reference

This document is a secondary lookup and orientation aid for the terminology used
in **Test Desiderata 2.0**.
It focuses on meaning and intent, not on the historical narrative or motivation
of the original article.

Primary reference:

- Emily Bache, _Test Desiderata 2.0_ —
  <https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/>

Use the bundled primary article reference when exact wording, nuance,
provenance, or citation quality matters. This summary was generated with AI
assistance and should not be treated as an independent primary source.

---

## Macro desiderata (properties of a whole test suite)

### Predict success in production

A test suite predicts success in production if a “green” result reliably
correlates with acceptable real-world behavior after deployment. The suite acts
as a proxy for production risk: failures that would matter to users, operators,
or the business should have a high probability of being detected before release.

This is not about perfection or completeness, but about _useful correlation_. A
suite can be extensive yet non-predictive if it focuses on incidental details,
or minimal yet predictive if it targets the right failure modes.

---

### Fast to get feedback

Fast feedback means the suite enables rapid learning cycles: developers can
quickly determine whether a change introduced a problem. Speed is measured in
_time to actionable information_, not just raw execution time.

This includes practical concerns such as local executability, CI latency, and
the ability to rerun or subset tests easily. Slow or cumbersome feedback reduces
the value of even highly accurate tests.

---

### Low total cost of ownership

A test suite has low total cost of ownership if it remains affordable to
maintain, understand, and operate over time. Costs include human effort
(debugging, updating, reading, onboarding) as well as machine resources.

A suite with high predictive power but excessive maintenance burden often
becomes neglected or actively avoided. Sustainable suites balance confidence
with long-term effort.

---

### Support ongoing code design change

Tests support ongoing design change when they remain useful while code
structure, architecture, or abstractions evolve. Rather than freezing the
design, the suite enables safe refactoring, redesign, and incremental learning.

This property is closely associated with iterative development and TDD-style
workflows, where tests influence and adapt alongside the code.

---

## Test-level desiderata (properties of individual tests)

### Sensitive to Behaviour

A test is sensitive to behaviour if it fails when externally meaningful behavior
changes, and passes when behavior remains the same. “Behavior” refers to
observable outcomes at the test’s chosen abstraction level.

Tests that fail on purely internal refactoring, while behavior is preserved, are
oversensitive to implementation details and provide poor behavioral signal.

---

### Sensitive to Execution Qualities (e.g. performance)

A test is sensitive to execution qualities if it can detect regressions in
non-functional properties such as performance, latency, throughput, or resource
usage.

This does not imply that all tests should check performance, but that the suite
should include checks aligned with execution characteristics that matter in
practice.

---

### Minimal Data

A test uses minimal data when it employs only the information necessary to
express the scenario being tested. Smaller data sets typically improve speed,
clarity, and stability.

Minimal data is about _sufficiency_, not artificiality: the goal is to remove
irrelevant detail, not to distort the scenario.

---

### Run in Any Order

A test that can run in any order produces the same result regardless of which
other tests ran before or after it. This implies independence from shared
mutable state.

Order independence reduces hidden coupling and simplifies execution, debugging,
and maintenance.

---

### Run in Parallel

A test that can run in parallel can execute concurrently with other tests (or
another instance of itself) without affecting outcomes.

Parallel safety implies strong isolation from shared resources and is a
prerequisite for scalable test execution on modern hardware and CI systems.

---

### Automated

An automated test runs without human intervention and produces an objective
pass/fail result. Automation enables repeatability, integration into CI
pipelines, and frequent execution.

Manual steps or subjective evaluation prevent reliable scaling of test feedback.

---

### Deterministic

A deterministic test yields the same result when run multiple times under the
same relevant conditions. Non-deterministic (flaky) tests increase diagnostic
effort and reduce trust in the suite.

Determinism often requires explicit control over time, randomness, concurrency,
and external dependencies.

---

### Diagnosable

A diagnosable test provides clear information about _what_ failed and _why_.
Failure output should guide investigation rather than merely signal that
something is wrong.

Good diagnosability reduces time spent interpreting failures and lowers overall
maintenance cost.

---

### Easy to Read

A readable test communicates its scenario, intent, and expectations clearly to
humans. Structure, naming, and data choice all contribute to readability.

Readable tests are easier to review, debug, and modify, especially by developers
who did not originally write them.

---

### Easy to Update

A test is easy to update when legitimate behavior changes require localized,
straightforward modifications. Tests that require large rewrites for small,
intentional changes are costly.

Ease of update is strongly influenced by scope, coupling, and
over-specification.

---

### Easy to Write

A test is easy to write when expressing new scenarios requires modest effort
relative to the value gained. Excessive setup, boilerplate, or tooling friction
discourages adequate coverage.

Writeability is affected by architecture, APIs, and test support infrastructure.

---

### Insensitive to Code Structure

A structure-insensitive test continues to pass when internal code organization
changes without affecting behavior. It avoids coupling to private methods,
internal data structures, or call sequences.

This property supports refactoring and architectural evolution without constant
test churn.

---

### Composable

A composable test design allows scenarios and assertions to be combined or
reused without duplication. Variation can be expressed by composition rather
than copy-paste.

Composability helps scale coverage while keeping the suite manageable.

---

### Documents Intent

A test documents intent when it makes explicit _why_ a behavior matters, not
just _what_ the code does. Intent captures rules, constraints, or domain
decisions that should remain stable over time.

Such tests act as living documentation that guides future changes.

---

### Durable (valuable over the product lifetime)

A durable test remains useful as the system evolves. It continues to validate
important behavior without frequent rewrites or obsolescence.

Durability reflects alignment with stable concepts rather than transient
implementation details.

---

### Necessary / Guides Development Choices

A test is necessary when it influences decisions: what to change, what to
refactor, what risk is acceptable. Tests that never affect decisions provide
little value.

This property focuses on decision support rather than raw coverage.

---

### Organized (easy to locate related test and code)

An organized test suite makes it easy to find tests relevant to a given piece of
code and vice versa. Naming, structure, and conventions all contribute.

Good organization reduces search cost and error risk during changes.

---

### Positive Design Pressure

A test exerts positive design pressure when writing or maintaining it encourages
clearer boundaries, simpler APIs, and better abstractions.

Difficulty in testing often reveals design issues; constructive pressure helps
improve the system rather than merely constrain it.

---

## Further reading & influences

- Kent Beck — _Test Desiderata_
- Ward Cunningham — Technical debt, software longevity
- James Shore — Tests as documentation and intent
- David Farley — Continuous delivery, feedback-driven development
- Jay Bazuzi, J. B. Rainsberger — Test diagnosability and organization
- FIRST principles (Ottinger & Schuchert)

See the original article for the full influence list and historical context.

Thanks to [Alexander Lanin](https://gist.github.com/AlexanderLanin)
for [this summary of Test Desiderata
2.0](https://gist.github.com/AlexanderLanin/daba32bb4cf0e8683216cbcb97c8bd33).
