---
name: design-sans-io
description: Guides designing code so I/O, side effects, and platform dependencies are pushed to the edges, leaving a pure, deterministic, easily-tested core. Use when a user asks how to separate I/O from logic, make code testable without mocks, write a reusable protocol or parser library, apply sans-IO or Functional Core / Imperative Shell, decouple presentation from domain logic, or refactor tangled I/O and business logic. Trigger on "sans-io", "sans I/O", "functional core", "imperative shell", "push I/O to the edges", "no I/O in the core", "reusable protocol library", "separate I/O from logic", "presentation domain separation", or code that mixes socket/HTTP/database calls with parsing or business rules.
---

# Design Sans-IO (Push I/O to the Edges)

> Paths like `references/...`, `scripts/...`, and `assets/...` in this file are relative to this `SKILL.md`'s directory.

The same insight appears across three well-known design traditions:

- **Sans-IO** (Cory Benfield, Python community) — network protocol cores that consume and produce bytes, never touching sockets
- **Functional Core, Imperative Shell** (Gary Bernhardt) — pure-value functional cores wrapped by a thin imperative shell that does I/O
- **Presentation Domain Separation** (Martin Fowler) — domain logic kept strictly separate from any presentation or API layer

All three describe the same principle: **put I/O, side effects, and platform dependencies at the outermost edge of the system; keep the core pure, deterministic, and ignorant of how it is invoked.**

## The three-layer model

| Layer           | Responsibility                                                                         | Side effects? |
| --------------- | -------------------------------------------------------------------------------------- | ------------- |
| **Pure core**   | Parses, validates, transforms, manages state; works on values/bytes/events             | ❌ Never      |
| **I/O shell**   | Reads/writes sockets, files, databases, HTTP; calls `await`, `recv`, `send`            | ✅ Yes        |
| **Application** | Orchestrates: calls shell to get data, passes it to core, passes results back to shell | ✅ Yes        |

The core is the functional core / imperative shell model applied generally. Sans-IO is this model applied specifically to network protocol parsing.

## When to apply

- Building a network protocol library (HTTP, WebSocket, SMTP, LDAP, custom binary protocol)
- Writing a parser, serializer, or validator used from both sync and async contexts
- The same logic needs to run under asyncio, Twisted, Trio, threads, embedded, or WASM
- Separating domain logic from a UI, REST API, CLI, or web service layer
- Refactoring code where I/O and business logic are tangled together
- You want deterministic, no-mock unit tests for protocol or domain correctness

## Design workflow

### 1. Draw the boundary

Ask: "What would this code look like if it had no idea how it was called?" Everything that answers "just fine" belongs in the core. Everything that requires a runtime, a network, a clock, or a framework belongs in the shell.

The core may only:

- Accept plain values, bytes, or typed events as inputs
- Return plain values, bytes, or typed events as outputs
- Raise exceptions on invalid input

The core must never:

- Import `socket`, `asyncio`, `trio`, `threading`, `select`, `requests`, `httpx`
- Call `time.time()`, `datetime.now()`, `random()`, or any other non-deterministic function
- Read environment variables, config files, or databases
- Log to external systems (return log-worthy data as values instead)

### 2. Design the core interface

**For network protocol / byte-stream cores (TCP/stream):**

```python
class MyProtocol:
    def receive_data(self, data: bytes) -> None:
        """Append inbound bytes to internal buffer and parse."""

    def data_to_send(self) -> bytes:
        """Return and clear outbound buffer."""

    def events_received(self) -> list[Event]:
        """Return and clear the queue of parsed events."""
```

**For domain / business-logic cores:**

```python
class OrderProcessor:
    def apply(self, command: PlaceOrder) -> list[Event]:
        """Pure: validate + produce events. No DB, no HTTP."""
```

**For datagram protocols (UDP/packet):**

```python
def receive_datagram(self, data: bytes) -> None: ...
def datagrams_to_send(self) -> list[bytes]: ...
```

### 3. Model state changes as typed events

Translate bytes or commands into typed, immutable events. Define them as simple dataclasses:

