---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge first-run lifecycle and configuration"
description: >-
  Primary Forge guidance for deployment, installation, manifest substitution, runtime variables, and evidence-backed first-run documentation.
sources:
  - id: forge-deploy
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/deploy/"
    title: "deploy"
    author: "org:Atlassian"
  - id: forge-environments
    resource: "https://developer.atlassian.com/platform/forge/environments-and-versions/"
    title: "Environments"
    author: "org:Atlassian"
  - id: forge-manifest-variables
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/variables/"
    title: "Variables"
    author: "org:Atlassian"
  - id: forge-runtime-variables-set
    resource: "https://developer.atlassian.com/platform/forge/cli-reference/variables-set/"
    title: "variables set"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T16:06:12Z"
---

# Forge first-run lifecycle and configuration

## Provenance and source quality

Official Forge documentation content was retrieved through Forge documentation
search on November 13, 2026. These are primary sources maintained by the
platform
provider to document supported behavior. They directly address the
specification's
first-run and configuration requirements. Publication dates and exact page
revisions were not exposed; this is a dated synthesis, not a version-pinned
platform contract. Recheck linked sources for version-sensitive details.

## Established platform expectations

- **Deployment precedes installation.** The [deploy reference][deploy] explains
  that an app must be deployed before it can be installed on a site. The
  [environment guide][environments] distinguishes an app environment from the
  site where that environment's app is installed.
- **Manifest substitution is not runtime configuration.** The
  [manifest variables reference][manifest-variables] describes values supplied
  from the CLI process environment, declared in `environment.variables`, and
  substituted into `manifest.yml`. Those declarations do not automatically make
  the values available to running app code.
- **Runtime configuration is scoped.** The [variables
  command][runtime-variables]
  sets values for an app/environment context. Deployment to another environment
  does not copy those values. Specify the intended environment rather than
  assuming every reader has the same CLI default.
- **Runtime variable changes require redeployment.** Setting or updating a value
  does not update the running deployment until the app is redeployed to the
  corresponding environment.
- **Encryption does not make runtime values safe to disclose.** Encrypted values
  are hidden from variable-list output but are supplied to the app as clear
  text.
  Returning a value to the frontend exposes it to the user in network traffic.
  Never include actual secret values in documentation, logs, or sample output.

## Implications for reference-app documentation

The following are editorial applications of the sources, not additional Forge
platform rules:

1. Inspect the app's manifest, package scripts, configuration declarations, and
   existing guidance before describing its setup. Identify the chosen runtime,
   required accounts/site access, external services, and configuration
   consumers.
2. Build a reader journey around registration or identity setup, configuration,
   deployment, installation, and observation only where repository evidence
   supports each step. The exact cloned-app registration procedure was not
   verified in this research pass; do not invent it.
3. For every configuration key, distinguish its consumer: local tooling,
   manifest parsing, Forge runtime, or a separate Remote process. Explain
   required
   versus optional values using declarations rather than inspecting secrets.
4. Give shared setup a canonical home and link from the README and tutorial.
   Keep enough context in the tutorial to make the first run easy to follow.
5. Describe expected observations from source evidence; separately state whether
   anyone actually executed and verified the path. A documented command is not
   evidence of a successful run.

Documentation work alone does not authorize registration, variable changes,
deployment, installation, or external-service startup. Report broken setup paths
and hand off implementation defects instead of repairing application code.

## Evidence limits and related references

No app was registered, configured, deployed, installed, or run for this
research.
The sources establish platform behavior, not repository-specific scripts or
successful outcomes. SecretSpec/Fence Rider integration remains unverified; see
[source provenance and gaps](source-provenance-and-gaps.md). Remote
prerequisites
need the additional context in
[Forge Remote documentation](forge-remote-documentation.md).

[deploy]: https://developer.atlassian.com/platform/forge/cli-reference/deploy/
[environments]: https://developer.atlassian.com/platform/forge/environments-and-versions/
[manifest-variables]: https://developer.atlassian.com/platform/forge/manifest-reference/variables/
[runtime-variables]: https://developer.atlassian.com/platform/forge/cli-reference/variables-set/
