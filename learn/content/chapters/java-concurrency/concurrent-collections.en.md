---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "merge adds 50 and 50 on one key. putIfAbsent keeps the first value, and a null value is rejected."
tags: ["concurrent-hash-map", "merge", "put-if-absent"]
code: java
template: concept
---

## Why it matters

A `HashMap` was not built for `put` from two threads. Entries can disappear, and the JDK does not promise a clean exception. A `ConcurrentHashMap` is built for concurrent `put`, `get`, and `merge`. It does not lock the whole table on every call. An interviewer asks about check-then-act and about a null value. Where you'll see this in a real job, two requests add to one subject's score, and a `put` after `containsKey` can erase one score with the other.

## Definition

A `ConcurrentHashMap` is a map that many threads can read and write together, without locking the whole map. In English a retrieval is weakly consistent: a read of one key shows the latest completed update of that key. `merge` makes the insert and the update of one key one atomic step. Tiny example: two merges of `50` on the key `math` make `get` return `100`, and a `null` value throws `NullPointerException`.

## How it works

### merge is atomic on one key

`merge(key, value, remapping)` inserts `value` when the key is absent. When the key is present, it passes the old value and the new value to the function and replaces the slot with the result. `Integer::sum` adds the two numbers. `MergeScores` merges `50` onto `math` from two threads. The first call does not find the key and stores `50`. The second finds `50` and stores `100`. That combination is atomic for one key, so you do not get the lost update of two old reads. Both joins happen before `get`. Whichever merge runs first, the line stays `100`.

A story of two keys is not atomic. `math` can already be updated while `lab` is still old. When both keys must change together, you need one structure that changes both numbers in one swap. This chapter does not change a second key in that same step. The boundary here is one key.

### putIfAbsent and null

`putIfAbsent(key, value)` stores the value when the key is absent. The return is the previous value, or `null` when nothing was there. `PutIfAbsent` prints `null` on the first call, because `String.valueOf` turns that `null` into the word `null`. The second call returns `100` and leaves `50` unused. The slot stays `100`. `map.put("lab", null)` throws `NullPointerException`. A `HashMap` accepts one null key and null values. A `ConcurrentHashMap` rejects both, because `null` here also means "there was no previous value". The catch prints `null rejected`. `math` is still `100`.

`containsKey` followed by `put` is check-then-act. Two threads can both see the key as absent. Both can `put`. The second `put` erases the first. The map being concurrent does not make that pair safe. `putIfAbsent` keeps one winner. `compute` also runs a whole function atomically on one key. The sample shows `putIfAbsent`, because the return value says what was already there.

### The iterator is not a snapshot

An iterator of this map does not throw `ConcurrentModificationException`, the way a `HashMap` iterator does. An update during the iteration may or may not show up. That is weakly consistent. Do not call it a snapshot. `size()` should not be a program's decision while other threads are writing. The docs say `size` can be a transient state, fine for monitoring, not for control. The sample does not print `size`. It calls `get`, after `join`, on one key.

`Collections.synchronizedMap` wraps the whole map in one lock. Every call takes that lock, and you still have to hold the same lock around an iteration. A `ConcurrentHashMap` lets writes on different buckets proceed together more often. You still need an atomic method for one key. The wrapper does not give you a step like `merge`.

| | HashMap | ConcurrentHashMap |
| --- | --- | --- |
| What it is | A map for one thread | Reads and writes from many threads |
| Syntax | `put` | `merge`, `putIfAbsent` |
| When to use | Only one thread writes | Two requests update one key |
| Speed or memory | A simple table | Updates without locking the whole map |
| Common pitfall | `put` from two threads | A separate `put` after `containsKey` |

Which one should you pick? Use a `HashMap` when one thread writes. Use a `ConcurrentHashMap` when two threads change one key, and do the compound step with `merge` or `putIfAbsent`.

## Example

Two threads merge `50` into the key `math`. Guess the line after the joins.

```java MergeScores.java run
import java.util.concurrent.ConcurrentHashMap;
public class MergeScores {
    public static void main(String[] args) throws Exception {
        // two merges on one key add 50 and 50, and the print is after both joins
        ConcurrentHashMap<String, Integer> marks = new ConcurrentHashMap<>();
        Thread a = new Thread(() -> marks.merge("math", 50, Integer::sum));
        Thread b = new Thread(() -> marks.merge("math", 50, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(marks.get("math"));
    }
}
```

