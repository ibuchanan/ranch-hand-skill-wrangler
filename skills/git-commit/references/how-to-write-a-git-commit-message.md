# How to Write a Git Commit Message

> Source: https://chris.beams.io/posts/git-commit/
> Author: Chris Beams (cbeams), 31 Aug 2014

Commit messages matter. A well-crafted Git commit message is the best way to communicate *context* about a change to fellow developers (and to your future self). A diff tells you *what* changed, but only the commit message can properly tell you *why*.

## The Seven Rules of a Great Git Commit Message

1. Separate subject from body with a blank line
2. Limit the subject line to 50 characters
3. Capitalize the subject line
4. Do not end the subject line with a period
5. Use the imperative mood in the subject line
6. Wrap the body at 72 characters
7. Use the body to explain *what* and *why* vs. *how*

### Template

```
Summarize changes in around 50 characters or less

More detailed explanatory text, if necessary. Wrap it to about 72
characters or so. In some contexts, the first line is treated as the
subject of the commit and the rest of the text as the body. The
blank line separating the summary from the body is critical (unless
you omit the body entirely); various tools like `log`, `shortlog`
and `rebase` can get confused if you run the two together.

Explain the problem that this commit is solving. Focus on why you
are making this change as opposed to how (the code explains that).
Are there side effects or other unintuitive consequences of this
change? Here's the place to explain them.

Further paragraphs come after blank lines.

 - Bullet points are okay, too

 - Typically a hyphen or asterisk is used for the bullet, preceded
   by a single space, with blank lines in between, but conventions
   vary here

If you use an issue tracker, put references to them at the bottom,
like this:

Resolves: #123
See also: #456, #789
```

---

### 1. Separate subject from body with a blank line

Not every commit requires both a subject and a body. A single line is fine when the change is simple:

```
Fix typo in introduction to user guide
```

When a commit merits explanation, write a body. The blank line separating subject from body is critical — tools like `log`, `shortlog`, and `rebase` can get confused without it.

### 2. Limit the subject line to 50 characters

50 characters is a rule of thumb, not a hard limit. It keeps subject lines readable and forces you to think about the most concise way to explain what's going on. Consider 72 characters the hard limit — GitHub truncates beyond that with an ellipsis.

> Tip: If you're having a hard time summarizing, you might be committing too many changes at once. Strive for atomic commits.

### 3. Capitalize the subject line

Begin all subject lines with a capital letter.

- ✅ `Accelerate to 88 miles per hour`
- ❌ `accelerate to 88 miles per hour`

### 4. Do not end the subject line with a period

Trailing punctuation is unnecessary. Space is precious at 50 characters.

- ✅ `Open the pod bay doors`
- ❌ `Open the pod bay doors.`

### 5. Use the imperative mood in the subject line

Imperative mood means "written as if giving a command or instruction." Git itself uses the imperative whenever it creates a commit on your behalf (`Merge branch 'myfeature'`, `Revert "Add the thing with the stuff"`).

**Test:** a properly formed subject line should complete the sentence: *"If applied, this commit will ___"*

- ✅ If applied, this commit will *refactor subsystem X for readability*
- ✅ If applied, this commit will *remove deprecated methods*
- ❌ If applied, this commit will *~~fixed bug with Y~~*
- ❌ If applied, this commit will *~~changing behavior of X~~*

> Use of the imperative is important only in the subject line. You can relax this restriction in the body.

### 6. Wrap the body at 72 characters

Git never wraps text automatically. Wrap manually at 72 characters so Git has room to indent text while keeping everything under 80 characters overall.

### 7. Use the body to explain what and why vs. how

Focus on making clear *why* you made the change — the way things worked before, what was wrong with that, and why you solved it the way you did. The code explains *how*; the commit message explains *why*.

## Why commit messages matter

- `git blame`, `revert`, `rebase`, `log`, `shortlog` all become more useful
- Reviewing others' commits and PRs becomes more efficient
- Understanding why something changed months or years ago becomes possible
- A project's long-term maintainability depends on a well-kept log

## Tips

- **Use the command line**, not your IDE, for committing — Git's full power is on the CLI
- Configure your editor for Git: `git config --global core.editor vim` (or your preferred editor)
- Read [Pro Git](https://git-scm.com/book/en/v2) — available free online
