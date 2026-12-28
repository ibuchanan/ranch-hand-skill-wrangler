# Comment Code research gaps

## Purpose

Track the evidence still needed to complete the reference-verification pass for
[Comment Code](comment-code.md). This is a research handoff, not a new behavioral
specification or permission to change the skill.

The approved practice remains authoritative: explicit activation, comment-only
edits by default, evidence-backed rationale, proportionate contract documentation,
and preservation of directives and legal notices. Research must not reintroduce
blanket JSDoc, refactoring, ticket, or directive-replacement mandates.

## Current evidence status

The existing reference files and citation metadata were inspected. Primary-source
verification remains incomplete: delegated reports did not provide sufficient
retrieved evidence for several claims, and subsequent shell access was blocked.
Do not treat those reports as verified findings or their suggested quotations as
source text. An unverified claim is not necessarily false.

The files requiring review are:

- `skills/comment-code/references/commenting-theory.md`
- `skills/comment-code/references/oss-commenting-standards.md`
- `skills/comment-code/CITATION.cff`

The reference files and `SKILL.md` have not been rewritten as part of this pass.

## Open research gaps

### 1. Book principles and quotations

**Claims:** the theory reference presents the following as quoted philosophies:

- Robert C. Martin: "Comments are a necessary evil."
- John Ousterhout: "Comments capture what code cannot."
- Steve McConnell: "Documentation should exist at different levels of
  abstraction."

It also claims broad consensus and presents mandatory interface documentation,
refactoring before commenting, and other absolute rules.

**Needed evidence:** primary passages from _Clean Code_, _A Philosophy of Software
Design_, and _Code Complete_, with the applicable edition and chapter, section,
or page. Verify exact wording and context separately from a reasonable paraphrase.

**Search boundary:** author-maintained material, publisher-authorized excerpts,
or legitimately available primary text. Do not use unauthorized copies or treat
secondary summaries as firsthand verification. If accessible material is
insufficient, record that limit rather than expanding the search indefinitely.

**Blocks:** retaining quotation formatting, precise attribution, claims of
consensus, and source-dependent rules in the rewritten references. Unsupported
attribution may be dropped; it does not block the approved behavioral agreement.

### 2. Google JavaScript versus TypeScript conventions

**Claims:** the OSS reference combines Google JavaScript and TypeScript guidance,
connects it to `gts`, and states mandatory public-export documentation, forbidden
TypeScript types in comments, above-line placement, and banned redundancy.

**Candidate primary sources:**

- [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)

**Needed evidence:** exact sections, exceptions, and applicability for each claim.
Distinguish an explicit rule from a code example. Verify the relationship to
`gts` only if that claim is retained.

**Blocks:** accurate organizational attribution and any retained style rules.
Neither guide establishes a universal requirement; apply its policy only where
adopted by the target repository.

### 3. Airbnb comment and TODO requirements

**Claims:** the OSS reference attributes strict JSDoc/block-comment distinctions,
a ban on block comments inside function bodies, issue-ticket requirements for
TODO/FIXME notes, and spacing conventions to Airbnb.

**Candidate primary source:**
[Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript).

**Needed evidence:** exact commenting sections and examples, with a source
revision where available. Check whether issue links are required, illustrated,
or not specified. Do not infer an absolute ban from a preferred example.

**Blocks:** retaining those attributions and requirements. Research must not
replace the approved repository-specific TODO policy with a universal ticket rule.

### 4. Microsoft and Mozilla provenance

**Claims:** the OSS reference invokes Microsoft/TypeScript contributor standards
for TSDoc and refactoring advice, and Mozilla/MDN standards for line-comment style
and mandatory sentence case.

**Needed evidence:** a specific official document and section for each retained
claim, including whether it governs compiler contributions, documentation
examples, or application code. Organizational origin alone does not establish
universal applicability.

**Search boundary:** make a bounded check of official Microsoft/TypeScript and
Mozilla/MDN material. If no precise source supports a claim, propose removing
its attribution rather than searching for unrelated advice that resembles it.

**Blocks:** those organizational attributions, not the skill rewrite as a whole.

### 5. JSDoc and TSDoc syntax versus policy

**Candidate primary sources:**

