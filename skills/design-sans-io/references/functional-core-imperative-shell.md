# Boundaries (Functional Core, Imperative Shell)

Source: <https://www.destroyallsoftware.com/talks/boundaries>
Author: Gary Bernhardt
Event: SCNA 2012

This talk is about using simple values (as opposed to complex objects) not
just for holding data, but also as the boundaries between components and
subsystems. It moves through many topics: functional programming; mutability's
relationship to OO; isolated unit testing with and without test doubles; and
concurrency, to name some.

The core idea — "Functional Core, Imperative Shell" — partitions a system into:

- **Functional core:** pure functions and values, no side effects, no I/O,
  fully deterministic and trivially testable.
- **Imperative shell:** the thin outer layer that performs I/O, calls the
  functional core, and wires results to the world.

This is directly analogous to the sans-IO pattern: the protocol state machine
is the functional core; the I/O wrapper is the imperative shell.

The "Functional Core, Imperative Shell" screencast is available as part of
[Destroy All Software season
4](https://www.destroyallsoftware.com/screencasts/catalog#season4).

## Relationship to sans-IO

The sans-IO how-to guide explicitly cites this talk alongside Bob Martin's
Clean Architecture and the broader separation-of-concerns principle. All three
describe the same fundamental insight applied to different domains:

- **Functional Core / Imperative Shell** — general OO/FP design
- **Sans-IO** — specific application to network protocol implementations
- **Presentation Domain Separation** (Fowler) — specific application to UI
  layers
