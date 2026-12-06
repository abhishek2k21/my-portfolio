---
title: Permissions
slug: permissions
section: git-devops
code: none
description: "Linux rwx bits, numeric chmod, directory execute, the sticky bit, and what umask means."
tags: [linux, chmod, umask, permissions]
---

## Introduction

Every file has a mode. The mode says who can read, write, or execute. There are three slots: user, group, and other. The user is the owner. The group is the group written on the file, not every group on the machine. Other is everyone who is not the owner and not in that group. Each slot has three bits: r, w, and x. ls -l shows those bits, and the first character is the type. A minus is a normal file, d is a directory, and l is a symlink. Permissions are not a Git object. They are a kernel check when a process opens a file.

Numbers are the easy way to remember this. r is 4, w is 2, and x is 1. The number of a slot is their sum. 7 is rwx, 5 is r-x, 4 is r--, 6 is rw-, and 0 is nothing. 644 means the owner can read and write, and the group and other can read. 755 also gives the owner execute. 600 is owner read and write only, which is right for a file like a private key. chmod changes these bits. chown changes the owner. On a directory, x means something different: enter it, not list it. This chapter covers that difference, the sticky bit, and umask. A real key file from a company is not here.

## 1. Three slots

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Three slots
subtitle: Like Razorpay showing Three slots
nodes: User | Group | Other
captions: owner | file-group | rest
pill: ok | focus
step: 1. User | The first slot is the owner. | focus: 0
step: 2. Group | The second slot is the file group. | focus: 1
step: 3. Other | The third slot is everyone else. | focus: 2
:::

### 1.1 The order of rwx

:::steps
title: The order of rwx
subtitle: Like Razorpay and The order of rwx
nodes: User | Group | Other
captions: owner | file-group | rest
pill: ok | focus
step: 1. User | The first slot is the owner. | focus: 0
step: 2. Group | The second slot is the file group. | focus: 1
step: 3. Other | The third slot is everyone else. | focus: 2
:::

The first string in ls -l looks like ten characters. The first is the type. The next three are the user, the next three are the group, and the last three are other. -rw-r--r-- means a regular file, owner read and write, group read, other read. There is no execute anywhere. rwxr-xr-x means the owner can do all three, and the group and other can read and execute. A missing bit shows as a minus in that place. That minus is different from the type minus. The type is first. The bits come after it. In an interview, read the string from the left, not from the middle.

The kernel compares the process effective user with the file owner. On a match, the user slot applies. Otherwise it checks whether the file group is one of the process groups. If it is, the group slot applies. Otherwise other applies. Only one slot is chosen. The three are not mixed. So if other can read and the owner cannot, the owner cannot read. That feels odd, but it is the rule. You rarely want that mode. 644 and 755 are common because the owner can do more and everyone else can do less. On a normal server, root can bypass the mode. Extra security modules can add more rules.

### 1.2 Numbers and symbols

:::steps
title: Numbers and symbols
subtitle: Like Razorpay and Numbers and symbols
nodes: Four | Two | One
captions: read | write | exec
pill: ok | focus
step: 1. Four | 4 is read. | focus: 0
step: 2. Two | 2 is write. | focus: 1
step: 3. One | 1 is execute. | focus: 2
:::

chmod 644 file sets all three slots at once. 6 for the owner is 4 plus 2, read and write. 4 for the group is read only. 4 for other is read only. chmod 755 is for a directory or a program: 7 for the owner and 5 for the rest, which is read and execute. chmod 600 file gives read and write only to the owner. A private key or a token file should be close to that. chmod u+x file adds execute only for the owner and does not touch the other bits. u is user, g is group, o is other, and a is all. Plus adds, minus removes, and equals sets the exact bits. The symbolic form is better when you want to change one bit.

Sometimes a fourth digit sits in front of the three, such as 1755. Those are the special bits: setuid, setgid, and sticky. You do not need to memorize 1755 yet. Make the three-digit mode solid first. chmod -R walks a folder and changes everything. A wrong -R can make a whole tree world-readable. Try one file without -R first. Read the result with ls -l. In the sample, 754 is rwxr-xr--: the owner has all three, the group has read and execute, and other has read only. A script runs only when it has x and you invoke it.