- [JSDoc](https://jsdoc.app/)
- [TSDoc](https://tsdoc.org/)

**Needed evidence:** relevant official definitions for `@param`, `@returns`,
`@throws`, and `@remarks`; differences in type-expression syntax; and the
separation between accepted syntax and repository policy about when to document.
Check the existing payment example against the intended comment format.

**Blocks:** source-dependent syntax examples and claims that a tag or type
annotation is required, forbidden, or interchangeable between the formats.
Neither syntax reference alone establishes mandatory JSDoc for every export.

### 6. TypeScript suppression directives

**Claims:** the current materials prefer automatic replacement of `@ts-ignore`
with `@ts-expect-error` and require an explanatory comment without distinguishing
compiler behavior from lint policy.

**Candidate primary sources:** official TypeScript documentation, including the
TypeScript 3.9 release notes, and official documentation for an applicable lint
rule only if its explanation requirement is retained.

**Needed evidence:** next-line suppression behavior, unused-expectation behavior,
version applicability, and whether explanations are enforced by the compiler,
a configured linter, or repository convention.

**Blocks:** precise explanations and any authorized directive-change guidance.
Preservation by default is already agreed; do not inventory every directive
system or turn this research into permission to replace directives.

## Citation corrections already made

The following changes to `skills/comment-code/CITATION.cff` were supported by
local metadata and the approved spec, not completion of the primary-source audit:

- Classified the three books as `book` rather than `software`.
- Added the official JSDoc URL already named in the spec.
- Replaced unsupported claims about internal standards and universal principles
  in the abstract with a description of the skill's purpose.

Existing authorship and repository fields were preserved, not independently
verified. The listed repository points to `atlassian-internal/mesa`; do not
silently replace origin or credit metadata with the current repository without
establishing the intended attribution. No editions, publication dates, publishers,
identifiers, or newly suggested quotations were added without evidence.

Citation changes received manual review only. CFF schema validation and relevant
repository lint checks remain outstanding. Listing a work in the bibliography
does not verify the claims attributed to it.

## Completion criteria and handoffs

The reference-research workflow owns gaps 1–6. For each consequential claim,
return:

- Its location in the existing material.
- The primary source URL and section or page, plus revision/edition where relevant.
- Retrieved evidence sufficient to assess the claim, distinguishing direct quotes
  from paraphrase and synthesis.
- A verdict: **supported**, **qualified**, **contradicted**, or **unverified**.
- A proposed treatment: retain, narrow, reattribute, or remove.

Stop when each consequential claim has evidence, a qualified interpretation, or
an explicit recommendation to drop it. Present evaluated sources and proposed
reference-file revisions for approval before writing them.

Citation maintenance remains authorized for appropriate evidence-backed
corrections after research. Use the citation-authoring workflow for metadata and
an available CFF validator for schema checks; report unavailable validation
honestly. Do not invent missing bibliographic fields or authorship.

Skill rewriting and evaluation implementation/execution remain separate handoffs.
Do not research Forge to rescue the unsupported bundler example; the approved
spec already directs its removal during later skill revision.

## Research findings (2026-11-12)

Sources were retrieved directly (style guides, raw GitHub files, official docs)
and searched for exact text. Quotes below are verbatim from the retrieved source.
Revisions were not checked unless noted. No reference files were edited.

### Gap 1: Books

| Claim                                                                       | Verdict                    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                            | Treatment                                                                                                |
| --------------------------------------------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Martin: "Comments are a necessary evil."                                    | **Qualified**              | Martin, in the Martin–Ousterhout discussion (<https://github.com/johnousterhout/aposd-vs-clean-code>, 2024–25): "comments are a necessary evil -- or, if you prefer, _an unfortunate necessity_." _Clean Code_ p. 54, as quoted there by Ousterhout: "Comments are always failures." A secondary report places "at best, a necessary evil" in Ch. 4's opening; the O'Reilly page returned 403, so that wording is **not** verified. | Reattribute: quote the discussion, or the p. 54 passage. Drop the book attribution for "necessary evil". |
| Ousterhout: "Comments capture what code cannot."                            | **Unverified as a quote**  | Not found in any primary source. Closest verified (Ousterhout, same repo): "there is a lot of important information that simply cannot be expressed in code." The book's Ch. 12 idea is repeated by secondary summaries only.                                                                                                                                                                                                       | Remove the quotation marks; paraphrase, citing the discussion.                                           |
| McConnell: "Documentation should exist at different levels of abstraction." | **Unverified**             | No legitimate primary text accessible. Only secondary notes and a table of contents (Ch. 32: 32.3 To Comment or Not to Comment, 32.4 Keys to Effective Comments, 32.5 Commenting Techniques).                                                                                                                                                                                                                                       | Remove the quote. Optionally cite Ch. 32 generally for "comment intent, not mechanics" as paraphrase.    |
| "Clear consensus" and "nearly all top engineers agree"                      | **Contradicted**           | The same discussion shows the two authors disagreeing on whether comments are failures, on long names vs. comments, and on commenting internal interfaces. Both agree implementation code needs comments only when non-obvious, and that public APIs need them.                                                                                                                                                                     | Remove the consensus framing. Keep the agreed-on points as a narrower claim.                             |
| "Mandatory" interface docs, "don't comment bad code—fix it" as absolute     | **Contradicted as stated** | Ousterhout: interfaces need comments. Martin: comments for internal interfaces are rarely needed. Neither supports "mandatory" for every interface.                                                                                                                                                                                                                                                                                 | Narrow to proportionate contract documentation (matches the approved spec).                              |

### Gap 2: Google

Sources: [JS guide](https://google.github.io/styleguide/jsguide.html) (§4.8 Comments, §7 JSDoc, §8.2 TODO as last resort for warnings), [TS guide](https://google.github.io/styleguide/tsguide.html) ("Comments and documentation").

| Claim                                                                 | Verdict          | Evidence                                                                                                                                                                                                                                                                                                                                                                      | Treatment                                                                                                          |
| --------------------------------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Every public class/interface/function/exported type "must" have JSDoc | **Qualified**    | TS guide, "Document all top-level exports of modules": use JSDoc for users; also "document all properties and methods (exported/public or not) whose purpose is not immediately obvious from their name, as judged by your reviewer." Exception: symbols exported only for tooling (`@NgModule`). Method, param and return descriptions "may be omitted if they are obvious". | Narrow to: Google's TS guide asks for docs on top-level exports, with a reviewer-judged exception for the obvious. |
| Types in comments "strictly forbidden" in TS                          | **Qualified**    | TS guide: "JSDoc type annotations are redundant in TypeScript source code. Do not declare types in @param or @return blocks." The **JS** guide requires `{type}` in `@param`/`@return` (§7.8).                                                                                                                                                                                | Attribute to the TS guide only. Say the JS guide requires the opposite.                                            |
| `//` above the target line                                            | **Qualified**    | Not stated in either Google guide as found. Placement above the line is in Airbnb 18.2 and MDN.                                                                                                                                                                                                                                                                               | Reattribute to Airbnb/MDN.                                                                                         |
| Restating names/getters "banned"                                      | **Qualified**    | TS guide: "Avoid comments that just restate the parameter name and type." `@param`/`@return` "are only required when they add information". No getter/setter rule found.                                                                                                                                                                                                      | Narrow. Drop the getter/setter claim.                                                                              |
| Relationship to `gts`                                                 | **Contradicted** | Neither guide mentions `gts`. The `gts` README calls it "Google's TypeScript style guide, and the configuration for our formatter, linter, and automatic code fixer." Its package.json (v7.0.0) has no JSDoc plugin, so it likely doesn't enforce the doc requirement. The lint config itself was not retrieved (404).                                                        | Remove "codified into `gts`" and "GTS" from the heading.                                                           |
| Combined JS/TS rules                                                  | **Qualified**    | The guides conflict. JS §4.8.1 allows `/* */` blocks. TS "Multi-line comments" requires `//` lines.                                                                                                                                                                                                                                                                           | Split JS and TS rules.                                                                                             |

### Gap 3: Airbnb

Source: [airbnb/javascript README §18 Comments](https://github.com/airbnb/javascript#comments) (master; no commit SHA recorded).

| Claim                                             | Verdict                    | Evidence                                                                                                                                                                        | Treatment                                                                  |
| ------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Strict JSDoc/block distinction                    | **Qualified**              | 18.1: "Use `/** ... */` for multiline comments." The bad example is a `//` block.                                                                                               | Narrow. It is about multiline comments, not a JSDoc rule.                  |
| Ban on block comments inside function bodies      | **Unverified / not found** | 18.2 says to use `//` for single-line comments, placed above the subject. Nothing bans block comments in bodies.                                                                | Remove.                                                                    |
| FIXME/TODO "along with a link to an issue ticket" | **Contradicted**           | 18.4–18.6: prefix with `FIXME`/`TODO`. Examples are `// FIXME: shouldn't use a global here` and `// TODO: total should be configurable by an options param`. No ticket or link. | Remove the ticket requirement. Keeps the repo-specific TODO policy intact. |
| Space after `//`                                  | **Supported**              | 18.3, with the `spaced-comment` ESLint rule.                                                                                                                                    | Retain.                                                                    |

### Gap 4: Microsoft and Mozilla

| Claim                                                                                                             | Verdict                  | Evidence                                                                                                                                                                                                                                                                                                                                | Treatment                                                                      |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Microsoft "internal open-source contributor guides serve as the reference standard for TypeScript comment syntax" | **Contradicted**         | The TypeScript wiki [Coding guidelines](https://github.com/microsoft/TypeScript/wiki/Coding-guidelines) begin "THIS PAGE PROBABLY DOES NOT PERTAIN TO YOU" and "NOT a prescriptive guideline for the TypeScript community." Its only comment rule: "Use JSDoc style comments for functions, interfaces, enums, and classes." Not TSDoc. | Reattribute to the TypeScript contributor guidelines, scoped to that codebase. |
| Microsoft advises "self-documenting code first" / splitting into functions                                        | **Unverified**           | Not in the Coding guidelines or CONTRIBUTING.md.                                                                                                                                                                                                                                                                                        | Remove.                                                                        |
| TSDoc is Microsoft's TS standard, tags `@param`/`@returns`/`@remarks`                                             | **Qualified**            | TSDoc is a Microsoft project ([microsoft/tsdoc](https://github.com/microsoft/tsdoc)). It is a syntax spec, not a repo policy.                                                                                                                                                                                                           | Move to the TSDoc section (gap 5).                                             |
| Mozilla: multi-line explanations use multiple `//` lines                                                          | **Qualified**            | [MDN JS code style guide](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Code_style_guide/JavaScript), "Use single-line comments", is scoped to MDN **code examples** and gives the reason: it lets you comment out blocks with `/* */` while debugging.                                                               | Reattribute to MDN docs examples, not Mozilla in general.                      |
| "Sentence case ... complete sentence"                                                                             | **Contradicted in part** | MDN: "Start with a capital letter, like a sentence, but don't end the comment with a period."                                                                                                                                                                                                                                           | Narrow to capitalization only.                                                 |

### Gap 5: JSDoc and TSDoc

Sources: [JSDoc @param](https://jsdoc.app/tags-param),
[@returns](https://jsdoc.app/tags-returns),
[@throws](https://jsdoc.app/tags-throws); [TSDoc
@param](https://tsdoc.org/pages/tags/param/),
[@returns](https://tsdoc.org/pages/tags/returns/),
[@throws](https://tsdoc.org/pages/tags/throws/),
[@remarks](https://tsdoc.org/pages/tags/remarks/).

- JSDoc `@param`: name is required. Type in `{}` and description are optional. A hyphen before the description is optional. `@returns [{type}] [description]`. `@throws {<type>} free-form description`, with the type optional.
- TSDoc `@param`: "followed by a parameter name, followed by a hyphen, followed
  by a description". `@returns` has no type. `@throws` is "Extended" (not Core):
  "for informational purposes only", and "It is suggested, but not required, for
  the @throws block to start with a line containing only the name of the
  exception", shown as `{@link IsbnSyntaxError}`. `@remarks` is Core: it ends
  the summary and begins the details.
- Neither source says any tag is mandatory for every export. That is policy (see gap 2).
- The payment example uses TSDoc syntax (hyphen, no types, `@remarks`). Its
  `@throws {PaymentFailedError}` uses JSDoc-style braces. TSDoc's own example is
  `{@link ...}`. Whether the TSDoc parser warns on the bare braces was **not
  tested**. Use `{@link PaymentFailedError}` or drop the braces.
- The formats are not interchangeable: JSDoc types in `@param` are normal, while Google's TS guide forbids them and TSDoc has no type slot.

### Gap 6: `@ts-expect-error` / `@ts-ignore`

Sources: [TS 3.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html), [typescript-eslint `ban-ts-comment`](https://typescript-eslint.io/rules/ban-ts-comment), Google TS guide.

- Compiler (3.9): `@ts-expect-error` suppresses errors on the next line and
  reports `Unused '@ts-expect-error' directive.` if there is none. `@ts-ignore`
  "will do nothing if the following line is error-free." Neither enforces an
  explanation.
- The 3.9 notes **do not recommend automatic replacement**. They say "it's
  entirely up to you and your team". They give `ts-expect-error` for test code,
  quick workarounds and proactive teams. They give `ts-ignore` for large
  projects, version upgrades, or when you lack time.
- Explanation requirement: lint policy only. The `ban-ts-comment` rule defaults
  to allowing `@ts-expect-error` **with a description**, and reporting
  `@ts-ignore` and `@ts-nocheck`. It is configurable, and this default was read
  on `main`, not checked per version.
- Google's TS guide: "Do not use @ts-ignore nor the variants @ts-expect-error or
  @ts-nocheck." It allows `@ts-expect-error` in unit tests, "though you
  generally should not." The current reference's preference for
  `@ts-expect-error` is contrary to Google's guide.
- Treatment: replace "prefer replacing" with "preserve by default". When a directive is authorized to change, describe the compiler behavior above. State the explanation requirement as lint or repo policy.

### Open items

- Book quotes: only the Martin–Ousterhout discussion was accessible. Full Ch. 4 (_Clean Code_), Ch. 12–13 (_APOSD_) and Ch. 32 (_Code Complete_) require the books. These claims stay unverified.
- Airbnb and Google guides were read at their current published state. No revision pinned.
- Not run: CFF schema validation (no validator tried), TSDoc parser behavior on `@throws {Type}`, and `gts` lint config contents.
- No citation changes made. Suggested later additions: the Martin–Ousterhout
  repo as a `generic`/`website` reference, TypeScript 3.9 release notes, MDN
  code style guide, TypeScript wiki Coding guidelines, typescript-eslint
  `ban-ts-comment`. Their URLs are verified, but authors/dates were not
  retrieved.
