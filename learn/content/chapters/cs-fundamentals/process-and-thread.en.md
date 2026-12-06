---
title: "Process and thread"
slug: process-and-thread
section: cs-fundamentals
description: "A process has its own memory. A thread keeps its own stack in that memory. Two threads share one menu."
tags: [process, thread, os, stack]
---

## Introduction

A process is a running program with its own memory. The operating system gives it a number, a pid, a process id. Our pid 41 is a study number, not a fact about a machine. A thread is one line of work inside that process. A thread has its own stack, the call frames. Heap memory, such as a menu, is shared by the threads. This file is not a browser from Google. The program is a trace, not a live race.

The first program shows one process, memory menu, and two threads: the cooker's stack is chop, the packer's stack is box. Shared memory is still one menu. The second program walks thread states: new, runnable, running, terminated. This is a trace of one thread, not two real threads at once. That is why the output is the same every time. A race happens when two threads write one field together. That code is not here.

## 1. A process has memory

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: A process has memory
subtitle: Like Google showing a menu kept inside one process
nodes: Pid | Memory | Wall
captions: 41 | menu | other process
pill: ok | focus
step: 1. Pid | Pid 41 is this process's number. | focus: 0
step: 2. Memory | Memory menu belongs to that process. | focus: 1
step: 3. Wall | A wall means another process cannot write this menu directly. | focus: 2
:::

### 1.1 Pid and address space

:::steps
title: Pid and address space
subtitle: Like Google and Pid and address space
nodes: Pid | Memory | Wall
captions: 41 | menu | other process
pill: ok | focus
step: 1. Pid | Pid 41 is this process's number. | focus: 0
step: 2. Memory | Memory menu belongs to that process. | focus: 1
step: 3. Wall | A wall means another process cannot write this menu directly. | focus: 2
:::

An address space is the addresses a process treats as its own. The menu is in that space. Another process, pid 42, keeps a separate space. It cannot change 41's menu with a direct pointer. The operating system builds this wall. That is why one bad process does not easily break another. To talk, you need a pipe, a socket, or a file. That is a different chapter. Here the name of the wall is enough.

Creating a process is expensive because a new address space and resources are needed. Creating a thread is cheaper because the space stays the same. That is why one server keeps many threads, not many processes, when the work should be shared. A separate process is for when you want the wall, such as a plugin whose crash should spare the main process. Both are choices. Do not always say threads, and do not always say processes either.

### 1.2 One menu, two jobs

:::steps
title: One menu, two jobs
subtitle: Like Google and One menu, two jobs
nodes: Cooker | Packer | Menu
captions: chop | box | one copy
pill: ok | focus
step: 1. Cooker | The cooker's stack is chop. | focus: 0
step: 2. Packer | The packer's stack is box. | focus: 1
step: 3. Menu | The menu is one copy for both. | focus: 2
:::

ProcessThreadDemo prints four lines. process pid=41 memory=menu. thread cooker stack=chop. thread packer stack=box. shared memory still one menu. The stack is private, so chop and box do not overwrite each other. The menu is shared, so if the cooker changes a price the packer sees that new price. That is the benefit and the home of the bug. The benefit: no copy. The bug: a write without a rule.

Local variables live on the stack. Objects, such as a menu list, live on the heap. A static field is also shared between threads, like the heap. A local int is not shared. This is true in Java too. Two threads that add to one ArrayList without a lock can break the list. We did not do that add. The trace has only names. Lock code already belongs to a concurrency chapter. Here the definition is the point.

One process, one menu, two stacks. The menu does not become two copies.

```java ProcessThreadDemo.java run
public class ProcessThreadDemo {
    public static void main(String[] args) {
        // One process owns the menu memory. Two threads keep separate stacks.
        System.out.println("process pid=41 memory=menu");
        System.out.println("thread cooker stack=chop");
        System.out.println("thread packer stack=box");
        System.out.println("shared memory still one menu");
    }
}
```

**Expected output**

```output
process pid=41 memory=menu
thread cooker stack=chop
thread packer stack=box
shared memory still one menu
```

## 2. A thread's state

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: A thread's state
subtitle: Like Google showing one line from new to terminated
nodes: New | Run | End
captions: created | cpu | done
pill: ok | focus
step: 1. New | New means the thread exists and has not run. | focus: 0
step: 2. Run | Run goes from runnable to running when a CPU is given. | focus: 1
step: 3. End | End is terminated, the work is finished. | focus: 2
:::

