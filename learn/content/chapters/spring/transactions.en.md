---
title: Transactions
slug: transactions
section: spring
description: "Learn transactions by tracing order 12 and amount 100 so the order and the payment commit or roll back together."
tags: [transaction, commit, rollback]
---

## Introduction

Transactions is a rule you should be able to say out loud in a backend interview. A transaction means several database writes are one group: either all of them commit, or all of them roll back. A picture that helps: the cash box and the receipt book update together. If one changes and the other does not, the books break. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Commit and rollback, Transactional boundary, A money example, and Isolation in plain words. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: calling a transactional method from inside the same class can skip the proxy, so no transaction starts. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Commit and rollback

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Commit and rollback
subtitle: Like Razorpay showing payment for order 12 matching the amount
nodes: Order | Payment | Commit
captions: 100 | 100 | both stay
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. Commit happens when both writes succeed inside one transaction. | focus: 0
step: 2. Payment | Move to Payment and run the sample. For order 12, amount 100 and payment 100 are equal, so the result is commit. | focus: 1
step: 3. Commit | On the last node Commit, check the boundary. If one write already committed on another connection, rollback cannot erase it. | focus: 2
:::

Learn the rule by executing it once. Commit means every change in the group is final. Rollback means every change in the group is removed. The execution is small on purpose: order 12, amount 100. When the order amount is 100 and the payment is 100, order 12 commits. After that execution, Commit and rollback is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the process crashes before commit, a half-finished write should not remain. If you describe only the green case, a reviewer will ask what Commit and rollback does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Both rows commit

:::steps
title: Both rows commit
subtitle: Like Razorpay and Both rows commit
nodes: Order | Payment | Commit
captions: 100 | 100 | both stay
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. Commit happens when both writes succeed inside one transaction. | focus: 0
step: 2. Payment | Move to Payment and run the sample. For order 12, amount 100 and payment 100 are equal, so the result is commit. | focus: 1
step: 3. Commit | On the last node Commit, check the boundary. If one write already committed on another connection, rollback cannot erase it. | focus: 2
:::

Both rows commit means this in plain words. Commit happens when both writes succeed inside one transaction. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For order 12, amount 100 and payment 100 are equal, so the result is commit. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Both rows commit is the case people skip. If one write already committed on another connection, rollback cannot erase it. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name Both rows commit tied to order 12 and amount 100 so the revision stays concrete.

This program shows Both rows commit with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java TxBothRows.java run
public class TxBothRows {
    public static void main(String[] args) {
        // concept-model commits when the payment matches amount 100
        int orderAmount = 100;
        int payment = 100;
        System.out.println(orderAmount == payment ? "commit order 12" : "rollback order 12");
    }
}
```

**Expected output**

```output
commit order 12
```

### 1.2 Short payment rolls back

:::steps
title: Short payment rolls back
subtitle: Like Razorpay and Short payment rolls back
nodes: Order | Pay | Rollback
captions: 100 | 90 | both gone
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount. | focus: 0
step: 2. Pay | Move to Pay and run the sample. Order 12 has amount 100 and the payment is 90, so the result is rollback and the order row does not remain. | focus: 1
step: 3. Rollback | On the last node Rollback, check the boundary. Deleting only the payment row is not a rollback if the order row was already committed. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 has amount 100 and the payment is 90, so the result is rollback and the order row does not remain. Call this part Short payment rolls back. Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Deleting only the payment row is not a rollback if the order row was already committed. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Short payment rolls back unfinished if you skip that line.

This program shows Short payment rolls back with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java TxShortPay.java run
public class TxShortPay {
    public static void main(String[] args) {
        // concept-model rolls back when the payment is 90 and the order amount is 100
        int orderAmount = 100;
        int payment = 90;
        System.out.println(payment == orderAmount ? "commit order 12" : "rollback order 12");
    }
}
```

**Expected output**

```output
rollback order 12
```

## 2. Transactional boundary

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Transactional boundary
subtitle: Like Razorpay showing two writes for order 12 inside one method
nodes: Start | Write | End
captions: open tx | order and pay | commit
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. Both writes should live in the method that carries the transactional annotation, so there is one boundary. | focus: 0
step: 2. Write | Move to Write and run the sample. The order row and the payment row for order 12 and amount 100 are written in that same method. | focus: 1
step: 3. End | On the last node End, check the boundary. Two separate methods without a shared transaction create two commits. | focus: 2
:::

Hold the helper story to one order. The boundary is the method that opens a transaction when it starts and commits or rolls back when it ends. Do the arithmetic or the status check out loud. The service method for order 12 writes the order row and the payment row for amount 100 inside one boundary. That concrete line is the whole point of studying Transactional boundary with amount 100.

