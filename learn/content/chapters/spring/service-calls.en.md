---
title: "Sync and async between services"
slug: service-calls
section: spring
description: "Learn sync versus async between services by tracing order 12 and amount 100, where payment waits and mail is an event."
tags: [sync, async, events]
---

## Introduction

Sync and async between services is a rule you should be able to say out loud in a backend interview. A sync call means the caller waits for the answer. An async event means the message is processed later and the caller has already returned. A picture that helps: you wait for the receipt while you stand at the payment counter. A coupon can arrive later, after you reach home. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: A sync call, When sync is right, An async event, and Choosing. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: an event can arrive twice. The consumer should not send two mails by processing order 12 twice. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. A sync call

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: A sync call
subtitle: Like Flipkart showing order 12 waiting for payment
nodes: Call | Wait | Answer
captions: payment | blocks | 100
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Waiting means the caller thread does not move on until the response arrives. | focus: 0
step: 2. Wait | Move to Wait and run the sample. Order 12 writes paid 100 on a sync payment only when payment sends the answer. | focus: 1
step: 3. Answer | On the last node Answer, check the boundary. Give the wait a timeout. Without a timeout the caller can stop forever. | focus: 2
:::

Learn the rule by executing it once. A sync call does not return until the other service sends an answer. The execution is small on purpose: order 12, amount 100. Order 12 waits for payment 100 and only then confirms. After that execution, A sync call is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A long sync chain makes one slow service slow everyone down. If you describe only the green case, a reviewer will ask what A sync call does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 The caller waits

:::steps
title: The caller waits
subtitle: Like Flipkart and The caller waits
nodes: Call | Wait | Answer
captions: payment | blocks | 100
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Waiting means the caller thread does not move on until the response arrives. | focus: 0
step: 2. Wait | Move to Wait and run the sample. Order 12 writes paid 100 on a sync payment only when payment sends the answer. | focus: 1
step: 3. Answer | On the last node Answer, check the boundary. Give the wait a timeout. Without a timeout the caller can stop forever. | focus: 2
:::

The caller waits means this in plain words. Waiting means the caller thread does not move on until the response arrives. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 writes paid 100 on a sync payment only when payment sends the answer. If you cannot recompute that by hand, the definition is still foggy.

The boundary for The caller waits is the case people skip. Give the wait a timeout. Without a timeout the caller can stop forever. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name The caller waits tied to order 12 and amount 100 so the revision stays concrete.

