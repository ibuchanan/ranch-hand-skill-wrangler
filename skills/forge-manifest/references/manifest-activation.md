---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge manifest activation and evidence"
description: >-
  Change-specific deployment, installation-version, and tunnel follow-up without execution recipes.
sources:
  - id: forge-versions
    resource: "https://developer.atlassian.com/platform/forge/versions/"
    title: "App versions"
    last_modified: "2026-10-06"
    author: "org:Atlassian"
  - id: forge-tunneling
    resource: "https://developer.atlassian.com/platform/forge/tunneling/"
    title: "Tunneling"
    last_modified: "2026-10-15"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T10:39:00Z"
---

# Manifest activation and evidence

Official pages retrieved and checked November 13, 2026. Their update dates are
recorded separately above. Recheck them for consequential versioning decisions;
this summary is not an exhaustive major-version classification table.

## Classify the actual change

- Editing a local manifest does not update the deployed app. Manifest changes
  require deployment, including when developing with a tunnel.
- Deployment creates a major or minor version according to the change. Changes
  requiring consent, such as scope modifications and specified content-CSP
  modifications, can require a major-version upgrade. Inspect the current rules
  instead of classifying every permission or egress change identically.
- A documented exception: adding a URL to client fetch permissions when it
  already
  exists in `fetch.backend` produces a **minor** version change.
- Minor versions automatically apply to installations on the same major version
  without admin consent. Major versions require installation upgrade follow-up;
  determine the applicable consent/upgrade mechanism for the actual environment.
- The tunneling guide requires deployment after manifest changes. It describes
  restart as troubleshooting for an unresponsive tunnel; it does not establish
  a universal restart requirement after every manifest edit. Distinguish source
  hot reload and Custom UI resource builds from manifest deployment.

Describe only the relevant outstanding build, deployment, installation, or
session work. Do not prescribe an unconditional deploy–reinstall–restart
sequence.
Explaining follow-up does not authorize executing it: obtain authorization for
remote changes separately from local-edit permission.

## Match the claim to evidence

| Evidence                                    | What it supports                                 | What it does not prove                          |
| ------------------------------------------- | ------------------------------------------------ | ----------------------------------------------- |
| Official documentation                      | A documented platform contract                   | Validity of the local artifact                  |
| Applicable schema check                     | Declaration structure                            | Source/export existence or runtime behavior     |
| Source inspection or static analysis        | Resolved wiring and visible dependencies         | Successful invocation in the target environment |
| Relevant runtime test                       | Observed behavior under tested conditions        | Activation in a different installation          |
| Deployment/version and installation records | Activation at the named environment/version/site | Untested behavior                               |

Report performed checks separately from requested checks and limitations. If a
provider is unavailable, offer manual or official-source fallback where
suitable;
keep unresolved mappings provisional. Never fabricate successful activation.
