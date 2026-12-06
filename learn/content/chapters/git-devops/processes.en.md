---
title: Processes
slug: processes
section: git-devops
code: none
description: "PID, ps, background jobs, and SIGTERM versus SIGKILL. The difference between a zombie and an orphan."
tags: [linux, process, ps, kill]
---

## Introduction

A process is a running program. It has its own address space, a PID, and a PPID. PID is the process id. PPID is the parent's id. When you run a command in a shell, the shell is the parent and the command is the child. ps shows the process list. ps -ef is the Unix style: all processes, full format. ps aux also lists them, with BSD style arguments. Both are acceptable in an interview. PID 1 is often systemd, which can adopt other processes when their parent exits. This is not a Docker container. This is the process table of one Linux machine.

A foreground command holds the shell until it finishes. An ampersand, &, starts it in the background and the shell gives you the prompt back. jobs lists those background tasks. fg brings one to the front. Ctrl-Z does not kill the process. It sends SIGTSTP, which means pause. bg continues it in the background. kill sends a signal. The default is SIGTERM, number 15, which asks the process to exit. SIGKILL, number 9, cannot be caught. Try 15 first. Use 9 when the process is ignoring 15. The demo PID 4242 is a tutorial number, not a live process at a company.

## 1. PID and the list

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: PID and the list
subtitle: Like PhonePe showing PID and the list
nodes: PID | PPID | CMD
captions: id | parent | name
pill: ok | focus
step: 1. PID | PID is the number of this process. | focus: 0
step: 2. PPID | PPID is the parent's number. | focus: 1
step: 3. CMD | CMD is the command that is running. | focus: 2
:::

### 1.1 What ps shows

:::steps
title: What ps shows
subtitle: Like PhonePe and What ps shows
nodes: PID | PPID | CMD
captions: id | parent | name
pill: ok | focus
step: 1. PID | PID is the number of this process. | focus: 0
step: 2. PPID | PPID is the parent's number. | focus: 1
step: 3. CMD | CMD is the command that is running. | focus: 2
:::

The columns of ps -ef include UID, PID, PPID, time, and CMD. UID is which user. A TTY of ? means the process is not attached to a terminal. TIME is CPU time, not wall clock. CMD can include arguments, so you can see whether this is demo-worker or some other binary. ps aux also shows a CPU percentage and a memory percentage. That percentage is for that moment, not a company SLA. top or htop is a live view. ps is a snapshot. In an interview, say the difference between a snapshot and a live view.

A PID can be reused after the old process has exited. So do not kill a number until you have read the CMD. The wrong PID might belong to another user, and you cannot signal it if it is not yours. Root can signal anyone. Stay with your own user. pgrep finds a PID by name. pkill sends a signal by name. Both are convenient and both are dangerous if the pattern is too wide. Look at the list with pgrep first, then kill one PID. Use pkill by pattern only when you are sure.

### 1.2 The parent and PID 1

:::steps
title: The parent and PID 1
subtitle: Like PhonePe and The parent and PID 1
nodes: Parent | One | Tree
captions: shell | init | pstree
pill: ok | focus
step: 1. Parent | The shell is often the parent of your command. | focus: 0
step: 2. One | PID 1 is the first userspace process on the machine. | focus: 1
step: 3. Tree | pstree shows parent and child as a tree. | focus: 2
:::

Every process has a parent, except PID 1. When a child exits, the parent should wait, so the kernel can hand over the exit status. The shell does this, which is why you get a status after the prompt returns. If the parent does not wait, the child can become a zombie. That is a later section. pstree -p shows the tree with numbers. In a long tree you can see who started whom. That is the first debug step when you want to know why a process is still alive. Someone started it, and that someone is the parent.

Do not remove PID 1 with kill -9. It is the root of userspace after boot. Killing it can make the machine unstable or act like a reboot. In this course, signaling PID 1 is off limits. You signal your own demo-worker. PID 1 inside a container is a different story, because your app can become PID 1 there and can ignore signals if it does not behave like a proper init. That point belongs to the Docker chapter. Here, remember a normal Linux process table.

## 2. Foreground and background

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Foreground and background
subtitle: Like PhonePe showing Foreground and background
nodes: Fore | Back | Jobs
captions: wait | amp | list
pill: ok | focus
step: 1. Fore | The foreground holds the shell. | focus: 0
step: 2. Back | & leaves the process in the background. | focus: 1
step: 3. Jobs | jobs lists the shell's tasks. | focus: 2
:::

