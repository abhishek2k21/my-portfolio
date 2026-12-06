---
title: "Resilience: timeout, retry, and circuit breaker"
slug: resilience
section: spring
description: "Learn timeout, retry, and a circuit breaker by tracing order 12 and amount 100 so a slow dependency does not stall the service."
tags: [timeout, retry, circuit-breaker]
---

## Introduction

Resilience: timeout, retry, and circuit breaker is a rule you should be able to say out loud in a backend interview. Resilience means a failed dependency does not stall your whole service, and the user gets a clear failure or a limited fallback. A picture that helps: ring the doorbell twice, and if nobody opens the third time, do not stand outside forever. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Timeout, Retry, Circuit breaker, and Fallback. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: do not blindly retry an unsafe call such as payment, or amount 100 can be charged twice. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Timeout

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Timeout
subtitle: Like Swiggy showing order 12 not waiting forever
nodes: Call | Budget | Stop
captions: out | 300 ms | give up
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Without a timeout one stuck thread eats the pool and new requests stall too. | focus: 0
step: 2. Budget | Move to Budget and run the sample. The wait budget for order 12 and amount 100 is 300 milliseconds. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. A very small timeout makes a healthy service look failed. Choose the number from a measurement. | focus: 2
:::

Learn the rule by executing it once. A timeout is the budget for how long one call may wait. After that, you treat it as a failure. The execution is small on purpose: order 12, amount 100. The call for order 12 and amount 100 stops after 300 milliseconds. After that execution, Timeout is a thing you did, not a heading you memorised.

The failure mode is part of the feature. After a timeout the server may already have done the work. The client does not know. If you describe only the green case, a reviewer will ask what Timeout does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Do not wait forever

:::steps
title: Do not wait forever
subtitle: Like Swiggy and Do not wait forever
nodes: Call | Budget | Stop
captions: out | 300 ms | give up
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Without a timeout one stuck thread eats the pool and new requests stall too. | focus: 0
step: 2. Budget | Move to Budget and run the sample. The wait budget for order 12 and amount 100 is 300 milliseconds. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. A very small timeout makes a healthy service look failed. Choose the number from a measurement. | focus: 2
:::

Do not wait forever means this in plain words. Without a timeout one stuck thread eats the pool and new requests stall too. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The wait budget for order 12 and amount 100 is 300 milliseconds. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Do not wait forever is the case people skip. A very small timeout makes a healthy service look failed. Choose the number from a measurement. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Write the budget down

:::steps
title: Write the budget down
subtitle: Like Swiggy and Write the budget down
nodes: Connect | Read | Total
captions: short | short | sum
pill: ok | focus
step: 1. Connect | Put order 12 and amount 100 on the node Connect. Connect timeout and read timeout are different. The total budget should account for both. | focus: 0
step: 2. Read | Move to Read and run the sample. The total budget for the call that carries order 12 and amount 100 should be written down, not hidden as a magic number. | focus: 1
step: 3. Total | On the last node Total, check the boundary. If you set only a connect timeout, you can connect and still wait forever for the response. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The total budget for the call that carries order 12 and amount 100 should be written down, not hidden as a magic number. Call this part Write the budget down. Connect timeout and read timeout are different. The total budget should account for both. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you set only a connect timeout, you can connect and still wait forever for the response. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Write the budget down unfinished if you skip that line.

## 2. Retry

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Retry
subtitle: Like Swiggy showing a safe read for order 12 failing twice then succeeding
nodes: Fail | Fail | Ok
captions: try 1 | try 2 | try 3
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. You can retry a GET that only reads, because the second time does not create data again. | focus: 0
step: 2. Fail | Move to Fail and run the sample. The read for order 12 becomes ok on try 3 and returns amount 100. | focus: 1
step: 3. Ok | On the last node Ok, check the boundary. Leave a short wait between retries, or you make the dependency sicker. | focus: 2
:::

