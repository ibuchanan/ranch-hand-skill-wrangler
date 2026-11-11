# READMEs and Diátaxis

Use this reference to apply Diátaxis thinking to README files without turning a README into a complete documentation set.

Diátaxis defines four documentation needs:

- Tutorial: learning-oriented action; a lesson for acquiring skill.
- How-to guide: goal-oriented action; steps for an already-competent user at work.
- Reference: information-oriented cognition; accurate facts the reader consults while working.
- Explanation: understanding-oriented cognition; context, reasoning, and background for study.

A README is usually not a pure Diátaxis document. A good README is an entry point, orientation page, and routing layer. It often contains small amounts of multiple quadrant types, but it should not try to satisfy every documentation need in full.

For repositories with an app, service, example, or package that can be run locally, separate first-use from contributor development. The README should help a reader get the project running before they start coding. `DEVELOPMENT.md` should carry the inner dev loop and codebase structure once that detail would slow the README down.

## What READMEs should borrow from Diátaxis

### 1. Keep reader needs distinct

When drafting or reviewing a README, label each section by the user need it serves:

- Orientation: What is this project? Who is it for? Why should I care?
- Quick start: What is the shortest safe path to seeing it work?
- Common task: What do most users need to do next?
- Facts: What commands, requirements, package names, config files, or links must be easy to look up?
- Context: What decisions or constraints does the reader need to avoid misuse?

Use the Diátaxis compass as a check:

- Does this section inform action or cognition?
- Does it serve learning/study or practical work?
- Does the reader need steps or facts?
- Is the reader trying to understand, or trying to get something done?

### 2. Treat quick start as a miniature tutorial, not a full tutorial

A README quick start may borrow from the tutorial quadrant:

- give a short, reliable path to success
- use concrete steps
- avoid too many choices
- deliver a visible result quickly
- assume the reader is new to this repository

Boundary: stop before it becomes a complete lesson. If the reader needs a guided learning experience, create or link to a separate tutorial.

README-friendly:

- install prerequisites
- run setup
- run one command
- confirm expected output
- link to the full tutorial or example app

Too much for the README:

- long conceptual teaching sections
- multiple learning paths
- detailed explanation of every design decision
- advanced exercises
- troubleshooting every possible beginner issue

### 3. Treat usage sections as small how-to guides

A README may include a few high-value how-to sections for common goals:

- run the project locally
- run a basic verification command
- use the most important package/app feature
- generate docs
- update a common configuration

Apply how-to discipline:

- frame the section around the user's goal
- assume basic competence with the domain
- provide only the steps needed for that goal
- use conditional branches only when they are common and important
- link to detailed docs instead of embedding every alternative

Boundary: if there are many goals, many options, or many environments, move contributor-oriented tasks into `DEVELOPMENT.md` and other specialized tasks into separate how-to docs. Keep only the most common first-use path in the README.

### 4. Keep reference material compact and scannable

A README often needs small reference blocks:

- commands
- first-run scripts
- environment variables
- required tools
- supported platforms
- links to project layout or important files
- service URLs
- ownership and support channels

Apply reference discipline:

- be accurate and neutral
- use lists, tables, or short definitions
- keep structure predictable
- avoid narrative inside reference blocks
- avoid explaining why inside the reference block

Boundary: do not turn the README into a complete API reference, configuration reference, CLI reference, or architecture catalog. Link to generated or dedicated reference docs instead.

### 5. Include only the context needed for safe use

A README can include brief explanation when it helps the reader decide whether or how to use the project:

- project purpose
- non-goals
- key constraints
- why the repo exists
- relationship to adjacent systems
- stability or maturity notes
- security or operational cautions

Apply explanation discipline:

- answer the immediate "why should I care?" or "why is it this way?"
- keep context bounded
- separate context from commands and factual lookup sections
- link to design docs, ADRs, or architecture docs for deeper reasoning

Boundary: if explanation becomes a long essay, historical narrative, architectural rationale, or trade-off analysis, move it to a design document or explanation page and summarize it in the README.

## README structure through a Diátaxis lens

A practical README structure often looks like this:

1. Title and one-sentence purpose
   - Function: orientation / brief explanation
   - Keep it short and concrete.

2. Status, ownership, and support
   - Function: reference
   - Include maturity, owner, Slack channel, issue tracker, or escalation path if relevant.

3. Quick start
   - Function: miniature tutorial
   - Show the shortest safe path to a successful result.

4. Common commands
   - Function: reference plus small how-to cues
   - Prefer a table of commands and what each does.

5. Common workflows
   - Function: small how-to guides
   - Include only the workflows most readers need immediately.

6. Configuration
   - Function: reference
   - List essential variables/options; link out for full configuration.

7. Development handoff
   - Function: reference
   - Link to `DEVELOPMENT.md` when contributors need the inner dev loop, project layout, build/test/debug commands, generated-code flows, or local-service details.

