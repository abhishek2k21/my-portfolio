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

In Java Core, `synchronized` turned two entries into `2`. Here that rule is open: `+=` is three steps, and another thread can step into the middle. The program throws no exception. One lucky run can print `100` while the race is still there. An interviewer asks about a lost update and about which object the monitor is. Where you'll see this in a real job, two requests read one balance and both write that same new balance, so one payment disappears.

## Definition

A race means two threads work on one shared variable with no happens-before between them. A lost update is the usual shape. Both read the old value. Both write a new value from that old value. One write erases the other. In English this compound action is a read-modify-write. `score += 50` reads, adds `50`, and writes back. `synchronized` is the monitor of one object, and one thread at a time finishes those three steps on it. Tiny trace: when both reads keep `0`, the final value stays `50`.

## How it works

### Three steps, one slot

`+=` is not one machine instruction. The compiler splits it into a load, an add, and a store. One thread can load `0`, the other can load `0`, and both can store `50`. The slot is left at `50`. The second `50` was never added. `LostUpdateSim` writes that interleaving on purpose, on one thread. The output is `50` on every run. Two real threads can still leave `100`, when the first store happens before the second load. That lucky `100` is not proof. The proof is a program where the second thread cannot load before the first thread has stored.

One store of an `int` does not tear. You will not see half a number. Java keeps a single `int` write atomic. What is not atomic is reading and then writing from that read. Two stores into two fields are not one story either. The first field can be new while the second is still old. This chapter's counter is one field.

### The monitor is an object

`synchronized (lock)` makes the running thread acquire the monitor of `lock`. Another thread that uses `synchronized` on that same object waits. When the block ends, the monitor is released, whether the block returns or throws. An unlock happens-before every later lock of that same monitor. What the first thread wrote inside the block, the next thread can read inside the block. `LockedAdds` gives both adds one `lock`. Whatever the order, the first add writes `50` and the second writes `100`. Both joins come before the print.

The lock is not the variable's type. The lock is the object's identity. Two calls to `new Object()` are two monitors. If the two threads synchronize on different objects, both can enter and both can read `0`. The sample keeps one `static final` object so the identity does not change. The lock of a `synchronized` method is `this`. The lock of a static `synchronized` method is the class object. An instance method and the class lock are different. Two threads, one in the instance method and one in the static method, do not wait for each other.

The same thread can take the monitor again. That is reentrancy. An outer `synchronized` and an inner `synchronized`, on the same object and the same thread, do not wait the second time. The hold lasts until the outer block ends. The other thread stays outside until then. That count shows up as a number in the `ReentrantLock` chapter. Here the point is that a thread does not stall on its own lock.

### Locking only the write is not enough

If the read sits outside the lock and only the store sits inside, both threads may already have read `0`. The lock will order the stores, and both stores can still write `50`. The whole read-modify-write belongs in one block. Two blocks, even on the same lock, still let the other thread in between if you read in the first block and write in the second. Keep the three steps in one block.

The print is outside the lock. It is still safe, because both joins happen before the print. `join` gives `main` an order through the worker's unlock. Without `join`, the print can see the old `0`, even when the lock inside was right. A shared read that is neither on the lock nor after `join` can still be a race.

`synchronized` is not `join`. The lock excludes: one thread inside, the other outside. `join` waits for termination. Both tools are in this program, for different jobs. The lock keeps the adds from overlapping. `join` places the print after both adds.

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
