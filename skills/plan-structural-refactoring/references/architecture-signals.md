---
okf_version: "0.2.0"
type: Research Synthesis
title: Architecture signals and boundary tradeoffs
description: Interpret hotspot evidence and compare candidate module boundaries without optimizing proxy metrics.
sources:
  - id: parnas
    resource: https://doi.org/10.1145/361598.361623
    title: On the Criteria To Be Used in Decomposing Systems into Modules
    author: "human:David L. Parnas"
  - id: mccabe
    resource: https://doi.org/10.1109/TSE.1976.233837
    title: A Complexity Measure
    author: "human:Thomas J. McCabe"
  - id: churn
    resource: https://doi.org/10.1145/1062455.1062514
    title: Use of Relative Code Churn Measures to Predict System Defect Density
    author: "humans:Nachiappan Nagappan and Thomas Ball"
  - id: logical-coupling
    resource: https://doi.org/10.1109/ICSM.1998.738508
    title: Detection of Logical Coupling Based on Product Release History
    author: "humans:Harald C. Gall, K. Hajek, and Mehdi Jazayeri"
  - id: pocock
    resource: https://github.com/mattpocock/skills/blob/61703f8f71d668e40369940cc95e0d758d02e67b/skills/engineering/improve-codebase-architecture/SKILL.md
    title: Improve Codebase Architecture
    author: "human:Matt Pocock"
  - id: fallow
    resource: https://github.com/fallow-rs/fallow-skills/blob/1c8c0095a1fc5b48c9e4ec6a4770e71ca6eea32a/fallow/skills/fallow/SKILL.md
    title: Fallow skill
    author: "org:Fallow contributors"
generated:
  by: agent:rovo
  at: "2026-12-17T22:26:41Z"
---

<!-- cspell:words hotspot Parnas McCabe Cabe Nachiappan Nagappan Harald Hajek Mehdi Jazayeri Pocock -->

# Architecture signals and boundary tradeoffs

| Signal                      | What to verify before drawing conclusions                                                                                                                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cyclomatic complexity       | Which independent paths matter? Is the friction in ordering, side effects, nested policy, or necessary domain variation? Line count, nesting, and cyclomatic complexity measure different things.                                           |
| Dependency edges and cycles | Which callers depend on which decisions at compile time or runtime? Check public routes, configuration, and dynamic dependencies the analyzer may miss. A cycle is a lead, not an instruction to split.                                     |
| Churn and co-change         | Inspect representative commits and the analysis window. Separate forced synchronized edits from bulk formatting, generated changes, and features that legitimately touch multiple parts. Consider scope and size before ranking raw counts. |
| Human observations          | Ask for a recent change, ownership boundary, or expected variation that the tool cannot see. Check the local evidence without treating an experience from another repo as a local finding.                                                  |

**Boundary test:** Name the decision the proposed module would hide, who needs it,
and which likely change would touch fewer places. Trace both an example change
and a caller through the current and proposed structures. Does the new boundary
reduce caller knowledge or just add forwarding and a second place to look?
Compare keeping the design, deepening an existing module, and introducing or
moving a boundary when those are genuine alternatives.

**Tool output:** Record the scope and exclusions, and distinguish reported
facts from manually verified findings and hypotheses. An unavailable check is
not a clean result. Don’t move branches into helpers merely to lower the
per-function score; say what would be easier for a reader or a future change.

**Evidence limits:** McCabe defines a control-flow metric; Parnas argues for
information hiding through a worked decomposition. The churn and logical
coupling studies motivate using history to find leads, not a causal claim about
refactoring benefits. Pocock and Fallow provide practitioner heuristics, not
validated thresholds. Fallow is a possible tool provider, not a practice-level
requirement. Upstream links above are provenance, not runtime dependencies.
