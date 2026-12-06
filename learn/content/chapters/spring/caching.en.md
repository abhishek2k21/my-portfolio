---
title: Caching
slug: caching
section: spring
description: "Learn caching by tracing order 12 and amount 100, where the second read skips the database while the key is fresh."
tags: [cache, evict, ttl]
---

## Introduction

Caching is a rule you should be able to say out loud in a backend interview. A cache means keeping an expensive answer nearby for a short time so the same question does not cost the full price again. A picture that helps: the counter prints the bill for order 12 once, and the second time it shows the same slip. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Why cache, Hit and miss, Evict after update, and Keys and TTL. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if the old amount stays in the cache after an update, the client keeps seeing a stale 100. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Why cache

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Why cache
subtitle: Like Uber showing the second read of order 12 getting cheaper
nodes: First | Store | Second
captions: load 100 | keep | reuse
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. A repeated read is one whose key is the same. The same order id is the same cache entry. | focus: 0
step: 2. Store | Move to Store and run the sample. The first read of order 12 loads amount 100, and the second read returns that same 100. | focus: 1
step: 3. Second | On the last node Second, check the boundary. If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12. | focus: 2
:::

Learn the rule by executing it once. A cache helps when the same data is asked often and does not change every moment. The execution is small on purpose: order 12, amount 100. If order 12 amount 100 is asked twice, the second time should not call the database. After that execution, Why cache is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If every request is unique, the cache only spends memory and saves no time. If you describe only the green case, a reviewer will ask what Why cache does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 A repeated read

:::steps
title: A repeated read
subtitle: Like Uber and A repeated read
nodes: First | Store | Second
captions: load 100 | keep | reuse
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. A repeated read is one whose key is the same. The same order id is the same cache entry. | focus: 0
step: 2. Store | Move to Store and run the sample. The first read of order 12 loads amount 100, and the second read returns that same 100. | focus: 1
step: 3. Second | On the last node Second, check the boundary. If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12. | focus: 2
:::

A repeated read means this in plain words. A repeated read is one whose key is the same. The same order id is the same cache entry. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The first read of order 12 loads amount 100, and the second read returns that same 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for A repeated read is the case people skip. If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Latency

:::steps
title: Latency
subtitle: Like Uber and Latency
nodes: Db | Cache | Time
captions: slow | local | shorter
pill: ok | focus
step: 1. Db | Put order 12 and amount 100 on the node Db. Latency is the time the answer takes to arrive. A local cache is shorter than a network hop. | focus: 0
step: 2. Cache | Move to Cache and run the sample. When order 12 amount 100 comes from cache, the user does not wait for the database round trip. | focus: 1
step: 3. Time | On the last node Time, check the boundary. A cache hit can still be slow when the value is huge or a lock gets stuck. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. When order 12 amount 100 comes from cache, the user does not wait for the database round trip. Call this part Latency. Latency is the time the answer takes to arrive. A local cache is shorter than a network hop. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A cache hit can still be slow when the value is huge or a lock gets stuck. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Latency unfinished if you skip that line.

## 2. Hit and miss

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Hit and miss
subtitle: Like Uber showing order 12 loading once then hitting
nodes: Miss | Load | Put
captions: empty | source | store 100
pill: ok | focus
step: 1. Miss | Put order 12 and amount 100 on the node Miss. The first call is a miss. The amount comes from the source and is put into the cache. | focus: 0
step: 2. Load | Move to Load and run the sample. The first read of order 12 loads amount 100 and the load count becomes 1. | focus: 1
step: 3. Put | On the last node Put, check the boundary. If the load fails, do not put an empty value in the cache, or later callers will treat the error as success. | focus: 2
:::

Hold the helper story to one order. A miss means the key was not in the cache, so the real source ran. A hit means the key was found. Do the arithmetic or the status check out loud. Order 12 is a miss the first time and the load count is 1. The second time is a hit and amount 100 stays. That concrete line is the whole point of studying Hit and miss with amount 100.

Before you close the page, say the break without looking. Do not expect a 100 percent hit rate. The first request is always a miss. Then say the success sample again: order 12, amount 100, under the name Hit and miss. If either sentence is missing, the revision is not done.

### 2.1 The first load

:::steps
title: The first load
subtitle: Like Uber and The first load
nodes: Miss | Load | Put
captions: empty | source | store 100
pill: ok | focus
step: 1. Miss | Put order 12 and amount 100 on the node Miss. The first call is a miss. The amount comes from the source and is put into the cache. | focus: 0
step: 2. Load | Move to Load and run the sample. The first read of order 12 loads amount 100 and the load count becomes 1. | focus: 1
step: 3. Put | On the last node Put, check the boundary. If the load fails, do not put an empty value in the cache, or later callers will treat the error as success. | focus: 2
:::

