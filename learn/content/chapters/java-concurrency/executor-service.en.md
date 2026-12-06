---
title: ExecutorService
slug: executor-service
section: java-concurrency
description: "Learn ExecutorService by tracing order 12 and amount 100, where a pool reuses a worker and shutdown lets the process stop."
tags: [executor, future, shutdown]
---

## Introduction

ExecutorService is a rule you should be able to say out loud in a backend interview. ExecutorService is a queue of tasks plus a pool of workers. You do not construct a new Thread for every job. A picture that helps: two cooks are already in the kitchen. A new cook is not hired for every parcel. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Pool versus a new thread, submit and Future, shutdown, and One worker keeps order. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if you forget shutdown, the worker stays a user thread and the program does not end after the print. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Pool versus a new thread

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Pool versus a new thread
subtitle: Like Amazon showing order 12 taking the amount from a pool
nodes: Task | Worker | Again
captions: submit | runs | stays alive
pill: ok | focus
step: 1. Task | Put order 12 and amount 100 on the node Task. Reuse means the thread does not die. It waits for the next task. | focus: 0
step: 2. Worker | Move to Worker and run the sample. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. | focus: 1
step: 3. Again | On the last node Again, check the boundary. Writing new Thread on every request is not a pool. It is the expensive path again. | focus: 2
:::

Learn the rule by executing it once. A new thread for every task is expensive. A pool keeps the thread alive after the work. The execution is small on purpose: order 12, amount 100. The task for order 12 returns amount 100, and one worker runs it. After that execution, Pool versus a new thread is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If you leave the pool size unlimited, you are back to too many threads. If you describe only the green case, a reviewer will ask what Pool versus a new thread does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Reuse the worker

:::steps
title: Reuse the worker
subtitle: Like Amazon and Reuse the worker
nodes: Task | Worker | Again
captions: submit | runs | stays alive
pill: ok | focus
step: 1. Task | Put order 12 and amount 100 on the node Task. Reuse means the thread does not die. It waits for the next task. | focus: 0
step: 2. Worker | Move to Worker and run the sample. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. | focus: 1
step: 3. Again | On the last node Again, check the boundary. Writing new Thread on every request is not a pool. It is the expensive path again. | focus: 2
:::

Reuse the worker means this in plain words. Reuse means the thread does not die. It waits for the next task. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Reuse the worker is the case people skip. Writing new Thread on every request is not a pool. It is the expensive path again. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 The queue

:::steps
title: The queue
subtitle: Like Amazon and The queue
nodes: Submit | Queue | Worker
captions: task in | waits | picks it
pill: ok | focus
step: 1. Submit | Put order 12 and amount 100 on the node Submit. The queue matters when every worker is busy. The task stands in line. | focus: 0
step: 2. Queue | Move to Queue and run the sample. Order 12 with amount 100 can run at once on a single worker because the queue is empty. | focus: 1
step: 3. Worker | On the last node Worker, check the boundary. An unbounded queue can eat memory. Choose a reject policy on purpose. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 with amount 100 can run at once on a single worker because the queue is empty. Call this part The queue. The queue matters when every worker is busy. The task stands in line. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. An unbounded queue can eat memory. Choose a reject policy on purpose. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The queue unfinished if you skip that line.

## 2. submit and Future

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: submit and Future
subtitle: Like Amazon showing the result for order 12 arriving through a Future
nodes: Submit | Future | Later
captions: now | handle | get
pill: ok | focus
step: 1. Submit | Put order 12 and amount 100 on the node Submit. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. | focus: 0
step: 2. Future | Move to Future and run the sample. Amount 100 for order 12 arrives on the receipt when the task returns. | focus: 1
step: 3. Later | On the last node Later, check the boundary. If you ignore the Future, an exception inside the task is lost. | focus: 2
:::

Hold the helper story to one order. submit returns a Future immediately. get waits on that Future and brings the result. Do the arithmetic or the status check out loud. The task for order 12 returns 100, and get returns that same 100. That concrete line is the whole point of studying submit and Future with amount 100.

Before you close the page, say the break without looking. get without a timeout can wait forever if the task gets stuck. Then say the success sample again: order 12, amount 100, under the name submit and Future. If either sentence is missing, the revision is not done. Keep the name submit and Future tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 The receipt

