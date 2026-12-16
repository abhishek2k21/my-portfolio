---
title: "Merge Conflicts"
slug: merge-conflicts
section: git-devops
description: "A conflict means Git refused to guess, the markers are three lines, and git add is what marks the path resolved."
tags: ["git", "conflict", "merge", "rebase"]
code: none
template: concept
---

## Why it matters

A conflict does not mean Git broke. It means both branches changed the same region in different ways, and Git will not choose the final text alone. If the markers stay in the commit, that text can reach production, because Git treats those characters as a valid file. Where you'll see this in a real job is when two people touch one file, and the review moves on only when the final text keeps the meaning of both changes. This chapter is that stop and the way forward.

## Definition

A conflict happens when Git cannot join two diffs without guessing. It leaves three markers in the file and keeps that path in three stages in the index. `<<<<<<<` starts the first side, `=======` is the middle, and `>>>>>>>` ends the second side. Those three lines must not remain in the final file. `git add` brings the resolved file back to a normal stage. Saving the file is not enough.

A tiny example: `main` has `rice` and `feature/menu` changed that same line to `dal`. Git shows both texts. You keep `rice`, `dal`, or both, remove the markers, then add.

## How it works

### Markers and the index stages

A block starts with `<<<<<<< HEAD` or a branch name. Then comes the text of the current side, then `=======`, then the other side, then `>>>>>>> feature/menu`. HEAD changes meaning with the operation, so read the label. One file can hold several blocks. Each block is resolved on its own. Editor buttons show current, incoming, and both. Read the code before the button, because the right answer can be a mix.

Leaving the markers in as comments is a common bug. `git diff --check` reports leftover markers. Run it before you commit. Git does not stop you from committing the markers. That commit is a valid object. Tests and your eyes catch the markers, not the commit command. The product rule says whether `rice` and `dal` both stay or one stays. Git only joins text.

During a conflict the index does not keep that path as one normal entry. Stage 1 is the base, stage 2 is ours, and stage 3 is theirs. `git ls-files -u` shows the unmerged entries. The file with markers in the working tree is there for you to read. Write the final text and `git add`. Git makes it a normal entry at stage 0 and drops the higher stages. That is what resolved means. `git show :1:menu.txt` is the base, `:2:` is ours, and `:3:` is theirs. The base tells you whether a line was added or deleted.

`git checkout --ours -- menu.txt` fills the working tree from stage 2. `--theirs` fills it from stage 3. You still need `git add` after that. This is fine when the whole file should be one side, such as a generated file. Source usually needs a mix, so do not throw the whole file away.

### Ours is direct in a merge and flipped in a rebase

After `git switch main`, you run `git merge feature/menu`. In that merge HEAD is `main`. The text above the middle marker is `main`, and the text below is the feature. `--ours` keeps `main`. `--theirs` keeps the feature. If you stand on the feature and merge `main`, ours becomes the feature, and the first parent does too. People often assume ours is always `main`. That is wrong. Ours is the current checkout, for this operation. Keep the team rule that the feature merges into `main`, so the conflict happens on `main`.

Run `git rebase origin/main` on the feature branch. Git checks out the onto branch internally and cherry-picks each of your commits. In a cherry-pick the current side is the one the patch is applied onto. So `--ours` is `origin/main` and `--theirs` is your commit. If you run `--ours` because you think it is your branch, you throw your work away. Read the labels. The `feature/menu` side is yours, even when the command calls it theirs. Open the source file, read both blocks, and write the final text.

### Continue, and conflicts that are not line edits

`git status` names the operation. If it says merging, use `git merge --continue` or `git commit`, once no unmerged path remains. The merge commit still has two parents. If it says rebasing, use `git rebase --continue`, which applies the next patch. The wrong continue fails. A bare `git commit` in the middle of a rebase can create an extra commit. If the resolution is to delete the file, use `git rm path`. A modify/delete conflict means one side changed the file and the other removed it. Status can say `deleted by us` or `deleted by them`. Us and them are the same ours and theirs.

A binary file has no lines, so no markers appear. Git leaves the whole file unmerged. You choose one side and add. In a rename/rename both sides gave different names. You choose the name. A directory conflict happens when one side made a folder and the other made a file of the same name. A mode change is a conflict too, because the executable bit lives in the tree entry. Resolution always means bringing the index back to stage 0. Do not decide there is no conflict only because `<<<<<<<` is missing.

After the resolution, run `git diff --check`, then a test or a careful read, then `git status`. No unmerged path should remain. `git merge --abort` or `git rebase --abort` returns the state from the start. Copy the resolved text first if it took work. Do not run two operations at once. A long branch that stays far from the base raises the chance that the same files change. A small difference is easier to resolve. One giant file invites conflicts.

