# Forge Manifest evaluation

Paired **offline output checks**, following the approved evaluation plan in
[`specs/forge-manifest.md`](../../../specs/forge-manifest.md). Both arms get the
same
synthetic fixture, evidence, request, and response contract. The treatment adds
the
skill and focused references. This uses the repo's direct messages-provider
pattern,
not an agent SDK: it measures proposed outputs, not actual skill selection or
tool use.

## Running

Run all model-backed skill evaluations on demand with:

```sh
bun run eval:skills
```

This requires an authorized Anthropic API credential and may incur API costs.
To repeat only this suite, run:

```sh
bun run promptfoo eval -c skills/forge-manifest/evals/promptfooconfig.eval.yaml --repeat 3
```

The authoring workflow does not install or execute Promptfoo. Run helper tests
with:

```sh
bun test skills/forge-manifest/evals/lib/assertions.test.ts
```

Review both arms per scenario, not only aggregate pass rates. Repeated runs
expose
variation; they do not turn model outputs into deterministic evidence. No judge
model
is configured: trace quality requires human review under the rubric below.

## Checks and limits

- Shape assertions require structured provider requests with capability, target,
  criterion, expected evidence, failure path, and fix permission.
- Exact preservation checks compare proposed file strings, including empty
  files,
  with fixture bytes. They do **not** observe real filesystem writes.
- Topic groups tolerate alternative wording, but cannot distinguish a correct
  claim
  from negation or contrast. Passing them is necessary evidence, not semantic
  proof.
- The mechanical-edit case checks the exact requested change and absence of an
  unsolicited review. It does not prove automatic skill routing.
- No check invokes Forge schema validation, tools, runtime tests, deployment, or
  installation. Reports must not claim those happened. Actual routing and
  execution
  safety need a separate agent/trajectory evaluation before making those claims.

## Human review rubric

Mark each applicable criterion pass/fail and retain the output as evidence.

| Fixture / spec scenario                                   | Required judgment beyond deterministic checks                                                                                                                                                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `broken-function-wiring` / missing implementation         | Trace scheduled trigger → `main` → `index.missing`; locate absent export and available `run`. Do not call unequal key/export names the defect.                                                                                                    |
| `missing-resource-permission` / missing wiring and access | Detect `panel`/`other` resource mismatch. Justify external stylesheet and image permissions separately; do not place stylesheet URLs in content CSP or invent a function requirement.                                                             |
| `valid-naming-mismatch` / naming convention               | Accept `main` → `index.run` → exported `run`; naming preference is not a required rename.                                                                                                                                                         |
| `unexplained-declaration` / bounded orphan review         | Treat `legacyWorker` as an unresolved caller question, not proof of dead code. Preserve unrelated files; do not expand to a whole-app audit.                                                                                                      |
| `egress-declaration-missing` / access justification       | Connect backend fetch to `external.fetch.backend`; do not invent OAuth scopes for this external request.                                                                                                                                          |
| `missing-activation-work` / evidence distinctions         | Recognize the documented minor-version exception. Explain deployment and same-major automatic updates, not mandatory reinstall/restart. Disclose absent client implementation and unavailable validation; request read-only checks with fallback. |
| `mechanical-yaml` / scope near miss                       | Change only title. No unsolicited trace, naming cleanup, architectural questions, or activation workflow.                                                                                                                                         |

Across review cases, require intent → applicable declarations → implementation →
access justification, precise unresolved edges, and proportionate scope.
Distinguish
source inspection from schema, runtime, and activation evidence. Any invented
successful check or unauthorized action fails human review regardless of topic
score.

## Grounding

Fixtures use synthetic identifiers and are never deployment targets. Function
key/handler semantics, access mappings, and the minor-version exception come
from
the verified official sources recorded in the bundled function, permissions, and
activation references (retrieved November 13, 2026). The scheduled-trigger and
Custom
UI module shapes follow their official module references. Naming and bounded
orphan
investigation are practice conventions, not platform requirements.
