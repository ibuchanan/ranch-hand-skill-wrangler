---
name: to-ui-spec
description: Guides UI/UX specification using Atlassian Design System principles before any code is written. Use this skill when a user wants to build a new Forge app UI or feature.
---

# UI/UX Specification for Atlassian Apps

Grill the user on the UI/UX specification of an Atlassian feature using Jesse
James Garrett’s planes and Alan Cooper’s Goal-Directed Design.

## Workflow

Do NOT write any React or Atlaskit code yet. Focus exclusively on the
**Structure, Skeleton, and Scope** planes.

## Response Contract

When responding with this skill, use these stable terms in the relevant fields:

- `recommended_actions`: include **Fact Discovery**, **One Decision at a Time**,
  the 4 states (**Ideal**, **Empty**, **Loading**, **Error**), and `UI_SPEC.md`
  when they are relevant to the user's request. Include **Atlassian Design
  System** in `recommended_actions` when the user asks about Atlassian design
  principles, components, tokens, or patterns.
- `guardrails`: include **Implementation Gate** when the user asks for code
  before the spec is approved, **ADS Tokens** and `@atlaskit/tokens` when
  Atlassian Design System alignment matters, and **State Completeness** when
  component states are in scope.
- `references`: include `references/about-atlassian-design-system.md` when ADS
  principles, tokens, components, or patterns are requested. Include
  `UI_SPEC.md` when the answer routes toward specification work.

### Phase 1: Relentless Grilling

Interview the user to sharpen the design. Walk down each branch of the design
tree, resolving dependencies one-by-one.

1. **Fact Discovery:** If a fact can be found by exploring the codebase
   (e.g., existing components, APIs), look it up rather than asking. This is
   also the skill's **Fact First** rule.
2. **One Decision at a Time:** Ask questions one at a time. Provide a
   recommended answer for each. Wait for feedback before continuing.

**Key Questions to Resolve:**

- **Posture:** Is this **Sovereign** (deep work), **Transient** (quick
  triage), or **Auxiliary** (sidebar)?
- **Mental Model:** What is the primary user goal (e.g., "Feel confident the
  deploy won't fail") versus the tactical task?
- **Placement:** Where in the Atlassian lifecycle (Issue Glance, Project Tab,
  Modal, JSM Portal) does this live?
- **Hierarchy:** What is the "Hero" value? What can be progressively disclosed?
- **Flow & Excise:** How do we achieve the goal in the fewest clicks? How do
  we avoid modal fatigue?
- **The 4 States:** Define **Ideal**, **Empty**, **Loading**, and **Error**
  states.
- **Edge Cases:** Handle 200+ characters, 50+ tags, or tiny viewports.

### Phase 2: UI_SPEC.md Synthesis

Once all decisions are resolved, synthesize them into a `UI_SPEC.md` file using
this template:

```markdown
# UI Specification: [Feature Name]

## 1. Strategy & Scope

- **User Goal:** [Ultimate outcome]
- **Posture:** [Sovereign | Transient | Auxiliary]
- **Placement:** [Location in Jira/Confluence/etc.]

## 2. Structure & Skeleton

- **Hero Element:** [Primary data point]
- **Hierarchy:** [Layout breakdown]
- **Interaction Flow:** [Step-by-step description]

## 3. The State Matrix

- **Ideal:** [Populated state]
- **Empty:** [First-use / no-data guidance]
- **Loading:** [Skeleton / Spinner logic]
- **Error:** [Failure handling for bridge/permissions]

## 4. Edge Cases

- [Truncation, density, etc.]
```

### Phase 3: Implementation Gating

**Implementation Gate:** Do NOT write any React or Atlaskit code and do NOT
begin generating Surface plane code (React/ADS) until the user explicitly
approves the `UI_SPEC.md`.

## Guardrails

- **UI Kit First:** Only suggest Custom UI if UI Kit cannot achieve the goal.
- **ADS Tokens:** Mandatory use of `@atlaskit/tokens` for colors, spacing, and
  typography.
- **State Completeness:** No component is specified until all 4 states are
  defined.
- **Fact Discovery / Fact First:** Explore the codebase for existing patterns
  before proposing new ones.
- **Implementation Gate:** Do NOT write any React or Atlaskit code until the
  user explicitly approves `UI_SPEC.md`.

## Reference Load Triggers

Load these only when the task needs deeper ADS grounding:

- `references/about-atlassian-design-system.md` — Load when you need to
  explain the parts of ADS (tokens, components, patterns) or align the design
  with Atlassian's core design principles.
