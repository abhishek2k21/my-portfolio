---
title: "Git Objects"
slug: git-objects
section: git-devops
code: none
description: "How Git stores a blob, a tree, and a commit as separate objects, and why a branch is only a label."
tags: [git, blob, tree, commit]
---

## Introduction

Git does not store your project as one big zip of the latest files. It stores small objects in the hidden .git directory. Three objects belong on a whiteboard. A blob holds the bytes of one file and does not hold the file name. A tree is a directory listing that points at blobs and at other trees by their ids. A commit points at one root tree, stores the author, the committer, and the message, and points at parent commits. The id of an object is a hash of that object. The same bytes always produce the same id, so Git can reuse an object instead of copying it.

If you only remember a vague save button, the interview answer stays fuzzy. Say the three names and say what each one points at. A branch is not an object. A branch is a small movable label that stores one commit hash. HEAD is a pointer too. It usually stores the name of the current branch, and that branch stores the current commit. When you change a file and commit, Git writes a new blob, a new tree, and a new commit. Old objects stay until no ref can reach them. This chapter inspects those objects with plumbing commands. It does not start a server.

## 1. Three objects

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Three objects
subtitle: Like Google showing Three objects
nodes: Bytes | Name | Hash
captions: file | tree | id
pill: ok | focus
step: 1. Bytes | The blob holds only the bytes of the file. | focus: 0
step: 2. Name | The file name lives in a tree, not in the blob. | focus: 1
step: 3. Hash | The same bytes mean the same blob id. | focus: 2
:::

### 1.1 What a blob stores

:::steps
title: What a blob stores
subtitle: Like Google and What a blob stores
nodes: Bytes | Name | Hash
captions: file | tree | id
pill: ok | focus
step: 1. Bytes | The blob holds only the bytes of the file. | focus: 0
step: 2. Name | The file name lives in a tree, not in the blob. | focus: 1
step: 3. Hash | The same bytes mean the same blob id. | focus: 2
:::

A blob is the content of one file, not its name. Git compresses the blob and stores it under .git/objects. The hash is not a hash of the raw file alone. Git first builds a header, the word blob, the size, a null byte, then the bytes, and hashes that whole object. That is why git hash-object does not match a raw checksum of the file. If two files have the same bytes, they share one blob even when the names differ. A rename that does not change the bytes writes a new tree and reuses the blob.

Do not say in an interview that Git stores a fresh full copy of every file on every commit. Git writes a new blob only when the bytes change. A small formatting edit still changes the bytes, so a new blob is written. An empty file has a blob too, because content of size zero is still an object. You do not edit a blob in place. You edit the file in the working tree, and Git writes a new object. The old blob can stay on disk until some commit still uses it, or until garbage collection removes it.

### 1.2 What a tree and a commit point at

:::steps
title: What a tree and a commit point at
subtitle: Like Google and What a tree and a commit point at
nodes: Tree | Commit | Parent
captions: names | root | history
pill: ok | focus
step: 1. Tree | A tree links a name to a blob or to another tree. | focus: 0
step: 2. Commit | A commit points at the root tree only. | focus: 1
step: 3. Parent | The parent pointer walks history backward. | focus: 2
:::

A tree is the snapshot of one folder. Each entry has a mode, a name, and an object id. A regular file uses mode 100644, an executable uses 100755, a symlink uses 120000, and a folder uses 040000. A nested folder is a separate tree object. The root tree is the top folder of the project. A commit stores that root tree id, not a private list of every file. When you run git show, Git walks from the commit to the tree, from the tree to the blob, and then shows the bytes. Remember that chain in words.

A commit object has a tree line, zero or more parent lines, an author, a committer, and a message. The first commit has no parent. A merge commit has two or more parents. The author and the committer can differ, for example after a rebase, because a replay can change the committer. The message comes after a blank line. The branch is not the name of this commit. The branch is a ref that holds this commit id. The next commit gets a new id and the branch label moves forward. The old commit id stays valid.

## 2. The object database

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: The object database
subtitle: Like Google showing The object database
nodes: Header | SHA | Reuse
captions: prefix | hash | same
pill: ok | focus
step: 1. Header | The header is the kind, the size, and a null byte. | focus: 0
step: 2. SHA | The id is the hash of the header plus the bytes. | focus: 1
step: 3. Reuse | The same object is not stored twice. | focus: 2
:::