This program shows The caller waits with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java SyncWaitPay.java run
public class SyncWaitPay {
    public static void main(String[] args) {
        // concept-model waits for payment 100 before it confirms order 12
        int payment = 100;
        boolean waited = true;
        System.out.println("sync order 12 paid " + payment + " waited " + waited);
    }
}
```

**Expected output**

```output
sync order 12 paid 100 waited true
```

### 1.2 The user is on the spinner

:::steps
title: The user is on the spinner
subtitle: Like Flipkart and The user is on the spinner
nodes: Screen | Wait | Truth
captions: spinner | payment | then show
pill: ok | focus
step: 1. Screen | Put order 12 and amount 100 on the node Screen. The spinner turns because the user is waiting for the answer the sync call will bring. | focus: 0
step: 2. Wait | Move to Wait and run the sample. The spinner for order 12 and amount 100 stops when the truth from payment arrives. | focus: 1
step: 3. Truth | On the last node Truth, check the boundary. Showing paid behind the spinner by returning 202 first becomes a lie. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The spinner for order 12 and amount 100 stops when the truth from payment arrives. Call this part The user is on the spinner. The spinner turns because the user is waiting for the answer the sync call will bring. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Showing paid behind the spinner by returning 202 first becomes a lie. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The user is on the spinner unfinished if you skip that line.

## 2. When sync is right

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: When sync is right
subtitle: Like Flipkart showing order 12 not confirmed without payment
nodes: Pay | Then | Confirm
captions: 100 | answer | order 12
pill: ok | focus
step: 1. Pay | Put order 12 and amount 100 on the node Pay. Payment comes before confirm because an order without money is not true yet. | focus: 0
step: 2. Then | Move to Then and run the sample. Order 12 does not confirm without amount 100. | focus: 1
step: 3. Confirm | On the last node Confirm, check the boundary. Showing pending payment as confirmed creates a crowd of later cancellations. | focus: 2
:::

Hold the helper story to one order. Sync is right when the next decision depends on that answer. Do the arithmetic or the status check out loud. Order 12 is confirmed only when amount 100 has been paid. That concrete line is the whole point of studying When sync is right with amount 100.

Before you close the page, say the break without looking. A decision that can change later does not need to stay synchronous. Then say the success sample again: order 12, amount 100, under the name When sync is right. If either sentence is missing, the revision is not done. Keep the name When sync is right tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Payment before confirm

:::steps
title: Payment before confirm
subtitle: Like Flipkart and Payment before confirm
nodes: Pay | Then | Confirm
captions: 100 | answer | order 12
pill: ok | focus
step: 1. Pay | Put order 12 and amount 100 on the node Pay. Payment comes before confirm because an order without money is not true yet. | focus: 0
step: 2. Then | Move to Then and run the sample. Order 12 does not confirm without amount 100. | focus: 1
step: 3. Confirm | On the last node Confirm, check the boundary. Showing pending payment as confirmed creates a crowd of later cancellations. | focus: 2
:::

Read this as a bug you want to prevent. Payment comes before confirm because an order without money is not true yet. The safe walk uses order 12 and amount 100. Order 12 does not confirm without amount 100. That is Payment before confirm with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Showing pending payment as confirmed creates a crowd of later cancellations. Keep amount 100 as the good input for Payment before confirm, then show the input that must not follow the same branch. That pair is the answer. Keep the name Payment before confirm tied to order 12 and amount 100 so the revision stays concrete.

### 2.2 The amount must be known now

:::steps
title: The amount must be known now
subtitle: Like Flipkart and The amount must be known now
nodes: Need | 100 | Branch
captions: decide | known | ship or not
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. The next branch is chosen only when the amount is known. A guess is not enough. | focus: 0
step: 2. 100 | Move to 100 and run the sample. Order 12 takes the ship branch only after amount 100 is known, not before. | focus: 1
step: 3. Branch | On the last node Branch, check the boundary. Moving on with a default amount creates both the wrong stock move and the wrong bill. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Order 12 takes the ship branch only after amount 100 is known, not before. On the right write the name The amount must be known now. The next branch is chosen only when the amount is known. A guess is not enough. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Moving on with a default amount creates both the wrong stock move and the wrong bill. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The amount must be known now.

## 3. An async event

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: An async event
subtitle: Like Flipkart showing an event for order 12 mailing later
nodes: Commit | Event | 202
captions: row saved | OrderPlaced | accepted
pill: ok | focus
step: 1. Commit | Put order 12 and amount 100 on the node Commit. The event name should be past tense, because it reports work that already happened. | focus: 0
step: 2. Event | Move to Event and run the sample. After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. 202 | On the last node 202, check the boundary. Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. When order 12 is placed, an OrderPlaced event goes out and the response can be 202. Keep order 12 and amount 100 as the sample beside this case. Call this part An async event. An event is a message that says something already happened. A consumer reads it later. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you send the event before the database commit, the consumer can read a row that has been rolled back. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave An async event unfinished if you skip that line.

### 3.1 Publish OrderPlaced

:::steps
title: Publish OrderPlaced
subtitle: Like Flipkart and Publish OrderPlaced
nodes: Commit | Event | 202
captions: row saved | OrderPlaced | accepted
pill: ok | focus
step: 1. Commit | Put order 12 and amount 100 on the node Commit. The event name should be past tense, because it reports work that already happened. | focus: 0
step: 2. Event | Move to Event and run the sample. After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. 202 | On the last node 202, check the boundary. Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row. | focus: 2
:::

A reviewer asks what Publish OrderPlaced changes for a single request. The event name should be past tense, because it reports work that already happened. You answer with the sample, not with a diagram full of arrows. After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Publish OrderPlaced. Then apply this break: Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row. Both checks belong in the spoken answer.

This program shows Publish OrderPlaced with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java EventAccepted.java run
public class EventAccepted {
    public static void main(String[] args) {
        // concept-model accepts the request and names the later event for order 12
        String event = "OrderPlaced";
        int id = 12;
        System.out.println("202 " + event + " id " + id);
    }
}
```

**Expected output**

```output
202 OrderPlaced id 12
```

### 3.2 The mailer runs later

:::steps
title: The mailer runs later
subtitle: Like Flipkart and The mailer runs later
nodes: Event | Mailer | User
captions: queued | reads | mail after
pill: ok | focus
step: 1. Event | Put order 12 and amount 100 on the node Event. The mailer is a consumer. It reads the event and sends mail, not on the user request thread. | focus: 0
step: 2. Mailer | Move to Mailer and run the sample. Mail for order 12 goes after amount 100 is confirmed, not before the response. | focus: 1
step: 3. User | On the last node User, check the boundary. If the mailer is down, the event should stay in the queue. Do not fail the response. | focus: 2
:::

