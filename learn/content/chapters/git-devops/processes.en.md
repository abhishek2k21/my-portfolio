---
title: "Processes"
slug: processes
section: git-devops
description: "A process is a running program, a PID identifies it, and SIGTERM asks for a clean exit while SIGKILL gives no chance."
tags: ["linux", "process", "ps", "kill"]
code: none
template: concept
---

## Why it matters

A signal to the wrong number stops someone else's work, and sending `kill -9` first means the process never closes its files. A PID is reused, so remembering only the number is not enough. An interviewer asks how SIGTERM differs from SIGKILL, and how a zombie differs from an orphan. Where you'll see this in a real job is when you read the command name first, send 15, and think about 9 only after a few seconds. This chapter is one Linux process table.

## Definition

A process is a running program. It has its own address space, a PID, and a PPID. PID is the process id. PPID is the id of the parent. When you run a command in the shell, the shell is the parent and the command is the child. `ps` shows a snapshot of the process list. A signal talks to the process. The default signal is SIGTERM, number 15, which asks it to leave. SIGKILL, number 9, cannot be caught.

A tiny example: `sleep 30 &` frees the shell and leaves a background process. `jobs` shows that shell's number. `ps` shows the PID of the same work. The two numbers are not the same.

## How it works

### The list, the parent, and PID 1

`ps -ef` is the unix style: UID, PID, PPID, time, and CMD. UID is which user. A TTY of `?` means the process is not attached to a terminal. TIME is CPU time, not wall clock. `ps aux` shows CPU and memory at one moment. That percentage is not an SLA. `top` is a live view. `ps` is a snapshot. A PID is reused after the old process has finished. Do not send a signal from the number until you have read CMD. Another user's process will not take your signal. Root can signal anyone. Stay with your own user.

`pgrep` finds a PID by name. `pkill` sends a signal by name. Both are dangerous when the pattern is too wide. Look at the `pgrep` list first, then signal one PID. Every process has a parent, except PID 1. When a child finishes, the parent should wait, so the kernel can hand over the exit status. The shell does this. `pstree -p` shows the tree. Do not send `kill -9` to PID 1. It is the root of userspace. Killing it can make the machine unstable. PID 1 inside a container is a different story. That belongs to a later course. Here, remember a normal process table.

### Foreground, background, and the signal

`sleep 30` holds the shell. `sleep 30 &` returns the prompt at once. `jobs` shows this shell's job numbers, such as `[1]`, with state Running or Stopped. `fg %1` brings it to the front. `bg %1` continues a stopped job in the background. These numbers are not PIDs. In another terminal `jobs` can be empty, because the job table belongs to that shell. The process still shows in `ps`.

Ctrl-C sends SIGINT to the foreground. Most programs exit. Ctrl-Z sends SIGTSTP, which is a pause. The process stays in memory and does not take CPU until `fg` or `bg`. Ctrl-D is not a signal. It is EOF on the terminal. Do not mix the three. When the shell closes, children can receive SIGHUP. `nohup` makes the process ignore hangup, so it can keep running after logout. `nohup` is not a service manager. `&` only frees the shell. On a crash the process ends. Starting it again is a supervisor's job.

`kill 4242` and `kill -15 4242` are the same. A careful program catches TERM, closes files, flushes buffers, and then exits. `kill -9` tells the kernel to remove it at once. The program gets no chance. An open file can be left half written. Send 15 first, wait a few seconds, look with `ps -p`, and only then use 9. A successful `kill` often prints nothing. Run `ps` again. Another user gets Operation not permitted. A wrong PID gets No such process. `kill -l` shows the names. 1 is SIGHUP, 2 is SIGINT, 9 is SIGKILL, 15 is SIGTERM, and SIGTSTP is the stop. Some daemons reload config on HUP. Do not assume that.

### Zombie, orphan, and which process is yours

A zombie, state Z or defunct, is a finished process. The kernel keeps the exit status until the parent waits. A zombie takes almost no CPU or memory. It takes a PID slot. `kill -9` does not remove it, because it is already dead. The fix is in the parent: the parent waits, or the parent exits. When the parent exits, children go to PID 1, and PID 1 waits and reaps the zombie. Killing the parent with 9 is a last option, and only when it is yours.

An orphan is different. An orphan is a live process whose parent has died. PID 1 adopts it. An orphan is running. A zombie is not running. 9 is useless on a zombie. 15 on an orphan can be a normal exit. The STAT column of `ps` shows the difference. Threads are not separate processes. They share an address space. For ordinary work the PID is enough.

Remember the sequence. Write the PID and CMD from `ps`. Check your user with `id`. Send `kill -15`. Wait two or three seconds. Look again with `ps -p`. If it is gone, the work is done. If it is still there, then 9. If STAT is Z, do not send 9. Find the parent. `4242` is a tutorial PID, not the number of a live company process. With two terminals, `jobs` shows only in the shell that ran `&`. On a server, use `ps` and `pstree`.