8. Background / architecture summary
   - Function: brief explanation
   - Give enough context to orient the reader; link out for full architecture.

9. Links to deeper docs
   - Function: routing layer
   - Send readers to tutorials, how-to guides, reference docs, and explanation docs.

Not every README needs every section. Prefer the smallest structure that helps the reader succeed and find the next document.

## Boundaries: when to develop full documentation instead

The imported README guidance converges on a simple boundary: a README is the first impression, orientation, and routing page, not the whole documentation system. It should be as short as it can be without being any shorter. Standard Readme treats a table of contents as optional below 100 lines, which makes 100 lines a useful first review threshold rather than a target. The Good Docs Project treats a long or overly complex README as a maintenance signal to move content into separate documents.

Use these measured heuristics during README reviews:

| Signal | Interpretation | Typical action |
|--------|----------------|----------------|
| Under 100 lines or about 1,200 words | Normal README size for most packages, services, and examples | Keep concise; table of contents usually optional |
| 100-200 lines, about 1,200-2,500 words, or more than 10 major sections | Scope may be creeping | Audit sections by reader need; move contributor-loop details to `DEVELOPMENT.md` and secondary material out |
| Over 200 lines, over 2,500 words, over 15 major sections, or many nested setup/usage/config subsections | README is probably acting as a documentation set | Create or link `DEVELOPMENT.md` for contributor workflow and `docs/` for deeper Diátaxis-shaped pages |
| More than one screen before a runnable command or decision point | Front door is too slow | Move background below quick start or into explanation docs |

These are soft boundaries. A README can exceed them when the project has a good reason, but the burden shifts to proving the extra content helps first-time evaluation and routing.

A README should route to full documentation when any of these are true:

- The quick start needs more than one reliable learning path, more than 7-10 steps, or several alternatives.
- The usage section contains more than three common workflows.
- Build, test, lint, debug, generated-code, or local-service workflows are primarily for people modifying the codebase.
- The configuration section is long, nested, has many edge cases, or lists more than 8-10 variables/options.
- The project has multiple audiences with different needs.
- The architecture explanation is needed for correct use or contribution and needs more than 2-3 paragraphs.
- Troubleshooting grows beyond a short table of the most common issues.
- Contributing guidance grows beyond a summary and link.
- The README repeats content already available in generated docs or product docs.
- The README mixes beginner lessons, operational runbooks, API reference, and design rationale in one long page.
- Readers need to study the system, not just get oriented and start working.

When these signals appear, keep the README as the front door and create or link to separate docs:

- `docs/tutorials/` or `docs/getting-started.md`: guided learning or first end-to-end build.
- `DEVELOPMENT.md`: contributor setup, inner dev loop, project layout, build/test/lint/debug commands, local services, code generation, and release chores.
- `docs/how-to/`: specific operational or contributor tasks.
- `docs/reference/`: CLI, API, config, schemas, environment variables, generated docs.
- `docs/explanation/`, `docs/architecture/`, or `docs/adr/`: architecture, design rationale, concepts, trade-offs, ADRs.

If the project is small, separate top-level files such as `DEVELOPMENT.md`, `CONTRIBUTING.md`, `TROUBLESHOOTING.md`, or `ARCHITECTURE.md` may be clearer than a full `docs/` tree. The important rule is one destination per reader need, linked from the README.

## Anti-patterns to catch in README reviews

### Mixed-mode sprawl

Signals:

- long README with unrelated goals
- repeated shifts between commands, concepts, exhaustive tables, and history
- sections that try to teach, instruct, specify, and justify all at once

Fix:

- identify each section's user need
- keep only orientation and immediate-start material
- move contributor-loop content to `DEVELOPMENT.md` and complete tutorial/how-to/reference/explanation content to separate docs
- add links from the README

### Tutorial overload

Signals:

- "Let's learn..." framing throughout the README
- long beginner explanations before a user can run anything
- many choices in the first-run path

Fix:

- reduce to one quick start path
- link to a full tutorial for learning material

### How-to overload

Signals:

- dozens of task recipes in the README
- environment-specific procedures competing for space
- complex conditional branches

Fix:

- keep the top one to three common workflows
- move the rest into dedicated how-to docs

### Reference overload

Signals:

- exhaustive command, API, option, or environment-variable catalogs
- generated information copied into the README
- facts that will drift from source-of-truth docs

Fix:

- keep only the essentials
- link to generated or dedicated reference docs

### Explanation overload

Signals:

- long architectural rationale
- historical narrative
- design debates
- trade-off analysis interrupting setup or usage

Fix:

- summarize the context in a few paragraphs
- link to ADRs, design docs, or architecture explanation pages

## Practical rule

A README should help the reader answer these questions quickly:

1. What is this?
2. Should I use it?
3. How do I get it running or verify it works?
4. What are the most important commands or files?
5. Where do I go for deeper learning, task help, reference facts, or design context?

If the README tries to fully answer every follow-up question itself, it has crossed the boundary from README into documentation set.
