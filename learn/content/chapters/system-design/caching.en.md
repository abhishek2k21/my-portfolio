---
title: Caching
slug: caching
section: system-design
description: "A cache is a small fast copy. A hit means a fresh entry was found, a miss means the source had to be read, a TTL makes the entry stale, and invalidation deletes the copy when the source changes."
tags: [cache, ttl, invalidation, hit-miss]
---

## Introduction

A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The two programs in this chapter print 1 3 and 2 2. Both are lesson assumptions.

Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. Do not add them together when the units differ. treating a stale menu as a hit just because the key is still in the map.

## 1. Hit, miss, and TTL

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek system jaise Zomato restaurant ka menu cache mein rakh sakta hai, isliye har request database tak na jaaye. Yeh Zomato ka private cache nahi hai.
en: A system like Zomato could keep a restaurant menu in a cache so every request does not reach the database. This is not a private Zomato cache.
:::

:::steps
title: Hit, miss, and TTL
subtitle: Like Zomato showing whether a menu key is still fresh
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A hit is a fresh copy. A miss is a trip to the source. | focus: 0
step: 2. Example | The example is a system like Zomato, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The wrong line is: treating a stale menu as a hit just because the key is still in the map.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like Zomato and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A hit is a fresh copy. A miss is a trip to the source. | focus: 0
step: 2. Example | The example is a system like Zomato, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. Say this definition before the number, or the listener thinks you saw a Zomato dashboard. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database.

The boundary is: treating a stale menu as a hit just because the key is still in the map. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like Zomato and The path of one request
nodes: Key | Expiry | Source
captions: menu | ttl | database
pill: ok | focus
step: 1. Key | The menu key arrives, so the lookup starts here. | focus: 0
step: 2. Expiry | If the TTL is still valid, it is a hit, because the copy is fresh. | focus: 1
step: 3. Source | On a miss, read the source and store it with a new expiry. | focus: 2
:::

The request asks for a menu key, the cache checks expiry, and only a miss continues to the database. Do not break this path into more than three boxes until the first path is clear. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database.

If the middle piece fails, a later number can still print, but the person's result is wrong. treating a stale menu as a hit just because the key is still in the map. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. The TTL trace

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek system jaise Zomato restaurant ka menu cache mein rakh sakta hai, isliye har request database tak na jaaye. Yeh Zomato ka private cache nahi hai.
en: A system like Zomato could keep a restaurant menu in a cache so every request does not reach the database. This is not a private Zomato cache.
:::

:::steps
title: The TTL trace
subtitle: Like Zomato showing the menu key across three ticks
nodes: Input | Step | Result
captions: given | rule | 1 3
pill: ok | focus
step: 1. Input | Input: menu at 1, menu at 2, menu at 5, fare at 5, TTL 3 | focus: 0
step: 2. Step | Rule: A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL. | focus: 1
step: 3. Result | The result is 1 3. | focus: 2
:::

The first program CacheTtl.java prints 1 3. Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like Zomato and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 1 3
pill: ok | focus
step: 1. Input | Input: menu at 1, menu at 2, menu at 5, fare at 5, TTL 3 | focus: 0
step: 2. Step | Rule: A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL. | focus: 1
step: 3. Result | The result is 1 3. | focus: 2
:::

Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. Write this order on paper before the program. If the result is off by a zero, check the operator.

This trace is the checkpoint for a menu cache. Do not memorize 1 3. When the input changes, the result changes, and the method does not. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like Zomato and The program
nodes: File | Run | Stdout
captions: CacheTtl.java | java | 1 3
pill: ok | focus
step: 1. File | The file is CacheTtl.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 1 3. | focus: 2
:::

Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. Read the comment. It states what the lesson numbers mean. The name Zomato is not a claim in that comment.

If you run the program first and memorize 1 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a menu cache. Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. The output is 1 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 1 3.

```java CacheTtl.java run
public class CacheTtl {
    public static void main(String[] args) {
        // TTL is the tick when a stored menu stops being fresh
        java.util.HashMap<String, Integer> expiry = new java.util.HashMap<String, Integer>();
        int hits = 0;
        int misses = 0;
        String[] keys = {"menu", "menu", "menu", "fare"};
        int[] ticks = {1, 2, 5, 5};
        int ttl = 3;
        for (int i = 0; i < keys.length; i++) {
            Integer exp = expiry.get(keys[i]);
            if (exp != null && ticks[i] <= exp) {
                hits++;
            } else {
                misses++;
                expiry.put(keys[i], ticks[i] + ttl);
            }
        }
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
1 3
```

## 3. Invalidation

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek system jaise Zomato restaurant ka menu cache mein rakh sakta hai, isliye har request database tak na jaaye. Yeh Zomato ka private cache nahi hai.
en: A system like Zomato could keep a restaurant menu in a cache so every request does not reach the database. This is not a private Zomato cache.
:::

:::steps
title: Invalidation
subtitle: Like Zomato showing the copy being removed after a write
nodes: Input | Rule | Out
captions: given | step | 2 2
pill: ok | focus
step: 1. Input | Input: get, get, remove, get, get on the menu key | focus: 0
step: 2. Rule | Rule: A present key is a hit. After remove, the next get is a miss and stores the new value. | focus: 1
step: 3. Out | The output is 2 2. | focus: 2
:::

