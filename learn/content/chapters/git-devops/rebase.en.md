---
title: Rebase
slug: rebase
section: git-devops
code: none
description: "Rebase replays commits onto a new base, why the hashes change, and why a force push on a shared branch is dangerous."
tags: [git, rebase, history, force-with-lease]
---

## Introduction

Rebase means taking your commits and applying them again on a new base. If your feature branch started from an old tip of main, and main moved ahead, git rebase origin/main replays the commits that are unique to your branch onto the new tip of origin/main. Each replay creates a new commit id, because the parent changed and the commit object content changed. The end result in the files is often the same as a merge, but the shape of history becomes a straight line. There is no merge commit. The old commits stay in the database until no ref holds them.

Rebase is the right tool when the commits exist only on your local branch and nobody else has pulled them. Do not rebase a commit that other people already use. Their history will no longer match your new ids. The push then needs a force update. --force-with-lease is safer than --force, because it fails when the remote moved ahead after your last fetch. It is still a rewrite. Do not force-push main or master. If a conflict appears, rebase stops. Fix it and use --continue, or use --abort to return to the state from before the rebase.

## 1. What a replay does

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: What a replay does
subtitle: Like Flipkart showing What a replay does
nodes: Base | Range | New
captions: onto | only | id
pill: ok | focus
step: 1. Base | The new base is the tip you want to sit on. | focus: 0
step: 2. Range | Only commits that are not already on the base are replayed. | focus: 1
step: 3. New | Each replay has a new id. | focus: 2
:::

### 1.1 Unique commits

:::steps
title: Unique commits
subtitle: Like Flipkart and Unique commits
nodes: Base | Range | New
captions: onto | only | id
pill: ok | focus
step: 1. Base | The new base is the tip you want to sit on. | focus: 0
step: 2. Range | Only commits that are not already on the base are replayed. | focus: 1
step: 3. New | Each replay has a new id. | focus: 2
:::

git rebase origin/main finds the commits on your current branch that are not reachable from origin/main. It applies those patches onto the new base, one by one, in the old order. If a patch applies cleanly, Git writes a new commit. The author name often stays the same. You become the committer, and the committer date can be now. That is why the time order in the log can look odd. The parent pointer is the tip of origin/main for the first new commit, then the new commits chain together. The old ids are not visible from HEAD, but the reflog still knows them.

Run git fetch origin before a rebase. Without a fetch, origin/main is your old copy, and you replay onto a stale base. fetch updates the remote-tracking ref. It does not move your local main until you merge or rebase. Many people stay on the feature branch, run git rebase origin/main, and later fast-forward main. The --rebase flag of pull is the same idea: fetch first, then rebase. Use git pull --rebase origin main when you want the current branch to stay straight on top of remote main.

### 1.2 Why the id changes

:::steps
title: Why the id changes
subtitle: Like Flipkart and Why the id changes
nodes: Parent | Hash | Old
captions: field | content | reflog
pill: ok | focus
step: 1. Parent | The parent is a field of the commit object. | focus: 0
step: 2. Hash | A changed field changes the hash. | focus: 1
step: 3. Old | The old id can remain in the reflog. | focus: 2
:::

A commit id is built from the tree, the parents, the author, the committer, and the message. Rebase changes the parent, so the id must change, even when the diff looks the same. The tree can change too if the base has new lines and the patch combines with them. Do not say that rebase only slides a label. A fast-forward slides a label. Rebase writes new objects. git range-diff is the tool that compares the old commits with the new ones, but for an interview it is enough that the ids are new and the old objects remain until they become unreachable.

If you pass --abort during a rebase, Git moves the branch back to the tip from before the rebase. That is reliable when you left the working tree clean before starting. Do not insert extra manual commits in the middle. --continue works after conflicts are resolved and added to the index. --skip drops the current commit. Skip is dangerous when you think the patch is useless but it actually holds a necessary line. Read the patch before you skip.

## 2. Rebase and merge

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Rebase and merge
subtitle: Like Flipkart showing Rebase and merge
nodes: Merge | Rebase | Truth
captions: join | line | both
pill: ok | focus
step: 1. Merge | A merge keeps a join commit. | focus: 0
step: 2. Rebase | A rebase makes a straight line. | focus: 1
step: 3. Truth | Both are valid. A team picks one. | focus: 2
:::