Hold the helper story to one order. A retry sends the same call again. It is safe only when the second effect matches the first. Do the arithmetic or the status check out loud. A read for order 12 fails twice and succeeds on the third try with amount 100. That concrete line is the whole point of studying Retry with amount 100.

Before you close the page, say the break without looking. A payment retry without an idempotency key can create two charges. Then say the success sample again: order 12, amount 100, under the name Retry. If either sentence is missing, the revision is not done. Keep the name Retry tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Retry a safe GET

:::steps
title: Retry a safe GET
subtitle: Like Swiggy and Retry a safe GET
nodes: Fail | Fail | Ok
captions: try 1 | try 2 | try 3
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. You can retry a GET that only reads, because the second time does not create data again. | focus: 0
step: 2. Fail | Move to Fail and run the sample. The read for order 12 becomes ok on try 3 and returns amount 100. | focus: 1
step: 3. Ok | On the last node Ok, check the boundary. Leave a short wait between retries, or you make the dependency sicker. | focus: 2
:::

Read this as a bug you want to prevent. You can retry a GET that only reads, because the second time does not create data again. The safe walk uses order 12 and amount 100. The read for order 12 becomes ok on try 3 and returns amount 100. That is Retry a safe GET with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Leave a short wait between retries, or you make the dependency sicker. Keep amount 100 as the good input for Retry a safe GET, then show the input that must not follow the same branch. That pair is the answer. Keep the name Retry a safe GET tied to order 12 and amount 100 so the revision stays concrete.

This program shows Retry a safe GET with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RetryThenOk.java run
public class RetryThenOk {
    public static void main(String[] args) {
        // concept-model fails twice and succeeds on try 3 for a safe read of order 12
        int tries = 0;
        boolean ok = false;
        while (tries < 3 && !ok) {
            tries += 1;
            ok = tries == 3;
        }
        System.out.println("tries " + tries + " " + (ok ? "ok amount 100" : "fail"));
    }
}
```

**Expected output**

```output
tries 3 ok amount 100
```

### 2.2 Do not blindly retry a payment

:::steps
title: Do not blindly retry a payment
subtitle: Like Swiggy and Do not blindly retry a payment
nodes: Pay | Timeout | Risk
captions: charge 100 | unknown | double
pill: ok | focus
step: 1. Pay | Put order 12 and amount 100 on the node Pay. Retry a payment only when the server will not cut a second charge for the same key. | focus: 0
step: 2. Timeout | Move to Timeout and run the sample. If the first call for order 12 and amount 100 times out and you send it again, 200 can be charged. | focus: 1
step: 3. Risk | On the last node Risk, check the boundary. Treating an unknown result as success and skipping the retry is also wrong. Ask for the status separately. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If the first call for order 12 and amount 100 times out and you send it again, 200 can be charged. On the right write the name Do not blindly retry a payment. Retry a payment only when the server will not cut a second charge for the same key. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Treating an unknown result as success and skipping the retry is also wrong. Ask for the status separately. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Do not blindly retry a payment.

## 3. Circuit breaker

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Circuit breaker
subtitle: Like Swiggy showing order 12 skipped when the circuit is open
nodes: Fail | Count | Open
captions: errors | 3 | stop calling
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. Open means we will not send the call now, because recent calls have failed. | focus: 0
step: 2. Count | Move to Count and run the sample. After three failures the call for order 12 and amount 100 is skipped. | focus: 1
step: 3. Open | On the last node Open, check the boundary. Forgetting the count on process restart closes the circuit and the storm can start again. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. After three failures the next call for order 12 is skipped. Keep order 12 and amount 100 as the sample beside this case. Call this part Circuit breaker. A circuit breaker watches the failure count. After the limit, it skips calls for a short time. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Do not leave an open circuit closed forever. Use one trial call to see whether the dependency returned. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Circuit breaker unfinished if you skip that line.

### 3.1 Open after failures

:::steps
title: Open after failures
subtitle: Like Swiggy and Open after failures
nodes: Fail | Count | Open
captions: errors | 3 | stop calling
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. Open means we will not send the call now, because recent calls have failed. | focus: 0
step: 2. Count | Move to Count and run the sample. After three failures the call for order 12 and amount 100 is skipped. | focus: 1
step: 3. Open | On the last node Open, check the boundary. Forgetting the count on process restart closes the circuit and the storm can start again. | focus: 2
:::

A reviewer asks what Open after failures changes for a single request. Open means we will not send the call now, because recent calls have failed. You answer with the sample, not with a diagram full of arrows. After three failures the call for order 12 and amount 100 is skipped. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Open after failures. Then apply this break: Forgetting the count on process restart closes the circuit and the storm can start again. Both checks belong in the spoken answer. Keep the name Open after failures tied to order 12 and amount 100 so the revision stays concrete.

This program shows Open after failures with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CircuitSkip.java run
public class CircuitSkip {
    public static void main(String[] args) {
        // concept-model opens after 3 failures and skips the call for order 12
        int failures = 3;
        boolean open = failures >= 3;
        System.out.println(open ? "open skip order 12" : "closed call order 12");
    }
}
```

