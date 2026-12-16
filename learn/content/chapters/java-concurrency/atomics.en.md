---
title: "Atomics"
slug: atomics
section: java-concurrency
description: "addAndGet turns 50 and 50 into 100. A compareAndSet that still expects 0 fails once the value is already 100."
tags: ["atomic", "compare-and-set", "volatile"]
code: java
template: concept
---

## Why it matters

`synchronized` gives a whole block to one thread. Sometimes the work is only an update of one number, and a monitor is more than that update needs. `AtomicInteger` does that read, add, and write as one step. An interviewer mixes this up with `volatile`, because both talk about a latest value. Where you'll see this in a real job, two requests increment one counter, and a `volatile` `++` can drop one request's write.

## Definition

An atomic update means the new value of one variable either lands completely or does not land at all. A half-finished update is not visible. In English this step is a compare-and-set. An `AtomicInteger` holds an `int` and changes it with that step. `addAndGet(50)` keeps trying until it replaces the value it saw with that value plus `50`. Tiny example: once the value is already `100`, a later call that still expects `0` returns `false` and leaves `100` in place.

## How it works

### addAndGet is a loop inside

`addAndGet` looks like one call. Inside, it reads the current value, adds the delta, and tries `compareAndSet` to replace the old value with the new one. `compareAndSet` writes only when the slot is still the value just read. If two threads both see `0`, only one swap writes `50`. The other swap fails, reads `50`, and wins by writing `100`. That is why the total in `AtomicAdds` does not depend on order. Both joins happen before the print, so `get()` sees `100`. Without `join`, the print can see `0` or `50`, even when the atomic call itself is correct.

A failure is not a crash. `false` means someone else changed the value, and your new value was not stored. A retry reads the new value and tries again. `addAndGet` does that retry itself. `CasScore` does not retry. It shows the failure: the first call turns `0` into `100` and returns `true`. The second call expects `0` again, the slot is `100`, `false` comes back, and `get()` still returns `100`. The failed call did not write `50`.

### volatile shows the latest value, it does not save an increment

A `volatile` write happens-before a later `volatile` read of that same variable. If a writer sets `ready = true` and a reader later reads `ready`, the reader sees `true`, and the writes from before that volatile write are visible once the reader has done the volatile read. That is publication. It is not a compound increment.

`volatile int score; score++` is still a load, an add, and a store. Two threads can both load `0` and both store `1`. `volatile` does not stop a store from being replaced, and it does not make two stores one story. The atomic class is for that compound step. A flag that one thread writes and another reads can be `volatile`. A counter that many threads update needs an `AtomicInteger`.

### One variable, one story

Two separate `AtomicInteger` objects do not become one atomic action. Changing a price and then a quantity can be seen in between. When both must change together, build one object that holds both numbers and swap that object's reference with one `AtomicReference`. This chapter does not run that second class. The point here is that the atomic boundary is one variable.

`get()` returns the latest value. `addAndGet` also returns the new value. The sample ignores that return and prints `get` after `join`, so both threads' writes are included. One thread's return is only the value after its own increment, not the final total. `compareAndSet(expect, update)` returns `true` and stores the update when the expect matches. When it does not match, the call returns `false` and the slot stays as it was.

| | volatile | AtomicInteger |
| --- | --- | --- |
| What it is | Publishing one read or one write | A compare-and-set on one variable |
| Syntax | `volatile int ready` | `score.addAndGet(50)` |
| When to use | One writer sets a flag and a reader loads it | Many threads update one counter |
| Speed or memory | One variable, no loop | An internal retry when a swap loses |
| Common pitfall | Treating `++` on a `volatile` as atomic | Treating two atomics as one transaction |

Which one should you pick? Use `volatile` when you only need to publish a flag. Use `AtomicInteger` when many threads add to one counter. Each one does not do the other job.

## Example

Two threads call `addAndGet(50)`. `main` joins them and prints the value. Guess the line.

