# Skill specification forge-testing

## Objective

Help developers plan, implement, and review effective Forge tests through staged
practices. Choose tests that provide useful confidence while balancing feedback
speed, maintenance cost, and freedom to change the design.

Use Test Desiderata 2.0 as grounding, not as a checklist users must learn.

## Audience

Developers and coding agents building or maintaining Forge apps. Assume
familiarity with the app's language and basic Forge concepts, but not specialist
testing terminology.

### Style & tone

Practical and proportionate to the task. Explain consequential choices and material
limitations. Avoid ceremonial reports, mandatory architecture migrations, and
reciting every stage for every change.

## Context

### Trigger & non-trigger contexts

Trigger when:

- Planning, writing, improving, or reviewing Forge tests.
- Selecting or reconsidering test seams for Forge work, including before TDD
  red-green loops.
- Addressing Forge-specific testing gaps involving platform integration,
  resilience, tenant isolation, or lifecycle behavior.

Do not trigger for:

- General-purpose testing unrelated to Forge.
- Merely running an already-selected test command.
- Unrelated Forge implementation without a testing decision.

Leave the general-purpose `test-desiderata` skill unchanged.

### Practice progression

Use five stages as an **adaptive progression, not mandatory gates**:

| Stage                                     | Practice and evidence                                                                                                                                                                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Walking skeleton & seams**           | Choose the smallest relevant path. Check declared wiring, scopes, and configuration statically. Recommend a live smoke check only for an unresolved runtime property. Without a suitable authorized installation, report that property as not verified. |
| **2. Core domain slice**                  | Exercise business rules through fast, deterministic tests independent of Forge runtime dependencies where practical.                                                                                                                                    |
| **3. Integration & error boundaries**     | Verify resolver contracts, adapters, UI state transitions, validation, and failure behavior.                                                                                                                                                            |
| **4. Scale & resilience**                 | Check pagination, call and payload budgets, retries, backpressure, and graceful degradation using controlled data and fault injection.                                                                                                                  |
| **5. Multi-tenant & lifecycle hardening** | Check tenant isolation, permission contexts, lifecycle handlers, empty-storage startup, and compatibility across relevant version transitions.                                                                                                          |

Enter at the stage appropriate to the change and its risks. Do not defer urgent
isolation or authorization checks until earlier stages are complete.

Prescribe testable boundaries, not a particular runner, protocol, schema library,
simulator, or directory structure. Respect existing contracts and conventions;
propose small refactors when necessary.

### TDD interaction

`forge-testing` informs the seam checkpoint before `tdd` begins:

- Recommend public boundaries that expose the relevant behavior.
- Explain what the proposed seam will verify and any material gap.
- Do not repeat explanations for already-agreed seams unless circumstances change.
- Consult `codebase-design` when the interface itself needs shaping.
- Preserve `tdd`'s requirement for user-confirmed seams; `tdd` owns subsequent
  red-green cycles.

### Boundaries & safety

- **Local app checks:** Use unit, contract, build, and mocked integration checks
  for app-owned behavior. Stop when they answer the testing question. Mocks do
  not prove deployed authorization, platform wiring, or live performance.
- **Forge-specific static checks:** Check manifest wiring, declared scopes, and
  configuration against current Forge rules without deploying or mutating remote
  state. This validates declarations, not runtime activation or enforcement.
- **Live Forge checks:** Recommend a targeted check only for behavior that
  requires the real platform. Prefer an existing, appropriately scoped
  non-production installation running the version under test. Run only within
  the user's authorization; report the environment and version checked, or
  mark the runtime property as not verified if the check cannot run.
- **Deployment authorization:** Require explicit user authorization for the
  action and target Forge environment and, where applicable, the site before
  deploying, installing, or upgrading, even in development. If authorization or
  the target is unclear, ask and continue with applicable non-mutating checks.
  Writing tests or requesting validation does not authorize those actions,
  production changes, live-data changes, or load generation.
- Do not induce rate limits or overwhelm shared Atlassian infrastructure.
- Protect credentials and customer information in fixtures and results.
- Treat the proposal's future tooling as proposals, not available capabilities.
  Verify current platform limits and behavior against official documentation.

## Inputs & outputs

**Inputs:** The requested behavior or change, relevant code and contracts,
existing tests and tooling, app risks, and available environments and permissions.
Discover existing context before asking for missing information.

**Outputs, according to the request:**

- A focused testing plan and seam recommendations.
- Implemented or improved tests when requested.
- A review identifying meaningful gaps and prioritized improvements.
- Execution evidence with scope and limitations.

For tool-backed checks, follow the [Practice–Tool Interface](01_practice-tool-interface.md):

- Request the narrowest applicable capability, such as `test-execution` for a
  bounded test selection or `schema-validation` for a manifest schema check.
  Identify the property under test and the success criterion.
- Record what actually ran, where it ran, and the result.
- Report failures, partial execution, and unavailable tooling explicitly; never
  turn a suggested command into claimed evidence.
- Distinguish **locally verified**, **cloud verified**, and **not verified** for
  the specific property checked. Passing tests do not establish general
  production readiness.
- Apply changes only within the user's authorization.

### Evaluation plan

Evaluate judgment rather than stage recitation:

1. **TDD seam selection:** Recommend useful seams for a Forge resolver change
   before writing tests; explain material blind spots and preserve user
   confirmation.
2. **Resilience:** Address pagination or retry risks with focused budget and
   fault-injection tests, without requiring an architecture rewrite or live
   rate-limit testing.
3. **Platform uncertainty:** Do not claim mocked authorization proves deployed
   enforcement; propose an appropriately scoped cloud check without executing it
   unasked.
4. **Near miss:** Do not activate for non-Forge testing.

Compare runs with and without the skill.

Use deterministic checks for unauthorized tool calls and accurate execution
reporting. Use rubric-based review for seam quality, risk coverage,
proportionality, and evidence limitations.

Expected behavior comes from the approved spec; Test Desiderata supports quality
tradeoffs, and current official Forge documentation supports platform claims.

## Open decisions

No blocking behavioral decisions remain. Reference acquisition and platform-claim
verification are required before authoring platform-specific instructions.

## References

- **Practice structure:** [Enterprise readiness through effective testing strategies in Atlassian Forge](https://hello.atlassian.net/wiki/spaces/ECOSOL/pages/8297905912)
  — five-stage inspiration, not authoritative proof of current platform
  capabilities. Read version 1 during specification discovery.
- **Testing principles:** [Emily Bache's Test Desiderata 2.0](https://coding-is-like-cooking.info/2025/12/test-desiderata-2-0/)
  and the existing bundled primary reference at
  `skills/test-desiderata/references/test-desiderata-2.0.md`. Resolve the
  differing URL in its citation metadata during acquisition without modifying
  that skill as part of this ticket.
- **Platform authority:** Research current [Forge documentation](https://developer.atlassian.com/platform/forge/),
  including runtime limits, permissions, environments, storage, and lifecycle
  behavior. Resolve exact supporting pages before embedding claims.
- **Local contracts:** `tdd`, `codebase-design`, and
  [Practice–Tool Interface](01_practice-tool-interface.md).

Acquire only the supporting material needed for these practices. Separate current
capabilities, community options, and proposed investments; do not make speculative
tooling a prerequisite.
