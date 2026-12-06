---
title: "Linux Files"
slug: linux-files
section: git-devops
code: none
description: "Absolute and relative paths, everyday file commands, and the difference between an inode, a hard link, and a symlink."
tags: [linux, files, inode, find]
---

## Introduction

On Linux, everything you open has a path. A path is a list of folders that leads to a file or a directory. The root is named only /. An absolute path starts with / and points at the same place no matter which directory you stand in. A relative path starts from the current directory. A single dot means this folder and two dots mean the parent folder. A tilde is short for your home directory, but the shell expands it, not every program. This chapter covers paths, copy, move, remove, read, search, and inodes. This is not Git. This is the tree on disk.

A server does not have a recycle bin. rm does not send a file to the trash. It removes a name. If that was the last name and no process still has the file open, the data can go away too. So look at the command with echo or ls first, then run the real remove. Create the demo folder inside your home, not inside the root. The sample commands only show example output. This site does not run them in CI. A real disk listing from a company is not here. The dev user and the demo-notes folder are a tutorial.

## 1. Paths

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Paths
subtitle: Like Amazon showing Paths
nodes: Root | Absolute | Relative
captions: slash | from-root | from-here
pill: ok | focus
step: 1. Root | The root is /, with no drive letter. | focus: 0
step: 2. Absolute | An absolute path starts with /. | focus: 1
step: 3. Relative | A relative path starts from the current directory. | focus: 2
:::

### 1.1 Absolute and relative

:::steps
title: Absolute and relative
subtitle: Like Amazon and Absolute and relative
nodes: Root | Absolute | Relative
captions: slash | from-root | from-here
pill: ok | focus
step: 1. Root | The root is /, with no drive letter. | focus: 0
step: 2. Absolute | An absolute path starts with /. | focus: 1
step: 3. Relative | A relative path starts from the current directory. | focus: 2
:::

pwd prints the absolute path of the current directory. cd moves you into a directory. cd with no argument goes home. cd - goes back to the previous directory. A slash separates the parts of a path. An extra slash at the end is often optional for a directory, but with an empty variable it can become dangerous in a command such as rm. Put a name that contains spaces in quotes, such as "my notes". Without quotes the shell treats it as two arguments. Learn tab completion, but in an interview you should be able to write the path yourself.

Some directories are fixed by convention. /etc holds configuration. /var holds changing data and logs. /tmp is for temporary files. /home holds user folders. /usr is the shared place for programs. This layout is the idea of the Filesystem Hierarchy Standard, not a private map of a company. Your app can also live under /opt or under home. Do not say in an interview that every log file is exactly /var/log/app.log. The project decides the path. Look with pwd and ls first, then assume.

### 1.2 Dot and tilde

:::steps
title: Dot and tilde
subtitle: Like Amazon and Dot and tilde
nodes: Dot | Parent | Tilde
captions: here | up | home
pill: ok | focus
step: 1. Dot | . is the current directory. | focus: 0
step: 2. Parent | .. is the parent directory. | focus: 1
step: 3. Tilde | ~ is home for the shell. | focus: 2
:::

A hidden file name starts with a dot, such as .gitignore. ls does not show it. ls -la does. -l is the long format, with owner, size, and time. -a means all, including hidden names. . and .. are entries in every directory. .gitignore is a Git file, not a Linux hiding rule. Do not mix the two. A file is not a secret just because the name starts with a dot. Permissions are a later chapter. Any user who can read the directory can see the name. Both the mode and the place matter for a secret.

The shell expands a tilde. cron, or a program that does not run through the shell, will not expand it. Use $HOME in a script. That is a variable. A tilde is a shortcut. Give find and similar tools an absolute path when you want to be sure. A relative path changes when you cd. Inside a script, cd first or write an absolute path, or you will create the file in the wrong folder. This bug shows up when you run the same script from two directories. The output differs. Confirm with pwd.

## 2. Copy, move, remove

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Copy, move, remove
subtitle: Like Amazon showing Copy, move, remove
nodes: Copy | Move | Make
captions: new | name | parents
pill: ok | focus
step: 1. Copy | cp creates a new file and the old one stays. | focus: 0
step: 2. Move | mv changes the name or the directory. | focus: 1
step: 3. Make | mkdir -p also creates missing parents. | focus: 2
:::

