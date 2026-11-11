---
name: forge-manifest
description:
  Use this skill when reading, writing, or validating a Forge app's manifest.yml,
  choosing or verifying module types, declaring permissions/egress/CSP, wiring
  functions to extension points, or diagnosing manifest-related lint or deploy
  errors. Trigger on any mention of manifest.yml, Forge modules, scopes,
  egress controls, function keys, or handler wiring.
---

# Forge Manifest

## MCP server first

Before writing or modifying anything in `manifest.yml`, consult the `forge_knowledge` MCP server:

- Call `forge-app-manifest-guide` for authoritative manifest structure and field reference.
- Call `list-forge-modules` to enumerate all valid Forge module types organised by product — do not guess module names from memory.
- Call `search-forge-docs` for specific module properties, required scopes, or syntax examples.

> Never infer module names, property names, or required scopes from memory alone — the manifest schema evolves and errors cause deploy failures.

## Manifest as source of truth

All UI surfaces, functions, scopes, egress, and CSP are declared in `manifest.yml`, not hard-coded in source. The manifest wires source code into Forge extension points.

## Reading and editing the manifest

### Reading the manifest with `yq`

Once a manifest has more than 3–4 modules, **always query targeted paths rather than opening the whole file** — this keeps context clean and avoids loading irrelevant sections.

Read a single value:

```bash
yq '.permissions.scopes' manifest.yml          # list declared scopes
yq '.permissions.external.fetch.backend' manifest.yml  # list egress URLs
```

List all function keys and their handlers:

```bash
yq '.function[] | .key + " → " + .handler' manifest.yml
```

List all modules by type:

```bash
yq '.modules | keys' manifest.yml
```

Find all entries for a specific module type:

```bash
yq '.modules["jira:issuePanel"]' manifest.yml
```

Check a specific module's resource and function reference:

```bash
yq '.modules["jira:issuePanel"][0] | pick(["key", "resource", "function"])' manifest.yml
```

Use these read queries to understand the current state before making any write.

### Editing the manifest

**Never use `create_file` or `find_and_replace_code` alone for manifest changes.**

Always follow this sequence for every edit:

1. Query the relevant path with `yq` (read-only) to confirm current state before changing it.
2. Make the targeted change — prefer `yq -i` for surgical edits (adding/updating a single property) to avoid accidentally corrupting YAML structure.
3. Validate YAML syntax with `yq`:

   ```bash
   yq '.' manifest.yml
   ```
4. Validate against the Forge manifest schema with:

   ```bash
   forge lint
   ```
5. Fix any errors reported before proceeding.

### Write patterns

Add a new scope:

```bash
yq -i '.permissions.scopes += ["read:jira-work"]' manifest.yml
```

Add an egress URL:

```bash
yq -i '.permissions.external.fetch.backend += ["https://example.com"]' manifest.yml
```

Set a function handler:

```bash
yq -i '.function[0].handler = "index.myHandler"' manifest.yml
```

## Function key and handler wiring

The manifest `function.key` must match the exported symbol name used in `handler: index.EXPORT_NAME`. For example, `handler: index.lifecycle` requires an export named `lifecycle`. Keep keys and export names aligned — wiring tests resolve the export name from the `handler` field, not the `key`.

### Function key naming (23-character limit)

Forge lint enforces a **23-character maximum** on `function.key` (`valid-module-required`), matching the pattern `^[a-zA-Z0-9_-]+$` — see `references/manifest-reference/function.md`. A name like `executeSchemaCreationJob` (24 chars) fails.

Name keys as verb+Noun in lowerCamelCase and drop filler words the module type already implies (`execute`, `process`, `perform`, `job`, `task`, `handler`, `function`):

- `executeSchemaCreationJob` (24) → `createSchema` (12)

**Prefer an `on`-plus-event-name prefix for functions bound to a discrete, uniquely-named event** — it makes the manifest's trigger wiring readable and traceable at a glance:

- **Product events** (Jira/Confluence/Bitbucket/Compass, e.g. `jira:issueCreated`) → `onIssueCreated`
- **App life cycle events** (`installed`, `upgraded`, `preUninstall` modules) → `onInstalled`, `onUpgraded`, `onPreUninstall`
- **Data security policy events** → `onPolicyUpdated` (name after the specific policy event)

**Do not use the `on` prefix for triggers with no discrete named event** — it implies an event that doesn't exist:

- **Scheduled triggers** (cron, no event) → verb+noun instead, e.g. `runSchemaSync`, `syncNightly`
- **Web triggers** (generic HTTP invocation) → verb+purpose, e.g. `handleWebhook`

If a name still exceeds 23 chars after applying verb+noun, abbreviate the noun consistently (`Configuration`→`Config`, `Notification`→`Notify`, `Synchronization`→`Sync`) rather than truncating ad hoc.

## Scopes and permissions

- Minimise scopes — only add what is strictly required for needed APIs.
- Prefer `.asUser()` in resolvers; it implements its own authorization check.
- If using `.asApp()` in a user context, perform explicit authorization checks via product permission REST APIs.
- You MUST redeploy AND THEN reinstall the app if you add additional scopes or egress controls.

## Egress and CSP

Any external HTTP or image access must be declared in `permissions.external` before it will work:

- `permissions.external.fetch.backend` — for backend egress URLs
- `permissions.external.fetch.client` — for client-side fetch
- `permissions.content.styles` — for external stylesheets
- `permissions.external.images` — for image URLs used in UI Kit Image components

## Module-specific gotchas

These are known manifest traps — verify against `list-forge-modules` and the manifest guide before assuming a property exists:

- **`jira:entityProperty`** does NOT have a `keyConfigurations` property.
- **`jira:adminPage`** sidebar hierarchy (folder + child item) is a Jira Connect feature, NOT available in Forge. All `jira:adminPage` entries appear as flat items under Marketplace apps. `useAsConfig` and `useAsGetStarted` pages only appear as buttons in the Manage Apps table, not in the sidebar.

## Reference load triggers

The MCP server is the live, authoritative source for module-specific schema. These bundled references cover the top-level structure common to every manifest — load them for quick lookups without an MCP round-trip; still confirm module-specific properties against `forge_knowledge`.

- Read `references/manifest-reference/overview.md` for the top-level manifest structure: required/optional properties, the `app` dictionary, runtime/packaging settings, and the 200 KB manifest file size limit.
- Read `references/manifest-reference/permissions.md` when writing or reviewing `permissions.scopes`, CSP `content.scripts`/`content.styles`, or `permissions.external` egress (fetch, fonts, styles, frames, images, media, scripts).
- Read `references/manifest-reference/function.md` when validating `function.key`/`handler` constraints (length, regex), `providers.auth`, `timeoutSeconds`, or `runtime` overrides.

## After manifest changes

- If the app is currently tunnelling, you MUST redeploy and restart the tunnel after any `manifest.yml` change.
- If only source code (not manifest) changed during a tunnel session, do NOT redeploy — changes are hot-reloaded.
- If the user closes the tunnel after making changes, ask whether they want to redeploy so recent changes are deployed.