### 2.1 Ampersand and jobs

:::steps
title: Ampersand and jobs
subtitle: Like PhonePe and Ampersand and jobs
nodes: Fore | Back | Jobs
captions: wait | amp | list
pill: ok | focus
step: 1. Fore | The foreground holds the shell. | focus: 0
step: 2. Back | & leaves the process in the background. | focus: 1
step: 3. Jobs | jobs lists the shell's tasks. | focus: 2
:::

sleep 30 holds the shell for thirty seconds. sleep 30 & gives the prompt back at once. The shell keeps job control. The jobs list shows a number, such as [1], and a state of Running or Stopped. fg %1 brings that job to the foreground. bg %1 continues a stopped job in the background. These numbers are not PIDs. They are job numbers of this shell. In another terminal, jobs can be empty, because the job table belongs to that shell. The process still shows up in ps. Keep job control and the process table apart.

Ctrl-C sends SIGINT to the foreground process. Most programs exit on it. Ctrl-Z sends SIGTSTP, which is a pause. The process stays in memory and does not take CPU until you fg or bg it. Ctrl-D is not a signal. It is EOF on the terminal, such as ending cat. Do not mix the three. A background process can still be tied to the terminal. When you close the shell, the shell can send SIGHUP to the children. nohup makes the command ignore that hangup, so the process can keep running after logout. Do not treat nohup as a replacement for a service manager.

### 2.2 Which process is yours

:::steps
title: Which process is yours
subtitle: Like PhonePe and Which process is yours
nodes: User | Read | One
captions: uid | cmd | pid
pill: ok | focus
step: 1. User | You can signal processes of your own UID. | focus: 0
step: 2. Read | Read CMD before the signal. | focus: 1
step: 3. One | Choose one PID, not a wide pattern. | focus: 2
:::

On a shared machine, another user's worker is not yours. Look at UID in ps. Confirm your own user with id. Then take only the PID whose CMD you recognize. In the demo the name is demo-worker. If the CMD is java or node and the arguments show your jar, still think before you signal. One process can hold many threads. ps can show one line by default. Threads are not separate processes. They share the address space. kill signals the process, not a random thread, unless you specifically choose a tid. For everyday work the PID is enough.

Background does not mean the process will stand back up after a crash. & only frees the shell. On a crash the process is gone. Starting it again needs a supervisor, such as a systemd service. This chapter does not write that supervisor. Those are later production tools. Here you are learning to see a process, stop it, and leave it in the background. If you close an SSH session and want the process to remain, use nohup or a proper service. & alone is not enough, because a hangup can kill it.

## 3. Signals

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Signals
subtitle: Like PhonePe showing Signals
nodes: Term | Kill | Int
captions: 15 | 9 | 2
pill: ok | focus
step: 1. Term | SIGTERM 15 asks the process to exit. | focus: 0
step: 2. Kill | SIGKILL 9 cannot be caught. | focus: 1
step: 3. Int | SIGINT 2 is what Ctrl-C sends. | focus: 2
:::

### 3.1 15 first, 9 later

:::steps
title: 15 first, 9 later
subtitle: Like PhonePe and 15 first, 9 later
nodes: Term | Kill | Int
captions: 15 | 9 | 2
pill: ok | focus
step: 1. Term | SIGTERM 15 asks the process to exit. | focus: 0
step: 2. Kill | SIGKILL 9 cannot be caught. | focus: 1
step: 3. Int | SIGINT 2 is what Ctrl-C sends. | focus: 2
:::

kill 4242 and kill -15 4242 are the same. The default is TERM. A good program catches it, closes files, flushes buffers, and then exits. kill -9 4242 tells the kernel to remove the process at once. The program gets no chance. Open files can stay half written. A lock can stick. So use 15 first, wait a few seconds, look with ps to see whether the PID is gone, and only then use 9. A successful kill is silent. No output means the signal was delivered, not that the process accepted it and exited cleanly. Run ps again.