Read this as a bug you want to prevent. The first call is a miss. The amount comes from the source and is put into the cache. The safe walk uses order 12 and amount 100. The first read of order 12 loads amount 100 and the load count becomes 1. That is The first load with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. If the load fails, do not put an empty value in the cache, or later callers will treat the error as success. Keep amount 100 as the good input for The first load, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 The second read

:::steps
title: The second read
subtitle: Like Uber and The second read
nodes: Hit | Skip | Same
captions: key found | no load | 100 again
pill: ok | focus
step: 1. Hit | Put order 12 and amount 100 on the node Hit. The second read is a hit. The source does not run again. The stored value is returned. | focus: 0
step: 2. Skip | Move to Skip and run the sample. The second read of order 12 also returns 100, and the load count stays at 1. | focus: 1
step: 3. Same | On the last node Same, check the boundary. If two processes keep separate caches, a second read on one process can still be the first miss on the other. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The second read of order 12 also returns 100, and the load count stays at 1. On the right write the name The second read. The second read is a hit. The source does not run again. The stored value is returned. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If two processes keep separate caches, a second read on one process can still be the first miss on the other. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The second read.

This program shows The second read with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CacheSecondRead.java run
public class CacheSecondRead {
    public static void main(String[] args) {
        // concept-model loads order 12 once and serves the second read from the map
        java.util.Map<Integer, Integer> cache = new java.util.HashMap<>();
        int loads = 0;
        if (!cache.containsKey(12)) {
            loads += 1;
            cache.put(12, 100);
        }
        int first = cache.get(12);
        if (!cache.containsKey(12)) {
            loads += 1;
            cache.put(12, 100);
        }
        int second = cache.get(12);
        System.out.println("loads " + loads + " values " + first + " " + second);
    }
}
```

**Expected output**

```output
loads 1 values 100 100
```

## 3. Evict after update

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Evict after update
subtitle: Like Uber showing removing the key when order 12 updates
nodes: Update | Remove | Next
captions: new amount | drop key | reload
pill: ok | focus
step: 1. Update | Put order 12 and amount 100 on the node Update. The update and the evict should be one flow, not something you remember later. | focus: 0
step: 2. Remove | Move to Remove and run the sample. When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. If evict fails and the update succeeds, stale data remains. Log that case. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. After order 12 updates amount 100, the key is removed and the next read is a miss. Call this part Evict after update. Evict means removing the key from the cache so the next read loads the new value. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you forget to evict, the client keeps seeing the old amount until the TTL ends. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Evict after update unfinished if you skip that line.

### 3.1 After an update

:::steps
title: After an update
subtitle: Like Uber and After an update
nodes: Update | Remove | Next
captions: new amount | drop key | reload
pill: ok | focus
step: 1. Update | Put order 12 and amount 100 on the node Update. The update and the evict should be one flow, not something you remember later. | focus: 0
step: 2. Remove | Move to Remove and run the sample. When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. If evict fails and the update succeeds, stale data remains. Log that case. | focus: 2
:::

A reviewer asks what After an update changes for a single request. The update and the evict should be one flow, not something you remember later. You answer with the sample, not with a diagram full of arrows. When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of After an update. Then apply this break: If evict fails and the update succeeds, stale data remains. Log that case. Both checks belong in the spoken answer. Keep the name After an update tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 A stale amount

:::steps
title: A stale amount
subtitle: Like Uber and A stale amount
nodes: Old | Client | Wrong
captions: cached 100 | reads it | stale
pill: ok | focus
step: 1. Old | Put order 12 and amount 100 on the node Old. Stale means the cache holds a value that is no longer the database value. | focus: 0
step: 2. Client | Move to Client and run the sample. If the database amount for order 12 has changed and the cache still shows 100, that 100 is stale. | focus: 1
step: 3. Wrong | On the last node Wrong, check the boundary. Showing a stale amount on a money screen can cause a wrong decision. Keep the TTL short there, or make evict certain. | focus: 2
:::

Learn the rule by executing it once. Stale means the cache holds a value that is no longer the database value. The execution is small on purpose: order 12, amount 100. If the database amount for order 12 has changed and the cache still shows 100, that 100 is stale. After that execution, A stale amount is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Showing a stale amount on a money screen can cause a wrong decision. Keep the TTL short there, or make evict certain. If you describe only the green case, a reviewer will ask what A stale amount does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows A stale amount with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CacheAfterRemove.java run
public class CacheAfterRemove {
    public static void main(String[] args) {
        // concept-model drops key 12 after an update so the next read is a miss
        java.util.Map<Integer, Integer> cache = new java.util.HashMap<>();
        cache.put(12, 100);
        cache.remove(12);
        System.out.println(cache.containsKey(12) ? "hit 100" : "miss order 12");
    }
}
```

**Expected output**

```output
miss order 12
```

