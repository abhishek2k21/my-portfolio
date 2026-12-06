---
title: "Branching and Merging"
slug: branching-merging
section: git-devops
code: none
description: "A branch is only a pointer, why a fast-forward differs from a three-way merge, and what the two parents of a merge commit say."
tags: [git, branch, merge, fast-forward]
---

## Introduction

Creating a branch is not a copy of the project. git switch -c feature/menu writes a new ref that points at the current commit. The files stay where they are. That is why a branch is cheap and you can keep several features on separate labels. A merge joins those labels into one history. Sometimes Git only slides the label forward. That is a fast-forward. Sometimes both sides have new commits, so Git does a three-way merge from the merge base and can write a new merge commit. Those are the two paths in this chapter.

In daily work, first check which branch you are on. HEAD should name a branch, not a detached hash, when you are saving new work. Then create the feature branch, commit, and come back to main to merge. --no-ff forces a merge commit when you want history to show that the feature was its own line. --ff-only refuses the merge when a fast-forward is not possible. These flags are team policy. Git does not have one single correct answer. Conflicts are in the next chapter. Here, assume the same lines were not edited on both sides.

## 1. A branch is a pointer

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: A branch is a pointer
subtitle: Like Swiggy showing A branch is a pointer
nodes: Now | Label | Files
captions: commit | ref | same
pill: ok | focus
step: 1. Now | A new branch is created at the current commit. | focus: 0
step: 2. Label | Only an id is written under refs/heads. | focus: 1
step: 3. Files | The working-tree files are not copied. | focus: 2
:::

### 1.1 A label, not a copy

:::steps
title: A label, not a copy
subtitle: Like Swiggy and A label, not a copy
nodes: Now | Label | Files
captions: commit | ref | same
pill: ok | focus
step: 1. Now | A new branch is created at the current commit. | focus: 0
step: 2. Label | Only an id is written under refs/heads. | focus: 1
step: 3. Files | The working-tree files are not copied. | focus: 2
:::

git branch feature/menu also creates the ref, but it does not switch you onto that branch. git switch -c does both jobs at once: it writes the ref and moves HEAD onto that ref. After that, your new commits move that label forward. main stays on the old commit until you switch back. Two labels can therefore stand on one commit. Git does not create two project folders on disk. .git/objects shares the same objects. That is why thousands of branches are practical in one repository.

A branch name is a team convention. feature/menu, fix/empty-cart, or release/1.2 can all be valid. A slash is only part of the name, not a special folder trick, even though Git may store refs like folders. main is not a special object. The older default was master. A protected branch is a setting on the host, not a Git object. On your machine you can still move main. Remote protection comes in the pull-request chapter. Here, understand the local pointer.

### 1.2 switch and restore

:::steps
title: switch and restore
subtitle: Like Swiggy and switch and restore
nodes: Switch | Restore | Checkout
captions: branch | file | old
pill: ok | focus
step: 1. Switch | switch moves HEAD to another branch. | focus: 0
step: 2. Restore | restore brings a file back from the index or from HEAD. | focus: 1
step: 3. Checkout | The older checkout command did both jobs. | focus: 2
:::

git switch main works when the working tree is clean, or when the local edits can also apply on that branch. If a local edit would conflict, Git refuses the switch. Commit first, or set the edits aside with git stash. A stash is a stack of temporary commits. git stash pop brings those edits back later. Do not treat the stash as a backup. It is local too, and a wrong pop can conflict. In an interview, call switch a branch change and restore a file change.

git checkout still works, but it used to mean both a branch switch and a file restore. People therefore overwrote a file with the wrong argument. The newer split reduces that mistake. git restore --source=HEAD -- menu.txt makes the file match the last commit. Without --source, restore writes the file from the index. That can remove an uncommitted edit. Put the path after -- so Git does not treat it as a branch name. Learn checkout if you already have the habit, but prefer the newer names.

