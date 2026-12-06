---
title: "Pull Requests"
slug: github-prs
section: git-devops
code: none
description: "Git and GitHub are different, a pull request is not an object, and how a host joins work with a squash, a rebase, or a merge commit."
tags: [git, pull-request, review, ci]
---

## Introduction

Git is the tool on your machine. GitHub, GitLab, or Bitbucket host the repository and add review. A pull request, called a merge request on GitLab, is a conversation: join this branch into that branch after people look. It is not a Git object. Blobs, trees, and commits live inside the repository. Review comments, approvals, and checks live in the host database. You cannot find a pull request number as a commit field in git log unless someone wrote it into the message. This chapter covers the push, the review, the checks, and three merge styles.

Even a small team keeps a pull request so the diff can be discussed and a machine check can pass. A protected branch on the host can require no direct push to main, at least one approval, and a green CI check. That rule does not change Git's local command. You can still merge locally. The remote push is rejected when protection is on. The sample workflow only runs echo. It is not Docker and it is not a company pipeline. The URL is an example. A real pull request number from a company is not here.

## 1. Git and the host

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Git and the host
subtitle: Like LinkedIn showing Git and the host
nodes: Git | Host | Remote
captions: local | web | url
pill: ok | focus
step: 1. Git | Git objects and refs are on your disk. | focus: 0
step: 2. Host | The host adds review and permissions. | focus: 1
step: 3. Remote | A remote is only a URL you push to. | focus: 2
:::

### 1.1 Two different things

:::steps
title: Two different things
subtitle: Like LinkedIn and Two different things
nodes: Git | Host | Remote
captions: local | web | url
pill: ok | focus
step: 1. Git | Git objects and refs are on your disk. | focus: 0
step: 2. Host | The host adds review and permissions. | focus: 1
step: 3. Remote | A remote is only a URL you push to. | focus: 2
:::

git remote -v shows the URL of origin. The URL can be SSH or HTTPS. Both are only transport. A push sends objects and refs. It does not open a pull request. A pull request appears when you tell the host API or the website to compare a head branch with a base branch. gh pr create makes that API call. Without gh you can press the button in the browser. Both results are a record on the host, not a new object type in .git/objects. Do not say in an interview that a pull request is a Git commit type.

A fork is your separate copy on the host, started from someone else's repository. It is still a repository, not a special Git object. You create a branch on the fork, push, and open a pull request toward the upstream repository. A branch inside the same repository is also a common pull request when you have write access. A fork is necessary when you do not have the right to push directly. In both flows the commits are normal commits. The difference is only the host permission model. Do not invent an internal fork graph for a company.

### 1.2 Push and tracking

:::steps
title: Push and tracking
subtitle: Like LinkedIn and Push and tracking
nodes: Push | Upstream | Reject
captions: refs | -u | ff
pill: ok | focus
step: 1. Push | git push sends a ref update along with objects. | focus: 0
step: 2. Upstream | -u links the local branch to the remote branch. | focus: 1
step: 3. Reject | A non-fast-forward push is rejected when protection or history does not allow it. | focus: 2
:::

git push -u origin feature/menu creates the branch on the remote the first time and makes the local branch track it. The next time git push is enough, because the upstream is set. -u means set-upstream. Tracking lets git status show a count of commits you are ahead or behind. That count is commits, not a business metric. If someone else already pushed, your push can be rejected. Fetch first, then rebase or merge, then push. Force only when the branch is personal and you remember the lease rule from the previous chapter.

The base branch is often main. The head branch is your feature/menu. The pull request shows commits that are on the head and not on the base, often as a three-dot diff. That is why the three-dot idea from the earlier chapter comes back here. If you open a long branch without updating the base, the risk of conflicts that are not really yours goes up. Keep the pull request small. One topic, one branch, one request. Two topics in one pull request make review harder, because one wrong part blocks the whole request.