### 2.1 Four names

:::steps
title: Four names
subtitle: Like Google and Four names
nodes: New | Run | End
captions: created | cpu | done
pill: ok | focus
step: 1. New | New means the thread exists and has not run. | focus: 0
step: 2. Run | Run goes from runnable to running when a CPU is given. | focus: 1
step: 3. End | End is terminated, the work is finished. | focus: 2
:::

ThreadStatesDemo prints start new, then new to runnable, runnable to running, and running to terminated. Runnable means ready, waiting for a CPU. Running means the CPU is giving time to this one now. The difference is that ready and running are not the same. Many threads can be runnable. In this simple model a CPU runs one at a time. The scheduler is the next chapter. Here only the names.

Blocked or waiting is another state, when a thread has stopped on a lock or a sleep. You do not call it runnable until it is ready again. This state is not in our trace, so four names stay clear. Java's Thread.State has NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED. Our runnable and running are OS words. Inside Java's RUNNABLE the OS can hide both. Do not mix the names. Say which language.

The state goes from new to runnable, running, then terminated. A trace of one thread.

```java ThreadStatesDemo.java run
public class ThreadStatesDemo {
    public static void main(String[] args) {
        // A thread walks new, runnable, running, then terminated in this trace.
        String[] states = {"new", "runnable", "running", "terminated"};
        System.out.println("start " + states[0]);
        for (int i = 1; i < states.length; i++) {
            System.out.println(states[i - 1] + " -> " + states[i]);
        }
    }
}
```

**Expected output**

```output
start new
new -> runnable
runnable -> running
running -> terminated
```

### 2.2 A context switch

:::steps
title: A context switch
subtitle: Like Google and A context switch
nodes: Save | Load | Cost
captions: stack | other | time
pill: ok | focus
step: 1. Save | Save the running thread's stack pointer. | focus: 0
step: 2. Load | Load the other thread's pointer. | focus: 1
step: 3. Cost | The cost is time when no job is moving. | focus: 2
:::

A context switch means the CPU leaves one thread and picks up another. Save the old stack pointer, load the new one. Registers too. The OS does this work. During the switch your menu code is not running. Too many threads, too many switches, less work. So building a thousand threads is not always faster. Our trace does not print a switch. One thread finishes. Learn the name so you can use it in the scheduler chapter.

The difference between a user thread and a kernel thread is not deep here. This much: if the OS knows, it can switch. A green thread, which the language runs itself while the OS sees one, is a different model. Java today uses OS threads. The old story was different. In an interview, say the current model: one Java thread, one OS thread, in the common setup. Do not invent a proof about every JVM.

## 3. The rule of sharing

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: The rule of sharing
subtitle: Like Google showing a private stack and a shared menu
nodes: Stack | Heap | Code
captions: private | menu | same instructions
pill: ok | focus
step: 1. Stack | Each thread has its own stack. | focus: 0
step: 2. Heap | The heap menu is one. | focus: 1
step: 3. Code | Both can run the same instructions. | focus: 2
:::

### 3.1 What is shared

:::steps
title: What is shared
subtitle: Like Google and What is shared
nodes: Stack | Heap | Code
captions: private | menu | same instructions
pill: ok | focus
step: 1. Stack | Each thread has its own stack. | focus: 0
step: 2. Heap | The heap menu is one. | focus: 1
step: 3. Code | Both can run the same instructions. | focus: 2
:::

Two threads can run the same method. The instructions are shared. The local variables are not. That is because the method frame is built on the stack. The menu object is one on the heap, and both references can see it. If you make a local copy of the menu, sharing ends, consistency is easier, and memory doubles. It is a choice. In our trace no copy was made. The line clearly says one menu.

Sharing is fine when the write has a rule. Reading alone is often safe. Writing wants a lock or an atomic. Atomic means one small update does not break in the middle. An int increment can also break with two threads without an atomic. We did not show an increment. Say: share the read, give the write a rule. Do not start threads without a rule.

### 3.2 When a separate process

