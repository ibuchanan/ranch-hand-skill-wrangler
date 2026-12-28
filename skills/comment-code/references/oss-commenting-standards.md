---
title: "OSS Commenting Standards (JS/TS)"
source: "Google, Airbnb, MDN, TypeScript, JSDoc, TSDoc, typescript-eslint"
type: reference
tags:
  - style-guide
  - documentation
  - javascript
  - typescript
created: 2026-07-25T12:36:15.000Z
updated: 2026-11-12T00:00:00.000Z
---

# Commenting Standards for JavaScript and TypeScript

Published style guides differ and none is universal. Apply a guide's rules
only where the target repository has adopted it. Check the repository's own
conventions and linters first.

## 1. Google style guides

Sources: [JavaScript guide](https://google.github.io/styleguide/jsguide.html)
(§4.8 Comments, §7 JSDoc) and
[TypeScript guide](https://google.github.io/styleguide/tsguide.html)
("Comments and documentation").

- **Top-level exports (TS guide):** use JSDoc for them, and for other
  properties and methods "whose purpose is not immediately obvious from their
  name, as judged by your reviewer". Symbols exported only for tooling need
  no comment.
- **Descriptions:** method, parameter, and return descriptions "may be
  omitted if they are obvious". Avoid comments that just restate the
  parameter name and type.
- **Types in JSDoc differ by language.** The TS guide: "Do not declare types
  in @param or @return blocks". The JS guide requires types in `@param` and
  `@return` (§7.8).
- **Implementation comments differ too.** The JS guide allows `/* */` or `//`
  and forbids JSDoc (`/** */`) for implementation comments. The TS guide
  requires multiple `//` lines for multi-line comments.
- **Directives:** the TS guide says not to use `@ts-ignore`,
  `@ts-expect-error`, or `@ts-nocheck`, with `@ts-expect-error` tolerated in
  unit tests. See section 5.

`gts` is Google's TypeScript lint and format configuration. Do not assume it
enforces these documentation rules.

## 2. Airbnb JavaScript Style Guide

Source: [airbnb/javascript,
Comments](https://github.com/airbnb/javascript#comments).

- Use `/** ... */` for multiline comments.
- Use `//` for single-line comments, on a new line above the subject.
- Start comments with a space (`spaced-comment` ESLint rule).
- Prefix action comments with `FIXME:` (problems) or `TODO:` (solutions). The
  guide's examples carry no ticket or issue link and the guide does not
  require one.

## 3. MDN code examples

Source: [MDN JavaScript code style
guide](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Code_style_guide/JavaScript).
This governs code examples in MDN documentation, not application code.

- Use `//` on every line of a multi-line comment, so `/* */` can comment out
  the block while debugging.
- Put the comment on its own line before the code it describes.
- Leave a space after `//`, start with a capital letter, and do not end with
  a period.

## 4. JSDoc and TSDoc syntax

Syntax is separate from policy about when to document. Neither source makes
any tag mandatory.

- **JSDoc:** `@param` needs the parameter name; the `{type}` and description
  are optional, with an optional hyphen before the description. `@returns`
  takes an optional `{type}` and description. `@throws` takes an optional
  `{type}` and description.
  ([@param](https://jsdoc.app/tags-param),
  [@returns](https://jsdoc.app/tags-returns),
  [@throws](https://jsdoc.app/tags-throws))
- **TSDoc:** `@param` is "followed by a parameter name, followed by a
  hyphen, followed by a description". `@returns` has no type. `@throws` is
  an extended tag and is informational; it is suggested, not required, to
  start with the exception name, shown as `{@link ErrorName}`. `@remarks`
  ends the brief summary and starts the detailed section.
  ([@param](https://tsdoc.org/pages/tags/param/),
  [@returns](https://tsdoc.org/pages/tags/returns/),
  [@throws](https://tsdoc.org/pages/tags/throws/),
  [@remarks](https://tsdoc.org/pages/tags/remarks/))
- The formats are not interchangeable: JSDoc commonly carries types in tags,
  TSDoc has no type slot.
- The TypeScript project's own contributor guidelines say "Use JSDoc style
  comments for functions, interfaces, enums, and classes", and state that
  they are for contributors to that codebase, not a community standard.
  ([Coding
  guidelines](https://github.com/microsoft/TypeScript/wiki/Coding-guidelines))

```typescript
/**
 * Processes a payment transaction through the gateway.
 *
 * @remarks
 * Uses exponential backoff to mitigate intermittent failures from the
 * legacy payment API.
 *
 * @param amount - The total amount in cents (must be > 0).
 * @param currency - ISO 4217 three-letter currency code.
 * @returns The unique transaction receipt ID.
 * @throws {@link PaymentFailedError}
 * If the gateway rejects the charge.
 */
export async function processPayment(
  amount: number,
  currency: string,
): Promise<string> {
  // ...
}
```

## 5. TypeScript suppression directives

- **Compiler (TypeScript 3.9 and later):** `// @ts-expect-error` suppresses
  errors on the next line and reports "Unused '@ts-expect-error' directive."
  if there is none. `// @ts-ignore` does nothing if the next line has no
  error. Neither requires an explanation.
  ([release
  notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html))
- **Choice is a team decision.** The 3.9 notes say it is "entirely up to you
  and your team", and list cases for each. They do not recommend replacing
  existing `@ts-ignore` comments automatically.
- **Explanation requirement is lint policy.** The typescript-eslint
  `ban-ts-comment` rule is configurable; by default it allows
  `@ts-expect-error` when it has a description and reports `@ts-ignore` and
  `@ts-nocheck`.
  ([rule](https://typescript-eslint.io/rules/ban-ts-comment))
- **Skill behavior:** preserve existing directives. Change one only when the
  task authorizes it, and then follow the repository's lint configuration.

## 6. Action tags

Use the repository's TODO format. If it has none, a plain `// TODO:` or
`// FIXME:` with the reason is consistent with the guides above. Add an
owner or issue link only when the repository requires one.