### 2.1 Content addressing

:::steps
title: Content addressing
subtitle: Like Google and Content addressing
nodes: Header | SHA | Reuse
captions: prefix | hash | same
pill: ok | focus
step: 1. Header | The header is the kind, the size, and a null byte. | focus: 0
step: 2. SHA | The id is the hash of the header plus the bytes. | focus: 1
step: 3. Reuse | The same object is not stored twice. | focus: 2
:::

Git is content-addressed storage. The id comes from the content, not from a central counter. You find an object by that id. Changing the id means changing the content. Someone cannot silently edit the stored object, because the id would no longer match. Default repositories use SHA-1. Newer repositories can use SHA-256. In an interview, name the algorithm, but do not confuse the design with the hash function. The design is that the name is derived from the content. The folder .git/objects/ab/cdef uses the first two hex digits as a directory.

hash-object without -w does not write the object into the database. It only prints the id. cat-file works only when the object already exists in the repository. That is why the sample command includes -w. Run it only when you are inside a Git repository. The id is a well known tutorial value, because the bytes hello plus a newline, wrapped in the blob header, hash to that id. A different file hashes to a different id. Nothing here is a real commit id from a company. The point is the mechanism.

### 2.2 Loose objects and pack files

:::steps
title: Loose objects and pack files
subtitle: Like Google and Loose objects and pack files
nodes: Loose | Pack | Gc
captions: file | bundle | clean
pill: ok | focus
step: 1. Loose | A new object is often its own small file. | focus: 0
step: 2. Pack | A pack stores many objects in one file. | focus: 1
step: 3. Gc | git gc can remove unreachable objects. | focus: 2
:::

When you commit, Git often writes a loose object first. A loose object is one small compressed file under .git/objects. Many loose objects get slow, so Git packs them into a pack file. A pack can use deltas, which means similar objects are stored as differences. git clone and git fetch send pack files, not one file per object. You do not need the binary pack format for an interview. Remember that the id stays the same while the storage shape can change.

git gc runs garbage collection. An object that no ref can reach may fall out of the pack and be deleted later. The reflog can still keep that object reachable, so a mistaken commit does not vanish at once. Reachable means you can walk from a branch, a tag, or HEAD back through parents to that object. After a force push the old commit can disappear from the remote, while the local reflog may keep it for a while. Do not make a habit of running gc by hand every day. Git runs it when it needs to.

## 3. Refs and HEAD

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Refs and HEAD
subtitle: Like Google showing Refs and HEAD
nodes: Commit | Branch | HEAD
captions: object | ref | current
pill: ok | focus
step: 1. Commit | The commit object stays in the database. | focus: 0
step: 2. Branch | The branch stores that commit id. | focus: 1
step: 3. HEAD | HEAD says which branch you are on. | focus: 2
:::

### 3.1 A branch is a label

:::steps
title: A branch is a label
subtitle: Like Google and A branch is a label
nodes: Commit | Branch | HEAD
captions: object | ref | current
pill: ok | focus
step: 1. Commit | The commit object stays in the database. | focus: 0
step: 2. Branch | The branch stores that commit id. | focus: 1
step: 3. HEAD | HEAD says which branch you are on. | focus: 2
:::

refs/heads/main can be a file that contains only a commit hash, or one line in packed-refs. Creating a branch does not copy files. git switch -c feature writes a new ref that points at the current commit. main is not a special object. It is a convention. The older default name was master. Both are only refs. A tag is a ref too, but a tag usually stays on one commit while a branch moves forward. An annotated tag is also its own object. The difference between a branch and HEAD is enough for now.

HEAD is normally a symbolic ref, such as ref: refs/heads/main. When you commit, Git moves the current branch to the new commit. HEAD still points at the branch. That is why people say you are on main. If you point HEAD at the raw id of an older commit, you are on a detached HEAD. A commit then does not move a branch, because no branch is current. The new commit is attached only to HEAD. It can be lost when you switch away, unless you created a branch for it.

### 3.2 Detached HEAD

