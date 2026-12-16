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

`git push` sends objects and refs. It does not open a review. Miss that split and you will search `git log` for a pull request number, and you will treat the host merge button as a hidden Git command. An interviewer asks whether a pull request is an object, and how a squash changes history. Where you'll see this in a real job is when a protected branch rejects a direct push until an approval and a green check are present. This chapter is that record on the host.

## Definition

A pull request, called a merge request on GitLab, is a review record on the host. You ask to compare a head branch with a base branch, after people have looked. It is not a blob, a tree, or a commit. Comments, approvals, and checks live in the host database. Commits live in the repo. The request number shows up in the log only when someone wrote it into a message.

A tiny example: `feature/menu` is already pushed. `gh pr create --base main --head feature/menu` creates the record on the host. No new type appears in `.git/objects`.

## How it works

### A push is separate from the request

`git remote -v` shows the URL of origin. The URL can be SSH or HTTPS. Both are transport. A push sends objects and the branch ref. The request appears when you give the host API or the website a head name and a base name. `gh pr create` makes that call. The button in the browser creates the same record. Do not say in an interview that a pull request is a commit type.

A fork is your separate copy on the host. Push a branch there and open the request toward upstream when you cannot push directly. A branch in the same repo is enough when you already have write access. The commits stay ordinary either way.

`git push -u origin feature/menu` creates the remote branch the first time and sets the upstream. The next time `git push` is enough. Tracking can show a count of commits you are ahead or behind. That count is not a business metric. If someone else already pushed, your push can be rejected. Fetch first, then rebase or merge, then push. Force only a personal branch, and use a lease. The base is often `main`. The head is your `feature/menu`. The diff is often three-dot: from the merge base to the head, without showing the old history of the base again. One topic, one branch, one request. Two topics let one wrong piece stop the whole request.

### A person, a check, and protection

The description says what the problem was, what changed, and how it was tested. It stays on the host. The commit message does not replace it. A reviewer comments on a line. You push a new commit. An old comment can become outdated. The host tracks that. `git commit` does not mark the comment resolved. An approval is a person saying yes. How many approvals are required is policy, not a universal number. Blocking means the merge waits until that line is fixed.

CI means a script runs on each push or request. Green means the script passed. That is not proof the product is right, only that the commands in the job passed. A weak test can still be green. Review is still required. Branch protection is a setting on the host. It can stop a direct push to `main`, a force push, and the merge button until approvals and checks are present. A local commit can still be created. The push will be rejected. Do not try to break protection with `--force`. The sample workflow only runs `echo demo`. This site does not start that job.

### Three styles and the next branch

The host button can offer three styles. A merge commit is the same Git merge, with two parents. The feature line stays visible. A squash joins every commit in the request into one new commit on the base. The small feature ids do not land on the base. A rebase merge replays the feature commits onto the tip of the base, with new ids, and writes no merge commit. The files often match in all three. The shape of history differs. A team picks one style.

After a squash, the local feature cannot fast-forward onto the base, because its commits are not on the base. Delete the branch. More work on that same branch can bring duplicate commits. Start the next branch from the updated base. After a rebase merge the ids differ too, so reset or delete the local branch. In the merge commit style the local branch can often be deleted with `-d`. The style matters because the next branch depends on it.

Do not put a token, a password, or a private URL in the request body. The description stays like a log, and an edit does not always erase an old copy. A draft flag, also only on the host, says not to merge yet. After the merge, fetch, update local `main`, delete the old feature, and start the next branch from that base. If review asks for changes, push on the same branch. GitLab calls this record a merge request. The idea is the same on another host.

| | Merge commit | Squash | Rebase merge |
| --- | --- | --- | --- |
| What it is | A new commit with two parents | Every commit joined into one new commit | A replay of the feature commits, new ids |
| Syntax | Merge commit style on the host | Squash style on the host | Rebase and merge on the host |
| When to use | When the feature line should stay visible | When the base history should be one topic, one commit | When you want a straight history and no merge commit |
| Speed or memory | The old feature ids stay on the base | One object, and the old ids are not on the base | A new object per commit, and no merge commit |
| Common pitfall | The graph can grow long | More work on the same branch brings duplicates | Local ids do not match the remote |

Pick the team's one style and start the next branch from it, because squash and rebase merge do not leave the local feature as a descendant of the base.

## Example

From `~/demo`, the personal branch is already pushed. The URL is example output, not a private company repo. The text below is example output, not a live server.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

The text below is example output, not a live server.

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

This is the shape of a workflow. This site does not start the job. The text below is example output, not a live server.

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

The text below is example output, not a live server.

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
