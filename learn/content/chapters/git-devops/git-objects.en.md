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

Before `git commit` makes sense, you need to know what Git actually writes to disk. Otherwise every save looks like a full duplicate of your project folder, and renaming or sharing identical files looks expensive. Interviewers ask for the three object types and whether a branch is an object. In production, two developers can keep the same file on separate branches without Git duplicating those bytes when the content matches—this chapter explains how that storage works.

## Definition

Git is a content-addressed object store where every object's ID is computed from its contents rather than an incrementing counter. Three core object types live there: a *blob* stores a file's raw bytes (without its name), a *tree* stores a directory listing (each entry holding a mode, name, and object ID), and a *commit* points to a root tree along with parent commits, author, and message.

Because the ID is a hash of the entire object, identical bytes always produce the same ID—for example, `menu.txt` and `notes.txt` share a single blob if both contain `hello\n`.

## How it works

### Three objects and the hash

A blob holds only file bytes, compressed inside `.git/objects`. Its hash is not a raw `sha1sum`—Git prepends a header (`blob <size>\0`) before hashing, which is why `git hash-object` differs from a plain checksum. Even an empty file gets a blob. You never edit blobs directly; you edit files in the working tree, and Git writes a new blob only when the bytes change.

Change one character and a new blob is created; rename the file without changing its bytes and Git reuses the existing blob while writing only a new tree. Multiple tree entries can reference the same blob ID, avoiding duplicate storage.

A tree is a directory snapshot using standard file modes: `100644` for regular files, `100755` for executables, `120000` for symlinks, and `040000` for subdirectories (which point to nested trees). A commit does not list every file itself—it points to one root tree, and `git show` walks from commit to root tree to blobs.

Each commit stores a `tree` ID, zero or more `parent` IDs (none for the initial commit, two for a merge commit), author, committer, and message. Author and committer can differ when someone else replays or applies a change, and changing any field produces a brand-new commit ID because Git objects are immutable.

### The database and reachability

Because IDs derive from content, Git looks up objects by hash and immediately detects silent corruption (using SHA-1 by default, or SHA-256 in newer repos). `.git/objects/ab/` uses the first two hex characters as a bucket directory. `git hash-object` without `-w` only prints the ID, while `git cat-file -t` prints the type and `-p` pretty-prints the contents.

New commits start as loose objects; once many accumulate, Git packs them together and stores similar bytes as deltas for space efficiency (`clone` and `fetch` transfer packs while preserving every object ID). `git gc` eventually removes unreachable objects that no ref can reach along parent chains, though the reflog holds onto old IDs for a configured retention period.

### Ref, HEAD, and the index

A branch is not an object—`refs/heads/main` is just a small file containing a commit hash. Running `git switch -c feature` creates a new ref without copying files, and while a tag is also a ref, tags stay fixed while branches move forward. `HEAD` normally holds `ref: refs/heads/main` so committing advances the branch; pointing `HEAD` straight at a raw commit ID puts you in *detached HEAD* state, where new commits advance no branch until you save them with `git switch -c rescue`. Modern `switch` changes branches and `restore` resets files, replacing the older `checkout` that mixed both.

Finally, keep the three areas clear: the *working tree* is your files on disk, the *index* (staging area) is the snapshot for your next commit, and `HEAD` is the current commit. `git add` updates the index, and `git commit` builds the tree from the index—so unstaged edits stay out of the commit. Remote-tracking refs like `refs/remotes/origin/main` update on `git fetch`, while your local branch moves only when you merge or rebase. Because matching objects share one ID, creating branches is nearly free.

| | Blob | Tree | Commit |
| --- | --- | --- | --- |
| What it is | Bytes of a file, not the name | A folder listing | One save: tree, parents, author, message |
| Syntax | `git cat-file -t <id>` prints blob | Mode, name, and id, such as `100644` | `tree`, `parent`, then the message |
| When to use | When you need to know if content matches | When you need the name, a rename, or the mode | When you need one point in history |
| Speed or memory | Same bytes are one object, and a pack delta is smaller | A short listing, not the files themselves | Small metadata, files reached through the tree |
| Common pitfall | Treating a raw checksum as the Git id | Looking for the name inside the blob | Treating a branch as a commit object |

Pick a blob when you need the content, a tree when you need the name, and a commit when you need the point of the save, because the three answer different questions and one object does not do all three jobs.

## Example

Run `git init` in `~/demo` so the commands run inside a repo. The first command writes the blob for `hello` and a newline. `-w` saves the object. Without `-w`, `cat-file` will not find it.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

The second command prints the current branch name and the root tree. The hashes will differ in your repo. 

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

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