**Expected output**

```output
100
```

The first merge finds `math` absent and stores `50`. The second finds `50` and stores `50 + 50`. Because the step is atomic, the two `50`s do not erase each other. `get` is after both joins.

The first `putIfAbsent` stores `100`. The second returns the old value. `null` is rejected. Guess the four lines.

```java PutIfAbsent.java run
import java.util.concurrent.ConcurrentHashMap;
public class PutIfAbsent {
    public static void main(String[] args) {
        // the first put stores 100, the second keeps it, and a null value is rejected
        ConcurrentHashMap<String, Integer> marks = new ConcurrentHashMap<>();
        System.out.println(String.valueOf(marks.putIfAbsent("math", 100)));
        System.out.println(marks.putIfAbsent("math", 50));
        try {
            marks.put("lab", null);
            System.out.println("stored");
        } catch (NullPointerException ex) {
            System.out.println("null rejected");
        }
        System.out.println(marks.get("math"));
    }
}
```

**Expected output**

```output
null
100
null rejected
100
```

The first return is `null`, which means there was no value yet. `String.valueOf` prints the word `null`. The second call returns the stored `100`, so `50` is ignored. The null put on `lab` does not change the map. The last line reads `math` and prints `100`. This file is one thread, so the returns stay in order.

Try it yourself. Two threads run `if (!marks.containsKey("math")) marks.put("math", 50)`. Does a `ConcurrentHashMap` make that pair safe?

:::answer
It does not. Both threads can see the key as absent, then both can `put`. The second `put` replaces the first. `putIfAbsent` or `merge` keeps the check and the write in one call. A separate `containsKey` does not make that promise.
:::

## Common mistakes

- Sharing a `HashMap` with threads that call `put`. The class does not promise a concurrent update.
- Checking `containsKey` and then calling `put`. That pair is still a race on this map.
- Calling the iterator a snapshot. An update in the middle may or may not appear, and there is no exception.
- Trying to store a `null` value. You get `NullPointerException`, which a `HashMap` would not throw for a null value.
- Calling two `merge` calls on two keys one atomic story. The boundary is one key.

## Summary

- **One key.** `merge` stores the value when the key is absent and replaces it with the function when it is present. Two `50`s become `100`.
- **putIfAbsent.** The first call returns `null` and stores `100`. The second returns `100`.
- **null.** Both a null key and a null value are rejected. The sample prints `null rejected`.
- **Check-then-act.** A separate `put` after `containsKey` is still a race.
- **Weak iterator.** Iteration does not throw, and it is not a snapshot. `get` stays after `join`.

The next chapter is Deadlock and livelock. There a circle of waits breaks with one lock order.

## Practice

1. Why does `MergeScores` print `100`, whichever thread merges first?

:::answer
The first `merge` finds `math` absent and stores `50`. The second adds `50` on that same key and stores `100`. `merge` on one key is atomic, so the two `50`s do not erase each other. Both joins happen before `get`.
:::

2. Why is the third line of `PutIfAbsent` not `stored`?

:::answer
`put("lab", null)` throws `NullPointerException`. The catch prints `null rejected`. The map does not keep a null value. `math` still holds `100`, so the last line is `100`. The second `putIfAbsent` never replaced it with `50`.
:::

## Interview Q&A

:::qa
How is ConcurrentHashMap different from HashMap?
---
A `HashMap` makes no promise about `put` from two threads. Entries can disappear, and an exception is not guaranteed. A `ConcurrentHashMap` is built for concurrent reads and writes. `merge` and `putIfAbsent` on one key are atomic. A null key and a null value are both rejected.
:::

:::qa
What does merge do on one key?
---
When the key is absent, it stores the new value. When the key is present, it combines the old value and the new value with the function and stores the result. `Integer::sum` turns two `50`s into `100`. A second key is not part of that step. After both joins, `get` shows that `100`.
:::

:::qa
Why is put after containsKey still a race?
---
Two threads can both see the key as absent in the check. Then both can `put`, and the second erases the first. The map being concurrent does not make that pair one call. `putIfAbsent` keeps the check and the store in one step, and it returns the previous value.
:::

:::qa
Why is the iterator not a snapshot?
---
The iterator does not throw `ConcurrentModificationException`. An update that happens during the iteration may or may not appear. That is called weakly consistent. `size` can also be a transient state while other threads are writing. The sample reads one key with `get`, after `join`.
:::