## 2. Review

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Review
subtitle: Like LinkedIn showing Review
nodes: Diff | Message | Talk
captions: lines | why | comment
pill: ok | focus
step: 1. Diff | The reviewer reads the lines of the diff. | focus: 0
step: 2. Message | The commit message says why. | focus: 1
step: 3. Talk | The comment stays on the host, not inside the commit. | focus: 2
:::

### 2.1 What a person looks at

:::steps
title: What a person looks at
subtitle: Like LinkedIn and What a person looks at
nodes: Diff | Message | Talk
captions: lines | why | comment
pill: ok | focus
step: 1. Diff | The reviewer reads the lines of the diff. | focus: 0
step: 2. Message | The commit message says why. | focus: 1
step: 3. Talk | The comment stays on the host, not inside the commit. | focus: 2
:::

A good pull request description says what the problem was, what you changed, and how you tested. The description stays on the host. Do not treat it as a replacement for the commit message. Both are useful. A reviewer can comment on a line. You push a new commit, or, on a personal branch, rebase and push. An old comment can stay attached to that line or become outdated. The host tracks that. Git only knows the new commit. Resolving a review is a button on the host. git commit does not mark a comment resolved.

An approval is a person's yes, not a machine's. Some teams ask for two approvals when a change is sensitive. That is policy. There is no universal number, and I will not invent a company's number. Whether the author may approve their own request is policy too. Keep the tone plain in review. The line is wrong, not the person. Offer a suggestion, then the author decides. A small nit, such as a name, is different from a blocking bug. Blocking means the merge should not happen until that line is fixed.

### 2.2 Checks and protection

:::steps
title: Checks and protection
subtitle: Like LinkedIn and Checks and protection
nodes: Check | Protect | Local
captions: ci | rule | still
pill: ok | focus
step: 1. Check | A check is a job's pass or fail. | focus: 0
step: 2. Protect | Protection on the host can block a push or a merge. | focus: 1
step: 3. Local | Local Git can still merge. | focus: 2
:::

CI is continuous integration: a script runs on each push or pull request. The sample YAML is one job that checks out the repo on an Ubuntu runner and runs echo demo. A real team runs tests there. This site's build does not start that workflow. It can only check the shape of the YAML. A red check means the script failed. A green check means the script passed. Green does not prove the product is correct. It only means the commands in the job passed. A weak test can be green. Review is still necessary.

Branch protection is a host setting. It can turn off a direct push to main, turn off force push, and keep the merge button disabled until approvals and checks exist. You can still commit in the local repository. The push will be rejected. Read the error. Do not try to override it with --force when the protection is intentional. An admin override can also break the team's trust. You can try protection on a demo repository. Do not experiment on a company's main branch.

## 3. The host merge

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: The host merge
subtitle: Like LinkedIn showing The host merge
nodes: Merge | Squash | Rebase
captions: parents | one | copy
pill: ok | focus
step: 1. Merge | A merge commit keeps two parents. | focus: 0
step: 2. Squash | Squash creates one new commit on the base. | focus: 1
step: 3. Rebase | A rebase merge puts new copies of the commits on the base. | focus: 2
:::

### 3.1 Three styles

:::steps
title: Three styles
subtitle: Like LinkedIn and Three styles
nodes: Merge | Squash | Rebase
captions: parents | one | copy
pill: ok | focus
step: 1. Merge | A merge commit keeps two parents. | focus: 0
step: 2. Squash | Squash creates one new commit on the base. | focus: 1
step: 3. Rebase | A rebase merge puts new copies of the commits on the base. | focus: 2
:::

The host merge button can offer three styles. A merge commit is the same Git merge, with two parents. History shows the feature as its own line. Squash folds all pull request commits into one new commit on the base. The small feature commits do not appear in the base history. Their ids are not on the base. A rebase merge, sometimes called rebase and merge, replays the feature commits onto the tip of the base, with new ids, and without a merge commit. The file result of all three is often the same. The shape of history differs. A team picks one style.

After a squash, the local feature branch cannot fast-forward to the base, because its commits are not on the base. You delete the branch. If you keep working on that same branch you risk duplicate commits. Start the next branch from the base. After a rebase merge the ids differ too, so you reset or delete the local branch. In the merge commit style the local branch often already counts as merged and deletes with -d. You need to know the style because how you start the next branch depends on it.