### 2.1 cp, mv, mkdir

:::steps
title: cp, mv, mkdir
subtitle: Like Amazon and cp, mv, mkdir
nodes: Copy | Move | Make
captions: new | name | parents
pill: ok | focus
step: 1. Copy | cp creates a new file and the old one stays. | focus: 0
step: 2. Move | mv changes the name or the directory. | focus: 1
step: 3. Make | mkdir -p also creates missing parents. | focus: 2
:::

cp source dest creates a new copy of a file. It is a different inode and different bytes, unless you made a hard link. cp -r copies a directory recursively. On the same filesystem, mv usually only changes the name and does not copy the data. Across filesystems, mv copies and then removes the old name. That is why moving a large file on the same disk is cheap. mkdir -p tmp/demo/notes creates the folders in between and does not error if they already exist. Without -p, mkdir fails on a missing parent. These flags are everyday work.

Think before an overwrite. cp and mv can replace the destination. cp -i and mv -i ask first. An alias may add -i on your machine and not on a server. Do not assume. Look at the destination path with ls. If you want the file inside a directory, give a trailing slash or an existing directory as the destination. A wrong destination turns the file into a file of that name, not a file inside the folder. This is a common slip. Read the command once in a dry way: which argument is the source, and which is the destination.

### 2.2 rm and no trash

:::steps
title: rm and no trash
subtitle: Like Amazon and rm and no trash
nodes: Name | Recursive | Empty
captions: unlink | tree | danger
pill: ok | focus
step: 1. Name | rm removes a name. It does not fill a trash bin. | focus: 0
step: 2. Recursive | rm -r walks into a directory. | focus: 1
step: 3. Empty | rm -rf with an empty variable can reach the root. | focus: 2
:::

rm unlinks a name. If the link count hits zero and no process keeps the file open, the blocks can be freed. rm -r removes a directory tree. rm -f is force and does not error on a missing file. rm -rf joins both and is very dangerous. The classic bug is an empty dir and the command rm -rf "$dir/". An empty dir plus a slash becomes /, which is the root. The whole disk can go away if you have permission. Check the variable first. Write the full path of the demo folder. Never practice this on the root.

rm -i asks for every file. That is slow in a large directory, but it is safe the first time. First use find to list what will go. Then run the command. sudo rm is even more dangerous because it runs with root rights. Do not make sudo a habit in this chapter. Work in a demo folder in your home. If a file is busy, a process may still have it open. The name can disappear while the disk is not freed until the process exits. That inode idea opens in a later section.

## 3. Read and search

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Read and search
subtitle: Like Amazon showing Read and search
nodes: Cat | Less | Tail
captions: short | page | end
pill: ok | focus
step: 1. Cat | cat shows a whole short file. | focus: 0
step: 2. Less | less pages a long file. | focus: 1
step: 3. Tail | tail -f stays at the end of a growing file. | focus: 2
:::

### 3.1 cat, less, tail

:::steps
title: cat, less, tail
subtitle: Like Amazon and cat, less, tail
nodes: Cat | Less | Tail
captions: short | page | end
pill: ok | focus
step: 1. Cat | cat shows a whole short file. | focus: 0
step: 2. Less | less pages a long file. | focus: 1
step: 3. Tail | tail -f stays at the end of a growing file. | focus: 2
:::

cat file writes the whole file to stdout. That is fine for a short config. A long log floods the terminal. less file pages it. Space moves forward and q quits. head -n 20 shows the first lines. tail -n 20 shows the last lines. tail -f follows the file while a process is writing it. Ctrl-C stops that. This is the everyday way to watch a log. Do not cat a binary file. Control characters can hit the terminal. The file command first tells you whether something is text or binary.

Sending output to a file is redirection. command > out.txt replaces stdout. >> appends. 2> sends errors to a different file. The shell does this, not the command itself. Use > as carefully as rm, because it truncates the file. A wrong redirect can wipe your config. First use echo to see what the command will print. Then redirect. The sample output in this chapter is an example. The time and the owner on your machine will differ.

