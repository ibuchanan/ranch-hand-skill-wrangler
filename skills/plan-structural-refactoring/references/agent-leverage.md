---
okf_version: "0.2.0"
type: Research Synthesis
title: Where coding agents help with structural refactoring
description: Calibrate agent use and review effort against field studies, refactoring studies, and benchmarks.
sources:
  - id: agentic-refactoring
    resource: https://doi.org/10.1145/3859242
    title: "Agentic Refactoring: An Empirical Study of AI Coding Agents"
    author: "humans:Horikawa et al."
  - id: llm-opportunity-selection
    resource: https://doi.org/10.1007/s10515-025-00500-0
    title: "Exploring the potential of general purpose LLMs in automated software refactoring: an empirical study"
    author: "humans:Bo Liu, Yanjie Jiang, Yuxia Zhang, Nan Niu, Guangjie Li, and Hui Liu"
  - id: smellbench
    resource: https://arxiv.org/abs/2605.07001
    title: "SmellBench: Evaluating LLM Agents on Architectural Code Smell Repair"
    author: "humans:Ion George Dinu, Marian Cristian Mihăescu, and Traian Rebedea"
  - id: metr-2025
    resource: https://arxiv.org/abs/2507.09089
    title: Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity
    author: "humans:Becker et al."
  - id: metr-2026
    resource: https://metr.org/blog/2026-02-24-uplift-update/
    title: We are Changing our Developer Productivity Experiment Design
    author: "org:METR"
  - id: swe-bench
    resource: https://arxiv.org/abs/2310.06770
    title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?"
    author: "humans:Jimenez et al."
generated:
  by: agent:rovo
  at: "2026-12-17T22:26:41Z"
---

<!-- cspell:words Horikawa Yanjie Jiang Yuxia Zhang Guangjie SmellBench Dinu Cristian Mihăescu Traian Rebedea METR -->

# Where coding agents help with structural refactoring

**Give the agent bounded work:** Trace specific callers, summarize a scoped
analyzer result, find tests that observe a contract, and compare named options
against one likely future change. Ask for paths, observed facts, and what the
agent could not verify. Keep ownership, acceptable tradeoffs, and approval with
the human. These are reviewable uses, not demonstrated universal speedups.

**Keep three claims separate:** The assistant found a plausible opportunity;
a patch passed behavior checks; the new design actually reduced change effort
or coupling. Each needs different evidence. Check for new dependencies,
unexpected scope, and how much review or rework the proposal costs. A smaller
helper or a higher benchmark score does not answer any of these by itself.

- **Direct refactoring evidence:** Horikawa et al. found that agents produced
  refactorings in an observational Java corpus, but measured structural gains
  were small on some metrics and known smell counts did not consistently fall.
  Liu et al. found that narrowing the task and specifying a refactoring type
  helped models recover known Java examples; this is not open-ended design
  discovery. The SmellBench preprint studies architectural smell repair in one
  Python repo and highlights false-positive triage and newly introduced smells.
- **Productivity evidence:** METR’s 2025 trial found a slowdown for experienced
  developers on familiar repos using early-2025 tools. Its February 2026 update
  calls the newer experiment an unreliable estimate because of participation and
  task selection, even though its raw results suggest speedups. Neither
  isolates architectural planning or measures lasting maintenance costs.
- **Benchmark evidence:** SWE-bench evaluates specified issue resolution against
  tests. It does not evaluate whether a proposed structural change was worth
  doing, what it cost to review, or how the next feature changed.

When comparing assisted and unassisted slices, include evidence gathering,
review, corrections, and repeated prompting in the time cost. Judge behavior
checks and structural consequences separately. No study here establishes that
agents should choose architecture autonomously or that this specific workflow
saves time; test those propositions locally if they matter.