## 2. Fast-forward

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Fast-forward
subtitle: Like Swiggy showing Fast-forward
nodes: Ancestor | Move | History
captions: behind | pointer | line
pill: ok | focus
step: 1. Ancestor | The target commit is an ancestor of your branch. | focus: 0
step: 2. Move | Git does not write a new merge object. | focus: 1
step: 3. History | History stays one straight line. | focus: 2
:::

### 2.1 Only the label moves forward

:::steps
title: Only the label moves forward
subtitle: Like Swiggy and Only the label moves forward
nodes: Ancestor | Move | History
captions: behind | pointer | line
pill: ok | focus
step: 1. Ancestor | The target commit is an ancestor of your branch. | focus: 0
step: 2. Move | Git does not write a new merge object. | focus: 1
step: 3. History | History stays one straight line. | focus: 2
:::

A fast-forward happens when main is directly behind the feature. The feature has the commits that come after main, and main has no new commit of its own. Git moves the main pointer to the tip of the feature. No merge commit is created. The objects already exist. Only the ref changes. This is common when you created the feature, nobody else touched main, and you merge back. The result looks, in the shape of history, as if you had committed on main directly.

git merge --ff-only allows only that case. If a fast-forward is not possible, the command fails instead of quietly creating a merge commit. That is useful in a rebase workflow when you do not want a surprise merge commit. The default merge fast-forwards when it can, and does a three-way merge when both sides have commits. Learn your team's default. Do not say in an interview that every merge creates a merge commit. That happens only when a fast-forward is impossible, or when you pass --no-ff.

### 2.2 --no-ff

:::steps
title: --no-ff
subtitle: Like Swiggy and --no-ff
nodes: Flag | Join | Topic
captions: force | commit | group
pill: ok | focus
step: 1. Flag | --no-ff refuses a fast-forward. | focus: 0
step: 2. Join | Git still writes a merge commit. | focus: 1
step: 3. Topic | That commit makes the feature commits visible as one group. | focus: 2
:::

git merge --no-ff feature/menu always creates a merge commit, even when a fast-forward is possible. The first parent is the old tip of main. The second parent is the tip of the feature. Later, git log --first-parent shows only the main line, and you can see each feature land as one commit. Teams prefer this when release notes need feature boundaries. The extra commit makes history a little noisy. Both choices are valid. The policy should be consistent, so fast-forward and --no-ff do not mix at random.

Git suggests a merge commit message, such as Merge branch feature/menu. You can edit it. The message changes the id, so do not casually reword it later if the commit has been pushed. At merge time Git uses the ort strategy. That is the modern default in place of the older recursive strategy. You do not need to memorize the strategy code. It is enough that Git combines the diffs of both sides from the merge base. If the same lines changed, the command stops. That is the next chapter.

## 3. Three-way merge

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Three-way merge
subtitle: Like Swiggy showing Three-way merge
nodes: Base | Ours | Theirs
captions: ancestor | here | in
pill: ok | focus
step: 1. Base | The base is the common ancestor of both branches. | focus: 0
step: 2. Ours | Ours is the branch you are standing on. | focus: 1
step: 3. Theirs | Theirs is the branch you are merging in. | focus: 2
:::

### 3.1 The merge base

:::steps
title: The merge base
subtitle: Like Swiggy and The merge base
nodes: Base | Ours | Theirs
captions: ancestor | here | in
pill: ok | focus
step: 1. Base | The base is the common ancestor of both branches. | focus: 0
step: 2. Ours | Ours is the branch you are standing on. | focus: 1
step: 3. Theirs | Theirs is the branch you are merging in. | focus: 2
:::

A three-way merge uses three trees, not two. The first tree is the merge base. The second is ours, the current branch. The third is theirs, the branch you are merging in. Git takes the diff from the base to ours and the diff from the base to theirs. It then combines the two diffs. If different places changed, both edits apply. If the same lines changed, you get a conflict. Comparing only the two latest files would be wrong, because you would not know who added a line and who removed it. The base is that missing information.

The merge base is usually the commit where the feature split away. If more merges happened in between, the base is less obvious. git merge-base main feature/menu prints the id. Look at it when a merge looks strange. In a recursive history there are sometimes several base candidates. Git handles them. You do not need to prove the algorithm. You need to say that without a base Git cannot combine the edits safely. You also need to say that a conflict does not mean Git is broken. It means both people touched the same region.

