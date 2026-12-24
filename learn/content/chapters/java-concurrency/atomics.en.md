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

`synchronized` hands an entire block to one thread at a time, which can be heavier than necessary when the only job is updating a single number. `AtomicInteger` performs that read, add, and write as one indivisible operation without a monitor lock. Interviewers often test the difference between `AtomicInteger` and `volatile`, because both deal with seeing the latest value. Where you'll see this in a real job: multiple requests increment a shared counter, and using `++` on a `volatile` field silently drops updates.

## Definition

An **atomic update** means a variable's new value either lands completely or does not land at all—a half-finished update is never visible. In English, the underlying hardware operation is called **compare-and-set (CAS)**. `AtomicInteger` wraps an `int` and updates it with CAS: calling `addAndGet(50)` keeps retrying until it replaces the value it just read with that value plus `50`. For example, if the value is already `100`, a call to `compareAndSet(0, 50)` that still expects `0` returns `false` and leaves `100` untouched.

## How it works

### addAndGet is a loop inside

`addAndGet()` looks like a single call, but internally it loops: it reads the current value, computes `current + delta`, and calls `compareAndSet` to swap the old value for the new one. `compareAndSet` succeeds only if the slot still holds the exact value that was just read. If two threads both read `0`, only one swap writes `50`; the other swap fails, re-reads `50`, and wins on its retry by writing `100`. That is why `AtomicAdds` reaches `100` regardless of thread order, though `main` still needs both `join()` calls before `get()` so the print never runs early and sees `0` or `50`.

A `false` return from `compareAndSet` is not an error—it simply means another thread changed the value first, so your update was not stored. `addAndGet` handles that retry loop for you automatically, whereas `CasScore` calls `compareAndSet` directly to show what failure looks like: the first call swaps `0` to `100` and returns `true`, while the second call still expects `0`, sees `100`, returns `false`, and leaves `100` in place without writing `50`.

### volatile shows the latest value, it does not save an increment

A `volatile` write happens-before any later `volatile` read of that same variable. When a writer sets `ready = true` on a `volatile` flag and a reader later reads `true`, every write the writer made before setting `ready` becomes visible to the reader. That gives you safe visibility (publication), not a compound increment.

Writing `volatile int score; score++` still compiles to a load, an add, and a store. Two threads can both load `0` and both store `1`, so `volatile` does not prevent one store from overwriting the other. Use `volatile` for a status flag that one thread writes and others read, and use `AtomicInteger` when multiple threads update a shared counter.

### One variable, one story

Two separate `AtomicInteger` objects do not form a single atomic transaction: updating a price and then a quantity can still be observed halfway in between. When two values must change together as one unit, bundle them into an immutable object and swap its reference using `AtomicReference` (not run in this chapter, since the key lesson here is that each atomic class guards a single variable).

`get()` reads the latest value, while `addAndGet()` returns the updated value after that thread's own increment. `AtomicAdds` ignores the individual return values and calls `get()` after both `join()` calls so it prints the combined total of `100`. `compareAndSet(expect, update)` returns `true` and stores `update` when the current value matches `expect`, or returns `false` and leaves the slot unchanged when it does not.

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
