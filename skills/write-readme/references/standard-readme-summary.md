---
okf_version: "0.2.0"
type: Research Synthesis
title: "Standard Readme summary"
description: >-
  A concise operational summary of Standard Readme structure and section guidance for open-source projects.
sources:
  - id: standard-readme
    resource: "https://github.com/RichardLitt/standard-readme/tree/5d18ad4db6a39fde5dc845258828153eda9828e8"
    title: "Standard Readme"
    author: "person:Richard Littauer"
    note: >-
      Upstream revision resolved from the repository's main branch on 2026-11-14.
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# Standard Readme summary

Use this reference when a README needs a predictable open-source library
structure, section completeness review, or Standard Readme-style consistency.

## Core job

Standard Readme treats `README` as the first entry point to code. It should tell
readers:

1. why they should use the project
2. how to install it
3. how to use it
4. how to contribute or engage
5. what license or terms apply

The goal is consistency: readers should spend less time searching for expected
information, and maintainers should have a clear structure to create, review,
lint, or generate READMEs.

## Applicability

Best fit:

- open-source libraries
- packages/modules consumed by developers
- repositories where install, usage, contributing, and license information are
  expected
- organizations that want README consistency across many repositories

Use with judgment for:

- documentation-only repositories, where install and usage sections may be
  optional or different
- services, apps, examples, or internal repos, where support, operation,
  ownership, or deployment may matter more than package-consumer sections

## Required core sections

A Standard Readme-style README usually needs:

- **Title**: project name as the main heading.
- **Short description**: one concise explanation of what the project does.
- **Install**: how to install or prepare the project, unless it is a
  documentation-only repo.
- **Usage**: how to use the project, ideally with a minimal example.
- **Contributing**: how to contribute or where to find contribution guidance.
- **License**: license or terms of use.

For a minimal README, these sections may be enough.

## Optional sections

Add optional sections only when they help the reader:

- badges
- long description or background
- table of contents
- security
- API
- extra examples
- maintainers
- thanks/acknowledgements
- related efforts

Do not add optional sections just to satisfy a template. Omit empty or
placeholder sections.

## Table of contents rule

A table of contents is required by Standard Readme, but optional for READMEs
shorter than 100 lines. Use this as a practical heuristic:

- under 100 lines: TOC is usually optional
- 100+ lines: consider a TOC if it helps navigation
- long or deeply nested README: consider splitting content into dedicated docs
  instead of relying only on a TOC

## Ordering guidance

Use a predictable order so readers can scan quickly:

1. title
2. badges, if useful
3. short description
4. longer context, if needed
5. table of contents, if useful
6. install
7. usage
8. optional sections such as API, security, background, examples, or maintainers
9. contributing
10. license

The exact order can change for audience needs, but install, usage, contribution,
and license should be easy to find.

## Review checklist

When reviewing a README against Standard Readme-style guidance, check that:

- the file is named `README` with an appropriate extension such as `.md`
- the title clearly names the project
- the short description explains what the project does
- install and usage instructions exist when relevant
- usage includes a minimal, evidence-backed example when possible
- contributing information or a contribution link exists
- license or terms are present
- optional sections are useful and not placeholders
- a TOC is present or intentionally omitted based on length and navigability

## Split signals

Standardization should not turn a README into a full documentation set. Move
content out when:

- API details become exhaustive
- usage examples become many recipes
- background becomes long narrative
- optional sections dominate the README
- a TOC masks rather than solves navigation problems

Keep the README predictable and complete, then link to deeper docs for detail.
