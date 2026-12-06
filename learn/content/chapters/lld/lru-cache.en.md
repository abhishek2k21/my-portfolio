---
title: "LRU cache"
slug: lru-cache
section: lld
description: "At capacity 2, get 1 makes that key recent, so put 3 evicts key 2. A miss does not insert."
tags: [lru, cache, lld]
---

## Introduction

LRU means least recently used. The key that was used longest ago leaves first when capacity is full. Capacity in this lesson is 2. put 1 A, put 2 B, get 1 A, then put 3 C evicts key 2 because get made 1 recent. get 2 is a miss. get 3 is C. The second program, at capacity 1, shows that get 9 miss does not insert, and put 5 evicts key 4. This is not a live cache from Uber. The keys belong to the lesson.

The structure is a LinkedHashMap with access order true, so get and put move a key to the end. The oldest key is the first one from the iterator. When size exceeds cap, remove that key. One edge is a miss, which does not create a row in the map. A second edge is a refresh of an existing key: put 1 again makes 1 recent, so the next new key evicts 2, not 1. The program does not run that refresh in a separate file. Write that trace on paper. Keep a null value apart from a miss, because the word miss is for an absent key.

## 1. What recent means

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What recent means
subtitle: Like Uber showing the key that was just touched
nodes: Old | Touch | New
captions: front | get | end
pill: ok | focus
step: 1. Old | The front is the oldest key. | focus: 0
step: 2. Touch | get moves that key to the end. | focus: 1
step: 3. New | put also places a new key at the end. | focus: 2
:::

A cache is a small memory that returns the same key quickly when it is asked again. Capacity is fixed. The list does not grow forever. LRU is the rule for who leaves, not random. This is not the size of a trip cache at Uber. Capacity is 2 so that a third put removes someone. At capacity 100 the eviction would not show up in the dry run.

### 1.1 The order

:::steps
title: The order
subtitle: Like Uber and The order
nodes: Old | Touch | New
captions: front | get | end
pill: ok | focus
step: 1. Old | The front is the oldest key. | focus: 0
step: 2. Touch | get moves that key to the end. | focus: 1
step: 3. New | put also places a new key at the end. | focus: 2
:::

Dry run the order. After put 1 the list is only 1. After put 2 the list is 1 then 2, and 1 is older. get 1 turns the list into 2 then 1, so 2 became older. put 3 makes the list 2, 1, 3, size is 3, cap is 2, and the front key 2 leaves. What remains is 1 and 3. The edge is put 3 with no get. Then the order stays 1, 2, the front key 1 leaves, and 2 remains. The program does the get, so 2 leaves and 1 does not. An app like Uber may want to keep a recent trip. The lesson keys are 1, 2, and 3.

Do not reverse front and end. The dry run evicts 2 because 2 was at the front after get. The edge is treating the end as the oldest. Then you would remove 1 or 3 and the output would not match evict 2. In an interview, draw a line: left is oldest, right is newest. get and put move a key to the right. Remove happens from the left. A real cache at Uber might not be drawn left to right. The idea is the same.

### 1.2 The cap

:::steps
title: The cap
subtitle: Like Uber and The cap
nodes: Size | Cap | Drop
captions: 3 | 2 | evict
pill: ok | focus
step: 1. Size | Look at size after put. | focus: 0
step: 2. Cap | The cap is 2. | focus: 1
step: 3. Drop | If size is larger, remove one key. | focus: 2
:::

Evict happens after put, not on get. The dry run get 1 does not grow the size. put 3 makes size 3, then one removal brings it back to 2. The edge is evicting on get. get only changes order. The capacity check belongs to put. An app like Uber thinks about a memory limit on put. The lesson does the same. The line put 3 evict 2 says that order: put first, then evict.

Cap 0 or negative is not in version one. The dry run uses positive caps 2 and 1. The edge is cap 0. Every put would evict immediately and the cache would stay empty. Say reject a non-positive cap before any put. The program assumes cap is at least 1. A real cap at Uber is not a guess here. 2 is the lesson choice so the third put is visible.

