---
okf_version: "0.2.0"
type: Web Scrape
title: "Documenting Forge Remote prerequisites and trust boundaries"
description: >-
  Official Remote requirements for invocation validation and API authentication, with explicit gaps in local-service setup evidence.
sources:
  - id: forge-remote-essentials
    resource: "https://developer.atlassian.com/platform/forge/remote/essentials/"
    title: "Forge Remote essentials"
    author: "org:Atlassian"
  - id: forge-remote-api-calls
    resource: "https://developer.atlassian.com/platform/forge/remote/calling-product-apis/"
    title: "Calling Atlassian app APIs from a remote"
    author: "org:Atlassian"
  - id: forge-tunneling
    resource: "https://developer.atlassian.com/platform/forge/tunneling/"
    title: "Tunneling"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T16:07:03Z"
---

# Documenting Forge Remote prerequisites and trust boundaries

## Provenance and source quality

Official page content was retrieved through Forge documentation search on
November 13, 2026. Atlassian is the primary authority for Remote platform
contracts. These sources explain responsibilities and authentication, not the
correctness or production readiness of any particular implementation. Page
revision dates were not exposed. Recheck current documentation before capturing
precise manifest properties, token lifetimes, or cloud-specific behavior.

## Established platform expectations

[Remote essentials][essentials] distinguishes requests arriving at a remote
backend from API requests that backend subsequently makes:

- Incoming requests include a Forge Invocation Token (FIT) in the authorization
  header. Validate the JWT against the applicable Forge JWKS and expected
  application audience.
- Validate the FIT's `app.id` against an identity from a trusted source, such as
  the developer console. Do not treat an untrusted token's own identity as the
  independent authority for accepting that token.
- Never share or log OAuth access tokens supplied to a remote.
- Hosting a remote adds responsibilities under the Forge shared responsibility
  model. A helper library does not remove those responsibilities.

[Calling Atlassian app APIs from a remote][api-calls] describes separate tokens
used for outbound API access:

- `appSystemToken` requests access as the app's bot user; `appUserToken`
  requests
  access with the current user's permissions. Describe only the modes supported
  by the actual invocation path and manifest.
- Authentication configuration belongs on an endpoint for frontend/trigger
  invocations and on a remotes entry for function invocations, according to the
  retrieved guidance. Consult the current contract for the app's path.
- These API tokens arrive through `x-forge-oauth-system` or
  `x-forge-oauth-user`. They are not interchangeable with the FIT that
  establishes
  the incoming request's context and authenticity.

## Implications for reference-app documentation

These are editorial recommendations derived from the platform requirements:

1. Explain the actual topology: Forge entry point, Remote endpoint, identity
   validation, and any outbound API call. Contrast it with a viable alternative
   only where the repository's demonstrated concept supports the comparison.
2. Map the manifest's module, endpoint, and remote keys to the handlers that use
   them. Distinguish platform requirements from adapter/framework choices.
3. Identify the trusted app identity, base URL configuration, external service
   prerequisites, and secret consumers without disclosing values.
4. State which validation and token-handling foundations are actually
   implemented
   with source pointers. Do not infer security guarantees from a dependency name
   or a README claim alone.
5. Distinguish implemented behavior from suggested extensions. Identify specific
   production gaps only after inspecting the relevant implementation; avoid
   blanket readiness claims or blanket dismissal of reference apps.

## Local first-run workflow remains unresolved

The [tunneling guide][tunneling] establishes that Forge tunneling requires a
previously deployed and installed app. It also describes Forge code execution
and Custom UI development-server proxying. That does **not** establish a
complete
workflow for a separately hosted Remote backend.

The research did not verify the Remote service's startup command, public
endpoint
or tunnel setup, configuration injection, deployment ordering, or end-to-end
observation. Do not substitute Connect/ngrok instructions or generic Forge
tunnel
examples for missing Remote evidence. Obtain app-specific scripts and current
Remote guidance before writing those steps.

No service was started and no token handling was exercised during this research.
See [first-run configuration](forge-first-run-and-configuration.md) and the
[outstanding evidence register](source-provenance-and-gaps.md).

[essentials]: https://developer.atlassian.com/platform/forge/remote/essentials/
[api-calls]: https://developer.atlassian.com/platform/forge/remote/calling-product-apis/
[tunneling]: https://developer.atlassian.com/platform/forge/tunneling/
