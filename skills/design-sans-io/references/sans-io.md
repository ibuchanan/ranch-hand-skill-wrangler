---
okf_version: "0.2.0"
type: Research Synthesis
title: "Sans-IO Reference Summary"
description: >-
  Summarizes the sans-IO pattern, its benefits, event styles, and integration
  guidance to help decide when to consult the full source documents.
sources:
  - id: sans-io-index
    resource: "https://sans-io.readthedocs.io/"
    title: "Network protocols, sans I/O"
    author: "human:Cory Benfield"
  - id: sans-io-how-to
    resource: "https://sans-io.readthedocs.io/how-to-sans-io.html"
    title: "Writing I/O-Free (Sans-I/O) Protocol Implementations"
    author: "human:Cory Benfield"
generated:
  by: agent:rovo
  at: "2026-11-14T20:39:39Z"
---

# Sans-IO Reference Summary

Canonical source: <https://sans-io.readthedocs.io/>

## What these files contain

| File                | Contents                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.md`          | Landing page: motivation, registry of 19+ real-world Python implementations, helper libraries                                                          |
| `how-to-sans-io.md` | Full how-to guide: definitions, benefits (simplicity/testability/correctness/reusability), design techniques (inputs/outputs, events, I/O integration) |

## Key points for the agent

**The pattern in one sentence:** implement protocol logic as a pure in-memory
state machine that consumes and produces bytes (or typed events); delegate all
actual I/O to a thin caller-supplied wrapper.

**Why it matters (from the source):**

- _Simplicity_ — no sockets means no unexpected failure modes; the only
  concern is buffering.
- _Testability_ — pass raw bytes in, assert bytes/events out; no mocking, no
  event loops, 100% branch coverage is realistic.
- _Correctness_ — fewer control-flow paths → higher confidence in
  interoperability.
- _Reusability_ — one protocol core works with asyncio, Twisted, Trio,
  threads, WASM, or any future I/O model without changes.

**Two event-emission styles (from how-to-sans-io.md):**

1. **Named send methods** — `protocol.send_headers(...)` then drain
   `protocol.data_to_send()`. Used by `hyper-h2`. Most common.
2. **Symmetric send/receive events** — `protocol.send(Response(...))`. Used
   by `h11`. Elegant symmetry, less familiar.

**Integrating with I/O (from how-to-sans-io.md):**

- For a single framework (asyncio, Twisted): buy fully into that platform's
  idioms; use the sans-IO core as the parsing/state engine.
- For multi-backend portability: push I/O to the very edges; keep the non-I/O
  nucleus as small as possible.

**Real implementations listed in index.md:** h11 (HTTP/1.1), hyper-h2 (HTTP/2),
wsproto (WebSocket), aioquic (QUIC/HTTP/3), smtpproto (SMTP), jeepney (D-Bus),
matrix-nio (Matrix), oauthlib (OAuth), and more.

## When to load the full files

- Load `index.md` when you need the implementations registry (to cite a
  real-world example or check if a protocol already has a sans-IO library).
- Load `how-to-sans-io.md` when you need the full rationale to persuade a
  user, or when designing the inputs/outputs/events interface for a specific
  protocol.
