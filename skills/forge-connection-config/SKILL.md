---
name: forge-connection-config
description: Guides Forge apps through connection configuration for external systems. Admin setup surfaces, environment-aware stored settings, KVS-backed secrets, resolver wiring, health checks, and cleanup. Use when adding, reviewing, or debugging app configuration flows, Configure or Get started admin pages, connection status gating, or deployment-safe connection defaults.
---

# Forge Connection Config

Use this skill to build Forge connection setup as an explicit lifecycle, not as scattered nullable fields. The goal is a deploy-safe app where admins can configure a connection, users see clear unconfigured states, secrets stay secret, and uninstall cleanup is intentional.

## Authoritative docs first

Before changing code or `manifest.yml`, verify current syntax against Atlassian developer docs or the `forge_knowledge` MCP server. Prefer these docs for the named concern:

- **Jira Configure/Get started/admin pages:** `https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-admin-page/`
- **Forge resolver and frontend `invoke()` wiring:** `https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/`
- **KVS unencrypted app config:** `https://developer.atlassian.com/platform/forge/runtime-reference/storage-api-basic-api/`
- **KVS encrypted secret storage:** `https://developer.atlassian.com/platform/forge/storage-reference/kvs-api-secret/`
- **Manifest permissions, scopes, and egress:** `https://developer.atlassian.com/platform/forge/manifest-reference/permissions/`
- **Forge lifecycle events and pre-uninstall cleanup:** `https://developer.atlassian.com/platform/forge/events-reference/life-cycle/`
- **Forge fetch API for backend health checks:** `https://developer.atlassian.com/platform/forge/runtime-reference/fetch-api/`
- **UI Kit component details:** load the `forge-ui` skill or query `forge_knowledge` for current component props and design tokens.
- **Manifest authoring details:** load the `forge-manifest` skill before editing modules, scopes, egress, resources, or function handlers.

## Default workflow

1. **Map the connection.** Identify the external system, required non-secret settings, secret credentials, health-check endpoint, and which Forge environments need distinct values.
2. **Choose the surfaces.** Use a Configure page for admin input, a Get started or plain admin page for onboarding/status, and product surfaces only for status-gated user experiences.
3. **Model the lifecycle.** Represent `unconfigured`, `configured`, `unhealthy`, `reset`, and `cleanup attempted` states explicitly.
4. **Separate config from secrets.** Store non-secret connection settings in KVS and credentials with `kvs.setSecret`; return `hasToken`/`hasCredential` booleans to frontends, never secret values.
5. **Wire through resolvers.** Frontends use `@forge/bridge` `invoke()`. Backend resolvers validate, normalize, store, reset, and health-check. Do not import Forge storage APIs in frontend code.
6. **Validate manifest and runtime behavior.** Check scopes, egress, resources, handlers, resolver names, and the narrowest relevant tests or Forge command.

## Configuration model

Use one backend-owned source of truth for installation-level connection state, usually Forge KVS:

```ts
interface ConnectionConfig {
  url?: string;
  isConfigured: boolean;
}
```

Recommended lifecycle behavior:

- **Install/upgrade:** seed an unconfigured sentinel with `isConfigured` set to `false` only when no config exists. Install handlers must be idempotent and must not overwrite admin-provided config.
- **Save:** validate required fields, trim strings, parse URLs with `new URL(...)`, allow only expected protocols (usually `https:`), store normalized non-secret settings with `kvs.set`, and store credentials with `kvs.setSecret`.
- **Read:** treat missing or malformed stored data as unconfigured. Return only non-secret fields and secret-presence booleans.
- **Reset:** restore the explicit unconfigured sentinel and delete related secrets.
- **Pre-uninstall:** delete config and secrets separately in the `preUninstall` lifecycle handler; keep cleanup within the lifecycle timeout and do not rely on product API calls after uninstall completes.

`@forge/kvs` requires the `storage:app` scope. It already runs in app context; do not use `.asApp()` chaining with KVS.

## Surface selection

Use separate surfaces for separate jobs:

- `jira:adminPage` with `useAsConfig: true`: task-focused Configure page from Manage Apps.
- `jira:adminPage` with `useAsGetStarted: true`: first-run onboarding checklist from Manage Apps.
- Plain `jira:adminPage`: persistent admin status page in Jira settings.
- Product surface such as `jira:issuePanel`: user-facing feature gated by config state.

Forge Configure and Get started admin pages appear as Manage Apps buttons and have specific manifest validation rules. Do not assume Jira Connect admin-page hierarchy or sidebar behavior applies to Forge.

## Resolver contract

Split resolver concerns so admin pages and product surfaces do not share oversized payloads:

```text
src/resolvers/
  config.ts    getConfig, saveConfig, resetConfig, getConfigStatus
  health.ts    getHealthCheck
  index.ts     compose resolver registrations
```

Recommended resolvers:

- `getConfig`: Configure page prefill. Return `url`, `isConfigured`, and `hasToken`; never return credentials.
- `saveConfig`: validate payload, normalize data, write config and secrets, then return structured success or field errors.
- `resetConfig`: restore the unconfigured sentinel, delete secrets, and return structured success/error.
- `getConfigStatus`: product-surface gate; return the smallest payload needed, usually only the configuration boolean.
- `getHealthCheck`: admin diagnostics such as config OK, secret present, connectivity OK, sanitized status code, and sanitized error text.

Every frontend `invoke("name")` must have a matching `resolver.define("name")`. Wrap storage and external HTTP calls in `try/catch` and avoid leaking raw tokens, headers, tenant data, or full third-party error bodies.

## UI behavior

Every surface needs explicit loading, configured, unconfigured, and error states.

Configure page:

- Explain what the connection enables and what credentials are required.
- Prefill only non-secret values from `getConfig`.
- Show secret presence with a boolean such as `hasToken`; never render the stored credential.
- Provide Save and Reset actions and disable overlapping writes with one `busy` flag.
- Show clear success and error messages for save/reset outcomes.

Get Started or status page:

- Use `getHealthCheck` to render an extensible checklist.
- Distinguish configuration problems from connectivity problems.
- Include Configure and Refresh actions where appropriate.

Product surface:

- Call `getConfigStatus` before rendering connected functionality.
- If unconfigured, show an empty/warning state telling users an admin must configure the app.
- Navigate admins to the Forge module when possible instead of hard-coding Jira admin URLs.

## Security and manifest guardrails

- Do not hardcode secrets in source, manifests, tests, examples, or docs.
- Keep production, staging, and development connection values distinct.
- Declare only required scopes and egress in `manifest.yml`; avoid wildcard egress for production connections.
- Use backend Forge fetch APIs for health checks so manifest egress rules apply.
- Declare external images used by UI Kit `Image` in `permissions.external.images`.
- Document required variables near the code or manifest section that consumes them, but use placeholders rather than real tenant data.

## Validation checklist

Before finishing connection-config work:

- Atlassian docs or `forge_knowledge` were checked for changed module, resolver, storage, permissions, or lifecycle syntax.
- Manifest resources match frontend files, and function handlers match exported symbols.
- `storage:app` is present when using `@forge/kvs`.
- Egress and image permissions are explicit and narrow.
- Every frontend `invoke("name")` has a matching `resolver.define("name")`.
- Frontend code does not import `@forge/kvs`, `@forge/api`, or backend-only modules.
- Save/reset/get/health resolvers handle malformed stored data and return sanitized errors.
- Install lifecycle is idempotent and reset returns to an explicit unconfigured state.
- Pre-uninstall deletes both non-secret config and secrets.
- Configure, Get Started/status, and product surfaces all render loading, unconfigured, configured, and error states.