## 2. Directory bits

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Directory bits
subtitle: Like Razorpay showing Directory bits
nodes: List | Enter | Change
captions: read | exec | write
pill: ok | focus
step: 1. List | On a directory, r lists names. | focus: 0
step: 2. Enter | On a directory, x lets you enter. | focus: 1
step: 3. Change | On a directory, w creates or deletes names. | focus: 2
:::

### 2.1 x means traverse

:::steps
title: x means traverse
subtitle: Like Razorpay and x means traverse
nodes: List | Enter | Change
captions: read | exec | write
pill: ok | focus
step: 1. List | On a directory, r lists names. | focus: 0
step: 2. Enter | On a directory, x lets you enter. | focus: 1
step: 3. Change | On a directory, w creates or deletes names. | focus: 2
:::

A directory is not the file content. It is a table of names. r means you can ls. x means you can use the directory as part of a path, so you can cd or open a known file inside. w means you can add or remove a name in that table. With only r and no x, you can see names but cannot open the files. With only x and no r, you can open a file by a known name but cannot run ls. This is a classic interview question. x on a file is for running a program. x on a directory is a gate.

Write on a directory lets you delete a file inside it, even when you do not own the file. Delete removes a name. It does not write the file bytes. So w on a directory is more power than w on the file. The sticky bit limits that power. /tmp often shows drwxrwxrwt. The final t is the sticky bit. In a sticky directory you can remove your own name, not another user's, aside from root and the directory owner. Without sticky, any member of a shared folder can unlink someone else's file. Set this bit on purpose for a team folder.

### 2.2 Execute on a file

:::steps
title: Execute on a file
subtitle: Like Razorpay and Execute on a file
nodes: Bit | Shebang | Path
captions: run | interp | invoke
pill: ok | focus
step: 1. Bit | Without x, the kernel does not start the script or binary. | focus: 0
step: 2. Shebang | The first line of a script names the interpreter. | focus: 1
step: 3. Path | You invoke the file by its path. | focus: 2
:::

chmod u+x deploy.sh gives the owner execute. ./deploy.sh still runs only when you invoke it as a command. bash deploy.sh sometimes runs even without x, because bash reads the file and interprets it. The kernel does not execute it directly. Remember the difference. The kernel exec bit is one thing. Reading through an interpreter is another. A shebang, such as #!/bin/sh, tells the kernel which program should read this file. A wrong shebang fails the command even when the permission is correct. Look at ls -l first, then the first line.

PATH is the list of directories where the shell looks for a command. The current directory should not be on PATH. That is why you write ./deploy.sh, not only deploy.sh. Dot-slash means the file in this folder. Without dot-slash, the shell searches PATH and does not run your local file. This is a security choice, so a file in the current folder cannot steal the name of a system command. In an interview, say that you need both the x bit and PATH when you want to run a program by name.

## 3. Owner and umask

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Owner and umask
subtitle: Like Razorpay showing Owner and umask
nodes: Owner | Group | Root
captions: user | colon | give
pill: ok | focus
step: 1. Owner | chown user file changes the owner. | focus: 0
step: 2. Group | chown user:group can change both. | focus: 1
step: 3. Root | A normal user cannot give a file to someone else. | focus: 2
:::

### 3.1 chown

:::steps
title: chown
subtitle: Like Razorpay and chown
nodes: Owner | Group | Root
captions: user | colon | give
pill: ok | focus
step: 1. Owner | chown user file changes the owner. | focus: 0
step: 2. Group | chown user:group can change both. | focus: 1
step: 3. Root | A normal user cannot give a file to someone else. | focus: 2
:::

chown dev:dev file sets both the owner and the group to dev. Changing only the group is chgrp, or chown :dev. A normal user can change a file's group to a group they belong to, but cannot set the owner to another user. That is root's job. So on a shared server, do not run sudo chown casually. A wrong owner can lock you out of the file later if the mode is tight. First run id to see your user and groups. Then read the file owner with ls -l. Match the two.

When a process creates a file, the owner is the process user, and the group is often the process primary group. The setgid bit on a directory can give new files the directory's group. That is useful in team folders. The detail is that inheritance is separate from the mode. The mode comes from umask. The group can come from setgid. Do not mix them in one answer. In an interview, first say owner, group, and other. Then say chown is ownership and chmod is the mode. Then umask, which decides the starting mode of a new file.