:::steps
title: When a separate process
subtitle: Like Google and When a separate process
nodes: Wall | Crash | Talk
captions: plugin | dies alone | message
pill: ok | focus
step: 1. Wall | A wall is needed when the code is outside your trust. | focus: 0
step: 2. Crash | A crash should stop at that process. | focus: 1
step: 3. Talk | Talk happens by a message, not by a pointer. | focus: 2
:::

A browser keeps many processes so one tab's crash does not take the whole browser. This is a public idea, not a company's private number. Our pid 41 shows one process. Add a second process when you say isolation. Add threads when you say sharing. Both can exist together: many processes, and many threads in each. First one question: do you need the wall or not.

Fork means a new process, starting from a copy of the old memory. Threads do not fork. They share. In Java the word fork is rare. ProcessBuilder can start a new process. We did not call ProcessBuilder, because the output would depend on the OS. The trace is fixed. When you start a real process, the pid will change. 41 is a constant here.

## 4. No race here

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: No race here
subtitle: Like Google showing two threads not writing one field
nodes: Fixed | Race | Later
captions: same output | not shown | scheduler
pill: ok | focus
step: 1. Fixed | The fixed output is the same every run. | focus: 0
step: 2. Race | A race is not shown in this file. | focus: 1
step: 3. Later | Later the scheduler will choose who runs. | focus: 2
:::

### 4.1 Why a trace

:::steps
title: Why a trace
subtitle: Like Google and Why a trace
nodes: Fixed | Race | Later
captions: same output | not shown | scheduler
pill: ok | focus
step: 1. Fixed | The fixed output is the same every run. | focus: 0
step: 2. Race | A race is not shown in this file. | focus: 1
step: 3. Later | Later the scheduler will choose who runs. | focus: 2
:::

If main started two Java threads and both wrote the menu, the OS would decide the print order and the expected output would break. So we did not start threads. We printed their names. This is not a lie. It is a diagram. When you want to show a race, write a test with a lock whose result is fixed, such as an atomic count. Do not build a flaky test without a lock.

A deadlock is not here either. The opposite order of two locks will be a trace in a later OS chapter, not a hang. The base of process and thread is this: a wall around memory, a stack that is not shared, and four state names. The scheduler sits on top of this. We will see it with time in the next chapter.

### 4.2 Next is time

:::steps
title: Next is time
subtitle: Like Google and Next is time
nodes: Ready | Cpu | Pick
captions: runnable | one | scheduler
pill: ok | focus
step: 1. Ready | Many threads can be ready. | focus: 0
step: 2. Cpu | In this model a CPU runs one at a time. | focus: 1
step: 3. Pick | Pick is the scheduler's job. | focus: 2
:::

The account of the process chapter: pid 41, one menu, two stacks chop and box. States new, runnable, running, terminated. The name context switch arrived, not a print. Java's RUNNABLE and the OS word running are different words. The next chapter is CPU scheduling: first come first served, and round robin with a quantum. There will be numbers of time there.

In an interview, one line: a process is a wall around memory, and a thread is work inside that wall. A second line: the stack is private, the heap is shared. A third: pid 41 is for study. We are not writing their process count.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A process has its own memory. A thread shares that memory and keeps its own stack. | One menu, two stacks.
line: Pid 41 is a study number, not a live process. | The output stays fixed.
line: Runnable means ready. Running means the CPU is on this thread. | Do not mix them with Java's one word.
line: A context switch saves one stack and loads another. | That time is not your code.
line: I use a process when I want a wall, and a thread when I want to share. | Both can exist together.
line: I did not start two threads, because a race would change the print. | The trace is a diagram.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A process has memory.** An address space is the addresses a process treats as its own. The menu is in that space. Another process, pid 42, keeps a separate space. It cannot change 41's menu with a direct pointer. The operating system builds this wall. That is why one bad process does not easily break another. To talk, you need a pipe, a socket, or a file. That is a different chapter. Here the name of the wall is enough.
- **2. A thread's state.** ThreadStatesDemo prints start new, then new to runnable, runnable to running, and running to terminated. Runnable means ready, waiting for a CPU. Running means the CPU is giving time to this one now. The difference is that ready and running are not the same. Many threads can be runnable. In this simple model a CPU runs one at a time. The scheduler is the next chapter. Here only the names.
- **3. The rule of sharing.** Two threads can run the same method. The instructions are shared. The local variables are not. That is because the method frame is built on the stack. The menu object is one on the heap, and both references can see it. If you make a local copy of the menu, sharing ends, consistency is easier, and memory doubles. It is a choice. In our trace no copy was made. The line clearly says one menu.
- **4. No race here.** If main started two Java threads and both wrote the menu, the OS would decide the print order and the expected output would break. So we did not start threads. We printed their names. This is not a lie. It is a diagram. When you want to show a race, write a test with a lock whose result is fixed, such as an atomic count. Do not build a flaky test without a lock.

