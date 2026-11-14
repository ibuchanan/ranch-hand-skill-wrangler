---
okf_version: "0.2.0"
type: Research Synthesis
title: "Test Desiderata 2.0 Provenance for Forge Testing"
description: >-
  Provenance and scope notes for applying Emily Bache's Test Desiderata 2.0 as testing-quality grounding in the Forge testing spec.
sources:
  - id: emily-bache-test-desiderata-2-0-primary
    resource: "https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/"
    title: "Test Desiderata 2.0"
    author: "person:Emily Bache"
    publication_date: "2025-12-08"
    note: >-
      Primary author-published article; the bundled copy records an update dated 2025-12-09.
  - id: emily-bache-test-desiderata-2-0-citation-url
    resource: "https://emilybache.com/test-desiderata-2-0/"
    title: "Test Desiderata 2.0"
    author: "person:Emily Bache"
    publication_date: "2025"
    note: >-
      URL listed in the existing test-desiderata CITATION.cff; canonical relationship to the primary article URL was not independently verified in this research pass.
  - id: kent-beck-test-desiderata
    resource: "https://testdesiderata.com/"
    title: "Test Desiderata"
    author: "person:Kent Beck"
    publication_date: "2019"
    note: >-
      Original framework and antecedent, not a replacement citation for Bache's 2.0 revision.
generated:
  by: agent:openai
  at: "2026-11-13"
---

# Test Desiderata 2.0 Provenance for Forge Testing

## Source evaluation

Emily Bache is the author of the primary article [“Test Desiderata
2.0”](https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/),
published December 8, 2025, and the bundled copy notes a December 9, 2025
update. The article describes its framework as a work in progress. It presents
four macro properties of a test suite—predict success in production, fast
feedback, support ongoing design change, and low total cost of ownership—and
discusses properties of individual tests that contribute to those goals.

The existing [`test-desiderata` citation
metadata](../../../test-desiderata/CITATION.cff) lists another URL,
`https://emilybache.com/test-desiderata-2-0/`, for the same title and author.
The workspace's bundled source is captured from `coding-is-like-cooking.info`.
This research did not independently verify that the two URLs resolve to
identical content or establish which is the canonical publication URL. Preserve
this discrepancy if citing provenance; do not silently replace or edit the
existing skill's metadata as part of work on `forge-testing`.

Kent Beck's [Test Desiderata](https://testdesiderata.com/) is the 2019
antecedent referenced by Bache. It is useful historical and conceptual context,
but Bache's article is the primary source for the 2.0 reorganization.

## Relevance to `forge-testing`

Use Test Desiderata 2.0 as quality grounding, consistent with the
specification—not as a checklist users must learn or a prescribed taxonomy of
test stages. It informs tradeoffs among production confidence, feedback speed,
maintainability, and design support. Forge-specific test choices still require
current official Forge documentation and the app's own contracts.

The five-stage progression in the `forge-testing` specification is a Forge
practice model, not a claim made by the Test Desiderata source. Keep the two
sources' roles distinct and do not attribute Forge platform behavior or stage
definitions to Bache.

## Existing local reference

The source text is already bundled at
[`skills/test-desiderata/references/test-desiderata-2.0.md`](../../test-desiderata/references/test-desiderata-2.0.md).
It identifies Bache, the December 8, 2025 publication date, and the December 9
update. That bundled copy supports local review but does not resolve the URL
canonicalization discrepancy noted above.