```python
@dataclass(frozen=True)
class RequestReceived:
    method: str
    path: str
    headers: dict[str, str]

@dataclass(frozen=True)
class DataReceived:
    data: bytes

@dataclass(frozen=True)
class ConnectionClosed: ...
```

Events are the contract between core and shell. They are plain values — no callbacks, no futures, no observers.

### 4. Choose an event emission style and stick to it

**Option A — Named send methods** (most common; used by `hyper-h2`):

```python
protocol.send_headers({"content-type": "text/plain"})
out = protocol.data_to_send()
```

**Option B — Symmetric send/receive events** (used by `h11`):

```python
protocol.send(Response(status_code=200, headers=[...]))
out = protocol.data_to_send()
```

Option B has elegant symmetry but is less familiar. Pick one; don't mix.

### 5. Pass time and randomness in as parameters

```python
def tick(self, now: float) -> list[Event]:
    """Advance internal timers. Called by I/O shell with current time."""
```

Never call `time.time()` or `random()` inside the core — inject them so the core stays deterministic and trivially testable.

### 6. Test the core directly — no mocks needed

Because there are far fewer control-flow paths and no I/O, 100% branch coverage is realistic. Tests shove values in and assert values out:

```python
def test_request_parsed():
    p = MyProtocol()
    p.receive_data(b"GET / HTTP/1.1\r\nHost: example.com\r\n\r\n")
    events = p.events_received()
    assert isinstance(events[0], RequestReceived)
    assert events[0].path == "/"
```

No sockets. No event loops. No mocking. Tests are fast, deterministic, and parallelisable.

### 7. Write the thin I/O shell last

After the core is tested, write one (or more) thin shells that wire the core to real I/O. The shell should be short — ideally under 50 lines. If the shell grows large, protocol or domain logic has leaked into it.

```python
# asyncio shell — thin by design
async def handle_connection(reader, writer):
    proto = MyProtocol()
    while data := await reader.read(65536):
        proto.receive_data(data)
        for event in proto.events_received():
            await handle_event(event)
        writer.write(proto.data_to_send())
```

The same core can have a separate sync shell, a Twisted shell, a test shell — with no changes to core logic.

## Guardrails

- **No I/O imports in the core.** If you find `socket`, `asyncio`, `trio`, `requests`, or `select` inside the core class, move them to the shell immediately.
- **Do not abstract I/O with an interface.** Injecting a `SocketInterface` still couples the core to I/O semantics. Remove I/O entirely — don't wrap it.
- **Incomplete data is normal.** The core must buffer partial reads gracefully; the shell controls when to call the core.
- **Automatic protocol responses belong in the core.** Ping/pong, ACKs, and keepalives required by the protocol spec should be emitted automatically into the outbound buffer by the core — not exposed as caller responsibilities.
- **Raise exceptions for protocol violations.** Don't return error codes from `receive_data`; a protocol violation is exceptional, and the shell can catch it to tear down the connection.
- **Presentation is also a shell.** Web APIs, CLIs, and UIs are all shells. Domain logic that leaks into a REST handler or a React component is the same problem as protocol logic leaking into a socket handler.

## Non-scope

- Choosing a specific async framework (asyncio, Trio, Twisted) — use a separate skill or docs.
- Protocol specification design (RFC drafts, formal methods).
- Forge app design or Atlassian API integrations — use a different skill.

## Reference load triggers

Do not load these by default. Each is a quick read — load only when the task needs deeper reasoning.

- Read `references/sans-io.md` for the key benefits, event-emission styles, integration approaches, and the 19+ real-world Python implementation registry. Load when citing examples or explaining tradeoffs.
- Read `references/sans-io/index.md` for the full implementations registry (to recommend an existing library or verify a protocol is already covered).
- Read `references/sans-io/how-to-sans-io.md` for the canonical full rationale (to persuade a skeptical user) or detailed techniques for byte-stream inputs/outputs and event design.
- Read `references/functional-core-imperative-shell.md` for Bernhardt's framing of pure functional cores vs imperative shells, and its relationship to sans-IO and clean architecture.
- Read `references/presentation-domain-separation.md` for Fowler's framing of keeping domain logic out of presentation/API layers — useful when the user's problem is UI or API entanglement rather than network protocols.
