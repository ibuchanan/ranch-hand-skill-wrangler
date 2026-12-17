---
okf_version: "0.2.0"
type: Research Synthesis
title: Behavior-preserving refactoring slices
description: Compare control-flow transformations and choose behavior checks and seams for a small first slice.
sources:
  - id: fowler
    resource: https://refactoring.com/catalog/
    title: Catalog of Refactorings
    author: "human:Martin Fowler"
  - id: bache
    resource: https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/
    title: Test Desiderata 2.0
    author: "human:Emily Bache"
  - id: field-study
    resource: https://doi.org/10.1145/2393596.2393655
    title: A Field Study of Refactoring Challenges and Benefits
    author: "humans:Miryung Kim, Thomas Zimmermann, and Nachiappan Nagappan"
  - id: regression-testing
    resource: https://doi.org/10.1109/ICSM.2012.6405293
    title: An Empirical Investigation into the Impact of Refactoring on Regression Testing
    author: "humans:Napol Rachatasumrit and Miryung Kim"
generated:
  by: agent:rovo
  at: "2026-12-17T22:26:41Z"
---

<!-- cspell:words Miryung Zimmermann Nachiappan Nagappan Napol Rachatasumrit -->

# Behavior-preserving refactoring slices

| Option                              | Useful when                                                                  | What to preserve or watch for                                                                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Keep the branch structure           | The branches fit together and order is important to comprehension.           | Name the actual friction; a test or clearer naming may be enough.                                                                         |
| Guard clauses                       | Exceptional cases obscure a coherent normal path.                            | Evaluation order, cleanup, and side effects. Nesting may fall without changing cyclomatic complexity.                                     |
| Lookup table                        | The decision is a stable key-to-value or key-to-handler mapping.             | Defaults, precedence, duplicate keys, and missing entries. A table can hide meaningful ordering or make a small decision harder to trace. |
| Strategy or polymorphism            | Variants have distinct behavior or dependencies and change independently.    | Selection and lifecycle move somewhere; count the indirection, registration paths, and shared policy, not just branches removed.          |
| Move or introduce a module boundary | A likely change crosses modules because a decision is exposed or duplicated. | Dependency direction, migrated callers, temporary adapters, and public contracts.                                                         |

**Choose behavior checks before the slice.** Identify contractual outputs,
errors, ordering and side effects at the relevant seam. Coverage shows execution,
not whether assertions would catch a regression. If a changed behavior is poorly
protected, plan a focused characterization check at a stable boundary before
moving it. Distinguish current behavior from desired behavior; confirm which
quirks are contractual before encoding or changing them. Check representative
variants, failure modes, and affected integration paths as warranted by risk.
Avoid asserting private call sequences unless the sequence is itself a contract.

**Test tradeoff:** Bache’s four goals are production confidence, fast feedback,
support for ongoing design change, and low total ownership cost. Prefer the
smallest reliable check that protects the behavior; add a boundary-level or
integration check when smaller tests cannot observe the real contract. Don’t use
an aggregate coverage target in place of meaningful assertions.

**Example first slice:** Introduce a private seam for one representative policy
and migrate one caller. Keep the existing default/error behavior and public API;
check those paths plus the caller’s side effects. Review whether the caller now
knows less about the policy. Proceed to other callers only if the seam helps;
otherwise revert or revise it before widening the change.

**Evidence limits:** The catalog explains mechanics; it does not rank designs.
The industrial study and regression-testing study motivate validating refactors
in context. Session-sized slicing is a risk-control choice of this practice,
not an optimal size established by these studies. Passing tests raises
confidence but does not prove equivalence.
