---
title: "Commits and History"
slug: commits-history
section: git-devops
code: none
description: "What a commit object stores, how to read the log graph, and what a diff range and the reflog mean."
tags: [git, log, diff, reflog]
---

## Introduction

History is not a long notebook where only the last line matters. In Git, history is a directed graph of commits. Each commit points at its parent commits, so you always walk from the present toward the past. git log walks that graph. In a linear history every commit has one parent. A merge commit has two parents, so the graph shows a join there. This chapter covers the fields inside a commit, the useful log flags, the two-dot and three-dot diff, and the reflog. The reflog does not travel with a clone. It is a local diary on your machine.

Remembering log --oneline is not enough for an interview. You should be able to say why the author and the committer can differ, why HEAD~2 and HEAD^2 are different, and why git diff A...B compares from the merge base. Those three questions also show up in everyday review. When someone says old code vanished, look at the reflog first, and do not assume Git erased the commit. An unreachable commit can be removed later by gc, but it is often still in the local diary. Numbers and hashes here are demos. This is not a real changelog from a company.

## 1. Fields of a commit

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Fields of a commit
subtitle: Like Netflix showing Fields of a commit
nodes: Tree | Parent | Message
captions: root | back | why
pill: ok | focus
step: 1. Tree | The tree line is the id of the root snapshot. | focus: 0
step: 2. Parent | A parent line is the id of a previous commit. | focus: 1
step: 3. Message | The message says why the change was made. | focus: 2
:::

### 1.1 Tree, parents, and message

:::steps
title: Tree, parents, and message
subtitle: Like Netflix and Tree, parents, and message
nodes: Tree | Parent | Message
captions: root | back | why
pill: ok | focus
step: 1. Tree | The tree line is the id of the root snapshot. | focus: 0
step: 2. Parent | A parent line is the id of a previous commit. | focus: 1
step: 3. Message | The message says why the change was made. | focus: 2
:::

git cat-file -p HEAD shows a commit as text. The first line is the tree. Parent lines come next. Then come the author and the committer, with a name, an email, and a timestamp. The message follows a blank line. This is the pretty view. On disk the object is compressed. The first commit has no parent line at all. Two parents mean this is a merge commit. A third parent is possible, as in an octopus merge, but two parents are enough for daily work. Splitting the message into a subject and a body helps a team during review.

A good message says why, not only which file changed. The diff already shows what. The reason is what people forget later. Keep a one-line subject near 50 to 72 characters so the log does not cut it off. The body can hold a ticket id if the team uses one, but do not put a fake metric or private customer data in it. A commit message can be reworded later with rebase -i, but that changes the commit id. Do not casually rewrite the message of a shared commit.

### 1.2 Author and committer

:::steps
title: Author and committer
subtitle: Like Netflix and Author and committer
nodes: Author | Committer | Replay
captions: wrote | recorded | new
pill: ok | focus
step: 1. Author | The author is the person who originally wrote the change. | focus: 0
step: 2. Committer | The committer is the person who recorded this object. | focus: 1
step: 3. Replay | Rebase and cherry-pick can change the committer. | focus: 2
:::

On most commits the author and the committer are the same person, because you made the commit yourself. After a cherry-pick or a rebase, the author can stay the original person and the committer becomes the person who replayed it. There are two timestamps as well. The author date can stay original. The committer date can be the time of the replay. git log shows the author date by default, so the order can look surprising. git log --pretty=fuller shows both dates. Say this difference in an interview, because people often see only one name.

The email comes from user.name and user.email. You cannot fix a commit made with the wrong email without a rewrite, because the email is part of the commit object. Keep a local config inside the repo if you use two identities on one machine. The global config is for the whole user account. Do not invent a company email here. Use your own example address, such as dev@example.com. example.com is a domain reserved for documentation. Do not put a private mailbox in sample output.

## 2. Reading the log

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Reading the log
subtitle: Like Netflix showing Reading the log
nodes: Walk | Graph | Decorate
captions: parents | lines | refs
pill: ok | focus
step: 1. Walk | The log walks parents backward. | focus: 0
step: 2. Graph | The graph draws merges and branches as lines. | focus: 1
step: 3. Decorate | Decorate attaches branch and tag names. | focus: 2
:::

### 2.1 Graph and decorate

