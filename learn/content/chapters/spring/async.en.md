---
title: "Async work"
slug: async
section: spring
description: "Learn async work by tracing order 12 and amount 100, where the caller gets an answer now and slow work runs on a worker."
tags: [async, executor, accepted]
---

## Introduction

Async work is a rule you should be able to say out loud in a backend interview. Async means the method runs on a worker that is not the caller thread, and the caller gets control back immediately. A picture that helps: the counter hands you a token, the receipt prints later, and the line does not wait there. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The async idea, The pool, The result, and What not to make async. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: without a bounded pool, workers keep growing and the process either stalls or runs out of memory. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The async idea

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: The async idea
subtitle: Like WhatsApp showing mail for order 12 running on another worker
nodes: Call | Queue | Return
captions: submit | worker later | caller free
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. | focus: 0
step: 2. Queue | Move to Queue and run the sample. The request for order 12 and amount 100 can return before the mail finishes. | focus: 1
step: 3. Return | On the last node Return, check the boundary. If the caller still calls future get, the flow becomes sync again and the async benefit is gone. | focus: 2
:::

Learn the rule by executing it once. The async annotation sends the method to a worker. The caller can return while the work is still running. The execution is small on purpose: order 12, amount 100. Mail for order 12 with amount 100 goes to a worker, and the caller can receive 202 immediately. After that execution, The async idea is a thing you did, not a heading you memorised.

The failure mode is part of the feature. An exception on the worker is invisible to the caller try catch unless a future carries it. If you describe only the green case, a reviewer will ask what The async idea does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Return to the caller

:::steps
title: Return to the caller
subtitle: Like WhatsApp and Return to the caller
nodes: Call | Queue | Return
captions: submit | worker later | caller free
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. | focus: 0
step: 2. Queue | Move to Queue and run the sample. The request for order 12 and amount 100 can return before the mail finishes. | focus: 1
step: 3. Return | On the last node Return, check the boundary. If the caller still calls future get, the flow becomes sync again and the async benefit is gone. | focus: 2
:::

Return to the caller means this in plain words. Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The request for order 12 and amount 100 can return before the mail finishes. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Return to the caller is the case people skip. If the caller still calls future get, the flow becomes sync again and the async benefit is gone. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Work on another thread

:::steps
title: Work on another thread
subtitle: Like WhatsApp and Work on another thread
nodes: Worker | Mail | Done
captions: pool thread | sends | later
pill: ok | focus
step: 1. Worker | Put order 12 and amount 100 on the node Worker. The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it. | focus: 0
step: 2. Mail | Move to Mail and run the sample. The mail for order 12 prints amount 100 inside the worker, and the main thread can return before that. | focus: 1
step: 3. Done | On the last node Done, check the boundary. A request scoped bean will not be found on the worker, because that scope is tied to the caller thread. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The mail for order 12 prints amount 100 inside the worker, and the main thread can return before that. Call this part Work on another thread. The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A request scoped bean will not be found on the worker, because that scope is tied to the caller thread. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Work on another thread unfinished if you skip that line.

## 2. The pool

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: The pool
subtitle: Like WhatsApp showing order 12 using a bounded worker
nodes: Size | Queue | Reject
captions: fixed workers | wait | or fail fast
pill: ok | focus
step: 1. Size | Put order 12 and amount 100 on the node Size. A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. | focus: 0
step: 2. Queue | Move to Queue and run the sample. Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free. | focus: 1
step: 3. Reject | On the last node Reject, check the boundary. An unlimited queue can still run out of memory. Cap the queue size too. | focus: 2
:::

Hold the helper story to one order. A pool is a set of workers that already exist. An unbounded default can create a new thread for every task. Do the arithmetic or the status check out loud. The mail for order 12 runs on one worker with amount 100, and the program stops after shutdown. That concrete line is the whole point of studying The pool with amount 100.

Before you close the page, say the break without looking. When the pool is full, a new task is rejected or queued. Do not quietly create infinite threads. Then say the success sample again: order 12, amount 100, under the name The pool. If either sentence is missing, the revision is not done.

### 2.1 A bounded pool

:::steps
title: A bounded pool
subtitle: Like WhatsApp and A bounded pool
nodes: Size | Queue | Reject
captions: fixed workers | wait | or fail fast
pill: ok | focus
step: 1. Size | Put order 12 and amount 100 on the node Size. A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. | focus: 0
step: 2. Queue | Move to Queue and run the sample. Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free. | focus: 1
step: 3. Reject | On the last node Reject, check the boundary. An unlimited queue can still run out of memory. Cap the queue size too. | focus: 2
:::