**Expected output**

```output
open skip order 12
```

### 3.2 Skip the next call

:::steps
title: Skip the next call
subtitle: Like Swiggy and Skip the next call
nodes: Open | Skip | Fast
captions: breaker | no network | fail quick
pill: ok | focus
step: 1. Open | Put order 12 and amount 100 on the node Open. The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly. | focus: 0
step: 2. Skip | Move to Skip and run the sample. When the circuit is open, no network call goes out for amount 100 on order 12. | focus: 1
step: 3. Fast | On the last node Fast, check the boundary. Do not show a skip as success. The user should know the dependency is not available. | focus: 2
:::

Learn the rule by executing it once. The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly. The execution is small on purpose: order 12, amount 100. When the circuit is open, no network call goes out for amount 100 on order 12. After that execution, Skip the next call is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Do not show a skip as success. The user should know the dependency is not available. If you describe only the green case, a reviewer will ask what Skip the next call does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Fallback

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Fallback
subtitle: Like Swiggy showing a degraded answer for order 12
nodes: Fail | Fallback | Label
captions: call down | weaker data | say so
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. Degraded means give the user less data, but do not say everything is fine. | focus: 0
step: 2. Fallback | Move to Fallback and run the sample. The suggestion list for order 12 can be empty when the service is down, not the paid flag for amount 100. | focus: 1
step: 3. Label | On the last node Label, check the boundary. Put a label on the degraded page so support can tell it is not a real empty result. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. A recommendation for order 12 can fall back, but payment success for amount 100 cannot be a fallback. On the right write the name Fallback. A fallback is the answer you give instead of the real call. It should be clearly weaker, not a lie. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Monitor a fallback that always returns an empty list, or you go blind to a dead real service. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Fallback.

### 4.1 A degraded answer

:::steps
title: A degraded answer
subtitle: Like Swiggy and A degraded answer
nodes: Fail | Fallback | Label
captions: call down | weaker data | say so
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. Degraded means give the user less data, but do not say everything is fine. | focus: 0
step: 2. Fallback | Move to Fallback and run the sample. The suggestion list for order 12 can be empty when the service is down, not the paid flag for amount 100. | focus: 1
step: 3. Label | On the last node Label, check the boundary. Put a label on the degraded page so support can tell it is not a real empty result. | focus: 2
:::

Separate the word from the effect. The word is A degraded answer. The effect on the sample is next. Degraded means give the user less data, but do not say everything is fine. The suggestion list for order 12 can be empty when the service is down, not the paid flag for amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Put a label on the degraded page so support can tell it is not a real empty result. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that A degraded answer must handle.

### 4.2 Do not hide a money error as success

