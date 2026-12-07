---
title: Deadlock
slug: os-deadlock
section: cs-fundamentals
description: "Two threads take two locks in opposite order. If four conditions hold together, deadlock is possible. The program does not hang."
tags: [deadlock, locks, coffman, os]
---

## Introduction

A deadlock happens when two or more threads wait for each other's resource and nobody moves forward. A resource here is a lock, a shared thing with one owner at a time. This file is not a matching engine from Uber. The program only prints lines. It does not stick inside a synchronized block, because no real locks were taken. The trace is for understanding, not for showing a hang.

The first program gives A lock 1 and B lock 2, then A waits for lock 2 and B waits for lock 1. The last line says each waits for the lock the other holds. The second program sets four conditions true: mutual exclusion, hold and wait, no preemption, and circular wait. If all four are true, deadlock possible is true. If one is false, this combination is not possible. Prevention is breaking one condition.

## 1. Opposite order

### 1.1 A and B

DeadlockTraceDemo prints five lines and returns. The first two are holds. The next two are waits. The last line names the cycle. If this were real synchronized, A would hold lock 1 and wait for lock 2, B would hold lock 2 and wait for lock 1, and the process would never return. The test would fail on a timeout. So we replaced the locks with strings. You can read the cycle. You do not see a hang. That is on purpose.

Keeping the same order breaks the cycle. Both take lock 1 first, then lock 2. Whoever takes lock 1 first will also take lock 2, the other waits on lock 1, the first one releases, and the other moves on. Circular wait does not form. This is lock ordering, the cheapest prevention. Write one global order of locks and take them in that order. In an interview, say this first, then the conditions.

A holds lock 1 and B holds lock 2. Then each waits for the other. The program returns.

```java DeadlockTraceDemo.java run
public class DeadlockTraceDemo {
    public static void main(String[] args) {
        // Opposite lock order. This trace prints the wait and does not hang.
        System.out.println("thread A holds lock 1");
        System.out.println("thread B holds lock 2");
        System.out.println("thread A waits for lock 2");
        System.out.println("thread B waits for lock 1");
        System.out.println("deadlock: each waits for the lock the other holds");
    }
}
```

**Expected output**

```output
thread A holds lock 1
thread B holds lock 2
thread A waits for lock 2
thread B waits for lock 1
deadlock: each waits for the lock the other holds
```

### 1.2 Three threads too

A cycle can be larger than two. A, B, and C in a ring. The example of two is small, so the print uses that. The idea of three is the same: each wants the next and does not release its own. In a detection graph the nodes are threads and an edge is a wait. If there is a cycle, there is deadlock. We did not write graph code. Two nodes are enough. Say: the cycle is the heart of the definition.

Livelock is different. Both keep moving, they are not waiting, but no work happens, like both taking a side step forever. Starvation is different. One never gets the resource while others run. In a deadlock nobody runs. Keep the three names apart. Our trace is a deadlock. It is not a livelock loop and not a starvation priority.

## 2. Four conditions

### 2.1 All true

Coffman's four conditions are treated as necessary for deadlock. Mutual exclusion: one thread at a time on the resource. Hold and wait: hold one lock and ask for another. No preemption: the OS does not steal the lock and give it away. Circular wait: a cycle. CoffmanCheckDemo sets all four true and prints deadlock possible=true. This is an AND. One false, the whole thing is false. The program multiplies booleans. There is no scheduler.

Necessary means this deadlock does not happen without them. Sufficient is not automatic in every system, because timing is also needed. The conditions can be true and the race still never forms, if the two never arrive together. Say: possible, not certain. Our print says possible. It does not say happened. The first program is a trace of happened, on strings. Do not call them one event.

All four conditions are true, so deadlock possible is true. One false makes the whole thing false.

```java CoffmanCheckDemo.java run
public class CoffmanCheckDemo {
    public static void main(String[] args) {
        // Four conditions together mean deadlock can occur. One false condition blocks it.
        boolean mutual = true;
        boolean holdAndWait = true;
        boolean noPreempt = true;
        boolean circular = true;
        System.out.println("mutual exclusion=" + mutual);
        System.out.println("hold and wait=" + holdAndWait);
        System.out.println("no preemption=" + noPreempt);
        System.out.println("circular wait=" + circular);
        boolean possible = mutual && holdAndWait && noPreempt && circular;
        System.out.println("deadlock possible=" + possible);
    }
}
```

**Expected output**

```output
mutual exclusion=true
hold and wait=true
no preemption=true
circular wait=true
deadlock possible=true
```

### 2.2 Break one