Before you close the page, say the break without looking. If you call the inner method through this instead of from outside, the annotation does not run. Then say the success sample again: order 12, amount 100, under the name Transactional boundary. If either sentence is missing, the revision is not done.

### 2.1 One method, two writes

:::steps
title: One method, two writes
subtitle: Like Razorpay and One method, two writes
nodes: Start | Write | End
captions: open tx | order and pay | commit
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. Both writes should live in the method that carries the transactional annotation, so there is one boundary. | focus: 0
step: 2. Write | Move to Write and run the sample. The order row and the payment row for order 12 and amount 100 are written in that same method. | focus: 1
step: 3. End | On the last node End, check the boundary. Two separate methods without a shared transaction create two commits. | focus: 2
:::

Read this as a bug you want to prevent. Both writes should live in the method that carries the transactional annotation, so there is one boundary. The safe walk uses order 12 and amount 100. The order row and the payment row for order 12 and amount 100 are written in that same method. That is One method, two writes with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Two separate methods without a shared transaction create two commits. Keep amount 100 as the good input for One method, two writes, then show the input that must not follow the same branch. That pair is the answer. Keep the name One method, two writes tied to order 12 and amount 100 so the revision stays concrete.

### 2.2 Self invocation

:::steps
title: Self invocation
subtitle: Like Razorpay and Self invocation
nodes: Outside | This | Proxy
captions: starts tx | skips tx | no boundary
pill: ok | focus
step: 1. Outside | Put order 12 and amount 100 on the node Outside. Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped. | focus: 0
step: 2. This | Move to This and run the sample. If the inner method for order 12 and amount 100 runs through this, no transaction starts and a partial write can remain. | focus: 1
step: 3. Proxy | On the last node Proxy, check the boundary. Catch this bug in a test: after an exception the row count should be 0, not 1. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If the inner method for order 12 and amount 100 runs through this, no transaction starts and a partial write can remain. On the right write the name Self invocation. Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Catch this bug in a test: after an exception the row count should be 0, not 1. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Self invocation.

## 3. A money example

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: A money example
subtitle: Like Razorpay showing amount 100 and payment 100 for order 12
nodes: Need | Paid | Keep
captions: 100 | 100 | commit
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. Equal amounts mean the payment gave what the order asked. Only then should both rows remain. | focus: 0
step: 2. Paid | Move to Paid and run the sample. Order 12 amount 100 and payment 100 match, so the outcome is commit order 12. | focus: 1
step: 3. Keep | On the last node Keep, check the boundary. Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Amount 100 with payment 100 is a commit. Payment 90 is a rollback. Keep order 12 and amount 100 as the sample beside this case. Call this part A money example. Keep money writes in one transaction. An order without a payment, or a payment without an order, is a wrong book. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you send the email before rollback finishes, the user sees success when the database has no row. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A money example unfinished if you skip that line.

### 3.1 Equal amounts

:::steps
title: Equal amounts
subtitle: Like Razorpay and Equal amounts
nodes: Need | Paid | Keep
captions: 100 | 100 | commit
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. Equal amounts mean the payment gave what the order asked. Only then should both rows remain. | focus: 0
step: 2. Paid | Move to Paid and run the sample. Order 12 amount 100 and payment 100 match, so the outcome is commit order 12. | focus: 1
step: 3. Keep | On the last node Keep, check the boundary. Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away. | focus: 2
:::

A reviewer asks what Equal amounts changes for a single request. Equal amounts mean the payment gave what the order asked. Only then should both rows remain. You answer with the sample, not with a diagram full of arrows. Order 12 amount 100 and payment 100 match, so the outcome is commit order 12. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Equal amounts. Then apply this break: Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away. Both checks belong in the spoken answer.

### 3.2 Short payment

:::steps
title: Short payment
subtitle: Like Razorpay and Short payment
nodes: Need | Paid | Undo
captions: 100 | 90 | rollback
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. A short payment means the group failed. Do not leave the order row committed alone. | focus: 0
step: 2. Paid | Move to Paid and run the sample. When payment 90 arrives against amount 100, the outcome is rollback for order 12. | focus: 1
step: 3. Undo | On the last node Undo, check the boundary. Showing a success screen and rolling back later is a lie. The database result comes first, then the screen. | focus: 2
:::

Learn the rule by executing it once. A short payment means the group failed. Do not leave the order row committed alone. The execution is small on purpose: order 12, amount 100. When payment 90 arrives against amount 100, the outcome is rollback for order 12. After that execution, Short payment is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Showing a success screen and rolling back later is a lie. The database result comes first, then the screen. If you describe only the green case, a reviewer will ask what Short payment does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Isolation in plain words

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Isolation in plain words
subtitle: Like Razorpay showing order 12 not seeing a half-written row
nodes: Write | Other | Rollback
captions: uncommitted 100 | reads it | value vanishes
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. A dirty read happens when another transaction reads your amount before you commit. | focus: 0
step: 2. Other | Move to Other and run the sample. Order 12 amount 100 is still in an open transaction. If another request reads 100 and you roll back, it read a lie. | focus: 1
step: 3. Rollback | On the last node Rollback, check the boundary. Do not run a report on a dirty read, because the total can vanish later. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If order 12 with amount 100 is not committed yet, another request should not read it. On the right write the name Isolation in plain words. Isolation says how much of another transaction's unfinished changes this transaction can see. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A dirty read means you read data from another transaction that can still roll back. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Isolation in plain words.

