---
title: "Branching and Merging"
slug: branching-merging
section: git-devops
description: "A branch is a movable label, a fast-forward only moves the label, and a three-way merge writes a new commit from three trees."
tags: ["git", "branch", "merge", "fast-forward"]
code: none
template: concept
---

## Why it matters

Creating a branch does not copy your project folder, and merging does not always create a new commit. Without that distinction, you end up expecting a separate directory per feature or an extra commit on every merge. Interviewers frequently ask how a fast-forward differs from a three-way merge and what the first parent represents. In production, two developers work on separate branch labels and then combine their work into a single history—this chapter explains how that join works.

## Definition

A branch is a movable label pointing to a single commit ID: running `git switch -c feature/menu` writes a new ref and points `HEAD` at it without copying any files. A merge joins two branch histories into one—either by sliding the label forward when no divergent commits exist (a *fast-forward*), or by creating a new merge commit from three trees when both sides have new commits (a *three-way merge*).

For example, `feature/menu` and `main` can point to the exact same commit while sharing the same `.git/objects` store, with no extra project folder created on disk.

## How it works

### Label, switch, and restore

`git branch feature/menu` creates the ref without switching you onto it, whereas `git switch -c` creates the ref and switches in one step. Subsequent commits advance `feature/menu` while `main` stays on the older commit. Multiple labels can point to the same commit, and a slash in `feature/menu` is simply part of the name (Git may store refs in nested folders, with no special magic). Even `main` is an ordinary ref—branch protection lives on the hosting platform, not inside `.git/objects`.

`git switch` succeeds when your working tree is clean or when your uncommitted edits apply cleanly on the target branch; otherwise, Git aborts to protect your work. Commit first or set edits aside with `git stash`, keeping in mind that `git stash` is a local stack where `git stash pop` can itself hit conflicts—never treat a stash as a long-term backup.

While `git checkout` still works, it historically mixed switching branches with restoring files, making it easy to overwrite a file by mistake. Modern Git separates them: `git switch` changes branches, and `git restore --source=HEAD -- menu.txt` resets a file to the last commit (without `--source`, `restore` reads from the index, which can discard unstaged edits; placing `--` before the path stops Git from treating it as a branch name).

### Fast-forward and `--no-ff`

A fast-forward occurs when `main` is a direct ancestor of the feature branch—meaning the feature has new commits and `main` has none. Git simply slides the `main` pointer forward to the feature tip without writing a merge commit because all objects already exist. In history, the result looks identical to committing directly on `main`.

Running `git merge --ff-only` enforces this behavior by failing if a fast-forward is impossible instead of silently creating a merge commit, which is ideal for keeping a linear history. By default, `git merge` fast-forwards when possible and falls back to a three-way merge when both branches have diverged—so never assume every merge produces a merge commit.

By contrast, `git merge --no-ff feature/menu` always writes a merge commit even when a fast-forward is possible. Its first parent is the previous tip of the current branch, and its second parent is the feature tip. Later, `git log --first-parent` shows just the `main` release line with each feature appearing as a clear boundary, at the cost of a slightly longer history. Both strategies are valid as long as your team picks one policy and sticks to it—and avoid rewording merge commits after pushing because changing the message changes the commit ID.

### Three trees and two parents

A three-way merge uses three trees rather than just two latest files: the *merge base* (where the two lines diverged), *ours* (the current branch), and *theirs* (the incoming branch). Git computes the diff from base to ours and from base to theirs, then combines them—changes in different regions both apply, while changes to the same lines pause for manual resolution. Comparing only the two latest files cannot tell who added a line versus who deleted it; the merge base supplies that missing context.

Running `git merge-base main feature/menu` prints that common ancestor ID (multiple prior merges can make the base less obvious, though the principle remains the same). When Git pauses on a conflict, nothing is broken—both sides simply edited the same region, which we resolve in the Merge Conflicts chapter.

When a fast-forward is impossible and no conflicts occur, Git writes a new merge commit whose tree is the combined result, with the current branch as its first parent and the incoming branch as its second. Both the working tree and index update automatically without needing a separate `git commit` (pass `--no-commit` if you want to test before committing). The default merge strategy is `ort`, which replaced the older `recursive` strategy.

Two parents matter later for `git revert` and `git bisect`. Reverting a merge commit requires `-m 1` to tell Git which parent is the mainline release line—picking the wrong `-m` reverses the intended direction, which is why you merge features into `main` so `main` stays the first parent. Finally, `git branch -d feature/menu` deletes the label only if Git sees it as merged, whereas `-D` forces deletion without checking; because the merge commit keeps the commits reachable, deleting the branch label does not delete the code. To delete the remote branch, run `git push origin --delete feature/menu`.

