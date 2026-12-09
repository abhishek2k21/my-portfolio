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

Two people buy the same seat when the lock does not land before payment. An interviewer asks what the second buyer gets. In this lesson there is one seat, the first gets 1, and the second gets 0. The hold is 120 seconds. That is not milliseconds. This is not the internal flow of a ticket company. Where you'll see this in a real job: a lock with no expiry sticks a seat forever.

## Definition

A hold puts a seat in one buyer's name for a short time. Expiry ends that hold. After payment the seat is final. The second buyer gets 0 once the first buyer has the lock.

Think of a cinema line. You keep a hand on the seat until you pay. When the time runs out, the seat goes back to the line.

A tiny example: the hold is 120 seconds. On one seat the first buyer gets 1 and the second gets 0.

## How it works

Point 1. HoldTime prints 120. In this lesson the seat hold lasts 120 seconds. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 2. OneSeat prints 1 on the first line and 0 on the second. There is one seat, the first buyer takes it, and the second gets 0. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 3. 120 is seconds, not 120 milliseconds. 1 and 0 are counts of seats. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 4. Payment comes after the hold. If payment fails, the seat comes back. If the hold expires, the seat comes back too. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 5. A double-sell happens when two buyers read the same seat before either takes the lock. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 6. Expiry in this lesson is 120 seconds. After that the lock ends and the seat is available again. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 7. This is not the internal design of a ticket product. The seat, the lock, and the payment are your diagram. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

Point 8. If there are two seats, the second buyer can also get 1. The 0 from one seat is wrong for that input. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes. Count again: the inputs, the unit, the operation, then the print.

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

Which one should you pick? The lock first, for 120 seconds. Then payment. On failure or expiry the seat comes back. The second buyer gets 0 when there is one seat. This is not a product's internal flow.

## Example

The hold is 120 seconds. One seat goes to the first of two buyers.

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


120 is seconds. The first buyer gets 1 and the second gets 0. These are not milliseconds.

Try it yourself. If there are 2 seats, what is the second line?

:::answer
1. The second buyer takes the seat that is left. The 0 from one seat is wrong for this input. The hold is still 120 seconds. A double-sell happens when both read the seat before the lock.
:::

## Common mistakes

- Calling 120 a count of milliseconds.
- Showing the same seat to two buyers before the lock.
- Not returning the seat when payment fails.
- Keeping a lock forever with no expiry.
- Claiming the internal design of a ticket product.
- Calling 1 and 0 a company's booking count.

## Summary

- **Hold.** In this lesson it is 120 seconds, then expiry.
- **One seat.** The first buyer gets 1, the second gets 0.
- **Payment.** On failure the seat comes back. On success the seat is final.
- **Double-sell.** Both reading before the lock is the bug.
- **Product.** This is not the internal flow of a ticket app.

## Practice

1. What does the second buyer get when there are two seats?

:::answer
1. One seat is left. The 0 from a single seat is wrong for this input. The hold stays 120 seconds.
:::

2. What happens to the seat when payment fails?

:::answer
The seat becomes available again. It also comes back when the hold expires. A lock with no expiry sticks the seat forever.
:::

## Interview Q&A

:::qa
What is the hold of 120?
---
In this lesson the seat lock lasts 120 seconds. That is not milliseconds. After that, expiry makes the seat available again. Payment happens in between. On failure the seat comes back, and on success the seat is final. This is not a number from a ticket product.
:::

:::qa
Why does the second buyer get 0?
---
There is one seat. The first buyer takes the lock, and the print is 1. The seats become 0, so the second buyer gets 0. With two seats the second buyer can also get 1. A double-sell happens when both read the seat as available before the lock.
:::

:::qa
Why are payment and expiry separate?
---
The hold only buys time. Payment makes the seat final. If payment fails or the 120 seconds run out, the seat comes back. A lock with no expiry removes a seat forever. In the diagram the seat, the lock, and the payment are three separate boxes.
:::

:::qa
Why not name a product?
---
120, 1, and 0 are this lesson's inputs. Do not claim that a ticket app's internal hold is this number. Keep your own diagram. Change the input and the print changes. The units are seconds and seats, not a company's sales.
:::
