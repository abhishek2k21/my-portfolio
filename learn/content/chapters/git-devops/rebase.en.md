---
title: "Rebase"
slug: rebase
section: git-devops
description: "Rebase replays commits onto a new base, so the id changes, and a force push on a shared branch can drop someone else's work."
tags: ["git", "rebase", "history", "force-with-lease"]
code: none
template: concept
---

## Why it matters

When `main` moves ahead after you branched off an older tip, your feature is still being tested against an outdated base. Rebasing replays your commits onto the latest tip—producing the same final files as a merge, but in a straight line with brand-new commit IDs. In production, rebasing and force-pushing a branch someone else already pulled can wipe their commits off that branch—this chapter explains how replay works and when to avoid it.

## Definition

*Rebasing* means picking up your branch's unique commits and replaying them one by one onto a new base. `git rebase origin/main` finds commits on your current branch not reachable from `origin/main`, applies each patch in order onto the new tip, and writes a new commit object at each step because the parent changed (the old IDs remain in `.git/objects` as long as a ref or reflog holds them).

For example, if your feature has two commits and `main` gained one, rebasing places those two changes in a straight line atop `main` with new IDs and no merge commit.

## How it works

### Why a replay changes the id

Because a commit ID hashes the tree, parents, author, committer, and message, changing the parent during a rebase guarantees a new commit ID even when the diff looks identical (and the tree changes too if the base touched nearby lines). Unlike a fast-forward that slides a label, rebase writes new objects: the original author stays, while you become the committer with a new timestamp, which is why log dates can look out of order.

Always run `git fetch origin` before rebasing—otherwise `origin/main` is stale and you replay onto an old base. Fetching updates the remote-tracking ref without moving local `main`; developers often rebase their feature onto `origin/main` and later fast-forward `main` (`git pull --rebase` fetches and rebases in one step). Once rebased, `HEAD` drops the old IDs, though `git reflog` still remembers them.

### Only your history, and the interactive list

Unlike a merge that preserves published history with a two-parent commit, rebase rewrites history into a straight line as if your feature started from the latest `main`. That clean line is easy to review and ensures you test against current code, though it hides which commits were reviewed together unless your PR tracks them.

The golden rule is simple: only rewrite history that nobody else has pulled. Rebasing and force-pushing a shared branch drops teammates' commits from that ref—if another developer branched off yours, coordinate first or use a merge.

`git rebase -i origin/main` opens an interactive todo list: `pick` keeps a commit, `reword` edits its message, `squash` folds it into the previous commit keeping the message, `fixup` folds it while discarding the message, `drop` deletes it, and `edit` pauses mid-replay. Every action generates new commit IDs—great for tidying local commits before pushing, never on a shared branch. If paused, never run a bare `git commit` without `--continue` or delete `.git/rebase-*` by hand; use `git rebase --abort`.

### Lease, continue, and abort

Because a rebase replaces old commits with new IDs, your branch is no longer a descendant of the remote tip, so a plain `git push` is rejected. `--force` overwrites the remote branch unconditionally and can wipe someone else's push, whereas `--force-with-lease` pushes only if the remote tip still matches what you last fetched. Still, lease isn't magic: running `git fetch` and immediately force-pushing with lease without checking what you fetched will still overwrite their work. Never force-push `main`, `master`, or release branches—and remember tags stay on old IDs and signed commits must be re-signed.