### 4.1 Dirty read

:::steps
title: Dirty read
subtitle: Like Razorpay and Dirty read
nodes: Write | Other | Rollback
captions: uncommitted 100 | reads it | value vanishes
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. A dirty read happens when another transaction reads your amount before you commit. | focus: 0
step: 2. Other | Move to Other and run the sample. Order 12 amount 100 is still in an open transaction. If another request reads 100 and you roll back, it read a lie. | focus: 1
step: 3. Rollback | On the last node Rollback, check the boundary. Do not run a report on a dirty read, because the total can vanish later. | focus: 2
:::

Separate the word from the effect. The word is Dirty read. The effect on the sample is next. A dirty read happens when another transaction reads your amount before you commit. Order 12 amount 100 is still in an open transaction. If another request reads 100 and you roll back, it read a lie. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Do not run a report on a dirty read, because the total can vanish later. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Dirty read must handle.

### 4.2 Read committed

:::steps
title: Read committed
subtitle: Like Razorpay and Read committed
nodes: Commit | Reader | Stable
captions: then visible | sees final | no dirty
pill: ok | focus
step: 1. Commit | Put order 12 and amount 100 on the node Commit. Read committed means a reader sees only data that has been committed, not a half-finished write. | focus: 0
step: 2. Reader | Move to Reader and run the sample. Amount 100 for order 12 becomes visible to another request only after commit, not before. | focus: 1
step: 3. Stable | On the last node Stable, check the boundary. Read committed does not fully stop phantoms. Counting twice can include a new row that arrived in between. | focus: 2
:::

Hold the helper story to one order. Read committed means a reader sees only data that has been committed, not a half-finished write. Do the arithmetic or the status check out loud. Amount 100 for order 12 becomes visible to another request only after commit, not before. That concrete line is the whole point of studying Read committed with amount 100.

Before you close the page, say the break without looking. Read committed does not fully stop phantoms. Counting twice can include a new row that arrived in between. Then say the success sample again: order 12, amount 100, under the name Read committed. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Commit happens when both writes succeed inside one transaction. | Commit happens when both writes succeed inside one transaction.
line: Rollback happens when a rule inside the group breaks, such as a. | Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount.
line: Both writes should live in the method that carries the transactional annotation,. | Both writes should live in the method that carries the transactional annotation, so there is one boundary.
line: Self invocation means a class calls its own method through this The. | Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped.
line: Equal amounts mean the payment gave what the order asked Only then. | Equal amounts mean the payment gave what the order asked. Only then should both rows remain.
line: A short payment means the group failed Do not leave the order. | A short payment means the group failed. Do not leave the order row committed alone.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Commit and rollback.** Both rows commit means this in plain words. Commit happens when both writes succeed inside one transaction. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For order 12, amount 100 and payment 100 are equal, so the result is commit. If you cannot recompute that by hand, the definition is still foggy.
- **2. Transactional boundary.** Read this as a bug you want to prevent. Both writes should live in the method that carries the transactional annotation, so there is one boundary. The safe walk uses order 12 and amount 100. The order row and the payment row for order 12 and amount 100 are written in that same method. That is One method, two writes with the numbers still visible, not a definition floating alone.
- **3. A money example.** A reviewer asks what Equal amounts changes for a single request. Equal amounts mean the payment gave what the order asked. Only then should both rows remain. You answer with the sample, not with a diagram full of arrows. Order 12 amount 100 and payment 100 match, so the outcome is commit order 12. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Isolation in plain words.** Separate the word from the effect. The word is Dirty read. The effect on the sample is next. A dirty read happens when another transaction reads your amount before you commit. Order 12 amount 100 is still in an open transaction. If another request reads 100 and you roll back, it read a lie. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Both rows commit using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Commit happens when both writes succeed inside one transaction. Sample: For order 12, amount 100 and payment 100 are equal, so the result is commit.

1. Write the inputs: order id 12 and amount 100. The node Order holds that sample.
2. Apply the rule: Commit happens when both writes succeed inside one transaction.
3. Compute the sample result: For order 12, amount 100 and payment 100 are equal, so the result is commit.
4. After that, write the boundary: If one write already committed on another connection, rollback cannot erase it.