You can send only the signals you have a right to send. Killing another user produces Operation not permitted. A wrong PID produces No such process. Both errors are useful. Do not ignore them. kill -l lists signal names. Worth remembering: 1 is SIGHUP, 2 is SIGINT, 9 is SIGKILL, 15 is SIGTERM, and SIGTSTP is the stop. HUP means the terminal went away, and the process often exits. Some daemons reload config on HUP. Do not assume that. Read the process documentation. Do not treat demo-worker as a reload example.

### 3.2 A zombie does not die from kill

:::steps
title: A zombie does not die from kill
subtitle: Like PhonePe and A zombie does not die from kill
nodes: Z | Wait | Reap
captions: defunct | parent | init
pill: ok | focus
step: 1. Z | State Z means the process has already exited. | focus: 0
step: 2. Wait | The parent has not waited, so the entry remains. | focus: 1
step: 3. Reap | When the parent exits, PID 1 can clear the entry. | focus: 2
:::

A zombie, defunct or state Z in ps, is a finished process. The kernel keeps the exit status until the parent waits. A zombie uses almost no CPU or memory. It holds a PID slot. kill -9 cannot remove it, because it is already dead. A signal does not arrive at a dead process. The fix belongs to the parent: fix the parent so it waits, or stop the parent. When the parent exits, the children go to PID 1, and PID 1 waits and reaps the zombie. Killing the parent with 9 is a last option, and only when it is yours and you understand the side effect.

An orphan is different. An orphan is a live process whose parent has exited. PID 1 adopts it. An orphan is running. A zombie is not running. Do not mix the two words in an interview. A zombie is dead and the entry remains. An orphan is alive and has a new parent. Treating both with kill -9 in the same way is wrong. 9 does nothing useful to a zombie. 15 to an orphan can be its normal exit, because it is still running code. The STAT column of ps shows this difference.

## 4. Stopping with care

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Stopping with care
subtitle: Like PhonePe showing Stopping with care
nodes: Cmd | User | Signal
captions: read | own | 15
pill: ok | focus
step: 1. Cmd | Read the CMD and the arguments. | focus: 0
step: 2. User | See whether the UID is yours. | focus: 1
step: 3. Signal | Keep the first signal at 15. | focus: 2
:::

### 4.1 Identify first

:::steps
title: Identify first
subtitle: Like PhonePe and Identify first
nodes: Cmd | User | Signal
captions: read | own | 15
pill: ok | focus
step: 1. Cmd | Read the CMD and the arguments. | focus: 0
step: 2. User | See whether the UID is yours. | focus: 1
step: 3. Signal | Keep the first signal at 15. | focus: 2
:::

Remember a short sequence. From ps, write down the PID and the CMD. From id, see your user. Send kill -15. Wait two or three seconds. Look at that PID again with ps -p. If it is gone, you are done. If it is alive, read the logs and let it exit gracefully if it can. Only then use -9. If STAT is Z, do not send -9. Find the parent. This sequence is the same in production, except there you tell the team first and you touch only the process that belongs to your incident. Here you practice on a demo PID.

nice and renice change priority, not a signal. You do not always have to kill a high CPU process. Sometimes lowering its priority is enough. That is extra detail. The core answer is still signals. For memory, RSS and VSZ show up in ps aux. Do not call them an exact leak until you profile. One snapshot is one number. A trend needs several snapshots. The goal of this chapter is not to collect numbers. It is to identify the process and send the right signal.

### 4.2 The limit of job control

:::steps
title: The limit of job control
subtitle: Like PhonePe and The limit of job control
nodes: Shell | Ps | Hup
captions: local | all | logout
pill: ok | focus
step: 1. Shell | jobs are only this shell's tasks. | focus: 0
step: 2. Ps | ps shows all visible processes. | focus: 1
step: 3. Hup | Logout can kill a background job. | focus: 2
:::

If you opened two terminals, jobs from the first does not show in the second. ps shows in both, according to permissions. So do not SSH to a server and look for jobs when another session started the process. Use ps and pstree. tmux or screen can keep a session after logout. They sit one level above job control. Know their names. The detail can wait. For now it is enough that & is a feature of your current shell, not the machine's service manager.

For practice, run sleep 300 &, look at jobs, find the PID in ps, send kill -15, and confirm with ps. Making a zombie can be hard without a small C program. Explaining a zombie in words is enough for an interview. Do not create one on purpose in production. An orphan means stopping the parent while the child stays alive. Do that carefully in a demo, and do not touch PID 1. Do not copy a company process list. 4242 is a tutorial.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Config
subtitle: Like PhonePe reading a config file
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
subtitle: Like PhonePe keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