### 3.2 Work on both sides

:::steps
title: Work on both sides
subtitle: Like Swiggy and Work on both sides
nodes: Main | Feature | Result
captions: moved | moved | join
pill: ok | focus
step: 1. Main | Main also has a new commit. | focus: 0
step: 2. Feature | The feature has different commits. | focus: 1
step: 3. Result | The result is a new commit with two parents. | focus: 2
:::

When a fast-forward is not possible, the merge creates a new commit. Its tree is the combined result. Its first parent is the current branch and its second parent is the incoming branch. The working tree matches that combined tree when there is no conflict. The index is updated too. You do not type a separate commit command, because the merge commits by itself when everything is clean. If you pass --no-commit, Git combines the files and leaves the commit to you. That is useful when you want to test the result once.

After the merge, deleting the feature branch is safe if its commits are reachable from the merge. git branch -d feature/menu deletes only when Git believes the branch is merged. -D deletes without that check. The remote branch is separate. git push origin --delete feature/menu removes the remote label. Objects stay as long as some ref holds them. The merge commit holds them. Deleting the branch therefore does not erase the feature code, as long as the merge commit is on main.

## 4. After the merge

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: After the merge
subtitle: Like Swiggy showing After the merge
nodes: First | Second | Log
captions: ours | theirs | first-parent
pill: ok | focus
step: 1. First | The first parent is the line you were on. | focus: 0
step: 2. Second | The second parent is the line that came in. | focus: 1
step: 3. Log | --first-parent hides the side detail. | focus: 2
:::

### 4.1 What two parents mean

:::steps
title: What two parents mean
subtitle: Like Swiggy and What two parents mean
nodes: First | Second | Log
captions: ours | theirs | first-parent
pill: ok | focus
step: 1. First | The first parent is the line you were on. | focus: 0
step: 2. Second | The second parent is the line that came in. | focus: 1
step: 3. Log | --first-parent hides the side detail. | focus: 2
:::

Two parents matter because a later revert and bisect depend on them. git revert of a merge commit asks for -m 1, which means treat the first parent as the mainline and undo the other side. The wrong -m can turn history around. Bisect also follows parents while it searches for a bug. If you reverse the merge direction, the first parent is no longer the release line. Merge the feature into main, and be careful about repeatedly merging main into the feature and then fast-forwarding. Keep the team rule simple.

After a merge, git log --oneline --graph shows two lines meeting at one node. That node is the merge commit. Its tree is already combined, so the files have one version at that node. The parents say which two histories produced that version. When you read the graph, treat a star or a line as a commit and a label as a ref. Demo output may name the ort strategy. Remembering that name is optional. What matters is whether the merge created a new commit object or only moved a pointer.

### 4.2 Deleting a branch

:::steps
title: Deleting a branch
subtitle: Like Swiggy and Deleting a branch
nodes: Merged | Force | Remote
captions: -d | -D | push
pill: ok | focus
step: 1. Merged | -d deletes when the branch is already merged. | focus: 0
step: 2. Force | -D skips that check. | focus: 1
step: 3. Remote | The remote label is removed with a separate command. | focus: 2
:::

Deleting a local branch does not erase commits while they stay reachable from another ref. If you never merged and you use -D, the commits can sit in the reflog for a while and then become unreachable. Look at git log of that branch before -D. -d is the safer default. Git itself says the branch is not fully merged. Do not ignore that warning unless you mean to throw the work away. Deleting a shared remote branch affects the team. Ask first.

git status and git branch tell you where you are. git branch -vv also shows upstream tracking, such as origin/feature/menu. Tracking means the default remote branch for pull and push. The tracking ref is a remote-tracking ref, which fetch updates. Do not confuse it with your local branch. Local feature/menu does not move until you merge, rebase, or pull. This chapter stops at the local merge. Remote review is in the pull-request chapter. Conflict markers open in the next chapter too.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

