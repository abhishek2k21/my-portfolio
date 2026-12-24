---
title: "Linux Files"
slug: linux-files
section: git-devops
description: "A path leads to a file, rm removes a name, and the inode holds the data while the directory holds only the name."
tags: ["linux", "files", "inode", "find"]
code: none
template: concept
---

## Why it matters

On a server, a wrong path opens the wrong file, and `rm` never sends anything to a trash bin. Without a clear mental model, a relative path writes files into the wrong directory or an empty variable expands to `/`. Interviewers ask how absolute paths differ from relative ones, how `find` differs from `grep`, and how a hard link differs from a symlink. In production, you always verify a log or config path with `pwd` and `ls` first rather than guessing—this chapter covers files on disk, not Git objects.

## Definition

A *path* is a sequence of directory names leading to a file or folder: an *absolute path* starts at `/` and always points to the same location, whereas a *relative path* starts from your current working directory. A filename is simply an entry inside a directory, while the file's real metadata—mode, owner, size, timestamps, and data block pointers—lives in its *inode*, allowing multiple names to point to one inode.

For example, `~/demo/menu.txt` points to a file inside your home directory, whereas `menu.txt` only means that file while you are standing inside `~/demo`; after `cd`, that same relative name refers to a different location.

## How it works

### Absolute, relative, dot, and tilde

`pwd` prints your current absolute path, and `cd` moves to a directory (`cd` alone goes home, while `cd -` jumps back to the previous directory). `.` refers to the current folder, `..` to its parent, and `/` separates names. Always quote paths containing spaces like `"my notes"` so the shell does not split them into separate arguments.

Standard Linux directories follow a shared convention: `/etc` holds configuration, `/var` holds logs and changing state, `/tmp` holds temporary files, `/home` holds user directories, and `/usr` holds shared programs. Never assume a single fixed layout—check with `pwd` and `ls` first.

Dotfiles such as `.gitignore` are hidden from plain `ls` and shown with `ls -la` (`-l` for long metadata, `-a` for hidden files)—a leading dot hides a file from listings, not from permissions. Keep in mind that the shell expands `~` while non-shell runners like `cron` do not, so use `$HOME` in scripts, and either `cd` explicitly or use absolute paths so a script never writes to unexpected directories.

### Copy, move, and remove

`cp` creates an independent copy with a new inode (unless creating a hard link), and `cp -r` copies directories recursively. Within the same filesystem, `mv` simply renames the directory entry without copying data blocks, which is why moving a huge file on the same disk is instant; across different filesystems, `mv` copies the data and deletes the original. Use `mkdir -p ~/demo/notes` to create missing parent folders cleanly without erroring if they already exist.

Both `cp` and `mv` can overwrite an existing destination silently (`-i` prompts first, and a local alias may add it while a server does not). Make sure the target directory exists when moving a file into a folder.

`rm` unlinks a filename from its inode, and the kernel frees the data blocks only once the link count hits zero and no process holds the file open—servers have no recycle bin. `rm -r` deletes recursively, `rm -f` ignores missing files, and `rm -rf` combines both. A classic disaster happens when `$dir` is empty in `rm -rf "$dir/"`, turning it into `rm -rf /`. Always print the variable first, practice only inside `~/demo`, and be extra careful with `sudo rm`. Note that deleting an open log file removes its name immediately while the disk space stays occupied until the process exits.

### Read, search, and the inode

`cat` dumps small files to stdout, while `less` pages long logs and `tail -f` streams new lines live until you press Ctrl-C (never `cat` a binary file). Shell redirections control output: `>` truncates and overwrites a file, `>>` appends, and `2>` redirects errors—so a careless `>` can wipe a config file.

`find ~/demo -name '*.txt'` locates paths matching a pattern (quotes stop the shell from expanding `*` early, and `-type f` filters to regular files), whereas `grep -R -n 'dal' ~/demo` searches text inside files and prints line numbers. In short, `find` selects paths and `grep` selects content; never parse `ls` output in scripts because filenames can contain spaces.

`ls -i` displays inode numbers. `ln existing newlink` creates a *hard link*—an equal second name pointing to the exact same inode—so `rm` only drops one name and data disappears only when the last link is removed and no process holds it open. Hard links only work within the same filesystem and are disallowed on directories to prevent cycles (`mv` also preserves inodes on the same disk and allocates a new one across disks).

By contrast, `ln -s target link` creates a *symbolic link* (symlink) with its own inode storing the target path as text. If the target is deleted, the symlink breaks; a relative symlink resolves relative to the directory containing the link itself, so moving the link can break it whereas an absolute symlink stays valid until the target moves. Use `cp -a` to preserve symlinks and modes rather than copying the target's contents by mistake.

