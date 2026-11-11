# Process work items with smart commits

> Source: https://support.atlassian.com/jira-software-cloud/docs/process-issues-with-smart-commits/
> © 2026 Atlassian

When you manage your space repositories in Bitbucket or GitHub, you can process your Jira Software work items using special commands, called Smart Commits, in your commit messages.

You can:

- Comment on work items
- Record time tracking information against work items
- Transition work items to any status defined in the software space workflow

A Smart Commit command must not span more than one line (you cannot use carriage returns in the command), but you can add multiple commands to the same line.

## Smart Commit commands

The basic syntax for a Smart Commit message is:

```
<ignored text> <ISSUE_KEY> <ignored text> #<COMMAND> <optional COMMAND_ARGUMENTS>
```

Any text between the work item key and the command is ignored.

There are three commands:

- `#comment`
- `#time`
- `#<transition_name>`

### Comment

|             |                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Syntax**  | `<ignored text> <ISSUE_KEY> <ignored text> #comment <comment_string>`                                                           |
| **Example** | `JRA-34 #comment corrected indent issue`                                                                                        |
| **Notes**   | The committer's email address must match exactly one Jira Software user with permission to comment on work items in that space. |

### Time

|             |                                                                                                                                                                                                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Syntax**  | `<ignored text> <ISSUE_KEY> <ignored text> #time <value>w <value>d <value>h <value>m <comment_string>`                                                                                                                                                                                |
| **Example** | `JRA-34 #time 1w 2d 4h 30m Total work logged`                                                                                                                                                                                                                                         |
| **Notes**   | Records 1 week, 2 days, 4 hours and 30 minutes against the work item and adds the comment in the Work Log tab. Values for `w`, `d`, `h`, `m` can be decimal numbers. The comment is added automatically without needing `#comment`. Time tracking must be enabled by your Jira admin. |

### Workflow transitions

|             |                                                                                                                                                                                                                                                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Syntax**  | `<ignored text> <ISSUE_KEY> <ignored text> #<transition_name> #comment <comment_string>`                                                                                                                                                                                                                                   |
| **Example** | `JRA-090 #close #comment Fixed this today`                                                                                                                                                                                                                                                                                 |
| **Notes**   | Executes the named workflow transition. The Smart Commit only considers the part of a transition name before the first space — so `#finish` matches `finish work`. Use hyphens to disambiguate: `#finish-work` vs `#finish-review`. When resolving with `#resolve`, you cannot set the Resolution field via Smart Commits. |

## Advanced examples

### Multiple commands on a single work item

```
JRA-123 #time 2d 5h #comment Task completed ahead of schedule #resolve
```

Logs 2 days and 5 hours, adds a comment, and resolves JRA-123.

### Multiple commands over multiple lines — gotcha

Each line must independently conform to Smart Commit syntax. This **does not work** as expected:

```
JRA-123 #comment Imagine a really long comment
mean really, long comment #time 2d 5h
```

The `#time` on the second line has no issue key, so it is ignored. Write it as:

```
JRA-123 #comment Imagine a really long comment mean really, long comment
JRA-123 #time 2d 5h
```

### Single command on multiple work items

```
JRA-123 JRA-234 JRA-345 #resolve
```

Resolves all three work items. Multiple keys must be separated by whitespace or commas.

### Multiple commands on multiple work items

```
JRA-123 JRA-234 JRA-345 #resolve #time 2d 5h #comment Task completed ahead of schedule
```

Logs time, adds a comment, and resolves all three work items.

## Notes

- Issue keys must use the default Jira format: two or more **uppercase** letters, a hyphen, and the issue number (e.g. `JRA-123`).
- The committer's email address must match **exactly one** Jira Software user. If it matches multiple users, or the user lacks permissions, the Smart Commit action fails (but the commit itself succeeds and still appears on the work item). Mismatched email addresses are the most common cause of Smart Commit failures.
- Rewriting history (e.g. `git push --force`, `git merge --squash`) can cause Smart Commit commands to be executed again, appearing duplicated.
- Do **not** add Smart Commit commands to PR titles. Merge commits pick up the PR title, which can cause unintended re-execution. Instead, manually edit the merge commit message.

## Setup

Smart Commits must be enabled in Jira Software, and your SCM tool must be linked:

| Tool             | Steps                                                              |
| ---------------- | ------------------------------------------------------------------ |
| Bitbucket Cloud  | Link Jira + Bitbucket accounts, then enable Smart Commits in Jira. |
| GitHub           | Link Jira + GitHub accounts, then enable Smart Commits in Jira.    |
| Fisheye/Crucible | Create an app link, then enable Smart Commits in Jira.             |
