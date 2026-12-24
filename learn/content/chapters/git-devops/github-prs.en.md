---
title: "Pull Requests"
slug: github-prs
section: git-devops
description: "A pull request is not a Git object. The host stores the review, the checks, and a merge commit, a squash, or a rebase merge."
tags: ["git", "pull-request", "review", "ci"]
code: none
template: concept
---

## Why it matters

`git push` sends objects and branch refs, not a code review. If you miss that boundary, you end up searching `git log` for a pull request number or treating the host's merge button as a hidden Git command. Interviewers ask whether a pull request is a Git object and how squashing alters history. In production, protected branches reject direct pushes until approvals and green CI checks are in place—this chapter explains that host-side workflow.

## Definition

A *pull request* (called a *merge request* on GitLab) is a review record stored on the hosting platform asking to compare and integrate a head branch into a base branch. It is not a Git blob, tree, or commit: comments, approvals, and CI checks live in the host's database while commits live in the repository, so a PR number only appears in `git log` if someone includes it in a commit message.

For example, once `feature/menu` is pushed, `gh pr create --base main --head feature/menu` creates the review record on the host without adding any new object type to `.git/objects`.

## How it works

### A push is separate from the request

`git remote -v` shows your `origin` URL over SSH or HTTPS (both are transport layers). Pushing sends objects and updates the branch ref, whereas creating the pull request is a separate API or web action pairing a head branch with a base branch via `gh pr create` or the browser UI—never call a pull request a Git commit type.

When you lack direct write access to a repo, you push your branch to a *fork* (your separate copy on the host) and open the pull request toward upstream; when you have write access, a branch in the same repo works directly, and the commits behave identically either way.

`git push -u origin feature/menu` creates the remote branch and sets upstream tracking so future pushes only need `git push`. If someone else pushed first, your push is rejected—fetch, rebase or merge, and then push (only force-push personal branches, and use `--force-with-lease`). Most PRs target `main` from a focused branch like `feature/menu`, showing a three-dot diff from the merge base to the head so unrelated `main` history stays out. Keep one topic per branch and PR so one issue never blocks unrelated work.

### A person, a check, and protection

The PR description explains the problem, the change, and how it was tested—it lives on the host and complements rather than replaces commit messages. Reviewers leave inline comments; pushing new commits updates or outdates those threads on the host, while `git commit` itself never resolves a comment. Approvals represent human sign-off, and how many are required is a team policy.

CI runs automated checks on every push or PR update. A green check means the configured script passed, not that the software is bug-free—weak tests can still pass, so human review remains essential. Branch protection rules on the host block direct pushes, force pushes, and merges to `main` until required approvals and checks pass (you can still commit locally, though pushing directly to `main` will be rejected). Never try to bypass protection with `--force`. The sample workflow below simply runs `echo demo`, and this site does not execute CI jobs.

### Three styles and the next branch

The host merge button usually offers three strategies that produce the same final files with different commit histories:
A *merge commit* creates a standard two-parent commit keeping the feature branch visible; a *squash* combines all PR commits into one new commit on `main` without keeping the small feature IDs; and a *rebase merge* replays each feature commit onto `main` with new IDs and no merge commit.

Your choice dictates how you clean up locally. After a squash or rebase merge, your local feature branch's commit IDs are not on `main`, so continuing work on that old branch causes duplicate commits—delete it and start your next branch from an updated `main`. After a merge commit, `git branch -d` deletes the local branch cleanly.

Never paste tokens, passwords, or private URLs into a PR description, since edits do not always erase email notifications or host logs. Use a draft PR when work is not ready to merge, and after merging, fetch, update local `main`, delete the old feature branch, and branch fresh from `main`. On GitLab the same workflow is called a merge request, and the concept is identical across hosts.

| | Merge commit | Squash | Rebase merge |
| --- | --- | --- | --- |
| What it is | A new commit with two parents | Every commit joined into one new commit | A replay of the feature commits, new ids |
| Syntax | Merge commit style on the host | Squash style on the host | Rebase and merge on the host |
| When to use | When the feature line should stay visible | When the base history should be one topic, one commit | When you want a straight history and no merge commit |
| Speed or memory | The old feature ids stay on the base | One object, and the old ids are not on the base | A new object per commit, and no merge commit |
| Common pitfall | The graph can grow long | More work on the same branch brings duplicates | Local ids do not match the remote |

