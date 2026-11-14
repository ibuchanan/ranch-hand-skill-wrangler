---
title: "Theory of Code Commenting"
source: >-
  Martin and Ousterhout discussion; Clean Code; A Philosophy of Software Design; Code Complete
type: reference
tags:
  - documentation
  - software-engineering
  - theory
created: 2026-07-25T12:38:00.000Z
updated: 2026-11-12T00:00:00.000Z
---

# Theory of Code Commenting

Experienced engineers disagree about how much to comment. This reference
records the two main positions, what they agree on, and the practical
guidance this skill takes from them. It is guidance, not a set of absolute
rules.

## 1. Two positions

Both positions below come from a published discussion between the authors
(September 2024 to February 2025):
<https://github.com/johnousterhout/aposd-vs-clean-code>.

### Robert C. Martin (_Clean Code_)

- _Clean Code_ (p. 54, as quoted in the discussion): "Comments are always
  failures. We must have them because we cannot always figure out how to
  express ourselves without them, but their use is not a cause for
  celebration."
- In the discussion, Martin says comments are "a necessary evil -- or, if you
  prefer, _an unfortunate necessity_", and that every comment reflects a
  failure of the language or of our use of it to express intent.
- Practical reading: first try names and structure. Comment what remains.

### John Ousterhout (_A Philosophy of Software Design_)

- In the discussion, Ousterhout says "there is a lot of important
  information that simply cannot be expressed in code" and that comments
  fill that gap.
- He argues that abstraction depends on interface comments: a method should
  be usable without reading its code.
- Practical reading: interface contracts and design rationale need comments.

### Steve McConnell (_Code Complete_)

The Code Complete chapter on self-documenting code (Ch. 32 in the 2nd
edition) covers when and how to comment. No primary text was available when
this reference was revised, so no quotation is given. The commonly cited
advice is to comment intent rather than mechanics; treat that as unverified
until checked against the book.

## 2. Where the authors agree and differ

| Topic                      | Position                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| Public API comments        | Both support them. Martin sees little need for them on team-internal interfaces; Ousterhout does. |
| Implementation comments    | Both: needed only when the code is non-obvious.                                                   |
| Long names versus comments | They disagree. Ousterhout prefers shorter names plus comments.                                    |
| Trusting comments          | They disagree. Ousterhout generally trusts them; Martin verifies against the code.                |

Do not describe these as a universal consensus.

## 3. Practical guidance

These points follow from the positions above and are judgment calls, not
quoted rules. Repository conventions take precedence.

- **Explain why, not what.** Comment intent, constraints, and non-obvious
  decisions. Do not restate the code.

  ```python
  # Weak: restates the code
  # Increment counter by 1
  counter += 1

  # Better: records a constraint the code cannot show
  # The legacy reporting API is 1-based, so offset the index.
  counter += 1
  ```

- **Prefer clearer code where it is cheap and in scope.** A comment is not a
  substitute for a simple rename. Do not refactor beyond what was asked
  solely to avoid a comment.
- **Comment non-obvious constraints.** Examples: vendor quirks, rate limits,
  legal or business rules, and invariants.
- **Document contracts in proportion to risk.** Cover parameters, return
  values, errors, and guarantees for public or widely used interfaces when
  they add information. Skip them when the name and types already say it.
- **Remove commented-out code** when the task authorizes it. Version
  control keeps the history.
- **Keep comments current.** When changing code, check the adjacent comments.
