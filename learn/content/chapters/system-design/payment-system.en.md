---
title: Payment system
slug: payment-system
section: system-design
description: Lines 500, -500, 200, and -200 sum to 0. Keys 1, 1, and 2 produce 2 charges.
tags: [ledger, idempotency, webhook]
template: concept
code: java
---

## Why it matters

Mark a fee paid as soon as you send the request, and the user gets a receipt before any money has moved. Run that same request twice on a retry, and the money is taken twice. An interviewer asks for a payment. This is a fee payment, not a bank's internal ledger, and this lesson is our own model. Where you'll see this in a real job: a retry and a webhook both arrive on the same key, so the second call does not create a new charge. In this lesson the lines 500, -500, 200, and -200 sum to 0. Keys 1, 1, and 2 produce 2 charges. This is not a fee amount measured on a product.

## Definition

Double-entry means every movement is two lines that sum to zero: the student account and the fee account. A PSP, the payment service provider, is the outside service that actually moves card money. We do not store the card. We store our payment id and their reference. An idempotency key means the same key does not create a second charge. A webhook is the PSP calling us later, with success or failure. Reconciliation compares our ledger with the PSP report and lists the rows that disagree.

Think of a cash book. One page is the student, and the other page is the fee. The two lines of one movement have to sum to zero. If the sum is not zero, a line is missing.

A tiny example: 500 and -500, then 200 and -200, and the sum is 0. Keys 1, 1, and 2 produce 2 charges, because the second 1 is the same attempt.

## How it works

### The ledger sum

Each transfer is two lines. 500 leaves the student account, and 500 arrives in the fee account. The lines are +500 and -500. The second transfer is +200 and -200. `LedgerSum` adds these four. 500 plus -500 equals 0. 0 plus 200 equals 200. 200 plus -200 equals 0. The print is 0. A sum of 0 means the second line of each movement is present. If the sum is not 0, a line is missing. Remove -200 and the leftover sum is 200, which means the ledger is wrong. Do not ship a book whose lines do not balance. 500 and 200 are lesson amounts. Do not call them a number from a fee schedule.

The two lines are the two sides of one transfer. Together the money moved from the student account to the fee account, and it did not vanish. That is double-entry.

### The PSP, the key, and the webhook

The PSP is the outside service. The card number goes there. Our store does not keep the card. We keep our own payment id, and we keep their reference, so a later report can meet that same payment. Sending the request is not success. The PSP may still be deciding, or the network may have broken in the middle.

An idempotency key recognizes the same attempt. `ChargeOnce` keeps keys 1, 1, and 2. The length of seen is 3, indexes 0, 1, and 2. Key 1 arrives first, seen is empty, and charges becomes 1. Key 1 arrives again, seen is filled, so skip. Key 2 arrives, and charges becomes 2. The print is 2. The second 1 is not a new charge. It is a retry of the first attempt. A key of 3 or more does not fit in this toy array. The lesson keys are 1 and 2. The length 3 is a limit, not a real key store.

A webhook is the call the PSP makes later, with success or failure. The same webhook can arrive twice, so the key collapses that too. Do not write a second success as a second payment. The key applies to the charge and to the webhook. The rule in both places is the same: the first time does the work, and the second time returns the same result.

### Reconciliation, and when the fee is paid

Reconciliation puts our ledger beside the PSP report and lists the rows that disagree. A row only on our side, or a row only on their side, is the work list. Do not delete a line until you know which side is missing. The sum check is local. The report check is against the PSP. They are separate. The local sum can be 0 and the report can still lack that payment, if the PSP refused it.

Do not mark the fee paid when you only sent the request. Mark it paid when the ledger line and the PSP success both exist. A receipt on the request alone tells a lie. The ledger alone, with no PSP success, can mean we wrote the lines and they never moved the money. Their success alone, with no line of ours, leaves the report apart from our book. The fee is paid when both exist.

Tell this design in the interview order from the interview-framework chapter, which comes earlier. Requirements: a fee payment, and the card is not stored here. Numbers: the lines sum to 0, and keys 1, 1, and 2 produce 2 charges. Diagram: API, ledger, PSP, webhook. Deep dive: `LedgerSum` and `ChargeOnce`. Trade-off: marking paid on the request is fast and wrong, and waiting for both sides is slower and right.

:::diagram
title: The fee is paid when both sides agree
caption: The API writes two ledger lines. The PSP moves the card money. The webhook later reports success or failure, and the same key collapses a second call.
lane: API | ledger | PSP | webhook
:::

| | our ledger | PSP charge |
| --- | --- | --- |
| What it is | Two lines for the student and the fee, summing to 0 | The outside movement of card money |
| Who writes it | Our API, on a transfer | The PSP, when it moves the card |
| How a retry behaves | The same key does not create a second pair of lines | The same key does not create a second charge |
| When you trust it | When the sum is 0 and the success exists too | When their reference meets our payment id |
| Common pitfall | Marking paid on the request alone | Keeping the card number in our store |