The feature/menu branch needs a commit first, and the working tree should be clean. This output appears when Git creates a merge commit. A fast-forward does not print the ort line.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

Example output, not run in CI:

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

--ff-only fails when the two branches hold different commits. That is the safety check when you do not want a merge commit.

```bash ff-only.sh
git merge --ff-only feature/menu
```

Example output, not run in CI:

```output
fatal: Not possible to fast-forward, aborting.
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: A branch is a label on a commit, not a copy of the folder. | Use this when someone thinks a branch duplicates the project.
line: A fast-forward only moves the branch pointer. | Use this when no merge commit appears.
line: A three-way merge needs the base, ours, and theirs. | Use this when someone compares only the two latest files.
line: The first parent is the branch you were on. | Use this before talking about revert -m.
line: --no-ff records a merge even when a fast-forward is possible. | Use this when the team wants feature boundaries.
line: Deleting a merged branch removes the label, not the commits. | Use this when someone fears the code vanished.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A branch is a pointer.** git branch feature/menu also creates the ref, but it does not switch you onto that branch. git switch -c does both jobs at once: it writes the ref and moves HEAD onto that ref. After that, your new commits move that label forward. main stays on the old commit until you switch back. Two labels can therefore stand on one commit. Git does not create two project folders on disk. .git/objects shares the same objects. That is why thousands of branches are practical in one repository.
- **2. Fast-forward.** A fast-forward happens when main is directly behind the feature. The feature has the commits that come after main, and main has no new commit of its own. Git moves the main pointer to the tip of the feature. No merge commit is created. The objects already exist. Only the ref changes. This is common when you created the feature, nobody else touched main, and you merge back. The result looks, in the shape of history, as if you had committed on main directly.
- **3. Three-way merge.** A three-way merge uses three trees, not two. The first tree is the merge base. The second is ours, the current branch. The third is theirs, the branch you are merging in. Git takes the diff from the base to ours and the diff from the base to theirs. It then combines the two diffs. If different places changed, both edits apply. If the same lines changed, you get a conflict. Comparing only the two latest files would be wrong, because you would not know who added a line and who removed it. The base is that missing information.
- **4. After the merge.** Two parents matter because a later revert and bisect depend on them. git revert of a merge commit asks for -m 1, which means treat the first parent as the mainline and undo the other side. The wrong -m can turn history around. Bisect also follows parents while it searches for a bug. If you reverse the merge direction, the first parent is no longer the release line. Merge the feature into main, and be careful about repeatedly merging main into the feature and then fast-forwarding. Keep the team rule simple.

## Practice Questions

1. Why does a new branch not copy the files?

:::answer
**Answer:** A branch is a ref that stores an existing commit id. The objects are already in the database.

1. git switch -c writes the ref and moves HEAD onto it.
2. The working tree stays the same until new commits exist.
3. Two branches can stand on the same commit.
4. A new commit moves only the branch that is current.

**Edges:** git branch creates the name but does not switch. -c does both.
:::

2. When does a fast-forward happen?

:::answer
**Answer:** When the current branch is a direct ancestor of the target, Git only moves the pointer.

1. No new merge object is created.
2. History stays one straight line.
3. --ff-only allows only this case.
4. If both sides have commits, a fast-forward fails.

**Edges:** --no-ff creates a merge commit even when a fast-forward is possible.
:::

3. Which three trees does a three-way merge use?

:::answer
**Answer:** The merge base, the current branch, and the incoming branch.

1. The base is the common ancestor where the histories split.
2. Git takes the diff from the base to ours and from the base to theirs.
3. Different regions both apply.
4. The same lines produce a conflict.

**Edges:** Comparing only the two latest files does not say whether a line was added or deleted.
:::

4. Who is the first parent of a merge commit?

:::answer
**Answer:** The branch you were standing on when the merge happened, often main.

1. The second parent is the incoming feature.
2. git log --first-parent shows the first line.
3. git revert -m 1 treats the first parent as the mainline.
4. The reverse direction changes what the first parent means.

**Edges:** Merging main into the feature and then fast-forwarding can reverse the first-parent story.
:::

5. What is the difference between git branch -d and -D?

:::answer
**Answer:** -d deletes when the branch is merged. -D deletes without that check.

1. Merged commits stay reachable from the merge commit.
2. -D can leave work only in the reflog.
3. A remote branch is not removed by a local -d.
4. git push origin --delete removes the remote label.

**Edges:** Confirm with the team before deleting a shared remote branch. Practice on a local demo branch.
:::

6. Why were switch and restore split apart?

:::answer
**Answer:** The older checkout changed branches and files. The wrong argument could overwrite a file.

1. switch is only for HEAD and branches.
2. restore writes a file from HEAD or from the index.
3. Write the path after --.
4. checkout still works, but it is mixed.

**Edges:** A switch can stop on a dirty working tree. Commit or stash first.
:::

## Assignment

In a demo repository, keep one commit on main. Create feature/menu, add one line, commit, switch back to main, and run git merge feature/menu. See whether it fast-forwarded. Then make a new demo where main and the feature both have different commits, and run the merge again. Write the parents from git log --oneline --graph --decorate. Try --no-ff once. Delete the branch with -d and confirm that the file is still visible from the merge commit. Do not do this on a shared remote.

## Q&A

:::qa
Why do people call a branch a pointer?
---
A branch is a file or a packed-refs line that holds a commit id. A new branch writes that id in a second place. Files and blobs are not copied. When you commit, Git creates a new commit object and updates the id stored by the current branch. Other branches stay on the old id.

That is why a branch is cheap. Thousands of labels can share one object database. main is not a different type. A protected branch is a host rule. Local Git does not know the remote is blocking pushes until a push is rejected.
:::

:::qa
What is the difference between a fast-forward and a real merge?
---
In a fast-forward, the current branch is an ancestor of the target. Git only moves the pointer. No new commit object is created. History stays straight. A real merge happens when both branches have different commits. Git combines three trees and writes a merge commit with two parents.

--ff-only allows nothing except a fast-forward. --no-ff creates a merge commit even when a fast-forward is possible. The default sits in the middle: move the pointer when you can, otherwise create a merge commit. A team needs one policy.
:::

:::qa
Why is the merge base necessary?
---
If Git looked only at the two latest files, it would not know whether a line was in the base and someone removed it, or it was absent from the base and someone added it. The merge base is the third tree. Git builds the diff from the base to ours and from the base to theirs. Different regions combine safely. The same region becomes a conflict.

git merge-base main feature prints the id. It is usually the commit where the feature started. Merges in between can make the base harder, but the idea stays the same. A conflict does not mean the tool failed. It means both sides touched the same part.
:::

:::qa
When is it safe to delete the feature branch after a merge?
---
When the feature commits are reachable from the merge commit, removing the label does not erase the code. git branch -d performs that check. git push origin --delete removes the remote label, not the local objects, while remote history still holds them. -D skips the check. Without a merge, -D can leave the work only in the reflog.

Talk to the team before deleting a shared branch. Practice -d on a local demo. After the delete, look at the file from git log on main. It should still be in the merge tree.
:::

:::qa
What is the ort strategy, and how much should you know?
---
ort is Git's modern default merge strategy. The older default was recursive. Both do a three-way merge: combine the base, ours, and theirs. You do not need to memorize the source code. The name is optional in an interview. What matters is that Git joins line-level diffs from the base and stops on the same region.

The strategy changes only when you pass -s. Leave the default for an everyday merge. If the output says Merge made by the ort strategy, the merge created a commit and did not fast-forward.
:::

:::qa
Why does a switch stop on a dirty tree?
---
A switch changes the branch and makes the working tree match that branch's files. If your unsaved or uncommitted edits would collide with that change, Git does not overwrite them. It stops. You can commit, or set the edits aside with git stash, and then switch.

A stash is a temporary local stack, not a backup. A pop can also conflict. When edits do not conflict, a switch sometimes carries them along. Check status anyway. Keep restore separate from switch. restore writes a file and does not change the branch.
:::

