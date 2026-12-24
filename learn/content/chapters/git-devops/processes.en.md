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

Sending a signal to the wrong PID can kill someone else's work, and reaching for `kill -9` first prevents a process from closing its files cleanly. Because PIDs are recycled, checking the number alone is never enough. Interviewers ask how `SIGTERM` differs from `SIGKILL` and how a zombie differs from an orphan. In production, you always verify the command name first, send `15`, wait a few seconds, and escalate to `9` only if needed—this chapter explains the Linux process table.

## Definition

A *process* is a running program with its own address space, a process ID (*PID*), and a parent process ID (*PPID*). When you run a command in a shell, the shell is the parent and the command is the child, and `ps` displays a snapshot of that table. Signals communicate with processes: default `SIGTERM` (`15`) asks for a clean exit, whereas `SIGKILL` (`9`) terminates immediately and cannot be caught.

For example, `sleep 30 &` frees your shell and starts a background job: `jobs` prints that shell's job number, while `ps` prints the system-wide PID—two different numbers.

## How it works

### The list, the parent, and PID 1

`ps -ef` prints Unix-style columns (`UID`, `PID`, `PPID`, `TIME`, `CMD`): `TTY` of `?` means no attached terminal, and `TIME` is CPU time rather than wall-clock time. `ps aux` shows a snapshot of CPU and memory usage (whereas `top` is live). Because the kernel reuses PIDs after processes exit, always confirm `CMD` before signaling—and remember normal users can only signal their own processes while `root` can signal any.

`pgrep` finds PIDs by name and `pkill` signals them directly, which is risky if a pattern matches too broadly—always check `pgrep` first, then signal a specific PID. Every process except PID `1` has a parent that waits on it to collect its exit status (`pstree -p` shows the hierarchy). Never send `kill -9` to PID `1`, the root of userspace, as killing it destabilizes the machine (PID `1` inside containers behaves differently, covered in Docker).

### Foreground, background, and the signal

`sleep 30` blocks the shell, while `sleep 30 &` returns the prompt immediately. `jobs` lists this shell's jobs (`[1] Running`), `fg %1` brings one to the foreground, and `bg %1` resumes a stopped job in the background; these job numbers are local to that shell, though `ps` shows the PID across all terminals.

Pressing Ctrl-C sends `SIGINT` to the foreground process (usually exiting), Ctrl-Z sends `SIGTSTP` to pause it in memory until `fg` or `bg`, and Ctrl-D sends `EOF` (not a signal). Closing a shell sends `SIGHUP` to its children unless wrapped with `nohup`, though neither `&` nor `nohup` restarts a crashed process like a real supervisor.

`kill 4242` and `kill -15 4242` both send `SIGTERM`, allowing well-behaved programs to close files and flush buffers before exiting. `kill -9` forces the kernel to kill the process immediately, risking half-written files. Always try `15` first, wait a few seconds, check `ps -p`, and only use `9` if it refuses to stop (`kill -l` lists signal names: `1` HUP, `2` INT, `9` KILL, `15` TERM). Note that a successful `kill` prints nothing, so always re-check `ps`.

### Zombie, orphan, and which process is yours

A *zombie* (`Z` or `defunct`) is an already-finished process whose exit status the kernel holds until its parent calls `wait`. It uses almost no CPU or memory—just a PID slot—and `kill -9` cannot remove it because it is already dead; instead, the parent must wait or exit so PID `1` reaps it.

An *orphan* is a live, running process whose parent died and which PID `1` adopts; unlike a zombie, `kill -15` can shut down an orphan normally (`ps` `STAT` distinguishes them). Threads share an address space inside one process, so the PID covers ordinary process control.

Follow a safe sequence: inspect `PID` and `CMD` with `ps`, verify your user with `id`, send `kill -15`, wait two to three seconds, and check `ps -p` again before ever considering `9` (and never send `9` to `Z`). Here `4242` is a tutorial PID, not a live service.

| | SIGTERM `15` | SIGKILL `9` |
| --- | --- | --- |
| What it is | A request to leave, and the program can catch it | The kernel removes it at once, and it cannot be caught |
| Syntax | `kill -15 4242` or just `kill 4242` | `kill -9 4242` |
| When to use | First, so files and buffers can close | When the process is still alive after 15 |
| Speed or memory | A short wait, and a clean exit | Immediate, and a file can be left half written |
| Common pitfall | Treating silence as exit, and not looking at `ps` again | Sending 9 to a zombie, which is already dead |

Pick SIGTERM first, and SIGKILL only when the process is still there after 15, because 9 gives no chance to clean up and a zombie never receives that signal.

## Example

Looking from `~/demo` is the practice. `4242` is a tutorial PID. Confirm CMD first. The PID of `sleep` will differ on your machine.

```bash see-process.sh
ps -ef
```

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Send `-15` first. When the signal is delivered, often nothing is printed. 

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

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
