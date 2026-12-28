---
okf_version: "0.2.0"
type: Source synthesis
title: "When Forge Workflows fits"
description: "Contrast durable background orchestration with local transition modeling."
sources:
  - id: forge-workflows
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/workflows-api/"
    title: "Forge Workflows API"
    author: "org:Atlassian"
    last_modified: "2026-11-27"
  - id: forge-workflows-errors
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/workflows-api-errors/"
    title: "Forge Workflows errors, limits and testing"
    author: "org:Atlassian"
    last_modified: "2026-11-27"
  - id: forge-async
    resource: "https://developer.atlassian.com/platform/forge/runtime-reference/async-events-api/"
    title: "Async Events API"
    author: "org:Atlassian"
    last_modified: "2026-09-01"
generated:
  by: agent:rovo
  at: "2026-12-28T16:46:40Z"
---

# When Forge Workflows fits

**Choose by execution needs, not by the number of states.** A local union or
state machine defines legal domain states and transitions. Forge Workflows
coordinates execution of a multi-step background job across invocations. These
choices can coexist; a run's status is not a replacement for domain state.

- **Local union:** Prefer for UI state or when each handler can complete its
  transition within an invocation. If the domain state itself must survive
  requests, persist that state explicitly; persistence alone does not imply a
  background workflow.
- **Async Events:** Consider for bounded background tasks when the app can own
  any required checkpoints and coordination. Delivery is at least once
  within the retention window, so treat duplicate processing as possible.
- **Forge Workflows:** Consider when a background job must progress across
  invocations and needs managed state between steps, retries, fan-out/join,
  progress tracking, or long waits for a signal. Check that the job fits the
  chain model; don't equate arbitrary event-driven domain state with a chain.

## Check before recommending adoption

- **Availability:** The reviewed documentation lists Early Access (EAP), with
  enrollment, Forge CLI 16.1.0 or later, TypeScript, the default bundler, and
  `storage:app`. Check current availability and the target app before relying
  on it; use Async Events with explicit checkpoints if Workflows is unavailable
  and the job needs background progression.
- **Delivery and permissions:** A step can run again after an effect occurs
  but before its outcome is recorded. Make effects safe to repeat; a run-start
  idempotency key is not exactly-once execution. Steps run with app permissions
  and no user context. Check authorization when starting or acting on a run.
- **Caps and updates:** The reviewed limits include plain JSON step values up
  to 230 KB, up to 900 seconds per step, and up to seven days per timed wait.
  A signal wait without a timeout is bounded by the run state lifetime (14 days
  from start); completed run status is kept for 14 days after finish. Queue/storage
  budgets also apply. Changed workflow chains can fail in-flight runs after
  redeploy. Verify current limits, retention, and rollout behavior against the
  app's actual requirements before recommending migration.

For a review, describe which requirement warrants managed orchestration and
what would rule it out. Do not prescribe Workflows merely because the audited
state machine is significant or complex.
