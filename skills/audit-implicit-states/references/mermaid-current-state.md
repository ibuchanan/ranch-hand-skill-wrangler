---
okf_version: "0.2.0"
type: Source synthesis
title: "Diagramming current behavior in Mermaid"
description: "Render a scoped, evidence-backed transition map without implying fixes."
sources:
  - id: mermaid-state
    resource: "https://mermaid.js.org/syntax/stateDiagram.html"
    title: "Mermaid State Diagrams"
    author: "org:Mermaid contributors"
generated:
  by: agent:rovo
  at: "2026-12-28T16:46:40Z"
---

# Diagramming current behavior in Mermaid

Use `stateDiagram-v2`. Write transitions as `Source --> Destination: event`,
with short labels for guards when useful. `[*]` marks entry or exit, not an
arbitrary missing state. Use stable IDs and `state "Label" as Id` when a display
label needs spaces. A choice can be represented with `<<choice>>`; use a
self-transition only when the event actually leaves the modeled state unchanged.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: request
    Loading --> Ready: resolved
    Loading --> Idle: cancel
```

This syntax example is not a complete lifecycle. In an audit, use the transition
table for effects, ordering, and evidence. If a callback can arrive after
cancellation, model what the code does with it, not what the refactor ought to
do. If behavior cannot be established, annotate that uncertainty outside the
graph or in a note; don't add a plausible-looking edge as fact. Leave
unreachable type combinations out of the behavior graph and report them
separately.
