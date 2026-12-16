---
title: "Git Objects"
slug: git-objects
section: git-devops
description: "Git stores file bytes, a folder listing, and each save as separate objects, and the id comes from the content."
tags: ["git", "blob", "tree", "commit"]
code: none
template: concept
---

## Why it matters

You need to know what Git writes on disk before `git commit` means anything. Without that, every save looks like a full new copy of the folder, and a rename looks expensive. An interviewer asks for the three object names and whether a branch is an object. Where you'll see this in a real job is when two people keep the same file on different branches and Git does not copy those bytes again when the content matches. This chapter is that storage.

## Definition

Git is content-addressed storage. Content-addressed means the name of an object comes from the bytes inside it, not from a counter that goes up. Three objects live in that storage. A blob is the bytes of a file, not the file name. A tree is one folder listing: each entry holds a mode, a name, and the id of an object. A commit points at one root tree, stores the author and the message, and points at parent commits.

The id is a hash of the whole object. The same bytes always produce the same id. A tiny example: two files that both contain `hello` and a newline share one blob, even when one name is `menu.txt` and the other is `notes.txt`.

## How it works

### Three objects and the hash

A blob is only content. Git stores it compressed under `.git/objects`. The hash is not a raw `sha1sum`. Git first writes a header: the word `blob`, then the size, then a null byte, then the bytes. The hash of that buffer is the id, so `git hash-object` and a raw checksum differ. An empty file still has a blob. You do not open a blob in an editor. You change a file in the working tree, and a new object is written only when the bytes change.

Change one character and a new blob appears. Change only the name and the blob is reused while a new tree is written. Two tree entries can hold the same blob id, so duplicate content does not need a full extra copy.

A tree is a snapshot of names. A regular file uses mode `100644`, an executable uses `100755`, a symlink uses `120000`, and a folder uses `040000`. A nested folder is another tree. A commit does not store every file name itself. It stores the id of the root tree. `git show` walks from the commit to the tree, then to the blob, then to the bytes.

A commit has a `tree` line, zero or more `parent` lines, an author, a committer, and a message. The first commit has no parent. Two parents means a merge commit. Author and committer can differ, because the person who wrote the change and the person who recorded the object can be two people. Change any field and the id changes. Git does not edit the old object.

### The database and reachability

The id comes from the content, so lookup uses that id. If the bytes change in silence, the id will not match. Default repos use SHA-1, and some new repos use SHA-256. `.git/objects/ab/` uses the first two hex digits as a directory. `hash-object` without `-w` only prints the id. `cat-file -t` prints the type and `-p` pretty-prints the object.

A new commit is often a loose object first. Many loose objects get slow, so Git builds a pack and can store similar bytes as a delta. `clone` and `fetch` send a pack. The id stays the same. `git gc` can drop unreachable objects. Reachable means some ref can walk the parent chain and arrive there. The reflog keeps an old id for a while. The exact number of days depends on config.

### Ref, HEAD, and the index

A branch is not an object. `refs/heads/main` holds only a commit hash. `git switch -c feature` writes a new ref and does not copy files. `main` is a convention. A tag is also a ref, but it usually stays on one commit while a branch moves forward. HEAD is normally `ref: refs/heads/main`. A commit moves the branch to the new id. A raw id makes HEAD detached, and a new commit then moves no branch until you run `git switch -c rescue`. `switch` changes the branch and `restore` changes files. The older `checkout` did both, so a wrong argument overwrote a file.

The working tree is the files on disk. The index is the snapshot for the next commit. HEAD is the current commit. `git add` updates the index. `git commit` builds the tree from the index, not straight from the working tree, so an unstaged change stays out of the commit. `refs/remotes/origin/main` is not your local branch. `git fetch` updates that label. The local branch moves when you merge or rebase. Objects with the same id are shared, which is why a new branch is cheap.

| | Blob | Tree | Commit |
| --- | --- | --- | --- |
| What it is | Bytes of a file, not the name | A folder listing | One save: tree, parents, author, message |
| Syntax | `git cat-file -t <id>` prints blob | Mode, name, and id, such as `100644` | `tree`, `parent`, then the message |
| When to use | When you need to know if content matches | When you need the name, a rename, or the mode | When you need one point in history |
| Speed or memory | Same bytes are one object, and a pack delta is smaller | A short listing, not the files themselves | Small metadata, files reached through the tree |
| Common pitfall | Treating a raw checksum as the Git id | Looking for the name inside the blob | Treating a branch as a commit object |

