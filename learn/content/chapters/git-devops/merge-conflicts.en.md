---
title: "Merge Conflicts"
slug: merge-conflicts
section: git-devops
code: none
description: "What conflict markers mean, how ours and theirs flip between merge and rebase, and how to mark a file resolved."
tags: [git, conflict, merge, rebase]
---

## Introduction

A conflict does not mean Git broke. It means both branches changed the same region in different ways, and Git refuses to guess. It leaves markers in the file and asks you to choose the final text. There are three markers. The side above ======= starts at <<<<<<<, and the other side ends at >>>>>>>. Those three lines must not remain in the final file. Sometimes one side is right. Sometimes you build a new line from pieces of both. Do not commit until the markers are gone.

Merge and rebase both use markers, but the names ours and theirs do not stay the same. When you stand on main and merge a feature, ours is main and theirs is the feature. During a rebase, Git first moves onto the target branch and replays your commit, so ours is the target branch and theirs is your commit. Remember that flip, because git checkout --ours can keep the wrong side. Status lists unmerged paths. git add marks a resolved file. Then commit or merge --continue for a merge, and rebase --continue for a rebase. If it does not make sense, use --abort.

## 1. Markers

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Markers
subtitle: Like Zomato showing Markers
nodes: Start | Mid | End
captions: ours | split | theirs
pill: ok | focus
step: 1. Start | <<<<<<< starts the current side. | focus: 0
step: 2. Mid | ======= separates the two sides. | focus: 1
step: 3. End | >>>>>>> ends the incoming side. | focus: 2
:::

### 1.1 Three lines

:::steps
title: Three lines
subtitle: Like Zomato and Three lines
nodes: Start | Mid | End
captions: ours | split | theirs
pill: ok | focus
step: 1. Start | <<<<<<< starts the current side. | focus: 0
step: 2. Mid | ======= separates the two sides. | focus: 1
step: 3. End | >>>>>>> ends the incoming side. | focus: 2
:::

A conflict block looks like this. The first line is <<<<<<< HEAD or a branch name. Then comes the text the current side wants. Then =======. Then the other side's text. Then >>>>>>> feature/menu. HEAD changes meaning with the operation, so read the label and do not assume. One file can hold several blocks. Resolve each block on its own. Editor buttons show the same three parts: current, incoming, and both. Read the code before you press a button, because both buttons can be wrong when the real answer is a mix.

Leaving the markers in place because they look like comments is the most common bug. The code may even compile if a marker lands inside a string, but the logic stays broken. git diff --check reports conflict markers and some whitespace errors. Run it before you commit. The final file should contain text like <<<<<<< only when you truly want to store those characters, which almost never happens. Run the tests. If the file is a menu, both dishes stay or one stays because of a product rule, not because of a Git rule. Git only joins text. You supply the meaning.

### 1.2 Three stages in the index

:::steps
title: Three stages in the index
subtitle: Like Zomato and Three stages in the index
nodes: Base | Ours | Theirs
captions: 1 | 2 | 3
pill: ok | focus
step: 1. Base | Stage 1 is the common ancestor. | focus: 0
step: 2. Ours | Stage 2 is ours. | focus: 1
step: 3. Theirs | Stage 3 is theirs. | focus: 2
:::

During a conflict the index does not keep that path as one normal entry. It keeps three stages. Stage 1 is the base, stage 2 is ours, and stage 3 is theirs. git ls-files -u shows these unmerged entries. The file with markers in the working tree is there for you to read. When you write the final text and git add, Git stores that file as a normal stage 0 entry and clears the higher stages. That is what resolved means. Saving the file is not enough. Without add, Git still treats the path as unmerged.

git checkout --ours -- menu.txt fills the working tree from stage 2. --theirs fills it from stage 3. You still need git add afterward. That is fine when the whole file should come from one side, such as a generated file. Source code usually needs a mix, so do not throw the whole file away with checkout. git show :1:menu.txt shows the base, :2: shows ours, and :3: shows theirs. The colon-number syntax selects a stage. This plumbing helps when the markers confuse you. You can look at the base and decide whether a line was added or deleted.

