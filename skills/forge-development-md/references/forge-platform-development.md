---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge platform development workflows"
description: >-
  Official Forge guidance for tunneling, environments, configuration, logs, and debugging; version-sensitive platform behavior.
sources:
  - id: forge-tunneling
    resource: "https://developer.atlassian.com/platform/forge/tunneling/"
    title: "Tunneling"
    author: "org:Atlassian"
  - id: forge-environments
    resource: "https://developer.atlassian.com/platform/forge/environments-and-versions/"
    title: "Environments"
    author: "org:Atlassian"
  - id: forge-tunnel-cli
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/tunnel/"
    title: "forge tunnel"
    author: "org:Atlassian"
  - id: forge-variables-set
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/variables-set/"
    title: "forge variables set"
    author: "org:Atlassian"
  - id: forge-variables-list
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/variables-list/"
    title: "forge variables list"
    author: "org:Atlassian"
  - id: forge-logs-cli
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/logs/"
    title: "forge logs"
    author: "org:Atlassian"
  - id: forge-debugging
    resource: "https://developer.atlassian.com/platform/forge/debugging/"
    title: "Debugging"
    author: "org:Atlassian"
  - id: forge-environment-variable-limits
    resource: "https://developer.atlassian.com/platform/forge/limits-env-variables/"
    title: "Environment variable limits"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T14:02:00Z"
---

# Forge platform development workflows

Official Forge pages were searched on November 13, 2026. Search results exposed
the current documentation content and URLs, but did not provide page revision
dates. Reopen the linked pages before relying on version-sensitive details;
this synthesis is a navigation aid, not a substitute for current platform
documentation.

## Authoring guidance

- **Start with repository evidence.** Read the app's `manifest.yml`, package
  metadata, scripts, and existing guidance. Forge platform documentation
  describes supported platform behavior; it does not establish the app's chosen
  package manager, command names, or local service topology.
- **Describe tunneling only where the app uses it.** The official
  [tunneling guide](https://developer.atlassian.com/platform/forge/tunneling/)
  describes running app code locally through the Forge CLI tunnel, fast
  feedback, console output, and the distinction between UI Kit and Custom UI
  asset workflows. A Custom UI resource may proxy to a local server when its
  manifest resource declares a tunnel port. Tunneling requires the app to have
  been deployed and installed on a site. Explain any app-specific local server
  command only when repository evidence supports it.
- **Separate development environments from local execution.**
  [Forge
  environments](https://developer.atlassian.com/platform/forge/environments-and-versions/)
  describe deployment and installation contexts. State the environment the app
  expects contributors to use and verify environment-specific behavior against
  the current docs. Do not imply that a local edit updates a deployed
  environment.
- **Treat configuration and secrets carefully.** Forge
  [environment
  variables](https://developer.atlassian.com/platform/forge/cli-reference/variables-set/)
  are scoped to app environments; encrypted values are for secrets, and changes
  take effect after deployment. The
  [variables list
  command](https://developer.atlassian.com/platform/forge/cli-reference/variables-list/)
  does not display encrypted values. When tunneling, the environment-variable
  guidance uses the `FORGE_USER_VAR_` prefix for local values. Never put secret
  values in contributor docs; use clearly labeled placeholders and explain
  where authorized values come from without inventing an owner or process.
- **Document debugging in context.** `forge tunnel` exposes local execution
  output; [Forge
  logs](https://developer.atlassian.com/platform/forge/cli-reference/logs/)
  and the [debugging
  guide](https://developer.atlassian.com/platform/forge/debugging/)
  cover deployed-app logs and debugging options. Identify which path applies to
  the app and whether a check is local or deployed. Avoid implying production
  logs or customer-site logs are always available to a developer.
- **Keep platform details current.** CLI options, runtime versions, environment
  restrictions, quotas, and feature availability can change. The tunnel search
  results contained different Node.js runtime examples, so use the app's
  declared runtime and link to the current runtime documentation rather than
  hard-coding a platform version here. Consult the
  [environment variable
  limits](https://developer.atlassian.com/platform/forge/limits-env-variables/)
  only when the guide needs those limits.

## Evidence limits

The documentation search covered tunneling, environments, tunnel CLI options,
environment variables, logs, debugging, and variable limits. It did **not**
verify Forge Remote-specific local-service setup or its complete local/remote
workflow. Keep that area provisional and consult current official Remote
documentation and the app's own configuration before documenting a concrete
procedure.

These sources establish platform guidance, not Ranch policy. For writing style
and document boundaries, see the repository's
[Diataxis skill](../../diataxis/diataxis/SKILL.md) and the
[official Diataxis site](https://diataxis.fr/); those were not independently
researched as external source content in this pass.
