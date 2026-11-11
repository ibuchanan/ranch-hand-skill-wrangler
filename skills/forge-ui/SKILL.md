---
name: forge-ui
description:
  Use this skill when building, reviewing, or debugging the UI layer of an
  Atlassian Forge app — choosing between UI Kit and Custom UI, writing xcss()
  styles with design tokens, wiring frontend components to backend resolvers via
  Forge Bridge, declaring image/egress permissions in manifest.yml, or
  diagnosing UI-specific bundler and token errors. Do not use for general Forge
  CLI operations, manifest schema questions, or backend-only resolver logic.
---

# Forge UI

## MCP servers to consult first

Before writing or reviewing any UI code, use these MCP tools to get current,
accurate information — do not rely on memory alone:

- **`forge_knowledge` → `forge-ui-kit-developer-guide`** — authoritative UI Kit
  component API, props, and composition patterns.
- **`forge_knowledge` → `atlassian-design-tokens`** — fetch valid token names
  before writing any `xcss()` styles. Token names are specific; mistakes cause
  bundler failures at deploy time.
- **`forge_knowledge` → `forge-development-guide`** — broader Forge platform
  guidance when architecture questions arise.
- **`ads_mcp` → `ads_search_tokens`** — alternative token lookup via the
  Atlassian Design System MCP if `forge_knowledge` tokens are insufficient.
- **`ads_mcp` → `ads_search_components`** — ADS component guidance for
  accessibility and design patterns.

## Choosing a UI approach

Forge offers two UI models; pick based on requirements:

| Need                                                  | Use                                   |
| ----------------------------------------------------- | ------------------------------------- |
| Native Atlassian look, faster dev, sandboxed security | **UI Kit** (`@forge/react`)           |
| Full control, arbitrary npm packages, complex state   | **Custom UI** (iframe + Forge Bridge) |

Always prefer UI Kit unless the user explicitly needs something UI Kit cannot
provide. Custom UI requires additional CSP and egress declarations in
`manifest.yml`.

## UI Kit: xcss() and design tokens

- **Always** call `atlassian-design-tokens` from `forge_knowledge` before
  writing `xcss()` styles — never guess token names.
- Token family gotchas to remember:
  - Border radius: `"radius.medium"` — **not** `"border.radius"` (that is a
    border-width family)
  - Border width: `"border.width"`
- `xcss()` accepts **only design token values** — raw CSS property values like
  `"auto"`, `"pointer"`, `"none"`, `"solid"`, or `"transparent"` are
  **invalid** and will cause bundler failures at deploy time. Every value must
  be a token (e.g. `"space.050"`, `"color.background.neutral"`).
- Raw CSS property names that have **no token equivalent** (e.g. `background`,
  `border`, `cursor`) cannot be expressed in `xcss()` at all — omit them and
  rely on the component's default rendering. `Pressable`, for example, naturally
  renders without a visible background or border.
### Known-unsupported xcss() properties

`tsc` will **not** catch these — they pass TypeScript but fail silently at
render time (the browser ignores unsupported properties) or cause bundler
errors. When reviewing any `xcss()` call, scan for these and remove them:

| Property     | Why unsupported                | Alternative                                                              |
| ------------ | ------------------------------ | ------------------------------------------------------------------------ |
| `background` | No token equivalent            | Omit; use `backgroundColor` with a color token                           |
| `border`     | Shorthand; no token equivalent | Use `borderWidth`, `borderStyle`, `borderColor` separately with tokens   |
| `cursor`     | No token equivalent            | Omit; interactive components (`Pressable`, `Button`) set cursor natively |
| `flex`       | Not in xcss() allowlist        | Use `grow="fill"` on `Inline`                                            |
| `flexBasis`  | Not in xcss() allowlist        | Use explicit `width`/`height` with size tokens or pixel values           |
| `flexGrow`   | Not in xcss() allowlist        | Use `grow="fill"` on `Inline`                                            |

This list is a living record — add newly discovered unsupported properties here.

### Pre-deploy validation strategy

There is **no static tool** that comprehensively catches invalid `xcss()`
property names before `forge deploy`. The two-layer approach:

1. **Token values** — install `@atlaskit/eslint-plugin-design-system` in the
   project; it catches invalid/deprecated token strings at lint time.
2. **Property names** — use the known-unsupported table above as a manual
   checklist. When in doubt, cross-reference the official xcss() docs at
   https://developer.atlassian.com/platform/forge/ui-kit/components/xcss/ and
   the `Box` component props as a proxy for the supported property set.
3. **`forge tunnel`** — the fastest feedback loop for rendering issues; the
   browser console will show if a style is silently ignored.

- `Box` does **not** support a `grow` prop — `grow` belongs on `Inline` and
  `Stack`.
- `SectionMessage` appearance values: `"success"`, `"warning"`, `"error"`,
  `"information"`, `"change"` — **not** `"info"`.
- `LinkButton` can cause bundler TypeScript errors stricter than `tsc --noEmit`;
  prefer `Link` inside `Text` for external links if `LinkButton` fails to
  bundle.
- Image URLs used in the UI Kit `Image` component must be declared in
  `permissions.external.images` in `manifest.yml`.

## Wiring frontend to backend

- Frontends call backend resolver functions via Forge Bridge `invoke()` — never
  via direct HTTP. This ensures auth, tenancy, and policy enforcement.
- Never expose a public backend URL from a Forge app.
- Use `@forge/api` (`requestJira`, etc.) inside resolvers to call Atlassian
  product REST APIs — do not roll your own OAuth or token handling.

## Auth in resolvers

- Prefer `.asUser()` from resolvers — it implements its own authorization check
  automatically.
- If you use `.asApp()` in a user context, you must perform explicit
  authorization checks via the relevant product permission REST APIs.
- Minimize scopes; only add new scopes when strictly required.

## Manifest wiring for UI

For full manifest authoring guidance — module types, scopes, egress, CSP,
and schema validation — load the **`forge-manifest`** skill.

When a UI change requires editing `manifest.yml`, use a full manifest lifecycle:

1. Inspect the existing manifest with structured YAML tooling such as `yq`
   before changing scopes, egress, CSP, or image permissions.
2. Make the smallest required manifest edit and validate it with
   `forge manifest validate`.
3. Deploy or redeploy the app with `forge deploy`.
4. Run `forge install --upgrade` when scopes, permissions, or other install-time
   grants changed so the site receives the new permissions.

## Module quirks

- `jira:entityProperty` does **not** have a `keyConfigurations` property.
- `jira:adminPage` sidebar hierarchy (folder + child item) is a **Jira Connect**
  feature — **not available in Forge**. All `jira:adminPage` entries appear as
  flat items under Marketplace apps in Forge.
- `useAsConfig` and `useAsGetStarted` pages only appear as buttons in the Manage
  Apps table, not in the sidebar.

## Debugging UI issues

- Use `forge logs` to inspect runtime errors. Key flags: `-n` (line count),
  `-e` (environment: `development`, `staging`, `production`), `--since`
  (time range: e.g. `15m`, `12h`, `2d`).
- For bundler failures, check token names and component prop types against the
  `forge_knowledge` MCP tools before assuming a code bug.
- If the UI renders blank, check: resolver wiring in `manifest.yml`, Forge
  Bridge `invoke()` call signatures, and browser console via tunnel mode.