:::steps
title: The receipt
subtitle: Like Amazon and The receipt
nodes: Submit | Future | Later
captions: now | handle | get
pill: ok | focus
step: 1. Submit | Put order 12 and amount 100 on the node Submit. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. | focus: 0
step: 2. Future | Move to Future and run the sample. Amount 100 for order 12 arrives on the receipt when the task returns. | focus: 1
step: 3. Later | On the last node Later, check the boundary. If you ignore the Future, an exception inside the task is lost. | focus: 2
:::

Read this as a bug you want to prevent. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. The safe walk uses order 12 and amount 100. Amount 100 for order 12 arrives on the receipt when the task returns. That is The receipt with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. If you ignore the Future, an exception inside the task is lost. Keep amount 100 as the good input for The receipt, then show the input that must not follow the same branch. That pair is the answer. Keep the name The receipt tied to order 12 and amount 100 so the revision stays concrete.

This program shows The receipt with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java SingleWorker.java run
public class SingleWorker {
    public static void main(String[] args) throws Exception {
        // One worker runs the task. get waits, then shutdown lets the process end.
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> 100);
        int amount = future.get();
        pool.shutdown();
        System.out.println("order 12 amount " + amount);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 2.2 get, then move on

:::steps
title: get, then move on
subtitle: Like Amazon and get, then move on
nodes: Get | 100 | Next
captions: wait | value | continue
pill: ok | focus
step: 1. Get | Put order 12 and amount 100 on the node Get. get does not go to the next line until the result arrives or an exception does. | focus: 0
step: 2. 100 | Move to 100 and run the sample. Amount 100 for order 12 comes from get, and then it is printed. | focus: 1
step: 3. Next | On the last node Next, check the boundary. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Amount 100 for order 12 comes from get, and then it is printed. On the right write the name get, then move on. get does not go to the next line until the result arrives or an exception does. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain get, then move on.

## 3. shutdown

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: shutdown
subtitle: Like Amazon showing the pool stopping after order 12
nodes: Running | Shutdown | Reject
captions: finish | close door | new fails
pill: ok | focus
step: 1. Running | Put order 12 and amount 100 on the node Running. After shutdown, submit can throw RejectedExecutionException. | focus: 0
step: 2. Shutdown | Move to Shutdown and run the sample. Take the result for order 12 and amount 100 first, then close the door. | focus: 1
step: 3. Reject | On the last node Reject, check the boundary. shutdown in the middle of business code is the wrong place. It belongs to lifecycle. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. After get returns amount 100 for order 12, shutdown runs and the program can stop. Call this part shutdown. shutdown stops accepting new tasks. It lets the tasks already inside finish. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. shutdownNow interrupts. Use it when you mean to abandon work, not after you still need the result. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave shutdown unfinished if you skip that line.

### 3.1 No new tasks

:::steps
title: No new tasks
subtitle: Like Amazon and No new tasks
nodes: Running | Shutdown | Reject
captions: finish | close door | new fails
pill: ok | focus
step: 1. Running | Put order 12 and amount 100 on the node Running. After shutdown, submit can throw RejectedExecutionException. | focus: 0
step: 2. Shutdown | Move to Shutdown and run the sample. Take the result for order 12 and amount 100 first, then close the door. | focus: 1
step: 3. Reject | On the last node Reject, check the boundary. shutdown in the middle of business code is the wrong place. It belongs to lifecycle. | focus: 2
:::

A reviewer asks what No new tasks changes for a single request. After shutdown, submit can throw RejectedExecutionException. You answer with the sample, not with a diagram full of arrows. Take the result for order 12 and amount 100 first, then close the door. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of No new tasks. Then apply this break: shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Both checks belong in the spoken answer. Keep the name No new tasks tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Let the process stop

:::steps
title: Let the process stop
subtitle: Like Amazon and Let the process stop
nodes: Worker | User | End
captions: non daemon | keeps jvm | shutdown
pill: ok | focus
step: 1. Worker | Put order 12 and amount 100 on the node Worker. Pool threads are user threads. They keep the JVM alive. | focus: 0
step: 2. User | Move to User and run the sample. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return. | focus: 1
step: 3. End | On the last node End, check the boundary. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. | focus: 2
:::

Learn the rule by executing it once. Pool threads are user threads. They keep the JVM alive. The execution is small on purpose: order 12, amount 100. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return. After that execution, Let the process stop is a thing you did, not a heading you memorised.

The failure mode is part of the feature. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. If you describe only the green case, a reviewer will ask what Let the process stop does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. One worker keeps order

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: One worker keeps order
subtitle: Like Amazon showing adds for order 12 on one worker
nodes: First | Second | Same
captions: 60 | 40 | one worker
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. One worker empties the queue in order. The second task does not enter in the middle of the first. | focus: 0
step: 2. Second | Move to Second and run the sample. One task for order 12 adds 60 then 40 and returns total 100. | focus: 1
step: 3. Same | On the last node Same, check the boundary. Two separate tasks on two workers can run 40 first. On a single worker they cannot. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If 60 and 40 are added inside one task, the total for order 12 is a fixed 100. On the right write the name One worker keeps order. A single thread executor runs tasks in submit order because there is one worker. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Two workers do not promise order. You still need a lock or an atomic there. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain One worker keeps order.

### 4.1 Submit order

:::steps
title: Submit order
subtitle: Like Amazon and Submit order
nodes: First | Second | Same
captions: 60 | 40 | one worker
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. One worker empties the queue in order. The second task does not enter in the middle of the first. | focus: 0
step: 2. Second | Move to Second and run the sample. One task for order 12 adds 60 then 40 and returns total 100. | focus: 1
step: 3. Same | On the last node Same, check the boundary. Two separate tasks on two workers can run 40 first. On a single worker they cannot. | focus: 2
:::

Separate the word from the effect. The word is Submit order. The effect on the sample is next. One worker empties the queue in order. The second task does not enter in the middle of the first. One task for order 12 adds 60 then 40 and returns total 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Two separate tasks on two workers can run 40 first. On a single worker they cannot. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Submit order must handle.

This program shows Submit order with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java SubmitOrder.java run
public class SubmitOrder {
    public static void main(String[] args) throws Exception {
        // A single worker runs the two adds in submit order, so the result is 100.
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> {
            int total = 0;
            total += 60;
            total += 40;
            return total;
        });
        int total = future.get();
        pool.shutdown();
        System.out.println("total " + total + " order 12");
    }
}
```

**Expected output**

```output
total 100 order 12
```

### 4.2 Two workers are different

:::steps
title: Two workers are different
subtitle: Like Amazon and Two workers are different
nodes: Pool | Race | Need
captions: many | possible | lock
pill: ok | focus
step: 1. Pool | Put order 12 and amount 100 on the node Pool. As soon as there is more than one worker, submit order is not result order. | focus: 0
step: 2. Race | Move to Race and run the sample. If two workers update amount 100 for order 12, you need an atomic or a lock again. | focus: 1
step: 3. Need | On the last node Need, check the boundary. Do not treat a single thread executor as the cure for concurrency. It gives order, not scale. | focus: 2
:::

Hold the helper story to one order. As soon as there is more than one worker, submit order is not result order. Do the arithmetic or the status check out loud. If two workers update amount 100 for order 12, you need an atomic or a lock again. That concrete line is the whole point of studying Two workers are different with amount 100.

Before you close the page, say the break without looking. Do not treat a single thread executor as the cure for concurrency. It gives order, not scale. Then say the success sample again: order 12, amount 100, under the name Two workers are different. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Reuse means the thread does not die It waits for the next. | Reuse means the thread does not die. It waits for the next task.
line: The queue matters when every worker is busy The task stands in. | The queue matters when every worker is busy. The task stands in line.
line: A Future is a receipt Whether the work is running or queued,. | A Future is a receipt. Whether the work is running or queued, the receipt is in your hand.
line: get does not go to the next line until the result arrives. | get does not go to the next line until the result arrives or an exception does.
line: After shutdown, submit can throw RejectedExecutionException. | After shutdown, submit can throw RejectedExecutionException.
line: Pool threads are user threads They keep the JVM alive. | Pool threads are user threads. They keep the JVM alive.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Pool versus a new thread.** Reuse the worker means this in plain words. Reuse means the thread does not die. It waits for the next task. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. If you cannot recompute that by hand, the definition is still foggy.
- **2. submit and Future.** Read this as a bug you want to prevent. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. The safe walk uses order 12 and amount 100. Amount 100 for order 12 arrives on the receipt when the task returns. That is The receipt with the numbers still visible, not a definition floating alone.
- **3. shutdown.** A reviewer asks what No new tasks changes for a single request. After shutdown, submit can throw RejectedExecutionException. You answer with the sample, not with a diagram full of arrows. Take the result for order 12 and amount 100 first, then close the door. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. One worker keeps order.** Separate the word from the effect. The word is Submit order. The effect on the sample is next. One worker empties the queue in order. The second task does not enter in the middle of the first. One task for order 12 adds 60 then 40 and returns total 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Reuse the worker using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Reuse means the thread does not die. It waits for the next task. Sample: Order 12 with amount 100 runs on one worker, and that worker stays until shutdown.

1. Write the inputs: order id 12 and amount 100. The node Task holds that sample.
2. Apply the rule: Reuse means the thread does not die. It waits for the next task.
3. Compute the sample result: Order 12 with amount 100 runs on one worker, and that worker stays until shutdown.
4. After that, write the boundary: Writing new Thread on every request is not a pool. It is the expensive path again.

**Edges:** Boundary: Writing new Thread on every request is not a pool. It is the expensive path again. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run The queue. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The queue matters when every worker is busy. The task stands in line. Sample: Order 12 with amount 100 can run at once on a single worker because the queue is empty.

1. Write the inputs: order id 12 and amount 100. The node Submit holds that sample.
2. Apply the rule: The queue matters when every worker is busy. The task stands in line.
3. Compute the sample result: Order 12 with amount 100 can run at once on a single worker because the queue is empty.
4. After that, write the boundary: An unbounded queue can eat memory. Choose a reject policy on purpose.

**Edges:** Boundary: An unbounded queue can eat memory. Choose a reject policy on purpose. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does The receipt change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. Sample: Amount 100 for order 12 arrives on the receipt when the task returns.

1. Write the inputs: order id 12 and amount 100. The node Submit holds that sample.
2. Apply the rule: A Future is a receipt. Whether the work is running or queued, the receipt is in your hand.
3. Compute the sample result: Amount 100 for order 12 arrives on the receipt when the task returns.
4. After that, write the boundary: If you ignore the Future, an exception inside the task is lost.

**Edges:** Boundary: If you ignore the Future, an exception inside the task is lost. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk get, then move on by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: get does not go to the next line until the result arrives or an exception does. Sample: Amount 100 for order 12 comes from get, and then it is printed.

1. Write the inputs: order id 12 and amount 100. The node Get holds that sample.
2. Apply the rule: get does not go to the next line until the result arrives or an exception does.
3. Compute the sample result: Amount 100 for order 12 comes from get, and then it is printed.
4. After that, write the boundary: An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty.

**Edges:** Boundary: An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of No new tasks, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: After shutdown, submit can throw RejectedExecutionException. Sample: Take the result for order 12 and amount 100 first, then close the door.

1. Write the inputs: order id 12 and amount 100. The node Running holds that sample.
2. Apply the rule: After shutdown, submit can throw RejectedExecutionException.
3. Compute the sample result: Take the result for order 12 and amount 100 first, then close the door.
4. After that, write the boundary: shutdown in the middle of business code is the wrong place. It belongs to lifecycle.

**Edges:** Boundary: shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Let the process stop to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Pool threads are user threads. They keep the JVM alive. Sample: If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return.

1. Write the inputs: order id 12 and amount 100. The node Worker holds that sample.
2. Apply the rule: Pool threads are user threads. They keep the JVM alive.
3. Compute the sample result: If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return.
4. After that, write the boundary: shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown.

**Edges:** Boundary: shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on ExecutorService. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Amazon.

## Q&A

:::qa
What is The receipt, in one definition a fresher can repeat?
---
A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 arrives on the receipt when the task returns. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you ignore the Future, an exception inside the task is lost. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run get, then move on on order 12 with amount 100?
---
get does not go to the next line until the result arrives or an exception does. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 comes from get, and then it is printed. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of No new tasks?
---
After shutdown, submit can throw RejectedExecutionException. The sample for this answer is order 12 with amount 100. Take the result for order 12 and amount 100 first, then close the door. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Let the process stop?
---
Pool threads are user threads. They keep the JVM alive. The sample for this answer is order 12 with amount 100. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Reuse the worker?
---
Reuse means the thread does not die. It waits for the next task. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Writing new Thread on every request is not a pool. It is the expensive path again. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for The queue, and why those numbers?
---
The queue matters when every worker is busy. The task stands in line. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 can run at once on a single worker because the queue is empty. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An unbounded queue can eat memory. Choose a reject policy on purpose. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