## 4. Keys and TTL

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could serve a repeated order read from a short lived cache. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Caching sirf padhai ka example hai.
en: In a public learning example, a system like Uber could serve a repeated order read from a short lived cache. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Keys and TTL
subtitle: Like Uber showing the key and expiry for order 12
nodes: Id | Key | Value
captions: 12 | order:12 | 100
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. The key must contain the part that makes the value unique. The id is unique. The amount is not. | focus: 0
step: 2. Key | Move to Key and run the sample. The key for order 12 and amount 100 should be order 12, so another order keeps its own amount. | focus: 1
step: 3. Value | On the last node Value, check the boundary. Joining unlimited user input into the key can become a memory attack. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The key for order 12 must contain id 12, not only amount 100, or two orders will collide. On the right write the name Keys and TTL. The key is the string that finds the value. TTL is the time after which the value drops by itself. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. An infinite TTL means stale data never leaves. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Keys and TTL. Keep the name Keys and TTL tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 Key design

:::steps
title: Key design
subtitle: Like Uber and Key design
nodes: Id | Key | Value
captions: 12 | order:12 | 100
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. The key must contain the part that makes the value unique. The id is unique. The amount is not. | focus: 0
step: 2. Key | Move to Key and run the sample. The key for order 12 and amount 100 should be order 12, so another order keeps its own amount. | focus: 1
step: 3. Value | On the last node Value, check the boundary. Joining unlimited user input into the key can become a memory attack. | focus: 2
:::

Separate the word from the effect. The word is Key design. The effect on the sample is next. The key must contain the part that makes the value unique. The id is unique. The amount is not. The key for order 12 and amount 100 should be order 12, so another order keeps its own amount. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Joining unlimited user input into the key can become a memory attack. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Key design must handle.

### 4.2 Expiry

:::steps
title: Expiry
subtitle: Like Uber and Expiry
nodes: Put | Wait | Gone
captions: store 100 | ttl | miss
pill: ok | focus
step: 1. Put | Put order 12 and amount 100 on the node Put. After expiry the key becomes a miss and the next read comes from the source. | focus: 0
step: 2. Wait | Move to Wait and run the sample. Order 12 amount 100 stays in the cache until the TTL ends. | focus: 1
step: 3. Gone | On the last node Gone, check the boundary. A very long TTL increases stale data. A very short TTL makes the cache useless. | focus: 2
:::

Hold the helper story to one order. After expiry the key becomes a miss and the next read comes from the source. Do the arithmetic or the status check out loud. Order 12 amount 100 stays in the cache until the TTL ends. That concrete line is the whole point of studying Expiry with amount 100.

Before you close the page, say the break without looking. A very long TTL increases stale data. A very short TTL makes the cache useless. Then say the success sample again: order 12, amount 100, under the name Expiry. If either sentence is missing, the revision is not done. Keep the name Expiry tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A repeated read is one whose key is the same The same. | A repeated read is one whose key is the same. The same order id is the same cache entry.
line: Latency is the time the answer takes to arrive A local cache. | Latency is the time the answer takes to arrive. A local cache is shorter than a network hop.
line: The first call is a miss The amount comes from the source. | The first call is a miss. The amount comes from the source and is put into the cache.
line: The second read is a hit The source does not run again. | The second read is a hit. The source does not run again. The stored value is returned.
line: The update and the evict should be one flow, not something you. | The update and the evict should be one flow, not something you remember later.
line: Stale means the cache holds a value that is no longer the. | Stale means the cache holds a value that is no longer the database value.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Why cache.** A repeated read means this in plain words. A repeated read is one whose key is the same. The same order id is the same cache entry. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The first read of order 12 loads amount 100, and the second read returns that same 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Hit and miss.** Read this as a bug you want to prevent. The first call is a miss. The amount comes from the source and is put into the cache. The safe walk uses order 12 and amount 100. The first read of order 12 loads amount 100 and the load count becomes 1. That is The first load with the numbers still visible, not a definition floating alone.
- **3. Evict after update.** A reviewer asks what After an update changes for a single request. The update and the evict should be one flow, not something you remember later. You answer with the sample, not with a diagram full of arrows. When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Keys and TTL.** Separate the word from the effect. The word is Key design. The effect on the sample is next. The key must contain the part that makes the value unique. The id is unique. The amount is not. The key for order 12 and amount 100 should be order 12, so another order keeps its own amount. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain A repeated read using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A repeated read is one whose key is the same. The same order id is the same cache entry. Sample: The first read of order 12 loads amount 100, and the second read returns that same 100.

1. Write the inputs: order id 12 and amount 100. The node First holds that sample.
2. Apply the rule: A repeated read is one whose key is the same. The same order id is the same cache entry.
3. Compute the sample result: The first read of order 12 loads amount 100, and the second read returns that same 100.
4. After that, write the boundary: If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12.

