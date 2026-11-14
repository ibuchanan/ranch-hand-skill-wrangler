---
okf_version: "0.2.0"
type: Implementation Evidence
title: "Verified forge-ahead-rpc contract profile"
description: >-
  Pinned generator, schema, extension, and executor behavior for contract authoring.
sources:
  - id: rpc-profile
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/docs/reference/openrpc-profile.md"
    title: "Supported OpenRPC contract profile"
  - id: rpc-generator
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/generator.ts"
    title: "Contract generator"
  - id: rpc-schema
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/generator-schema.ts"
    title: "Supported schema validation and type emission"
  - id: rpc-exposure
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/exposure.ts"
    title: "Reviewed exposure metadata and public document projection"
  - id: rpc-executor
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/executor.ts"
    title: "Framing-independent Command executor"
  - id: rpc-errors
    resource: "https://github.com/ibuchanan/forge-ahead-rpc/blob/1f78d637571429203d9a4b2b6318b77d5329c824/src/errors.ts"
    title: "Runtime error catalog"
generated:
  by: agent:rovo
  at: "2026-11-13T07:08:00Z"
---

# Verified forge-ahead-rpc contract profile

<!-- cspell:words rovo openrpc -->

Load when mapping intent to the preferred library or assessing unsupported
requirements. Retrieved on 2026-11-13 at commit
`1f78d637571429203d9a4b2b6318b77d5329c824`, which matched HEAD during research.
These findings come from documentation and source inspection, not fresh test
execution or deployed verification. Recheck them when the consumer version
changes.

## Supported declaration shape

The generator requires `openrpc: "1.3.2"`, a nonempty method list, unique simple
or dotted JavaScript-identifier method names, `paramStructure: "by-name"`, a
`params` array, and `result.schema`. An empty parameter list is valid.
It explicitly rejects `rpc.discover` as an application method; this does not
replace the broader standard reservation of the `rpc.` namespace.

Named parameters form a closed object. Names must be valid identifiers, unique,
and not `__proto__`, `constructor`, or `prototype`. Optional `required` flags
must be booleans. Extra input properties fail validation.

## Bounded schema vocabulary

Supported keywords are `type`, `properties`, `required`,
`additionalProperties`, `const`, `enum`, `minLength`, `maxLength`, and `$ref`.

- Types are object, string, boolean, and null. A two-member type union can add
  null to one supported non-null type. A type array is not support for array
  values. Numbers, integers, array values, and general unions are unsupported.
- Object schemas must be closed with `additionalProperties: false`.
- Constants support matching string, boolean, or null literals. Enums support
  nonempty matching string or boolean literals. Nullable literals and combining
  `const` with `enum` are unsupported.
- String length bounds are nonnegative safe integers; minimum cannot exceed
  maximum.
- References must stand alone and target local `#/components/schemas/Name`
  definitions. Missing, external, circular, or combined references fail.
  Unused component schemas are checked too.

Report unsupported requirements rather than coercing the domain into a weaker
representation or silently claiming full JSON Schema support.

## Reviewed Forge extension

A method may declare:

```json
{
  "x-forge-ahead": {
    "web": true,
    "execution": "asUser",
    "audit": "standard"
  }
}
```

The supported keys are `web` (boolean), `execution` (`asApp` or `asUser`), and
`audit` (`standard` or `critical`). Unknown keys and invalid values fail
metadata
validation. `web: true` requires both execution and audit fields. Omitted web
eligibility defaults to false.

This is a reviewed maximum, not installation exposure, authentication, or
business authorization. Do not infer admin/configuration versus day-to-day use
from these fields. `use-context` has no established support in this revision.
Propose missing vocabulary with its consumer and implementation work identified;
do not insert it as if already implemented.

## Generated artifacts and runtime obligations

Generation produces contract types, standalone input/output validators,
validator
declarations, and reviewed web-policy metadata. It does not regenerate
handwritten
handlers. Ajv compilation disables coercion, defaults, and removal of additional
properties; validation does not normalize input.

The executor can invoke a Command without JSON-RPC framing. It requires a
handler and both validators, validates input before invocation, and validates
successful output. Unknown failure names are sanitized to `command-failed`;
invalid output and thrown exceptions become `internal-error`.

Runtime errors come from a separate catalog, not generated method `errors`.
Custom mappings are constrained by `src/errors.ts`; inspect it before choosing
wire codes. Do not invent a schema-to-error-catalog generation feature.

Generation and runtime validation do not supply authorization, trusted context,
installation policy, or deployed transport correctness.