## 2. Get and put

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Get and put
subtitle: Like Uber showing evict 2 after get 1
nodes: Put | Get | Evict
captions: 1 and 2 | touch 1 | drop 2
pill: ok | focus
step: 1. Put | 1 and 2 come in. | focus: 0
step: 2. Get | get 1 returns A and makes 1 recent. | focus: 1
step: 3. Evict | put 3 removes key 2. | focus: 2
:::

LruTrace prints six lines: put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, and get 3 C. Capacity is 2. This is not a metric dashboard from Uber, because the keys belong to the lesson. The six lines are the whole LRU story: insert, touch, evict, miss, and hit. A shorter trace would hide the eviction.

### 2.1 Six lines

:::steps
title: Six lines
subtitle: Like Uber and Six lines
nodes: Put | Get | Evict
captions: 1 and 2 | touch 1 | drop 2
pill: ok | focus
step: 1. Put | 1 and 2 come in. | focus: 0
step: 2. Get | get 1 returns A and makes 1 recent. | focus: 1
step: 3. Evict | put 3 removes key 2. | focus: 2
:::

Write the order beside the dry-run output. put 1: list 1. put 2: list 1, 2. get 1 A: value A, list 2, 1. put 3 evict 2: list 1, 3. get 2 miss: 2 is gone. get 3 C: 3 is still there. The edge is removing the get 1. Then put 3 would evict 1, because 1 would be at the front. The program does the get, so the expected eviction is 2. Change the line and you prove the wrong rule. Hit rate at an app like Uber is a separate metric. The lesson shows a hit as the value A.

The value is a string and the key is an int. The dry run values are A, B, and C, and the keys are 1, 2, and 3. The edge is printing key and value swapped, such as put A evict B. The expected result is about keys. In an interview, say the key decides order and the value is what get returns. Do not make both the same number. A real id at Uber might be a string. The lesson uses int keys so the order stays small.

This LRU cache has capacity 2. After get 1, put 3 evicts key 2.

```java LruTrace.java run
class RecentBox {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    RecentBox(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruTrace {
    public static void main(String[] args) {
        // Capacity 2. get(1) makes key 1 recent, so put(3) evicts key 2.
        RecentBox cache = new RecentBox(2);
        System.out.println(cache.put(1, "A"));
        System.out.println(cache.put(2, "B"));
        System.out.println("get 1 " + cache.get(1));
        System.out.println(cache.put(3, "C"));
        System.out.println("get 2 " + cache.get(2));
        System.out.println("get 3 " + cache.get(3));
    }
}
```

**Expected output**

```output
put 1
put 2
get 1 A
put 3 evict 2
get 2 miss
get 3 C
```

### 2.2 Refresh

:::steps
title: Refresh
subtitle: Like Uber and Refresh
nodes: Again | Front | Who
captions: put 1 | key 2 | not 1
pill: ok | focus
step: 1. Again | put 1 again moves 1 to the end. | focus: 0
step: 2. Front | 2 stays at the front. | focus: 1
step: 3. Who | The next new key removes 2. | focus: 2
:::

Paper refresh: capacity 2. put 1, put 2, put 1 again. The list becomes 2, 1, size is still 2, and there is no evict, because the key was not new. Then put 3 evicts 2. The program dry run does not do put 1 again. It shows the refresh with get 1, which is the same move. The edge is treating a refresh as a new insert and counting size 3. An existing key does not grow the size. An app like Uber does not create a new row when the same trip id arrives again. The lesson is an update, not a duplicate.

get does not move a missing key to the end, because the key is not there. After the dry run get 2 miss, the list stays 1, 3, and 2 does not come back. The edge is inserting the key on a miss with a null value. Then the next put evicts that null and you will not know whether real data remained. Miss means absent. Only put inserts. In an interview, keep those two verbs apart.

## 3. A miss

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: A miss
subtitle: Like Uber showing get 9 does not insert
nodes: Ask | Miss | Same
captions: key 9 | no row | size 0
pill: ok | focus
step: 1. Ask | get 9 runs while the map is empty. | focus: 0
step: 2. Miss | The value is null, and the word is miss. | focus: 1
step: 3. Same | The size stays 0. | focus: 2
:::

