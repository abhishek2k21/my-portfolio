---
title: "wait and notify"
slug: wait-notify
section: java-concurrency
description: "wait releases the lock and sleeps. notifyAll wakes the waiter. The condition is checked with a flag and a while loop."
tags: ["wait", "notify", "monitor"]
code: java
template: concept
---

## Why it matters

The previous chapter's `synchronized` keeps the second thread outside until the first update finishes. Sometimes a thread must wait for work to finish without holding the lock the whole time. Without `wait` it keeps reading a flag and the core stays busy. An interviewer asks about `while`, a missed signal, and a spurious wakeup. Where you'll see this in a real job, one worker moves on when another worker marks the result ready, and the lock is free for that other worker in between.

## Definition

`wait` releases the object's monitor and parks the caller. `notify` or `notifyAll` wakes parked threads. In English this place is a condition wait. All three calls must come from the thread that holds that object's monitor. Otherwise you get `IllegalMonitorStateException`. The condition is a flag, and the check is a `while`. The waiter reads that flag again after it wakes. Tiny example: when `ready` is already `true`, `wait` is never called, and the score is already `100`.

## How it works

### wait releases the lock, notify does not hand it over

`box.wait()` is legal only when the caller is inside `synchronized (box)`. `wait` releases the monitor and parks the thread. The writer can now take `box`, write `score = 100`, set `ready = true`, and call `notifyAll`. `notifyAll` does not hand the monitor to the waiter. The writer leaves the block first. Then the waiter acquires the monitor again and returns from `wait`. The reason for this order is that the waiter must read the flag under the same lock the writer used to write the flag. Without that order the read can still see `false`.

`notify` wakes one waiter. `notifyAll` wakes every waiter on that object. With one condition and one waiter, `notify` is enough. With two conditions on one object, `notify` can wake the wrong waiter, and that waiter goes back to sleep in the `while`. The sample uses `notifyAll` for that reason. Waking is not the result. After waking, read the flag again.

If the thread is interrupted during `wait`, `InterruptedException` is thrown and the interrupt status is cleared. The sample sets the status again and leaves the loop. Nothing in this program interrupts, so the waiter leaves only when `ready` is true. The print comes after `join`.

### while, the flag, and a missed signal

Java allows `wait` to return with no `notify`. That is a spurious wakeup. `if (!ready) wait()` treats that wakeup as the truth and moves on, even if the writer has not written yet. `while (!ready)` checks again. If the flag is still false, it calls `wait` again. The loop is for the condition, not only for the wakeup.

A missed signal breaks in a second place. The writer sets `ready` and calls `notifyAll` before the waiter reaches `wait`. The signal hits nobody. Without a flag, a later `wait` can sleep forever. If the flag is already true, the `while` body never runs. `FlagBeforeWait` is that case, on one thread, so the program cannot get stuck. `WaitForScore` keeps the same flag between two threads. Whether the writer finishes first or the waiter reaches `wait` first, both schedules end at `100`. This chapter does not run the hang that has no flag. A `join` that never returns would stop the build.

Write and read the flag under the same monitor. Reading `ready` outside the lock is itself a race. The writer's write and `notifyAll` are in one block, after `score = 100`. The waiter leaves the block only after it sees `ready`. `main` reads `score` after both joins. The print is not inside the worker.

### How this differs from a spin

Reading a flag in a bare `while (!ready) { }` is a spin. The loop ends once the condition is true, but until then the core stays on that thread. `wait` parks the thread and releases the monitor, so the writer can enter. A spin also refuses to release the lock if you write it inside `synchronized`. The empty loop never lets the other thread into the block, and `ready` never becomes true. That is a self-deadlock. `wait` releases the lock for this reason. The other shape, `sleep`, also depends on time. This chapter does not run `sleep`, because the line must not depend on a clock.

A `Lock` `Condition` is the other form of this wait. The next chapter teaches the lock itself. Here the calls are on `Object`: `wait`, `notify`, and `notifyAll`.

| | Spin on the flag | wait and notifyAll |
| --- | --- | --- |
| What it is | Reading `ready` again and again | Releasing the lock to sleep, then waking on a signal |
| Syntax | `while (!ready) { }` | `while (!ready) box.wait()` and `box.notifyAll()` |
| When to use | The wait is so short that parking costs more | Move on when the other thread has written the result |
| Speed or memory | The core stays busy | The thread is parked, and the monitor is released |
| Common pitfall | A spin inside the lock, so the writer never enters | `notifyAll` too early, with no flag, then a `wait` that lasts |

Which one should you pick? When you need the other thread's result and a free core, use `while`, a flag, and `wait`. Leave a spin for a wait that is truly short, with the lock outside that loop.

## Example