Read this as a bug you want to prevent. A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. The safe walk uses order 12 and amount 100. Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free. That is A bounded pool with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. An unlimited queue can still run out of memory. Cap the queue size too. Keep amount 100 as the good input for A bounded pool, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 A named pool

:::steps
title: A named pool
subtitle: Like WhatsApp and A named pool
nodes: Name | Mail | Pay
captions: separate | slow ok | do not share
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A named pool gives different work its own workers, so a crowd of mail does not block payment. | focus: 0
step: 2. Mail | Move to Mail and run the sample. Mail for order 12 goes to its own pool with amount 100, and the payment pool stays separate. | focus: 1
step: 3. Pay | On the last node Pay, check the boundary. If mail and payment share one common pool, slow mail will delay payment. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Mail for order 12 goes to its own pool with amount 100, and the payment pool stays separate. On the right write the name A named pool. A named pool gives different work its own workers, so a crowd of mail does not block payment. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If mail and payment share one common pool, slow mail will delay payment. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A named pool. Keep the name A named pool tied to order 12 and amount 100 so the revision stays concrete.

This program shows A named pool with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java AsyncMailWait.java run
public class AsyncMailWait {
    public static void main(String[] args) throws Exception {
        // concept-model runs the mail task on one worker and waits so the program can finish
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> 100);
        int amount = future.get();
        pool.shutdown();
        System.out.println("order 12 mailed amount " + amount);
    }
}
```

**Expected output**

```output
order 12 mailed amount 100
```

## 3. The result

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: The result
subtitle: Like WhatsApp showing order 12 receiving 202
nodes: Accept | 202 | Later
captions: queued | response | mail runs
pill: ok | focus
step: 1. Accept | Put order 12 and amount 100 on the node Accept. 202 tells the client the request is queued. It is not a 200 that means complete. | focus: 0
step: 2. 202 | Move to 202 and run the sample. Order 12 with amount 100 returns 202 when the mail is sent later. | focus: 1
step: 3. Later | On the last node Later, check the boundary. Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 receives 202 as soon as it is accepted, and the mail of amount 100 happens later. Call this part The result. 202 means the work was accepted, not completed. A later failure must be reported separately. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If a failure after 202 stays hidden, the user thinks the mail was sent. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The result unfinished if you skip that line.

### 3.1 202 accepted

:::steps
title: 202 accepted
subtitle: Like WhatsApp and 202 accepted
nodes: Accept | 202 | Later
captions: queued | response | mail runs
pill: ok | focus
step: 1. Accept | Put order 12 and amount 100 on the node Accept. 202 tells the client the request is queued. It is not a 200 that means complete. | focus: 0
step: 2. 202 | Move to 202 and run the sample. Order 12 with amount 100 returns 202 when the mail is sent later. | focus: 1
step: 3. Later | On the last node Later, check the boundary. Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later. | focus: 2
:::

A reviewer asks what 202 accepted changes for a single request. 202 tells the client the request is queued. It is not a 200 that means complete. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 returns 202 when the mail is sent later. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of 202 accepted. Then apply this break: Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later. Both checks belong in the spoken answer. Keep the name 202 accepted tied to order 12 and amount 100 so the revision stays concrete.

This program shows 202 accepted with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java AsyncAccepted.java run
public class AsyncAccepted {
    public static void main(String[] args) {
        // concept-model returns 202 for order 12 while the slow mail job is not on this line
        boolean accepted = true;
        System.out.println(accepted ? "202 order 12" : "500 order 12");
    }
}
```

**Expected output**

```output
202 order 12
```

### 3.2 Failure later

:::steps
title: Failure later
subtitle: Like WhatsApp and Failure later
nodes: Worker | Error | Visible
captions: throws | not in http | need a place
pill: ok | focus
step: 1. Worker | Put order 12 and amount 100 on the node Worker. A later failure does not enter the HTTP response, because the response has already left. | focus: 0
step: 2. Error | Move to Error and run the sample. If mail for order 12 and amount 100 fails, the 202 has already gone. Write the status somewhere else. | focus: 1
step: 3. Visible | On the last node Visible, check the boundary. Writing a log and forgetting it leaves the user blind. Keep a status row or a retry queue. | focus: 2
:::