When a rebase hits a conflict, Git checks out the onto branch first and cherry-picks your commits onto it, meaning `--ours` is the onto branch (`origin/main`) and `--theirs` is your replayed commit. Fix the markers, test, `git add`, and run `git rebase --continue` (only use `--skip` after inspecting the patch so you don't drop needed lines, or `--abort` to restore the pre-rebase tip). Think of cherry-pick as copying one commit, rebase as a series of cherry-picks, and revert as an inverse patch—all three create new IDs rather than mutating old objects.

| | Merge | Rebase |
| --- | --- | --- |
| What it is | A new commit, two parents, old ids unchanged | A replay of unique commits, new ids |
| Syntax | `git merge feature/menu` | `git rebase origin/main` |
| When to use | Shared history that other people already use | Only your local commits, before the push |
| Speed or memory | One extra commit, old objects unchanged | A new object per replay, old ones kept while a ref holds them |
| Common pitfall | A long graph where the feature boundary is hard to see | `--force` on a shared branch drops someone else's work |

Pick rebase only for your own unpushed commits, and merge on a shared branch, because rebase writes new ids and other people stay stuck on the old ones.

## Example

In `~/demo`, fetch first, then rebase the personal branch `feature/menu`. Do not run this on `main`.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

Lease fails when the remote changed after the last fetch. 

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

```output
To origin
 + a1b2c3d...b2c3d4e feature/menu -> feature/menu (forced update)
```

The first output appears when the patches apply cleanly. The second writes the remote label to the new id. The `+` shows a forced update. This is for a personal branch.

Try it yourself. Why does rebase change the id, and when is lease still unsafe right after a fetch?

:::answer
The id is built from the parents, and the new base changes the parent. Lease checks the expected id. If the fetch already updated that expected id and you did not read the new commits, lease can overwrite them.
:::

## Common mistakes

- Treating rebase as a fast-forward. A fast-forward moves a label. Rebase writes new objects.
- Rebasing onto `origin/main` without `git fetch`. That ref can be an old remote-tracking copy.
- Running `--force` on a shared branch. Unique commits on the remote leave that label.
- Treating `--ours` as your feature during a rebase. Ours is the onto branch.
- Using `--skip` without reading the patch. A needed line can sit in that commit.

## Summary

- **Replay.** Rebase applies unique commits on a new base and writes a new object at each step.
- **Id.** A new parent means a new id, even when the diff looks the same. The author can stay, and the committer can change.
- **Rule.** Rewrite only history nobody else has pulled. Keep a merge on a shared line.
- **Lease.** `--force-with-lease` checks the last fetched id. Right after a fetch, without reading, it is not safety.
- **Stop.** On a conflict, add and `--continue`. If you cannot tell, `--abort` returns the old tip.

Next, Merge Conflicts shows the markers, ours and theirs, and how to mark a file resolved.

## Practice

1. Why does a normal `git push` fail after a rebase?

:::answer
A remote ref moves forward only when your tip is a descendant of its old tip. Rebase writes new ids, so your branch is no longer on that descendant chain. A normal push is rejected. An update needs a force, and on a personal branch `--force-with-lease` checks the expected id.
:::

2. In a rebase conflict, whose file is `--ours`?

:::answer
Git first checks out the onto branch and cherry-picks your commit. `--ours` is the side of the branch you are replaying onto, often `origin/main`. `--theirs` is your commit. If you check out ours because you think it is your line, you throw your own work away.
:::

## Interview Q&A

:::qa
How does the shape of history differ between rebase and merge?
---
A merge adds a new commit with two parents, and the old ids stay as they were. Rebase replays your unique commits onto a new base and writes a new object at each step. The files often match at the end. The graph becomes a straight line, as if the feature had started from the latest base. Rebase on published commits splits the history of people who still have the old ids.
:::

:::qa
Why does the commit id change during rebase?
---
The id is built from the tree, the parents, the author, the committer, and the message. Rebase changes the parent, so the id must change, even when the patch looks the same. The author often stays and the committer becomes the person who replayed it. Old objects stay in the database while the reflog or some ref holds them. A fast-forward does not do this. It only slides a label.
:::

:::qa
What is the difference between `--force` and `--force-with-lease`?
---
Both write the remote branch to your new tip when a normal push is rejected. `--force` does not check an expected id, so commits that existed only on the remote can leave that label. `--force-with-lease` pushes only when the remote is still on the id you saw at the last fetch. If someone else pushed in between, the command stops. After a fetch, lease can still overwrite if you never read their commits.
:::

:::qa
When should you not rebase?
---
Do not rebase a commit that other people already use. Their ids will not match your new ids. A release tag stays on the old id, and moving the tag can break consumers. A signed commit signs the old bytes. Do not force `main` or a release branch. If a conflict does not make sense, `--abort` returns the old tip. On a shared branch a new merge commit costs less than a rewrite.
:::
