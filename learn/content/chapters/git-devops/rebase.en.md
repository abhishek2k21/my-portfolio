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

When `main` moves ahead and your feature branch started from the old tip, your work is tested on the old base. Rebase applies that work again on the new tip. The files often end up like a merge, but the history becomes a straight line and every commit id changes. Where you'll see this in a real job is when a commit someone already pulled gets rebased and force-pushed, and their work disappears from the branch. This chapter is that replay, and when to leave it alone.

## Definition

Rebase means picking up your commits and applying them again on a new base. `git rebase origin/main` finds the commits that are on the current branch and not reachable from `origin/main`. It applies their patches on the new tip, in the old order, one by one. Each replay writes a new commit object, because the parent changed. The old ids stay in the database until some ref still holds them.

A tiny example: the feature has two commits and `main` gained one new commit. After the rebase those two changes sit in a straight line on the tip of `main`, with new ids. No merge commit is written.

## How it works

### Why a replay changes the id

A commit id is built from the tree, the parents, the author, the committer, and the message. Rebase changes the parent, so the id must change, even when the diff looks the same. The tree can change too when the base has new lines and the patch joins them. This is not a label slide. A fast-forward slides a label. Rebase writes new objects. The author name often stays. You become the committer, and the committer date can be now. That is why the time order in the log sometimes looks odd.

Run `git fetch origin` before the rebase. Without a fetch, `origin/main` is your old copy, and you replay onto the old base. `fetch` updates the remote-tracking ref. Local `main` does not move yet. Many people stay on the feature and run `git rebase origin/main`, then fast-forward `main`. `git pull --rebase` fetches first, then rebases. When the patch applies cleanly, a new commit appears. The old ids are gone from HEAD, but the reflog still knows them.

### Only your history, and the interactive list

A merge does not rewrite published history. It adds a new commit with two parents. Rebase straightens the story, as if the feature had always started from the latest `main`. A straight line is easier to read in review. It is harder later to see which commits were reviewed together, unless the pull request record is stored apart. Rebasing local commits before the push is common, so you test on the latest base.

The rule is this: rewrite only history that only you have. A shared branch where two people commit, rebased and force-pushed, can drop their commits from that label. If the branch is only yours and you pushed it as a backup, an update you thought through is a different case. If another developer started from that branch, talk first, or use a merge.

`git rebase -i origin/main` opens a todo list. `pick` keeps the commit. `reword` changes the message. `squash` joins it into the previous commit and keeps the message. `fixup` joins it and drops the message. `drop` removes it. `edit` stops in the middle. Every choice writes new ids. Squashing small local commits into one clean commit helps review. On a public branch that breaks the rule. A `git commit` in the middle, without `--continue`, can create an extra commit. Status says rebase in progress. Do not delete the directory by hand. Use `--abort`.

### Lease, continue, and abort

A normal `git push` is rejected when the remote has commits you do not have. After a rebase your branch is no longer a descendant of the old remote tip, so a normal push fails. `--force` removes that check and writes the remote label to your new tip. Commits that existed only on the remote disappear from that branch. `--force-with-lease` pushes only when the remote is still on the id you saw at the last fetch. If someone else pushed, the command stops. Fetch, then look at their work.

Lease is not magic safety. If you fetch and then run lease without reading their commits, the expected id is already updated, and you can still overwrite their work. Do not force `main`, `master`, or a release branch. Host protection can reject the force. Local Git does not guarantee that. A tag stays on the old id after a rebase until you move the tag too. Moving a release tag can break consumers. A signed commit signs the old bytes, so the new commit must be signed again.

In a conflict the markers match a merge. During a rebase Git first checks out the onto branch and cherry-picks your commit. So `--ours` means the branch you are rebasing onto, and `--theirs` means the commit being replayed. Treating your line as ours is wrong. Read the file. Remove the markers, test, `git add`, then `git rebase --continue`. `--skip` drops the current patch. Read the patch before you skip, because a needed line can sit in it. `--abort` returns the branch to the tip from before the rebase, when the working tree started clean. Abort can wipe unsaved text in the conflict file.

Cherry-pick is a copy of one commit. Rebase is a series of cherry-picks. Revert is the reverse patch. All three write a new id. None of them edits an old object in place.

| | Merge | Rebase |
| --- | --- | --- |
| What it is | A new commit, two parents, old ids unchanged | A replay of unique commits, new ids |
| Syntax | `git merge feature/menu` | `git rebase origin/main` |
| When to use | Shared history that other people already use | Only your local commits, before the push |
| Speed or memory | One extra commit, old objects unchanged | A new object per replay, old ones kept while a ref holds them |
| Common pitfall | A long graph where the feature boundary is hard to see | `--force` on a shared branch drops someone else's work |

Pick rebase only for your own unpushed commits, and merge on a shared branch, because rebase writes new ids and other people stay stuck on the old ones.

## Example

In `~/demo`, fetch first, then rebase the personal branch `feature/menu`. Do not run this on `main`. The text below is example output, not a live server.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

The text below is example output, not a live server.

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

Lease fails when the remote changed after the last fetch. The text below is example output, not a live server.

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

The text below is example output, not a live server.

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
