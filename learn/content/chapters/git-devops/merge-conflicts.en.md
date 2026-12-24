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

A conflict does not mean Git broke—it means both branches edited the same region differently, and Git refuses to guess the final text. If you commit leftover conflict markers, Git treats them as ordinary text and ships them straight to production. In production, two developers edit the same file and code review only moves forward once the resolved file preserves the intent of both changes—this chapter explains how that pause and resolution work.

## Definition

A *merge conflict* occurs when Git cannot combine two diffs automatically without guessing, leaving three marker lines in the working file and three temporary stages in the index. `<<<<<<<` begins the current side, `=======` separates the two versions, and `>>>>>>>` ends the incoming side; you must edit the file to remove all markers and run `git add` (saving alone is not enough) to mark the path resolved.

For example, if `main` has `rice` and `feature/menu` changed that line to `dal`, Git shows both in the file so you can choose `rice`, `dal`, or both, remove the markers, and run `git add`.

## How it works

### Markers and the index stages

Each conflict block starts with `<<<<<<< HEAD` (or a branch label), followed by the current side's lines, `=======`, the other side's lines, and `>>>>>>> feature/menu`. Because `HEAD` changes depending on whether you are merging or rebasing, always read the labels carefully. A single file can have multiple conflict blocks, and while editor buttons offer "Accept Current", "Incoming", or "Both", read the code first because the right answer is often a manual blend.

Leaving markers behind as comments is a common mistake. Git will happily commit a file full of `<<<<<<<` lines because they are valid bytes—run `git diff --check` before committing to catch any leftover markers.

During a conflict, the index holds three stages instead of one normal entry: stage `1` is the common base, stage `2` is *ours*, and stage `3` is *theirs* (visible via `git ls-files -u` or `git show :1:menu.txt`, `:2:`, `:3:`). Once you write the final text and run `git add`, Git collapses those three stages back into a normal stage `0` entry—that is what marks the path resolved. `git checkout --ours -- menu.txt` or `--theirs` pulls stage `2` or `3` into your working tree (useful for generated files), though you still need `git add` afterward and should avoid blindly overwriting source files.

### Ours is direct in a merge and flipped in a rebase

When you run `git switch main` followed by `git merge feature/menu`, `HEAD` is `main`: the top block is `main` (`--ours`) and the bottom block is the feature (`--theirs`). Never assume `--ours` always means `main`—if you stand on the feature branch and merge `main`, then `--ours` becomes the feature. Always merge features into `main` so `main` remains `--ours` and the first parent.

During `git rebase origin/main` from your feature branch, those roles flip. Git internally checks out `origin/main` and cherry-picks each of your feature commits onto it, making `origin/main` `--ours` and your own commit `--theirs`. Running `--ours` thinking it means your feature branch will throw away your work—always read the labels and edit the file directly.

### Continue, and conflicts that are not line edits

`git status` tells you which operation is paused: if merging, finish with `git merge --continue` (or `git commit`) once no unmerged paths remain; if rebasing, run `git rebase --continue` to apply the next commit (never run a bare `git commit` mid-rebase). To delete a conflicted file, use `git rm path`.

Not every conflict produces `<<<<<<<` markers. A *modify/delete* conflict (one side edited a file, the other deleted it) shows `deleted by us` or `deleted by them`; binary files have no line markers and must be chosen whole; and rename/rename, file/directory, or executable-mode conflicts all leave the index unmerged until you resolve them back to stage `0`.

After resolving, run `git diff --check`, run your tests, and confirm `git status` shows no unmerged paths. Use `git merge --abort` or `git rebase --abort` to return to the pre-operation state (back up any complex manual edits first), and keep branches short-lived to minimize overlapping edits.

| | Merge on `main` | Rebase onto `origin/main` |
| --- | --- | --- |
| What it is | One combine of two branches | A separate replay of each commit |
| Syntax | `git merge --continue` or `git commit` | `git rebase --continue` |
| When to use | Ours is `main`, theirs is the feature | Ours is the onto branch, theirs is your commit |
| Speed or memory | One stop, one combined tree | Each commit can stop on its own |
| Common pitfall | Assuming ours is always `main` | Throwing your work away with `--ours` |

In a source file, read the markers and write the final text, and pick `--ours` only when the whole file should be one side, because during a rebase ours is not your feature.

## Example

In `~/demo`, a merge on `main` is unfinished and `menu.txt` is unmerged. `UU` means both sides changed the file.

```bash see-conflict.sh
git status --short
git diff --check
```

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

The markers are already gone. `add` writes stage 0. 

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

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