Prevention removes one condition. Lock ordering removes circular wait. Taking every lock at once reduces hold and wait, but you hold more locks for longer. A try lock with a timeout is not the same as no preemption. It is giving up the wait. Remove mutual exclusion when the resource can be shared, such as a read-only file. You cannot share a lock if the work is a write. Ordering is the most practical. Say the costs of the others.

Detection is different from prevention. Let it run, find a cycle in the graph, then abort one. A database sometimes does this. An OS does not do it on every lock. It is expensive. We did not write a detector. Say: ordering first, detection when you can live with an abort. Abort means removing that thread's work and maybe doing it again. A side effect, such as an email, does not disappear with the abort.

## 3. The banker's name

### 3.1 A maximum in advance

The banker's algorithm is avoidance. Each thread states its maximum in advance. The OS gives a lock only when some safe sequence remains, in which everyone can take their max and finish. Unsafe does not mean deadlock now. It means it can happen later. This is more expensive than ordering, and the maximum must be true. A wrong max is a wrong safe. We did not run the numbers. The name and the difference are enough. In an interview, do not build the matrix until someone asks.

Avoidance, prevention, and detection are three different things. Prevention breaks a condition, such as order. Avoidance stops the state from becoming unsafe, the banker. Detection finds a cycle afterwards. Our code is a prevention trace, with strings, and the AND of the conditions. There is no banker loop. Do not stir the three names into one sentence.

### 3.2 A database too

If two transactions wait for each other's row, that is the same deadlock. The database sees the cycle and rolls one back. The application should retry. The retry should be idempotent, the pay-9 from the delivery chapter. SQL did not run here. The idea is that an OS lock and a database row lock are the same cycle. Different syntax, the same wait.

A timeout is also a practical tool. Wait too long, give up, retry. This is not detection, because the cycle was not proved. The other thread might simply be slow, not deadlocked. A timeout still keeps the system alive. The cost is a wrong retry. If the work is idempotent, the cost is smaller. We did not write timeout code. The trace returns immediately.

## 4. Do not run a hang

### 4.1 Keep the test alive

A lesson program must terminate. A deadlock demo that sticks is not a demo. It is a bug. That is why these are strings. You are looking at a figure. When you write synchronized yourself, keep the order the same so a test does not need a timeout. If a test sometimes sticks, the order is broken. Do not call a flaky hang a race. Call it the smell of a deadlock.

Keep nested locks few. If one lock is enough, do not take a second. If you need two, write one order in a comment at the top of the file. In our trace the order is opposite on purpose, so the cycle shows. Do not leave the opposite order in correct code. Write the right order in the comment. That is the review.

### 4.2 Next is the network

The account of the deadlock chapter: A has lock 1, B has lock 2, a cross wait, and the program returns. All four conditions are true, so possible is true. Ordering breaks the cycle. The banker is avoidance, not code. Detection is an abort, not code. The next chapter is OSI and TCP/IP, packet layers. We are not writing their lock tree.

In an interview, first two lines of the cycle, then the name of one condition you will break, usually circular wait by ordering. Then the point that the demo did not stick. Three steps. Keep possible and happened apart, because the cycle was shown with strings and a real lock was not taken.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A holds lock 1 and waits for lock 2. B holds lock 2 and waits for lock 1. | The cycle. The program still returns.
line: All four Coffman conditions together make deadlock possible, not certain. | One false breaks the AND.
line: I take locks in one global order so the cycle cannot form. | Lock 1 then lock 2.
line: The banker is avoidance. Ordering is prevention. Detection aborts later. | Three different tools.
line: Livelock keeps moving. Deadlock does not move. | Starvation is the third name.
line: This trace uses strings. It does not take real locks. | The test must finish.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Opposite order.** DeadlockTraceDemo prints five lines and returns. The first two are holds. The next two are waits. The last line names the cycle. If this were real synchronized, A would hold lock 1 and wait for lock 2, B would hold lock 2 and wait for lock 1, and the process would never return. The test would fail on a timeout. So we replaced the locks with strings. You can read the cycle. You do not see a hang. That is on purpose.
- **2. Four conditions.** Coffman's four conditions are treated as necessary for deadlock. Mutual exclusion: one thread at a time on the resource. Hold and wait: hold one lock and ask for another. No preemption: the OS does not steal the lock and give it away. Circular wait: a cycle. CoffmanCheckDemo sets all four true and prints deadlock possible=true. This is an AND. One false, the whole thing is false. The program multiplies booleans. There is no scheduler.
- **3. The banker's name.** The banker's algorithm is avoidance. Each thread states its maximum in advance. The OS gives a lock only when some safe sequence remains, in which everyone can take their max and finish. Unsafe does not mean deadlock now. It means it can happen later. This is more expensive than ordering, and the maximum must be true. A wrong max is a wrong safe. We did not run the numbers. The name and the difference are enough. In an interview, do not build the matrix until someone asks.
- **4. Do not run a hang.** A lesson program must terminate. A deadlock demo that sticks is not a demo. It is a bug. That is why these are strings. You are looking at a figure. When you write synchronized yourself, keep the order the same so a test does not need a timeout. If a test sometimes sticks, the order is broken. Do not call a flaky hang a race. Call it the smell of a deadlock.
- **5. Edge.** Real synchronized in this order would stick.

