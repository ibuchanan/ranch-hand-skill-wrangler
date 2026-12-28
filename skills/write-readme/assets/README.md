---
okf_version: "0.2.0"
type: Template
title: "Atlassian open-source README template"
description: >-
  A flexible starting point for an Atlassian project README.
sources:
  - id: write-readme-skill
    resource: "../SKILL.md"
    title: "Write README skill"
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# [Project name]

<!--
Use this as a flexible Atlassian README starting point, not a mandatory section
list.
Replace placeholders with repository evidence, remove sections that do not
apply, and do not
publish internal-only links or support channels in public-facing repositories.
-->

<!-- Include only badges backed by repository, package, license, or CI evidence.
Suggested order: license, version, build, PRs. -->

[![Atlassian
license](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![PRs
welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)

[One-paragraph purpose and scope. Explain what this project is, who it is for,
what problem it solves, and why it exists.]

## Status and ownership

- Status: [experimental | active | deprecated | internal | public]
- Owner: [team, person, or owning group]
- Support: [support channel, issue tracker, service desk, or contact path]
- Ownership source: [.atlassian/OWNER, CODEOWNERS, Compass, package metadata,
  or repository docs]

## Quickstart

[Provide the shortest safe path to verify the project works. Prefer a real
command, minimal example, screenshot, or expected output when repository
evidence supports it.]

```bash
# Example only: replace with the actual verified command or remove this block.
npm test
```

Expected result: [brief success signal or output, if known].

## Prerequisites

[List required tools, versions, accounts, permissions, services, or environment
setup. Remove this section if there are no prerequisites beyond standard
repository setup.]

- [Required tool or service]: [version or setup link]
- [Required access or permission]: [how to request or verify]

## Installation

[Provide install or setup steps that are backed by repository scripts, package
metadata, or project documentation.]

```bash
# Example only: replace with the actual verified install/setup command or remove this block.
npm install
```

## Usage

[Show the smallest representative way to use the project. Prefer runnable
examples or links to maintained examples over illustrative snippets.]

```bash
# Example only: replace with the actual verified usage command or remove this block.
npm run start
```

## Local development

[Describe the normal development loop for contributors. Include only commands
that exist in repository scripts or documented tooling.]

```bash
# Example only: replace with actual project commands or remove this block.
npm run lint
npm test
```

## Testing

[Describe the relevant checks and when to run them. Mention unit, integration,
end-to-end, or smoke tests only when they exist.]

```bash
# Example only: replace with the actual verified test command or remove this block.
npm test
```

## Build and release

[Include build, package, deploy, or release information only when it is safe and
relevant to document. Link to release docs or runbooks instead of duplicating
detailed operational steps. Remove this section if it does not apply.]

## Configuration

[Document essential configuration only. Link to generated reference docs,
schemas, or runbooks for long or frequently changing configuration. Remove this
section if no configuration is required.]

| Setting          | Required | Description        | Source of truth                           |
| ---------------- | -------- | ------------------ | ----------------------------------------- |
| `[SETTING_NAME]` | [yes/no] | [what it controls] | [schema, config file, docs, or code path] |

## Documentation

[Link to deeper documentation instead of turning the README into a full
documentation set. Remove links that do not exist.]

- User docs: [link]
- Architecture: [link]
- API reference: [link]
- ADRs/RFCs: [link]
- Runbook: [link]
- Examples: [link]

## Support and feedback

[Explain where readers should ask questions, file bugs, request features, or get
help. Use public support paths for public repositories and avoid exposing
internal-only channels externally.]

- Issues: [issue tracker or service desk]
- Questions: [support channel or discussion forum]
- Security issues: [security policy or reporting path]

## Contributing

Contributions to [Project name] are welcome. See
[CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines, local workflow,
and pull request expectations.

If this repository uses a code of conduct, see
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

Copyright (c) [YYYY] Atlassian US., Inc.

Apache 2.0 licensed. See [LICENSE](LICENSE) for details.

<!-- Optional for public Atlassian open-source repositories: include a verified
Atlassian banner asset only when the asset URL is public and appropriate for the
repository. -->