LruMiss prints five lines: get 9 miss, put 4, put 5 evict 4, get 4 miss, and get 5 E. Capacity is 1. This is not a negative test from Uber. The five lines show that a miss is empty and that at cap 1 the second put removes the first key.

### 3.1 An empty get

:::steps
title: An empty get
subtitle: Like Uber and An empty get
nodes: Ask | Miss | Same
captions: key 9 | no row | size 0
pill: ok | focus
step: 1. Ask | get 9 runs while the map is empty. | focus: 0
step: 2. Miss | The value is null, and the word is miss. | focus: 1
step: 3. Same | The size stays 0. | focus: 2
:::

The first line of the dry run is get 9 miss. The map was empty, and get did not put. Then put 4 makes size 1, with no evict, because size equals cap and is not greater. put 5 makes size 2, cap is 1, evict 4. get 4 is miss. get 5 is E. The edge is counting size 1 after the first miss. That is wrong. A miss does not grow size. An app like Uber does not write an absent trip into the cache. The lesson does not either.

Cap 1 means only one key stays alive. In the dry run, after put 4 only 4 is present, and after put 5 only 5 is present. The edge is keeping both. Then capacity is a lie. The line put 5 evict 4 exists to stop that lie. get 4 miss confirms that 4 is gone. The evict line alone is not enough, because a print can lie and 4 can still sit in the map. The second get is the proof.

This program shows that a miss does not insert, and at capacity 1 the second put removes the first key.

```java LruMiss.java run
class TinyRecent {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    TinyRecent(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruMiss {
    public static void main(String[] args) {
        // A miss does not insert. Capacity 1 evicts the older key on the next put.
        TinyRecent cache = new TinyRecent(1);
        System.out.println("get 9 " + cache.get(9));
        System.out.println(cache.put(4, "D"));
        System.out.println(cache.put(5, "E"));
        System.out.println("get 4 " + cache.get(4));
        System.out.println("get 5 " + cache.get(5));
    }
}
```

**Expected output**

```output
get 9 miss
put 4
put 5 evict 4
get 4 miss
get 5 E
```

### 3.2 A null value

:::steps
title: A null value
subtitle: Like Uber and A null value
nodes: Absent | Stored | Word
captions: miss | not used | separate
pill: ok | focus
step: 1. Absent | If the key is absent, miss. | focus: 0
step: 2. Stored | This lesson does not store a null value. | focus: 1
step: 3. Word | Miss is only for absent. | focus: 2
:::

Java map get returns null for a missing key, and it can also return null for a stored null. The dry run prints miss when get returns null. The edge is allowing a null value. Then a stored null and an absent key look the same. Version one values are A, B, C, D, and E, not null. Say this cache does not store null. If a null value is required, use containsKey as well. A payload at Uber might be null. The lesson strings are non-null.

D and E are names, not related to capacity. The dry run is put 4 D and put 5 E. The edge is treating the value as the capacity. Capacity is a field, not the value. In an interview, say them apart. An app like Uber would keep an object as the value. The lesson keeps one letter so the line stays short. Change the letter and the expected result changes.

## 4. No TTL

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: No TTL
subtitle: Like Uber showing time is version two
nodes: Touch | Clock | Wait
captions: get | not here | version two
pill: ok | focus
step: 1. Touch | get and put are touches. | focus: 0
step: 2. Clock | A wall clock is not in this trace. | focus: 1
step: 3. Wait | The TTL name comes later. | focus: 2
:::

Time based expiry is version two. The dry run has no clock, so there is no count of seconds. Evict happens only because of capacity, when size grows past the cap. An app like Uber might keep a TTL. The lesson does not guess a clock. First the order is right: oldest by touch, not oldest by wall clock. Touch comes from get and put.

### 4.1 Touch, not a clock