### 3.2 The description and secrets

:::steps
title: The description and secrets
subtitle: Like LinkedIn and The description and secrets
nodes: Why | Link | Demo
captions: text | ticket | data
pill: ok | focus
step: 1. Why | Write why in the description, not a password. | focus: 0
step: 2. Link | Write a ticket id when the team uses one. | focus: 1
step: 3. Demo | Keep demo data fake. | focus: 2
:::

Do not put a token, a password, a customer list, or a private URL in the pull request body. The description stays on the host like a log. Editing a bad paste later does not always erase the old copy, because mail and backups can exist. The sample uses only the word demo. If you must show config, make the secret a placeholder, such as token: demo. The real value stays in a local environment, in later courses. For now, remember that review text can be public inside the team, and outside too if the repository becomes public.

A draft pull request says do not merge yet, the discussion has started. That is also a host flag, not Git. After you convert it to ready, required checks and the merge button behave normally, depending on policy. Keep the title short, such as Add dal to the demo menu. In the body, write test steps someone else can run. A screenshot helps when there is a UI. This course has no UI. A command and an expected line are enough. Do not call example output a real production log.

## 4. The next piece of work

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: The next piece of work
subtitle: Like LinkedIn showing The next piece of work
nodes: Delete | New | Sync
captions: label | base | main
pill: ok | focus
step: 1. Delete | Remove the label of a merged branch. | focus: 0
step: 2. New | Start the next piece of work on a new branch. | focus: 1
step: 3. Sync | First update local main from remote main. | focus: 2
:::

### 4.1 Closing the branch

:::steps
title: Closing the branch
subtitle: Like LinkedIn and Closing the branch
nodes: Delete | New | Sync
captions: label | base | main
pill: ok | focus
step: 1. Delete | Remove the label of a merged branch. | focus: 0
step: 2. New | Start the next piece of work on a new branch. | focus: 1
step: 3. Sync | First update local main from remote main. | focus: 2
:::

After the pull request merges, run git fetch origin. Update local main from origin/main, with a fast-forward if the style was a merge commit or a rebase merge and you did not add local commits. Then create the next branch from that updated main. Delete the old feature branch, local and remote, when that is the team habit. The host often gives a delete-branch button. That button does not erase objects while base history still refers to the files. In a squash, one new commit on the base holds those files. The old feature ids are not on the base.

If review asks for changes, commit on the same branch and push. Do not open a new pull request unless the topic itself changed. A force push on a personal branch is fine when reviewers know and you use a lease. On a shared branch a new commit is safer, because a force can break their local checkout. Each push can run the checks again. Wait for green. Then the merge button, or the team's auto-merge if that is policy. Auto-merge still happens only after checks. It does not replace a person when an approval is required.

### 4.2 How to say it in an interview

:::steps
title: How to say it in an interview
subtitle: Like LinkedIn and How to say it in an interview
nodes: Object | Diff | Style
captions: no | three | team
pill: ok | focus
step: 1. Object | A pull request is not a Git object. | focus: 0
step: 2. Diff | The diff is often three-dot. | focus: 1
step: 3. Style | The team chooses the merge style. | focus: 2
:::

A one-minute answer is this. I create a feature branch, make commits, push, and open a pull request on the host. A reviewer reads the diff. A CI check runs. Protection blocks the merge until there is an approval and a green check. Then the team style, merge commit, squash, or rebase merge, updates the base. I fetch local main and start the next piece of work on a new branch. There is no fake metric in that answer. You are saying the steps of the tool.

If an interviewer asks what happens without GitHub, say Git is enough for the objects. For review you can send a patch by mail, with git format-patch and git am, but the team does not get a comment thread. The host adds that thread and the checks. Another host changes the name, not the idea. GitLab says merge request. Bitbucket says pull request. The sample commands use gh, which is the GitHub CLI. Another host has its own CLI. Do not tie the concepts to one CLI.

