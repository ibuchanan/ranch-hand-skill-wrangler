---
okf_version: "0.2.0"
type: Research Synthesis
title: "Forge Platform Constraints for Testing"
description: >-
  Official Forge documentation relevant to testing resolver contracts, authorization context, invocation budgets, tenant isolation, storage, lifecycle behavior, and environments.
sources:
  - id: forge-resolver
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/forge-resolver/"
    title: "Forge resolver"
    author: "org:Atlassian"
  - id: forge-app-context-security
    resource: "https://developer.atlassian.com/platform/forge/app-context-security/"
    title: "App context security"
    author: "org:Atlassian"
  - id: forge-invocation-limits
    resource: "https://developer.atlassian.com/platform/forge/limits-invocation/"
    title: "Invocation limits"
    author: "org:Atlassian"
  - id: forge-tenant-data-isolation
    resource: "https://developer.atlassian.com/platform/forge/tenant-data-isolation/"
    title: "Tenant data isolation in Forge apps"
    author: "org:Atlassian"
  - id: forge-security
    resource: "https://developer.atlassian.com/platform/forge/security/"
    title: "Security for Forge apps"
    author: "org:Atlassian"
  - id: forge-sql
    resource: "https://developer.atlassian.com/platform/forge/storage-reference/sql/"
    title: "Forge SQL"
    author: "org:Atlassian"
  - id: forge-sql-schema
    resource: "https://developer.atlassian.com/platform/forge/storage-reference/sql-api-schema/"
    title: "Manage database schemas"
    author: "org:Atlassian"
  - id: forge-lifecycle-events
    resource: "https://developer.atlassian.com/platform/forge/events-reference/life-cycle/"
    title: "Life cycle events"
    author: "org:Atlassian"
  - id: forge-environments-and-versions
    resource: "https://developer.atlassian.com/platform/forge/environments-and-versions/"
    title: "Environments"
    author: "org:Atlassian"
generated:
  by: agent:openai
  at: "2026-11-13"
---

# Forge Platform Constraints for Testing

## Scope and provenance

This is a navigation and testing synthesis of official Atlassian Forge developer
pages searched on November 13, 2026. Search results provided the content and
canonical page URLs, but not page revision dates. Reopen the linked pages before
relying on details that can change. This document describes test implications;
it does not prescribe a test runner or establish that local tests prove deployed
behavior.

## Relevant testing implications

- **Resolver and module contracts:** The [resolver
  guide](https://developer.atlassian.com/platform/forge/runtime-reference/forge-resolver/)
  documents how manifest modules connect to backend resolvers and frontend
  invocations. Test the application-owned contract and behavior at these
  boundaries. The guide notes that TypeScript type safety is not a security
  mechanism, so compile-time contract checks do not replace validation of
  untrusted inputs.
- **Authorization context:** [App context
  security](https://developer.atlassian.com/platform/forge/app-context-security/)
  distinguishes resolver context from browser-accessible context. Exercise
  authorization decisions with relevant user, tenant, and permission scenarios;
  do not treat a test using mocked context as proof of platform enforcement.
- **Invocation budgets:** [Invocation
  limits](https://developer.atlassian.com/platform/forge/limits-invocation/)
  describes invocation duration, payload, memory, and rate limits. Check bounded
  work, pagination, retry and backoff behavior, and graceful handling of
  exhaustion where those matter to the feature. Limits are subject to change:
  consult the live page rather than copying numeric values into long-lived test
  guidance. Do not deliberately generate load against shared infrastructure.
- **Tenant isolation:** The [tenant data isolation
  guide](https://developer.atlassian.com/platform/forge/tenant-data-isolation/)
  documents shared-process and state risks, including mutable module-level data.
  Where relevant, test that tenant-specific state is scoped correctly and that
  caches or persistence cannot return another tenant's data. A local simulation
  is useful evidence about app logic, not conclusive evidence about all deployed
  runtime behavior.
- **Shared security responsibilities:** [Security for Forge
  apps](https://developer.atlassian.com/platform/forge/security/)
  describes shared responsibility, scopes, data isolation, and environments.
  Use least-privilege and permission scenarios that match the app's declared
  behavior; keep live authorization verification distinct from unit or mocked
  checks.
- **Storage and schema lifecycle:** Forge's [storage
  overview](https://developer.atlassian.com/platform/forge/storage-reference/sql/)
  and [schema management
  guide](https://developer.atlassian.com/platform/forge/storage-reference/sql-api-schema/)
  describe installation-scoped storage and SQL schema update behavior. Apply
  migration and compatibility tests only when the app uses the corresponding
  storage technology; do not generalize SQL-specific recommendations to all
  Forge storage.
- **Lifecycle behavior:** [Life cycle
  events](https://developer.atlassian.com/platform/forge/events-reference/life-cycle/)
  documents install, upgrade, and pre-uninstall behavior. Test handlers against
  the event payload and version transitions the app actually depends on. For
  example, the documented upgrade event is associated with major-version
  upgrades, not every minor or patch release.
- **Environment differences:**
  [Environments](https://developer.atlassian.com/platform/forge/environments-and-versions/)
  documents Forge environments and versioning. Record whether evidence came from
  local execution, a development/staging installation, or production; do not
  imply one environment establishes behavior in another.

## Evidence boundary

These sources support the Forge-specific risk areas reflected in the
`forge-testing` practice progression: wiring, authorization, budgets, isolation,
storage, and lifecycle. They do not mandate a particular testing pyramid,
framework, simulator, repository layout, or stage sequence. Treat local tests as
local evidence and recommend narrowly scoped cloud checks only when a relevant
property depends on the real platform. Follow current documentation and user
authorization before any deployment, installation, or live test.