**Edges:** Boundary: If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Latency. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Latency is the time the answer takes to arrive. A local cache is shorter than a network hop. Sample: When order 12 amount 100 comes from cache, the user does not wait for the database round trip.

1. Write the inputs: order id 12 and amount 100. The node Db holds that sample.
2. Apply the rule: Latency is the time the answer takes to arrive. A local cache is shorter than a network hop.
3. Compute the sample result: When order 12 amount 100 comes from cache, the user does not wait for the database round trip.
4. After that, write the boundary: A cache hit can still be slow when the value is huge or a lock gets stuck.

**Edges:** Boundary: A cache hit can still be slow when the value is huge or a lock gets stuck. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does The first load change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The first call is a miss. The amount comes from the source and is put into the cache. Sample: The first read of order 12 loads amount 100 and the load count becomes 1.

1. Write the inputs: order id 12 and amount 100. The node Miss holds that sample.
2. Apply the rule: The first call is a miss. The amount comes from the source and is put into the cache.
3. Compute the sample result: The first read of order 12 loads amount 100 and the load count becomes 1.
4. After that, write the boundary: If the load fails, do not put an empty value in the cache, or later callers will treat the error as success.

**Edges:** Boundary: If the load fails, do not put an empty value in the cache, or later callers will treat the error as success. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk The second read by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The second read is a hit. The source does not run again. The stored value is returned. Sample: The second read of order 12 also returns 100, and the load count stays at 1.

1. Write the inputs: order id 12 and amount 100. The node Hit holds that sample.
2. Apply the rule: The second read is a hit. The source does not run again. The stored value is returned.
3. Compute the sample result: The second read of order 12 also returns 100, and the load count stays at 1.
4. After that, write the boundary: If two processes keep separate caches, a second read on one process can still be the first miss on the other.

**Edges:** Boundary: If two processes keep separate caches, a second read on one process can still be the first miss on the other. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of After an update, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The update and the evict should be one flow, not something you remember later. Sample: When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100.

1. Write the inputs: order id 12 and amount 100. The node Update holds that sample.
2. Apply the rule: The update and the evict should be one flow, not something you remember later.
3. Compute the sample result: When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100.
4. After that, write the boundary: If evict fails and the update succeeds, stale data remains. Log that case.

**Edges:** Boundary: If evict fails and the update succeeds, stale data remains. Log that case. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach A stale amount to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Stale means the cache holds a value that is no longer the database value. Sample: If the database amount for order 12 has changed and the cache still shows 100, that 100 is stale.

1. Write the inputs: order id 12 and amount 100. The node Old holds that sample.
2. Apply the rule: Stale means the cache holds a value that is no longer the database value.
3. Compute the sample result: If the database amount for order 12 has changed and the cache still shows 100, that 100 is stale.
4. After that, write the boundary: Showing a stale amount on a money screen can cause a wrong decision. Keep the TTL short there, or make evict certain.

**Edges:** Boundary: Showing a stale amount on a money screen can cause a wrong decision. Keep the TTL short there, or make evict certain. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Caching. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Uber.

## Q&A

:::qa
What is The first load, in one definition a fresher can repeat?
---
The first call is a miss. The amount comes from the source and is put into the cache. The sample for this answer is order 12 with amount 100. The first read of order 12 loads amount 100 and the load count becomes 1. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the load fails, do not put an empty value in the cache, or later callers will treat the error as success. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run The second read on order 12 with amount 100?
---
The second read is a hit. The source does not run again. The stored value is returned. The sample for this answer is order 12 with amount 100. The second read of order 12 also returns 100, and the load count stays at 1. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If two processes keep separate caches, a second read on one process can still be the first miss on the other. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of After an update?
---
The update and the evict should be one flow, not something you remember later. The sample for this answer is order 12 with amount 100. When the amount for order 12 changes from 100, remove 12 from the cache, or the next read returns the old 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If evict fails and the update succeeds, stale data remains. Log that case. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for A stale amount?
---
Stale means the cache holds a value that is no longer the database value. The sample for this answer is order 12 with amount 100. If the database amount for order 12 has changed and the cache still shows 100, that 100 is stale. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Showing a stale amount on a money screen can cause a wrong decision. Keep the TTL short there, or make evict certain. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining A repeated read?
---
A repeated read is one whose key is the same. The same order id is the same cache entry. The sample for this answer is order 12 with amount 100. The first read of order 12 loads amount 100, and the second read returns that same 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the id changes, it is not a repeat. Do not give order 13 the 100 that belongs to order 12. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Latency, and why those numbers?
---
Latency is the time the answer takes to arrive. A local cache is shorter than a network hop. The sample for this answer is order 12 with amount 100. When order 12 amount 100 comes from cache, the user does not wait for the database round trip. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A cache hit can still be slow when the value is huge or a lock gets stuck. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

