---
title: "Virtual threads and CompletableFuture"
slug: virtual-threads-and-futures
section: java-concurrency
description: "Learn virtual threads and CompletableFuture by tracing order 12 and amount 100, where join is still required and a future result is certain only when it is complete."
tags: [virtual-threads, completablefuture, join]
---

## Introduction

Virtual threads and CompletableFuture is a rule you should be able to say out loud in a backend interview. A virtual thread is a lightweight thread from Java 21 that runs on a carrier platform thread. A CompletableFuture is a result that can become ready later, with more work attached to it. A picture that helps: a small token records the work at the counter, but you do not read the receipt until the token is complete. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Platform and virtual, Join is still required, CompletableFuture, and CPU work and IO. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: without join, main can print before amount 100 is written. Thousands of virtual threads do not help CPU heavy work. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Platform and virtual

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Platform and virtual
subtitle: Like Netflix showing order 12 on a virtual worker
nodes: OS | Stack | Cost
captions: platform | big | limited
pill: ok | focus
step: 1. OS | Put order 12 and amount 100 on the node OS. A platform thread has its own OS identity. Creating a great many of them is expensive. | focus: 0
step: 2. Stack | Move to Stack and run the sample. Creating a thousand platform threads for order 12 and amount 100 does not help. | focus: 1
step: 3. Cost | On the last node Cost, check the boundary. Keep the pool size near the CPU count when the work is calculation. | focus: 2
:::

Learn the rule by executing it once. A platform thread is an OS thread. A virtual thread is a lightweight thread scheduled on top of it. The execution is small on purpose: order 12, amount 100. Amount 100 for order 12 is written on a virtual thread and printed after join. After that execution, Platform and virtual is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A blocking call is cheap on a virtual thread. For a long CPU calculation a small platform pool stays better. If you describe only the green case, a reviewer will ask what Platform and virtual does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 An OS thread

:::steps
title: An OS thread
subtitle: Like Netflix and An OS thread
nodes: OS | Stack | Cost
captions: platform | big | limited
pill: ok | focus
step: 1. OS | Put order 12 and amount 100 on the node OS. A platform thread has its own OS identity. Creating a great many of them is expensive. | focus: 0
step: 2. Stack | Move to Stack and run the sample. Creating a thousand platform threads for order 12 and amount 100 does not help. | focus: 1
step: 3. Cost | On the last node Cost, check the boundary. Keep the pool size near the CPU count when the work is calculation. | focus: 2
:::

An OS thread means this in plain words. A platform thread has its own OS identity. Creating a great many of them is expensive. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Creating a thousand platform threads for order 12 and amount 100 does not help. If you cannot recompute that by hand, the definition is still foggy.

The boundary for An OS thread is the case people skip. Keep the pool size near the CPU count when the work is calculation. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name An OS thread tied to order 12 and amount 100 so the revision stays concrete.

### 1.2 A lightweight thread

:::steps
title: A lightweight thread
subtitle: Like Netflix and A lightweight thread
nodes: Virtual | Carrier | Block
captions: many ok | few OS | park
pill: ok | focus
step: 1. Virtual | Put order 12 and amount 100 on the node Virtual. When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. | focus: 0
step: 2. Carrier | Move to Carrier and run the sample. The virtual thread that writes amount 100 for order 12 gives the number to main only after join. | focus: 1
step: 3. Block | On the last node Block, check the boundary. A long block inside synchronized can pin the carrier. Keep the lock short. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The virtual thread that writes amount 100 for order 12 gives the number to main only after join. Call this part A lightweight thread. When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A long block inside synchronized can pin the carrier. Keep the lock short. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A lightweight thread unfinished if you skip that line.