**Edges:** Boundary: If one write already committed on another connection, rollback cannot erase it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Short payment rolls back. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount. Sample: Order 12 has amount 100 and the payment is 90, so the result is rollback and the order row does not remain.

1. Write the inputs: order id 12 and amount 100. The node Order holds that sample.
2. Apply the rule: Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount.
3. Compute the sample result: Order 12 has amount 100 and the payment is 90, so the result is rollback and the order row does not remain.
4. After that, write the boundary: Deleting only the payment row is not a rollback if the order row was already committed.

**Edges:** Boundary: Deleting only the payment row is not a rollback if the order row was already committed. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does One method, two writes change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Both writes should live in the method that carries the transactional annotation, so there is one boundary. Sample: The order row and the payment row for order 12 and amount 100 are written in that same method.

1. Write the inputs: order id 12 and amount 100. The node Start holds that sample.
2. Apply the rule: Both writes should live in the method that carries the transactional annotation, so there is one boundary.
3. Compute the sample result: The order row and the payment row for order 12 and amount 100 are written in that same method.
4. After that, write the boundary: Two separate methods without a shared transaction create two commits.

**Edges:** Boundary: Two separate methods without a shared transaction create two commits. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Self invocation by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped. Sample: If the inner method for order 12 and amount 100 runs through this, no transaction starts and a partial write can remain.

1. Write the inputs: order id 12 and amount 100. The node Outside holds that sample.
2. Apply the rule: Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped.
3. Compute the sample result: If the inner method for order 12 and amount 100 runs through this, no transaction starts and a partial write can remain.
4. After that, write the boundary: Catch this bug in a test: after an exception the row count should be 0, not 1.

**Edges:** Boundary: Catch this bug in a test: after an exception the row count should be 0, not 1. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Equal amounts, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Equal amounts mean the payment gave what the order asked. Only then should both rows remain. Sample: Order 12 amount 100 and payment 100 match, so the outcome is commit order 12.

1. Write the inputs: order id 12 and amount 100. The node Need holds that sample.
2. Apply the rule: Equal amounts mean the payment gave what the order asked. Only then should both rows remain.
3. Compute the sample result: Order 12 amount 100 and payment 100 match, so the outcome is commit order 12.
4. After that, write the boundary: Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away.

**Edges:** Boundary: Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Short payment to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: A short payment means the group failed. Do not leave the order row committed alone. Sample: When payment 90 arrives against amount 100, the outcome is rollback for order 12.

1. Write the inputs: order id 12 and amount 100. The node Need holds that sample.
2. Apply the rule: A short payment means the group failed. Do not leave the order row committed alone.
3. Compute the sample result: When payment 90 arrives against amount 100, the outcome is rollback for order 12.
4. After that, write the boundary: Showing a success screen and rolling back later is a lie. The database result comes first, then the screen.

**Edges:** Boundary: Showing a success screen and rolling back later is a lie. The database result comes first, then the screen. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Transactions. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Razorpay.

## Q&A

:::qa
What is One method, two writes, in one definition a fresher can repeat?
---
Both writes should live in the method that carries the transactional annotation, so there is one boundary. The sample for this answer is order 12 with amount 100. The order row and the payment row for order 12 and amount 100 are written in that same method. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Two separate methods without a shared transaction create two commits. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Self invocation on order 12 with amount 100?
---
Self invocation means a class calls its own method through this. The proxy is not in the middle, so the annotation is skipped. The sample for this answer is order 12 with amount 100. If the inner method for order 12 and amount 100 runs through this, no transaction starts and a partial write can remain. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Catch this bug in a test: after an exception the row count should be 0, not 1. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Equal amounts?
---
Equal amounts mean the payment gave what the order asked. Only then should both rows remain. The sample for this answer is order 12 with amount 100. Order 12 amount 100 and payment 100 match, so the outcome is commit order 12. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not compare money with a binary float. Keep money in integer minor units so 0.1 and 0.2 errors stay away. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Short payment?
---
A short payment means the group failed. Do not leave the order row committed alone. The sample for this answer is order 12 with amount 100. When payment 90 arrives against amount 100, the outcome is rollback for order 12. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Showing a success screen and rolling back later is a lie. The database result comes first, then the screen. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Both rows commit?
---
Commit happens when both writes succeed inside one transaction. The sample for this answer is order 12 with amount 100. For order 12, amount 100 and payment 100 are equal, so the result is commit. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If one write already committed on another connection, rollback cannot erase it. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Short payment rolls back, and why those numbers?
---
Rollback happens when a rule inside the group breaks, such as a payment that is less than the amount. The sample for this answer is order 12 with amount 100. Order 12 has amount 100 and the payment is 90, so the result is rollback and the order row does not remain. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Deleting only the payment row is not a rollback if the order row was already committed. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

