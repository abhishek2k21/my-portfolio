---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "Learn ConcurrentHashMap by tracing order 12 and amount 100, where distinct keys stay safe and merge turns 60 plus 40 into 100."
tags: [concurrenthashmap, merge, hashmap]
---

## Introduction

Concurrent collections is a rule you should be able to say out loud in a backend interview. A concurrent collection is a data structure that many threads can use together without locking the whole map. A picture that helps: two counters can write different bills. If both write the same bill, a rule is needed so the total is not lost. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Why HashMap is unsafe, ConcurrentHashMap put, merge, and Check then act. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: containsKey followed by put is still a race, even when the map is concurrent. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Why HashMap is unsafe

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Why HashMap is unsafe
subtitle: Like Flipkart showing do not write order 12 on a plain HashMap
nodes: Put | Put | Broken
captions: key 12 | key 13 | unsafe
pill: ok | focus
step: 1. Put | Put order 12 and amount 100 on the node Put. HashMap resize and link updates were written for one thread. | focus: 0
step: 2. Put | Move to Put and run the sample. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. | focus: 1
step: 3. Broken | On the last node Broken, check the boundary. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. | focus: 2
:::

Learn the rule by executing it once. Two concurrent puts on a HashMap can damage the structure or lose an update. The execution is small on purpose: order 12, amount 100. Writing order 12 amount 100 and another key onto a HashMap at the same time is the wrong interview answer. After that execution, Why HashMap is unsafe is a thing you did, not a heading you memorised.

The failure mode is part of the feature. No exception does not mean safe. Sometimes data is lost, sometimes a loop forms. If you describe only the green case, a reviewer will ask what Why HashMap is unsafe does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Two puts at once

:::steps
title: Two puts at once
subtitle: Like Flipkart and Two puts at once
nodes: Put | Put | Broken
captions: key 12 | key 13 | unsafe
pill: ok | focus
step: 1. Put | Put order 12 and amount 100 on the node Put. HashMap resize and link updates were written for one thread. | focus: 0
step: 2. Put | Move to Put and run the sample. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. | focus: 1
step: 3. Broken | On the last node Broken, check the boundary. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. | focus: 2
:::

Two puts at once means this in plain words. HashMap resize and link updates were written for one thread. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Two puts at once is the case people skip. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 A crash is not required

:::steps
title: A crash is not required
subtitle: Like Flipkart and A crash is not required
nodes: Bug | Silent | Wrong
captions: lost key | no throw | bad total
pill: ok | focus
step: 1. Bug | Put order 12 and amount 100 on the node Bug. The bug stays quiet. A test passes once and production data is wrong. | focus: 0
step: 2. Silent | Move to Silent and run the sample. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race. | focus: 1
step: 3. Wrong | On the last node Wrong, check the boundary. So do not choose HashMap for a shared map when there is more than one writer. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race. Call this part A crash is not required. The bug stays quiet. A test passes once and production data is wrong. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. So do not choose HashMap for a shared map when there is more than one writer. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A crash is not required unfinished if you skip that line.

## 2. ConcurrentHashMap put

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: ConcurrentHashMap put
subtitle: Like Flipkart showing order 12 and 13 as different keys
nodes: 12 | 13 | Both
captions: 100 | 40 | kept
pill: ok | focus
step: 1. 12 | Put order 12 and amount 100 on the node 12. Distinct keys do not replace each other's entries. | focus: 0
step: 2. 13 | Move to 13 and run the sample. Order 12 with amount 100 and the other value 40 both remain in the map. | focus: 1
step: 3. Both | On the last node Both, check the boundary. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. | focus: 2
:::

Hold the helper story to one order. ConcurrentHashMap lets puts of different keys stay together. Do the arithmetic or the status check out loud. Key 12 holds 100 and key 13 holds 40, both present after join. That concrete line is the whole point of studying ConcurrentHashMap put with amount 100.

Before you close the page, say the break without looking. Two plain puts on the same key keep the last write. If you need to add, use merge. Then say the success sample again: order 12, amount 100, under the name ConcurrentHashMap put. If either sentence is missing, the revision is not done.

### 2.1 Distinct keys

:::steps
title: Distinct keys
subtitle: Like Flipkart and Distinct keys
nodes: 12 | 13 | Both
captions: 100 | 40 | kept
pill: ok | focus
step: 1. 12 | Put order 12 and amount 100 on the node 12. Distinct keys do not replace each other's entries. | focus: 0
step: 2. 13 | Move to 13 and run the sample. Order 12 with amount 100 and the other value 40 both remain in the map. | focus: 1
step: 3. Both | On the last node Both, check the boundary. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. | focus: 2
:::

