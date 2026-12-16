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

History is not a notebook where only the last line matters. Git stores commits as a directed graph, and you always walk from now back into the past. Remembering only `git log --oneline` leaves the author and the committer, two dots and three dots, and the reflog half answered. Where you'll see this in a real job is when someone says old code vanished, and the first step is the reflog on that machine. This chapter is how you read that graph.

## Definition

Commit history is a directed graph. Each commit points at its parent commits, so a walk always goes from the present toward the past. `git log` walks that graph. On a linear line each commit has one parent. A merge commit has two parents, so the graph joins two lines at that node.

A tiny example: `HEAD~2` is the first parent of the first parent. `HEAD^2` exists only when the current commit is a merge, and it is the second parent. The two spellings look alike and do different work.

## How it works

### What is written inside a commit

`git cat-file -p HEAD` shows the commit as text. The first line is `tree`, then `parent` lines, then author and committer with name, email, and timestamp. The message comes after a blank line. That is the pretty view. On disk the object stays compressed. The first commit has no parent line. A third parent is possible, as in an octopus merge, but two parents are enough for ordinary work.

A useful message says why. The diff already shows what. The reason is what you forget later, so keep the subject short enough that `log` does not cut it. A ticket id can sit in the body when the team uses one. Do not put private customer data in the message. The message is part of the commit object, so a reword changes the id.

On most commits the author and the committer are the same person. When someone else records that object again, the author can stay the same and the committer becomes the new person. The author date and the committer date can differ too. `git log` shows the author date by default, which is why the order sometimes looks odd. `git log --pretty=fuller` shows both dates. The email comes from `user.name` and `user.email`. A wrong email is inside the object, so it stays until a rewrite. In a sample, use `dev@example.com`. `example.com` is a documentation domain.

### Log, show, and blame

`git log --oneline --graph --decorate -5` shows five commits in a short form. `--oneline` is one line. `--graph` draws the parent relation in ASCII. `--decorate` sticks HEAD, branch, and tag names on the commit. `-5` is a count, not a date. `git log -p` shows the full diff. `git log -- path` shows only commits that touched that path. `--follow` is a separate flag for a rename, or the old name can fall out of the list.

`git show HEAD` shows the message and the diff. `git show HEAD:path` reads the file from that commit's tree without changing the working tree. `git show --stat --oneline -1` first says which files were touched. `--name-only` is enough for a review checklist. These counts are Git's diff numbers, not a product metric. On a merge commit, `git show` can show a combined diff. `git show -m` shows a separate diff against each parent.

`git blame path` shows the last commit beside each line. It does not say who first thought of the idea. It only says which commit last touched the line. Blame can be incomplete across a move or a copy. `git log -S 'functionName'` is the pickaxe: commits where the count of that string changed. `-G` searches the patch with a regex. Keep this order: graph, then stat, then patch, then blame when you need one line.

### Range, tilde, and the reflog

`git diff A B` and `git diff A..B` are a straight patch from the tree of A to the tree of B. The journey between them does not matter. `git diff A...B` with three dots first finds `merge-base(A, B)`, the most recent commit that is an ancestor of both, then diffs from that base to B. A review diff is often this: the feature work, without showing the old history of the target again. `git merge-base A B` prints that base. One extra dot changes the meaning.

`HEAD~1` and `HEAD^1` are the first parent, so they match. Tilde walks the first-parent chain. `HEAD^2` is the second parent, and on a normal commit Git errors because that parent does not exist. `git log --first-parent` hides the small commits of a side branch and shows the release line. `git log A..B` is the commits reachable from B and not from A. That is a set, not a tree diff. Both commands show dots, and the work differs.

`git reflog` shows moves of HEAD: commit, switch, reset. `HEAD@{1}` is the previous position. After a wrong reset, `git switch -c rescue HEAD@{1}` creates a branch at that point. This diary is local. `git clone` does not copy the reflog. The other laptop will not have the same lines. Old entries expire, often after weeks or months, and then an unreachable commit can disappear in `gc`. Do not treat the number as a law.

`git reset --soft` moves only the branch pointer, and the index and files stay staged. The default mixed mode moves the pointer and the index to that commit and leaves the working tree. `--hard` makes all three match that commit. Work that was never committed can be overwritten by a hard reset, and the reflog does not save that unsaved edit. For an ordinary file undo, `git restore -- path` does not move the pointer.

| | Two dots `A..B` | Three dots `A...B` |
| --- | --- | --- |
| What it is | A straight patch from the tree of A to the tree of B | A patch from the merge base to B |
| Syntax | `git diff A..B` | `git diff A...B` |
| When to use | When you need the difference of two endpoints | When a review should show only one side |
| Speed or memory | Changes from both sides can land in one patch | Only the B side, so the patch stays smaller |
| Common pitfall | A review also shows the history of the target | Writing one dot too few and changing the meaning |

For a review, pick three dots, because they show the feature side and do not pull the old history of the target branch back into the patch.

## Example

`~/demo` is a local repo that has `main` and `feature/menu`. The hashes will differ in your repo. The text below is example output, not a live server.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

The text below is example output, not a live server.

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Three dots diff from the merge base to the feature. The text below is example output, not a live server.

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

The text below is example output, not a live server.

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