## Practice Questions

1. What does the last line of the trace say?

:::answer
**Answer:** each waits for the lock the other holds.

1. A holds lock 1.
2. B holds lock 2.
3. The program returns.

**Edges:** Real synchronized in this order would stick.
:::

2. What does the AND of the four conditions give?

:::answer
**Answer:** deadlock possible=true when all are true.

1. One false makes the whole thing false.
2. Possible is not certain happened.
3. Timing is also needed.

**Edges:** The program does not run a scheduler.
:::

3. Which condition does lock ordering break?

:::answer
**Answer:** Circular wait. Both take lock 1 first, then lock 2.

1. This is cheap prevention.
2. Hold and wait shrinks if you take them together.
3. Then you hold more locks for longer.

**Edges:** You cannot remove mutual exclusion on a write.
:::

4. How is livelock different from deadlock?

:::answer
**Answer:** In livelock both move and no work happens. In deadlock nobody runs.

1. In starvation one never gets it.
2. The trace is a deadlock.
3. Keep the three names apart.

**Edges:** The side-step example is livelock.
:::

5. How is the banker different from ordering?

:::answer
**Answer:** The banker asks for a max in advance and looks for a safe sequence. Ordering is only a sequence of locks.

1. Unsafe is not deadlock now.
2. A wrong max is a wrong safe.
3. The matrix did not run here.

**Edges:** Detection aborts. The banker does not.
:::

6. Why is a timeout not detection?

:::answer
**Answer:** The cycle was not proved. The other one might be slow. The system still stays alive.

1. The retry should be idempotent.
2. There is no timeout in the code.
3. The trace returns immediately.

**Edges:** An email does not disappear with an abort.
:::

## Assignment

Print five lines: A holds lock 1, B holds lock 2, A waits for 2, B waits for 1, and one line for the cycle. Then set four booleans true and print deadlock possible true. Do not take a real lock with synchronized. In a comment, write the safe order, lock 1 then lock 2, which is the opposite of this trace.

## Q&A

:::qa
What is the deadlock cycle in this trace?
---
A holds lock 1 and wants lock 2. B holds lock 2 and wants lock 1. Nobody releases. The program prints strings and returns. It does not take a real lock.

Real synchronized in this order hangs. The test fails on a timeout. That is why the demo is strings. You read the cycle. The process does not stick.
:::

:::qa
What are Coffman's four conditions?
---
Mutual exclusion, one owner. Hold and wait, hold one and ask for another. No preemption, the lock is not stolen. Circular wait, a cycle. The AND of all four makes it possible.

One false makes the whole thing false. Possible does not mean it always happens. Timing is also needed. The print says possible. The first program shows a cycle on strings. They are not one event.
:::

:::qa
What is the cheapest prevention?
---
Lock ordering. One global order of every lock, and both threads use it. This breaks circular wait. Both take 1 then 2.

Taking every lock at once reduces hold and wait but holds more locks for longer. A try timeout gives up the wait. It does not prove a cycle. Ordering is practical.
:::

:::qa
What does the banker do?
---
It hears each thread's maximum in advance and gives a lock only when a safe sequence remains. Unsafe is not deadlock now. It is a later risk. A wrong max is a wrong decision.

This is avoidance, not ordering, and not detection. We did not run the matrix. The name and the difference are enough until someone asks.
:::

:::qa
Why are livelock and starvation different?
---
In livelock both move and no work happens. In starvation one never gets the resource while others run. In a deadlock nobody on the cycle runs.

The trace shows a deadlock. The livelock side step and the starvation priority are not code here. Say the three names apart.
:::

:::qa
How does a database deadlock match an OS lock?
---
If two transactions wait for each other's row, that is the same cycle. The database rolls one back. The application should retry, with an idempotent id.

A timeout does not prove a cycle. A slow transaction can also time out. An email does not disappear with an abort. SQL did not run here. The idea is the same wait.
:::