Read this as a bug you want to prevent. Distinct keys do not replace each other's entries. The safe walk uses order 12 and amount 100. Order 12 with amount 100 and the other value 40 both remain in the map. That is Distinct keys with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Keep amount 100 as the good input for Distinct keys, then show the input that must not follow the same branch. That pair is the answer. Keep the name Distinct keys tied to order 12 and amount 100 so the revision stays concrete.

This program shows Distinct keys with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java MapTwoKeys.java run
public class MapTwoKeys {
    public static void main(String[] args) throws Exception {
        // Distinct keys on ConcurrentHashMap both remain after the joins.
        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();
        Thread a = new Thread(() -> map.put(12, 100));
        Thread b = new Thread(() -> map.put(13, 40));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("order " + map.get(12) + " other " + map.get(13));
    }
}
```

**Expected output**

```output
order 100 other 40
```

### 2.2 The last put on one key

:::steps
title: The last put on one key
subtitle: Like Flipkart and The last put on one key
nodes: Put | Put | Last
captions: 100 | 80 | 80 remains
pill: ok | focus
step: 1. Put | Put order 12 and amount 100 on the node Put. put on the same key replaces. It does not add. | focus: 0
step: 2. Put | Move to Put and run the sample. If you write 100 and then 80 on order 12, 80 remains, not 180. | focus: 1
step: 3. Last | On the last node Last, check the boundary. If you need a total, do not use put. Use merge or compute. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If you write 100 and then 80 on order 12, 80 remains, not 180. On the right write the name The last put on one key. put on the same key replaces. It does not add. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you need a total, do not use put. Use merge or compute. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The last put on one key.

## 3. merge

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: merge
subtitle: Like Flipkart showing 60 and 40 on order 12
nodes: 60 | 40 | 100
captions: one put | merge | sum
pill: ok | focus
step: 1. 60 | Put order 12 and amount 100 on the node 60. The combine step of merge is atomic for that key. | focus: 0
step: 2. 40 | Move to 40 and run the sample. On order 12, 60 plus 40 become total 100, no matter which one runs first. | focus: 1
step: 3. 100 | On the last node 100, check the boundary. Learn how the first value is stored directly and the function runs when a value is already there. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. 60 and 40 combine on order 12 and the total is 100. Call this part merge. merge inserts the value when the key is absent. When the key exists, it combines the two values with a function. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Do not put a side effect in the function. It can run more than once. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave merge unfinished if you skip that line.

### 3.1 An atomic add

:::steps
title: An atomic add
subtitle: Like Flipkart and An atomic add
nodes: 60 | 40 | 100
captions: one put | merge | sum
pill: ok | focus
step: 1. 60 | Put order 12 and amount 100 on the node 60. The combine step of merge is atomic for that key. | focus: 0
step: 2. 40 | Move to 40 and run the sample. On order 12, 60 plus 40 become total 100, no matter which one runs first. | focus: 1
step: 3. 100 | On the last node 100, check the boundary. Learn how the first value is stored directly and the function runs when a value is already there. | focus: 2
:::

A reviewer asks what An atomic add changes for a single request. The combine step of merge is atomic for that key. You answer with the sample, not with a diagram full of arrows. On order 12, 60 plus 40 become total 100, no matter which one runs first. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of An atomic add. Then apply this break: Learn how the first value is stored directly and the function runs when a value is already there. Both checks belong in the spoken answer.

This program shows An atomic add with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java MergeSameKey.java run
public class MergeSameKey {
    public static void main(String[] args) throws Exception {
        // merge adds 60 and 40 for key 12, so the stored total is 100.
        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();
        Thread a = new Thread(() -> map.merge(12, 60, Integer::sum));
        Thread b = new Thread(() -> map.merge(12, 40, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("order 12 total " + map.get(12));
    }
}
```

**Expected output**

```output
order 12 total 100
```

### 3.2 Keep the function simple

:::steps
title: Keep the function simple
subtitle: Like Flipkart and Keep the function simple
nodes: In | Sum | Out
captions: 60 and 40 | add | 100
pill: ok | focus
step: 1. In | Put order 12 and amount 100 on the node In. The function should only turn two numbers into a new number. It should not call a database. | focus: 0
step: 2. Sum | Move to Sum and run the sample. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function. | focus: 1
step: 3. Out | On the last node Out, check the boundary. A long function holds the key lock for too long and the map gets slow. | focus: 2
:::