4242 is a tutorial PID. Confirm the CMD with ps first. The PID of sleep on your machine will differ. This is not a company process list.

```bash see-process.sh
ps -ef
```

Example output, not run in CI:

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Use -15 first. A successful kill often prints nothing. The second ps can show only the header when the process is already gone.

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

Example output, not run in CI:

```output
  PID STAT CMD
 4242 S    demo-worker
  PID STAT CMD
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like PhonePe running one command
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
line: A process is a running program with a PID and a parent. | Use this as the opening definition.
line: I read the command name before I send a signal. | Use this before kill.
line: SIGTERM asks the process to exit. SIGKILL does not let it clean up. | Use this to justify 15 before 9.
line: A zombie is already dead. kill -9 does not reap it. | Use this when someone wants to kill a Z state.
line: An orphan is still running. PID 1 adopted it. | Use this so zombie and orphan stay apart.
line: Ampersand frees the shell. It is not a service manager. | Use this when a background job dies on logout.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. PID and the list.** The columns of ps -ef include UID, PID, PPID, time, and CMD. UID is which user. A TTY of ? means the process is not attached to a terminal. TIME is CPU time, not wall clock. CMD can include arguments, so you can see whether this is demo-worker or some other binary. ps aux also shows a CPU percentage and a memory percentage. That percentage is for that moment, not a company SLA. top or htop is a live view. ps is a snapshot. In an interview, say the difference between a snapshot and a live view.
- **2. Foreground and background.** sleep 30 holds the shell for thirty seconds. sleep 30 & gives the prompt back at once. The shell keeps job control. The jobs list shows a number, such as [1], and a state of Running or Stopped. fg %1 brings that job to the foreground. bg %1 continues a stopped job in the background. These numbers are not PIDs. They are job numbers of this shell. In another terminal, jobs can be empty, because the job table belongs to that shell. The process still shows up in ps. Keep job control and the process table apart.
- **3. Signals.** kill 4242 and kill -15 4242 are the same. The default is TERM. A good program catches it, closes files, flushes buffers, and then exits. kill -9 4242 tells the kernel to remove the process at once. The program gets no chance. Open files can stay half written. A lock can stick. So use 15 first, wait a few seconds, look with ps to see whether the PID is gone, and only then use 9. A successful kill is silent. No output means the signal was delivered, not that the process accepted it and exited cleanly. Run ps again.
- **4. Stopping with care.** Remember a short sequence. From ps, write down the PID and the CMD. From id, see your user. Send kill -15. Wait two or three seconds. Look at that PID again with ps -p. If it is gone, you are done. If it is alive, read the logs and let it exit gracefully if it can. Only then use -9. If STAT is Z, do not send -9. Find the parent. This sequence is the same in production, except there you tell the team first and you touch only the process that belongs to your incident. Here you practice on a demo PID.

## Practice Questions

1. What are PID and PPID?

:::answer
**Answer:** PID is this process id. PPID is its parent's id.

1. The shell is often the parent of your command.
2. ps -ef shows these columns.
3. A PID can be reused, so read the CMD.
4. PID 1 is often systemd.

**Edges:** ps is a snapshot. top is a live view. The percentage is for that moment, not an SLA.
:::

2. What is the difference between & and Ctrl-Z?

:::answer
**Answer:** & starts a process in the background. Ctrl-Z pauses a foreground process.

1. jobs shows the shell's job numbers, not PIDs.
2. fg brings a job to the front.
3. bg runs a stopped job in the background.
4. Another terminal has a different jobs table.

**Edges:** Ctrl-C is SIGINT, Ctrl-Z is SIGTSTP, and Ctrl-D is EOF. All three are different.
:::

3. What is the difference between SIGTERM and SIGKILL?

:::answer
**Answer:** 15 asks the process to exit cleanly. 9 is removed by the kernel at once and the program cannot catch it.

1. kill without a number is 15.
2. Use 15 first, then ps, then 9 only if you need it.
3. A silent kill means the signal was delivered, not a clean exit.
4. Another user can produce Operation not permitted.

**Edges:** SIGHUP often comes from logout. Some daemons treat it as reload. Do not assume.
:::

4. Why does kill -9 not remove a zombie?

:::answer
**Answer:** A zombie has already exited. The leftover entry is waiting for the parent to wait.

1. STAT Z or defunct shows a zombie.
2. It uses almost no CPU.
3. Fix the parent or stop the parent.
4. PID 1 reaps the zombie when the parent exits.

**Edges:** An orphan is alive and PID 1 becomes its new parent. A zombie is dead.
:::

5. Why can a background process die on logout?

:::answer
**Answer:** The shell can send SIGHUP to the children. & does not turn them into a service.

1. nohup makes the process ignore HUP.
2. A supervisor such as systemd can restart after a crash.
3. jobs does not show in another session.
4. Find the process with ps.

**Edges:** tmux or screen can keep a session after logout. They are separate from the job table.
:::

6. What do you confirm before a signal?

:::answer
**Answer:** The CMD, the arguments, and the UID. Then 15. Then use ps to see whether the PID is gone.

1. A PID can be reused.
2. Look at the list with pgrep first.
3. A wide pkill pattern is dangerous.
4. Do not signal PID 1 in this course.

**Edges:** If STAT is Z, -9 is useless. Find the parent.
:::

## Assignment

On your own machine, run sleep 300 &. Write the job number from jobs. From ps -ef, find its PID and PPID and confirm the CMD is sleep. Send kill -15 to that PID. Then show with ps -p that the process is gone. In a separate note, write in your own words what SIGTERM asks for, why SIGKILL is last, why a zombie does not die from 9, and how an orphan differs from a zombie. Do not signal PID 1. Do not copy ps output from a company server.

## Q&A

:::qa
What is the difference between a process and a program?
---
A program is a file on disk, such as a binary or a script. A process is a running instance of that program, with its own address space, PID, and PPID. One program can create many processes. ps shows processes, not files.

The shell is the parent when you run a command. PID 1 is often systemd. You do not kill it. ps -ef is a snapshot. top is live. Do not call a percentage an SLA. Read the CMD, not only the number, because a PID is reused.
:::

:::qa
How do you separate foreground, background, and stop?
---
The foreground blocks the shell. & starts in the background and returns the prompt. jobs, fg, and bg are that shell's job table. Ctrl-Z is a pause, SIGTSTP, not a kill. bg runs that paused job in the background. Ctrl-C is SIGINT. Ctrl-D is EOF.

A job number is not a PID. jobs does not show in another terminal. ps does. Logout can send SIGHUP. nohup makes the process ignore it. & is not a service manager. On a crash the process does not stand itself back up.
:::

:::qa
In which order do you use kill -15 and kill -9?
---
Use 15 first. That is SIGTERM. The program can close files and exit. Wait two seconds and look with ps -p. If the process is still alive and you know it is stuck, then use 9. SIGKILL cannot be caught, so cleanup does not happen.

Kill can be silent. That means the signal was sent, not that the exit was clean. The wrong user gets a permission error. The wrong PID gets No such process. Do not touch PID 1. Confirm the CMD first.
:::

:::qa
Define a zombie and an orphan.
---
A zombie is a finished process whose parent has not waited. In ps the state is Z or defunct. It does not take CPU. It holds a PID slot. kill -9 does not remove it. The parent should wait, or after the parent exits PID 1 reaps it.

An orphan is a live process whose parent has exited. PID 1 adopts it. An orphan is still running code. It can be stopped with 15. The two words are different. A zombie is a dead entry. An orphan is a living process.
:::

:::qa
How do you use pgrep and pkill safely?
---
pgrep shows PIDs for a pattern. Run that first and confirm the CMD. Then kill -15 one PID. pkill sends the signal directly. A wide pattern, such as only java, can hit many processes. Use it only after you have seen the list.

Stay inside your UID. Another user's process is not your incident. In production, tell the team. Here, practice on sleep or demo-worker. Do not copy a company ps listing.
:::

:::qa
How do you avoid mixing a thread and a process in ps?
---
A process has its own PID and address space. Threads share the work inside that process and share memory. ps often shows one line for one process. A thread id can be different, but everyday kill goes to the PID.

A parent and a child are separate processes. pstree shows their relationship. A job number is not a replacement for that relationship. Use ps first, then the signal. Stopping only one thread is advanced. Process level is enough for this chapter.
:::