The waiter calls `wait` while `ready` is false. The writer stores `100`, sets the flag, and calls `notifyAll`. Guess the line after the joins.

```java WaitForScore.java run
public class WaitForScore {
    static final Object box = new Object();
    static int score = 0;
    static boolean ready = false;
    public static void main(String[] args) throws Exception {
        // the waiter leaves only after ready is true, and main prints after both joins
        Thread waiter = new Thread(() -> {
            synchronized (box) {
                try {
                    while (!ready) {
                        box.wait();
                    }
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        Thread writer = new Thread(() -> {
            synchronized (box) {
                score = 100;
                ready = true;
                box.notifyAll();
            }
        });
        waiter.start();
        writer.start();
        waiter.join();
        writer.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

If the writer runs first, the flag is already true. The waiter never enters the body of `while`. If the waiter calls `wait` first, the writer notifies, the waiter wakes, sees the flag, and leaves the block. On both paths `score` is `100` before `ready` is set. Both joins happen before the print.

`ready` starts true. Guess whether the loop calls `wait`.

```java FlagBeforeWait.java run
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        // a true flag skips wait, so an early signal is not required
        final Object box = new Object();
        boolean ready = true;
        int score = 100;
        synchronized (box) {
            while (!ready) {
                box.wait();
            }
            System.out.println("already " + score);
        }
    }
}
```

**Expected output**

```output
already 100
```

The condition is true on the first check. The body never runs. An early signal is not required here. If `ready` were false and a `notifyAll` had already happened, `wait` would sleep with no signal left. That hang is not in this file.

Try it yourself. Replace the `while` in `WaitForScore` with `if (!ready) box.wait()`, and let a spurious wakeup arrive while `ready` is still false. What does the waiter assume?

:::answer
`if` checks once. After a spurious wakeup it leaves `wait` and moves on, even if the writer has not set `ready` yet. `while` checks again and sleeps once more when the flag is false. The sample keeps `while` for that reason.
:::

## Common mistakes

- Calling `wait` or `notifyAll` outside the lock. The result is `IllegalMonitorStateException`.
- Checking the condition with `if`. A spurious wakeup lets the program move on.
- Calling `notifyAll` before `wait` and keeping no flag. A missed signal can leave the waiter stuck.
- Treating `notifyAll` as if the waiter takes the monitor immediately. The writer leaves the block first.
- Writing an empty spin inside `synchronized`. The writer can never enter on that object.

## Summary

- **Park.** `wait` releases the monitor and parks the caller. `notifyAll` wakes the waiters on that object.
- **Same object.** `wait` and `notifyAll` run on that monitor, or you get `IllegalMonitorStateException`.
- **while.** The loop reads the flag again, because a wakeup can arrive with no signal.
- **Flag.** A flag that is already true skips `wait`, so an early signal is not lost.
- **Print.** `main` prints `100` after both joins. The hanging program does not run here.

The next chapter is Locks. There you write `unlock` yourself, and the same thread can lock twice.

## Practice

1. Why does `WaitForScore` print `100`, whether the writer runs first or the waiter reaches `wait` first?

:::answer
The writer sets `ready` only after `score = 100`, inside one monitor. The waiter leaves `while` only when `ready` is true. If the writer is first, the waiter never sleeps. If the waiter is first, `notifyAll` wakes it. Both joins happen before the print.
:::

2. Why does `FlagBeforeWait` never call `wait`?

:::answer
`ready` starts `true`. The condition of `while (!ready)` is false, so the body is skipped. The line is `already 100`. That check is what stops a missed signal. Without a flag, a `notifyAll` that already happened does not reach a later `wait`.
:::

## Interview Q&A

:::qa
Why do wait and notifyAll need the lock?
---
Both run on the monitor of the object the caller holds. A call without the lock throws `IllegalMonitorStateException`. `wait` releases the monitor so the writer can enter. `notifyAll` does not give the monitor to the waiter. The writer leaves the block, then the waiter takes the lock and returns from `wait`.
:::

:::qa
Why is the condition a while, not an if?
---
`wait` can return with no notify. That is a spurious wakeup. `if` moves on after that wakeup. `while` reads the flag again and waits once more when it is false. The flag belongs under the same lock.
:::

:::qa
What is a missed signal, and how does the flag stop it?
---
If `notifyAll` runs while nobody is in `wait`, the signal is gone. A later `wait` with no flag can sleep forever. When the flag is already true, the `while` body never runs. `FlagBeforeWait` shows that skip. The hanging program is not run here.
:::

:::qa
What is the difference between notify and notifyAll?
---
`notify` wakes one waiter. `notifyAll` wakes every waiter on that object. With one condition, `notify` can be enough. With two conditions on one object, the wrong waiter can wake, and `while` sends it back to sleep. The sample uses `notifyAll`, then checks the flag.
:::