### 3.2 umask subtracts

:::steps
title: umask subtracts
subtitle: Like Razorpay and umask subtracts
nodes: Base | Mask | 022
captions: start | remove | common
pill: ok | focus
step: 1. Base | A file starts from 666 and a directory from 777. | focus: 0
step: 2. Mask | umask removes those bits. | focus: 1
step: 3. 022 | 022 makes files 644 and directories 755. | focus: 2
:::

A program often asks to create a file as 666 and a directory as 777. The kernel removes the umask and stores the final mode. umask 022 means remove the write bit for group and other. 666 without write for group and other becomes 644. 777 without that same write becomes 755. That is why a new file does not get execute by itself. The base 666 has no x at all. You chmod +x separately. umask 077 makes files 600 and directories 700. That is a tighter default when you are doing private work. The umask command shows the current value.

umask is a property of the process, not of the file. If you change umask in a shell, new files from that shell change. Another shell keeps the old value. A cron job can have a different umask, so the same script can create a file with a different mode in two places. Set umask explicitly in the script when the mode matters. Afterward, use chmod for an exact mode if you want to be sure. Do not think of umask as the reverse of chmod. chmod sets an existing file. umask shapes a future create.

## 4. What a wrong mode does

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: What a wrong mode does
subtitle: Like Razorpay showing What a wrong mode does
nodes: Wide | Tight | Dir
captions: read | 600 | 700
pill: ok | focus
step: 1. Wide | 644 gives other read. | focus: 0
step: 2. Tight | 600 lets only the owner read. | focus: 1
step: 3. Dir | A private directory is often 700. | focus: 2
:::

### 4.1 A secret and 644

:::steps
title: A secret and 644
subtitle: Like Razorpay and A secret and 644
nodes: Wide | Tight | Dir
captions: read | 600 | 700
pill: ok | focus
step: 1. Wide | 644 gives other read. | focus: 0
step: 2. Tight | 600 lets only the owner read. | focus: 1
step: 3. Dir | A private directory is often 700. | focus: 2
:::

Leaving a token or a private key at 644 is a common mistake. Other users on that machine can read the file. In the later SSH chapter, a private key must be 600, and SSH rejects a key with a loose mode. Apply the same idea to every secret file, whether or not it is SSH. If a directory is 755, the names can be listed. The name of a secret is information too. Keep a private folder at 700, so other can neither list nor enter. This is demo advice. Nobody measured the mode of a real company token here.

A world-writable file, 666 or 777, is worse. Any user can change the content. If a script is 777, someone else can change your command and it still runs as you when you start it. So 755 is enough for a program: people can run it and cannot write it. A data file is 644. A secret is 600. A shared team directory can be something like 2775, setgid plus group write, but only after you understand groups. Start with 755 and 644. Do not copy-paste 777.

### 4.2 How you check

:::steps
title: How you check
subtitle: Like Razorpay and How you check
nodes: Look | Name | Fix
captions: ls | stat | chmod
pill: ok | focus
step: 1. Look | ls -l shows the mode. | focus: 0
step: 2. Name | stat shows a little more detail. | focus: 1
step: 3. Fix | chmod sets the exact mode. | focus: 2
:::

ls -l is the first look. stat file can show the numeric mode and the owner together. namei -l also shows the symbolic form along a path. In an interview you need the meaning of the bits more than the tool name. In one minute, say 644, 755, and 600, then separate r, w, and x on a directory from r, w, and x on a file. Then give the /tmp example of the sticky bit. Then say the result of umask 022. That is what an SDE or SDET is expected to know when they look at a log or a script on a server. You do not need to memorize kernel source.

The fix for a wrong mode is chmod, not rm. First think who should read it. Then write the number. Then confirm with ls -l. Before a recursive change, look at the list with find. Do not experiment on a production server. On demo-notes in your home, go from 644 to 754 and read the bits yourself. The company box shows the idea, not the mode of their real file. If you need to remember the mode of an SSH key, the related chapter is ssh. There, a 700 directory and a 600 key come back.

## 5. Commands and config

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Config
subtitle: Like Razorpay reading a config file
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
subtitle: Like Razorpay keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

754 means rwxr-xr--. You will see 644 first. The owner and the time will differ on your machine. This is not the mode of a key file.

