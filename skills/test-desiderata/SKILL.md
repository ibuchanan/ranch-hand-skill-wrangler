---
name: test-desiderata
description: Use this skill when writing, reviewing, or improving automated tests or test suites using the Test Desiderata 2.0 framework, especially when balancing production confidence, fast feedback, maintainability, design support, flakiness, diagnosability, isolation, or test brittleness.
---

# Test Desiderata

> Paths like `references/...`, `scripts/...`, and `assets/...` in this file are relative to this `SKILL.md`'s directory.

Use Test Desiderata 2.0 to improve automated tests as decision-support tools, not merely as coverage artifacts. Optimize for tests that help teams make safer changes with useful confidence, fast feedback, and sustainable maintenance cost.

## Use this skill for

- designing new automated tests or test suites
- reviewing existing tests for quality, brittleness, or missing signal
- diagnosing flaky, slow, over-coupled, unclear, or hard-to-maintain tests
- improving tests during refactoring or behavior changes
- choosing tradeoffs between confidence, speed, cost, and design flexibility

Do not use this skill to maximize coverage percentages mechanically. Coverage can reveal blind spots, but prefer tests that affect real engineering decisions.

## Default workflow

1. **Identify the decision the tests should support.** Determine the behavior, risk, regression, or design change the tests are meant to make safer.
2. **Separate suite-level and individual-test concerns.** Decide whether the main issue is overall suite value or the quality of specific tests.
3. **Assess suite-level desiderata.** Review whether the suite:
   - predicts success in production
   - is fast enough to provide actionable feedback
   - has low total cost of ownership
   - supports ongoing code design change
4. **Assess individual-test desiderata.** For relevant tests, check whether they are sensitive to meaningful behavior, deterministic, diagnosable, easy to read and update, order-independent, parallel-safe, minimally data-heavy, insensitive to internal code structure, organized, durable, necessary, composable, and capable of applying positive design pressure.
5. **Name tradeoffs explicitly.** A change that improves one desideratum may weaken another. Prefer recommendations that explain the tradeoff, such as faster feedback vs production realism or structure insensitivity vs diagnosability.
6. **Recommend concrete changes.** Suggest specific test cases, refactorings, fixtures, assertions, helpers, data simplifications, isolation fixes, or suite organization changes.
7. **Validate pragmatically.** Identify the narrowest relevant evidence that would confirm the recommendation. Prefer focused validation of the behavior under discussion before broad suite-level evidence. Distinguish expected validation signals from unrelated failures if results are already available.

## Review checklist

### Suite-level questions

- **Predict success in production:** Would a green suite meaningfully reduce deployment risk for the behavior users or operators care about?
- **Fast to get feedback:** Can developers get actionable signal quickly enough locally and in CI?
- **Low total cost of ownership:** Are failures, fixtures, data, and test infrastructure affordable to understand and maintain?
- **Support ongoing code design change:** Do the tests enable refactoring and redesign, or do they freeze incidental implementation structure?

### Individual-test questions

- **Behavior signal:** Does the test fail for meaningful behavior changes and ignore irrelevant internal refactors?
- **Execution qualities:** Are performance, latency, resource, or concurrency qualities covered where they matter?
- **Minimal data:** Does each fixture or dataset include only fields, records, and setup steps needed to express the scenario?
- **Isolation:** Is the test order-independent and parallel-safe, without shared-state interference?
- **Automation and determinism:** Does the test avoid manual judgment and uncontrolled time, randomness, network, and concurrency?
- **Diagnosability:** Would the failure message tell a maintainer what broke and where to investigate?
- **Readability and intent:** Is the scenario, rule, and expected behavior obvious from names, structure, and assertions?
- **Ease of update/write:** Would a legitimate behavior change require localized, understandable edits?
- **Structure insensitivity:** Is the test coupled to public behavior rather than private methods, call order, or internal data shapes?
- **Design support:** Does the test encourage clearer boundaries, simpler APIs, and useful composition?

## Reference load triggers

- Load `references/summary.md` when you need the Test Desiderata 2.0 vocabulary, checklist, or a quick reminder of suite-level vs individual-test properties.
- Load `references/test-desiderata-2.0.md` when explaining the framework, resolving nuanced tradeoffs, or grounding recommendations in the original model.
- Use `references/Test-Desiderata-2.0-980x551.jpg` only when a visual map of the framework would help the user understand the categories.

## Output contract

When reviewing or proposing tests, respond with:

- **Summary:** the main test-quality judgment in 1-3 bullets.
- **Suite-level findings:** relevant macro desiderata strengths and weaknesses.
- **Individual-test findings:** concrete examples tied to specific desiderata.
- **Prioritized recommendations:** ordered changes with expected benefit and tradeoff.
- **Validation:** focused evidence to check, or available results that support the recommendation.
- **Accepted tradeoffs:** any desiderata intentionally weakened and why that is acceptable.

## Example recommendation style

Prefer:

> This test is diagnosable and easy to read, but it is oversensitive to code structure because it asserts private call order. Move the assertion to the public result and keep one focused interaction test only if the collaborator protocol is a stable design decision.

Avoid:

> Add more tests and improve coverage.