### 3.2 find and grep

:::steps
title: find and grep
subtitle: Like Amazon and find and grep
nodes: Find | Grep | Both
captions: names | text | pipe
pill: ok | focus
step: 1. Find | find searches files by name, type, and time. | focus: 0
step: 2. Grep | grep searches for text inside files. | focus: 1
step: 3. Both | Keep them apart. One finds paths. The other finds text. | focus: 2
:::

find . -name '*.txt' looks for txt files in the current tree. -type f is only files, -type d is only directories. -mtime -1 is files changed in the last day. The quotes exist so the shell does not expand the star first. find should see the pattern. grep -R 'dal' . looks for dal inside files in the current tree. -n shows the line number. -i ignores case. grep can also enter binary files, so -I or --binary-files=without-match is useful. Both tools search. find selects paths. grep selects content.

Do not parse ls in a script. Names can contain spaces and newlines. find -print0 and xargs -0 are the safe combination, but that comes after the shell chapter. For now, remember that ls is for a person. For a machine, use find or a glob. locate uses a name index that can be old. Without updatedb, locate does not show a file from today. In an interview, say the difference between find and grep. Do not turn them into one command.

## 4. Inodes

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Inodes
subtitle: Like Amazon showing Inodes
nodes: Dir | Inode | Data
captions: map | meta | blocks
pill: ok | focus
step: 1. Dir | A directory maps a name to an inode number. | focus: 0
step: 2. Inode | An inode holds the mode, owner, size, and data pointers. | focus: 1
step: 3. Data | The bytes live in data blocks. | focus: 2
:::

### 4.1 Name and inode

:::steps
title: Name and inode
subtitle: Like Amazon and Name and inode
nodes: Dir | Inode | Data
captions: map | meta | blocks
pill: ok | focus
step: 1. Dir | A directory maps a name to an inode number. | focus: 0
step: 2. Inode | An inode holds the mode, owner, size, and data pointers. | focus: 1
step: 3. Data | The bytes live in data blocks. | focus: 2
:::

A file name is an entry inside a directory. The real metadata is in the inode: mode, owner, group, size, timestamps, and pointers to the data blocks. ls -i shows the inode number. Two different names can point at the same inode. That is a hard link. ln existing newlink creates a hard link. Both names are equal. There is no original. rm removes one name and lowers the link count. The data goes away when the count is zero and no open file handle remains. That is why a process can still read a file after a delete.

A hard link to a directory is normally not allowed, to avoid cycles. A hard link can be created only inside the same filesystem, because the inode number belongs to that filesystem. On another disk ln fails and you have to use cp. This detail looks good in an interview when you separate mv from a copy. On the same filesystem, mv moves the name from directory to directory and the inode stays. On another filesystem a new inode is created. Compare the number from ls -i before and after.

### 4.2 Symlink

:::steps
title: Symlink
subtitle: Like Amazon and Symlink
nodes: Link | Broken | Mode
captions: path | miss | type
pill: ok | focus
step: 1. Link | A symlink stores a path as text. | focus: 0
step: 2. Broken | If the target is missing, the link is broken. | focus: 1
step: 3. Mode | The type character in ls is l. | focus: 2
:::

ln -s target link creates a symbolic link. It has its own inode. Its data is the text of the target path. When you open the link, the kernel follows that path. If the target is deleted, the link stays broken. ls -l shows the target with an arrow. A relative symlink resolves from the directory where the link itself sits, not from your current directory. This bug appears when you move the link somewhere else. An absolute symlink stays stable until the absolute path of the target changes.

Flags on cp and ls choose follow or no-follow. cp -a is archive mode, which preserves links and modes as far as it can. A careless cp can create a copy of the target instead of the link, or a copy of the link. Read the man page when you are unsure. In an interview, say the difference in one sentence. A hard link is another name, the same inode. A symlink is a path string, a different inode, and it can break. Do not call both a shortcut. Shortcut is closer to a symlink only.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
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
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

Create the folder in your home. The owner, size, and time in the output are examples. Those numbers will differ on your machine.