The second program CacheInvalidate.java prints 2 2. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like Zomato and The second trace
nodes: Input | Rule | Out
captions: given | step | 2 2
pill: ok | focus
step: 1. Input | Input: get, get, remove, get, get on the menu key | focus: 0
step: 2. Rule | Rule: A present key is a hit. After remove, the next get is a miss and stores the new value. | focus: 1
step: 3. Out | The output is 2 2. | focus: 2
:::

The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. Do not add this trace to the first output 1 3 unless the units match. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like Zomato and The second program
nodes: Code | Check | 2 2
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | CacheInvalidate.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 2 2 | Match 2 2. | focus: 2
:::

The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. A present key is a hit. After remove, the next get is a miss and stores the new value. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 1 3 and 2 2, are different sentences. Do not add them into a new metric. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a menu cache. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. The output is 2 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2 2.

```java CacheInvalidate.java run
public class CacheInvalidate {
    public static void main(String[] args) {
        // invalidation deletes the entry so the next read misses
        java.util.HashMap<String, String> cache = new java.util.HashMap<String, String>();
        int hits = 0;
        int misses = 0;
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v1"); }
        if (cache.containsKey("menu")) hits++; else { misses++; cache.put("menu", "v1"); }
        cache.remove("menu");
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v2"); }
        if (cache.containsKey("menu")) hits++; else misses++;
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
2 2
```

## 4. How to say it

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek system jaise Zomato restaurant ka menu cache mein rakh sakta hai, isliye har request database tak na jaaye. Yeh Zomato ka private cache nahi hai.
en: A system like Zomato could keep a restaurant menu in a cache so every request does not reach the database. This is not a private Zomato cache.
:::

:::steps
title: How to say it
subtitle: Like Zomato showing saying hit and miss as different words
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A hit is a fresh copy. A miss is a trip to the source. | focus: 0
step: 2. Number | The numbers are 1 3 and 2 2. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. Then say 1 3 and 2 2 with their units. Then stop. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like Zomato and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A hit is a fresh copy. A miss is a trip to the source. | focus: 0
step: 2. Number | The numbers are 1 3 and 2 2. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. That line has both the definition and the room for the number. A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a menu cache. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like Zomato and The assumption
nodes: Lesson | Zomato | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. Zomato | Zomato is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

treating a stale menu as a hit just because the key is still in the map. Replace that wrong line with the assumption. a TTL of 1 makes the tick 2 read a miss, so the hit count falls. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of CacheTtl.java or CacheInvalidate.java on paper. The old 1 3 becomes wrong then. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 1 3. | The first checkpoint prints 1 3.
line: The second checkpoint prints 2 2. | The second checkpoint prints 2 2.
line: A hit is a fresh copy. A miss is a trip to the source. | A hit is a fresh copy. A miss is a trip to the source.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Zomato. | Do not invent an internal number for Zomato.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Hit, miss, and TTL.** A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. Say this definition before the number, or the listener thinks you saw a Zomato dashboard. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database.
- **2. The TTL trace.** Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. Write this order on paper before the program. If the result is off by a zero, check the operator.
- **3. Invalidation.** The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. Do not add this trace to the first output 1 3 unless the units match. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. That line has both the definition and the room for the number. A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 1 3. Write the rule on paper.

1. Input: menu at 1, menu at 2, menu at 5, fare at 5, TTL 3
2. Rule: A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL.
3. The result should be 1 3.
4. Match the program. Do not make the program the first answer key.

**Edges:** If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry.
:::

2. What does the second program CacheInvalidate.java print?

:::answer
**Answer:** The output is 2 2.

1. Input: get, get, remove, get, get on the menu key
2. Rule: A present key is a hit. After remove, the next get is a miss and stores the new value.
3. Paper should give 2 2.
4. Match the stdout line.

**Edges:** If the input changes, a TTL of 1 makes the tick 2 read a miss, so the hit count falls.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 1 3.
2. The second output is 2 2.
3. Units: The first output is hits then misses. The second output is also hits then misses. You may compare them. You still should not add 1 3 to 2 2 into one number without saying which count you mean.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Zomato dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 1 3 is fixed in the source.
2. The second number 2 2 is fixed too.
3. Zomato is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** treating a stale menu as a hit just because the key is still in the map.

1. Wrong: treating a stale menu as a hit just because the key is still in the map.
2. Right definition: A hit is a fresh copy. A miss is a trip to the source.
3. The number 1 3 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** a TTL of 1 makes the tick 2 read a miss, so the hit count falls.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 1 3.
2. New case: a TTL of 1 makes the tick 2 read a miss, so the hit count falls.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Change the TTL in CacheTtl from 3 to 1, write the new hits and misses on paper, then run the program and match. Under that, write that this is not Zomato menu traffic, it is a lesson assumption, and write the tick-4 equality edge as its own line.

## Q&A

:::qa
What does Caching mean?
---
A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL.

A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The wrong line is: treating a stale menu as a hit just because the key is still in the map.
:::

:::qa
Why does the first program print 1 3?
---
Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL.

This is not a Zomato dashboard. On paper, the input menu at 1, menu at 2, menu at 5, fare at 5, TTL 3 produces this number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 2 2?
---
The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. A present key is a hit. After remove, the next get is a miss and stores the new value.

The edge is: If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: The first output is hits then misses. The second output is also hits then misses. You may compare them. You still should not add 1 3 to 2 2 into one number without saying which count you mean. A sum across different units is not the name of anything.

1 3 and 2 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 1 3 and 2 2 with their units. Then stop. Do not invent a private Zomato number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
a TTL of 1 makes the tick 2 read a miss, so the hit count falls. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 1 3 or 2 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

