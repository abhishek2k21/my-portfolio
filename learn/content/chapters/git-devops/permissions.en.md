---
title: "Permissions"
slug: permissions
section: git-devops
description: "The mode says who can read, write, or execute, and x on a directory means enter, not run."
tags: ["linux", "chmod", "umask", "permissions"]
code: none
template: concept
---

## Why it matters

A wrong file mode can expose a secret to other users or block you from running your own script. If you only reach for `chmod 777`, you leave scripts world-writable for anyone on the machine to alter. Interviewers ask what `644` and `755` mean and what `x` means on a directory. In production, SSH rejects a private key with loose permissions, and a shared directory without the sticky bit lets one user delete another user's files—this chapter explains how the kernel checks those bits.

## Definition

A file's *mode* controls who can read (`r`), write (`w`), or execute (`x`) across three slots: *user* (the owner), *group* (the file's assigned group), and *other* (everyone else). `ls -l` prints the file type followed by those nine permission bits, and the kernel evaluates only the single matching slot rather than combining them.

For example, `-rw-r--r--` is a regular file where the owner can read and write (`4+2=6`), while group and other can only read (`4`), giving mode `644`.

## How it works

### Numbers and one slot

Each permission has a numeric weight: `r` is `4`, `w` is `2`, and `x` is `1`, so adding them gives `7` (`rwx`), `6` (`rw-`), `5` (`r-x`), `4` (`r--`), or `0` (`---`). `644` lets the owner read/write while everyone else reads; `755` adds execute for everyone; and `600` restricts read/write strictly to the owner—where secrets belong. `chmod 644 file` sets all three slots numerically, while symbolic mode like `chmod u+x file` adds execute just for the owner (`u` user, `g` group, `o` other, `a` all).

The first character in `ls -l` is the entry type (`-` regular file, `d` directory, `l` symlink), followed by the three slots. The kernel checks from left to right and stops at the first match: if you are the owner, only the user slot applies; otherwise if you belong to the file's group, only the group slot applies; otherwise *other* applies. Because only one slot is checked, an owner without `r` cannot read a file even if *other* has `r` (`root` bypasses most checks). Always test on one file before running `chmod -R`, and master these three digits before tackling special bits like setuid, setgid, and sticky.

### x on a directory, and x on a file

A directory is a table of filenames: `r` lets you list names with `ls`, `x` lets you traverse the directory (`cd` into it or open a known file), and `w` lets you add or remove names. Having `r` without `x` shows filenames but blocks opening them; having `x` without `r` lets you open a known path while blocking `ls`. On a file, `x` means execute; on a directory, `x` is the gate to enter.

Because `w` on a directory controls its name table, it lets a user delete files inside even if they don't own them. The *sticky bit* (`t`, as in `/tmp`'s `drwxrwxrwt`) restricts that so only the file owner, directory owner, or `root` can remove a name.

`chmod u+x ~/demo/deploy.sh` lets the kernel run `./deploy.sh` directly via its shebang (`#!/bin/sh`), whereas `bash deploy.sh` works without `x` because `bash` reads the file as input. Notice you type `./deploy.sh` because `PATH` intentionally excludes the current directory so a local file cannot hijack system commands.

### Owner and umask

`chown dev:dev file` sets both owner and group (`chown :dev` changes just the group), and only `root` can reassign ownership to another user. Run `id` to check your user and groups against `ls -l` when debugging permissions.

When programs create files, they request base mode `666` for files and `777` for directories, and the kernel masks out bits set in `umask`: `umask 022` strips write from group and other, yielding `644` for files and `755` for directories (new files never get `x` automatically since `666` lacks it), while `umask 077` yields `600` and `700`. Because `umask` is a per-process setting—and `cron` or other shells may have different defaults—set `umask` explicitly in scripts or run `chmod` afterward.

Use `644` for data files, `755` for programs, and `600` for secrets—never paste `777`, which lets any local user modify a script you run. Fix wrong permissions with `chmod`, not `rm`.

| | File | Directory |
| --- | --- | --- |
| What it is | The mode of the bytes | The mode of a table of names |
| Syntax | `chmod 644 file` or `chmod u+x file` | `chmod 755 dir`, and a final `t` for sticky |
| When to use | Read, write, or run a program | List, enter, or add and remove a name |
| Speed or memory | `x` lets the kernel exec | `x` traverses the path, it does not list |
| Common pitfall | `777` lets someone else change the script | `w` can remove another file's name |