## 2. Ours and theirs

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Ours and theirs
subtitle: Like Zomato showing Ours and theirs
nodes: On | In | HEAD
captions: main | feature | label
pill: ok | focus
step: 1. On | The branch you are on is ours. | focus: 0
step: 2. In | The branch you are merging in is theirs. | focus: 1
step: 3. HEAD | HEAD in the marker is usually the label for ours. | focus: 2
:::

### 2.1 Names are direct in a merge

:::steps
title: Names are direct in a merge
subtitle: Like Zomato and Names are direct in a merge
nodes: On | In | HEAD
captions: main | feature | label
pill: ok | focus
step: 1. On | The branch you are on is ours. | focus: 0
step: 2. In | The branch you are merging in is theirs. | focus: 1
step: 3. HEAD | HEAD in the marker is usually the label for ours. | focus: 2
:::

git switch main and then git merge feature/menu. In that merge, HEAD is main. The top side of the marker is main's text. The bottom side is the text from feature/menu. --ours keeps main. --theirs keeps the feature. That is correct only when you really want the whole file from one branch. In the menu example, main has rice and the feature adds dal. If you want both, keep rice and dal and remove the markers. Git will not make that product decision. Your tests can check it.

If you reverse it and merge main while standing on the feature, ours becomes the feature. The first parent becomes the feature too. So during a conflict, read the branch name in status. People often assume ours is always main. That is wrong. Ours is always the current checkout, according to the operation. Keep a team rule that features are merged into main, so the conflict happens on main and ours is main. A reverse merge confuses both the conflict and the history.

### 2.2 The names flip during rebase

:::steps
title: The names flip during rebase
subtitle: Like Zomato and The names flip during rebase
nodes: Onto | Patch | Read
captions: ours | theirs | file
pill: ok | focus
step: 1. Onto | The branch you rebase onto is ours. | focus: 0
step: 2. Patch | Your commit being replayed is theirs. | focus: 1
step: 3. Read | Read the meaning of the file before you trust the name. | focus: 2
:::

Run git rebase origin/main on the feature branch. Internally Git checks out origin/main and cherry-picks each of your commits. In a cherry-pick, the current side is the side the patch is applied onto, which is origin/main. So --ours is origin/main. Your commit, the one bringing the patch, is --theirs. This traps people more than anything else. If you run --ours because you think it means your branch, you throw your work away and keep main's text. Read the marker labels. The feature/menu side is yours, even if the command calls it theirs.

The practical advice is not to use --ours and --theirs as a shortcut unless the file is a small generated file. Open the source file, read both blocks, remember the base, and write the final text. Then search for the markers. Then git add. Then the right continue command. During a rebase the next commit can conflict again. Use the same discipline at every stop. If you get tired, --abort, make the branch shorter, and start again. Do not leave a long rebase half done and start a new merge. Finish one operation.

## 3. Marking resolved

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Marking resolved
subtitle: Like Zomato showing Marking resolved
nodes: Edit | Add | Next
captions: text | stage | op
pill: ok | focus
step: 1. Edit | First write the final text, without markers. | focus: 0
step: 2. Add | git add brings the path back to stage 0. | focus: 1
step: 3. Next | Then run continue for that same operation. | focus: 2
:::

### 3.1 add and continue

:::steps
title: add and continue
subtitle: Like Zomato and add and continue
nodes: Edit | Add | Next
captions: text | stage | op
pill: ok | focus
step: 1. Edit | First write the final text, without markers. | focus: 0
step: 2. Add | git add brings the path back to stage 0. | focus: 1
step: 3. Next | Then run continue for that same operation. | focus: 2
:::

git status tells you which operation is running. If it says merging, use git commit or git merge --continue. Both finish the merge when no unmerged path remains. The merge commit still has two parents. If it says rebasing, use git rebase --continue, which applies the next patch or finishes the rebase. The wrong continue command fails or does nothing useful. Read the message. A bare git commit in the middle of a rebase can create an extra commit. That is the same mistake people make during an interactive rebase.