```bash chmod-demo.sh
mkdir -p "$HOME/demo-notes"
printf '#!/bin/sh\necho demo\n' > "$HOME/demo-notes/deploy.sh"
chmod 644 "$HOME/demo-notes/deploy.sh"
ls -l "$HOME/demo-notes/deploy.sh"
chmod 754 "$HOME/demo-notes/deploy.sh"
ls -l "$HOME/demo-notes/deploy.sh"
```

Example output, not run in CI:

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo-notes/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo-notes/deploy.sh
```

umask belongs to the process. 022 is common. The output shows only the mask, not a file mode.

```bash show-umask.sh
umask
```

Example output, not run in CI:

```output
0022
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Razorpay running one command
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
line: 644 is owner read and write, and everyone else can read. | Use this to translate the common data-file mode.
line: On a directory, x means enter. On a file, x means run. | Use this when the same letter shows up in both places.
line: Write on a directory can delete a name, unless the sticky bit is set. | Use this for the /tmp question.
line: umask removes bits from the default. chmod sets an existing file. | Use this so the two commands stay apart.
line: A secret file should be 600, not 644. | Use this before you copy a token into a file.
line: I check ls -l after chmod, and I do not practice on a company server. | Use this to close a permissions answer.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three slots.** The first string in ls -l looks like ten characters. The first is the type. The next three are the user, the next three are the group, and the last three are other. -rw-r--r-- means a regular file, owner read and write, group read, other read. There is no execute anywhere. rwxr-xr-x means the owner can do all three, and the group and other can read and execute. A missing bit shows as a minus in that place. That minus is different from the type minus. The type is first. The bits come after it. In an interview, read the string from the left, not from the middle.
- **2. Directory bits.** A directory is not the file content. It is a table of names. r means you can ls. x means you can use the directory as part of a path, so you can cd or open a known file inside. w means you can add or remove a name in that table. With only r and no x, you can see names but cannot open the files. With only x and no r, you can open a file by a known name but cannot run ls. This is a classic interview question. x on a file is for running a program. x on a directory is a gate.
- **3. Owner and umask.** chown dev:dev file sets both the owner and the group to dev. Changing only the group is chgrp, or chown :dev. A normal user can change a file's group to a group they belong to, but cannot set the owner to another user. That is root's job. So on a shared server, do not run sudo chown casually. A wrong owner can lock you out of the file later if the mode is tight. First run id to see your user and groups. Then read the file owner with ls -l. Match the two.
- **4. What a wrong mode does.** Leaving a token or a private key at 644 is a common mistake. Other users on that machine can read the file. In the later SSH chapter, a private key must be 600, and SSH rejects a key with a loose mode. Apply the same idea to every secret file, whether or not it is SSH. If a directory is 755, the names can be listed. The name of a secret is information too. Keep a private folder at 700, so other can neither list nor enter. This is demo advice. Nobody measured the mode of a real company token here.

## Practice Questions

1. How do you read 644 as bits?

:::answer
**Answer:** 6 is rw- for the owner, 4 is r-- for the group, and 4 is r-- for other.

1. 4 is read, 2 is write, and 1 is execute.
2. 6 means 4 plus 2, with no execute.
3. In ls -l this shows as -rw-r--r--.
4. The first minus is the type, not a permission.

**Edges:** Only one slot is chosen. Read for other does not give read to the owner when the owner slot lacks it.
:::

2. Why is x on a directory different from x on a file?

:::answer
**Answer:** On a file, x starts a program. On a directory, x lets you enter through a path.

1. On a directory, r lists names.
2. On a directory, w creates or deletes names.
3. r without x shows names and does not open files.
4. x without r opens a known name and does not allow ls.

**Edges:** w on a directory can delete a file you do not own, unless the sticky bit is set.
:::

3. Why does umask 022 make a new file 644?

:::answer
**Answer:** A file starts from 666. 022 removes the write bit for group and other.

1. A directory starts from 777 and becomes 755.
2. The base 666 has no execute at all.
3. Execute needs a separate chmod.
4. umask belongs to the process, not to the file.

**Edges:** umask 077 makes files 600. A cron umask can differ from your shell.
:::

4. Which of 600 and 644 would you choose for a secret?

