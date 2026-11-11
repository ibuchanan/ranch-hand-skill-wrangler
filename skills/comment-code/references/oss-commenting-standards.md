---
title: "OSS Commenting Standards (JS/TS)"
source: "Multiple (Google, Airbnb, Microsoft, Mozilla)"
type: reference
tags:
  - style-guide
  - documentation
  - javascript
  - typescript
created: 2026-07-25T12:36:15.000Z
updated: 2026-07-25T12:36:15.000Z
---

# OSS Commenting Standards for JavaScript and TypeScript

Major open-source organizations, tech giants, and popular open-source repositories maintain explicit coding standards for JavaScript and TypeScript, including how to handle code comments.

## 1. Google JavaScript & TypeScript Style Guides (GTS)

Google maintains open-source style guides for both JavaScript and TypeScript. These standards are codified into their open-source tool `gts`.

### Key Commenting Rules:

- **JSDoc as the Standard:** Every public class, interface, function, and complex exported type **must** have a JSDoc / TSDoc comment.
- **Avoid Types in Comments for TS:** Specifying types inside comment blocks is strictly forbidden, as the TypeScript compiler already handles type checking.
- **Inline Comment Placement:** Single-line comments (`//`) must sit on their own line _above_ the target line.
- **Strict Avoidance of Redundancy:** Comments that merely restate parameter names or getter/setter functions are banned.

## 2. Airbnb JavaScript Style Guide

The Airbnb JavaScript style guide is one of the most widely adopted open-source standards in the JS ecosystem.

### Key Commenting Rules:

- **JSDoc Syntax:** Use `/** ... */` strictly for multi-line documentation blocks. Never use block comments (`/* ... */`) inside a function body; use single-line `//` instead.
- **Annotate Hacks & Known Bugs:** Prefix temporary or non-standard workarounds with a standard label (e.g., `// FIXME:` or `// TODO:`), along with a link to an issue ticket.
- **Space Spacing Rules:** Always start comments with a space after slashes (`// comment`) to improve visual parsing.

## 3. Microsoft & TypeScript Team Standards

Microsoft’s internal open-source contributor guides serve as the reference standard for TypeScript comment syntax.

### Key Commenting Rules:

- **TSDoc Specification:** Adheres to the TSDoc standard (an extension of JSDoc designed specifically for TypeScript syntax).
- **Tag Usage:** Standardizes tags like `@param`, `@returns`, `@remarks`, `@deprecated`, and `@alpha` / `@beta`.
- **Self-Documenting Code First:** Advises against commenting simple logic; split code into smaller, well-named functions first.

## 4. Mozilla / MDN Web Docs Code Style

Mozilla maintains a explicit, publicly available style guide specifically focused on writing maintainable JavaScript.

### Key Commenting Rules:

- **Single-Line Rules (`//`):** Multi-line explanations inside logic should use multiple `//` lines instead of `/* ... */` to allow outer block-commenting during local debugging.
- **Sentence Case:** Comments must start with a capital letter and read like a complete sentence.

## Standardized Commenting Patterns in JS/TS

### API & Function Documentation (TSDoc / JSDoc)

```typescript
/**
 * Processes a payment transaction through the gateway.
 *
 * @remarks
 * Uses an exponential backoff retry mechanism to mitigate intermittent
 * network failures from the legacy payment API.
 *
 * @param amount - The total amount in cents (must be > 0).
 * @param currency - ISO 4217 three-letter currency code.
 * @returns The unique transaction receipt ID.
 * @throws {PaymentFailedError} If the gateway rejects the charge.
 */
export async function processPayment(
  amount: number,
  currency: string,
): Promise<string> {
  // ...
}
```

### Action Tags & Metadata

- **`// TODO(username):`** Planned work or future cleanup.
- **`// FIXME:`** A known bug or temporary workaround.
- **`// @ts-expect-error`** Used over `// @ts-ignore` when suppressing TypeScript errors. It requires a comment explaining _why_.