Learn the rule by executing it once. The function should only turn two numbers into a new number. It should not call a database. The execution is small on purpose: order 12, amount 100. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function. After that execution, Keep the function simple is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A long function holds the key lock for too long and the map gets slow. If you describe only the green case, a reviewer will ask what Keep the function simple does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Check then act

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Check then act
subtitle: Like Flipkart showing contains then put on order 12
nodes: Check | Other | Act
captions: missing | inserts | your put
pill: ok | focus
step: 1. Check | Put order 12 and amount 100 on the node Check. The gap exists because containsKey and put are separate atomic calls. | focus: 0
step: 2. Other | Move to Other and run the sample. Amount 100 for order 12 can arrive from another thread inside that gap. | focus: 1
step: 3. Act | On the last node Act, check the boundary. Both calls can be on a concurrent map and the pair is still not atomic. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. For order 12 and amount 100, containsKey can be false, another thread can insert 100, and your put can erase it. On the right write the name Check then act. Check then act means look first and write later. Another thread slips in between the two calls. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. putIfAbsent or merge close that gap. Two separate calls do not. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Check then act. Keep the name Check then act tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 The gap in the middle

:::steps
title: The gap in the middle
subtitle: Like Flipkart and The gap in the middle
nodes: Check | Other | Act
captions: missing | inserts | your put
pill: ok | focus
step: 1. Check | Put order 12 and amount 100 on the node Check. The gap exists because containsKey and put are separate atomic calls. | focus: 0
step: 2. Other | Move to Other and run the sample. Amount 100 for order 12 can arrive from another thread inside that gap. | focus: 1
step: 3. Act | On the last node Act, check the boundary. Both calls can be on a concurrent map and the pair is still not atomic. | focus: 2
:::

Separate the word from the effect. The word is The gap in the middle. The effect on the sample is next. The gap exists because containsKey and put are separate atomic calls. Amount 100 for order 12 can arrive from another thread inside that gap. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Both calls can be on a concurrent map and the pair is still not atomic. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The gap in the middle must handle.

### 4.2 Use one method

:::steps
title: Use one method
subtitle: Like Flipkart and Use one method
nodes: Gap | putIfAbsent | Safe
captions: two calls | one call | no gap
pill: ok | focus
step: 1. Gap | Put order 12 and amount 100 on the node Gap. One method removes that race because the check and the write are one operation. | focus: 0
step: 2. putIfAbsent | Move to putIfAbsent and run the sample. Insert amount 100 for order 12 only when the key is absent, using putIfAbsent. | focus: 1
step: 3. Safe | On the last node Safe, check the boundary. Replacing a manual if with one method is the real benefit of a concurrent collection. | focus: 2
:::

Hold the helper story to one order. One method removes that race because the check and the write are one operation. Do the arithmetic or the status check out loud. Insert amount 100 for order 12 only when the key is absent, using putIfAbsent. That concrete line is the whole point of studying Use one method with amount 100.

Before you close the page, say the break without looking. Replacing a manual if with one method is the real benefit of a concurrent collection. Then say the success sample again: order 12, amount 100, under the name Use one method. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: HashMap resize and link updates were written for one thread. | HashMap resize and link updates were written for one thread.
line: The bug stays quiet A test passes once and production data is. | The bug stays quiet. A test passes once and production data is wrong.
line: Distinct keys do not replace each other's entries. | Distinct keys do not replace each other's entries.
line: put on the same key replaces It does not add. | put on the same key replaces. It does not add.
line: The combine step of merge is atomic for that key. | The combine step of merge is atomic for that key.
line: The function should only turn two numbers into a new number It. | The function should only turn two numbers into a new number. It should not call a database.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Why HashMap is unsafe.** Two puts at once means this in plain words. HashMap resize and link updates were written for one thread. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. If you cannot recompute that by hand, the definition is still foggy.
- **2. ConcurrentHashMap put.** Read this as a bug you want to prevent. Distinct keys do not replace each other's entries. The safe walk uses order 12 and amount 100. Order 12 with amount 100 and the other value 40 both remain in the map. That is Distinct keys with the numbers still visible, not a definition floating alone.
- **3. merge.** A reviewer asks what An atomic add changes for a single request. The combine step of merge is atomic for that key. You answer with the sample, not with a diagram full of arrows. On order 12, 60 plus 40 become total 100, no matter which one runs first. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Check then act.** Separate the word from the effect. The word is The gap in the middle. The effect on the sample is next. The gap exists because containsKey and put are separate atomic calls. Amount 100 for order 12 can arrive from another thread inside that gap. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Two puts at once using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: HashMap resize and link updates were written for one thread. Sample: Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee.

