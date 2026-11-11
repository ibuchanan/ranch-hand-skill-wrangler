---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge Manifest Reference — Function Module"
description: "The modules.function array common to nearly every Forge app: key, handler, providers/auth, timeoutSeconds, and runtime fields, with exact constraints (max length, regex, valid ranges)."
sources:
  - id: manifest-reference-function
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/modules/function/"
    title: "function"
    last_modified: "2026-07-29"
    author: "org:Atlassian"
generated:
  by: agent:claude
  at: "2026-07-29T00:00:00Z"
---

# Function Module

## Overview

The `function` module defines the app's behavior, which other modules reference for executing actions.

## Properties

| Property         | Type      | Required | Description                                                                                                                                                                                    |
| ---------------- | --------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`            | string    | Yes      | Unique identifier within the manifest, **max 23 characters**. Pattern: `^[a-zA-Z0-9_-]+$`                                                                                                      |
| `handler`        | string    | Yes      | Points to the function handling invocations. Format: `file.function` (e.g., `jira.issueCreationTrigger`). Pattern: `^[a-zA-Z0-9_-]+$`                                                          |
| `providers`      | Providers | No       | Required providers for the function.                                                                                                                                                           |
| `timeoutSeconds` | integer   | No       | Maximum timeout in seconds. Applies to scheduled triggers and async event consumers only. Range: 1–900 seconds. When a function is used by multiple modules, the lowest timeout value applies. |
| `runtime`        | Runtime   | No       | Overrides app-level runtime config. Currently supports only the `memoryMB` property.                                                                                                           |

## Example

```yaml
modules:
  function:
    - key: main
      handler: index.run
      runtime:
        memoryMB: 1024
```

## Providers

```
export interface ProviderReference {
  provider: string;
  requiredScopes?: string[];
}
```

| Property | Type                            | Required | Description                                                                                                                                                       |
| -------- | ------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth`   | List<ProviderReference\|string> | Yes      | Authentication provider keys or objects. Use `requiredScopes` to specify required OAuth scopes; if ungranted, triggers a consent flow before function invocation. |

```yaml
function:
  - key: google-macro
    handler: index.google_macro
    providers:
      auth:
        - provider: google
          requiredScopes:
            - "https://www.googleapis.com/auth/userinfo.profile"
            - "https://www.googleapis.com/auth/userinfo.email"
  - key: dropbox-macro
    handler: index.dropbox_macro
    providers:
      auth:
        - dropbox
```
