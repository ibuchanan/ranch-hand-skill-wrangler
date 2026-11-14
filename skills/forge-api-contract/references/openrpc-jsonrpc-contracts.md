---
okf_version: "0.2.0"
type: Research Synthesis
title: "OpenRPC and JSON-RPC contract boundaries"
description: >-
  Normative contract vocabulary, separated from the narrower Forge library profile.
sources:
  - id: openrpc-1-3-2
    resource: "https://github.com/open-rpc/spec/blob/1.3.2/spec.md"
    title: "OpenRPC Specification, tag 1.3.2"
  - id: jsonrpc-2
    resource: "https://www.jsonrpc.org/specification"
    title: "JSON-RPC 2.0 Specification"
generated:
  by: agent:rovo
  at: "2026-11-13T07:08:00Z"
---

# OpenRPC and JSON-RPC contract boundaries

<!-- cspell:words rovo openrpc requiredness -->

Load when declaring operations or distinguishing protocol requirements from
implementation restrictions. Sources were retrieved on 2026-11-13. OpenRPC is
pinned to tag 1.3.2 to match the inspected library; JSON-RPC is version 2.0.
These are primary standards, not proof of any library's conformance.

## Declaration and protocol have different jobs

OpenRPC describes a JSON-RPC API. JSON-RPC defines invocation and response
framing. Neither defines Forge authorization, installation exposure, or business
policy. The Command vocabulary and preference for OpenRPC in this project are
practice decisions, not Forge platform requirements.

An OpenRPC document declares its `openrpc` version, `info`, and `methods`.
Methods describe named operations, parameter content descriptors, successful
results, and optionally expected errors. Parameter names must be unique within a
method; method names must be unique within the API. A missing result restricts
the method to notification use. Content descriptors carry schemas; requiredness
must be stated deliberately rather than inferred from a TypeScript signature.

OpenRPC 1.3.2 uses JSON Schema draft-07. Its `paramStructure` supports
`by-name`,
`by-position`, and `either`. Specification extensions use the `x-` prefix at
extension points. That prefix permits additional vocabulary; it does not make
an extension meaningful to generators or grant authority to execute anything.

## JSON-RPC obligations

- Requests identify JSON-RPC version `2.0`, a method, optional structured
  params,
  and an ID when a response is expected.
- Parameters may be named objects or positional arrays, according to the API's
  contract. Named parameter keys must match the expected names and case.
- A notification has no ID; the server must not respond to it, including on
  failure. Do not promise that its caller receives an application outcome.
- A response contains either `result` or `error`, never both, and correlates to
  the request ID under the specification's rules.
- Errors have an integer `code` and string `message`, with optional `data`.
  The reserved range includes standard errors and implementation-defined server
  errors; it is not a blanket prohibition on all server-defined codes.
- The `rpc.` method prefix is reserved for system extensions. OpenRPC specifies
  `rpc.discover` for discovery; do not allocate that namespace to business work.
- JSON-RPC specifies batches, but standard support must not be confused with
  support in a particular transport or dispatcher.

## Standard validity is not generator support

The standard permits capabilities outside the inspected library profile, such
as positional parameters, notification-only method declarations, empty method
lists, and richer schemas. Check
[the supported profile](forge-ahead-rpc-profile.md) before choosing
declarations.
Do not simplify genuine business requirements solely to fit that profile.

Likewise, a successful generation run is not a full OpenRPC validity check.
Request schema validation separately when claiming standards conformance.

## Expected failures

OpenRPC method `errors` can describe expected application failures using unique
error codes. JSON-RPC specifies their wire representation, not the
implementation
of business error classification. The inspected library does not generate its
runtime error catalog from method `errors`; keep that implementation obligation
explicit. Never claim a declared error is handled merely because it appears in
OpenRPC.