Learn the rule by executing it once. A later failure does not enter the HTTP response, because the response has already left. The execution is small on purpose: order 12, amount 100. If mail for order 12 and amount 100 fails, the 202 has already gone. Write the status somewhere else. After that execution, Failure later is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Writing a log and forgetting it leaves the user blind. Keep a status row or a retry queue. If you describe only the green case, a reviewer will ask what Failure later does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. What not to make async

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: What not to make async
subtitle: Like WhatsApp showing payment for order 12 staying synchronous
nodes: User | Wait | Result
captions: on screen | need answer | paid or not
pill: ok | focus
step: 1. User | Put order 12 and amount 100 on the node User. The result the user is waiting for should stay synchronous, so the screen tells the truth. | focus: 0
step: 2. Wait | Move to Wait and run the sample. The payment answer for order 12 and amount 100 is needed now. A 202 is not enough. | focus: 1
step: 3. Result | On the last node Result, check the boundary. Still set a timeout. Synchronous does not mean waiting forever. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The payment result for order 12 and amount 100 is needed now. The mail can happen later. On the right write the name What not to make async. Do not make async the answer the user is watching on the screen right now. Make async the part that can happen later. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. An async payment shows the user success, and the money fails later. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain What not to make async. Keep the name What not to make async tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 The payment the user is watching

:::steps
title: The payment the user is watching
subtitle: Like WhatsApp and The payment the user is watching
nodes: User | Wait | Result
captions: on screen | need answer | paid or not
pill: ok | focus
step: 1. User | Put order 12 and amount 100 on the node User. The result the user is waiting for should stay synchronous, so the screen tells the truth. | focus: 0
step: 2. Wait | Move to Wait and run the sample. The payment answer for order 12 and amount 100 is needed now. A 202 is not enough. | focus: 1
step: 3. Result | On the last node Result, check the boundary. Still set a timeout. Synchronous does not mean waiting forever. | focus: 2
:::

Separate the word from the effect. The word is The payment the user is watching. The effect on the sample is next. The result the user is waiting for should stay synchronous, so the screen tells the truth. The payment answer for order 12 and amount 100 is needed now. A 202 is not enough. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Still set a timeout. Synchronous does not mean waiting forever. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The payment the user is watching must handle.

### 4.2 Mail that can wait

:::steps
title: Mail that can wait
subtitle: Like WhatsApp and Mail that can wait
nodes: Mail | Later | Ok
captions: not on screen | worker | 202 fine
pill: ok | focus
step: 1. Mail | Put order 12 and amount 100 on the node Mail. Mail, a receipt copy, or analytics can happen later. The next click does not depend on them. | focus: 0
step: 2. Later | Move to Later and run the sample. After order 12 with amount 100 is confirmed, the mail can run async. | focus: 1
step: 3. Ok | On the last node Ok, check the boundary. Do not delay the mail so long that the user orders twice. Showing a status is still required. | focus: 2
:::

Hold the helper story to one order. Mail, a receipt copy, or analytics can happen later. The next click does not depend on them. Do the arithmetic or the status check out loud. After order 12 with amount 100 is confirmed, the mail can run async. That concrete line is the whole point of studying Mail that can wait with amount 100.

Before you close the page, say the break without looking. Do not delay the mail so long that the user orders twice. Showing a status is still required. Then say the success sample again: order 12, amount 100, under the name Mail that can wait. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Giving control back to the caller is the point of async The. | Giving control back to the caller is the point of async. The caller does not wait for the worker to finish.
line: The work happens on another thread Shared mutable data is not safe. | The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it.
line: A bounded pool means the worker count is fixed Extra work waits. | A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected.
line: A named pool gives different work its own workers, so a crowd. | A named pool gives different work its own workers, so a crowd of mail does not block payment.
line: 202 tells the client the request is queued It is not a. | 202 tells the client the request is queued. It is not a 200 that means complete.
line: A later failure does not enter the HTTP response, because the response. | A later failure does not enter the HTTP response, because the response has already left.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The async idea.** Return to the caller means this in plain words. Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The request for order 12 and amount 100 can return before the mail finishes. If you cannot recompute that by hand, the definition is still foggy.
- **2. The pool.** Read this as a bug you want to prevent. A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. The safe walk uses order 12 and amount 100. Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free. That is A bounded pool with the numbers still visible, not a definition floating alone.
- **3. The result.** A reviewer asks what 202 accepted changes for a single request. 202 tells the client the request is queued. It is not a 200 that means complete. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 returns 202 when the mail is sent later. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. What not to make async.** Separate the word from the effect. The word is The payment the user is watching. The effect on the sample is next. The result the user is waiting for should stay synchronous, so the screen tells the truth. The payment answer for order 12 and amount 100 is needed now. A 202 is not enough. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Return to the caller using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. Sample: The request for order 12 and amount 100 can return before the mail finishes.

1. Write the inputs: order id 12 and amount 100. The node Call holds that sample.
2. Apply the rule: Giving control back to the caller is the point of async. The caller does not wait for the worker to finish.
3. Compute the sample result: The request for order 12 and amount 100 can return before the mail finishes.
4. After that, write the boundary: If the caller still calls future get, the flow becomes sync again and the async benefit is gone.

