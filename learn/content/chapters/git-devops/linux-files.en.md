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

On a server the wrong path opens the wrong file, and `rm` does not send anything to a trash bin. Miss that and a relative path will create the file in another directory, or an empty variable will touch the root. An interviewer asks how absolute differs from relative, how `find` differs from `grep`, and how a hard link differs from a symlink. Where you'll see this in a real job is when a log or a config path is confirmed with `pwd` first, not assumed. This chapter is the tree on disk, not a Git object.

## Definition

A path is a list of folders that leads to one file or directory. An absolute path starts at `/` and always means the same place. A relative path starts at the current directory. The name is an entry in a directory. The real metadata lives in the inode: mode, owner, size, timestamps, and pointers to the data blocks. Two names can point at one inode.

A tiny example: `~/demo/menu.txt` is a file inside the home directory. `menu.txt` is that same file only while you stand in `~/demo`. After `cd`, the same relative name can mean somewhere else.

## How it works

### Absolute, relative, dot, and tilde

`pwd` prints the absolute path of the current directory. `cd` moves into that directory. `cd` with no argument goes home. `cd -` returns to the previous directory. `.` is this folder and `..` is the parent. `/` is the separator between names. Put a name that contains a space in quotes, such as `"my notes"`. Without quotes the shell builds two arguments.

`/etc` holds config, `/var` holds logs and changing data, `/tmp` is temporary, `/home` holds users, and `/usr` holds shared programs. That layout is a convention, not one project's private map. Look with `pwd` and `ls` before you assume a log path.

A hidden file name starts with a dot, such as `.gitignore`. `ls` does not show it. `ls -la` does. `-l` shows owner, size, and time. `-a` includes hidden names. Starting with a dot does not make a file secret. The mode is the topic of the next chapter. The shell expands `~`. Cron, or any program that does not run through a shell, does not open a tilde. Write `$HOME` in a script. A relative path changes after `cd`. Inside a script, `cd` first or write an absolute path, or the same script creates the file in two places when you start it from two directories.

### Copy, move, and remove

`cp` makes a new copy, a separate inode, unless you create a hard link. `cp -r` copies a directory recursively. On the same filesystem `mv` often changes only the name and does not copy the data. Across filesystems `mv` copies and then removes the old name. That is why a large `mv` on the same disk is cheap. `mkdir -p ~/demo/notes` creates the folders in between and does not error when they already exist. Without `-p`, `mkdir` fails on a missing parent.

`cp` and `mv` can replace the destination. `-i` asks first, and a laptop alias may add it when the server does not. Pass an existing directory when the file should land inside a folder.

`rm` unlinks a name. When the link count hits zero and no process keeps the file open, the blocks can be freed. A server has no recycle bin. `rm -r` removes a tree. `rm -f` does not error on a missing file. `rm -rf` joins both. The classic bug: the variable is empty and you run `rm -rf "$dir/"`. An empty value plus a slash becomes `/`, which is the root. Print the path first. Write the full path under `~/demo`. Do not practice on the root. `sudo rm` runs with root rights, so it is more dangerous. The name of a busy file can disappear while the disk stays in use until the process exits.

### Read, search, and the inode

`cat` writes a short file to stdout. For a long log, use `less`, and use `tail -f` while a process is still writing. Ctrl-C stops the follow. Do not `cat` a binary. `>` truncates a file, `>>` appends, and `2>` sends errors aside. The shell does the redirect, so a wrong `>` can wipe a config.

`find ~/demo -name '*.txt'` searches the tree for txt files. The quotes exist so the shell does not expand the star first. `-type f` means only files. `grep -R -n 'dal' ~/demo` searches text inside files and shows the line number. `find` chooses paths. `grep` chooses content. Do not parse `ls` in a script, because a name can contain a space.

`ls -i` shows the inode number. `ln existing newlink` creates a hard link. Both names are equal. There is no original. `rm` removes one name and lowers the count. The data goes when the count is zero and no open handle remains. A hard link works only inside the same filesystem, because the inode number belongs to that filesystem. A hard link to a directory is normally not allowed, to avoid cycles. On the same disk `mv` keeps the inode. On another disk a new inode is created.

`ln -s target link` creates a symlink. The inode is different. Its data is the text of the target path. If the target is deleted, the link breaks. A relative symlink resolves from the directory where the link itself sits, not from your current directory. Move the link and the relative target can break. An absolute symlink stays stable until the absolute path of the target changes. `cp -a` preserves links and modes as far as it can. A careless `cp` can copy the target instead of the link.

| | Hard link | Symlink |
| --- | --- | --- |
| What it is | Another name, the same inode | A separate inode that holds the target path as text |
| Syntax | `ln existing newlink` | `ln -s target link` |
| When to use | A second equal name on the same filesystem | Another disk, or a shortcut that is allowed to break |
| Speed or memory | An extra name, and the data blocks are shared | A short path string, and a follow reads the target |
| Common pitfall | `ln` fails on another disk | Moving the link breaks a relative target |

Pick a hard link when you need a second equal name on the same disk, and a symlink when the path may change or the disk differs, because a hard link shares an inode number and a symlink stores only text.

## Example

The commands run inside `~/demo`. Owner, size, and time will differ on your machine. The text below is example output, not a live server.

```bash list-demo.sh
mkdir -p ~/demo
printf 'rice\n' > ~/demo/menu.txt
ls -la ~/demo
```

The text below is example output, not a live server.

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

Quotes keep the star away from the shell. The text below is example output, not a live server.

```bash find-txt.sh
find ~/demo -type f -name '*.txt'
```

The text below is example output, not a live server.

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