:::steps
title: Detached HEAD
subtitle: Like Google and Detached HEAD
nodes: Hash | HEAD | Branch
captions: raw | now | save
pill: ok | focus
step: 1. Hash | HEAD can hold a commit hash directly. | focus: 0
step: 2. HEAD | Then no branch is current. | focus: 1
step: 3. Branch | git switch -c saves that commit on a branch. | focus: 2
:::

A detached HEAD is not a bad state. You use it to inspect an older commit. Making a new commit there is risky only if you never create a branch. git switch -c rescue creates a branch at the current commit, even when HEAD is detached. After that, the commit stays reachable. git checkout used to do both jobs. Today git switch and git restore are separate commands. switch changes the branch. restore changes files. In an interview the older checkout command is still understood, but name the newer split so you do not mix file restore with a branch switch.

A remote-tracking ref, such as refs/remotes/origin/main, is a label too. It is not your local branch. git fetch updates that label. Your local main does not move until you merge or rebase. That is why fetch and pull are different. pull fetches and then merges or rebases. Objects are shared as long as their ids match. Two people can use the same blob from different commits. That is why Git can branch history without copying the whole directory. The new branch is another label on an existing commit.

## 4. Three trees

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Three trees
subtitle: Like Google showing Three trees
nodes: Work | Index | HEAD
captions: files | stage | last
pill: ok | focus
step: 1. Work | The working tree is the files you see in the editor. | focus: 0
step: 2. Index | The index is the snapshot the next commit will record. | focus: 1
step: 3. HEAD | HEAD is the tree of the last commit. | focus: 2
:::

### 4.1 Working tree and index

:::steps
title: Working tree and index
subtitle: Like Google and Working tree and index
nodes: Work | Index | HEAD
captions: files | stage | last
pill: ok | focus
step: 1. Work | The working tree is the files you see in the editor. | focus: 0
step: 2. Index | The index is the snapshot the next commit will record. | focus: 1
step: 3. HEAD | HEAD is the tree of the last commit. | focus: 2
:::

Remember Git's three trees, even though the word tree is also the name of an object. The working tree is your files on disk. The index, also called the staging area, is the planned snapshot of the next commit. HEAD is the commit that is current. git add updates the index. git commit builds a tree from the index, not directly from the working tree. A change you did not add does not enter the commit. git status compares the three. Staged means the index differs from HEAD. Unstaged means the working tree differs from the index.

git add -p lets you choose hunks, not the whole file. That helps when one file holds two unrelated edits. A commit should be small and about one topic, because later revert and review stay easier. That is a style rule, not a law of Git. One commit can hold many files when they serve one task. An empty commit is possible, but you rarely need one. If status is clean and nothing is staged, Git refuses to commit unless you explicitly allow an empty commit.

### 4.2 Plumbing commands

:::steps
title: Plumbing commands
subtitle: Like Google and Plumbing commands
nodes: hash-object | cat-file | rev-parse
captions: id | read | resolve
pill: ok | focus
step: 1. hash-object | hash-object builds a blob id from bytes. | focus: 0
step: 2. cat-file | cat-file shows the type or the pretty content. | focus: 1
step: 3. rev-parse | rev-parse resolves a name to a commit id. | focus: 2
:::

Porcelain commands are the ones people run every day: status, commit, log, switch. Plumbing commands read objects directly: hash-object, cat-file, rev-parse, update-ref. You do not have to work only with plumbing in an interview, but the names explain the mechanism. cat-file -t prints the type, such as blob, tree, or commit. cat-file -p pretty-prints the object. A tree pretty-print shows mode, type, hash, and name. A commit pretty-print shows tree, parent, author, and message. That text is a human view, not the raw binary storage format.

rev-parse HEAD prints the raw commit id. rev-parse --abbrev-ref HEAD prints the branch name, or HEAD when you are detached. HEAD^{tree} is the root tree of the current commit. That syntax resolves the commit first, then takes its tree. Hashes in the example output are demos. Do not treat them as a real object from a company. When you run the command yourself, your repository ids will differ. If cat-file says the object is missing, you are outside a repository, you forgot -w, or the id was copied wrong.

## 5. Commands and config

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Config
subtitle: Like Google reading a config file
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
subtitle: Like Google keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