1. Write the inputs: order id 12 and amount 100. The node Put holds that sample.
2. Apply the rule: HashMap resize and link updates were written for one thread.
3. Compute the sample result: Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee.
4. After that, write the boundary: SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map.

**Edges:** Boundary: SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run A crash is not required. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The bug stays quiet. A test passes once and production data is wrong. Sample: Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race.

1. Write the inputs: order id 12 and amount 100. The node Bug holds that sample.
2. Apply the rule: The bug stays quiet. A test passes once and production data is wrong.
3. Compute the sample result: Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race.
4. After that, write the boundary: So do not choose HashMap for a shared map when there is more than one writer.

**Edges:** Boundary: So do not choose HashMap for a shared map when there is more than one writer. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Distinct keys change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Distinct keys do not replace each other's entries. Sample: Order 12 with amount 100 and the other value 40 both remain in the map.

1. Write the inputs: order id 12 and amount 100. The node 12 holds that sample.
2. Apply the rule: Distinct keys do not replace each other's entries.
3. Compute the sample result: Order 12 with amount 100 and the other value 40 both remain in the map.
4. After that, write the boundary: A null key is not allowed in ConcurrentHashMap. HashMap allows one null key.

**Edges:** Boundary: A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk The last put on one key by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: put on the same key replaces. It does not add. Sample: If you write 100 and then 80 on order 12, 80 remains, not 180.

1. Write the inputs: order id 12 and amount 100. The node Put holds that sample.
2. Apply the rule: put on the same key replaces. It does not add.
3. Compute the sample result: If you write 100 and then 80 on order 12, 80 remains, not 180.
4. After that, write the boundary: If you need a total, do not use put. Use merge or compute.

**Edges:** Boundary: If you need a total, do not use put. Use merge or compute. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of An atomic add, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The combine step of merge is atomic for that key. Sample: On order 12, 60 plus 40 become total 100, no matter which one runs first.

1. Write the inputs: order id 12 and amount 100. The node 60 holds that sample.
2. Apply the rule: The combine step of merge is atomic for that key.
3. Compute the sample result: On order 12, 60 plus 40 become total 100, no matter which one runs first.
4. After that, write the boundary: Learn how the first value is stored directly and the function runs when a value is already there.

**Edges:** Boundary: Learn how the first value is stored directly and the function runs when a value is already there. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Keep the function simple to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The function should only turn two numbers into a new number. It should not call a database. Sample: The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function.

1. Write the inputs: order id 12 and amount 100. The node In holds that sample.
2. Apply the rule: The function should only turn two numbers into a new number. It should not call a database.
3. Compute the sample result: The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function.
4. After that, write the boundary: A long function holds the key lock for too long and the map gets slow.

**Edges:** Boundary: A long function holds the key lock for too long and the map gets slow. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Concurrent collections. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Flipkart.

## Q&A

:::qa
What is Distinct keys, in one definition a fresher can repeat?
---
Distinct keys do not replace each other's entries. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 and the other value 40 both remain in the map. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run The last put on one key on order 12 with amount 100?
---
put on the same key replaces. It does not add. The sample for this answer is order 12 with amount 100. If you write 100 and then 80 on order 12, 80 remains, not 180. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you need a total, do not use put. Use merge or compute. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of An atomic add?
---
The combine step of merge is atomic for that key. The sample for this answer is order 12 with amount 100. On order 12, 60 plus 40 become total 100, no matter which one runs first. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Learn how the first value is stored directly and the function runs when a value is already there. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Keep the function simple?
---
The function should only turn two numbers into a new number. It should not call a database. The sample for this answer is order 12 with amount 100. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A long function holds the key lock for too long and the map gets slow. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Two puts at once?
---
HashMap resize and link updates were written for one thread. The sample for this answer is order 12 with amount 100. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for A crash is not required, and why those numbers?
---
The bug stays quiet. A test passes once and production data is wrong. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. So do not choose HashMap for a shared map when there is more than one writer. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