| | Fast-forward | `--no-ff` merge commit |
| --- | --- | --- |
| What it is | Sliding the label to the feature tip | A new commit with two parents |
| Syntax | `git merge` when `main` is behind, or `--ff-only` | `git merge --no-ff feature/menu` |
| When to use | When you want a straight history and no side commit | When the feature boundary should show in the log |
| Speed or memory | No new object, only a ref update | One extra small commit object |
| Common pitfall | Assuming every merge is a merge commit | Mixing ff and no-ff with no policy |

Pick a fast-forward for a straight personal history, and `--no-ff` when you want the feature boundary, because the first writes no new object and the second keeps the first-parent line clear.

## Example

In `~/demo`, `feature/menu` already has a commit and the working tree is clean.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

```output
Switched to branch 'main'
Merge made by the 'ort' strategy.
 menu.txt | 1 +
 1 file changed, 1 insertion(+)
*   e1f2a3b (HEAD -> main) Merge branch 'feature/menu'
|\
| * a1b2c3d (feature/menu) Add dal
|/
* c7d8e9f Start order service
```

`--ff-only` fails when the two branches hold different commits. 

```bash ff-only.sh
git merge --ff-only feature/menu
```

```output
fatal: Not possible to fast-forward, aborting.
```

The first output shows a new merge commit with two parents. The second output writes no commit. If a fast-forward is not possible, the command stops.

Try it yourself. Why does a fast-forward write no new commit, and what is the difference between `-d` and `-D`?

:::answer
A fast-forward only moves the `main` label to the feature tip. The objects already exist. `-d` deletes when the branch is merged. `-D` skips that check.
:::

## Common mistakes

- Treating a branch as a copy of the files. A new ref stores only a commit id.
- Calling every merge a merge commit. A fast-forward only moves a pointer.
- Mixing file restore and branch switch in `git checkout`. `switch` and `restore` are separate.
- Merging `main` into the feature and spoiling the first parent. The release line should be the first parent.
- Running `-D` with no merge. Without a ref, those commits can become unreachable quickly.

## Summary

- **Label.** A branch is a ref. `git switch -c` writes it and does not copy files.
- **Fast-forward.** When `main` is directly behind, Git only moves the label and writes no new commit.
- **`--ff-only`.** If a fast-forward is impossible, the command fails and does not write a quiet merge commit.
- **Three-way.** Base, ours, and theirs are three trees. The command stops on the same lines.
- **Parents.** The first parent is the current branch. `-d` removes a merged branch, and `-D` skips the check.

Next, Rebase shows how commits are replayed onto a new base, and why the new ids appear.

## Practice

1. How do a fast-forward and `--no-ff` show different history?

:::answer
A fast-forward moves the `main` pointer to the feature tip. No new commit object is written. `--no-ff` always writes a merge commit. The first parent is the old `main` tip and the second is the feature tip. `git log --first-parent` can show that boundary.
:::

2. Why does a three-way merge not compare only the two latest files?

:::answer
Two latest files cannot tell who added a line and who removed it. The merge base is the third tree, the commit where the two lines split. Git takes the diff from the base to each side and joins them. On the same region it stops and asks you.
:::

## Interview Q&A

:::qa
Why is a branch not a copy?
---
A branch is a ref, such as `refs/heads/feature/menu`, that stores only a commit id. `git switch -c` writes that ref and points HEAD at it. Files and objects stay shared, so two labels can stand on one commit. `main` is not a special object. It is a convention. A protected branch is a setting on the host, not a separate Git object type.
:::

:::qa
When does a fast-forward happen, and what does `--ff-only` stop?
---
A fast-forward happens when the current branch is a direct ancestor of the incoming branch. Git only moves the label to the tip. No merge commit is written. `--ff-only` allows only that case. If both sides have new commits, the command fails and does not quietly run a three-way merge. The default merge fast-forwards when it can, and otherwise joins the three trees.
:::

:::qa
Why does a three-way merge need three trees?
---
The first tree is the merge base, the second is the current branch, and the third is the incoming branch. Git takes the diff from the base to each side. Changes in different places both apply. Two latest files alone cannot tell an add from a delete. On the same lines the command stops. A stop does not mean Git broke. It means both sides touched the same region, and you supply the final text.
:::

:::qa
What do the two parents of a merge commit mean?
---
The first parent is the branch you were on, often `main`. The second parent is the branch that was merged. `git log --first-parent` shows only the first line. `git revert` on a merge commit asks for `-m 1` so the undo treats the first parent as the mainline. The wrong number can turn history around. Merge the feature into the release branch, not the other way. `-d` removes a merged label, and the merge commit keeps the code reachable.
:::