:::steps
title: Touch, not a clock
subtitle: Like Uber and Touch, not a clock
nodes: Touch | Clock | Wait
captions: get | not here | version two
pill: ok | focus
step: 1. Touch | get and put are touches. | focus: 0
step: 2. Clock | A wall clock is not in this trace. | focus: 1
step: 3. Wait | The TTL name comes later. | focus: 2
:::

On paper, picture key 1 as five minutes old and just touched by get. LRU treats it as newest, even though the time is old. The dry run get 1 saves 1 for that reason. The edge is removing it because the insert was old. That is FIFO, not LRU. FIFO does not change order on get. In an interview, say if get does not change who leaves, it is not LRU. A real policy at Uber might be a mix. The lesson is pure LRU.

Thread safety is version two. The dry run is one thread. The edge is two threads putting at once. A LinkedHashMap alone is not safe. Say a concurrent cache is a later chapter. Match the order lines for now. Do not add a lock and complicate the trace. An app like Uber is concurrent. The lesson is sequential so evict 2 stays clear.

### 4.2 Close

:::steps
title: Close
subtitle: Like Uber and Close
nodes: Trace | Miss | Later
captions: evict 2 | get 9 | no clock
pill: ok | focus
step: 1. Trace | Say evict 2 after get 1. | focus: 0
step: 2. Miss | get 9 miss does not grow size. | focus: 1
step: 3. Later | TTL and threads are version two. | focus: 2
:::

Close with this script. put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, get 3 C. Then get 9 miss, put 4, put 5 evict 4, get 4 miss, get 5 E. That is the dry run. The edges are a refresh of an existing key, and FIFO where get does not change order. Do not guess a cache size from Uber. Capacities 2 and 1 belong to the lesson.

The next chapter is a board game, not a cache. Do not turn key 2 into a square, because here 2 is a cache key. Evict does not mean a jump there. Each problem keeps its own verb. The expected lines are not roughly the same. Do not call a miss a snake. A new board needs a new trace, and these lines end here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: After get 1, put 3 evicts key 2, not key 1. | Touch makes 1 recent.
line: get 2 is a miss, and get 3 still returns C. | 2 left, 3 stayed.
line: A miss does not insert. get 9 leaves the size at 0. | Only put adds a row.
line: At capacity 1, put 5 evicts 4, and get 4 is a miss. | Confirm with get, not only the evict line.
line: Putting an existing key again updates order and does not grow size. | It is a refresh.
line: If get does not change who leaves, the cache is not LRU. | That would be FIFO.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What recent means.** Dry run the order. After put 1 the list is only 1. After put 2 the list is 1 then 2, and 1 is older. get 1 turns the list into 2 then 1, so 2 became older. put 3 makes the list 2, 1, 3, size is 3, cap is 2, and the front key 2 leaves. What remains is 1 and 3. The edge is put 3 with no get. Then the order stays 1, 2, the front key 1 leaves, and 2 remains. The program does the get, so 2 leaves and 1 does not. An app like Uber may want to keep a recent trip. The lesson keys are 1, 2, and 3.
- **2. Get and put.** Write the order beside the dry-run output. put 1: list 1. put 2: list 1, 2. get 1 A: value A, list 2, 1. put 3 evict 2: list 1, 3. get 2 miss: 2 is gone. get 3 C: 3 is still there. The edge is removing the get 1. Then put 3 would evict 1, because 1 would be at the front. The program does the get, so the expected eviction is 2. Change the line and you prove the wrong rule. Hit rate at an app like Uber is a separate metric. The lesson shows a hit as the value A.
- **3. A miss.** The first line of the dry run is get 9 miss. The map was empty, and get did not put. Then put 4 makes size 1, with no evict, because size equals cap and is not greater. put 5 makes size 2, cap is 1, evict 4. get 4 is miss. get 5 is E. The edge is counting size 1 after the first miss. That is wrong. A miss does not grow size. An app like Uber does not write an absent trip into the cache. The lesson does not either.
- **4. No TTL.** On paper, picture key 1 as five minutes old and just touched by get. LRU treats it as newest, even though the time is old. The dry run get 1 saves 1 for that reason. The edge is removing it because the insert was old. That is FIFO, not LRU. FIFO does not change order on get. In an interview, say if get does not change who leaves, it is not LRU. A real policy at Uber might be a mix. The lesson is pure LRU.

