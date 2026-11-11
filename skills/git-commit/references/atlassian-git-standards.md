# Git Standards — Product Integrations

> Source: https://hello.atlassian.net/wiki/spaces/PI/pages/130399535/Git+standards
> © Atlassian — internal reference

This page documents the required and recommended best practices for committing to Product Integrations projects.

## Team standards

### Name your main branch `main`, not `master`, when creating a new repository

See [Moving away from Master as the default name for Branches in Git](https://community.atlassian.com/t5/Bitbucket-articles/Moving-away-from-Master-as-the-default-name-for-Branches-in-Git/ba-p/1414060).

### Branch names must contain one issue key and a very brief description of the issue

Use a short prefix to specify the type of change:

- `feat` – add a new feature
- `fix` – fix a bug
- `security` or `vuln` — address a security vulnerability
- `refactor` – rewrite/restructure your code without changing any behavior
- `style` – changes that do not affect the meaning (whitespace, formatting, missing semi-colons, etc.)
- `test` – add missing tests or correct existing tests
- `docs` – changes that affect documentation only
- `build` – changes that affect build components like build tool, CI pipeline, dependencies, project version, etc.
- `chore` – miscellaneous changes e.g., modifying `.gitignore`

Examples:

```
feat/ABC-123-issue-mentions
fix/DEF-456-ff-iframes
```

If the branch addresses multiple issues, pick the most substantial one to use in the branch name, and link the issues together in Jira.

For trivial changes not worth tracking in an issue, use the prefix `fix/NONE`. These should only be tiny changes (e.g. a spelling mistake in a README, code style fixes) with no customer impact. If in doubt, create an issue.

```
fix/NONE-readme-spelling-mistake
```

### Commit messages must be prefixed with one or more issue keys

Examples:

```
ABC-123: add issue mentions table and routes
```

```
DEF-456: fix support for iframes in Firefox 60.x

Work around new no-frames-mismatch property enabled by default in
Firefox 60.0.1+ by trapping the error and prompting user to switch off
the feature.
```

```
ABC-123, DEF-456: add mentions table and routes

Add routes and table for issue mentions, and fix handling of
no-frames-mismatch property in Firefox.
```

Where practical, separate changes relating to different issues into different commits rather than adding multiple keys to the message.

For trivial changes not worth tracking in an issue, use the prefix `NONE`:

```
NONE: fix spelling mistake in CSS class
```

### Pull request titles must contain one or more issue keys

Examples:

```
ABC-123: add issue mentions table and routes
ABC-123, DEF-456: add mentions table and routes, fix support for iframes in Firefox 60.x
NONE: fix spelling mistake in CSS class
```

### Use the Bitbucket / Git default for merge commit messages

- Don't modify the commit message in Bitbucket's "Merge options" dialog
- Don't use the `-m` flag when merging locally

### Add screenshots, videos, or GIFs to the description of any pull request that modifies the UI

Except for extremely trivial changes (e.g. fixing a spelling mistake).

### If you make an unrelated change in a pull request, explain it in a comment

Unrelated changes in pull requests can be confusing for reviewers. If you delete unused code, make an opportunistic refactor, or upgrade a minor dependency, leave a comment explaining why rather than leaving reviewers to guess how it relates to the rest of the changes.

## Notes

- Adhering to these standards enables bilateral integration between Bitbucket Cloud, Jira Cloud, and Bitbucket Pipelines — making it easy to track what work went into each deployment, and navigate from a Jira issue to a related PR, commit, or branch, and back again.
- Enforcement is by peer review. When reviewing a pull request, check commit messages, branch names, and PR titles and leave a comment if they don't meet the standards.
- Enforcement is not currently automated (no pre-receive hooks in Bitbucket Cloud), though a pre-commit hook may be considered in the future.
- If you forget and have already pushed (or aren't comfortable rewriting Git history), it's not the end of the world. Just move on and try to remember next time.

## Optional best practices

- Follow the [seven rules of a great Git commit message](https://chris.beams.io/posts/git-commit/#seven-rules)
- Consider [interactive rebasing your feature branches](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History) before pushing (if not yet pushed) to clean up commit messages and split logical changes into separate commits
- Consider [rebasing your feature branches on top of `main`](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) instead of merging `main` into your branch, to simplify commit history
