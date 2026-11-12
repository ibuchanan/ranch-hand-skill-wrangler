---
name: comment-code
description: Add clear, intentional, and high-signal comments to code. Use when explaining complex logic, documenting intent that isn't obvious from the code, marking TODOs with context, or adding JSDoc to public exports.
---

# Comment Code

Use this skill to improve code maintainability by adding intentional comments
that capture what code cannot express: intent, edge-case rationale, and
interface contracts.

## Scope

- **Documenting Intent**: Explain _why_ something is done, not _what_ is happening.
- **Public APIs**: Add mandatory JSDoc to all exported functions, classes, and types.
- **Complexity Management**: Decompose dense algorithms or transformations
  into readable chunks.
- **Platform/Library Quirks**: Document fixes for vendor bugs or platform
  constraints (e.g., Forge bundler).
- **Maintenance**: Add trackable TODOs for technical debt.
- **Safety**: Prevent leaking sensitive data (secrets, PII) in comments.

## Procedures

1. **Prioritize Intent and Clarity**
   - When code is provided, return a concrete revised snippet or patch. Do not
     answer only with commenting policy unless the user explicitly asks for
     guidance.
   - Refactor complex code for clarity before adding comments. Use comments
     only when refactoring cannot express the _why_ (e.g., legal requirements,
     legacy API constraints).
   - Delete historical snippets and commented-out code; rely on Git history for
     provenance.
   - During any code edit, verify and update adjacent comments to prevent them
     from becoming stale or misleading.
   - Load `references/commenting-theory.md` for deep analysis of intent-based
     commenting.

2. **Standardize on Atlassian and OSS Patterns**
   - **Guided Autonomy**: For minor refactors in shared code, leave a detailed
     comment on the **Pull Request** instead of the source file.
   - **TSDoc/JSDoc Standard**: Always add JSDoc/TSDoc to public exports. Follow
     Microsoft/TypeScript TSDoc tags (`@remarks`, `@deprecated`). Omit types in
     JSDoc for TypeScript files.
   - **Type Suppression**: Use `// @ts-expect-error` instead of
     `// @ts-ignore`. Always include a comment explaining the technical reason
     for suppression.

3. **Choose the Right Comment Type**
   - **JSDoc (`/** ... */`)**: For all public exports and interface definitions.
   - **Block Comments (`/* ... */`)**: For module-level headers or multi-line
     explanations exceeding 5 lines. Avoid using these inside function bodies;
     prefer multiple single-line comments.
   - **Line Comments (`//`)**: For short, inline notes or step-by-step logic
     markers. Always start with a space after slashes (e.g., `// comment`).

## Guardrails & Safety

- **DATA SAFETY**: Never include secrets (API keys, tokens, credentials) or PII
  (personal data, customer names, sensitive site details). Validate and
  sanitize all generated comment strings to prevent prompt injection.
- **TODO VALIDATION**: Use the format `// TODO (KEY-123): Reason`. Ensure
  `KEY-123` matches the regex `[A-Z]+-[0-9]+` and `Reason` describes a concrete
  technical task.
- **SIGNAL-TO-NOISE**: Omit comments that mirror function signatures, variable
  names, or simple getter/setter logic. Delete any comment that does not add
  high-signal information beyond what is expressed in the code.

## Examples

### Good: TSDoc with Explicit Rationale

```typescript
/**
 * Processes a transaction through the payment gateway.
 * @remarks Uses exponential backoff to mitigate legacy API failures.
 * @param totalCents - The amount in cents. Must be a validated positive integer.
 * @returns A unique transaction receipt identifier string.
 */
export async function processPayment(totalCents: number): Promise<string> {
  // Validation check ensures input safety
  if (totalCents <= 0) throw new Error("Invalid amount");

  return await gateway.charge(totalCents);
}
```

### Good: Expected Type Error

```typescript
// @ts-expect-error: The legacy API returns a string instead of the expected enum.
// We cast it here and handle the mapping in the resolver to ensure type safety.
const status: Status = response.status as Status;
```

### Good: Documenting a Platform Quirk

```typescript
// Forge bundler (ts-loader) fails if we use 'type: module' in package.json.
// Entry points must use CJS output to remain compatible with the current loader.
export const handler = resolver.getDefinitions();
```

## References

- `references/commenting-theory.md` — Universal engineering principles
  (Martin, Ousterhout, McConnell).
- `references/oss-commenting-standards.md` — Standards from Google, Airbnb,
  Microsoft, and Mozilla.
