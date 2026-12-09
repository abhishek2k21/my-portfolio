---
title: Ticket booking
slug: ticket-booking
section: system-design
description: The seat hold in this lesson is 120 seconds. On one seat the first buyer gets 1 and the second gets 0.
tags: [tickets, lock, hold]
template: concept
code: java
---

## Why it matters

Two people buy the same seat when the lock does not land before payment. You cannot stop the second buyer from taking that seat without a hold. Where you'll see this in a real job, a lock with no expiry sticks one seat forever. An interviewer asks what the second buyer gets. In this lesson there is one seat, the first gets 1, and the second gets 0. The hold is 120 seconds. That is not 120 milliseconds.

## Definition

A hold names one buyer on a seat for a short time. Expiry ends that hold. After payment the seat is final. The second buyer gets 0 when the first has already taken the lock. If payment fails, or the time runs out, the seat comes back.

Here is the tiny example. `HoldTime` prints 120. The unit is seconds. `OneSeat` prints 1 on the first line and 0 on the second. If there are two seats, the second buyer can also get 1. This is not the inside of a ticket product.

## How it works

`HoldTime` prints 120. In this lesson the hold on a seat is 120 seconds. Say that line apart in an interview. Say the input, say the unit, and say the operation. Do not call it 120 milliseconds. A second and a millisecond are different units. This is a lesson assumption, not a company dashboard. Do not memorize the number alone, because the print changes as soon as the input changes.

`OneSeat` prints 1 on the first line and 0 on the second. There is one seat. The first buyer takes it. Seats go from 1 to 0. The second buyer gets 0. That is the lock. If there are two seats, the second buyer can also get 1. The 0 from the one-seat case is wrong on that input. Change the input and the print changes. The rule that remains is a subtraction from an available seat.

Payment comes after the hold. On payment success the seat is final. If payment fails, the seat comes back. If the hold ends, the seat comes back too. When 120 seconds pass, the lock ends and the seat is available again. A lock with no expiry removes one seat forever. The user gets stuck in the middle. Expiry is there so a forgotten seat returns to the line.

A double-sell happens when two buyers read the same seat before the lock. Both see it as available. Both write 1. Put the lock first, then payment. In the diagram the buyer, the seat lock, and the payment desk are three separate boxes. The hold on the seat waits for payment, but payment itself is not the lock.

This is not the inside design of a ticket product. 120, 1, and 0 are the inputs of this lesson. Do not claim that some app's hold is these same seconds. Keep your own diagram. Two buyers, one seat, first 1, second 0. Two seats, the second also gets 1.

:::diagram
title: One seat, one lock, then payment
caption: The first buyer holds the only seat. Payment makes it final, and expiry or a failed payment puts the seat back.
lane: buyer | seat lock | payment desk
:::

| | hold | payment |
| --- | --- | --- |
| What it is | The seat for a short time | The seat made final |
| Syntax | HoldTime 120 | success or failure |
| When to use | So two buyers do not take one seat | When the money arrives |
| Speed or memory | 120 seconds | On failure the seat returns |
| Common pitfall | Forgetting expiry | Showing the seat to both before the lock |

Which one should you pick? The lock first, for 120 seconds. Then payment. On failure or expiry the seat comes back. The second buyer gets 0 on one seat. On two seats the second can get 1. This is not the inside flow of a product. A unit of 120 milliseconds is wrong here.

## Example

The hold is 120 seconds. One seat goes to the first of two buyers. The guess is 120, then 1 and 0.

```java HoldTime.java run
public class HoldTime {
    public static void main(String[] args) {
        // the hold lasts 120 seconds in this lesson
        int seconds = 120;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
120
```

```java OneSeat.java run
public class OneSeat {
    public static void main(String[] args) {
        // two buyers, one seat
        int seats = 1;
        int first = seats > 0 ? 1 : 0;
        seats = seats - first;
        int second = seats > 0 ? 1 : 0;
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
1
0
```

There are 120 seconds. They are not 120 milliseconds. The first buyer gets 1. Seats become 0. The second gets 0. The subtraction is the lock. Payment is not in this print. Payment comes later. On failure the seat comes back. Expiry also returns the seat.

Try it yourself. If seats are 2, what is the second line?

:::answer
1. The second buyer takes the seat that remains. The 0 from the one-seat case is wrong on this input. The hold is still 120 seconds, not milliseconds. A double-sell happens when both read before the lock and both write 1.
:::

## Common mistakes

- Calling 120 milliseconds. The unit is seconds.
- Showing one seat to two buyers before the lock, so both write 1.
- Not returning the seat when payment fails.
- Keeping a lock forever with no expiry. After 120 seconds the seat should come back.
- Claiming the inside design of a ticket product.
- Calling 1 and 0 a booking count from a company. On two seats the second does not stay at 0.

## Summary

- **Hold.** In this lesson it is 120 seconds, not milliseconds, and then expiry.
- **One seat.** The first buyer gets 1, seats become 0, and the second gets 0. With two seats the second also gets 1.
- **Payment.** On failure the seat comes back. On success the seat is final.
- **Double-sell.** If both read before the lock, that is the bug, and both write 1.
- **Product.** This is not the inside flow of a ticket app. 120, 1, and 0 are lesson inputs.

## Practice

1. If there are two seats, what does the second buyer get?

:::answer
1. One seat remains, so the second line is 1. The 0 from the one-seat case is wrong on this input. The hold stays 120 seconds, not 120 milliseconds. The lock still comes first, so there is no double-sell.
:::

2. What happens to the seat when payment fails?

:::answer
The seat becomes available again. If the hold expires, which means 120 seconds pass, it comes back too. A lock with no expiry sticks the seat forever. On success the seat stays final. That choice is separate from the count of 1 and 0.
:::

## Interview Q&A

:::qa
What is the hold of 120?
---
In this lesson the lock on a seat is 120 seconds. It is not 120 milliseconds. After that, expiry makes the seat available again. Payment arrives in the middle. On failure the seat comes back, and on success the seat is final. Two seats do not change this 120. This is not a number from a ticket product. Change the input and the print changes.
:::

:::qa
Why does the second buyer get 0?
---
There is one seat. The first buyer takes the lock, and the print is 1. Seats become 0, and the second buyer gets 0. If there are two seats, the second can also get 1. A double-sell happens when both read the seat as available before the lock and both write 1. 120 seconds does not create this 0. The lock does.
:::

:::qa
Why are payment and expiry different?
---
A hold only buys time, 120 seconds in this lesson. Payment makes the seat final. If payment fails or 120 seconds pass, the seat comes back. A lock with no expiry removes one seat forever. In the diagram the seat, the lock, and payment are three separate parts. 1 and 0 say which seat was taken, not the result of payment.
:::

:::qa
Why is there no product name?
---
120, 1, and 0 are the inputs of this lesson. Do not claim that the inside hold of a ticket app is this same number. Keep your own diagram. Change the input and the print changes. On two seats the second line becomes 1. The units are seconds and seats, not a company's sales. The mistake of 120 milliseconds is a unit mistake, not a product fact.
:::
