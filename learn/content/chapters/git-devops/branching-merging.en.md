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

Creating a branch is not a copy of the project, and a merge does not always write a new commit. Miss that split and you will make a new folder for every feature, or you will expect an extra commit on every merge. An interviewer asks how a fast-forward differs from a three-way merge, and what the first parent means. Where you'll see this in a real job is when two people work on separate labels and then join those labels into one history. This chapter is that join.

## Definition

A branch is a movable label that sits on one commit id. `git switch -c feature/menu` writes a new ref and points HEAD at that ref. The files are not copied. A merge joins those labels into one history. Sometimes Git only slides the label forward. That is a fast-forward. Sometimes both sides have new commits, and Git writes a new merge commit from three trees.

A tiny example: `feature/menu` and `main` can stand on the same commit. Two project folders do not appear on disk. `.git/objects` shares the same objects.

## How it works

### Label, switch, and restore

`git branch feature/menu` creates the ref and does not switch you onto it. `git switch -c` does both. After that, new commits move that label forward, and `main` stays on the old commit. Two labels can stand on one commit. A slash is part of the name. Git can store refs as folders, but the slash is not extra magic. `main` is not a special object. A protected branch is a setting on the host, not a local object.

`git switch` works when the working tree is clean, or when the edits also apply on the other branch. If they would conflict, Git stops the switch. Commit first, or set the edits aside with `git stash`. A stash is a local stack. `git stash pop` brings them back, and a wrong pop can conflict on its own. Do not treat a stash as a backup.

`git checkout` still runs, but it used to both switch branches and restore files. A wrong argument overwrote a file. `git switch` changes the branch. `git restore --source=HEAD -- menu.txt` makes the file match the last commit. Without `--source`, restore writes from the index, so an uncommitted edit can disappear. Put the path after `--` so Git does not read it as a branch name.

### Fast-forward and `--no-ff`

A fast-forward happens when `main` is a direct ancestor of the feature. The feature has the commits that come after `main`, and `main` has no new commit of its own. Git moves the `main` pointer to the tip of the feature. No merge commit is written. The objects already exist. Only the ref changes. In the shape of history, the result matches a commit made straight on `main`.

`git merge --ff-only` allows only that case. If a fast-forward is not possible, the command fails and does not quietly write a merge commit. That is useful when you want a straight history. The default merge fast-forwards when it can, and does a three-way merge when both sides have commits. Do not say that every merge writes a merge commit.

`git merge --no-ff feature/menu` always writes a merge commit, even when a fast-forward is possible. The first parent is the old tip of the current branch. The second parent is the tip of the feature. Later, `git log --first-parent` shows only the `main` line, and the feature shows up as a boundary. The extra commit makes history a little longer. Both choices are valid. A team should keep one policy, so ff and no-ff do not mix. Editing the message changes the id, so do not reword it casually after the push.

### Three trees and two parents

A three-way merge uses three trees, not two latest files. The first is the merge base, the commit where the two lines were joined. The second is ours, the current branch. The third is theirs, the branch you are merging. Git takes the diff from the base to ours and the diff from the base to theirs, then combines them. Changes in different places both apply. Changes on the same lines make the command stop. Two latest files alone cannot tell who added a line and who removed it. The base is that missing information.

`git merge-base main feature/menu` prints the id. If more merges happened in between, the base is less direct. You do not need to prove the algorithm. You need to say that Git cannot combine safely without the base, and that a stop does not mean Git broke. It means both sides touched the same region. The conflict markers belong to later chapters.

When a fast-forward is not possible, the merge writes a new commit. Its tree is the combined result. The first parent is the current branch, and the second is the incoming branch. The working tree and the index move to that result when there is no conflict. You do not run a separate `git commit`. `--no-commit` joins the files and leaves the commit to you, so you can test first. The default strategy name is `ort`. It replaced the older recursive strategy. Remembering the name is optional. What matters is that Git joins the two diffs from the base.

Two parents matter for a later revert and for bisect. `git revert` on a merge commit asks for `-m 1`, which means undo with the first parent as the mainline. The wrong `-m` can turn history around. Merge the feature into `main`, so the first parent stays the release line. `git branch -d feature/menu` deletes only when Git believes the branch is merged. `-D` skips that check. The merge commit keeps the commits reachable, so removing the label does not remove the code. A remote delete is a different command: `git push origin --delete feature/menu`.

| | Fast-forward | `--no-ff` merge commit |
| --- | --- | --- |
| What it is | Sliding the label to the feature tip | A new commit with two parents |
| Syntax | `git merge` when `main` is behind, or `--ff-only` | `git merge --no-ff feature/menu` |
| When to use | When you want a straight history and no side commit | When the feature boundary should show in the log |
| Speed or memory | No new object, only a ref update | One extra small commit object |
| Common pitfall | Assuming every merge is a merge commit | Mixing ff and no-ff with no policy |

Pick a fast-forward for a straight personal history, and `--no-ff` when you want the feature boundary, because the first writes no new object and the second keeps the first-parent line clear.

## Example

In `~/demo`, `feature/menu` already has a commit and the working tree is clean. The text below is example output, not a live server.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

The text below is example output, not a live server.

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

`--ff-only` fails when the two branches hold different commits. The text below is example output, not a live server.

```bash ff-only.sh
git merge --ff-only feature/menu
```

The text below is example output, not a live server.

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
