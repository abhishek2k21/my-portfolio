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

A wrong mode lets another user read a secret, or stops you from running your own script. If you only remember `chmod 777`, you will leave a world-writable script behind. An interviewer asks what `644` and `755` mean, and what `x` means on a directory. Where you'll see this in a real job is when a private key is rejected for a loose mode, and a shared folder without the sticky bit lets someone remove another person's name. This chapter is that check in the kernel.

## Definition

The mode says who can read, write, or execute. There are three slots: user, group, and other. User is the owner. Group is the group written on the file, not every group you belong to. Other is everyone else. Each slot has `r`, `w`, and `x`. `ls -l` shows the type first, then these nine bits. Only one slot is chosen. The three are not mixed.

A tiny example: `-rw-r--r--` is a regular file. The owner can read and write. Group and other can only read. That is `644`, because `r` is 4, `w` is 2, and `x` is 1.

## How it works

### Numbers and one slot

`r` is 4, `w` is 2, and `x` is 1. The number of a slot is their sum. `7` is `rwx`, `6` is `rw-`, `5` is `r-x`, `4` is `r--`, and `0` is nothing. `644` gives the owner read and write, and gives group and other read. `755` also gives the owner execute, and gives the others read and execute. `600` gives read and write only to the owner. A private file should stay near that. `chmod 644 file` sets all three slots at once. `chmod u+x file` adds execute only for the owner. `u` is user, `g` is group, `o` is other, and `a` is all. Plus adds, minus removes, and equals sets the exact bits.

The first character of `ls -l` is the type. A minus is a regular file, `d` is a directory, and `l` is a symlink. Then come user, group, and other. Read the string from the left. If the process user matches the file owner, the user slot applies. Otherwise, if the file group is one of the process groups, the group slot applies. Otherwise other applies. Only one slot. If other can read and the owner cannot, the owner cannot read. You do not keep that mode for ordinary work. Root can bypass many checks. Extra security modules can add more rules.

`chmod -R` changes every entry. A wrong recursive change can make the whole tree world-readable. Try one file first, then read `ls -l`. A fourth digit holds special bits: setuid, setgid, and sticky. Learn the three digits first.

### x on a directory, and x on a file

A directory is a table of names. `r` means you can `ls`. `x` means you can use it as part of a path, so you can `cd` or open a known file. `w` means you can add or remove a name in that table. With only `r` and no `x`, names are visible and files do not open. With only `x` and no `r`, a known name opens and `ls` does not run. `x` on a file is for running a program. `x` on a directory is the gate.

Write on a directory lets you remove a name inside it, even when the file is not yours. Delete is not writing the bytes. It is removing the name. The sticky bit limits that power. `/tmp` often shows `drwxrwxrwt`. The final `t` is sticky. In that directory you can remove your own name, not another user's, aside from the owner and root. Without sticky, a member of a shared folder can unlink someone else's file.

`chmod u+x ~/demo/deploy.sh` gives the owner execute. `./deploy.sh` runs when the kernel treats it as a program. `bash deploy.sh` can run without `x`, because bash reads the file and interprets it. A shebang, such as `#!/bin/sh`, tells the kernel which program should read the file. A wrong shebang fails even when the permission is right. PATH does not search the current directory. That is why you write `./deploy.sh`, not only `deploy.sh`. The point is that a local file must not steal the name of a system command.

### Owner and umask

`chown dev:dev file` sets both owner and group. Group alone changes with `chown :dev`. A normal user cannot set the owner to someone else. That is root's work. `id` shows your user and groups. `ls -l` shows the file owner. Match the two, then read the mode. `chown` is ownership. `chmod` is the mode.

A program often asks to create a file as `666` and a directory as `777`. The kernel removes the umask and keeps the final mode. `umask 022` removes write for group and other. Remove that write from `666` and you get `644`. From `777` you get `755`. A new file does not gain execute by itself, because base `666` has no `x`. You need `chmod +x` separately. `umask 077` makes files `600` and directories `700`. Umask is a property of the process, not of the file. Another shell keeps the old value. Cron can have a different umask. Set umask in the script when the mode matters. For an exact mode, `chmod` afterward.

`644` is common for a data file. `755` is for a program, so people can run it and cannot write it. `600` is for a secret. Do not paste `777`. A world-writable script can be changed by someone else and then run as you. A directory at `755` allows a name list. Keep a private folder at `700`. The name of a secret is information too. The fix for a wrong mode is `chmod`, not `rm`. Do not experiment on a production server. On `~/demo`, go from `644` to `754` and read the bits yourself.

| | File | Directory |
| --- | --- | --- |
| What it is | The mode of the bytes | The mode of a table of names |
| Syntax | `chmod 644 file` or `chmod u+x file` | `chmod 755 dir`, and a final `t` for sticky |
| When to use | Read, write, or run a program | List, enter, or add and remove a name |
| Speed or memory | `x` lets the kernel exec | `x` traverses the path, it does not list |
| Common pitfall | `777` lets someone else change the script | `w` can remove another file's name |

Pick `644` for a data file, `755` for a program, and `600` for a secret, because `x` on a directory means enter rather than run, and `777` opens the door to writes.

## Example

In `~/demo` the script shows `644` first, then `754`. Owner and time will differ on your machine. This is not the mode of a key file. The text below is example output, not a live server.

```bash chmod-demo.sh
mkdir -p ~/demo
printf '#!/bin/sh\necho demo\n' > ~/demo/deploy.sh
chmod 644 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
chmod 754 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
```

The text below is example output, not a live server.

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
```

`umask` shows the process, not the mode of a file. The text below is example output, not a live server.

```bash show-umask.sh
umask
```

The text below is example output, not a live server.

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