| | Hard link | Symlink |
| --- | --- | --- |
| What it is | Another name, the same inode | A separate inode that holds the target path as text |
| Syntax | `ln existing newlink` | `ln -s target link` |
| When to use | A second equal name on the same filesystem | Another disk, or a shortcut that is allowed to break |
| Speed or memory | An extra name, and the data blocks are shared | A short path string, and a follow reads the target |
| Common pitfall | `ln` fails on another disk | Moving the link breaks a relative target |

Pick a hard link when you need a second equal name on the same disk, and a symlink when the path may change or the disk differs, because a hard link shares an inode number and a symlink stores only text.

## Example

The commands run inside `~/demo`. Owner, size, and time will differ on your machine.

```bash list-demo.sh
mkdir -p ~/demo
printf 'rice\n' > ~/demo/menu.txt
ls -la ~/demo
```

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

Quotes keep the star away from the shell. 

```bash find-txt.sh
find ~/demo -type f -name '*.txt'
```

```output
/home/dev/demo/menu.txt
```

`ls -la` shows type, mode, owner, and name. `find` prints only the matching path. This is not a company disk listing.

Try it yourself. When does `rm` not erase the data at once, and where do `find` and `grep` do different work?

:::answer
`rm` removes a name. The data goes when the link count is zero and no process keeps the file open. `find` chooses a path. `grep` chooses text inside a file.
:::

## Common mistakes

- Treating a relative path as absolute. After `cd`, the same name can open another file.
- Running `rm -rf "$dir/"` when `dir` is empty. The slash becomes the root.
- Writing `~` in a script when the command does not run through a shell. Write `$HOME`.
- Parsing `ls` in a script. A name can contain a space. Use `find`.
- Calling a symlink a hard link. A symlink is a path string and it can break.

## Summary

- **Path.** An absolute path starts at `/`. A relative path starts at the current directory, and the shell expands `~`.
- **Remove.** `rm` unlinks a name. A server has no trash. Print the path before an empty variable is used.
- **Read.** `less` and `tail -f` are for a long file. `>` truncates a file.
- **Search.** `find` chooses a path. `grep` chooses content. Quotes keep the star away from the shell.
- **Inode.** A hard link is another name for the same inode. A symlink is a separate inode that holds path text.

Next, Permissions shows the `rwx` bits, what `x` means on a directory, and umask.

## Practice

1. Why does `mv` keep the inode on the same filesystem and change it on another disk?

:::answer
The inode number belongs to that filesystem. On the same disk `mv` changes the name in the directory entry and the data blocks stay. On another disk that number is not valid, so `mv` copies, creates a new inode, and removes the old name. A hard link fails on another disk for the same reason.
:::

2. Why can `find ~/demo -name *.txt` without quotes go wrong?

:::answer
The shell expands the star before the command runs. If `~/demo` already has a txt file, `find` receives a finished name instead of the pattern. Quotes carry the pattern to `find`, so `find` does the match. If nothing matches, the shell can also pass the literal `*.txt`, which is not what you meant.
:::

## Interview Q&A

:::qa
What is the difference between an absolute path and a relative path?
---
An absolute path starts at `/` and does not depend on the current directory. A relative path starts where you are standing. `.` is this folder, and `..` is the parent. `~` is a shortcut for home, but the shell expands it. A program such as cron does not open a tilde, so a script should write `$HOME`. Confirm with `pwd`, or the same script creates the file in two places when started from two directories.
:::

:::qa
Why does `rm` not send a file to the trash?
---
`rm` unlinks the name from the directory. When the link count hits zero and no process keeps the file open, the blocks can be freed. A server has no recycle bin. `rm -rf` plus an empty variable can become `/`, which is the root. Print the full path first, practice under `~/demo`, and do not experiment on the root. The name of a busy file can disappear while a process is still reading the data.
:::

:::qa
What is the difference between a hard link and a symlink?
---
A hard link is another name, the same inode, on the same filesystem. There is no original. `rm` removes one name and lowers the count. The data goes when the count is zero. A symlink is a separate inode that stores the target path as text. If the target is deleted, the link breaks. A relative symlink resolves from the directory where the link sits. Move the link and that target can be wrong. Do not call both the same kind of shortcut.
:::

:::qa
Where do `find` and `grep` do different work?
---
`find` chooses a path, a type, and a name, as in `find ~/demo -type f -name '*.txt'`. Quotes keep the star away from the shell. `grep` chooses text inside files, as in `grep -R -n 'dal' ~/demo`. Both search, and the question differs. `ls` is for a person. Do not parse `ls` in a script, because a name can contain a space. `locate` can show an old index, not a file created today.
:::
