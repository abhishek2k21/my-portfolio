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

In the previous chapter, `synchronized` kept a second thread outside until the first update finished. Sometimes a thread needs to wait for another thread's work to finish without holding the lock the whole time; without `wait()`, it keeps polling a flag and keeps the CPU core busy. Interviewers ask why the check uses `while` instead of `if`, what a missed signal is, and what a spurious wakeup is. Where you'll see this in a real job: one worker pauses until another marks a result ready, leaving the lock free for that other worker in between.

## Definition

`wait()` releases an object's monitor and parks the calling thread, while `notify()` or `notifyAll()` wakes parked threads waiting on that object. In English, this mechanism is called a **condition wait**. All three calls must happen while the calling thread holds that object's monitor, or Java throws `IllegalMonitorStateException`. The condition itself is a flag checked in a `while` loop so the waiter re-reads the flag after waking up. For example, when `ready` is already `true`, `wait()` is never called and the score is already `100`.

## How it works

### wait releases the lock, notify does not hand it over

Calling `box.wait()` is legal only inside `synchronized (box)`. Calling `wait()` releases the monitor and parks the thread so the writer can enter `box`, set `score = 100`, flip `ready = true`, and call `notifyAll()`. Calling `notifyAll()` does not hand the monitor straight to the waiter; the writer exits the `synchronized` block first, and only then does the waiter re-acquire the monitor and return from `wait()`. This order ensures the waiter reads the flag under the same lock the writer used to update it, preventing stale reads of `false`.

`notify()` wakes a single waiting thread, whereas `notifyAll()` wakes every thread waiting on that object. With one condition and one waiter, `notify()` is enough, but when multiple conditions share one object, `notify()` can wake the wrong waiter—which then goes right back to sleep in its `while` loop. The sample uses `notifyAll()` to avoid that trap, and the key rule remains: waking up is not the signal to proceed; always re-check the flag after waking.

If the waiting thread is interrupted during `wait()`, it throws `InterruptedException` and clears its interrupt status. The sample restores that interrupt status and exits the loop; because nothing interrupts in this program, the waiter exits only when `ready` becomes `true`, and `main` prints after both `join()` calls finish.

### while, the flag, and a missed signal

Java allows `wait()` to return even without a `notify()`, which is called a **spurious wakeup**. Using `if (!ready) box.wait()` treats that wakeup as proof and moves on even when the writer has not finished yet. Using `while (!ready)` re-checks the flag after every wakeup and calls `wait()` again if `ready` is still `false`, so the loop guards the condition rather than just waiting for one wakeup.

A **missed signal** happens when the writer sets `ready = true` and calls `notifyAll()` before the waiter ever reaches `wait()`. That signal hits no one, so without a flag a later `wait()` could sleep forever. Because the flag is already `true`, the `while` body never runs at all—which is what `FlagBeforeWait` shows on one thread, and what `WaitForScore` guarantees across two threads regardless of which one runs first.

Both reading and writing the flag must happen under the same monitor; reading `ready` outside the lock is itself a race. Here the writer updates `score = 100`, sets `ready = true`, and calls `notifyAll()` inside one block, the waiter leaves only after seeing `ready`, and `main` reads `score` after both `join()` calls.

### How this differs from a spin

Checking a flag in an empty `while (!ready) { }` loop is called a **spin**. The loop ends once the condition turns `true`, but until then the CPU core stays busy on that thread. Worse, if you put a spin loop inside `synchronized`, the thread never releases the monitor, so the writer can never enter to set `ready = true`—causing a self-deadlock. Calling `wait()` avoids both problems by parking the thread and releasing the monitor. `Thread.sleep()` also depends on wall-clock time, so this chapter avoids it to keep the output deterministic.

A `Lock` `Condition` is the explicit-lock equivalent of this pattern, which you will see alongside `ReentrantLock` in the next chapter. Here the coordination methods live directly on `Object`: `wait()`, `notify()`, and `notifyAll()`.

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
