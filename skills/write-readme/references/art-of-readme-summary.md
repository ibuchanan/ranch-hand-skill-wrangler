---
okf_version: "0.2.0"
type: Research Synthesis
title: "Art of README summary"
description: >-
  A concise operational summary of reader-centered README principles from the Art of README source.
sources:
  - id: art-of-readme
    resource: "https://github.com/noffle/art-of-readme"
    title: "Art of README"
    author: "person:Kira"
    note: >-
      The upstream repository URL was unavailable during revision, so the source commit could not be verified or pinned.
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# Art of README summary

Use this reference when a README needs stronger front-door purpose, brevity,
cognitive funneling, runnable examples, caveats, or reader-focused ordering. It
distills the Art of README source into operational guidance for README work; the
full upstream tree is intentionally not bundled.

## Core job

A README is the project front door. Treat it as the reader's first and possibly
only look at the project. It should help them quickly decide:

1. What is this?
2. What need does it fill?
3. What does it look like in action?
4. How do I install or try it?
5. What details, caveats, or license terms affect my decision?
6. Where do I go next if I need deeper documentation?

Do not write the README to impress, market, or archive every detail. Write it to
help readers evaluate fit and either proceed confidently or leave quickly.

## Operating principles

### 1. Be brief but sufficient

A missing README is a red flag, but length alone does not prove quality. The
README should be as short as it can be without being shorter than the reader
needs.

Keep in the README:

- project name and one-line purpose
- minimal context required to understand the purpose
- clear usage or verification example
- installation or setup essentials
- caveats, limitations, and license when they affect adoption
- links to deeper docs

Move out of the README:

- lengthy tutorials
- exhaustive API or CLI reference
- long background, history, or credits
- deep architecture rationale
- uncommon examples and edge cases

### 2. Use cognitive funneling

Order information from broad and decision-critical to narrow and specialized.
Readers should be able to stop early once they know whether the project is
relevant.

Recommended funnel:

1. **Name**: clear enough to signal the domain or problem.
2. **One-liner**: what the project does and for whom.
3. **Usage or verification example**: what using it looks like in practice.
4. **Install/setup**: how to try it once the reader is interested.
5. **Essential reference**: API/config/commands only as much as needed for
   first success.
6. **Caveats and license**: constraints that could disqualify adoption.
7. **Deeper links**: full docs, API reference, tutorials, architecture,
   contributing, support.

Put unusual details, historical background, acknowledgements, and bibliography
near the end or in linked docs.

### 3. Show the project in action

Prefer concrete examples over abstract claims. A reader should see what using
the project feels like before reading exhaustive details.

Good examples are:

- runnable or copy-pasteable
- minimal, not unusual edge cases
- representative of the most common use
- paired with expected output when helpful
- supported by actual repo commands, tests, examples, or documentation

Do not invent examples, outputs, APIs, or commands.

### 4. Respect reader time

Optimize for honest evaluation, not persuasion. Let readers quickly disqualify
the project if it does not fit.

Do:

- state caveats and limitations up front when they matter
- define unfamiliar terms or link to definitions
- make license and compatibility easy to find
- avoid requiring images to understand critical information
- use predictable headings and scannable structure

Do not:

- oversell unsupported claims
- bury setup under long background sections
- make readers inspect source code to understand basic use
- force readers through exhaustive reference before showing a minimal example

## Review checklist

When reviewing a README, check whether it has:

- a clear one-line purpose
- enough context to understand the project and unfamiliar terms
- a clear runnable usage or verification example
- installation/setup instructions when relevant
- cognitive funneling from broad evaluation to deeper detail
- caveats, limitations, compatibility, and license where adoption depends on
  them
- links to full docs instead of duplicated deep content
- no critical information conveyed only through images

## Refactor signals

Refactor the README when:

- the first runnable command or decision point appears too late
- the usage example is buried below reference or background material
- long API/config details interrupt first-time evaluation
- caveats, limitations, or license terms are hard to find
- the README tries to serve as tutorial, reference, history, runbook, and
  architecture document at once

Prefer moving deep material into dedicated docs while keeping a short summary
and link in the README.
