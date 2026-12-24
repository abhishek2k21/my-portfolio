---
title: "Commits and History"
slug: commits-history
section: git-devops
description: "How to read the commit graph, what two dots and three dots change in a diff, and why the reflog stays local."
tags: ["git", "log", "diff", "reflog"]
code: none
template: concept
---

## Why it matters

Git history is not a plain notebook where only the last line matters—it is a directed graph of commits that you always traverse from the present backward into the past. Knowing only `git log --oneline` leaves you stuck when asked about author versus committer, two dots versus three dots, or why the reflog matters. In production, when someone says old code vanished, the very first place you check is the local reflog on that machine. This chapter teaches you how to read that graph.

## Definition

Commit history is a directed acyclic graph where each commit points backward to its parent commits, so `git log` always walks from the present toward the past. On a linear branch each commit has one parent, whereas a merge commit has two parents where two lines of development join.

For example, `HEAD~2` walks back two first-parent steps, while `HEAD^2` exists only on a merge commit and points to its second parent—similar spellings that do very different things.

## How it works

### What is written inside a commit

`git cat-file -p HEAD` prints the raw commit text: a `tree` pointer, `parent` lines, author and committer lines (name, email, and timestamp), a blank line, and the commit message. On disk this object is compressed. The root commit has no `parent` line, and while octopus merges can have three or more parents, everyday work uses one or two.

Write messages that explain *why* a change happened—the diff already shows *what* changed, and *why* is what you forget months later. Keep the subject line short so `git log` doesn't truncate it, reference a ticket ID in the body if your team uses them, and never put private customer data in commit messages. Because the message is part of the commit hash, rewording it creates a new commit ID.

Usually the author and committer are the same person, but when someone replays or cherry-picks a commit, the original author stays while the committer becomes the person recording the new object—and their timestamps can differ too. `git log` displays the author date by default (which can make replayed history look out of order), while `git log --pretty=fuller` reveals both dates. Author email comes from `user.name` and `user.email` (here `dev@example.com`), and fixing a wrong email requires rewriting history.

### Log, show, and blame

`git log --oneline --graph --decorate -5` gives a compact view of the last five commits, drawing parent links in ASCII (`--graph`) and attaching `HEAD`, branch, and tag labels (`--decorate`). Use `git log -p` for full diffs, `git log -- path` to filter to one file, and add `--follow` so renames do not hide older history.

`git show HEAD` displays the commit message and diff, while `git show HEAD:path` reads a file straight from that commit's tree without touching your working directory. For quick review summaries, `git show --stat --oneline -1` lists modified files and `--name-only` prints just the paths; on merge commits, pass `-m` to see separate diffs against each parent.

`git blame path` annotates each line with the commit that last touched it (not necessarily who first invented the idea, and moves or copies can obscure history). To search history for when a string's count changed, use the pickaxe `git log -S 'functionName'`, or `-G` for a regex match across patches. A clean debugging sequence is graph first, then stat, then patch, and finally blame for a single line.

### Range, tilde, and the reflog

`git diff A B` and `git diff A..B` both compute a direct diff between the final tree of `A` and the final tree of `B`, ignoring how they diverged. By contrast, `git diff A...B` (three dots) first finds `merge-base(A, B)`—the most recent common ancestor—and diffs from that base to `B`. Pull request reviews rely on three-dot diffs so you see only the feature's changes without pulling in unrelated updates from `main`; `git merge-base A B` prints that ancestor ID.

`HEAD~1` and `HEAD^1` both mean the first parent, since tilde walks the first-parent chain, whereas `HEAD^2` asks for the second parent and errors on non-merge commits. Similarly, `git log --first-parent` hides side-branch commits to show only the main release line, while `git log A..B` lists commits reachable from `B` but not `A`—a commit set rather than a tree diff.

`git reflog` is your local diary of every `HEAD` movement (`commit`, `switch`, `reset`). After an accidental reset, `git switch -c rescue HEAD@{1}` recovers the previous position—but remember that the reflog is strictly local to that machine (`git clone` never copies it) and old entries eventually expire before `git gc` cleans up unreachable commits.

Finally, `git reset --soft` moves only the branch pointer while keeping the index and working tree staged; default `--mixed` moves the pointer and resets the index while leaving your files intact; and `--hard` resets all three, overwriting any uncommitted work that even the reflog cannot restore. For a simple file undo without moving the branch pointer, use `git restore -- path`.

