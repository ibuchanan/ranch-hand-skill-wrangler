---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge Manifest Reference — Permissions"
description: >-
  The permissions.* section common to every Forge app: OAuth scopes, content/script CSP sources, and external egress (fetch, fonts, styles, frames, images, media, scripts).
sources:
  - id: manifest-reference-permissions
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/permissions/"
    title: "Permissions"
    last_modified: "2026-09-16"
    author: "org:Atlassian"
generated:
  by: agent:claude
  at: "2026-07-29T00:00:00Z"
---

# Permissions

## Verification scope

The official page was retrieved November 13, 2026. Its source update date above
is
separate from retrieval. The access mapping below was rechecked; the remaining
catalogue was captured July 29, 2026 and is not a fresh, exhaustive schema
audit.

| Observed dependency              | Declaration to investigate                                                         |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| Atlassian API operation or event | `permissions.scopes`, verified against the operation/event documentation           |
| External backend request         | `permissions.external.fetch.backend`                                               |
| External browser connection      | `permissions.external.fetch.client` (`connect-src`)                                |
| External stylesheet URL          | `permissions.external.styles`                                                      |
| External image URL               | `permissions.external.images`                                                      |
| Required inline styles           | `permissions.content.styles`, a content-CSP option, not a stylesheet URL allowlist |

External resource declarations can generate CSP too; the distinction is between
resource URLs and content-CSP options, not between egress and all CSP. Justify
each
grant from actual behavior. See [activation evidence](../manifest-activation.md)
for change-specific versioning and deployment follow-up.

## Overview

The `permissions` section in `manifest.yml` controls app access to remote
resources through OAuth 2.0 scopes and Content Security Policy (CSP)
configurations.

## Scopes

### Declaration

The `scopes` list declares required OAuth 2.0 scopes for authenticated Atlassian
Fetch APIs and events. Apps should request only the minimum necessary scopes.

```yaml
permissions:
  scopes:
    - "read:confluence-content.summary"
    - "write:jira-work"
```

Empty scopes (when no OAuth permissions needed):

```yaml
permissions:
  scopes: []
```

### Offline user impersonation

For scheduled triggers requiring offline user impersonation, declare scopes as a
map with `allowImpersonation: true`:

```yaml
permissions:
  scopes:
    read:confluence-content.summary:
      allowImpersonation: true
    write:confluence-content:
      allowImpersonation: false
    write:jira-work: {}
```

### Scope resources

Platform features like the App Storage API use OAuth 2.0 authentication.
Atlassian app scopes enable requested access levels — consult REST API
documentation for operation-specific requirements and events documentation for
event-specific scopes.

## Content Permissions

### Scripts

The `content.scripts` list defines allowed sources for the `script-src` CSP
policy:

```yaml
permissions:
  content:
    scripts:
      - "unsafe-hashes"
```

| Source                           | Description                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `unsafe-inline`                  | Allows inline `<script>` elements, `javascript:` URLs, inline event handlers |
| `unsafe-hashes`                  | Allows specific inline event handlers                                        |
| `unsafe-eval`                    | Allows `eval()` and similar code-generation methods                          |
| `blob:`                          | Allows `blob:` URIs as content source                                        |
| `<sha-algorithm>-<base64-value>` | Allows specific scripts matching hash (sha256, sha384, sha512)               |

### Styles

The `content.styles` list defines allowed sources for the `style-src` CSP
policy:

```yaml
permissions:
  content:
    styles:
      - "unsafe-inline"
```

| Source          | Description                                       |
| --------------- | ------------------------------------------------- |
| `unsafe-inline` | Allows inline resources and inline event handlers |

## External Permissions

Declares external resources accessible to Forge UI apps and external domains
Forge functions communicate with.

> Using external permissions may make apps ineligible for "Runs on Atlassian." Use the `eligibility` CLI tool to verify status.

### Configuration properties

| Property                        | Type      | Required | Description                                                                         |
| ------------------------------- | --------- | -------- | ----------------------------------------------------------------------------------- |
| `external.configurable.enabled` | `boolean` | No       | Enables customer-managed egress capability (immutable once deployed to production). |

### EgressPermission type

```yaml
permissions:
  external:
    fetch:
      backend:
        - address: "*.example-dev.com"
          category: analytics
          inScopeEUD: false
```

| Property     | Type      | Required | Description                                                                                                                      |
| ------------ | --------- | -------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `address`    | `string`  | Yes      | Target address for egress (following valid domain formats).                                                                      |
| `category`   | `enum`    | No       | Only `analytics` supported (pre-approved domains only); defaults `inScopeEUD` to `true`.                                         |
| `inScopeEUD` | `boolean` | No       | Indicates in-scope End-User Data egressing for analytics; defaults `true`; if `true`, app is ineligible for "Runs on Atlassian." |

### Valid domain formats

External domains follow CSP protocols in these formats:

- HTTPS/WSS URL: `https://www.example-dev.com`
- Valid domain name: `www.example-dev.com`
- Wildcard domain: `*.example.com` (supports nested subdomains)
- Generic wildcard: `*`

Regex validation pattern: `^(\*\.)?[.a-zA-Z0-9_\-\/:~#%]+$`

### Fetch: backend and client

`fetch.backend` declares external domains accessible to Forge functions and
Custom UI resolvers:

```yaml
permissions:
  external:
    fetch:
      backend:
        - "*.example-dev.com"
```

`fetch.client` declares allowed sources for the `connect-src` CSP policy and
prevents external link warnings on router navigation:

```yaml
permissions:
  external:
    fetch:
      client:
        - "*.example-dev.com"
```

Backend entries can also use the object form (with `category`/`inScopeEUD`) or
reference a `remotes` entry by key:

```yaml
permissions:
  external:
    fetch:
      backend:
        - remote: remote-backend
remotes:
  - key: remote-backend
    baseUrl: "https://example-dev.io"
    operations:
      - fetch
```

> **Data residency note:** for `PINNED` status eligibility, fetch addresses must exactly match remote `baseUrl` declarations or have `inScopeEUD:
  false`.

### Other external resources

```yaml
permissions:
  external:
    fonts:
      - "https://www.example-dev.com/fonts.css"
    styles:
      - "https://www.example-dev.com/stylesheet.css"
    frames:
      - "https://www.example-dev.com/embed/page"
    images:
      - address: https://www.example-dev.com/image.png
    media:
      - "https://www.example-dev.com/video.mp4"
    scripts:
      - "https://www.example-dev.com/script.js"
```

`scripts` entries also accept the object form with `category`/`inScopeEUD`
metadata, same as `fetch.backend`.

To enable popups from embedded iframes, allow a client fetch address of `*`:

```yaml
permissions:
  external:
    fetch:
      client:
        - address: "*"
```

This adds `allow-popups` and `allow-popups-to-escape-sandbox` directives to
iframe sandbox attributes.
