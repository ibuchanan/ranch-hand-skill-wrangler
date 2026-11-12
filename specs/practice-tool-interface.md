# Practice–Tool Interface

## Objective

Define a stable vocabulary that lets practice skills require reliable tool-backed
outcomes without naming a particular CLI, MCP server, library, or vendor. Tool
skills in `rig-master` map that vocabulary to concrete capabilities and
workflows.

This is a skill-to-skill contract, not a runtime protocol. It standardizes what
a practice skill asks for and what a tool skill promises, while keeping tool
selection and invocation in the tool layer.

## Principles

1. **Name outcomes, not products.** A practice skill says what must be checked
   or produced, not which executable performs it.
2. **Keep responsibility at the practice layer.** The practice skill decides
   whether a check is necessary, what good evidence looks like, and how to react
   to failure.
3. **Keep execution at the tool layer.** A tool skill describes supported
   capabilities, inputs, limits, side effects, and concrete commands or APIs.
4. **Require explicit capability claims.** A provider must advertise the
   capability and its constraints; do not infer support from its name.
5. **Never make a check silently disappear.** If no suitable provider is
   available, say what was not checked and offer a manual fallback where
   possible.
6. **Tool use is not proof by itself.** Report the result and relevant scope;
   distinguish a successful check from a skipped or unavailable check.
7. **Stay platform-aware without tool coupling.** This repository may define
   Forge-specific requirements and evidence. `rig-master` may define how a
   specific tool fulfills them.

## Capability vocabulary

Use a small, composable set of capability terms. A practice skill may request
one or more by their outcome and scope.

### `reference-lookup`

Retrieve authoritative reference material that answers a bounded question about
an identified platform, API, schema, or contract.

Example: Look up the supported Forge extension points and wiring requirements
for the intended app behavior.

Return the relevant findings with source locations and version or freshness
information where available. State access limitations, conflicting sources, and
unanswered questions. Retrieving documentation is not evidence that an app or
artifact has passed validation.

### `content-lint`

Detect violations of an identified content or documentation convention in the
selected files.

Example: Check the README against the repository's documentation conventions.

### `spelling-check`

Identify likely spelling errors in selected human-authored text, using an
appropriate language or project vocabulary.

Example: Check the README for spelling errors, including project terms.

### `format-check`

Determine whether selected files conform to the repository's formatting rules.
A separate fix action may be available.

Example: Check that changed manifest and source files are formatted.

### `schema-validation`

Validate structured content against a named schema or declared contract.

Example: Validate the Forge manifest against the applicable manifest schema.

### `static-analysis`

Analyze source or configuration for declared classes of correctness,
maintainability, or security issues.

Example: Run static checks relevant to changed Forge resolver code.

### `test-execution`

Execute a relevant automated test selection and return its result.

Example: Run tests covering the resolver behavior changed by this feature.

### `build-validation`

Determine whether the selected app or package can be assembled for its intended
target.

Example: Verify the Forge app builds for the intended runtime and module
configuration.

### `compatibility-check`

Compare a change against an identified prior contract, version, or supported
environment.

Example: Check whether a resolver contract change remains compatible with
existing consumers.

### `secret-scan`

Search selected content or changes for likely credentials or secret material.

Example: Scan proposed repository changes for accidentally committed secrets.

### `dependency-audit`

Assess dependency metadata or a dependency tree for declared vulnerability,
policy, license, or provenance concerns.

Example: Review dependency changes against applicable security and license
policy.

### `change-review`

Inspect a bounded change set against specified review criteria.

Example: Review changed Forge modules for permission and tenant-boundary
implications.

### `artifact-generation`

Produce a named, reproducible output from declared inputs.

Example: Generate API documentation from the approved contract.

This list is an initial vocabulary, not a requirement to use every capability.
Add a term only when it represents a reusable outcome needed by multiple
practices or tool providers. A provider may support only part of a capability;
it must state its scope rather than claim broader support.

## Practice-skill contract

When a practice skill needs a tool-backed check, it should specify:

- **Capability**: the vocabulary term requested.
- **Target**: files, changes, artifacts, or app component in scope.
- **Criterion**: what success means, including relevant Forge or repository
  constraints.
- **Evidence**: the result the skill expects to see or report.
- **Failure path**: how to handle a failed, partial, or unavailable check.
- **Fix permission**: whether the tool may only report, propose a fix, or apply
  a fix. Default to reporting only unless the user asked for changes.

Keep this declaration concise and near the relevant practice step. Example for
`write-readme`:

> **Spelling check:** Request `spelling-check` for the README and any changed
> documentation. Include project terminology where supported. Report findings
> with locations; do not rewrite unfamiliar product names automatically. If
> unavailable, state that spelling was not checked by a tool and perform a
> careful manual review.

Example for a Forge App practice:

> **Manifest validation:** Request `schema-validation` for `manifest.yml`
> against the current Forge manifest contract. Report errors with the manifest
> path and relevant module or permission. If automated validation is
> unavailable, do not claim the manifest is valid; explain the limitation and
> review the changed structure manually.

A practice skill may mention domain artifacts such as `manifest.yml`, Forge
resolvers, UI Kit, Custom UI, permissions, or app environments. It should not
require a particular command, executable, MCP server, editor, or vendor.

## Tool-skill contract

A tool skill in `rig-master` should advertise, in human-readable terms:

- The capability or capabilities it provides.
- The supported targets and file formats.
- Preconditions, configuration, and supported versions where material.
- The tool-specific invocation or integration workflow.
- Whether it is read-only, mutating, or capable of both; identify actions that
  change files or remote state.
- The output and evidence returned, including known blind spots.
- How to handle missing configuration, unsupported targets, and failures.

A tool skill should not redefine the practice's success criterion. It may
explain limitations and suggest a compatible alternative, but must not claim a
check that it did not actually perform.

## Matching and execution

When satisfying a practice-skill request:

1. Preserve the requested target, criterion, and evidence needs.
2. Find an available tool skill that explicitly advertises the capability and
   supports the target.
3. Check preconditions and side effects before invocation. Do not use a
   mutating mode for a read-only request.
4. Use the narrowest suitable workflow; avoid unrelated checks bundled with a
   tool.
5. Assess the returned result against the practice criterion. A successful
   command or API response is evidence about execution, not necessarily proof
   that the practice requirement is satisfied.
6. Report what ran, its target and scope, the result, and any limitations.
7. If no provider matches, say so and use the practice's manual fallback where
   possible. Never invent a command or substitute a materially different check
   without disclosure.

## Supporting workflow handoff

[Tool microskills](tool-microskills.md) consolidates the workflow requirements
extracted from current practice specs for Rig Master. It maps needs to this
vocabulary without requiring one skill per capability or changing this contract.

## Naming and discovery

Use the capability terms above in practice-skill instructions and tool-skill
capability descriptions. Pair the terms with ordinary-language descriptions so
the contract stays understandable to humans. Skill names remain memorable task
names; do not encode a specific tool or provider in a capability name.

A tool skill may use a vendor or product in its own name when that is what users
need to find. That does not change the capability term it advertises.
