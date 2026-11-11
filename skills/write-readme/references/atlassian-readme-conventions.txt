# Atlassian-specific README conventions

Use this as a working reference for the `write-readme` skill. It captures Atlassian-specific expectations and recurring patterns found in internal guidance, repo templates, and README quality-check discussions.

This is a starter page. Expand and refine each section as individual sources are processed.

## High-level pattern

Atlassian READMEs are commonly expected to serve as the front door for a codebase. They should help a developer or user quickly understand:

1. what the repository/project/service is
2. who owns it
3. how to set it up locally
4. how to run it or verify it works
5. where deeper docs live
6. where to get help or raise issues
7. what contribution, licensing, and open-source rules apply

The recurring theme is self-service: a reader should not need tribal knowledge or a teammate walkthrough to get the project running. Once a reader wants to change the code, route them to `DEVELOPMENT.md` for the inner loop and codebase structure.

## Baseline README expectations

Several internal sources converge on these baseline README contents:

- project overview or one-paragraph purpose
- prerequisites and installation/setup steps
- quickstart or getting started path
- first-run or verification instructions
- link to `DEVELOPMENT.md` for local development, build, test, debug, and codebase-structure details when those are nontrivial
- links to deeper documentation
- owner/team/support information
- contribution guidance or link to CONTRIBUTING.md
- license information where relevant

Useful source pages:

- New Repository Best Practices
  - https://hello.atlassian.net/wiki/spaces/TRUST/pages/942208171/New+Repository+Best+Practices
- Documentation Guidelines and Best Practices
  - https://hello.atlassian.net/wiki/spaces/~712020c67586d7495f42f39c501fe4f1c8cc5d/pages/6770819888/Documentation+Guidelines+and+Best+Practices
- Codebase Readiness Standard
  - https://hello.atlassian.net/wiki/spaces/TRUST/pages/5566302400/Codebase+Readiness+Standard
- RFC-0008: Codebase Readiness Standard
  - https://hello.atlassian.net/wiki/spaces/AENG/pages/3245085270/RFC-0008+Codebase+Readiness+Standard
- ReadMe Documents Guidelines
  - https://hello.atlassian.net/wiki/spaces/BSIT/pages/1353779181/ReadMe+Documents+Guidelines

## Codebase readiness implications

The codebase readiness guidance says Atlassian software projects need repository documentation that explains development environment setup. It also expects contribution guidelines, usually in CONTRIBUTING.md.

For README and development-document generation, apply this as:

- include enough setup detail in the README for a new reader to run or verify the project
- move the contributor inner loop and project structure into `DEVELOPMENT.md` when those details are more than a short command table
- point to CONTRIBUTING.md for collaboration workflow rather than duplicating it
- describe commands in a way that automation or future paved-path tooling can understand
- avoid assuming internal tribal knowledge

Suggested README sections:

- Overview
- Prerequisites
- Quickstart
- Run or verify
- Development
- Documentation
- Ownership and support
- Contributing

Suggested `DEVELOPMENT.md` sections:

- Development prerequisites
- Repository structure
- Inner development loop
- Build, test, lint, and debug commands
- Local services and configuration
- Generated code or maintenance workflows
- Troubleshooting for contributors

Boundary:

- Keep the README path sufficient to get the project running before coding.
- Link to `DEVELOPMENT.md` instead of duplicating contributor workflows.
- Do not turn README into the full contribution guide. Link to CONTRIBUTING.md.
- Do not turn README into a full operational runbook. Link to runbooks or service docs.

## Ownership and support

Atlassian guidance repeatedly emphasizes explicit ownership:

- code ownership for PR review and accountability
- owner/team information in docs
- support or help channel for questions
- issue tracker or triage process
- `.atlassian/OWNER` for some open-source / Credo workflows
- CODEOWNERS or Compass ownership in some team standards

For README generation, include an ownership/support section when available:

- Owning team: `<team name>`
- Support channel: `<Slack channel or help link>`
- Issue tracker: `<Jira project, Bitbucket issues, or service desk>`
- Escalation path: `<on-call/runbook link if applicable>`
- Source of ownership: `.atlassian/OWNER`, CODEOWNERS, Compass, package metadata, or repo docs

Boundary:

- Do not invent owners. If ownership cannot be found, mark it as unknown or leave a placeholder only when the user has asked for a template.
- Do not expose internal-only support links in public-facing READMEs unless the README is internal.

Relevant source pages:

- Process: Open Sourcing an Example App
  - https://hello.atlassian.net/wiki/spaces/developers/pages/717953667/Process+Open+Sourcing+an+Example+App