:::answer
**Answer:** 600, because 644 gives read to other.

1. A private key should be this tight.
2. A directory at 700 blocks both list and enter.
3. Anyone can change a 777 script.
4. 755 lets people run a program and not write it.

**Edges:** SSH rejects a loose private key. That rule is in a later chapter. The idea is the same.
:::

5. What does the sticky bit stop on /tmp?

:::answer
**Answer:** It stops you from unlinking another user's file, even when the directory is world-writable.

1. A final t in ls shows sticky.
2. Without sticky, directory w is a lot of power.
3. Delete is not a write of the file content.
4. Root and the directory owner can still remove names.

**Edges:** In drwxrwxrwt the first d is the directory and the final t is sticky.
:::

6. What is the difference between chmod u+x and chmod 755?

:::answer
**Answer:** u+x only adds execute for the owner. 755 sets all three slots to an exact mode.

1. A symbolic plus does not clear the other bits.
2. A numeric mode replaces the whole string.
3. -R changes everything in the tree.
4. Try one file first.

**Edges:** bash can read a file without x. The kernel asks for the exec bit when you use a ./ path.
:::

## Assignment

In demo-notes in your home, create deploy.sh whose first line is #!/bin/sh and which echoes demo. Write down the starting mode from ls -l. chmod 644, then chmod 754, and translate both ls -l lines into bits: which slot can read, write, or execute. Try ./deploy.sh. Then chmod 600 and see that group read is gone. Print umask and create a new file to match its mode to the umask. Do not change the mode of a real key or a company file on a server.

## Q&A

:::qa
How do you read the permission string in ls -l?
---
The first character is the type: minus for a file, d for a directory, l for a symlink. Then nine bits sit in three slots: user, group, and other. Each slot is rwx. A minus means that bit is off. -rw-r--r-- is 644. rwxr-xr-x is 755.

The kernel chooses one slot. If the owner matches, it uses the user slot, otherwise the group, otherwise other. The bits are not mixed. On a normal server, root can bypass the mode. Security modules can add more rules. In an interview, read from the left.
:::

:::qa
How do 4, 2, and 1 become a mode number?
---
Read is 4, write is 2, and execute is 1. The digit of a slot is their sum. 7 is all three, 6 is read and write, 5 is read and execute, 4 is read only, and 0 is nothing. The three digits are user, group, and other. chmod 644 sets the whole mode. chmod u+x adds one bit.

A fourth digit can be setuid, setgid, or sticky. Learn that later. First make 644, 755, and 600 solid. Think before -R, because it changes the whole tree.
:::

:::qa
How do you remember directory permissions apart from file permissions?
---
A directory is a table of names. r is list, x is enter, and w is add or remove a name. On a file, r reads content, w changes content, and x starts a program. Directory r alone lets you see names and not open them. x alone opens a known path and does not allow ls.

Directory write can delete a file even when you are not the owner. The sticky bit, the t on /tmp, stops that. Delete does not edit bytes. It removes a directory entry.
:::

:::qa
How is umask different from chmod?
---
chmod sets the mode of an existing file. umask removes bits from a future create. Programs ask for 666 on a file and 777 on a directory. umask 022 removes the write bit from group and other, so a file becomes 644 and a directory becomes 755. Execute is not in the base 666, so a script needs +x separately.

umask belongs to the process. Two shells can differ. cron can differ. Set umask in an important script, or chmod afterward. 077 is a private default, 600 and 700.
:::

:::qa
What mode would you keep on a secret file?
---
600, so only the owner can read and write. 644 gives read to other. Keep the directory at 700 so the names are not listed either. Do not use 777 or 666, because anyone can change the content. 755 is enough for a script: run it, do not write it.

This is a demo rule. I did not measure the mode of a company file. SSH rejects a private key with a loose mode. Use the same instinct for every token. The fix for the mode is chmod, not deleting the file.
:::

:::qa
Why can a normal user not chown a file to someone else?
---
Changing the owner hands the file to another user. A normal user cannot do that, or they could push quota or access onto someone else. Root can chown. You can change the group to a group you belong to, with chown :group or chgrp.

Look at id and ls -l first. A wrong sudo chown can lock you out of the file. A setgid directory can give new files the folder's group. That is separate from umask. Say ownership and mode apart.
:::