:::steps
title: Graph and decorate
subtitle: Like Netflix and Graph and decorate
nodes: Walk | Graph | Decorate
captions: parents | lines | refs
pill: ok | focus
step: 1. Walk | The log walks parents backward. | focus: 0
step: 2. Graph | The graph draws merges and branches as lines. | focus: 1
step: 3. Decorate | Decorate attaches branch and tag names. | focus: 2
:::

git log --oneline --graph --decorate -5 shows the last five commits in a short form. --oneline is one line per commit. --graph shows parent relationships with ASCII lines. --decorate sticks HEAD, branch, and tag names onto the commit. -5 is a count, not a date. That short view is not enough when the bug is old. git log -p shows the patch, meaning the full diff. git log -- path/file shows only commits that touch that path. That is follow-the-path history, not a full biography of the file, because renames need the separate --follow flag.

git show HEAD shows that commit's message and diff. git show HEAD:path prints the version of the file stored in that commit's tree, without changing the working tree. That helps when you want to read an old function. git blame path shows the last commit beside each line. Blame does not say who first thought of the idea. It only says which commit last touched the line. Blame can be incomplete across moves and copies. Treat it as a hint, not as a final judgment.

### 2.2 The patch of one commit

:::steps
title: The patch of one commit
subtitle: Like Netflix and The patch of one commit
nodes: Show | Stat | Name
captions: one | files | paths
pill: ok | focus
step: 1. Show | git show prints the patch of one commit. | focus: 0
step: 2. Stat | --stat shows only files and line counts. | focus: 1
step: 3. Name | --name-only shows only the paths. | focus: 2
:::

A full patch is sometimes very long. git show --stat --oneline -1 first tells you which files were touched and how many lines changed. You then decide whether to read the full diff. --name-only is enough for a review checklist. Those counts are Git's own diff numbers, not business numbers from a product. Do not turn them into a company metric. If the commit is a merge, git show can print a combined diff by default, which looks different from a normal patch. git show -m prints a separate diff against each parent.

git log -S 'functionName' is the pickaxe search. It shows commits where the number of occurrences of that string changed. That can be more precise than a text search when you are looking for the moment a function was added or deleted. -G searches the patch with a regular expression. Both flags are worth remembering, but learn a simple log -- path first. Read history in this order: the oneline graph, then the stat, then the full patch, then blame if you need one line.

## 3. Diff ranges

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Diff ranges
subtitle: Like Netflix showing Diff ranges
nodes: A..B | Base | B
captions: ends | common | branch
pill: ok | focus
step: 1. A..B | Two dots are the difference from A to B. | focus: 0
step: 2. Base | Three dots first find the merge base. | focus: 1
step: 3. B | Then the diff runs from the base to B. | focus: 2
:::

### 3.1 Two dots and three dots

:::steps
title: Two dots and three dots
subtitle: Like Netflix and Two dots and three dots
nodes: A..B | Base | B
captions: ends | common | branch
pill: ok | focus
step: 1. A..B | Two dots are the difference from A to B. | focus: 0
step: 2. Base | Three dots first find the merge base. | focus: 1
step: 3. B | Then the diff runs from the base to B. | focus: 2
:::

git diff A B, or git diff A..B, is the patch from the tree of A to the tree of B. The journey between the two commits does not matter. Only the two endpoints matter. git diff A...B uses three dots. Git first finds merge-base(A, B), the most recent commit that is an ancestor of both. It then diffs from that base to B. A pull request diff is often this shape: the work on the feature branch since it left the target, without reprinting the old history of the target. Interviewers ask for this distinction often.

If both branches have new commits after they split, a two-dot diff can mix changes from both sides. A three-dot diff shows only the work on the B side. That is why three dots are more useful during review. Look at the dot count on the command line. One extra dot changes the meaning. git merge-base A B prints that base commit. Run it yourself when a diff looks strange. Hashes here are demos too. Run the command in your own repository and compare the output.

### 3.2 Tilde and caret

:::steps
title: Tilde and caret
subtitle: Like Netflix and Tilde and caret
nodes: Tilde | Caret | First
captions: first | which | mainline
pill: ok | focus
step: 1. Tilde | HEAD~2 is the first parent of the first parent. | focus: 0
step: 2. Caret | HEAD^2 is the second parent of a merge. | focus: 1
step: 3. First | The first parent is the line of the branch that was merged into. | focus: 2
:::

