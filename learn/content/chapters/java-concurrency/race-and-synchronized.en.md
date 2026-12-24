---
title: "Race and synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "Two reads can keep the same old number. One monitor carries both updates to 100."
tags: ["race", "synchronized", "happens-before"]
code: java
template: concept
---

## Why it matters

In Java Core, `synchronized` kept two entries from clashing and produced `2`. Here you see why: `+=` is actually three separate steps, and another thread can step right into the middle. The program throws no exception, and a lucky run can even print `100` while the race bug is still hiding in the code. Interviewers ask what a lost update is and which object acts as the monitor. Where you'll see this in a real job: two requests read the same account balance and both write back a new balance based on that stale read, causing one payment to disappear.

## Definition

A **race condition** happens when two threads access a shared variable with no happens-before ordering between them. Its most common form is a **lost update**, where both threads read the same old value, compute a new value from it, and one write overwrites the other. In English, this compound operation is called a **read-modify-write** (`score += 50` reads `score`, adds `50`, and writes the result back). `synchronized` acquires the monitor of a single object so only one thread at a time can complete all three steps. In a tiny trace where both reads see `0`, the final value stays `50` instead of `100`.

## How it works

### Three steps, one slot

`+=` is not a single machine instruction; the compiler splits it into a load, an add, and a store. One thread can load `0`, the second thread can also load `0`, and both then store `50`, leaving `50` in the slot with the second `50` completely lost. `LostUpdateSim` writes out that interleaving on one thread so the output is `50` on every run. With two real threads, a lucky schedule can still print `100` if the first store happens before the second load—but a lucky `100` is not proof of correctness. Proof means structuring the code so the second thread cannot load before the first thread has stored.

A single `int` store does not tear, so you will never see half a number; Java guarantees that an individual `int` write is atomic. What is not atomic is reading a value and then writing back based on what you read. Updating two separate fields is not atomic together either, because one field can show the new value while the other still holds the old one.

### The monitor is an object

Entering `synchronized (lock)` makes the current thread acquire the monitor of `lock`, forcing any other thread that synchronizes on that same object to wait. When the block finishes—whether by returning normally or throwing an exception—the monitor is released. Every unlock happens-before every subsequent lock of that same monitor, so whatever the first thread wrote inside the block is visible to the next thread that enters it. `LockedAdds` puts both additions on the same `lock`: whichever thread enters first writes `50`, and the second reads `50` and writes `100`, with both `join()` calls completing before the print.

The lock is tied to the object's identity, not the variable's type. Calling `new Object()` twice creates two separate monitors, so two threads synchronizing on different objects can both enter at the same time and both read `0`—which is why the sample uses one `static final` object. An instance `synchronized` method locks on `this`, whereas a `static synchronized` method locks on the `Class` object; because those are two different objects, a thread in an instance method and a thread in a static method do not block each other.

A thread can also re-enter a monitor it already holds, a property called **reentrancy**. If an outer `synchronized` block and an inner `synchronized` block lock the same object on the same thread, the thread does not wait on itself, and other threads stay blocked until the outer block exits. We will see that hold count as a number in the `ReentrantLock` chapter; here the key point is that a thread never deadlocks on its own lock.

### Locking only the write is not enough

If the read happens outside the `synchronized` block and only the store sits inside it, both threads can still read `0` before either enters the lock. The lock will serialize the stores, but both stores will still write `50`. The entire read-modify-write must live inside a single `synchronized` block—even two separate blocks on the same lock allow another thread to slip in between if you read in the first block and write in the second.

Notice that the `System.out.println(score)` in `LockedAdds` sits outside the lock and is still safe because both `join()` calls finish before it runs. `join()` establishes happens-before from the workers' unlocks to `main`. Without `join()`, printing outside the lock could still observe `0` even when the locking inside the threads was right, because any shared read that is neither inside the lock nor after `join()` remains a race.

Keep in mind that `synchronized` and `join()` do different jobs: `synchronized` provides mutual exclusion (one thread inside at a time), while `join()` waits for a thread to finish. `LockedAdds` uses both—the lock keeps the additions from overlapping, and `join()` ensures the print runs after both additions complete.

| | Lost update | synchronized block |
| --- | --- | --- |
| What it is | Two reads, one old value, one write erased | One thread on one object, the whole read-modify-write |
| Syntax | `score += 50` on two threads | `synchronized (lock) { score += 50; }` |
| When to use | To show that a compound step can split | A shared counter that must keep every add |
| Speed or memory | No extra object, and the result can be wrong | The monitor sits on that object |
| Common pitfall | Treating one lucky `100` as proof | Synchronizing on two different objects |

