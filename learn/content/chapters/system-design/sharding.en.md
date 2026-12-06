---
title: Sharding
slug: sharding
section: system-design
description: "A shard is one slice of the data, on its own machine. The shard key decides which slice, because a bad key heats a single shard."
tags: [shard, shard-key, hot-shard]
---

## Introduction

A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. A system like PhonePe could keep one user's rows on the shard chosen by that user id. The two programs in this chapter print 2 and 3. Both are lesson assumptions.

User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Do not add them together when the units differ. picking a key that is constant for most rows and then wondering why one machine is hot.

## 1. Shard and key

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek system jaise PhonePe user id se data alag machines pe rakh sakta hai, isliye ek table akeli na phate. Yeh PhonePe ka private shard map nahi hai.
en: A system like PhonePe could place data on different machines by user id, so one table does not have to hold everything. This is not a private PhonePe shard map.
:::

:::steps
title: Shard and key
subtitle: Like PhonePe showing which slice a user id lands on
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A shard is one slice of the rows. The shard key picks the slice. | focus: 0
step: 2. Example | The example is a system like PhonePe, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. A system like PhonePe could keep one user's rows on the shard chosen by that user id. The wrong line is: picking a key that is constant for most rows and then wondering why one machine is hot.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like PhonePe and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A shard is one slice of the rows. The shard key picks the slice. | focus: 0
step: 2. Example | The example is a system like PhonePe, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. Say this definition before the number, or the listener thinks you saw a PhonePe dashboard. A system like PhonePe could keep one user's rows on the shard chosen by that user id.

The boundary is: picking a key that is constant for most rows and then wondering why one machine is hot. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like PhonePe and The path of one request
nodes: User | Modulo | Shard
captions: id | key | slice
pill: ok | focus
step: 1. User | The user id arrives, so this is the shard key. | focus: 0
step: 2. Modulo | Take the id modulo the shard count. | focus: 1
step: 3. Shard | The row lives on that slice, not on another machine. | focus: 2
:::

The user id enters, modulo picks the shard, and the row is read only on that machine. Do not break this path into more than three boxes until the first path is clear. A system like PhonePe could keep one user's rows on the shard chosen by that user id. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. picking a key that is constant for most rows and then wondering why one machine is hot. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. Which shard holds 42

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek system jaise PhonePe user id se data alag machines pe rakh sakta hai, isliye ek table akeli na phate. Yeh PhonePe ka private shard map nahi hai.
en: A system like PhonePe could place data on different machines by user id, so one table does not have to hold everything. This is not a private PhonePe shard map.
:::

:::steps
title: Which shard holds 42
subtitle: Like PhonePe showing 42 modulo 4
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: user 42 and 4 shards | focus: 0
step: 2. Step | Rule: The shard index is user id modulo shard count. | focus: 1
step: 3. Result | The result is 2. | focus: 2
:::

The first program ShardIndex.java prints 2. User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like PhonePe and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: user 42 and 4 shards | focus: 0
step: 2. Step | Rule: The shard index is user id modulo shard count. | focus: 1
step: 3. Result | The result is 2. | focus: 2
:::

User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for splitting rows by a shard key. Do not memorize 2. When the input changes, the result changes, and the method does not. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like PhonePe and The program
nodes: File | Run | Stdout
captions: ShardIndex.java | java | 2
pill: ok | focus
step: 1. File | The file is ShardIndex.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 2. | focus: 2
:::

User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Read the comment. It states what the lesson numbers mean. The name PhonePe is not a claim in that comment. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches splitting rows by a shard key. User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.

```java ShardIndex.java run
public class ShardIndex {
    public static void main(String[] args) {
        // a shard is one slice; the user id picks the slice
        int userId = 42;
        int shards = 4;
        System.out.println(userId % shards);
    }
}
```

**Expected output**

```output
2
```

## 3. The hot shard

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek system jaise PhonePe user id se data alag machines pe rakh sakta hai, isliye ek table akeli na phate. Yeh PhonePe ka private shard map nahi hai.
en: A system like PhonePe could place data on different machines by user id, so one table does not have to hold everything. This is not a private PhonePe shard map.
:::

:::steps
title: The hot shard
subtitle: Like PhonePe showing three of six users on one shard
nodes: Input | Rule | Out
captions: given | step | 3
pill: ok | focus
step: 1. Input | Input: users 1 2 3 4 5 9 and 4 shards | focus: 0
step: 2. Rule | Rule: Count users per remainder and keep the largest count. | focus: 1
step: 3. Out | The output is 3. | focus: 2
:::