This program shows A lightweight thread with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java VirtualAmount.java run
public class VirtualAmount {
    public static void main(String[] args) throws Exception {
        // A virtual thread still needs join, or main could print before the write.
        int[] amount = {0};
        Thread worker = Thread.ofVirtual().start(() -> amount[0] = 100);
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

## 2. Join is still required

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Join is still required
subtitle: Like Netflix showing join still used for order 12 on a virtual thread
nodes: Start | Race | Join
captions: returns | maybe 0 | then 100
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. The contract of start is the same on a virtual thread: the work is scheduled, not finished. | focus: 0
step: 2. Race | Move to Race and run the sample. Read amount 100 for order 12 after join. | focus: 1
step: 3. Join | On the last node Join, check the boundary. Do not order a virtual thread with sleep either. That becomes a flaky test. | focus: 2
:::

Hold the helper story to one order. Being virtual does not remove the need for join. start still returns immediately. Do the arithmetic or the status check out loud. Without join, order 12 can print 0 before amount 100 is stored. That concrete line is the whole point of studying Join is still required with amount 100.

Before you close the page, say the break without looking. Do not assume a daemon style ending. Write join when you need the result. Then say the success sample again: order 12, amount 100, under the name Join is still required. If either sentence is missing, the revision is not done.

### 2.1 start is still early

:::steps
title: start is still early
subtitle: Like Netflix and start is still early
nodes: Start | Race | Join
captions: returns | maybe 0 | then 100
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. The contract of start is the same on a virtual thread: the work is scheduled, not finished. | focus: 0
step: 2. Race | Move to Race and run the sample. Read amount 100 for order 12 after join. | focus: 1
step: 3. Join | On the last node Join, check the boundary. Do not order a virtual thread with sleep either. That becomes a flaky test. | focus: 2
:::

Read this as a bug you want to prevent. The contract of start is the same on a virtual thread: the work is scheduled, not finished. The safe walk uses order 12 and amount 100. Read amount 100 for order 12 after join. That is start is still early with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Do not order a virtual thread with sleep either. That becomes a flaky test. Keep amount 100 as the good input for start is still early, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Print after the result

:::steps
title: Print after the result
subtitle: Like Netflix and Print after the result
nodes: Write | Join | Print
captions: 100 | done | line
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. Put the print after the side effect. Let the writer finish first. | focus: 0
step: 2. Join | Move to Join and run the sample. The line for order 12 is stable at amount 100 only after join has returned. | focus: 1
step: 3. Print | On the last node Print, check the boundary. If you have a future, you can use its join or get instead of thread join. Both are waits. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The line for order 12 is stable at amount 100 only after join has returned. On the right write the name Print after the result. Put the print after the side effect. Let the writer finish first. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you have a future, you can use its join or get instead of thread join. Both are waits. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Print after the result.

## 3. CompletableFuture

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: CompletableFuture
subtitle: Like Netflix showing a future for order 12 that is already done
nodes: Done | Join | Value
captions: no wait | returns | 100
pill: ok | focus
step: 1. Done | Put order 12 and amount 100 on the node Done. In a completedFuture the result is already there. join does not block. | focus: 0
step: 2. Join | Move to Join and run the sample. Amount 100 for order 12 is available at once because the future is complete. | focus: 1
step: 3. Value | On the last node Value, check the boundary. join on an empty future can wait forever. Do not forget to complete it or to set a timeout. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. On id 12, thenApply returns amount 100. Call this part CompletableFuture. CompletableFuture is a box for a result. completedFuture is already full. thenApply attaches the next calculation. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. supplyAsync uses the common pool. Shutting that pool down is a separate topic, so this demo uses an already completed future. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave CompletableFuture unfinished if you skip that line.

### 3.1 Already complete

:::steps
title: Already complete
subtitle: Like Netflix and Already complete
nodes: Done | Join | Value
captions: no wait | returns | 100
pill: ok | focus
step: 1. Done | Put order 12 and amount 100 on the node Done. In a completedFuture the result is already there. join does not block. | focus: 0
step: 2. Join | Move to Join and run the sample. Amount 100 for order 12 is available at once because the future is complete. | focus: 1
step: 3. Value | On the last node Value, check the boundary. join on an empty future can wait forever. Do not forget to complete it or to set a timeout. | focus: 2
:::

A reviewer asks what Already complete changes for a single request. In a completedFuture the result is already there. join does not block. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 is available at once because the future is complete. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Already complete. Then apply this break: join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Both checks belong in the spoken answer.

### 3.2 thenApply

:::steps
title: thenApply
subtitle: Like Netflix and thenApply
nodes: Id | Apply | Amount
captions: 12 | check | 100
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. thenApply takes the previous result and builds a new result. It returns a new future. | focus: 0
step: 2. Apply | Move to Apply and run the sample. When the id is 12, amount 100 comes back, otherwise 0. | focus: 1
step: 3. Amount | On the last node Amount, check the boundary. An exception inside thenApply completes the future exceptionally. join will throw it. | focus: 2
:::

Learn the rule by executing it once. thenApply takes the previous result and builds a new result. It returns a new future. The execution is small on purpose: order 12, amount 100. When the id is 12, amount 100 comes back, otherwise 0. After that execution, thenApply is a thing you did, not a heading you memorised.

The failure mode is part of the feature. An exception inside thenApply completes the future exceptionally. join will throw it. If you describe only the green case, a reviewer will ask what thenApply does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows thenApply with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CompletedAmount.java run
public class CompletedAmount {
    public static void main(String[] args) {
        // completedFuture is already done. thenApply reads id 12 and returns 100.
        java.util.concurrent.CompletableFuture<Integer> future =
            java.util.concurrent.CompletableFuture.completedFuture(12)
                .thenApply(id -> id == 12 ? 100 : 0);
        System.out.println("order 12 amount " + future.join());
    }
}
```

**Expected output**

```output
order 12 amount 100
```

## 4. CPU work and IO

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: CPU work and IO
subtitle: Like Netflix showing virtual for blocking around order 12, a pool for CPU
nodes: Block | Park | Carrier
captions: wait db | cheap | reused
pill: ok | focus
step: 1. Block | Put order 12 and amount 100 on the node Block. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call. | focus: 0
step: 2. Park | Move to Park and run the sample. A remote call for order 12 and amount 100 can wait on a virtual thread. | focus: 1
step: 3. Carrier | On the last node Carrier, check the boundary. Still set a timeout. A virtual thread does not fix an infinite wait. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The small math for order 12 and amount 100 is enough on one thread. A thousand virtual threads do not make it faster. On the right write the name CPU work and IO. A virtual thread is a good fit for IO wait because the carrier can do other work. On CPU work a virtual thread is not magic. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Putting blocking tasks on the common pool fills platform threads. Think of a separate pool or virtual threads. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain CPU work and IO.

### 4.1 Virtual for IO

:::steps
title: Virtual for IO
subtitle: Like Netflix and Virtual for IO
nodes: Block | Park | Carrier
captions: wait db | cheap | reused
pill: ok | focus
step: 1. Block | Put order 12 and amount 100 on the node Block. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call. | focus: 0
step: 2. Park | Move to Park and run the sample. A remote call for order 12 and amount 100 can wait on a virtual thread. | focus: 1
step: 3. Carrier | On the last node Carrier, check the boundary. Still set a timeout. A virtual thread does not fix an infinite wait. | focus: 2
:::

Separate the word from the effect. The word is Virtual for IO. The effect on the sample is next. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call. A remote call for order 12 and amount 100 can wait on a virtual thread. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Still set a timeout. A virtual thread does not fix an infinite wait. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Virtual for IO must handle.

### 4.2 A small pool for CPU

:::steps
title: A small pool for CPU
subtitle: Like Netflix and A small pool for CPU
nodes: Cores | Pool | Limit
captions: few | fixed | no thousands
pill: ok | focus
step: 1. Cores | Put order 12 and amount 100 on the node Cores. CPU work does not get faster with more threads than cores. Context switches grow. | focus: 0
step: 2. Pool | Move to Pool and run the sample. Keep the loop for order 12 and amount 100 on a small pool, not on a thousand virtual threads. | focus: 1
step: 3. Limit | On the last node Limit, check the boundary. If you mix them, the IO benefit gets lost in a CPU queue. | focus: 2
:::

Hold the helper story to one order. CPU work does not get faster with more threads than cores. Context switches grow. Do the arithmetic or the status check out loud. Keep the loop for order 12 and amount 100 on a small pool, not on a thousand virtual threads. That concrete line is the whole point of studying A small pool for CPU with amount 100.

Before you close the page, say the break without looking. If you mix them, the IO benefit gets lost in a CPU queue. Then say the success sample again: order 12, amount 100, under the name A small pool for CPU. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A platform thread has its own OS identity Creating a great many. | A platform thread has its own OS identity. Creating a great many of them is expensive.
line: When a virtual thread blocks, it can leave the carrier so another. | When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it.
line: The contract of start is the same on a virtual thread: the. | The contract of start is the same on a virtual thread: the work is scheduled, not finished.
line: Put the print after the side effect Let the writer finish first. | Put the print after the side effect. Let the writer finish first.
line: In a completedFuture the result is already there join does not block. | In a completedFuture the result is already there. join does not block.
line: thenApply takes the previous result and builds a new result It returns. | thenApply takes the previous result and builds a new result. It returns a new future.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Platform and virtual.** An OS thread means this in plain words. A platform thread has its own OS identity. Creating a great many of them is expensive. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Creating a thousand platform threads for order 12 and amount 100 does not help. If you cannot recompute that by hand, the definition is still foggy.
- **2. Join is still required.** Read this as a bug you want to prevent. The contract of start is the same on a virtual thread: the work is scheduled, not finished. The safe walk uses order 12 and amount 100. Read amount 100 for order 12 after join. That is start is still early with the numbers still visible, not a definition floating alone.
- **3. CompletableFuture.** A reviewer asks what Already complete changes for a single request. In a completedFuture the result is already there. join does not block. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 is available at once because the future is complete. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. CPU work and IO.** Separate the word from the effect. The word is Virtual for IO. The effect on the sample is next. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call. A remote call for order 12 and amount 100 can wait on a virtual thread. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain An OS thread using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A platform thread has its own OS identity. Creating a great many of them is expensive. Sample: Creating a thousand platform threads for order 12 and amount 100 does not help.

1. Write the inputs: order id 12 and amount 100. The node OS holds that sample.
2. Apply the rule: A platform thread has its own OS identity. Creating a great many of them is expensive.
3. Compute the sample result: Creating a thousand platform threads for order 12 and amount 100 does not help.
4. After that, write the boundary: Keep the pool size near the CPU count when the work is calculation.

**Edges:** Boundary: Keep the pool size near the CPU count when the work is calculation. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run A lightweight thread. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. Sample: The virtual thread that writes amount 100 for order 12 gives the number to main only after join.

1. Write the inputs: order id 12 and amount 100. The node Virtual holds that sample.
2. Apply the rule: When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it.
3. Compute the sample result: The virtual thread that writes amount 100 for order 12 gives the number to main only after join.
4. After that, write the boundary: A long block inside synchronized can pin the carrier. Keep the lock short.

**Edges:** Boundary: A long block inside synchronized can pin the carrier. Keep the lock short. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does start is still early change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The contract of start is the same on a virtual thread: the work is scheduled, not finished. Sample: Read amount 100 for order 12 after join.

1. Write the inputs: order id 12 and amount 100. The node Start holds that sample.
2. Apply the rule: The contract of start is the same on a virtual thread: the work is scheduled, not finished.
3. Compute the sample result: Read amount 100 for order 12 after join.
4. After that, write the boundary: Do not order a virtual thread with sleep either. That becomes a flaky test.

**Edges:** Boundary: Do not order a virtual thread with sleep either. That becomes a flaky test. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Print after the result by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Put the print after the side effect. Let the writer finish first. Sample: The line for order 12 is stable at amount 100 only after join has returned.

1. Write the inputs: order id 12 and amount 100. The node Write holds that sample.
2. Apply the rule: Put the print after the side effect. Let the writer finish first.
3. Compute the sample result: The line for order 12 is stable at amount 100 only after join has returned.
4. After that, write the boundary: If you have a future, you can use its join or get instead of thread join. Both are waits.

**Edges:** Boundary: If you have a future, you can use its join or get instead of thread join. Both are waits. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Already complete, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: In a completedFuture the result is already there. join does not block. Sample: Amount 100 for order 12 is available at once because the future is complete.

1. Write the inputs: order id 12 and amount 100. The node Done holds that sample.
2. Apply the rule: In a completedFuture the result is already there. join does not block.
3. Compute the sample result: Amount 100 for order 12 is available at once because the future is complete.
4. After that, write the boundary: join on an empty future can wait forever. Do not forget to complete it or to set a timeout.

**Edges:** Boundary: join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach thenApply to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: thenApply takes the previous result and builds a new result. It returns a new future. Sample: When the id is 12, amount 100 comes back, otherwise 0.

1. Write the inputs: order id 12 and amount 100. The node Id holds that sample.
2. Apply the rule: thenApply takes the previous result and builds a new result. It returns a new future.
3. Compute the sample result: When the id is 12, amount 100 comes back, otherwise 0.
4. After that, write the boundary: An exception inside thenApply completes the future exceptionally. join will throw it.

**Edges:** Boundary: An exception inside thenApply completes the future exceptionally. join will throw it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Virtual threads and CompletableFuture. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Netflix.

## Q&A

:::qa
What is start is still early, in one definition a fresher can repeat?
---
The contract of start is the same on a virtual thread: the work is scheduled, not finished. The sample for this answer is order 12 with amount 100. Read amount 100 for order 12 after join. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not order a virtual thread with sleep either. That becomes a flaky test. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Print after the result on order 12 with amount 100?
---
Put the print after the side effect. Let the writer finish first. The sample for this answer is order 12 with amount 100. The line for order 12 is stable at amount 100 only after join has returned. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you have a future, you can use its join or get instead of thread join. Both are waits. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Already complete?
---
In a completedFuture the result is already there. join does not block. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is available at once because the future is complete. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for thenApply?
---
thenApply takes the previous result and builds a new result. It returns a new future. The sample for this answer is order 12 with amount 100. When the id is 12, amount 100 comes back, otherwise 0. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An exception inside thenApply completes the future exceptionally. join will throw it. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining An OS thread?
---
A platform thread has its own OS identity. Creating a great many of them is expensive. The sample for this answer is order 12 with amount 100. Creating a thousand platform threads for order 12 and amount 100 does not help. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Keep the pool size near the CPU count when the work is calculation. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for A lightweight thread, and why those numbers?
---
When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. The sample for this answer is order 12 with amount 100. The virtual thread that writes amount 100 for order 12 gives the number to main only after join. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A long block inside synchronized can pin the carrier. Keep the lock short. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