## Practice Questions

1. How do two threads see the menu of pid 41?

:::answer
**Answer:** One copy. If the cooker changes a price, the packer sees it.

1. The stacks differ, chop and box.
2. The heap is shared.
3. Another process cannot write with a direct pointer.

**Edges:** A local int is not shared.
:::

2. What is the difference between runnable and running?

:::answer
**Answer:** Runnable is ready. Running has the CPU now.

1. Many can be runnable.
2. In this model a CPU runs one.
3. Java's RUNNABLE can hide both.

**Edges:** Blocked is when it has stopped on a lock.
:::

3. Why is a context switch expensive?

:::answer
**Answer:** The stack and registers are saved and loaded. Your code does not run in the middle.

1. Too many threads, too many switches.
2. A thousand threads are not always faster.
3. The trace did not print a switch.

**Edges:** The OS does the switch.
:::

4. When do you take a separate process?

:::answer
**Answer:** When you need the wall, such as a crash staying apart.

1. If you need sharing, use a thread.
2. Both can exist together.
3. Fork starts from a copy.

**Edges:** ProcessBuilder was not called here. The pid is fixed.
:::

5. Why is a race not in this file?

:::answer
**Answer:** The OS can change the print order of two threads. The expected output would break.

1. We did not start threads.
2. We printed the names.
3. A test with a lock should be fixed.

**Edges:** Do not build a flaky test.
:::

6. The difference between stack and heap in one line?

:::answer
**Answer:** The stack is the thread's private frames. The heap is shared objects, such as the menu.

1. A static is shared too.
2. A local int is not shared.
3. A write needs a lock.

**Edges:** A read is often safe.
:::

## Assignment

Print a trace: process pid 41 memory menu, two threads cooker chop and packer box, and one line that shared memory is still one menu. Then print states new, runnable, running, terminated. Do not start two Java threads. In a comment, say the stack is private and the heap is shared. Do not make the pid random.

## Q&A

:::qa
What is the difference between a process and a thread?
---
A process has its own memory, an address space, and the OS gives it a pid. A thread is one line of work inside that process. The thread's stack is its own. Heap memory such as a menu is shared.

Creating a process is expensive because a new space is needed. A thread is cheaper because the space stays. If you need the wall, use a process. If you need sharing, use a thread. Both can exist together.
:::

:::qa
How can two threads break one menu?
---
Both write one field without a lock. One write can break in the middle. Reading alone is often safe. A local int is on the stack and is not shared.

That write is not in this file, because the OS would change the print order. The trace shows names. A race test should be fixed, with a lock or an atomic.
:::

:::qa
Why are runnable and Java's RUNNABLE different?
---
In the OS, runnable means ready and running means the CPU is given. Java's RUNNABLE can keep both under one name. BLOCKED and WAITING are separate, when the thread has stopped.

Our trace shows four steps: new, runnable, running, terminated. Blocked is not in it, so the names stay clear. Say the language. Do not mix them.
:::

:::qa
What does a context switch save?
---
The old thread's stack pointer and registers, then a load of the new one. Your code does not run in the middle. Too many switches mean less work.

That is why a thousand threads are not always faster. The trace did not print a switch. The name is for the scheduler chapter.
:::

:::qa
Why is pid 41 not a fact?
---
It is a study constant so the output stays the same. A real process pid is given by the OS and it changes. ProcessBuilder did not run here.

Another process cannot write this menu directly. Talk happens through a file or a socket. A browser keeps many processes for isolation. That is a public idea, not a count.
:::

:::qa
What is the difference between fork and a thread?
---
Fork is a new process, starting from a copy of memory. A thread shares, it does not copy. In Java a new process can be ProcessBuilder. A thread is the Thread class.

We did not start either. The trace is fixed. When you run the real thing, the pid and the order will change. Here 41 and chop and box are constants.
:::