Pick a blob when you need the content, a tree when you need the name, and a commit when you need the point of the save, because the three answer different questions and one object does not do all three jobs.

## Example

Run `git init` in `~/demo` so the commands run inside a repo. The first command writes the blob for `hello` and a newline. `-w` saves the object. Without `-w`, `cat-file` will not find it. The text below is example output, not a live server.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

The text below is example output, not a live server.

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

The second command prints the current branch name and the root tree. The hashes will differ in your repo. The text below is example output, not a live server.

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

The text below is example output, not a live server.

```output
main
100644 blob a1b2c3d4e5f60718293a4b5c6d7e8f9012345678    README.md
040000 tree 89abcdef0123456789abcdef0123456789abcdef    src
```

The first id stays the same when the bytes are `hello` and a newline, because the hash comes from the content. The second listing shows mode, type, id, and name. `README.md` is a blob. `src` is a tree. The branch name `main` is a ref, not the id of an object.

Try it yourself. Is the name stored in the blob or in the tree, and why can `hash-object` without `-w` make `cat-file` fail?

:::answer
The name lives in the tree entry. The blob holds only bytes. Without `-w`, Git prints the id and does not write the object into the database, so `cat-file` cannot find it. You need `git init` first, then `-w`.
:::

## Common mistakes

- Assuming every commit stores a full new copy of each file. A new blob appears only when the bytes change.
- Treating `git hash-object` as a raw `sha1sum`. Git also hashes the header and the null byte.
- Calling a branch an object. A branch is a ref that stores a commit id.
- Assuming a commit reads the working tree directly. A commit writes the snapshot in the index.
- Committing on a detached HEAD, switching away, and never creating a rescue branch.

## Summary

- **Blob.** It is the object for file bytes, not the name, and the same bytes share one id.
- **Tree.** It is the listing of mode, name, and id, and a commit points at the root tree.
- **Id.** It is the hash of the header plus the bytes, so a silent edit will not match.
- **Ref.** Branches and tags are labels. HEAD usually points at a branch, not straight at a commit.
- **Index.** It is the snapshot for the next commit. `git add` fills it, and the commit writes that tree.

Next, Commits and History shows the fields of a commit, the log graph, a diff range, and the local reflog.

## Practice

1. How can two different files share one blob?

:::answer
When the bytes match, the hash with the header matches, so Git stores one object. The name and the folder do not change that id. A newline is a byte too, so `hello` and `hello` without a newline are two blobs.
:::

2. What is the difference between HEAD, the index, and the working tree?

:::answer
The working tree is your files on disk. The index is the snapshot planned for the next commit, and `git add` updates it. HEAD is the current commit, usually through the current branch. A change you did not add does not enter the commit.
:::

## Interview Q&A

:::qa
How do you explain a blob, a tree, and a commit together?
---
A blob is the object for the bytes of a file and does not store the name. A tree is a directory listing: each entry holds a mode, a name, and the id of a blob or of another tree. A commit points at the root tree, stores the author, the committer, and the message, and points at parent commits. The first commit has no parent. The same bytes produce the same id, so a new commit can reuse old blobs.
:::

:::qa
What does content addressing mean?
---
The name of an object comes from its content, not from a counter that increases. Git hashes the header and the bytes, so the same input always produces the same id. If the stored bytes change, the id will not match. Default repos use SHA-1 and some new ones use SHA-256. Pack files change the shape of storage, not the id.
:::

:::qa
What is the difference between a branch and a commit?
---
A commit is an object. Its id comes from the content and does not change. A branch is a ref, such as `refs/heads/main`, that stores only the id of the current commit. A new branch is a label on that id, not a copy of the files. When you commit, Git writes a new commit object and moves the branch label to the new id. The old object stays in the database.
:::

:::qa
What does the index store, and how does a commit read it?
---
The index is the snapshot planned for the next commit, also called the staging area. `git add` updates the index. `git commit` does not build the tree straight from the working tree. It writes the tree from the index. An unstaged change, which exists only in the working tree, does not enter the commit. `git status` compares HEAD, the index, and the working tree and reports staged and unstaged changes.
:::