### 2.1 Different shape, often the same result

:::steps
title: Different shape, often the same result
subtitle: Like Flipkart and Different shape, often the same result
nodes: Merge | Rebase | Truth
captions: join | line | both
pill: ok | focus
step: 1. Merge | A merge keeps a join commit. | focus: 0
step: 2. Rebase | A rebase makes a straight line. | focus: 1
step: 3. Truth | Both are valid. A team picks one. | focus: 2
:::

A merge does not rewrite published history. It adds a new commit with two parents. You can see when the feature split and when it joined. Rebase straightens that story, as if the feature had always started from the latest main. A straight line is easier to read in review. Later it is harder to see which commits were reviewed together, unless a merge commit or the pull request record remains. The host stores the pull request separately. Git itself has no pull-request object.

Rebasing local commits before a push is common. You test your work on top of the latest main. Rebasing a shared branch where two people are committing, then force-pushing, can overwrite their commits. The golden rule is this: rewrite only history that exists only on your machine. If the branch is yours alone and you pushed it as a backup, updating it with a lease can be acceptable. If another developer started from that branch, use a merge or talk to them first.

### 2.2 Interactive rebase

:::steps
title: Interactive rebase
subtitle: Like Flipkart and Interactive rebase
nodes: Squash | Reword | Drop
captions: one | message | remove
pill: ok | focus
step: 1. Squash | Squash joins several commits into one. | focus: 0
step: 2. Reword | Reword changes the message, and the id still changes. | focus: 1
step: 3. Drop | Drop removes a commit from the new history. | focus: 2
:::

git rebase -i origin/main opens a todo list in an editor. pick keeps the commit. reword changes the message. squash and fixup fold a commit into the previous one. fixup throws the message away. drop removes the commit. edit stops in the middle so you can change the content. Every choice creates new ids. Do this while the commits are not yet final for review. An interactive rebase on a public branch breaks the same golden rule. Squashing small local commits into one clean commit helps review, because the reviewer does not have to read the typo-fix commits.

Autosquash can fold fixup! commits by itself during rebase -i --autosquash. That is an advanced habit. Understand a normal squash first. If you run git commit during a rebase without --continue, you can create an extra commit that was not in the todo list. Status shows that a rebase is in progress. Read that message. A .git/rebase-merge directory, or a similar one, means the operation is unfinished. Do not delete it by hand. Use --abort. Removing the directory by hand can leave the repository stuck in the middle.

## 3. Shared commits

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Shared commits
subtitle: Like Flipkart showing Shared commits
nodes: Force | Lease | Main
captions: overwrite | check | never
pill: ok | focus
step: 1. Force | --force writes the remote ref to your id. | focus: 0
step: 2. Lease | --force-with-lease first checks the expected remote id. | focus: 1
step: 3. Main | Do not run this command on main. | focus: 2
:::

### 3.1 Force and lease

:::steps
title: Force and lease
subtitle: Like Flipkart and Force and lease
nodes: Force | Lease | Main
captions: overwrite | check | never
pill: ok | focus
step: 1. Force | --force writes the remote ref to your id. | focus: 0
step: 2. Lease | --force-with-lease first checks the expected remote id. | focus: 1
step: 3. Main | Do not run this command on main. | focus: 2
:::

A normal git push is rejected when the remote has commits you do not have. That is the fast-forward rule on remote refs. After a rebase, your branch is no longer a descendant of the old remote tip, so a normal push fails. --force removes that check and writes the remote label to your new tip. Commits that existed only on the remote disappear from that branch. --force-with-lease pushes only when the remote is still on the id you saw at the last fetch. If someone else pushed, the command stops. Fetch and look at their work.

A lease is not magic safety either. If you fetch and then force-with-lease without looking at their commits, you can still overwrite their work, because the expected id has been updated. A lease means an expected value. You set that expected value consciously when you push after a careful fetch. Do not make it a blind habit. And do not force main, master, or a release branch. Those should have protection that rejects a force update. Protection lives on the host. Local Git does not guarantee it.