```bash list-demo.sh
mkdir -p "$HOME/demo-notes"
printf 'rice\n' > "$HOME/demo-notes/menu.txt"
ls -la "$HOME/demo-notes"
```

Example output, not run in CI:

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

The quotes protect the star from the shell. find itself sees the *.txt pattern. This is not a listing of a company disk.

```bash find-txt.sh
find "$HOME/demo-notes" -type f -name '*.txt'
```

Example output, not run in CI:

```output
/home/dev/demo-notes/menu.txt
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Amazon running one command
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
line: An absolute path starts at the root. A relative path starts where I am. | Use this when a script creates a file in the wrong folder.
line: rm removes a name. A server does not have a trash bin. | Use this before a delete command.
line: I print the path before rm, and I never use an empty variable. | Use this when someone suggests rm -rf.
line: find selects paths. grep selects text inside files. | Use this when the two commands get mixed.
line: A hard link is another name for the same inode. | Use this as the inode definition.
line: A symlink stores a path. It breaks if the target is gone. | Use this to separate a symlink from a hard link.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Paths.** pwd prints the absolute path of the current directory. cd moves you into a directory. cd with no argument goes home. cd - goes back to the previous directory. A slash separates the parts of a path. An extra slash at the end is often optional for a directory, but with an empty variable it can become dangerous in a command such as rm. Put a name that contains spaces in quotes, such as "my notes". Without quotes the shell treats it as two arguments. Learn tab completion, but in an interview you should be able to write the path yourself.
- **2. Copy, move, remove.** cp source dest creates a new copy of a file. It is a different inode and different bytes, unless you made a hard link. cp -r copies a directory recursively. On the same filesystem, mv usually only changes the name and does not copy the data. Across filesystems, mv copies and then removes the old name. That is why moving a large file on the same disk is cheap. mkdir -p tmp/demo/notes creates the folders in between and does not error if they already exist. Without -p, mkdir fails on a missing parent. These flags are everyday work.
- **3. Read and search.** cat file writes the whole file to stdout. That is fine for a short config. A long log floods the terminal. less file pages it. Space moves forward and q quits. head -n 20 shows the first lines. tail -n 20 shows the last lines. tail -f follows the file while a process is writing it. Ctrl-C stops that. This is the everyday way to watch a log. Do not cat a binary file. Control characters can hit the terminal. The file command first tells you whether something is text or binary.
- **4. Inodes.** A file name is an entry inside a directory. The real metadata is in the inode: mode, owner, group, size, timestamps, and pointers to the data blocks. ls -i shows the inode number. Two different names can point at the same inode. That is a hard link. ln existing newlink creates a hard link. Both names are equal. There is no original. rm removes one name and lowers the link count. The data goes away when the count is zero and no open file handle remains. That is why a process can still read a file after a delete.

## Practice Questions

1. How is an absolute path different from a relative path?

:::answer
**Answer:** An absolute path starts with / and does not depend on the current directory. A relative path starts from your pwd.

1. pwd prints the absolute path.
2. . is the current folder and .. is the parent.
3. The shell expands ~ to home. Not every program does.
4. In a script, $HOME or an absolute path is safer.

**Edges:** After cd, a relative path can point somewhere else. Confirm with pwd.
:::

2. What is the difference between ls and ls -la?

:::answer
**Answer:** ls shows simple names. -l shows details and -a also shows hidden names.

1. A name that starts with a dot is hidden.
2. . and .. are directory entries.
3. .gitignore is a Git file, not a Linux secret.
4. Being hidden does not change permissions.

**Edges:** The long format shows owner, size, and time. Mode bits are in the next chapter.
:::

3. Why is rm not a trash bin?

:::answer
**Answer:** rm unlinks a name. If it was the last name and no handle stays open, the data can go away.

1. Do not assume a recycle bin on a server.
2. rm -r removes a directory tree.
3. Look at the list with find or ls first.
4. rm -rf with an empty variable can become /.

**Edges:** sudo rm runs with root rights. Practice inside a demo folder in your home.
:::

4. How do the jobs of find and grep differ?

:::answer
**Answer:** find selects files by path, type, and time. grep selects text inside files.

1. find . -name '*.txt' searches names.
2. Quotes protect the star from the shell.
3. grep -R 'dal' . searches text.
4. Do not parse ls in a script.

**Edges:** The locate index can be old. Use find for a file from today.
:::

5. What is the difference between a hard link and a symlink?

:::answer
**Answer:** A hard link is another name for the same inode. A symlink is a different inode that stores the target path as text.

1. ln creates a hard link. ln -s creates a symlink.
2. rm on a hard link removes only one name.
3. A symlink breaks when the target is deleted.
4. A hard link is limited to the same filesystem.

**Edges:** On the same disk, mv often keeps the inode. On another disk, a new inode is created.
:::

6. When would you choose tail -f instead of cat?

:::answer
**Answer:** cat is for a short whole file. tail -f is for the end of a growing log.

1. Use less for a long file.
2. head -n shows the first lines.
3. Ctrl-C stops the follow.
4. Do not run cat on a binary.

**Edges:** The file command first says text or binary. A wrong redirect truncates the file.
:::

## Assignment

Create a demo-notes folder inside your home. Write one line in menu.txt. Run pwd, ls -la, and ls -i. Then create a hard link with ln and a symlink with ln -s. Compare inode numbers with ls -li. Remove one name of the hard link and still read the file through the other name. Remove the symlink target and see that the link looks broken. List txt files with find. Think about rm -rf only for this full demo path, never with an empty variable. Do not practice this on a company server.

## Q&A

:::qa
What are the three forms of a path?
---
An absolute path starts with / and is independent of the current directory. A relative path starts from pwd. . is current and .. is the parent. ~ is the shell shortcut for home. Do not trust ~ in a script. Write $HOME or an absolute path.

/etc, /var, /tmp, /home, and /usr are conventions, not a secret map of one company. The project decides the app log path. Run pwd and ls first. Put a name with spaces in quotes, or the shell turns it into two arguments.
:::

:::qa
What do cp, mv, and rm change on disk?
---
cp creates a new inode and new bytes, except when you use a hard link. On the same filesystem, mv usually only moves the directory entry to a new name, and the inode stays. On another filesystem, mv becomes copy plus remove. rm unlinks a name.

A server has no trash. rm -rf with an empty variable can become the root, if dir is empty and the command uses "$dir/". Print the path first. Do not make sudo rm a habit. Do the demo only in your home folder.
:::

:::qa
How do you read a log file?
---
cat is fine for a short file. Use less for a long file so the terminal does not flood. head shows the start and tail shows the end. Use tail -f while a process is writing the file. Ctrl-C stops the follow. Do not cat a binary. The file command tells you the type.

> truncates a file. A wrong redirect can wipe a config. Look at the command without a redirect first. The owner dev in the sample listing is a tutorial. The owner on your machine will differ. Do not paste a real company log here.
:::

:::qa
How would you separate find and grep in an interview?
---
find walks the filesystem and selects paths by name, type, or time. grep looks for a string or a regular expression in file content. find . -name '*.txt' is names. grep -R 'dal' . is text. You can pipe them, but the jobs stay different.

Do not parse ls, because names contain spaces. The locate index can be stale. Quotes protect the star from shell expansion so find sees the pattern. This is Linux search, not git log.
:::

:::qa
Explain an inode, a hard link, and a symlink together.
---
A directory maps a name to an inode number. The inode holds metadata and data pointers. A hard link is another name that stores the same inode number. rm removes one name. The data goes away when the link count is zero and no process keeps the file open.

A symlink is a different inode. It stores the text of a target path. If the target is gone, the link is broken. A hard link stays on the same filesystem. A relative symlink resolves from the directory where the link sits. ls -i shows the number and ls -l shows the symlink arrow.
:::

:::qa
Why is a hidden file not the same as a private file?
---
A name that starts with a dot is hidden from ls, not from ls -la. That is a convention. A user who can read the directory can see the name. Private means the mode bits: who can read, write, or execute. That is the next chapter.

.gitignore is a dot file too, but it tells Git which names to ignore. Linux does not automatically make it a secret. A secret needs the right directory and a tight mode, and it should not be committed in the repo.
:::