## 5. Commands and config

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Config
subtitle: Like LinkedIn reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like LinkedIn keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

gh is the GitHub CLI. The URL is an example, not a live company pull request. The branch should already be pushed.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

Example output, not run in CI:

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

This is a small GitHub Actions workflow. This site does not start the job. There is no deploy here beyond echo demo.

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

Example output, not run in CI:

```output
unit
demo
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like LinkedIn running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A pull request is a review record on the host, not a Git object. | Use this if someone calls a pull request a commit type.
line: I push the branch first. The pull request is a second step. | Use this to separate push from review.
line: The diff is usually three-dot, from the merge base to my branch. | Use this when the diff looks bigger than your work.
line: A green check means the job passed, not that the product is perfect. | Use this when someone treats CI as proof.
line: Squash puts one new commit on the base and drops my old ids from that history. | Use this after a squash merge.
line: I do not put a token or a customer list in the description. | Use this before you paste config.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Git and the host.** git remote -v shows the URL of origin. The URL can be SSH or HTTPS. Both are only transport. A push sends objects and refs. It does not open a pull request. A pull request appears when you tell the host API or the website to compare a head branch with a base branch. gh pr create makes that API call. Without gh you can press the button in the browser. Both results are a record on the host, not a new object type in .git/objects. Do not say in an interview that a pull request is a Git commit type.
- **2. Review.** A good pull request description says what the problem was, what you changed, and how you tested. The description stays on the host. Do not treat it as a replacement for the commit message. Both are useful. A reviewer can comment on a line. You push a new commit, or, on a personal branch, rebase and push. An old comment can stay attached to that line or become outdated. The host tracks that. Git only knows the new commit. Resolving a review is a button on the host. git commit does not mark a comment resolved.
- **3. The host merge.** The host merge button can offer three styles. A merge commit is the same Git merge, with two parents. History shows the feature as its own line. Squash folds all pull request commits into one new commit on the base. The small feature commits do not appear in the base history. Their ids are not on the base. A rebase merge, sometimes called rebase and merge, replays the feature commits onto the tip of the base, with new ids, and without a merge commit. The file result of all three is often the same. The shape of history differs. A team picks one style.
- **4. The next piece of work.** After the pull request merges, run git fetch origin. Update local main from origin/main, with a fast-forward if the style was a merge commit or a rebase merge and you did not add local commits. Then create the next branch from that updated main. Delete the old feature branch, local and remote, when that is the team habit. The host often gives a delete-branch button. That button does not erase objects while base history still refers to the files. In a squash, one new commit on the base holds those files. The old feature ids are not on the base.

## Practice Questions

1. Why is a pull request not a Git object?

:::answer
**Answer:** The objects are blob, tree, and commit. A pull request is a review record on the host.

1. A push only sends objects and refs.
2. A pull request compares a head branch and a base branch.
3. Comments live in the host database.
4. git log shows a pull request only when the message names it.

**Edges:** A fork is another repository, not a special object. You need it when you cannot push directly.
:::

2. Why does a pull request show a three-dot diff?

:::answer
**Answer:** It shows the head's work since the merge base, not the old history of the base again.

1. The base is often main.
2. The head is your feature branch.
3. A two-dot diff can mix changes from both sides.
4. A long branch that never updates the base collects conflicts.

**Edges:** Do not put two topics in one pull request. One wrong part blocks the whole request.
:::

3. What does a green check prove?

:::answer
**Answer:** Only that the job's commands passed. It is not proof that the whole product is correct.

1. CI can run a script on each push or pull request.
2. The sample job runs echo demo.
3. A weak test can still be green.
4. Review is still required.

**Edges:** This site does not start the workflow. It can check the shape of the YAML.
:::

4. What happens to the old branch after a squash merge?

:::answer
**Answer:** One new commit lands on the base. The old feature ids are not on the base, so you cannot fast-forward the branch.

1. The files can be in that new commit.
2. Deleting the branch is safer.
3. More work on the same branch risks duplicate commits.
4. Start the next piece of work on a new branch from updated main.

**Edges:** In the merge commit style there are two parents, and -d often treats the branch as merged.
:::

5. How does branch protection stop a local merge?

:::answer
**Answer:** It does not stop a local merge. It stops a remote push or the host merge button.

1. You can still commit locally.
2. The push can be rejected.
3. Do not override protection with force.
4. Try it on a demo repository, not on a company main branch.

**Edges:** There is no universal number of approvals. Team policy chooses the number.
:::

6. Who marks a review comment resolved?

:::answer
**Answer:** A button on the host. git commit does not mark the comment resolved.

1. The comment is in the host database.
2. A new commit only changes the code.
3. An old comment can become outdated.
4. A merge should not happen while a blocking comment remains.

**Edges:** Do not write a token or a customer list in the description. Keep a demo placeholder.
:::

## Assignment

Create your own demo repository, keep two commits worth pushing on feature/menu, and write a YAML file like the workflow in this chapter, but do not put it in a company repository. If you have gh, you can open a pull request on a private demo repository. If you do not, write down the browser steps: base, head, title, body, and the test command. Then write, in your own words, what history shape each of the three merge styles creates. Do not copy a real company pull request number, diff, or reviewer name. Do not write a secret in the description.

## Q&A

:::qa
How would you separate Git and GitHub in one line?
---
Git is the tool for objects and history that runs on your machine. GitHub is a host that stores the repository and adds pull requests, comments, checks, and permissions. Push is a Git command. A pull request is a host record. You can use either without the other: local Git without a host, and another host without GitHub.

GitLab calls the same idea a merge request. Bitbucket says pull request. gh is only the GitHub CLI. In an interview, say the concept, then the CLI name. A fork is a separate repository copy, used when a direct push is not allowed.
:::

:::qa
What are the base and the head when you open a pull request?
---
The base is the branch you want to join into, often main. The head is the branch with your new work, such as feature/menu. The host shows commits reachable from the head and not from the base. The diff is often three-dot, from the merge base to the head.

First git push -u origin feature/menu. Then gh pr create or the browser. In the description, write the problem, the change, and the test. Do not write a secret. Keep the pull request small. Split two topics into separate requests so one bug does not block the other.
:::

:::qa
Why are a CI check and a code review different?
---
A check is a script's pass or fail. In the sample it is echo demo. Green means those commands passed, not that the product is correct. Review is a person reading: design, names, edges, and the meaning of the tests. You want both.

Protection can hold the merge button until the check is green and an approval exists. How many approvals is team policy. There is no company number here. Local Git can still merge. A remote push can be rejected by protection. Do not break it with force.
:::

:::qa
How do the three merge styles change history?
---
A merge commit keeps two parents and shows the feature line. Squash creates one new commit on the base. The small feature commits do not land on the base. A rebase merge puts new copies of those commits on the tip of the base, without a merge commit. The files are often the same. The ids and the parents differ.

After a squash or a rebase merge, do not expect the old local branch to fast-forward to the base. Delete it and start the next work on a new branch. In the merge commit style, -d often works because the commits stay reachable.
:::

:::qa
What do you do when review asks for changes?
---
Fix the code on the same branch and push a new commit. Open a new pull request only when the topic changed. On a personal branch, rebase and force-with-lease can be fine if reviewers expect it. On a shared branch a new commit is safer. Each push can run the checks again.

The comment stays on the host. git commit does not mark it resolved. Do not merge while a blocking comment remains. Update the description if the test steps changed. If a secret was pasted, replace it with a placeholder and tell the team. Do not treat an edit as enough.
:::

:::qa
How does review work without GitHub?
---
A host is not required for Git objects. You can build patch files with git format-patch and apply them with git am. That is a mail workflow. It does not include a comment thread, a required check, or a merge button. A team that wants those needs some host.

Names change. The idea does not: compare a head to a base, let a person read, let a machine check, then join the history with one chosen style. Keep the CLI separate from the concept. The sample URL is an example, not a live request from a company.
:::