### 3.2 When not to rebase

:::steps
title: When not to rebase
subtitle: Like Flipkart and When not to rebase
nodes: Pulled | Release | Talk
captions: shared | tag | team
pill: ok | focus
step: 1. Pulled | Do not rewrite a commit other people have already pulled. | focus: 0
step: 2. Release | Do not rebase a release that already has a tag. | focus: 1
step: 3. Talk | If the branch is shared, talk to the team first. | focus: 2
:::

A tag sits on a commit. If you rebase that commit, the tag stays on the old id unless you move the tag too. Moving a release tag can break consumers, because they already downloaded that id. After a release, a fix is a new commit, not a rewrite of the old one. Signed commits also break on rebase, because the signature covers the old bytes. The new commit has to be signed again. That matters when a team checks signatures.

If you rebase a shared branch by mistake, do not force-push immediately. Tell the team. The reflog can still find the old tip. Do not assume a normal push means everything is fine while the remote is still old. People who are on the old ids have to sync with the new history, often by rebasing their own local commits too. That coordination is expensive. Keep the rule clear in advance: a feature branch is either personal or shared. Rebase is fine on a personal branch. A merge is fine on a shared branch.

## 4. Stop or continue

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Stop or continue
subtitle: Like Flipkart showing Stop or continue
nodes: Stop | Add | Continue
captions: patch | index | next
pill: ok | focus
step: 1. Stop | Rebase stops on the patch that did not apply cleanly. | focus: 0
step: 2. Add | git add puts the resolved file into the index. | focus: 1
step: 3. Continue | --continue applies the next patch. | focus: 2
:::

### 4.1 Continue after a conflict

:::steps
title: Continue after a conflict
subtitle: Like Flipkart and Continue after a conflict
nodes: Stop | Add | Continue
captions: patch | index | next
pill: ok | focus
step: 1. Stop | Rebase stops on the patch that did not apply cleanly. | focus: 0
step: 2. Add | git add puts the resolved file into the index. | focus: 1
step: 3. Continue | --continue applies the next patch. | focus: 2
:::

Conflict markers during a rebase are the same markers you see in a merge. The difference is that the names ours and theirs feel reversed. During a rebase, Git first checks out the onto branch and cherry-picks your commit. So --ours means the branch you are rebasing onto, and --theirs means the commit being replayed. Thinking of your own feature line as theirs is odd, but that is what the command does. Read the file. Do not run a blind --theirs. Remove the markers, test, git add, then git rebase --continue.

git status says a rebase is in progress and lists unmerged paths. --continue fails while any unmerged path remains. If the resolution is to delete the file, mark that with git rm. After --continue, Git tries the next patch. One rebase can hold several conflicts, because each commit is its own patch. In a merge you combine once. In a rebase you combine on every commit. Rebasing a long branch every day can therefore be tiring. Keep the branch short.

### 4.2 Abort puts it back

:::steps
title: Abort puts it back
subtitle: Like Flipkart and Abort puts it back
nodes: Abort | Clean | Dir
captions: back | start | hands
pill: ok | focus
step: 1. Abort | --abort moves the branch back to the old tip. | focus: 0
step: 2. Clean | The working tree should be clean when you start. | focus: 1
step: 3. Dir | Do not delete the rebase directory by hand. | focus: 2
:::

If the conflict does not make sense, --abort is the right choice. You return to the branch tip from before the rebase. You can then choose a merge, or start the rebase again after you understand the base. Abort does not keep edits you typed into the conflict file and did not add, so decide first. Do not --abort another person's rebase on a shared machine. Read status first. If the message names another operation, such as a merge or a cherry-pick, use that operation's abort. git merge --abort will not stop a rebase.

Cherry-pick copies one commit onto the current branch. A rebase is a series of cherry-picks. A cherry-pick conflict also ends with --continue or --abort. Revert applies the inverse patch of a commit. Revert can conflict too if later commits touched the same lines. Keep ids and parents in mind for all three. Cherry-pick creates a new id. Revert creates a new id. Rebase creates many new ids. None of them edits an old object in place. Git always writes a new object.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Config
subtitle: Like Flipkart reading a config file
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
subtitle: Like Flipkart keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