HEAD~1 is the first parent of the current commit. HEAD~2 is the first parent of that parent. A tilde always walks the first-parent chain. HEAD^1 is also the first parent, so HEAD~1 and HEAD^1 are the same commit. HEAD^2 exists only when the commit has two parents. It is the second parent, the branch that was merged in. The first parent is the branch you were on when you merged, often main. git log --first-parent shows only that line and hides the small commits of the side branch. That is a clean way to read release history.

If you use HEAD^2 on a normal commit, Git reports an error, because a second parent does not exist. That error is worth remembering. It does not mean the syntax is nonsense. It means the commit is not a merge. The range A..B has a different meaning in the log than in diff. git log A..B is the commits reachable from B and not reachable from A. That is a set difference, not a tree diff. In an interview, say that a log range selects commits and a diff range compares trees. Both use dots, and the jobs differ.

## 4. The reflog is local

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: The reflog is local
subtitle: Like Netflix showing The reflog is local
nodes: Move | Local | Expire
captions: action | machine | days
pill: ok | focus
step: 1. Move | Each time HEAD moves, the reflog writes a line. | focus: 0
step: 2. Local | This diary is not copied into a clone. | focus: 1
step: 3. Expire | Old lines can expire. | focus: 2
:::

### 4.1 A diary of HEAD

:::steps
title: A diary of HEAD
subtitle: Like Netflix and A diary of HEAD
nodes: Move | Local | Expire
captions: action | machine | days
pill: ok | focus
step: 1. Move | Each time HEAD moves, the reflog writes a line. | focus: 0
step: 2. Local | This diary is not copied into a clone. | focus: 1
step: 3. Expire | Old lines can expire. | focus: 2
:::

git reflog shows moves of HEAD: commit, switch, rebase, reset. Each line has a short id, such as HEAD@{1}. That is a previous position. If you reset to the wrong place, the reflog can still hold the old id. git switch -c rescue HEAD@{1} then creates a branch at that point. This recovery is local. The same reflog will not be on another laptop. git clone does not copy the reflog. Do not tell a team chat that the remote has the same diary. The remote has only the refs that were pushed.

The reflog does not last forever. Git expires old entries, often on the order of 90 days, and unreachable commits can be removed by gc after that. The exact number of days depends on config, so do not treat a number as a law. The idea is that there is a recovery window, not a permanent archive. After you damage a shared branch, the reflog helps only on the machine that made the move. Other people still have the commit only if they fetched it. That is why rewriting published history is expensive.

### 4.2 Reset and recover

:::steps
title: Reset and recover
subtitle: Like Netflix and Reset and recover
nodes: Soft | Mixed | Hard
captions: keep | default | discard
pill: ok | focus
step: 1. Soft | A soft reset moves HEAD and keeps the index. | focus: 0
step: 2. Mixed | A mixed reset also moves the index to that commit. | focus: 1
step: 3. Hard | A hard reset also overwrites the working tree. | focus: 2
:::

Remember git reset in three modes. --soft only moves the branch pointer. The index and the files stay as they are, so the changes remain staged. The default is mixed. It moves the pointer and the index to that commit, but leaves the working-tree files in place. --hard makes all three match that commit. Work that was never in HEAD or the index can disappear in a hard reset. The reflog can save commit moves. It does not save edits that were never committed if a hard reset overwrites them.

git restore and git switch are safer than reset when you only want to change one file or one branch. reset can move the branch pointer, so a wrong argument changes where history currently sits. In modern Git, use reset when you really intend to move that pointer. For an everyday file undo, git restore -- path is the better command. In an interview, say the table of three modes, then add the warning that a hard reset discards uncommitted work. Try it in a demo repository, not on a shared branch.

## 5. Commands and config

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Config
subtitle: Like Netflix reading a config file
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
subtitle: Like Netflix keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a demo history. Hashes and messages in your repository will differ. The graph shows a fork when a merge or a branch exists.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

Example output, not run in CI:

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Three dots diff from the merge base to the feature. Two dots go directly from the tree of main to the tree of the feature.

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

Example output, not run in CI:

