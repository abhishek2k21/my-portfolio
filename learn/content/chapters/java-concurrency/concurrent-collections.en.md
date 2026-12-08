---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "merge adds 50 and 50 on one key. putIfAbsent keeps 100 and rejects a null value."
tags: ["concurrent-hash-map","merge","put-if-absent"]
code: java
---

## Why it matters

A HashMap is the wrong shared fridge. Two threads that put at the same time can lose entries, and the JDK does not promise a clean exception. ConcurrentHashMap is built for concurrent put, get, and merge. One key's merge is atomic: two cooks adding 50 plates of dosa end at 100, not at a torn write. The map does not make a story of two keys atomic, and it does not make check-then-act safe. if (!map.containsKey(k)) map.put(k, v) can still interleave. putIfAbsent and compute close that gap. The map also refuses null keys and null values. That rejection is a NullPointerException, and the sample prints it as null rejected.

## Definition

ConcurrentHashMap allows concurrent readers and writers. Retrievals reflect the most recently completed update for a key. merge(key, value, remapping) inserts value when the key is absent. When the key is present it replaces the old value with the function of the old value and the new one. That combination for one key is atomic. MergePlates merges Integer.sum of 50 twice on dosa and prints 100. putIfAbsent stores the value only when the key is absent and returns the previous value, or null when there was none. PutIfAbsent prints null for the first call, then 100 for the second call, because 100 was already stored and 50 is ignored. map.put("idli", null) throws NullPointerException. The catch prints null rejected, and dosa is still 100. An iterator over this map is weakly consistent. It does not throw ConcurrentModificationException the way HashMap's iterator does, and it may or may not show an update that happens during the iteration. Do not call that a snapshot.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

Two threads merge 50 into the key dosa. The map prints 100.

```java MergePlates.java run
// The build checks this run.
import java.util.concurrent.ConcurrentHashMap;
public class MergePlates {
    public static void main(String[] args) throws Exception {
        ConcurrentHashMap<String, Integer> menu = new ConcurrentHashMap<>();
        Thread a = new Thread(() -> menu.merge("dosa", 50, Integer::sum));
        Thread b = new Thread(() -> menu.merge("dosa", 50, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(menu.get("dosa"));
    }
}
```

**Expected output**

```output
100
```

The first putIfAbsent stores 100 and returns null. The second returns 100. A null value is rejected.

```java PutIfAbsent.java run
// The build checks this run.
import java.util.concurrent.ConcurrentHashMap;
public class PutIfAbsent {
    public static void main(String[] args) {
        ConcurrentHashMap<String, Integer> menu = new ConcurrentHashMap<>();
        System.out.println(String.valueOf(menu.putIfAbsent("dosa", 100)));
        System.out.println(menu.putIfAbsent("dosa", 50));
        try {
            menu.put("idli", null);
            System.out.println("stored");
        } catch (NullPointerException ex) {
            System.out.println("null rejected");
        }
        System.out.println(menu.get("dosa"));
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

Merge does not depend on which thread enters first. The first merge finds no dosa and stores 50. The second merge finds 50 and stores 50 + 50. join happens before the print, so the line is 100. PutIfAbsent is one thread so the returns are ordered. String.valueOf of the first null return prints the word null. The second call returns the stored 100, so the next line is 100. The null put does not change the map. The last line reads dosa and prints 100. containsKey followed by put would not have this promise. Two threads can both see the key absent and both put. putIfAbsent is the call that keeps one winner.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

merge: absent, store 50, then present, store 100, print 100. putIfAbsent: no previous value, print null, store 100. Second putIfAbsent: previous value is 100, print 100, leave 50 unused. Null put: throw, print null rejected. Read dosa: print 100. The word null on the first line is an empty previous value, not a stored null.

## Common mistakes

- Sharing a HashMap across threads that put. The class does not promise a safe concurrent update.
- Checking containsKey and then calling put. That pair is still a race on ConcurrentHashMap.
- Storing a null value. ConcurrentHashMap throws NullPointerException.
- Treating the iterator as a snapshot. It is weakly consistent and may miss a concurrent update.

## Summary

- ConcurrentHashMap allows concurrent put and get. HashMap does not promise that.
- merge on one key is atomic. Two merges of 50 print 100.
- putIfAbsent returns null the first time and the old value the second time.
- A null value throws NullPointerException. The sample prints null rejected.
- containsKey then put is still a race. The iterator is not a snapshot.

## Practice

1. What does MergePlates print?

:::answer
100. Two atomic merges add 50 and 50 on the key dosa, and main prints after both joins.
:::

2. What are the four lines from PutIfAbsent?

:::answer
null, 100, null rejected, and 100. The first insert had no previous value. The second call kept 100. The null put threw. dosa is still 100.
:::

3. Why is containsKey followed by put still unsafe?

:::answer
Both threads can see the key missing, and both can put. putIfAbsent or compute keeps a single decision for that key.
:::

## Interview Q&A

:::qa
Why not share a HashMap?
---
Concurrent put on HashMap is not a supported use. Entries can be lost. ConcurrentHashMap is the map whose put, get, and merge are specified for concurrent callers.
:::

:::qa
What is atomic in merge?
---
The read of one key and the write of its replacement. Two merges of dosa cannot tear that key. A merge of dosa and a merge of idli are still two keys.
:::

:::qa
What does putIfAbsent return?
---
The previous value, or null if the key was absent. A null return means this call stored the value. A non-null return means the map kept the old one.
:::

:::qa
Are nulls allowed?
---
No. A null key or a null value throws NullPointerException. The sample catches the null value and prints null rejected.
:::

:::qa
What does weakly consistent mean?
---
The iterator does not fail the way HashMap's iterator fails on a concurrent change, and it does not promise to show every update that happens while you iterate.
:::

## Problems

Read these next. They are the Java 21 pages for Thread, wait, happens-before, locks, atomics, pools, concurrent maps, and virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