| | Merge on `main` | Rebase onto `origin/main` |
| --- | --- | --- |
| What it is | One combine of two branches | A separate replay of each commit |
| Syntax | `git merge --continue` or `git commit` | `git rebase --continue` |
| When to use | Ours is `main`, theirs is the feature | Ours is the onto branch, theirs is your commit |
| Speed or memory | One stop, one combined tree | Each commit can stop on its own |
| Common pitfall | Assuming ours is always `main` | Throwing your work away with `--ours` |

In a source file, read the markers and write the final text, and pick `--ours` only when the whole file should be one side, because during a rebase ours is not your feature.

## Example

In `~/demo`, a merge on `main` is unfinished and `menu.txt` is unmerged. `UU` means both sides changed the file. The text below is example output, not a live server.

```bash see-conflict.sh
git status --short
git diff --check
```

The text below is example output, not a live server.

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

The markers are already gone. `add` writes stage 0. The text below is example output, not a live server.

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

The text below is example output, not a live server.

```output
[main 9f8e7d6] Merge branch 'feature/menu'
```

The first output shows an unmerged path and a leftover marker. The second appears when no unmerged path remains and the merge commit is written. During a rebase the continue command is different.

Try it yourself. Why does status stay unmerged after you save the file, and who is theirs during a rebase?

:::answer
Save changes the working tree. The index stages drop only when `git add` writes stage 0. During a rebase, theirs is your commit, because Git treats the onto branch as current and applies your patch.
:::

## Common mistakes

- Leaving the three marker lines in the commit. Git treats them as valid text.
- Continuing after only a save. Without `git add` the path stays unmerged.
- Assuming ours is always `main`. During a rebase, ours is the onto branch.
- Replacing a whole source file with `--ours` when the answer is a mix of both sides.
- Deciding there is no conflict because `<<<<<<<` is missing. Delete, rename, and binary files are unmerged too.

## Summary

- **Markers.** `<<<<<<<`, `=======`, and `>>>>>>>` must not remain in the final file.
- **Stages.** Stage 1 is the base, 2 is ours, 3 is theirs. `git add` writes stage 0 and drops them.
- **Merge.** On a merge into `main`, ours is `main` and theirs is the feature.
- **Rebase.** Ours is the onto branch and theirs is your commit. Read the labels.
- **Check.** `git diff --check` shows markers. Abort returns the tip from the start.

Next, Pull Requests shows review on the host, checks, and the three merge styles.

## Practice

1. What does `git add` change in a conflict that saving the file does not?

:::answer
Save writes the file in the working tree. The index can still hold stages 1, 2, and 3, so status stays unmerged. `git add` makes the final text a normal entry at stage 0 and drops those stages. Continue runs only when no unmerged path remains.
:::

2. Why does a modify/delete conflict show no markers?

:::answer
One side changed the file and the other removed the name. There is no overlap of lines, only a conflict of the path. Status says `deleted by us` or `deleted by them`. Keep the work with `git add`, or remove it with `git rm`. A binary file has no markers either, because Git cannot split it into lines.
:::

## Interview Q&A

:::qa
What does a conflict mean, and which markers are they?
---
A conflict means both sides changed the same region in different ways, and Git will not guess the final text. `<<<<<<<` starts the first side, `=======` is the middle, and `>>>>>>>` ends the second side. Remove those three lines before you commit. `git diff --check` reports leftover markers. Git will still create a commit that contains the markers, so the check is yours.
:::

:::qa
What do the three index stages hold?
---
Stage 1 is the merge base, stage 2 is ours, and stage 3 is theirs. `git ls-files -u` shows them. `git show :1:menu.txt` shows the base. The file with markers in the working tree is there for you to read. `git add` writes the final bytes at stage 0 and drops the higher stages. Without add, Git still treats the path as unmerged, even after you saved the file.
:::

:::qa
Why do ours and theirs flip between a merge and a rebase?
---
If you run `git merge feature/menu` on `main`, ours is `main` and theirs is the feature. During a rebase Git first checks out the onto branch and cherry-picks your commit. The current side is the onto branch, so `--ours` is `origin/main` and `--theirs` is your commit. If you check out ours because you think it is your line, you throw your work away. Read the labels, and write the mix yourself in the source file.
:::

:::qa
How can a conflict happen with no line markers?
---
In a modify/delete, one side changed the file and the other removed it. In a rename/rename, both sides chose different names. A binary file has no lines, so no markers are written. A directory conflict happens when one name is a file and the other is a folder. The unmerged list in status is the truth. Resolution brings the index back to stage 0 with `git add` or `git rm`, then the right continue.
:::