You need a repository after git init. -w saves the object. Without -w, cat-file cannot find it. The hash is the known blob id of hello plus a newline.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

Example output, not run in CI:

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

HEAD^{tree} is the root tree of the current commit. The hashes below are demos, not real objects from a company.

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

Example output, not run in CI:

```output
main
100644 blob a1b2c3d4e5f60718293a4b5c6d7e8f9012345678    README.md
040000 tree 89abcdef0123456789abcdef0123456789abcdef    src
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Google running one command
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
line: A blob stores file bytes, not the file name. | Use this when someone asks what a blob holds.
line: A tree maps names to blobs and to other trees. | Use this when someone asks where the file name lives.
line: A commit points at one root tree and at its parents. | Use this when someone asks what a commit stores.
line: A branch is a movable label on a commit. | Use this when someone calls a branch a copy of the files.
line: The index is the snapshot the next commit records. | Use this when someone asks what git add changes.
line: Same bytes always produce the same object id. | Use this when someone asks why Git can reuse a file.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three objects.** A blob is the content of one file, not its name. Git compresses the blob and stores it under .git/objects. The hash is not a hash of the raw file alone. Git first builds a header, the word blob, the size, a null byte, then the bytes, and hashes that whole object. That is why git hash-object does not match a raw checksum of the file. If two files have the same bytes, they share one blob even when the names differ. A rename that does not change the bytes writes a new tree and reuses the blob.
- **2. The object database.** Git is content-addressed storage. The id comes from the content, not from a central counter. You find an object by that id. Changing the id means changing the content. Someone cannot silently edit the stored object, because the id would no longer match. Default repositories use SHA-1. Newer repositories can use SHA-256. In an interview, name the algorithm, but do not confuse the design with the hash function. The design is that the name is derived from the content. The folder .git/objects/ab/cdef uses the first two hex digits as a directory.
- **3. Refs and HEAD.** refs/heads/main can be a file that contains only a commit hash, or one line in packed-refs. Creating a branch does not copy files. git switch -c feature writes a new ref that points at the current commit. main is not a special object. It is a convention. The older default name was master. Both are only refs. A tag is a ref too, but a tag usually stays on one commit while a branch moves forward. An annotated tag is also its own object. The difference between a branch and HEAD is enough for now.
- **4. Three trees.** Remember Git's three trees, even though the word tree is also the name of an object. The working tree is your files on disk. The index, also called the staging area, is the planned snapshot of the next commit. HEAD is the commit that is current. git add updates the index. git commit builds a tree from the index, not directly from the working tree. A change you did not add does not enter the commit. git status compares the three. Staged means the index differs from HEAD. Unstaged means the working tree differs from the index.

## Practice Questions

1. Does the file name live in the blob or in the tree?

:::answer
**Answer:** The name lives in the tree. The blob stores only bytes.

1. Treat the blob as the object for file content.
2. Git hashes those bytes together with a header.
3. A tree entry stores the mode, the name, and the blob id.
4. A rename writes a new tree and can reuse the blob.

**Edges:** If the bytes change by even one character, Git writes a new blob. If only the name changes, the blob can stay the same.
:::

2. Which object does a commit point at?

:::answer
**Answer:** A commit points at the root tree, and also at its parents.

1. The root tree is the snapshot of the top folder.
2. The tree links folders and files by their ids.
3. The first commit has no parent.
4. A merge commit has two or more parents.

**Edges:** The author and the committer can differ. Both fields live on the commit object, not on the tree.
:::

3. How can two different files share one blob?

:::answer
**Answer:** When the bytes match, the id matches, so Git stores one object.

1. Both files must have the same content byte for byte.
2. The name and the folder do not change the id.
3. Two tree entries can store the same blob id.
4. Duplicate content therefore does not create another full copy.

**Edges:** A newline is a byte too. The word hello and that word plus a newline are different blobs.
:::

4. Why is a branch not an object?

:::answer
**Answer:** A branch is a ref, a label that stores a commit id.

1. The object database holds blobs, trees, and commits.
2. refs/heads/main stores only that commit id.
3. A new branch does not copy files.
4. The next commit moves the label to the new id.

**Edges:** A tag is a ref too, but it usually stays on one commit. An annotated tag is a separate object.
:::

5. What is the difference between HEAD, the index, and the working tree?

:::answer
**Answer:** HEAD is the last commit, the index is the next snapshot, and the working tree is your files.

1. What you see in the editor is the working tree.
2. git add updates the index.
3. git commit builds the tree from the index.
4. An unstaged change is in the working tree, not in the index.

**Edges:** If you save a file and do not add it, the commit ignores that change.
:::

6. Why can hash-object without -w make cat-file fail?

:::answer
**Answer:** Without -w, Git prints the id and does not save the object.

1. The id is computed from the header plus the bytes.
2. -w writes the loose object under .git/objects.
3. cat-file can read only a stored object.
4. That is why the sample command uses -w.

**Edges:** You need a repository first. In a completely empty folder these commands fail until you run git init.
:::

## Assignment

Create a temporary folder and run git init. Put the word hello in a file, with a newline, and print its blob id with git hash-object -w --stdin. Then run cat-file -t and cat-file -p. Put the same bytes in a second file and hash it again. The two ids should match. Change one character and print a third id. In your notes, write three lines: what a blob stores, where a tree keeps the name, and why a branch is not an object. Do not clone a company repository and paste private hashes here.

## Q&A

:::qa
How would you explain a blob, a tree, and a commit together?
---
A blob is the object for a file's bytes. The name is not inside it. A tree is a directory: each entry stores a mode, a name, and the id of a blob or of another tree. The root tree is the top of the project. A commit points at that root tree, stores the author and the message, and points at parent commits. The first commit has no parent. A merge commit has several parents.

When the content stays the same, the id stays the same, so Git does not copy the object again. A new commit often reuses old blobs with a new tree. A branch is not an object in that chain. A branch is a label that sits on a commit id and moves when the next commit is made.
:::

:::qa
What does content addressing mean?
---
Content addressing means the name of an object comes from its content, not from an incrementing number. Git hashes a header plus the bytes. The same input always yields the same id. If stored bytes were altered, the id would not match, so corruption can be detected. The folder layout under .git/objects uses the first two hex digits.

The hash function is a detail. Older repositories use SHA-1 and some new ones use SHA-256. The design is the same in both. hash-object without -w only prints the id. The object is saved when -w is set or when a commit writes it. Pack files hold many objects together, but they do not change the ids.
:::

:::qa
What is the difference between a branch and a commit?
---
A commit is an object. It holds a tree, parents, an author, a committer, and a message. Its id comes from that content and does not change. A branch is a ref, such as refs/heads/main, which stores only the current commit id. A new branch is a copy of that id, not a copy of the files.

When you commit, Git writes a new commit object and moves the branch label to the new id. The old commit remains in the database. HEAD usually stores the branch name. On a detached HEAD, HEAD holds the commit id directly, so a new commit does not move a branch unless you run switch -c.
:::

:::qa
What does the index store?
---
The index, or staging area, is the snapshot of the next commit. git add updates paths and blob ids there. git commit builds the tree from that index. Working-tree edits that were not added do not enter the commit. That is why status shows two parts: staged and unstaged.

Three things are compared. HEAD is the last commit. The index is the planned commit. The working tree is the files in the editor. git add -p can stage only some hunks of a file. This three-tree picture explains why saving a file and making a commit are not the same step.
:::

:::qa
What is a pack file at a high level?
---
A loose object is one small file for one object. Too many loose files get slow. A pack file stores many objects together and can use deltas for similar content. git fetch and git clone transfer packs. The object id stays the same inside a pack.

git gc can delete unreachable objects, but the reflog keeps them reachable for a while. You do not need to write the binary pack format. For an interview it is enough to say that the storage shape can change while the content address does not.
:::

:::qa
What happens if you commit on a detached HEAD and then switch away?
---
A detached HEAD means HEAD does not point at a branch. It points directly at a commit. You can still create a new commit there. That commit is tied to HEAD, but not to a branch ref. As soon as you switch to another branch, HEAD moves to that branch.

The new commit can become unreachable. The reflog may still show it, so do not assume it was deleted at once. git switch -c name creates a branch at that commit and saves it. A detached HEAD is fine for reading history. If you need to keep the work, create a branch first.
:::