:::steps
title: Do not hide a money error as success
subtitle: Like Swiggy and Do not hide a money error as success
nodes: Pay | Fail | Show
captions: 100 | not ok | error
pill: ok | focus
step: 1. Pay | Put order 12 and amount 100 on the node Pay. Hiding a money failure behind a success fallback creates a wrong charge or a wrong refund. | focus: 0
step: 2. Fail | Move to Fail and run the sample. If order 12 amount 100 fails, show the user an error. Do not show paid. | focus: 1
step: 3. Show | On the last node Show, check the boundary. Keep a fallback only on things where being wrong causes less harm, not more. | focus: 2
:::

Hold the helper story to one order. Hiding a money failure behind a success fallback creates a wrong charge or a wrong refund. Do the arithmetic or the status check out loud. If order 12 amount 100 fails, show the user an error. Do not show paid. That concrete line is the whole point of studying Do not hide a money error as success with amount 100.

Before you close the page, say the break without looking. Keep a fallback only on things where being wrong causes less harm, not more. Then say the success sample again: order 12, amount 100, under the name Do not hide a money error as success. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Without a timeout one stuck thread eats the pool and new requests. | Without a timeout one stuck thread eats the pool and new requests stall too.
line: Connect timeout and read timeout are different The total budget should account. | Connect timeout and read timeout are different. The total budget should account for both.
line: You can retry a GET that only reads, because the second time. | You can retry a GET that only reads, because the second time does not create data again.
line: Retry a payment only when the server will not cut a second. | Retry a payment only when the server will not cut a second charge for the same key.
line: Open means we will not send the call now, because recent calls. | Open means we will not send the call now, because recent calls have failed.
line: The benefit of a skip is that you do not wait for. | The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Timeout.** Do not wait forever means this in plain words. Without a timeout one stuck thread eats the pool and new requests stall too. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The wait budget for order 12 and amount 100 is 300 milliseconds. If you cannot recompute that by hand, the definition is still foggy.
- **2. Retry.** Read this as a bug you want to prevent. You can retry a GET that only reads, because the second time does not create data again. The safe walk uses order 12 and amount 100. The read for order 12 becomes ok on try 3 and returns amount 100. That is Retry a safe GET with the numbers still visible, not a definition floating alone.
- **3. Circuit breaker.** A reviewer asks what Open after failures changes for a single request. Open means we will not send the call now, because recent calls have failed. You answer with the sample, not with a diagram full of arrows. After three failures the call for order 12 and amount 100 is skipped. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Fallback.** Separate the word from the effect. The word is A degraded answer. The effect on the sample is next. Degraded means give the user less data, but do not say everything is fine. The suggestion list for order 12 can be empty when the service is down, not the paid flag for amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Do not wait forever using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Without a timeout one stuck thread eats the pool and new requests stall too. Sample: The wait budget for order 12 and amount 100 is 300 milliseconds.

1. Write the inputs: order id 12 and amount 100. The node Call holds that sample.
2. Apply the rule: Without a timeout one stuck thread eats the pool and new requests stall too.
3. Compute the sample result: The wait budget for order 12 and amount 100 is 300 milliseconds.
4. After that, write the boundary: A very small timeout makes a healthy service look failed. Choose the number from a measurement.

**Edges:** Boundary: A very small timeout makes a healthy service look failed. Choose the number from a measurement. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Write the budget down. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Connect timeout and read timeout are different. The total budget should account for both. Sample: The total budget for the call that carries order 12 and amount 100 should be written down, not hidden as a magic number.

1. Write the inputs: order id 12 and amount 100. The node Connect holds that sample.
2. Apply the rule: Connect timeout and read timeout are different. The total budget should account for both.
3. Compute the sample result: The total budget for the call that carries order 12 and amount 100 should be written down, not hidden as a magic number.
4. After that, write the boundary: If you set only a connect timeout, you can connect and still wait forever for the response.

**Edges:** Boundary: If you set only a connect timeout, you can connect and still wait forever for the response. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Retry a safe GET change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: You can retry a GET that only reads, because the second time does not create data again. Sample: The read for order 12 becomes ok on try 3 and returns amount 100.