If the resolution is to delete the file, use git rm path. add brings the file back. rm accepts the deletion as the resolution. A modify/delete conflict is exactly that: one side edited the file and the other removed it. You have to choose. Status can say both modified, deleted by us, or deleted by them. Us and them are the same ours and theirs. Check the operation again. A binary file does not get markers, because it has no lines. Git leaves the whole file unmerged. You choose one side and add it.

### 3.2 Check and test

:::steps
title: Check and test
subtitle: Like Zomato and Check and test
nodes: Check | Test | Status
captions: markers | meaning | clean
pill: ok | focus
step: 1. Check | git diff --check shows leftover markers. | focus: 0
step: 2. Test | Tests check that the meaning is right. | focus: 1
step: 3. Status | A clean status means no unmerged path. | focus: 2
:::

After a resolution, do three things. First, git diff --check. It reports conflict markers. Second, run the project tests or at least read the file with your eyes. Third, git status. There should be no unmerged path. Then continue. If you commit with the markers still there, that commit is a valid Git commit. Git does not stop you. Later those markers can travel all the way to production. The check is your job. You can also put the same check in CI, but catch it locally first.

git merge --abort or git rebase --abort returns the operation to the starting state, if you did not add unrelated commits in the middle. Copy your resolved text aside before an abort if it took effort, because the working tree can go back. Do not run two operations at once. If status says merging, finish that first, then think about rebase. A tool such as mergetool can open an editor. It still expects add at the end. Do not treat a tool resolution as automatic.

## 4. Conflicts that are not line edits

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Conflicts that are not line edits
subtitle: Like Zomato showing Conflicts that are not line edits
nodes: Rename | Delete | Choose
captions: both | one | you
pill: ok | focus
step: 1. Rename | Both sides renamed the file to different names. | focus: 0
step: 2. Delete | One side deleted the file and the other edited it. | focus: 1
step: 3. Choose | You choose, Git does not. | focus: 2
:::

### 4.1 Rename and delete

:::steps
title: Rename and delete
subtitle: Like Zomato and Rename and delete
nodes: Rename | Delete | Choose
captions: both | one | you
pill: ok | focus
step: 1. Rename | Both sides renamed the file to different names. | focus: 0
step: 2. Delete | One side deleted the file and the other edited it. | focus: 1
step: 3. Choose | You choose, Git does not. | focus: 2
:::

Git often detects a rename as a delete plus an add when the content is similar. If both branches renamed one file to different names, you get a rename/rename conflict. You decide which name stays, and whether both files remain. In a modify/delete, one side has work and the other side has no file. add if you want to keep the work. rm if you want it gone. These conflicts do not always show line markers. The unmerged list in status is the truth. Do not assume there is no conflict just because you opened a file and saw no <<<<<<<.

A directory conflict happens when one side created a folder and the other created a file with the same name. The filesystem cannot keep both. You change one name. A submodule or a mode change can conflict too, for example when one side set the executable bit. The mode lives in the tree entry, not only in the bytes. ls-files -u can show the mode as well. For an interview it is enough that a conflict is not only the same line. Paths, modes, and deletes are conflicts too. Resolution always brings the index back to a normal stage 0.

### 4.2 Avoiding a repeat

:::steps
title: Avoiding a repeat
subtitle: Like Zomato and Avoiding a repeat
nodes: Small | Talk | Sync
captions: branch | files | often
pill: ok | focus
step: 1. Small | A short branch conflicts less. | focus: 0
step: 2. Talk | Two people should talk when they edit the same files. | focus: 1
step: 3. Sync | Update the base often, not after a month. | focus: 2
:::

A conflict is not a weak tool. It is late integration. If a feature stays away from main for a month, the chance that the same files changed goes up. Update the base every day or every few days with a rebase or a merge. This chapter is not forcing rebase. That is team policy. The point is that a small difference is easier to resolve. Putting everything in one file, such as one giant menu file, invites conflicts. Separate files give different people different regions. That is design advice, not a Git flag.

When a conflict happens, do not write blame into the message. Both changes can be valid. The final text is the one that keeps the product correct. Explain why in a short commit message, especially when you mixed both sides. A reviewer wants the decision, not the markers. Do not turn the sample output into a company incident. Rice and dal are a demo. A real menu, real prices, and real customer files do not belong in this lesson.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is what you see when a merge on main is unfinished. UU means unmerged, both sides changed the file. The markers in the file are an example.