```output
c7d8e9f0123456789abcdef0123456789abcdef01
diff --git a/menu.txt b/menu.txt
index 1111111..2222222 100644
--- a/menu.txt
+++ b/menu.txt
@@ -1 +1,2 @@
 rice
+dal
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Netflix running one command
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
line: A commit stores one tree, its parents, and the message. | Use this as the short definition of a commit.
line: The log walks parent links from now back to the past. | Use this when someone expects the log to start at the first commit.
line: Two dots compare two trees. Three dots start at the merge base. | Use this when a review diff looks larger than the branch.
line: HEAD~2 follows the first parent twice. HEAD^2 is the second parent. | Use this when the two spellings get mixed.
line: The reflog is local. A clone does not copy it. | Use this when someone hopes the remote still has their reset.
line: A hard reset can discard work that was never committed. | Use this before suggesting reset --hard.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Fields of a commit.** git cat-file -p HEAD shows a commit as text. The first line is the tree. Parent lines come next. Then come the author and the committer, with a name, an email, and a timestamp. The message follows a blank line. This is the pretty view. On disk the object is compressed. The first commit has no parent line at all. Two parents mean this is a merge commit. A third parent is possible, as in an octopus merge, but two parents are enough for daily work. Splitting the message into a subject and a body helps a team during review.
- **2. Reading the log.** git log --oneline --graph --decorate -5 shows the last five commits in a short form. --oneline is one line per commit. --graph shows parent relationships with ASCII lines. --decorate sticks HEAD, branch, and tag names onto the commit. -5 is a count, not a date. That short view is not enough when the bug is old. git log -p shows the patch, meaning the full diff. git log -- path/file shows only commits that touch that path. That is follow-the-path history, not a full biography of the file, because renames need the separate --follow flag.
- **3. Diff ranges.** git diff A B, or git diff A..B, is the patch from the tree of A to the tree of B. The journey between the two commits does not matter. Only the two endpoints matter. git diff A...B uses three dots. Git first finds merge-base(A, B), the most recent commit that is an ancestor of both. It then diffs from that base to B. A pull request diff is often this shape: the work on the feature branch since it left the target, without reprinting the old history of the target. Interviewers ask for this distinction often.
- **4. The reflog is local.** git reflog shows moves of HEAD: commit, switch, rebase, reset. Each line has a short id, such as HEAD@{1}. That is a previous position. If you reset to the wrong place, the reflog can still hold the old id. git switch -c rescue HEAD@{1} then creates a branch at that point. This recovery is local. The same reflog will not be on another laptop. git clone does not copy the reflog. Do not tell a team chat that the remote has the same diary. The remote has only the refs that were pushed.

## Practice Questions

1. How many parents does a merge commit have?

:::answer
**Answer:** A merge commit has at least two parents. The first commit in a repository has zero.

1. A normal commit points at one parent.
2. A merge joins two lines of work.
3. The first parent is usually the branch you were on.
4. The second parent is the branch that was merged in.

**Edges:** An octopus merge can have more than two parents. Two are enough for everyday work.
:::

2. What is the difference between HEAD~2 and HEAD^2?

:::answer
**Answer:** A tilde walks the first-parent chain. A caret selects the second parent.

1. HEAD~1 and HEAD^1 are both the first parent.
2. HEAD~2 is the first parent of the first parent.
3. HEAD^2 exists only on a merge commit.
4. On a normal commit, HEAD^2 produces an error.

**Edges:** git log --first-parent hides the small commits of a side branch and shows the main line.
:::

3. Why are git diff A..B and git diff A...B different?

:::answer
**Answer:** Two dots compare the endpoints. Three dots diff from the merge base to B.

1. A..B goes directly from the tree of A to the tree of B.
2. Three dots first find a base, the same idea as git merge-base.
3. The diff then runs from that base to B.
4. During review, three dots show the feature work on its own.

**Edges:** If both branches moved forward, a two-dot diff can mix changes from both sides.
:::

4. When do the author and the committer differ?

:::answer
**Answer:** On a rebase or a cherry-pick, the author can stay original and the committer can become the person who replayed it.

1. Both fields live inside the commit object.
2. On a normal local commit the two are the same.
3. A replay can also keep a different author date.
4. git log --pretty=fuller shows both dates.

**Edges:** The email is part of the commit. Fixing a wrong email needs a rewrite, and a rewrite changes the id.
:::

5. Why does the reflog not travel with a clone?

:::answer
**Answer:** The reflog is a local diary of HEAD moves. Git does not push it or clone it.

1. Each switch, commit, reset, and rebase can write a line.
2. HEAD@{1} is the name of a previous position.
3. The same file is not on another laptop.
4. The remote has only the refs that were pushed.

**Edges:** Entries expire. There is a recovery window, not a permanent backup.
:::

6. What is the difference between git reset --hard and git reset --soft?

:::answer
**Answer:** Soft only moves the branch pointer. Hard changes the pointer, the index, and the working tree.

1. Soft leaves the changes staged.
2. Mixed, which is the default, also moves the index.
3. Hard overwrites files so they match that commit.
4. Uncommitted edits can disappear in a hard reset.

**Edges:** The reflog can save committed moves. It does not save edits that were never committed and that a hard reset overwrote.
:::

## Assignment

Create a demo repository with three commits. Run git log --oneline --graph --decorate and write, in your own words, the parent of each commit. Then run git show --stat -1 and git rev-parse HEAD~1. Make a merge so one commit has two parents, and try HEAD^2 only on that merge. Also note the error from the same command on a normal commit. Find your switch and commit lines in the reflog. Do not use a company repository. Write the hashes from your own demo.

## Q&A

:::qa
What is inside a commit object?
---
A commit object stores the id of one root tree, zero or more parent ids, an author, a committer, and a message. The author and the committer each have a timestamp. The message comes after a blank line. The first commit has no parent. A merge commit has two or more parents. The id is derived from these fields, so changing the message or the email changes the id.

The list of files is not stored as plain text inside the commit. The commit only points at the root tree, and the tree links names to blobs. git cat-file -p HEAD shows this structure as pretty text. On disk that same object is compressed.
:::

:::qa
How does git log walk the graph?
---
The log starts at the current commit and follows parent pointers backward. A linear history is one straight chain. A merge has two parents, so --graph draws two lines there. --oneline is one short line. --decorate attaches branch and tag names. -n limits the count.

git log -- path shows only commits that changed that path. Renames need --follow. git log -p shows the patch. git log --first-parent hides the detail of a side branch and shows the line where the merges landed. All of these views are the same graph.
:::

:::qa
How should you remember a two-dot diff versus a three-dot diff?
---
git diff A..B is the direct difference of two trees, from A to B. The commits in between do not matter. git diff A...B first finds the merge base, then diffs from that base to B. A pull request often shows the three-dot shape, so the old history of the target branch does not appear again in review.

If both A and B moved forward, a two-dot diff can mix changes from both sides into one patch. Three dots show only the new work on B. git merge-base A B prints that base. The log range A..B is a different thing: it is a set of commits, not a tree diff.
:::

:::qa
How does the reflog help after a reset?
---
The reflog keeps older positions of HEAD. After a wrong git reset, HEAD@{1} or another old line can still point at the commit where you were. git switch -c rescue HEAD@{1} turns that point into a branch, so the commit stays reachable. This works only when the move happened on this machine.

Clone and push do not copy the reflog. Entries expire later. A hard reset does not save edits that were never committed. For committed history, the reflog is a recovery window. Do not treat it as a permanent backup, and do not experiment with reset on a shared branch.
:::

:::qa
What is the difference between git show and git log -p?
---
git show prints one commit, HEAD by default, with its message and patch. git log -p prints patches for many commits by walking the parent chain. When you want the latest change, show is enough. When you want the sequence, use log -p, often with a path limit.

On a merge commit, show can print a combined diff. git show -m gives a separate diff against each parent. --stat works with both commands and shows only file counts. Those counts are not business metrics. They are only the line counts of this patch.
:::

:::qa
Why is the first parent special?
---
When you stand on main and merge a feature, the first parent of the merge commit is the old tip of main. The second parent is the tip of the feature. git log --first-parent uses that convention to show only the main line. A tilde walks that same chain, so HEAD~3 is three first parents back, not three arbitrary commits.

This breaks when people merge in the other direction, for example by merging main into the feature and then fast-forwarding. Then the first parent is not the one you expected. A team should keep the merge direction consistent. The meaning of history depends on the order of the parents.
:::