- Open sourcing Teamwork Graph example apps
  - https://hello.atlassian.net/wiki/spaces/developers/pages/5767535297/Open+sourcing+Teamwork+Graph+example+apps
- Credo Checklist pages
  - https://hello.atlassian.net/wiki/spaces/OSP/pages/621499526/Credo+Checklist+Project+name

## README and deeper docs

Atlassian documentation guidance separates repo-local docs, DAC docs, Confluence docs, ADRs, and runbooks.

A README should link outward rather than absorb everything.

Common routing pattern:

- First run / quick verification: README
- Local dev / build / test / debug / project layout: `DEVELOPMENT.md` when nontrivial, otherwise a compact README command table
- Contribution workflow: CONTRIBUTING.md
- Architecture: `docs/architecture.*`, ADRs, or Confluence design docs
- User guides and tutorials: DAC
- API reference: DAC or generated OpenAPI/GraphQL docs
- Operational runbooks: Confluence or service runbook location
- Decisions/RFCs: Confluence or ADRs
- Security: SECURITY.md or internal security docs

Useful source pages:

- Documentation Guidelines and Best Practices
  - https://hello.atlassian.net/wiki/spaces/~712020c67586d7495f42f39c501fe4f1c8cc5d/pages/6770819888/Documentation+Guidelines+and+Best+Practices
- Documentation Standards
  - https://hello.atlassian.net/wiki/spaces/BXPEN/pages/1044326132/Documentation+Standards
- Writing toolkit
  - https://hello.atlassian.net/wiki/spaces/ecd/pages/5916357488/Writing+toolkit
- Getting started
  - https://hello.atlassian.net/wiki/spaces/ecd/pages/5916453177/Getting+started

## DAC-specific notes

For developer documentation, Atlassian often uses DAC. DAC content is commonly authored in Markdown, checked into version control, and previewed locally with the Atlas CLI.

Useful README treatment:

- link to DAC for user-facing docs
- explain whether the README is for local development, package usage, or service consumption
- include `atlas dac watch` only when the repository actually contains DAC content and the command applies
- point to the Writing Toolkit for authoring guidance

Common command:

```shell
atlas dac watch
```

Boundary:

- Do not treat every README as DAC content.
- Do not add DAC workflow instructions unless the repo is a DAC docs repo or explicitly publishes to DAC.

Useful source pages:

- Writing toolkit
  - https://hello.atlassian.net/wiki/spaces/ecd/pages/5916357488/Writing+toolkit
- Getting started
  - https://hello.atlassian.net/wiki/spaces/ecd/pages/5916453177/Getting+started
- DAC 101: publishing platform quick reference
  - https://hello.atlassian.net/wiki/spaces/ECO/pages/1204132599/DAC+101+publishing+platform+quick+reference
- Poco Documentation README example
  - https://hello.atlassian.net/wiki/spaces/csecdocs/pages/4571956384/README

## Open-source and public repo considerations

For open-source or example-app repositories, Atlassian guidance adds expectations beyond setup instructions:

- thorough README
- LICENSE file
- CODE_OF_CONDUCT.md
- CONTRIBUTING.md
- repository owner specified, often via `.atlassian/OWNER`
- description, website, and topics configured in Bitbucket/GitHub where relevant
- contribution and issue triage process
- permissive dependency licensing where applicable

For README generation:

- preserve badges, license, contributing, security, and code-of-conduct links
- make the README sufficient for self-service external consumption
- avoid internal-only details in public README content
- link to public documentation/community channels when appropriate

Load `references/oss-templates/README.md` when you need Atlassian's default open-source README template. Treat it as a starting point for public Atlassian OSS repos, not a mandatory structure for every project. Remove placeholder quote blocks, keep only evidence-backed badges, and preserve the Apache 2.0 license/contribution pattern when it matches the repo.

Useful source pages:

- Process: Open Sourcing an Example App
  - https://hello.atlassian.net/wiki/spaces/developers/pages/717953667/Process+Open+Sourcing+an+Example+App
- Credo Checklist: [Project name]
  - https://hello.atlassian.net/wiki/spaces/OSP/pages/621499526/Credo+Checklist+Project+name

## Style and readability rules

Atlassian code documentation guidance includes some style rules that apply directly to README files:

- use headings in order; do not skip heading levels
- use sentence case for headings
- write out abbreviations before using them, or link to their definition
- use clear grammar and punctuation
- keep the tone professional but not overly formal
- use monospaced formatting for commands, file paths, package names, and code identifiers

Useful source pages:

- [Standard] Documenting code
  - https://hello.atlassian.net/wiki/spaces/MDEV/pages/1904938141/Standard+Documenting+code
