---
okf_version: "0.2.0"
type: Web Scrape
title: "Forge function wiring"
description: >-
  Verified relationships between function module keys, handler pointers, and source exports.
sources:
  - id: forge-function
    resource: "https://developer.atlassian.com/platform/forge/manifest-reference/modules/function/"
    title: "Function"
    last_modified: "2026-09-11"
    author: "org:Atlassian"
generated:
  by: agent:rovo
  at: "2026-11-13T10:39:00Z"
---

# Function wiring

Source retrieved and checked November 13, 2026. The source's update date above
is
not the retrieval date. This is a focused summary, not a complete module schema.

## Resolve identities, not matching names

- A function module's `key` identifies it for references from other modules.
  The official reference requires uniqueness within the manifest, a maximum of
  23 characters, and the key pattern `^[a-zA-Z0-9_-]+$`.
- `handler` points to implementation using `file.function`. For `index.run`,
  inspect the applicable `src/index` source file and its exported `run`
  function.
- A referring module uses the function **key**, not the handler export name.
  Verify the referring module's property shape in its own documentation.

The official function example uses different names:

```yaml
modules:
  function:
    - key: main
      handler: index.run
```

```javascript
// src/index.js
export const run = () => {};
```

`main` and `run` need not match. Renaming either for visual consistency can
break
references. Check each edge instead: referring module → function key → handler
file → exported symbol. Do not treat a plausible handler string as proof that
the
file and export exist, or static wiring as proof of runtime behavior.

## Documentation inconsistency

At retrieval, the source displayed a handler regex excluding the dot required by
its own `file.function` format and examples. Do not copy that regex as a
verified
handler validator. Use the documented relationship and applicable platform
schema;
report any unresolved discrepancy rather than inventing a constraint.

## Practice conventions

Verb–noun function keys and `on<Event>` event-handler names are local practice
conventions, not Forge equality requirements. Preserve existing names unless a
rename is requested or needed to fix a demonstrated broken reference.