Which one should you pick? For a shared `+=`, use `synchronized` on one object. Use a second object only when it is a second counter.

## Example

Both reads keep `0`. The second store writes `50` from that same `0`. Guess the last line. This trace is on one thread so the number is the same on every run.

```java LostUpdateSim.java run
public class LostUpdateSim {
    public static void main(String[] args) {
        // both reads keep 0, so the second write leaves 50
        int score = 0;
        int readA = score;
        int readB = score;
        score = readA + 50;
        score = readB + 50;
        System.out.println(score);
    }
}
```

**Expected output**

```output
50
```

`readA` and `readB` are both `0`. The first store writes `50`. The second store writes `0 + 50` again. The first `50` is erased. The expected `100` is never built in this trace. A real race runs these steps on two threads, and luck can still leave `100`. The `50` in this file shows the steps with that luck removed.

Both threads add `50` inside one monitor. `main` joins both and then prints. Guess the line.

```java LockedAdds.java run
public class LockedAdds {
    static int score = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        // both adds take the same monitor, then both joins happen before the print
        Thread a = new Thread(() -> { synchronized (lock) { score += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { score += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

The thread that takes the monitor first reads `0`, writes `50`, and releases the lock. The other thread takes that lock, reads `50`, and writes `100`. Happens-before runs from the unlock to the next lock. The print is after both joins, so `100` is visible. Which thread entered first does not change the total.

Try it yourself. In `LockedAdds`, write `new Object()` for thread `b` instead of `lock`. Does `100` stay certain on every run?

:::answer
It does not. Two objects are two monitors. Both threads can read `0` together and both can write `50`. Exclusion is on the object that both `synchronized` blocks use. The sample keeps one `static final` object for that reason.
:::

## Common mistakes

- Treating one run that prints `100` as proof that the race is gone.
- Writing `synchronized` on two different objects and expecting one door.
- Leaving the read outside the block and locking only the store.
- Treating `synchronized` as `join`. The lock excludes. `join` waits until the thread has finished.
- Treating the instance lock and the class lock as one lock. A static method locks a different object.

## Summary

- **Three steps.** `score += 50` is a load, an add, and a store. Two threads can both read the old number.
- **Fixed trace.** When both reads keep `0`, the print is `50`. A lucky race can still leave `100`.
- **One monitor.** `synchronized` locks one object. A second object is a second lock.
- **Happens-before.** An unlock happens-before the next lock of that same monitor.
- **Print after join.** `LockedAdds` prints `100` when both adds use one lock and both joins have returned.

The next chapter is wait and notify. There a thread releases the lock and sleeps until a condition is true.

## Practice

1. What does `LostUpdateSim` print, and which write is left?

:::answer
It prints `50`. Both reads saw `0`. The second store writes `50` and replaces the first `50`. The second `50` was never added. The trace is on one thread so every run gives this line.
:::

2. Why does `LockedAdds` print `100`, whichever order the threads run in?

:::answer
Both `+=` operations sit inside one `lock`. The first thread writes `50` and releases the monitor. The second reads `50` and writes `100`. Both joins happen before the print. Whichever thread takes the monitor first, the total stays `100`.
:::

## Interview Q&A

:::qa
What is a lost update?
---
Both threads read the old value and both write a new value from that old value. One store replaces the other store. The counter can stop at `50` when both adds wanted `100`. A single `int` store does not tear. What tears is the compound step of reading and then writing.
:::

:::qa
Why does the lost-update file use one thread?
---
So the interleaving is the lesson, not the schedule. The output is `50` on every run. Two real threads sometimes print `100`. A build cannot treat a lucky line as the right answer. The fixed trace shows the steps a race can hide.
:::

:::qa
What does synchronized actually lock?
---
It locks the monitor of one object. The variable's type is not the lock. Two `new Object()` calls mean two monitors. An instance method locks `this`. A static method locks the class object. Those are different locks.
:::

:::qa
What is the monitor's happens-before, and is it reentrant?
---
An unlock happens-before every later lock of that same monitor. The write from the first block is visible to the next block. The thread that holds the monitor can enter again on the same object. The other thread stays outside until the outer block ends.
:::