Learn the rule by executing it once. The mailer is a consumer. It reads the event and sends mail, not on the user request thread. The execution is small on purpose: order 12, amount 100. Mail for order 12 goes after amount 100 is confirmed, not before the response. After that execution, The mailer runs later is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the mailer is down, the event should stay in the queue. Do not fail the response. If you describe only the green case, a reviewer will ask what The mailer runs later does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Choosing

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Choosing
subtitle: Like Flipkart showing asking one question for order 12
nodes: Need now | Sync | Later
captions: decision | wait | event
pill: ok | focus
step: 1. Need now | Put order 12 and amount 100 on the node Need now. Asking one question makes the design clear. What is needed now is sync. What can happen later is an event. | focus: 0
step: 2. Sync | Move to Sync and run the sample. Amount 100 for order 12 is needed now, so payment is sync. Mail can run later. | focus: 1
step: 3. Later | On the last node Later, check the boundary. Keeping both synchronous looks simple, but one slow mail then blocks payment. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Payment for order 12 is sync because confirm is wrong without amount 100. Mail is an event. On the right write the name Choosing. The question is: will the next decision be wrong without this answer? If yes, use sync. If no, use an event. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A duplicate event will arrive. The consumer should not cause harm by doing the same work twice. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Choosing.

### 4.1 One question to ask

:::steps
title: One question to ask
subtitle: Like Flipkart and One question to ask
nodes: Need now | Sync | Later
captions: decision | wait | event
pill: ok | focus
step: 1. Need now | Put order 12 and amount 100 on the node Need now. Asking one question makes the design clear. What is needed now is sync. What can happen later is an event. | focus: 0
step: 2. Sync | Move to Sync and run the sample. Amount 100 for order 12 is needed now, so payment is sync. Mail can run later. | focus: 1
step: 3. Later | On the last node Later, check the boundary. Keeping both synchronous looks simple, but one slow mail then blocks payment. | focus: 2
:::

Separate the word from the effect. The word is One question to ask. The effect on the sample is next. Asking one question makes the design clear. What is needed now is sync. What can happen later is an event. Amount 100 for order 12 is needed now, so payment is sync. Mail can run later. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Keeping both synchronous looks simple, but one slow mail then blocks payment. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that One question to ask must handle.

### 4.2 Duplicate delivery

:::steps
title: Duplicate delivery
subtitle: Like Flipkart and Duplicate delivery
nodes: Once | Again | Same
captions: event | retry | one effect
pill: ok | focus
step: 1. Once | Put order 12 and amount 100 on the node Once. Duplicate delivery means the same event arrives twice. The consumer should be idempotent. | focus: 0
step: 2. Again | Move to Again and run the sample. If OrderPlaced for order 12 and amount 100 arrives twice, only one mail should go out. | focus: 1
step: 3. Same | On the last node Same, check the boundary. Dropping duplicates only in memory forgets them on restart. Store the id. | focus: 2
:::

Hold the helper story to one order. Duplicate delivery means the same event arrives twice. The consumer should be idempotent. Do the arithmetic or the status check out loud. If OrderPlaced for order 12 and amount 100 arrives twice, only one mail should go out. That concrete line is the whole point of studying Duplicate delivery with amount 100.

Before you close the page, say the break without looking. Dropping duplicates only in memory forgets them on restart. Store the id. Then say the success sample again: order 12, amount 100, under the name Duplicate delivery. If either sentence is missing, the revision is not done. Keep the name Duplicate delivery tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Waiting means the caller thread does not move on until the response. | Waiting means the caller thread does not move on until the response arrives.
line: The spinner turns because the user is waiting for the answer the. | The spinner turns because the user is waiting for the answer the sync call will bring.
line: Payment comes before confirm because an order without money is not true. | Payment comes before confirm because an order without money is not true yet.
line: The next branch is chosen only when the amount is known A. | The next branch is chosen only when the amount is known. A guess is not enough.
line: The event name should be past tense, because it reports work that. | The event name should be past tense, because it reports work that already happened.
line: The mailer is a consumer It reads the event and sends mail,. | The mailer is a consumer. It reads the event and sends mail, not on the user request thread.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A sync call.** The caller waits means this in plain words. Waiting means the caller thread does not move on until the response arrives. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 writes paid 100 on a sync payment only when payment sends the answer. If you cannot recompute that by hand, the definition is still foggy.
- **2. When sync is right.** Read this as a bug you want to prevent. Payment comes before confirm because an order without money is not true yet. The safe walk uses order 12 and amount 100. Order 12 does not confirm without amount 100. That is Payment before confirm with the numbers still visible, not a definition floating alone.
- **3. An async event.** A reviewer asks what Publish OrderPlaced changes for a single request. The event name should be past tense, because it reports work that already happened. You answer with the sample, not with a diagram full of arrows. After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Choosing.** Separate the word from the effect. The word is One question to ask. The effect on the sample is next. Asking one question makes the design clear. What is needed now is sync. What can happen later is an event. Amount 100 for order 12 is needed now, so payment is sync. Mail can run later. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain The caller waits using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Waiting means the caller thread does not move on until the response arrives. Sample: Order 12 writes paid 100 on a sync payment only when payment sends the answer.