1. Write the inputs: order id 12 and amount 100. The node Fail holds that sample.
2. Apply the rule: You can retry a GET that only reads, because the second time does not create data again.
3. Compute the sample result: The read for order 12 becomes ok on try 3 and returns amount 100.
4. After that, write the boundary: Leave a short wait between retries, or you make the dependency sicker.

**Edges:** Boundary: Leave a short wait between retries, or you make the dependency sicker. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Do not blindly retry a payment by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Retry a payment only when the server will not cut a second charge for the same key. Sample: If the first call for order 12 and amount 100 times out and you send it again, 200 can be charged.

1. Write the inputs: order id 12 and amount 100. The node Pay holds that sample.
2. Apply the rule: Retry a payment only when the server will not cut a second charge for the same key.
3. Compute the sample result: If the first call for order 12 and amount 100 times out and you send it again, 200 can be charged.
4. After that, write the boundary: Treating an unknown result as success and skipping the retry is also wrong. Ask for the status separately.

**Edges:** Boundary: Treating an unknown result as success and skipping the retry is also wrong. Ask for the status separately. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Open after failures, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Open means we will not send the call now, because recent calls have failed. Sample: After three failures the call for order 12 and amount 100 is skipped.

1. Write the inputs: order id 12 and amount 100. The node Fail holds that sample.
2. Apply the rule: Open means we will not send the call now, because recent calls have failed.
3. Compute the sample result: After three failures the call for order 12 and amount 100 is skipped.
4. After that, write the boundary: Forgetting the count on process restart closes the circuit and the storm can start again.

**Edges:** Boundary: Forgetting the count on process restart closes the circuit and the storm can start again. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Skip the next call to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly. Sample: When the circuit is open, no network call goes out for amount 100 on order 12.

1. Write the inputs: order id 12 and amount 100. The node Open holds that sample.
2. Apply the rule: The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly.
3. Compute the sample result: When the circuit is open, no network call goes out for amount 100 on order 12.
4. After that, write the boundary: Do not show a skip as success. The user should know the dependency is not available.

**Edges:** Boundary: Do not show a skip as success. The user should know the dependency is not available. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Resilience: timeout, retry, and circuit breaker. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Swiggy.

## Q&A

:::qa
What is Retry a safe GET, in one definition a fresher can repeat?
---
You can retry a GET that only reads, because the second time does not create data again. The sample for this answer is order 12 with amount 100. The read for order 12 becomes ok on try 3 and returns amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Leave a short wait between retries, or you make the dependency sicker. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Do not blindly retry a payment on order 12 with amount 100?
---
Retry a payment only when the server will not cut a second charge for the same key. The sample for this answer is order 12 with amount 100. If the first call for order 12 and amount 100 times out and you send it again, 200 can be charged. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Treating an unknown result as success and skipping the retry is also wrong. Ask for the status separately. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Open after failures?
---
Open means we will not send the call now, because recent calls have failed. The sample for this answer is order 12 with amount 100. After three failures the call for order 12 and amount 100 is skipped. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Forgetting the count on process restart closes the circuit and the storm can start again. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Skip the next call?
---
The benefit of a skip is that you do not wait for a slow timeout. The failure arrives quickly. The sample for this answer is order 12 with amount 100. When the circuit is open, no network call goes out for amount 100 on order 12. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not show a skip as success. The user should know the dependency is not available. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Do not wait forever?
---
Without a timeout one stuck thread eats the pool and new requests stall too. The sample for this answer is order 12 with amount 100. The wait budget for order 12 and amount 100 is 300 milliseconds. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A very small timeout makes a healthy service look failed. Choose the number from a measurement. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Write the budget down, and why those numbers?
---
Connect timeout and read timeout are different. The total budget should account for both. The sample for this answer is order 12 with amount 100. The total budget for the call that carries order 12 and amount 100 should be written down, not hidden as a magic number. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you set only a connect timeout, you can connect and still wait forever for the response. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