Which one should I pick? You keep both. The ledger is our book. The PSP charge is their movement of card money. Trust the fee as paid when a balanced line and a PSP success both exist. A retry hits the idempotency key, not a second pair of lines. Do not keep the card in the store.

## Example

The ledger sum first. Then the charges. Guess: 0, then 2.

```java LedgerSum.java run
public class LedgerSum {
    public static void main(String[] args) {
        // each transfer is a debit and a credit
        int[] lines = {500, -500, 200, -200};
        int sum = 0;
        for (int line : lines) sum += line;
        System.out.println(sum);
    }
}
```

**Expected output**

```output
0
```

```java ChargeOnce.java run
public class ChargeOnce {
    public static void main(String[] args) {
        // key 1 is retried and must charge once
        int[] keys = {1, 1, 2};
        int[] seen = new int[3];
        int charges = 0;
        for (int key : keys) {
            if (seen[key] == 0) {
                seen[key] = 1;
                charges += 1;
            }
        }
        System.out.println(charges);
    }
}
```

**Expected output**

```output
2
```

`LedgerSum` sets the lines to 500, -500, 200, and -200, and starts sum at 0. Adding 500 makes 500. Adding -500 makes 0. Adding 200 makes 200. Adding -200 makes 0. The print is 0. There are two transfers, and each pair balances. `ChargeOnce` keeps keys 1, 1, and 2. The first 1 fills seen and sets charges to 1. The second 1 is skipped. Key 2 sets charges to 2. The print is 2. Three keys are visible, and the charges are two, because the middle 1 is the same attempt.

Try it yourself. If -200 is missing, what is the sum? The file prints 0.

:::answer
200. 500 and -500 make 0, and 200 is left alone, because its second line is missing. The sum is not 0, so the ledger is wrong. The file keeps -200, so the four lines sum to 0 and the print is 0.
:::

## Common mistakes

- Marking the fee paid as soon as the request is sent.
- Keeping the card number in our store. The PSP moves the money.
- Creating a second charge for the same idempotency key.
- Treating the same webhook as a second success.
- Calling the ledger fine when the sum is not 0.

## Summary

- **Double-entry.** 500, -500, 200, and -200 sum to 0. If the sum is not 0, a line is missing.
- **PSP.** The card moves outside. We keep our payment id and their reference.
- **Key.** Keys 1, 1, and 2 produce 2 charges, because the second 1 is the same attempt.
- **Webhook.** The same call can arrive twice, and the key collapses it to one result as well.
- **Paid.** The fee is paid when the ledger line and the PSP success both exist, not when the request is sent.

This course ends on this case. The interview-framework chapter comes earlier, and that is where the answer order lives: requirements, numbers, diagram, deep dive, trade-off. Reuse that order on this payment design.

## Practice

1. Why is `LedgerSum` 0, and what happens if -200 is missing?

:::answer
The four lines are two transfers, each pair sums to zero, and so the total is 0. Remove -200 and 500, -500, and 200 remain, and the sum is 200. That 200 is a missing credit. The ledger is wrong. The file keeps the full pair, so the print is 0.
:::

2. Why does `ChargeOnce` print 2 when there are three keys?

:::answer
The keys are 1, 1, and 2. The first 1 creates a charge. The second 1 is already in seen, so it is skipped. Key 2 is the second charge. The print is 2. The same rule applies to a webhook. The second call does not take new money.
:::

## Interview Q&A

:::qa
Why must the ledger sum to 0?
---
Double-entry writes every movement as two lines, the student account and the fee account. +500 and -500 are one transfer. +200 and -200 are the second. `LedgerSum` adds the four and prints 0. If the sum is not 0, a line is missing. Remove -200 and the sum becomes 200, and that ledger is wrong. 500 and 200 are lesson amounts, not a claim from a fee schedule.
:::

:::qa
How do keys 1, 1, and 2 become 2 charges?
---
An idempotency key recognizes the same attempt. `ChargeOnce` grows the charge on the first 1 and skips the second 1. Key 2 is a new charge. The print is 2. Of the three calls, the middle one is a retry. The seen array has length 3, a limit of this toy, and keys 1 and 2 fit in it. Do not build a new ledger pair for the second call. The same key also collapses a second delivery of the webhook.
:::

:::qa
When do you mark the fee paid?
---
Do not mark it paid when you only sent the request. At that moment you do not know whether the PSP moved the money. Mark it paid when the ledger line exists and the PSP success exists too. Our lines alone, with no success from them, can mean we wrote and they never charged. Their success alone, with no line of ours, leaves the report apart from the book. Reconciliation shows the rows that do not match on both sides.
:::

:::qa
Where does the card stay, and why is this not a bank ledger?
---
The PSP moves the card money. We do not store the card. We keep our payment id and their reference, so a report can meet that payment. This is a model of a fee payment, and it is not a bank's internal ledger. In an interview, tell your own diagram: API, ledger, PSP, webhook. The order is the one the interview-framework chapter gives earlier: requirements, numbers, diagram, deep dive, trade-off.
:::
