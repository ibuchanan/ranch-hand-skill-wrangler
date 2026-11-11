---
name: git-commit
description: >
  Guides creating well-formed git commits — staging files, writing Conventional
  Commit messages, amending, squashing, and signing off. Use when the user asks
  how to commit changes, write or improve a commit message, stage files with
  git add, amend a commit, squash commits, sign off (DCO), or decide what
  belongs in a single commit. Do not use for branching, merging, or push/PR
  workflows.
---

# Git Commit

Use this skill to turn a set of local changes into one or more safe, traceable, machine-readable commits. Do **not** use it for branch strategy, merging, rebasing onto a remote, pushing, or PR workflows.

## Commit safety rules

- **Always inspect before staging or committing.** Use `git status`, `git diff`, and `git diff --staged`.
- **Stage one logical change at a time.** Split unrelated edits into separate commits.
- **Do not stage secrets, credentials, customer data, build output, or unrelated generated files.** If a secret entered history, remove it with a history-rewrite tool before pushing.
- **Ask before amending or rebasing anything already pushed.** These operations rewrite history.
- **Do not omit the Conventional Commit type.** Untyped commits are invisible to git-cliff release reasoning.

## Input constraints for examples

When adapting examples in this skill:

- Replace example paths only with repo-relative paths that appear in `git status`.
- Do not use absolute paths, parent-directory traversal, shell-expanded globs, or paths outside the repository.
- Choose a Conventional Commit type from the table below.
- Use a short lowercase scope such as `auth`, `api`, `docs`, or omit the scope when unclear.
- Use a Jira key such as `ABC-123` when the work is tracked; use `NONE` only for trivial work with no issue.
- Never include secrets, tokens, credentials, private customer data, or sensitive incident details in the subject, body, footer, or Jira Smart Commit comment.

## Core workflow

### 1. Understand what changed

```bash
git status
git diff
git diff --staged
```

### 2. Stage the right files

Prefer explicit staging for whole-file changes and patch staging for mixed files:

```bash
git add packages/example/src/index.ts
git add -p
git restore --staged packages/example/src/index.ts
```

Use `git add .` only after checking `git status` and `.gitignore`, and only when every untracked and modified file belongs in the same commit.

### 3. Choose the commit type

This repo uses git-cliff, so the type controls changelog grouping and version reasoning.

| Type                                   | SemVer impact | Use for                                          |
| -------------------------------------- | ------------- | ------------------------------------------------ |
| `feat`                                 | MINOR         | New feature                                      |
| `fix`                                  | PATCH         | Bug fix                                          |
| `BREAKING CHANGE` footer or `!` suffix | MAJOR         | Breaking API change                              |
| `docs`                                 | none          | Documentation only                               |
| `refactor`                             | none          | Code restructure, no behavior change             |
| `perf`                                 | none          | Performance improvement                          |
| `test`                                 | none          | Adding or fixing tests                           |
| `chore`                                | none          | Maintenance such as ignore rules or dependencies |
| `build`                                | none          | Build system changes                             |
| `ci`                                   | none          | CI configuration                                 |
| `revert`                               | none          | Reverts a previous commit                        |

### 4. Write the commit message

Use Conventional Commits with an optional scope:

```text
feat(auth): ABC-123 Add OAuth2 login flow
```

For a scoped breaking change, use either `!` in the header or a `BREAKING CHANGE` footer:

```text
fix(config)!: ABC-123 Remove deprecated legacy mode

BREAKING CHANGE: The legacy mode configuration key is no longer supported. Use compatibility mode instead.
```

For trivial work without a Jira issue, use `NONE`:

```text
docs(readme): NONE Fix spelling in setup guide
```

Subject line rules:

- Aim for 50 characters after the type prefix; treat 72 characters as the hard limit.
- Use imperative mood: “Add feature,” not “Added feature.” Test with “If applied, this commit will ...”.
- Capitalize the first word of the summary after the Jira key.
- Do not end the subject with a period.

Body rules:

- Separate the body from the subject with a blank line.
- Wrap body text at 72 characters.
- Explain what changed and why; avoid narrating obvious implementation details.

Footer examples:

```text
Closes #456
ABC-123 #comment Explain why empty parser input is now rejected
ABC-123 #time 1h
ABC-123 #resolve
```

Use `git commit --signoff` when a DCO sign-off is required; let Git append the author identity from local configuration. Jira Smart Commit comments are visible in Jira, so keep them concise and non-sensitive.

### 5. Create or adjust the commit

Create the commit after checking the staged diff:

```bash
git diff --staged
git commit -m "feat(auth): ABC-123 Add OAuth2 login flow"
```

For multi-line messages, run `git commit` and write the message in the configured editor.

Amend the last local-only commit:

```bash
git commit --amend
git commit --amend --no-edit
git commit --signoff -m "fix(parser): ABC-123 Reject empty input"
```

Squash local-only commits with interactive rebase when the user explicitly asks for a cleaner history. Ask first if any commit may already be shared.

## Pre-commit checklist

Before committing, verify:

- [ ] `git status` shows only intended staged and unstaged files.
- [ ] `git diff --staged` contains one logical change.
- [ ] The subject uses an allowed Conventional Commit type.
- [ ] The subject is imperative, under 72 characters, and has no final period.
- [ ] The message includes a Jira key or `NONE` when repo convention requires it.
- [ ] Breaking changes use `!` or a `BREAKING CHANGE` footer.
- [ ] No secrets, credentials, private data, generated artifacts, or unrelated files are staged.

## git-cliff preview

Preview unreleased changelog entries before or after committing:

```bash
git cliff --unreleased
git cliff --output CHANGELOG.md
```

## References

Load these only when the task needs deeper detail:

- `references/conventional-commits-v1.0.0.md` — full Conventional Commits rules, SemVer mapping, footer syntax, and revert format. Load for exact spec compliance or edge cases.
- `references/how-to-write-a-git-commit-message.md` — Chris Beams' seven rules with rationale. Load when the user wants to understand why the rules exist.
- `references/atlassian-git-standards.md` — Atlassian PI team standards for branch names, issue key prefixes, PR titles, and merge commits. Load for Atlassian-specific conventions beyond this workflow.
- `references/jira-smart-commits.md` — Jira Smart Commit syntax for comments, time logging, and transitions. Load when the user asks about Jira integration in commit messages.
- Git documentation: `git commit`, `git add -p`, and `git rebase -i`.
