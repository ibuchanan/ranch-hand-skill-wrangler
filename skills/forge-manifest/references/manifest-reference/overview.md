---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge Manifest Reference — Overview"
description: >-
  Top-level manifest.yml structure common to every Forge app: required/optional properties, the app dictionary, runtime and packaging settings, and the manifest file size limit.
sources:
  - id: manifest-reference-overview
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/"
    title: "Manifest reference"
    last_modified: "2026-07-29"
    author: "org:Atlassian"
generated:
  by: agent:claude
  at: "2026-07-29T00:00:00Z"
---

# Manifest Overview

The manifest file contains three required top-level properties: `app`,
`modules`, and `permissions`, along with optional properties.

## Top-Level Properties

| Property         | Required | Description                                                                                                                    |
| ---------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `app`            | Yes      | Identifying information, licensing details, and app storage (EAP).                                                             |
| `permissions`    | Yes      | A list of the permissions required by the app.                                                                                 |
| `modules`        | Yes*     | A list of the modules used by the app. Cannot be empty. *Not required when `connectModules` is present.                        |
| `connectModules` | No       | Legacy Connect modules for backward compatibility supporting migration from Connect to Forge.                                  |
| `endpoint`       | No       | Remote endpoints referenced by remote resolver invocations.                                                                    |
| `providers`      | No       | Authentication providers used by the app.                                                                                      |
| `remotes`        | No       | A list of remote services required by the app (along with additional options for declaring egress details for data residency). |
| `resources`      | No       | A list of the resources used by the app.                                                                                       |
| `services` (EAP) | No       | Containerised services used by the app.                                                                                        |
| `environment`    | No       | Environment variables parsed by the Forge CLI for field values.                                                                |
| `translations`   | No       | Translation resources with fallback configurations.                                                                            |

## File Size Limit

The Forge platform enforces a maximum file size limit of **200 KB** for the
`manifest.yml` file.

## App Dictionary

The `app` section contains app-specific properties:

| Property    | Required | Description                                                                                      |
| ----------- | -------- | ------------------------------------------------------------------------------------------------ |
| `id`        | Yes      | A unique Atlassian resource identifier (`ari`) assigned to your app.                             |
| `connect`   | No       | Details specific to adopting Forge from Connect. Required if manifest has `connectModules`.      |
| `licensing` | No       | App licensing state; set `enabled` to `true` to enable licensing.                                |
| `access`    | No       | Settings for user-based billing; set `userAccess` to `true`. Requires `licensing.enabled: true`. |
| `package`   | No       | Settings relating to packaging the Forge application.                                            |
| `runtime`   | Yes      | Settings relating to the Forge runtime.                                                          |
| `storage`   | No       | Custom entities and their indexes for storing app data.                                          |

### Runtime Configuration

| Setting        | Required | Type   | Description                                                                       |
| -------------- | -------- | ------ | --------------------------------------------------------------------------------- |
| `name`         | Yes      | string | Forge runtime version: `nodejs24.x` (recommended), `nodejs22.x`, or `nodejs20.x`. |
| `architecture` | No       | string | Architecture for deployment: `arm64` or `x86_64` (default).                       |
| `memoryMB`     | No       | number | Default memory available to functions (128–1,024 MB; default 512 MB).             |

### Packaging Configuration

| Setting         | Type     | Description                                                            |
| --------------- | -------- | ---------------------------------------------------------------------- |
| `extraFiles`    | string[] | Extra files or glob patterns to copy to the deployed application.      |
| `bundler` (EAP) | string   | Experimental feature to use TypeScript compilation instead of Webpack. |

#### Reading and Executing Packaged Files

Files are readable via the Node.js `fs` module. Binaries are executable via the
`child_process` module. However, you must not persist customer data to disk or
allow long-running child processes to retain it.

## Connect Configuration

For Connect apps adopting Forge modules:

| Property | Required | Description                                                                                                 |
| -------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `key`    | Yes      | Identifies the Connect app and its components (environment specific).                                       |
| `remote` | Yes*     | The key of the `remotes` entry holding the Connect app baseUrl. *Required if manifest has `connectModules`. |