- Atlassian Style Guide
  - https://hello.atlassian.net/wiki/spaces/CMH/pages/2392445198/Atlassian+Style+Guide
- Content Design Standards Home
  - https://hello.atlassian.net/wiki/spaces/CDSTD/overview

## README correctness checks

A recent README checker proposal describes a layered quality gate:

- Markdown lint: broken headings, list formatting, style issues
- Spell check: typos and unknown words
- Link check: broken links
- Section check: missing recommended sections such as Getting Started, Prerequisites, Installation, Usage
- AI review: stale instructions, wrong commands, clarity issues, consistency with code

Example tools/configuration mentioned:

- `markdownlint-cli2`
- `cspell`
- `markdown-link-check`
- `.markdownlint.yaml`
- `.cspell.json`
- Bitbucket Pipelines condition to run only when `README.md` changes

Useful source page:

- Readme checker
  - https://hello.atlassian.net/wiki/spaces/~28430680/pages/6812606696/Readme+checker

Boundary:

- Static checks should block obvious correctness issues.
- Section checks may be warnings because different repos need different README shapes.
- AI review should not replace human review when README content affects production operations, security, or public-facing support.

## Agentic README update pattern

Bitbucket Agentic Pipelines documentation describes an agentic flow that can update README.md from repository contents.

Common agent prompt expectations:

- analyze languages, frameworks, entrypoints, scripts, and versions
- identify API endpoints where applicable
- read configuration such as ports, environment variables, and external services
- update README using a clear template
- preserve useful existing content such as License, Contributing, Security, and badges
- label assumptions
- keep tone clear and concise

Useful source page:

- Agentic Pipelines: Step-by-step guide
  - https://support.atlassian.com/bitbucket-cloud/docs/agentic-pipelines-step-by-step-guide/

Use this for the `write-readme` skill as a model for repository analysis before writing. Do not blindly apply the exact template to every repo.

## Known README failure modes found in Atlassian docs

README audit/findings pages show that stale or incorrect README content is a real problem. Examples include:

- README says a rule does one thing but implementation does the opposite
- imports or examples reference files that do not exist
- README copied from a different package
- commands point to non-production or wrong environments
- links reference old `.js` files after migration to `.ts`
- URLs contain typos
- docs describe a directory at the wrong path

For README generation, check against the repository:

- package scripts exist before documenting commands
- file paths exist before linking to them
- examples compile or at least reference real exports where practical
- API endpoint descriptions match code where practical
- deployment or production commands are not guessed
- copied sections are relevant to the current package/repo

Useful source page:

- RovoDAC Findings — atlassian-frontend-monorepo jira/ markdown (2026-04-21)
  - https://hello.atlassian.net/wiki/spaces/~71202098e5e2b3f2564b31a0cfc29575b558f3/pages/6862738774/RovoDAC+Findings+atlassian-frontend-monorepo+jira+markdown+2026-04-21

## Candidate Atlassian README outline

Use this as a flexible starting point, not a mandatory template:

```text
# <Project name>

<One-paragraph purpose and scope.>

## Status and ownership

- Status: <experimental | active | deprecated | internal | public>
- Owner: <team/person/source>
- Support: <channel/issue tracker>

## Quickstart

<Shortest safe path to verify the project works.>

## Prerequisites

<Required tools and versions.>

## Run or verify

<Commands or expected output that show the project works.>

## Configuration

<Essential env vars/options for first run; link to full reference if needed.>

## Development

<Link to DEVELOPMENT.md for the inner development loop, project layout, build/test/debug commands, generated-code workflows, and contributor troubleshooting.>

## Documentation

- User docs: <DAC/public docs link>
- Architecture: <link>
- ADRs/RFCs: <link>
- Runbook: <link>

## Contributing

<Link to CONTRIBUTING.md and summarize the minimum workflow.>

## License

<Link to LICENSE if public/open source.>
```

Candidate `DEVELOPMENT.md` outline:

```text
# Development

## Prerequisites

<Tools, versions, and local services needed for contributors.>

## Repository structure

<Important packages, apps, entrypoints, generated files, and ownership boundaries.>

## Inner development loop

<Install, run, watch, build, test, lint, debug, and reset commands.>

## Maintenance workflows

<Code generation, release, migration, or fixture update tasks when relevant.>

## Troubleshooting

<Contributor-focused local issues that do not belong in the README.>
```

## Open questions to resolve later

- Which of these conventions should become hard requirements in the `write-readme` skill?
- Which sections should be generated only when repository evidence exists?
- How should the skill handle internal-only versus public README outputs?
- Should the skill include a validation checklist that runs after drafting?
- Should the skill prefer repo-local conventions over this Atlassian-level reference when they conflict?