```bash see-conflict.sh
git status --short
git diff --check
```

Example output, not run in CI:

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

You have already removed the markers from the file. add writes stage 0. continue runs only when no unmerged path remains.

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

Example output, not run in CI:

```output
[main 9f8e7d6] Merge branch 'feature/menu'
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: A conflict means both sides changed the same region. Git will not guess. | Use this when someone says Git is broken.
line: I remove the three marker lines before I commit. | Use this as the resolution checklist.
line: git add marks the path resolved. Saving the file is not enough. | Use this when status still says unmerged.
line: During a merge on main, ours is main and theirs is the feature. | Use this before --ours in a merge.
line: During a rebase, ours is the branch I am rebasing onto. | Use this before --ours in a rebase.
line: If I am unsure, I abort instead of committing the markers. | Use this when the file still looks wrong.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Markers.** A conflict block looks like this. The first line is <<<<<<< HEAD or a branch name. Then comes the text the current side wants. Then =======. Then the other side's text. Then >>>>>>> feature/menu. HEAD changes meaning with the operation, so read the label and do not assume. One file can hold several blocks. Resolve each block on its own. Editor buttons show the same three parts: current, incoming, and both. Read the code before you press a button, because both buttons can be wrong when the real answer is a mix.
- **2. Ours and theirs.** git switch main and then git merge feature/menu. In that merge, HEAD is main. The top side of the marker is main's text. The bottom side is the text from feature/menu. --ours keeps main. --theirs keeps the feature. That is correct only when you really want the whole file from one branch. In the menu example, main has rice and the feature adds dal. If you want both, keep rice and dal and remove the markers. Git will not make that product decision. Your tests can check it.
- **3. Marking resolved.** git status tells you which operation is running. If it says merging, use git commit or git merge --continue. Both finish the merge when no unmerged path remains. The merge commit still has two parents. If it says rebasing, use git rebase --continue, which applies the next patch or finishes the rebase. The wrong continue command fails or does nothing useful. Read the message. A bare git commit in the middle of a rebase can create an extra commit. That is the same mistake people make during an interactive rebase.
- **4. Conflicts that are not line edits.** Git often detects a rename as a delete plus an add when the content is similar. If both branches renamed one file to different names, you get a rename/rename conflict. You decide which name stays, and whether both files remain. In a modify/delete, one side has work and the other side has no file. add if you want to keep the work. rm if you want it gone. These conflicts do not always show line markers. The unmerged list in status is the truth. Do not assume there is no conflict just because you opened a file and saw no <<<<<<<.

## Practice Questions

1. Which three lines are the conflict markers?

:::answer
**Answer:** <<<<<<< starts a side, ======= is the middle, and >>>>>>> ends the other side.

1. The text above the middle is the current side.
2. The text below the middle is the incoming side.
3. All three lines should leave the final file.
4. Several blocks can sit in one file.

**Edges:** Do not leave the markers because they look like comments. git diff --check can catch them.
:::

2. What does git add do during a conflict?

:::answer
**Answer:** It stores the final file at stage 0 and clears the unmerged stages.

1. Stage 1 is the base, 2 is ours, and 3 is theirs.
2. Saving in the editor alone is not resolved.
3. git ls-files -u shows unmerged entries.
4. Only after that does continue work.

**Edges:** A delete resolution uses git rm, not git add.
:::

3. Who are ours and theirs during a merge?

:::answer
**Answer:** Ours is the current branch. Theirs is the branch you are merging in.

1. If you stand on main, ours is main.
2. If feature/menu is incoming, it is theirs.
3. If you merge main while standing on the feature, ours becomes the feature.
4. --ours writes the whole file from that stage.

**Edges:** Taking a whole source file from one side is often wrong. You need a mix.
:::

4. Why does ours feel reversed in a rebase conflict?

:::answer
**Answer:** Git stands on the onto branch and cherry-picks your commit, so ours is the onto branch.

1. Your patch is called theirs.
2. --ours can throw away your feature work.
3. Read the branch name in the marker.
4. Then git rebase --continue.

**Edges:** Do not run the merge continue command during a rebase. Status names the operation.
:::

5. Why does a binary conflict not show line markers?

:::answer
**Answer:** A binary file has no lines, so Git leaves the whole file unmerged.

1. You choose one side.
2. checkout --ours or --theirs can fill the file.
3. git add is still required.
4. Trust the unmerged list in status.

**Edges:** A modify/delete may also have no markers. Choose with rm or add.
:::

6. What should you copy before an abort?

:::answer
**Answer:** The resolved text that took effort, because the working tree can return to the old state.

1. merge --abort returns the merge to the start.
2. rebase --abort returns the rebase to the start.
3. The abort of the wrong operation does not work.
4. Do not abort another person's unfinished rebase.

**Edges:** After an abort, status should be clean and the branch should be on the old tip.
:::

## Assignment

In a demo repository, give the same line of menu.txt different text on main and on feature/menu. Run the merge on main and look at the markers. Keep both rice and dal in the final file, remove all three marker lines, run git diff --check, git add, and finish the merge commit. Then make a second demo and rebase the feature so status says rebasing. That time, do not press --ours until you have read the marker label. Do not practice conflicts on a shared remote or a company repository.

## Q&A

:::qa
How do you read conflict markers?
---
One side starts at <<<<<<<, ======= is the middle, and >>>>>>> ends the other side. The text above is the current side and the text below is the incoming side. HEAD depends on the operation. One file can hold several blocks, and you resolve each one. All three marker lines must leave the final file.

The current and incoming buttons in an editor are these same sides. Both can be wrong when the answer is a mix. git diff --check can catch leftover markers. A commit that still contains markers is valid to Git, so you have to stop yourself. Tests check meaning, not only syntax.
:::

:::qa
What do the index stages hold during a conflict?
---
An unmerged path has three stages. Stage 1 is the common ancestor, stage 2 is ours, and stage 3 is theirs. git ls-files -u shows them. The marked file in the working tree is for you. git add turns the final bytes into a normal stage 0 entry and clears the higher stages. Without add, the path stays unmerged.

git show :1:path shows the base, :2: shows ours, and :3: shows theirs. That helps when you want to know whether a line was added or deleted. checkout --ours fills the file from stage 2, and you still need add. Mark a deletion with git rm.
:::

:::qa
Why is ours different in a merge and in a rebase?
---
In a merge, the branch you stand on is ours, and the branch you bring in is theirs. Merge a feature on main and ours is main. In a rebase, Git checks out the onto branch and cherry-picks your commit. The current side becomes the onto branch, so ours can be origin/main and your own patch can be theirs.

Do not read --ours as my branch. Read the name in the marker. The wrong side replaces the whole file. Source usually needs a mix. Choose a whole side only for a generated or binary file.
:::

:::qa
Which command runs after the file is resolved?
---
First run git diff --check and git status. No unmerged path should remain, and the add should already be done. If status says merging, use git merge --continue or git commit. If it says rebasing, use git rebase --continue. The wrong command does not finish the operation.

The next commit in a rebase can conflict again. Repeat the same steps. Take abort when you want the tip from the start. Copy text that took effort before you abort. Do not open two operations at once.
:::

:::qa
What is a modify/delete conflict?
---
One branch edited a file and the other deleted that path. Git does not decide whether the work stays or the file goes. Line markers often do not appear. Status says deleted by us or deleted by them. If you want the work, bring the file back and git add. If you want it gone, git rm.

In a rename/rename, both sides picked different names. In a directory conflict, one side has a folder and the other has a file of the same name. The resolution in all of these is to make the index normal again. Searching only for <<<<<<< is not the full list.
:::

:::qa
How do you keep conflicts down, without a magic tool?
---
Conflicts grow from late integration. Sync a short branch with main often, whether the team uses rebase or merge. Do not make two people share one giant file if you can avoid it. Separate files give them separate regions. That is design.

When a conflict happens, write the text that keeps the product correct instead of writing blame. Say why in the message. Rice and dal are a demo. A company's real file, price, or customer data does not belong in this exercise. You can put diff --check in CI, but the first catch is local.
:::