The second program HotShard.java prints 3. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like PhonePe and The second trace
nodes: Input | Rule | Out
captions: given | step | 3
pill: ok | focus
step: 1. Input | Input: users 1 2 3 4 5 9 and 4 shards | focus: 0
step: 2. Rule | Rule: Count users per remainder and keep the largest count. | focus: 1
step: 3. Out | The output is 3. | focus: 2
:::

Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Do not add this trace to the first output 2 unless the units match. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If the user id is 0, the shard is 0. That is a real slice, not an error. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like PhonePe and The second program
nodes: Code | Check | 3
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | HotShard.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 3 | Match 3. | focus: 2
:::

Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Count users per remainder and keep the largest count. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 2 and 3, are different sentences. Do not add them into a new metric. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches splitting rows by a shard key. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.

```java HotShard.java run
public class HotShard {
    public static void main(String[] args) {
        // a hot shard is the slice that receives the most keys
        int[] users = {1, 2, 3, 4, 5, 9};
        int shards = 4;
        int[] counts = new int[shards];
        for (int user : users) counts[user % shards]++;
        int max = 0;
        for (int count : counts) if (count > max) max = count;
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

## 4. How to say it

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek system jaise PhonePe user id se data alag machines pe rakh sakta hai, isliye ek table akeli na phate. Yeh PhonePe ka private shard map nahi hai.
en: A system like PhonePe could place data on different machines by user id, so one table does not have to hold everything. This is not a private PhonePe shard map.
:::

:::steps
title: How to say it
subtitle: Like PhonePe showing calling a shard a slice
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A shard is one slice of the rows. The shard key picks the slice. | focus: 0
step: 2. Number | The numbers are 2 and 3. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. Then say 2 and 3 with their units. Then stop. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like PhonePe and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A shard is one slice of the rows. The shard key picks the slice. | focus: 0
step: 2. Number | The numbers are 2 and 3. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. That line has both the definition and the room for the number. A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about splitting rows by a shard key. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like PhonePe and The assumption
nodes: Lesson | PhonePe | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. PhonePe | PhonePe is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

picking a key that is constant for most rows and then wondering why one machine is hot. Replace that wrong line with the assumption. eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of ShardIndex.java or HotShard.java on paper. The old 2 becomes wrong then. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 2. | The first checkpoint prints 2.
line: The second checkpoint prints 3. | The second checkpoint prints 3.
line: A shard is one slice of the rows. The shard key picks the slice. | A shard is one slice of the rows. The shard key picks the slice.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for PhonePe. | Do not invent an internal number for PhonePe.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Shard and key.** A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. Say this definition before the number, or the listener thinks you saw a PhonePe dashboard. A system like PhonePe could keep one user's rows on the shard chosen by that user id.
- **2. Which shard holds 42.** User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. The hot shard.** Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Do not add this trace to the first output 2 unless the units match. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. That line has both the definition and the room for the number. A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 2. Write the rule on paper.

1. Input: user 42 and 4 shards
2. Rule: The shard index is user id modulo shard count.
3. The result should be 2.
4. Match the program. Do not make the program the first answer key.

**Edges:** If the user id is 0, the shard is 0. That is a real slice, not an error.
:::

2. What does the second program HotShard.java print?

:::answer
**Answer:** The output is 3.

1. Input: users 1 2 3 4 5 9 and 4 shards
2. Rule: Count users per remainder and keep the largest count.
3. Paper should give 3.
4. Match the stdout line.

**Edges:** If the input changes, eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 2.
2. The second output is 3.
3. Units: 2 is a shard index. 3 is a count of users on the hottest shard. Do not add them.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a PhonePe dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 2 is fixed in the source.
2. The second number 3 is fixed too.
3. PhonePe is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** picking a key that is constant for most rows and then wondering why one machine is hot.

1. Wrong: picking a key that is constant for most rows and then wondering why one machine is hot.
2. Right definition: A shard is one slice of the rows. The shard key picks the slice.
3. The number 2 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 2.
2. New case: eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Change the user in ShardIndex from 42 to 43 and write the new index. Remove user 9 from HotShard and count the max again. Under that, write that this is not a PhonePe shard count, it is a lesson assumption.

## Q&A

:::qa
What does Sharding mean?
---
A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key.

A system like PhonePe could keep one user's rows on the shard chosen by that user id. The wrong line is: picking a key that is constant for most rows and then wondering why one machine is hot.
:::

:::qa
Why does the first program print 2?
---
User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. The shard index is user id modulo shard count. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This is not a PhonePe dashboard. On paper, the input user 42 and 4 shards produces this number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 3?
---
Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Count users per remainder and keep the largest count.

The edge is: If the user id is 0, the shard is 0. That is a real slice, not an error. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 2 is a shard index. 3 is a count of users on the hottest shard. Do not add them. A sum across different units is not the name of anything.

2 and 3 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 2 and 3 with their units. Then stop. Do not invent a private PhonePe number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 2 or 3 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