1. Write the inputs: order id 12 and amount 100. The node Call holds that sample.
2. Apply the rule: Waiting means the caller thread does not move on until the response arrives.
3. Compute the sample result: Order 12 writes paid 100 on a sync payment only when payment sends the answer.
4. After that, write the boundary: Give the wait a timeout. Without a timeout the caller can stop forever.

**Edges:** Boundary: Give the wait a timeout. Without a timeout the caller can stop forever. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run The user is on the spinner. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The spinner turns because the user is waiting for the answer the sync call will bring. Sample: The spinner for order 12 and amount 100 stops when the truth from payment arrives.

1. Write the inputs: order id 12 and amount 100. The node Screen holds that sample.
2. Apply the rule: The spinner turns because the user is waiting for the answer the sync call will bring.
3. Compute the sample result: The spinner for order 12 and amount 100 stops when the truth from payment arrives.
4. After that, write the boundary: Showing paid behind the spinner by returning 202 first becomes a lie.

**Edges:** Boundary: Showing paid behind the spinner by returning 202 first becomes a lie. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Payment before confirm change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Payment comes before confirm because an order without money is not true yet. Sample: Order 12 does not confirm without amount 100.

1. Write the inputs: order id 12 and amount 100. The node Pay holds that sample.
2. Apply the rule: Payment comes before confirm because an order without money is not true yet.
3. Compute the sample result: Order 12 does not confirm without amount 100.
4. After that, write the boundary: Showing pending payment as confirmed creates a crowd of later cancellations.

**Edges:** Boundary: Showing pending payment as confirmed creates a crowd of later cancellations. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk The amount must be known now by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The next branch is chosen only when the amount is known. A guess is not enough. Sample: Order 12 takes the ship branch only after amount 100 is known, not before.

1. Write the inputs: order id 12 and amount 100. The node Need holds that sample.
2. Apply the rule: The next branch is chosen only when the amount is known. A guess is not enough.
3. Compute the sample result: Order 12 takes the ship branch only after amount 100 is known, not before.
4. After that, write the boundary: Moving on with a default amount creates both the wrong stock move and the wrong bill.

**Edges:** Boundary: Moving on with a default amount creates both the wrong stock move and the wrong bill. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Publish OrderPlaced, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The event name should be past tense, because it reports work that already happened. Sample: After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Commit holds that sample.
2. Apply the rule: The event name should be past tense, because it reports work that already happened.
3. Compute the sample result: After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row.

**Edges:** Boundary: Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach The mailer runs later to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The mailer is a consumer. It reads the event and sends mail, not on the user request thread. Sample: Mail for order 12 goes after amount 100 is confirmed, not before the response.

1. Write the inputs: order id 12 and amount 100. The node Event holds that sample.
2. Apply the rule: The mailer is a consumer. It reads the event and sends mail, not on the user request thread.
3. Compute the sample result: Mail for order 12 goes after amount 100 is confirmed, not before the response.
4. After that, write the boundary: If the mailer is down, the event should stay in the queue. Do not fail the response.

**Edges:** Boundary: If the mailer is down, the event should stay in the queue. Do not fail the response. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Sync and async between services. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Flipkart.

## Q&A

:::qa
What is Payment before confirm, in one definition a fresher can repeat?
---
Payment comes before confirm because an order without money is not true yet. The sample for this answer is order 12 with amount 100. Order 12 does not confirm without amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Showing pending payment as confirmed creates a crowd of later cancellations. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run The amount must be known now on order 12 with amount 100?
---
The next branch is chosen only when the amount is known. A guess is not enough. The sample for this answer is order 12 with amount 100. Order 12 takes the ship branch only after amount 100 is known, not before. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Moving on with a default amount creates both the wrong stock move and the wrong bill. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Publish OrderPlaced?
---
The event name should be past tense, because it reports work that already happened. The sample for this answer is order 12 with amount 100. After the commit for order 12, OrderPlaced goes out with id 12 and the caller receives 202. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not put the whole order object in the event if amount 100 can change later. Send the id and let the consumer read the current row. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for The mailer runs later?
---
The mailer is a consumer. It reads the event and sends mail, not on the user request thread. The sample for this answer is order 12 with amount 100. Mail for order 12 goes after amount 100 is confirmed, not before the response. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the mailer is down, the event should stay in the queue. Do not fail the response. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining The caller waits?
---
Waiting means the caller thread does not move on until the response arrives. The sample for this answer is order 12 with amount 100. Order 12 writes paid 100 on a sync payment only when payment sends the answer. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Give the wait a timeout. Without a timeout the caller can stop forever. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for The user is on the spinner, and why those numbers?
---
The spinner turns because the user is waiting for the answer the sync call will bring. The sample for this answer is order 12 with amount 100. The spinner for order 12 and amount 100 stops when the truth from payment arrives. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Showing paid behind the spinner by returning 202 first becomes a lie. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

