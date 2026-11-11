---
title: "Theory of Code Commenting"
source: "Multiple (Clean Code, Philosophy of Software Design, Code Complete)"
type: reference
tags:
  - documentation
  - software-engineering
  - theory
created: 2026-07-25T12:38:00.000Z
updated: 2026-07-25T12:38:00.000Z
---

# Theory of Code Commenting

When it comes to commenting code, software engineering isn't entirely uniform in its approach, but a clear consensus has emerged over the last few decades.

The debate historically pitted the **"Clean Code" minimalist perspective** against the **"Deep Documentation" systems approach**, but today’s industry standards merge the best of both.

---

## 1. Leading Thought-Leaders

### **Robert C. Martin ("Uncle Bob")**

- **Core Philosophy:** _“Comments are a necessary evil.”_
- Author of _Clean Code_, Martin argues that every comment represents a failure to express intention directly in the code itself. If you need a comment to explain what code does, the code should usually be refactored or renamed instead.

### **John Ousterhout**

- **Core Philosophy:** _“Comments capture what code cannot.”_
- A Stanford CS professor and author of _A Philosophy of Software Design_, Ousterhout pushes back against extreme "self-documenting code" idealism. He views comments as fundamental to abstraction, arguing that code cannot express higher-level design rationale, edge-case rationale, or interface contracts without comments.

### **Steve McConnell**

- **Core Philosophy:** _“Documentation should exist at different levels of abstraction.”_
- In _Code Complete_, McConnell laid the foundation for systematic commenting, emphasizing that comments should describe the _intent_ of code sections rather than repeating the mechanics.

---

## 2. Universal Principles

Despite differing views on _how much_ to comment, nearly all top engineers agree on five core rules:

### Rule 1: Explain "Why," Not "What"

The single most universal rule in software engineering is that code explains **what** is happening, while comments explain **why** it was written that way.

```python
# BAD: Explains the 'what' (redundant)
# Increment counter by 1
counter += 1

# GOOD: Explains the 'why' (contextual)
# Offset by 1 to adjust for 1-based indexing required by the legacy reporting API
counter += 1
```

### Rule 2: Don't Comment Bad Code—Fix It

If logic is obscure, long, or convoluted, writing a block of explanatory text above it is an anti-pattern.

- **Anti-Pattern:** Writing a 5-line comment explaining a horrific `if/else` block.
- **Best Practice:** Refactor the logic into small, clearly named functions or variables.

### Rule 3: Comments Must Capture Invariants & Edge-Case Decisions

When code must handle non-obvious constraints, third-party library quirks, or legal/business edge cases, comments are mandatory.

- _Example:_ Explaining why an asynchronous sleep call is necessary to avoid rate-limiting on an un-documented vendor API.

### Rule 4: Eliminate "Noise" and Dead Code

- **Never leave commented-out code:** Modern teams rely on version control (Git) to track historical code. Dead code comments clutter files and create visual noise.
- **Avoid non-informative comments:** Comments that mirror function signatures or variable names add maintenance cost with zero value.

### Rule 5: Treat Comments as Code (Prevent Drift)

Outdated comments are actively dangerous because they lie about how the system works. If code is modified during a PR or refactor, updating or removing associated comments is considered an essential part of the change.

---

## Summary Matrix

| Comment Category                   | Approach   | Action                                                                       |
| ---------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| **API / Public Interfaces**        | Mandatory  | Document parameters, return values, errors, and guarantees.                  |
| **Business Logic Rationale**       | High Value | Document _why_ a business rule exists or why a non-intuitive path was taken. |
| **Implementation Mechanics**       | Avoid      | Refactor code to be self-explanatory with proper variable naming.            |
| **Old Code / Historical Snippets** | Delete     | Rely on Git history instead.                                                 |
