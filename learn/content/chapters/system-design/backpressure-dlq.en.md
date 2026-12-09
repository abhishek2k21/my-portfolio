---
title: "Backpressure and dead-letter queues"
slug: backpressure-dlq
section: system-design
description: "Capacity 4 and 6 arrivals reject 2. Failure counts 1, 3, 0, and 5 with a limit of 3 move 2."
tags: ["backpressure","dlq","poison"]
template: concept
code: java
---

## Why it matters

A fast producer and a slow consumer build a line. If that line has no maximum, it grows until memory fails, and the producer never hears that it should slow down. An interviewer asks what the producer feels when the line is full, and what you do with a message that fails every time. Where you'll see this in a real job: a burst of jobs must not fill the process, and one bad job must not freeze every job behind it. The lesson assumption is capacity 4 with 6 arrivals, so 2 are rejected, and failure counts 1, 3, 0, and 5 with a limit of 3, so 2 move aside. These are not a queue's measured rates.

## Definition

Backpressure is the signal that tells a fast producer to slow down. A bounded queue has a maximum depth. When arrivals pass that depth, the extra jobs are rejected, and the producer learns the line is full. A poison message fails every time. If it stays at the head and you retry it forever, nobody behind it moves. After a failure limit, you move it to a dead-letter queue, a side line for messages you will look at later.

Picture a shelf with four slots. Six boxes arrive. Two have nowhere to sit, so the person carrying them has to stop. One box that will not fit no matter how you turn it should leave the shelf, or every box behind it waits.

A tiny example: capacity 4 and 6 arrivals reject 2, and `BoundReject` prints 2. Failure counts 1, 3, 0, and 5 with a limit of 3 move the two counts that reach 3, and `PoisonMove` prints 2.

## How it works

### A line that can say no

A fast producer and a slow consumer make a line of waiting jobs. An unbounded queue has no maximum depth. Every send is accepted, so the producer feels success and keeps going. The line grows until memory fails. A bounded queue stops at a capacity. Here the capacity is 4 and 6 jobs arrive, so `arrivals - capacity` is 2. `BoundReject` prints 2. That rejection is backpressure. The producer learns it must slow down, instead of the line growing forever. Some systems make the sender wait instead of rejecting. Both tell the producer the line is full. This lesson rejects, and the print is the rejected count.

Load shedding is a different choice on a full system. You drop low-priority work on purpose so the important work still fits. Low-priority means work a caller can miss, such as a status ping. A payment should not vanish quietly. Shedding is a choice about what to drop. The reject in this file is a count of arrivals that did not fit, not a ranking of jobs. Capacity 4 and 4 arrivals reject 0, because nothing is left over. The file uses 6 arrivals, so it prints 2. These are lesson assumptions, not a measured reject rate.

### The message that blocks the head

A poison message fails every time. It is not a short blip that a later try would fix. If you retry it at the head forever, the messages behind it never move. That stall is head-of-line blocking: the first message holds the rest of the line. A failure limit stops that loop. Here the counts are 1, 3, 0, and 5, and the limit is 3. A count moves when it is at least 3. The count 1 is still under the limit, so it can be tried again. The count 0 has not failed. The counts 3 and 5 have reached the limit, so two messages move. `PoisonMove` prints 2.

A dead-letter queue, a DLQ, is the side line those messages move to. The main line can take new work. You look at the side line later, when you know why the message failed. Replay means putting a fixed message back on the main line. Do not replay before you know why it failed. The same poison, sent back too soon, fails again and can block the head again. The limit of 3 is a lesson input. Raise it and fewer counts move. Lower it and the count of 1 would move too.

:::diagram
title: Two arrivals bounce, two failures leave
caption: Capacity 4 rejects 2 of 6 arrivals, and a message whose failures reach 3 leaves the main line for the DLQ.
lane: producer | bounded queue | consumer | DLQ
:::

| | unbounded queue | bounded reject | dead-letter queue |
| --- | --- | --- | --- |
| What it is | A line with no maximum depth | A line that stops at a capacity and refuses the rest | A side line for messages past the failure limit |
| What the producer feels | Every send is accepted, so it never slows down | Rejection, the signal to slow down | The main line can take new work once the poison message leaves |
| What happens to a poison message | It can sit at the head and be retried forever | A full line rejects new arrivals, and the poison message can still block the head | After the limit, it moves aside so the messages behind it can run |
| When to use | A short burst you can absorb, with a separate alarm | A producer that can slow down or try later | A message that fails every time and must not block the line |
| Common pitfall | The line grows until memory fails | Treating the reject as a mystery with no plan to try later | Replaying the message before you know why it failed |

Which one should I pick? Pick a bounded reject when the producer can slow down or the caller can try later. Pick a dead-letter queue when a message has failed past the limit and must leave the head. An unbounded line fits only a short burst you can absorb, and it still needs an alarm. `BoundReject` prints 2. `PoisonMove` prints 2. Change the capacity or the limit and the prints change.


## Example

The reject first. Then the move. Guess: 2, then 2.