| | SIGTERM `15` | SIGKILL `9` |
| --- | --- | --- |
| What it is | A request to leave, and the program can catch it | The kernel removes it at once, and it cannot be caught |
| Syntax | `kill -15 4242` or just `kill 4242` | `kill -9 4242` |
| When to use | First, so files and buffers can close | When the process is still alive after 15 |
| Speed or memory | A short wait, and a clean exit | Immediate, and a file can be left half written |
| Common pitfall | Treating silence as exit, and not looking at `ps` again | Sending 9 to a zombie, which is already dead |

Pick SIGTERM first, and SIGKILL only when the process is still there after 15, because 9 gives no chance to clean up and a zombie never receives that signal.

## Example

Looking from `~/demo` is the practice. `4242` is a tutorial PID. Confirm CMD first. The PID of `sleep` will differ on your machine. The text below is example output, not a live server.

```bash see-process.sh
ps -ef
```

The text below is example output, not a live server.

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Send `-15` first. When the signal is delivered, often nothing is printed. The text below is example output, not a live server.

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

The text below is example output, not a live server.

```output
  PID STAT CMD
 4242 S    demo-worker
  PID STAT CMD
```

The first `ps` shows state S, which means sleeping. The second is header-only because the process is gone. Do not treat empty output as exit until the second `ps` has been read.

Try it yourself. Why is `[1]` from `jobs` not a PID, and why does a zombie not leave on `kill -9`?

:::answer
`[1]` is this shell's job number. The PID is in `ps`. A zombie is already finished. The kernel keeps the entry until the parent waits. A signal does not reach a dead process.
:::

## Common mistakes

- Sending a signal to a PID without reading CMD. A PID is reused.
- Running `kill -9` first. The process never closes its files.
- Treating the empty output of `kill` as exit. Run `ps -p` again.
- Treating a zombie as an orphan. A zombie is a dead entry. An orphan is a live process.
- Treating `&` as a service. SIGHUP can kill it on logout.

## Summary

- **PID.** A process is a running program. The parent is the PPID. Read CMD before a signal.
- **Jobs.** `&` frees the shell. The number from `jobs` is not a PID. Another terminal does not show it.
- **Stop.** Ctrl-C is SIGINT, Ctrl-Z is a pause, and Ctrl-D is EOF. The three are different.
- **15 then 9.** SIGTERM asks for a clean exit. SIGKILL gives no chance. Send 15, then `ps`.
- **Zombie.** It is a finished entry until the parent waits. `kill -9` does not reap it.

Next, Shell Scripting shows the shebang, `set -euo pipefail`, and quotes.

## Practice

1. Why can `kill` look successful while printing nothing, and how do you confirm?

:::answer
When the signal is delivered, `kill` often stays quiet. That is not proof of a clean exit. Run `ps -p 4242` again. If there is no line under the header, the process is gone. If the state is Z, the process is already dead, and 9 does not remove it.
:::

2. How is an orphan different from a zombie?

:::answer
An orphan is a live process whose parent has died. PID 1 adopts it, and 15 can ask it for a normal exit. A zombie is the entry of a finished process. The parent did not wait. It takes almost no CPU, and it takes a PID slot. `kill -9` does not reap a zombie.
:::

## Interview Q&A

:::qa
What is the difference between SIGTERM and SIGKILL?
---
SIGTERM is number 15 and it is the default. A careful program catches it, closes files, and then exits. SIGKILL is number 9. The kernel removes the process at once, and the program cannot catch the signal. Send 15 first, wait a few seconds, look with `ps`, and only then use 9. `kill` can stay quiet when the signal is delivered. Do not treat empty output as exit. 9 is useless on a zombie, because it is already dead.
:::

:::qa
What is the difference between a zombie and an orphan?
---
A zombie is a finished process. The kernel keeps the exit status until the parent waits. It takes almost no CPU, it takes a PID slot, and `kill -9` does not remove it. An orphan is a live process whose parent has died. PID 1 adopts it. SIGTERM on an orphan can be a normal exit. Do not treat the two the same way. The STAT column shows Z for a zombie.
:::

:::qa
What do `jobs` and `ps` show that is different?
---
`jobs` shows this shell's job numbers, such as `[1]`, and the state Running or Stopped. That is not a PID. The list can be empty in another terminal. `ps` shows the process table, with PID and CMD, according to permissions. `&` frees the shell. It does not start the process again after a crash. When the shell closes, SIGHUP can kill the child. `nohup` makes hangup ignored, and it does not replace a service manager.
:::

:::qa
What do you confirm before a signal?
---
Write the PID and CMD from `ps`, and check your user with `id`. Another user's process will not take your signal. A PID is reused, so the number alone is not enough. Then `kill -15`, a short wait, then `ps -p`. If the state is Z, find the parent and do not send 9. Do not signal PID 1. The tutorial number `4242` is not the number of a live company process.
:::