Pick the team's one style and start the next branch from it, because squash and rebase merge do not leave the local feature as a descendant of the base.

## Example

From `~/demo`, the personal branch is already pushed. The URL is example output, not a private company repo.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

This is the shape of a workflow. This site does not start the job. 

```yaml check.yaml
name: check
on:
  pull_request:
    branches:
      - main
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: checkout
        uses: actions/checkout@v4
      - name: unit
        run: echo demo
```

```output
unit
demo
```

The first command sets tracking and creates the record on the host. The second block is the shape of the job. If `echo demo` passes, a green check says only that.

Try it yourself. Why does a push not open the request, and why should you not commit on the old feature after a squash?

:::answer
A push sends objects and a ref. The request is a separate call on the host. A squash writes one new id on the base, not the old feature ids. A new commit on that same branch can bring duplicate history. Start a new branch from the updated base.
:::

## Common mistakes

- Calling a pull request a Git object. It is a review record on the host.
- Assuming the request appears by itself after `git push`. The second step is the API or the button.
- Treating a green check as proof the product is right. It is the result of the commands in the job.
- Making more commits on the same local branch after a squash. The base does not hold those ids.
- Pasting a token or a password into the description. That text stays on the host.

## Summary

- **Record.** A pull request is on the host. Blobs, trees, and commits stay inside the repo.
- **Push.** `-u` sets the upstream. The request is created with `gh pr create` or the website.
- **Diff.** It is often three-dot, from the merge base to the head, without the old history of the base.
- **Checks.** Green means the job passed. Protection can hold the merge for an approval and checks.
- **Style.** A merge commit, a squash, or a rebase merge often keeps the files the same and the history different.

Next, Linux Files shows paths, `rm`, and the inode.

## Practice

1. Why does a pull request show a three-dot diff?

:::answer
The host shows commits that are on the head and not on the base. `git diff base...head` goes from the merge base to the head. The old history of the base does not enter the patch again. Two dots compare the trees of the two endpoints, so a review can pick up extra history.
:::

2. How should the local feature branch move forward after a squash?

:::answer
The base has one new commit. The old feature ids are not on that descendant chain, so a fast-forward does not happen. Delete the branch. After `git fetch`, start a new branch from the updated base. A commit on the old branch can bring duplicate changes.
:::

## Interview Q&A

:::qa
Why is a pull request not a Git object?
---
Blobs, trees, and commits live in the object database of the repo. A pull request is a record on the host: which head branch should be compared with which base, plus comments, approvals, and checks. `git push` sends objects and a ref. It does not open the request. `gh pr create` is a call to the host API. The number shows in the log only when it was written into a message. GitLab calls it a merge request. The idea is the same.
:::

:::qa
What does a green check prove, and what does protection stop?
---
Green means the commands in the job passed. It is not proof the product is right, because the test can be weak. Review is still required. Branch protection is a setting on the host. It can stop a direct push, a force push, and the merge button until an approval and the required checks are present. A local commit can still be created. The remote push will be rejected. Do not override protection with force.
:::

:::qa
How do squash, merge commit, and rebase merge change history?
---
A merge commit keeps two parents, so the feature line stays visible on the base and the old ids remain. A squash joins every commit into one new commit on the base. The small feature ids do not land on the base. A rebase merge replays those commits onto the tip of the base, with new ids, and writes no merge commit. The files often match. After a squash or a rebase merge, do not continue work from the old local branch. Start a new branch from the updated base.
:::

:::qa
Why does `git commit` not resolve a review comment?
---
The comment lives in the host database, not in the commit object. Pushing a new commit changes the diff, and the host can mark the old comment outdated. The resolved button belongs to the host. `git commit` does not press it. The description stays on the host too, so do not paste a token or a password there. An approval is a person saying yes, not the exit code of a script.
:::