```java AtomicAdds.java run
import java.util.concurrent.atomic.AtomicInteger;
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        // addAndGet is one atomic step, and the print is after both joins
        AtomicInteger score = new AtomicInteger(0);
        Thread a = new Thread(() -> score.addAndGet(50));
        Thread b = new Thread(() -> score.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
100
```

One call turns `0` into `50`. The other turns `50` into `100`, even if both saw `0` at the start. The swap that loses first retries and wins. `join` holds the print until both are visible. Whichever thread runs first, the line stays `100`.

`compareAndSet(0, 100)` runs first. Then `compareAndSet(0, 50)`. The third line is the value. Guess the three lines.

```java CasScore.java run
import java.util.concurrent.atomic.AtomicInteger;
public class CasScore {
    public static void main(String[] args) {
        // the second compareAndSet expects 0 after the value is already 100
        AtomicInteger score = new AtomicInteger(0);
        System.out.println(score.compareAndSet(0, 100));
        System.out.println(score.compareAndSet(0, 50));
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
true
false
100
```

`true` means the expect matched and `100` was stored. `false` means the slot is no longer `0`. The failed call does not write `50`. The third line is `100`. This file is one thread, so the order is fixed. A retry would read the new value and call again. The sample does not hide the failure.

Try it yourself. Change the second call in `CasScore` to `compareAndSet(100, 50)`. What replaces `false`, and what does the last `get` return?

:::answer
The second line becomes `true`. The expect `100` now matches the slot, so the update `50` is stored. The last `get` returns `50`. The original file expects `0`, which is why it prints `false` and `100`. A failed call does not write. A matching call does.
:::

## Common mistakes

- Writing `++` on a `volatile` and calling it atomic. It is still a load and a store.
- Ignoring a `false` from `compareAndSet`. The value has changed, and your update did not land.
- Updating two `AtomicInteger` objects and calling that pair one atomic action.
- Skipping `join` after `addAndGet` and printing `get` too early on the caller.
- Treating the return of `addAndGet` as the final total. It is the value after that call, not the end of both threads.

## Summary

- **One step.** `addAndGet` replaces the value it saw with the new value, and it repeats until the swap wins.
- **Two adds.** Two calls of `50` print `100`, because the swap that loses retries.
- **false.** A `compareAndSet` that misses its expect does not write. `CasScore` stays at `100`.
- **volatile.** It makes one write visible to a later read. It does not make `++` atomic.
- **One variable.** Two atomic fields are not one transaction. The print stays after `join`.

The next chapter is ExecutorService. There a pool accepts a task, and a `Future` waits for the result.

## Practice

1. Why does `AtomicAdds` print `100` even when both threads can see `0`?

:::answer
`addAndGet` is a compare-and-set. Only one thread can turn `0` into `50`. The other swap fails, that thread reads `50`, and it writes `100`. Both joins happen before `get`. The total does not depend on which swap wins first.
:::

2. Why is the second line of `CasScore` `false`, and why is the third line not `50`?

:::answer
The first call has already turned `0` into `100`. The second call expects `0` again, so it does not match and returns `false`. The failed call does not store `50`. `get()` returns `100`.
:::

## Interview Q&A

:::qa
What does addAndGet do inside AtomicInteger?
---
It reads the current value, adds the delta, and uses compare-and-set to replace the old value with the new one. If another thread wins in between, the swap fails and the loop tries again with the new value. You see one call. Two threads that add `50` finish at `100`.
:::

:::qa
What does a false compareAndSet mean?
---
The slot is not the value you expected. The call does not store the update, and it does not throw. In `CasScore` the second call expects `0` while the value is `100`, so it returns `false` and `get` stays at `100`. To retry, read the new value and call again.
:::

:::qa
Why does volatile not make an increment atomic?
---
`volatile` makes one write happen-before a later read of that same variable. `++` is a load, an add, and a store. Two threads can both read the old number and both write the same new number. `volatile` fits a published flag. A shared counter needs an `AtomicInteger`.
:::

:::qa
Why is updating two AtomicInteger objects not atomic?
---
Each object changes its own value in a separate step. The first update can be visible while the second is still old. When both numbers are one story, build one object and swap its reference in one step. The sample in this chapter is one counter.
:::