**Edges:** Boundary: If the caller still calls future get, the flow becomes sync again and the async benefit is gone. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Work on another thread. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it. Sample: The mail for order 12 prints amount 100 inside the worker, and the main thread can return before that.

1. Write the inputs: order id 12 and amount 100. The node Worker holds that sample.
2. Apply the rule: The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it.
3. Compute the sample result: The mail for order 12 prints amount 100 inside the worker, and the main thread can return before that.
4. After that, write the boundary: A request scoped bean will not be found on the worker, because that scope is tied to the caller thread.

**Edges:** Boundary: A request scoped bean will not be found on the worker, because that scope is tied to the caller thread. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does A bounded pool change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. Sample: Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free.

1. Write the inputs: order id 12 and amount 100. The node Size holds that sample.
2. Apply the rule: A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected.
3. Compute the sample result: Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free.
4. After that, write the boundary: An unlimited queue can still run out of memory. Cap the queue size too.

**Edges:** Boundary: An unlimited queue can still run out of memory. Cap the queue size too. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A named pool by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A named pool gives different work its own workers, so a crowd of mail does not block payment. Sample: Mail for order 12 goes to its own pool with amount 100, and the payment pool stays separate.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: A named pool gives different work its own workers, so a crowd of mail does not block payment.
3. Compute the sample result: Mail for order 12 goes to its own pool with amount 100, and the payment pool stays separate.
4. After that, write the boundary: If mail and payment share one common pool, slow mail will delay payment.

**Edges:** Boundary: If mail and payment share one common pool, slow mail will delay payment. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of 202 accepted, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: 202 tells the client the request is queued. It is not a 200 that means complete. Sample: Order 12 with amount 100 returns 202 when the mail is sent later.

1. Write the inputs: order id 12 and amount 100. The node Accept holds that sample.
2. Apply the rule: 202 tells the client the request is queued. It is not a 200 that means complete.
3. Compute the sample result: Order 12 with amount 100 returns 202 when the mail is sent later.
4. After that, write the boundary: Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later.

**Edges:** Boundary: Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Failure later to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: A later failure does not enter the HTTP response, because the response has already left. Sample: If mail for order 12 and amount 100 fails, the 202 has already gone. Write the status somewhere else.

1. Write the inputs: order id 12 and amount 100. The node Worker holds that sample.
2. Apply the rule: A later failure does not enter the HTTP response, because the response has already left.
3. Compute the sample result: If mail for order 12 and amount 100 fails, the 202 has already gone. Write the status somewhere else.
4. After that, write the boundary: Writing a log and forgetting it leaves the user blind. Keep a status row or a retry queue.

**Edges:** Boundary: Writing a log and forgetting it leaves the user blind. Keep a status row or a retry queue. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Async work. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for WhatsApp.

## Q&A

:::qa
What is A bounded pool, in one definition a fresher can repeat?
---
A bounded pool means the worker count is fixed. Extra work waits in a queue or is rejected. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 runs on one worker, and a second task waits for that worker to be free. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An unlimited queue can still run out of memory. Cap the queue size too. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A named pool on order 12 with amount 100?
---
A named pool gives different work its own workers, so a crowd of mail does not block payment. The sample for this answer is order 12 with amount 100. Mail for order 12 goes to its own pool with amount 100, and the payment pool stays separate. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If mail and payment share one common pool, slow mail will delay payment. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of 202 accepted?
---
202 tells the client the request is queued. It is not a 200 that means complete. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 returns 202 when the mail is sent later. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not mix 201 and 202. 201 means the resource exists. 202 means the work happens later. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Failure later?
---
A later failure does not enter the HTTP response, because the response has already left. The sample for this answer is order 12 with amount 100. If mail for order 12 and amount 100 fails, the 202 has already gone. Write the status somewhere else. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Writing a log and forgetting it leaves the user blind. Keep a status row or a retry queue. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Return to the caller?
---
Giving control back to the caller is the point of async. The caller does not wait for the worker to finish. The sample for this answer is order 12 with amount 100. The request for order 12 and amount 100 can return before the mail finishes. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the caller still calls future get, the flow becomes sync again and the async benefit is gone. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Work on another thread, and why those numbers?
---
The work happens on another thread. Shared mutable data is not safe on that thread unless you protect it. The sample for this answer is order 12 with amount 100. The mail for order 12 prints amount 100 inside the worker, and the main thread can return before that. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A request scoped bean will not be found on the worker, because that scope is tied to the caller thread. Do not invent a private number or an internal design for WhatsApp, because you do not have that data. You may say that a system like WhatsApp could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