Pick `644` for a data file, `755` for a program, and `600` for a secret, because `x` on a directory means enter rather than run, and `777` opens the door to writes.

## Example

In `~/demo` the script shows `644` first, then `754`. Owner and time will differ on your machine. This is not the mode of a key file.

```bash chmod-demo.sh
mkdir -p ~/demo
printf '#!/bin/sh\necho demo\n' > ~/demo/deploy.sh
chmod 644 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
chmod 754 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
```

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
```

`umask` shows the process, not the mode of a file. 

```bash show-umask.sh
umask
```

```output
0022
```

`754` means `rwxr-xr--`. `0022` means write for group and other is removed from a new file. The first line is `644`, and the second gives the owner execute.

Try it yourself. What is the difference between only `x` and only `r` on a directory, and why does `022` make a new file `644`?

:::answer
Only `x` enters by a known name, and does not list. Only `r` shows names, and does not open the file. Base `666` has no `x`. `022` removes write for group and other, so `644` remains.
:::

## Common mistakes

- Treating `chmod 777` as a safe default. Anyone can change the file.
- Reading `x` on a directory as running a program. It means enter the path.
- Mixing the owner slot with other. The kernel chooses only one slot.
- Treating umask as `chmod` on an existing file. Umask shapes a future create.
- Leaving a secret at `644`. Other users on that machine can read the file.

## Summary

- **Slots.** Only one of user, group, and other applies. `r` is 4, `w` is 2, and `x` is 1.
- **Numbers.** `644` is data, `755` is a program, and `600` is a secret. `u+x` does not touch the other bits.
- **Directory.** `r` lists, `x` enters, and `w` adds or removes a name. The sticky bit stops another person's name.
- **Run.** The kernel asks for `x`. `bash file` can run by reading. `./` is separate from PATH.
- **Umask.** `022` makes a new file `644` and a directory `755`. It is a property of the process.

Next, Processes shows the PID, a background job, and SIGTERM and SIGKILL.

## Practice

1. How do you write `-rwxr-xr--` as a number, and what can other not do?

:::answer
The owner is `7`, the group is `5`, and other is `4`, so the mode is `754`. Other can read. Other cannot write and cannot execute. The group can read and execute, and cannot write. The type character is not part of this number.
:::

2. What can happen on `/tmp` if the sticky bit is missing?

:::answer
Write on a directory allows removing a name, without writing the bytes of the file. Without the sticky bit, a member can unlink another user's file. `t` limits that: you can remove your own name, not someone else's, aside from the owner and root.
:::

## Interview Q&A

:::qa
What do `644`, `755`, and `600` mean?
---
`r` is 4, `w` is 2, and `x` is 1. `644` gives the owner read and write, and gives group and other only read. `755` also gives the owner execute, and gives the others read and execute. `600` gives read and write only to the owner. Keep a data file at `644`, a program at `755`, and a secret at `600`. Do not leave `777`, because anyone can change the content. The kernel chooses only one of the user, group, and other slots.
:::

:::qa
How do `r`, `w`, and `x` on a directory differ from a file?
---
A directory is a table of names. `r` lists, `x` enters the path, and `w` adds or removes a name. Only `r` shows names and does not open a file. Only `x` opens a file by a known name and does not let `ls` run. `x` on a file is for running a program. Write on a directory is delete, not an edit of the bytes. The sticky bit stops removal of another user's name.
:::

:::qa
Why does `umask 022` make a new file `644`?
---
A program often asks to create a file as `666` and a directory as `777`. The kernel removes the umask bits. `022` is write for group and other. `666` minus that write is `644`. `777` minus that same write is `755`. Base `666` has no execute, so a new file still needs `chmod +x`. Umask belongs to the process. Another shell or cron can keep a different value.
:::

:::qa
How do `./deploy.sh` and `bash deploy.sh` differ in permission?
---
`./deploy.sh` asks the kernel to exec, so the `x` bit is required. The shebang says which interpreter should read the file. `bash deploy.sh` runs bash, and bash can read the file when read is allowed, even without `x`. PATH does not search the current directory, so `deploy.sh` alone does not run the local file. Dot-slash says the program is in this folder. The point is that a local name must not steal a system command.
:::