| | Two dots `A..B` | Three dots `A...B` |
| --- | --- | --- |
| What it is | A straight patch from the tree of A to the tree of B | A patch from the merge base to B |
| Syntax | `git diff A..B` | `git diff A...B` |
| When to use | When you need the difference of two endpoints | When a review should show only one side |
| Speed or memory | Changes from both sides can land in one patch | Only the B side, so the patch stays smaller |
| Common pitfall | A review also shows the history of the target | Writing one dot too few and changing the meaning |

For a review, pick three dots, because they show the feature side and do not pull the old history of the target branch back into the patch.

## Example

`~/demo` is a local repo that has `main` and `feature/menu`. The hashes will differ in your repo.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Three dots diff from the merge base to the feature. 

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

```output
c7d8e9f0123456789abcdef0123456789abcdef01
diff --git a/menu.txt b/menu.txt
index 1111111..2222222 100644
--- a/menu.txt
+++ b/menu.txt
@@ -1 +1,2 @@
 rice
+dal
```

The graph shows parent lines. The stat reports one file and one insertion. The three-dot diff shows only the `dal` line, not the old history of `main`.

Try it yourself. When are `HEAD~1` and `HEAD^2` the same, and why is the reflog missing on another laptop?

:::answer
`HEAD~1` and `HEAD^1` are the first parent, so they match. `HEAD^2` is the second parent, so it is not the same. The reflog is the diary of that machine. `git clone` does not copy it.
:::

## Common mistakes

- Treating `git log A..B` as `git diff A..B`. Log selects commits, and diff compares trees.
- Reading three dots as two dots. The extra dot compares from the merge base.
- Treating the author date as the committer date. A replay can split them.
- Assuming the reflog exists on the remote. It exists only on the machine that moved HEAD.
- A `git reset --hard` can also drop an uncommitted edit, and the reflog does not save it.

## Summary

- **Graph.** Each commit points at parents, and `git log` walks from the present toward the past.
- **Fields.** Tree, parents, author, committer, and message are part of the id, so an email needs a rewrite.
- **Log.** `--graph` shows the relation, `--stat` shows files, and blame only reports the last touch.
- **Dots.** Two dots compare endpoints. Three dots go from the merge base to one side.
- **Reflog.** It is a local diary. `--soft` moves the pointer, and `--hard` can also overwrite uncommitted work.

Next, Branching and Merging shows the branch label, a fast-forward, and a three-way merge.

## Practice

1. What is the difference between `git diff main feature/menu` and `git diff main...feature/menu`?

:::answer
Two dots, or a diff with no dots, is a straight patch from the tree of `main` to the tree of the feature. Three dots first find the merge base and then diff from that base to the feature. A review wants three dots because the old history of the target does not enter the patch.
:::

2. After a wrong `git reset`, where does the old commit come from?

:::answer
`git reflog` shows the previous position of HEAD as `HEAD@{1}`. `git switch -c rescue HEAD@{1}` creates a branch at that point. This exists only on that machine. An edit that was never committed, and that `--hard` removed, is not in the reflog.
:::

## Interview Q&A

:::qa
Why can the author and the committer differ?
---
The author is the person who wrote the change, and the committer is the person who recorded the commit object. When you commit it yourself, they match. When someone else records that change again, the author can stay the same and the committer becomes the new person. There are two dates as well. `git log` shows the author date by default, and `--pretty=fuller` shows both.
:::

:::qa
What is the difference between `HEAD~2` and `HEAD^2`?
---
Tilde walks the first-parent chain, so `HEAD~2` is the first parent of the first parent. `HEAD^1` is also the first parent, so `HEAD~1` and `HEAD^1` match. `HEAD^2` is the second parent, and it exists only when the commit is a merge. On a normal commit Git errors because that second parent does not exist. `git log --first-parent` shows only the first-parent line.
:::

:::qa
Why is the reflog not on the remote?
---
The reflog is the diary of the machine where HEAD moved: a commit, a switch, or a reset. `HEAD@{1}` is the previous position. `git clone` does not copy this diary, so the other laptop does not have the same lines. Old entries expire, and then an unreachable commit can disappear in `gc`. Rewriting published history is expensive because recovery exists only on the machine that moved HEAD.
:::

:::qa
What do the three modes of `git reset` do?
---
`--soft` moves only the branch pointer. The index and the working tree stay as they are, so the changes remain staged. Mixed, which is the default, moves the pointer and the index to that commit and leaves the files. `--hard` makes all three match that commit. Work that was never committed can be removed by a hard reset. To bring a file back, `git restore` does not move the pointer.
:::