## Practice Questions

1. Who does put 3 remove at capacity 2?

:::answer
**Answer:** Key 2, because get 1 made 1 recent.

1. Write put 1, put 2.
2. Use get 1 to make the order 2, 1.
3. On put 3, remove front key 2.
4. Write get 2 miss and get 3 C.

**Edges:** Without the get, the eviction is 1.
:::

2. What does get 9 miss do to the size?

:::answer
**Answer:** Nothing. The size stays 0. Only put inserts.

1. get 9 on an empty map.
2. Write miss.
3. Keep size 0.
4. Create the first entry with put 4.

**Edges:** Inserting a null on a miss makes absent and stored look the same.
:::

3. What does the second put do at cap 1?

:::answer
**Answer:** put 5 evicts 4. get 4 is miss. get 5 is E.

1. After put 4 the size is 1.
2. put 5 makes size 2.
3. Remove front key 4.
4. Take proof from get 4.

**Edges:** An evict print alone is not enough. Confirm the key is gone with get.
:::

4. Why does putting an existing key again not grow the size?

:::answer
**Answer:** It is an update. The place in the list changes, and there is no new row.

1. Do put 1, put 2.
2. put 1 again makes the order 2, 1.
3. Keep size 2.
4. put 3 will remove 2.

**Edges:** If you count a refresh as a new insert, the eviction is wrong.
:::

5. What is the difference between LRU and FIFO?

:::answer
**Answer:** LRU changes order on get. FIFO does not.

1. After get 1, call 2 older.
2. If 1 stays older, that is FIFO.
3. Say the eviction from that order.
4. Keep a clock as TTL in version two.

**Edges:** Removing by insert time is not LRU.
:::

6. Why not run cap 0?

:::answer
**Answer:** Every put would leave immediately. The cache would stay empty. Cap is at least 1.

1. Caps 2 and 1 are positive.
2. Call 0 a reject.
3. Check before put.
4. Do not guess a lesson cap from a company.

**Edges:** A non-positive cap makes eviction meaningless.
:::

## Assignment

Write a cache of capacity 2. After put 1, put 2, get 1, and put 3, evict 2, get 2 is a miss, and get 3 returns the value. Separately, at capacity 1, get 9 miss must not grow the size, and put 5 must remove key 4. Do not insert on a miss. Do not add a TTL. Do not read from the keyboard. Keep the public class name the same as the file name. This is not an Uber cache.

## Q&A

:::qa
What is the LRU trace at capacity 2?
---
put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, get 3 C. get made 1 recent, so 2 became oldest.

Without the get, the eviction is 1. This is not a dashboard from Uber. The keys belong to the lesson.
:::

:::qa
Why does a miss not insert?
---
get 9 on an empty map is a miss and the size stays 0. Insert is put's job. A null value on a miss makes absent and stored look the same.

Version one does not store a null value. The values run from A to E.
:::

:::qa
What is the trace at cap 1?
---
get 9 miss, put 4, put 5 evict 4, get 4 miss, get 5 E. The second get is proof that 4 is really gone.

The evict line alone can lie if the key remains in the map. Confirm with get.
:::

:::qa
What happens when you put an existing key again?
---
The size does not grow. The key moves to the end. After put 1, put 2, and put 1 again, the list is 2, 1. put 3 will evict 2.

The program shows this refresh with get. The paper put is the same move. Do not create a duplicate row.
:::

:::qa
How is LRU different from FIFO?
---
FIFO does not change order on get. LRU does. After get 1, 2 should be oldest, not 1.

If 1 still leaves after get, that is FIFO. A TTL clock is version two. The lesson removes the oldest by touch.
:::

:::qa
Why is concurrency absent from this chapter?
---
If two threads put, a LinkedHashMap alone is not safe. The dry run is one thread so evict 2 stays clear.

Do not add a lock and muddy the trace. A concurrent cache is a later chapter. Uber is concurrent in real use. The lesson is sequential.
:::