```java BoundReject.java run
public class BoundReject {
    public static void main(String[] args) {
        // capacity 4, six arrivals, the rest are rejected
        int capacity = 4;
        int arrivals = 6;
        int rejected = arrivals - capacity;
        System.out.println(rejected);
    }
}
```

**Expected output**

```output
2
```

Line by line, `capacity` is 4, the maximum depth. `arrivals` is 6. `rejected` is `arrivals - capacity`, so 6 - 4, which is 2. `println` prints 2. The comment says the rest are rejected. That 2 is the backpressure signal: the producer learns it must slow down. Four arrivals into the same capacity would reject 0.

```java PoisonMove.java run
public class PoisonMove {
    public static void main(String[] args) {
        // move a message once its failures reach 3
        int[] failures = {1, 3, 0, 5};
        int limit = 3;
        int moved = 0;
        for (int count : failures) if (count >= limit) moved += 1;
        System.out.println(moved);
    }
}
```

**Expected output**

```output
2
```

Line by line, `failures` holds 1, 3, 0, and 5. `limit` is 3. `moved` starts at 0. The loop looks at each count and adds 1 when the count is at least the limit. The count 3 qualifies, and the count 5 qualifies, so `moved` becomes 2. The counts 1 and 0 stay. `println` prints 2. Those two messages leave the head for the side line.

Try it yourself. Capacity 4 and 4 arrivals reject how many?

:::answer
0. Four minus four is 0, so nothing is left over and the producer gets no reject. The file uses 6 arrivals, and `BoundReject` prints 2. The poison counts are a separate print: 1, 3, 0, and 5 against a limit of 3 still move 2.
:::


## Common mistakes

- Calling an unbounded line safe. The producer never slows down, and the line grows until memory fails.
- Treating the reject of 2 as a mystery. Capacity 4 and 6 arrivals leave 2, and that gap is the signal.
- Retrying a poison message at the head forever. Counts 3 and 5 have reached the limit of 3 and should move.
- Replaying a message before you know why it failed. The same failure can block the head again.
- Calling either printed 2 a measured rate from a queue. The inputs are lesson assumptions.

## Summary

- **Bound.** Capacity 4 and 6 arrivals reject 2, and `BoundReject` prints 2.
- **Signal.** That rejection tells the producer to slow down, instead of the line growing forever.
- **Poison.** A message that fails every time must not sit at the head, or nothing behind it moves.
- **Limit.** Counts 1, 3, 0, and 5 with a limit of 3 move the two that are at least 3.
- **Replay.** Put a fixed message back on the main line only after you know why it failed.

A bounded queue is one pipe. The next chapter is Event-driven architecture. It is about many services reacting to events, and the outbox that keeps the database and the event together.

## Practice

1. What does `BoundReject` print, and what do 4 arrivals into capacity 4 reject?

:::answer
2. Arrivals are 6 and capacity is 4, so 6 - 4 is 2. That reject is the signal to slow down. Four arrivals into the same capacity reject 0, because nothing is left over. The file prints 2 because the arrivals in the file are 6.
:::


2. How many of 1, 3, 0, and 5 move when the limit is 3, and when is replay safe?

:::answer
2. The counts 3 and 5 are at least 3, so `PoisonMove` adds 1 twice and prints 2. The counts 1 and 0 stay on the main line. Replay is safe only after you know why the message failed. Sending the same poison back too soon lets it block the head again.
:::


## Interview Q&A

:::qa
Why is the reject of 2 called backpressure?
---
A bounded queue has a maximum depth. Capacity 4 cannot hold 6 arrivals, so 2 are rejected, and `BoundReject` prints 2. The producer learns it must slow down, instead of the line growing forever. An unbounded line accepts every send, so the producer never hears the problem until memory fails. Waiting instead of rejecting is another way to push back. This lesson's signal is the reject, and the print is 2.
:::


:::qa
Why must a poison message leave the head?
---
A poison message fails every time, not once and then recover. Retry it at the head forever and the messages behind it never move. That is head-of-line blocking: the first message holds the line. After a failure limit, move it to a dead-letter queue, a side line you look at later. Counts 1, 3, 0, and 5 with a limit of 3 move the two that are at least 3. `PoisonMove` prints 2. The count 1 can still be tried.
:::


:::qa
How is load shedding different from this reject?
---
Load shedding drops low-priority work on purpose when the system is full, so important work still fits. Low-priority means work a caller can miss, such as a status ping. A payment should not disappear quietly. The reject in `BoundReject` is not a ranking. It is arrivals minus capacity, 6 minus 4, which prints 2. Shedding chooses what to drop. This file counts what did not fit.
:::


:::qa
When is it safe to replay a message from the side line?
---
Replay means putting a fixed message back on the main line. Do not do that before you know why it failed. The same poison, sent back too soon, fails again and can block the head again. The dead-letter queue holds it aside so the main line moves. Look at the failure, fix the cause, and only then put it back. The limit of 3 and the counts 1, 3, 0, and 5 are lesson inputs, not a measured failure rate.
:::
