---
name: design-api-first
description: Design and iterate on API specifications using an API-first approach. Use when creating new REST or GraphQL APIs, defining request/response schemas, or documenting existing endpoints before implementation.
---

# Design API First

Design and iterate on API specifications using a contract-first approach. Prioritize the API contract as the single source of truth to enable parallel development and consistent developer experience.

## Use this skill for

- creating new REST (OpenAPI), event-driven (AsyncAPI), or GraphQL specifications
- refining existing API contracts based on stakeholder feedback
- setting up an API-first lifecycle: design, mock, feedback, and iterate
- ensuring API design consistency and governance compliance
- designing APIs optimized for autonomous consumption by AI agents

## Workflow

1.  **Gather Requirements (Outside-In)**.
    - Identify consumers and their specific data/action needs.
    - Define functional requirements before picking a technology (REST vs. GraphQL vs. AsyncAPI).
2.  **Define the Contract**.
    - **REST**: Default to **OpenAPI Specification (OAS) 3.1+**. Use YAML for better readability.
    - **Event-Driven**: Use **AsyncAPI** for message-driven architectures.
    - **GraphQL**: Use **SDL** for client-driven query flexibility.
    - Define clear resource paths, HTTP methods, status codes, and request/response schemas.
3.  **Mock & Simulate**.
    - Generate a functional mock server (e.g., via `prism` or a Postman mock) immediately after the first draft.
    - Provide the mock endpoint to frontend or consumer teams to allow parallel development.
4.  **Feedback & Iteration**.
    - Share the specification and mock with stakeholders (PMs, Developers, Architects).
    - Collect feedback on naming, structure, and usability.
    - Iterate on the specification *before* writing any implementation code.
5.  **Validate & Enforce**.
    - Run API linting (e.g., `spectral`) to ensure compliance with organizational style guides.
    - Check for breaking changes against previous versions using schema comparison tools.

## Reference load triggers

Do not load these by default. Read the smallest reference that answers the current question.

- Read `references/core-principles.md` when the user asks for the rationale behind API-First or a comparison with Code-First.
- Read `references/lifecycle-workflow.md` when setting up a design-led development process or stakeholder review cycle.
- Read `references/standards-tooling.md` when selecting tools for linting, mocking, documentation, or SDK generation.
- Read `references/governance-evolution.md` when designing versioning policies, enterprise standards, or APIs for AI agents.
- Read `references/atlassian-standards.md` when ensuring compliance with Atlassian's **AES-141 (API-First Mindset)** or using Atlassian Spectral rulesets.
- Read `references/SUMMARY.md` for a complete index of API-first research and specifications.

## Guardrails

- **AES-141 Compliance**: Adopt an "API-First Mindset" for all feature development to ensure extensibility and fairness to partners.
- **Contract-First Discipline**: Never start implementation code before the API contract is agreed upon.
- **Truth at Source**: The specification is the source of truth. Documentation and mocks must be auto-generated from the spec to prevent drift.
- **Consumer Focus**: Design for the consumer's needs, not the backend's internal implementation details.
- **Backward Compatibility**: Plan versioning (SemVer) and deprecation paths from the start to avoid breaking consumers.

