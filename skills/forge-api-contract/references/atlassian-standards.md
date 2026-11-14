---
okf_version: "0.2.0"
type: Atlassian Standard Synthesis
title: "Atlassian Extensibility Standards: API First"
description: >-
  Atlassian-specific mandates and tools for API-First design, including the AES ruleset.
sources:
  - id: aes-141
    resource: "https://developer.atlassian.com/platform/extensibility-standards/reference/api-design/AES-141/"
    title: "AES-141: Have an API first mindset"
  - id: aes-178
    resource: "https://developer.atlassian.com/platform/extensibility-standards/devguide/api-design/AES-178/"
    title: "AES-178: Spectral rules"
  - id: aes-index
    resource: "https://developer.atlassian.com/platform/extensibility-standards/"
    title: "Extensibility Standards Index"
generated:
  by: agent:rovo
  at: "2026-07-28T09:42:00Z"
license: "Proprietary"
---

# Atlassian Extensibility Standards: API First

Atlassian mandates an API-first approach to ensure products are extensible,
maintainable, and fair to Marketplace partners.

## Key Mandates

- **AES-141: API-First Mindset**: All feature development **must** start with
  an API-first mindset. This ensures extensibility is a core consideration
  from the start, rather than an afterthought.
- **Fairness to Partners**: API-first design levels the playing field between
  Atlassian-built features and Marketplace apps by ensuring the same
  interfaces are available to both.

## Enforcement & Tooling

- **Spectral Rules (AES-178)**: Atlassian uses
  [Spectral](https://docs.stoplight.io/docs/spectral) to define and enforce
  REST API design rules automatically in CI/CD.
- **Baseline Ruleset (AES-114)**: A shared ruleset that extends standard
  Spectral functions to ensure consistency across the Atlassian platform.
- **API Report**: Conformity is tracked via internal reports (e.g.,
  [go/api-report](https://go.atlassian.com/api-report)).

## Design Resources

- **API First Worksheet**: A specific tool used by Atlassian teams to evaluate
  if a new feature should be developed as an API first.
- **Resource Hierarchy (AES-163)**: Guidance on avoiding deep REST resource
  hierarchies to improve usability.
- **Standardized Errors (AES-116)**: Mandates a uniform error response layout
  for 2.0 APIs.

## Applicability

These standards apply to all teams developing extensibility-facing services.
While adoption varies by team (high for Changelogs, emerging for some
Jira/Confluence areas), the goal is company-wide alignment.