Fetch first so origin/main is current. This output is for patches that apply cleanly. On a conflict the command stops and status looks different.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

Example output, not run in CI:

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

This is only for a personal feature branch. Do not run it on main. The lease fails when the remote changed after your last fetch.

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

Example output, not run in CI:

```output
To origin
 + a1b2c3d...b2c3d4e feature/menu -> feature/menu (forced update)
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Flipkart running one command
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
line: Rebase replays my commits onto a new base and writes new ids. | Use this as the one-sentence definition.
line: A fast-forward moves a label. A rebase writes new commits. | Use this when the two get mixed.
line: I only rebase commits that nobody else has pulled. | Use this to state the golden rule.
line: Force-with-lease checks the remote id I last fetched. | Use this instead of offering a bare force push.
line: During a rebase, ours is the branch I am rebasing onto. | Use this before touching --ours.
line: If the conflict is unclear, I abort and return to the old tip. | Use this when you are tempted to delete the rebase directory.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What a replay does.** git rebase origin/main finds the commits on your current branch that are not reachable from origin/main. It applies those patches onto the new base, one by one, in the old order. If a patch applies cleanly, Git writes a new commit. The author name often stays the same. You become the committer, and the committer date can be now. That is why the time order in the log can look odd. The parent pointer is the tip of origin/main for the first new commit, then the new commits chain together. The old ids are not visible from HEAD, but the reflog still knows them.
- **2. Rebase and merge.** A merge does not rewrite published history. It adds a new commit with two parents. You can see when the feature split and when it joined. Rebase straightens that story, as if the feature had always started from the latest main. A straight line is easier to read in review. Later it is harder to see which commits were reviewed together, unless a merge commit or the pull request record remains. The host stores the pull request separately. Git itself has no pull-request object.
- **3. Shared commits.** A normal git push is rejected when the remote has commits you do not have. That is the fast-forward rule on remote refs. After a rebase, your branch is no longer a descendant of the old remote tip, so a normal push fails. --force removes that check and writes the remote label to your new tip. Commits that existed only on the remote disappear from that branch. --force-with-lease pushes only when the remote is still on the id you saw at the last fetch. If someone else pushed, the command stops. Fetch and look at their work.
- **4. Stop or continue.** Conflict markers during a rebase are the same markers you see in a merge. The difference is that the names ours and theirs feel reversed. During a rebase, Git first checks out the onto branch and cherry-picks your commit. So --ours means the branch you are rebasing onto, and --theirs means the commit being replayed. Thinking of your own feature line as theirs is odd, but that is what the command does. Read the file. Do not run a blind --theirs. Remove the markers, test, git add, then git rebase --continue.

## Practice Questions

1. Why does rebase change the commit id?

:::answer
**Answer:** The parent is part of the commit object. A new parent produces a new hash.

1. Rebase applies the patches of the unique commits onto the new base.
2. It writes a new object and does not edit the old one.
3. The author can stay and the committer can change.
4. The old id can still be found in the reflog.

**Edges:** The tree can change too if new lines on the base combine with the patch.
:::

2. How does the history shape of rebase differ from merge?

:::answer
**Answer:** A merge keeps a join commit with two parents. A rebase makes a straight line.

1. A merge does not rewrite published commits.
2. A rebase creates new ids.
3. The end result in the files can often be the same.
4. A team needs one policy.

**Edges:** A straight line shows less about which commits were reviewed together.
:::

3. What is the golden rule?

:::answer
**Answer:** Rewrite only history that other people are not already using.

1. Local unpushed commits are fine to rebase.
2. A force push on a shared branch can erase other people's work.
3. Do not rebase a commit that a release tag already names.
4. If the branch is shared, talk first.

**Edges:** A signed commit becomes invalid after a rebase, because the signature covers the old bytes.
:::

4. What is the difference between --force and --force-with-lease?

:::answer
**Answer:** Force always overwrites the remote label. A lease does it only when the remote is still on the expected id.

1. After a rebase, a normal push is not a fast-forward.
2. --force removes that check.
3. A lease compares against the id from the last fetch.
4. Do not run either of them on main.

**Edges:** A lease can still overwrite someone else's work if you fetch and then push without reading.
:::

5. Who is ours during a rebase conflict?

:::answer
**Answer:** Ours is the branch you are rebasing onto, not your feature.

1. Git checks out the onto branch and cherry-picks your commit.
2. Theirs is the commit being replayed.
3. Read the file. Do not run a blind flag.
4. After git add, run git rebase --continue.

**Edges:** During a merge, ours is the current branch. During a rebase, the names flip.
:::

6. When should you use --abort?

:::answer
**Answer:** When the conflict does not make sense and you want the tip from before the rebase.

1. --abort moves the branch pointer back.
2. The working tree should have been clean at the start.
3. Do not delete the rebase directory by hand.
4. merge --abort does not stop a rebase.

**Edges:** Read status. If the operation is a cherry-pick, use cherry-pick --abort.
:::

## Assignment

Create two local branches. Add an extra commit on main after the feature already has one commit. On the feature, run git rebase main, using that as the base the way you would after a fetch. Use git log --oneline --graph to see that the line is straight and the ids changed. Then find the old tip in the reflog. A second time, change the same line on both sides on purpose, fix the file, add it, and run --continue. Read --force-with-lease only against a demo remote of your own. Do not run it on main. Do not rebase a company's shared repository.

## Q&A

:::qa
What does rebase do in simple words?
---
Rebase finds the commits on your branch that are not on the new base, and applies their patches onto that base one by one. Each clean patch becomes a new commit. The id changes because the parent changed. History looks straight, without a merge commit. The old commits can be found from the reflog until they expire.

Fetch first, or you replay onto a stale origin/main. The author often stays the same and you become the committer. At the end the files can look like a merge, but the objects are new. A fast-forward only moves a pointer. Rebase writes objects.
:::

:::qa
When is rebase fine, and when is it not?
---
Rebase is fine when the commits live only on your local or personal backup branch. You can straighten them before a push. Rebase is not fine when other developers have started work from those commits, or when a release tag sits on that id. A force push splits their history away from your new ids.

Keep a merge on a shared branch, or get a written team rule first. Never practice a force push on main. If you make a mistake, tell the team and show the old tip from the reflog. Do not quietly force a second time.
:::

:::qa
What does --force-with-lease protect?
---
A normal push succeeds on the remote only when it is a fast-forward. After a rebase your tip is not a descendant of the old remote tip, so the push is rejected. --force removes that check and overwrites the label. --force-with-lease overwrites only when the remote is still on the id you expect, usually the id from the last fetch.

If someone pushed in between and you have not fetched, the lease stops. If you fetch and push without reading, the lease will not save you. A lease is an expected value, not a replacement for thinking. Do not use it on main.
:::

:::qa
What are squash and fixup in an interactive rebase?
---
git rebase -i opens a todo list. squash folds a commit into the previous one and lets you keep a message. fixup also folds it but throws that commit's message away. reword only changes the message. drop removes the commit from the new history. Every action changes the id.

This is a tool for cleaning personal commits before review. Do not run it on public history. Do not run a random git commit in the middle. If status says a rebase is in progress, use --continue or --abort. Do not delete the rebase directory by hand.
:::

:::qa
How do you tell a rebase conflict apart from a merge conflict?
---
The markers look the same. The status message is different: rebase in progress, or merging. During a rebase, ours is the branch you are rebasing onto, and theirs is your commit being replayed. During a merge, when you stand on main, ours is main and theirs is the feature.

Read the file. Use --ours or --theirs only when you want the whole file from one side. Then git add, then git rebase --continue. Each commit is a separate patch, so the next conflict can appear again. If it does not make sense, --abort.
:::

:::qa
How are cherry-pick and rebase related?
---
Cherry-pick applies one commit's patch onto the current branch as a new commit. Rebase does that for every commit that is not on the base, in order. Both create new ids. Both stop on a conflict and accept --continue or --abort.

Revert is the inverse patch, as a new commit. Revert can conflict too. None of these edit an old object. If you want to copy one bug fix onto a release branch without the whole feature line, cherry-pick is the right tool. If you want the whole branch straight on the latest main, choose rebase or merge.
:::

