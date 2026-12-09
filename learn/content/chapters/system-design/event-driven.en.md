---
title: "Event-driven architecture"
slug: event-driven
section: system-design
description: "Outbox flags 1, 1, 0, and 1 leave a gap of 1. Version 3 against a known 2 is accepted as 0."
tags: ["events","outbox","schema"]
template: concept
code: java
---

## Why it matters

A service can save its own row and still fail to tell anyone else, or it can tell everyone and then roll the row back. An interviewer asks who decides the next step, and how the row and the event stay together. Where you'll see this in a real job: an order must not exist without its notice, and a listener must not act on a notice for an order that was rolled back. The lesson assumption is four outbox flags, 1, 1, 0, and 1, so the gap is 1, and an event version of 3 against a known version of 2, which is accepted as 0. These are not a product's missing-event rate.

## Definition

In an event-driven design, a service finishes its own write and publishes an event, a record that something happened. Other services react. Choreography means there is no conductor: each service knows which events it cares about and what it will do. Orchestration means one service tells the others the next step, in order. The outbox keeps the row and the event in one database write, so you do not save one and lose the other.

Picture a notice board. Each desk reads the notices it cares about and does its own next task. Nobody walks over and orders the next desk. A supervisor who calls each desk in order is the other shape: easy to follow, and easy to overload.

A tiny example: flags 1, 1, 0, and 1 contain one 0, and `OutboxGap` prints 1. A consumer that knows versions 1 and 2 sees version 3 and does not accept it, so `SchemaFit` prints 0.

## How it works

### No conductor, or one conductor

Choreography has no conductor. Each service knows which events it cares about and what it will do when one arrives. A new service can listen without the others changing. The cost is that the flow is loose and hard to follow. You cannot open one service and see every step. A missed event is quiet: the next desk never heard the notice, and no single place reports that silence.

Orchestration puts one service in charge. That conductor tells the others the next step, in order. The flow is easy to read, because the steps sit in one place. The cost is that the conductor can become the bottleneck, and a single place that must stay up. Every new step is a change to that one service. Choreography stays loose. Orchestration stays readable. You pick from that trade, not from a product's private diagram.

### The row and the notice, together

The outbox pattern solves a split. You must not commit the order and then fail to send the event. The order would exist and nobody would be told. You must not send the event and then roll the order back. Listeners would act on an order that is not there. The fix is one database transaction: both rows are saved together, or neither is. Write the order row and the outbox row in that same transaction. A publisher reads the outbox and sends. If the publisher crashes after the send and before it marks the row sent, it may send twice. A repeat is not a gap. A gap means the outbox row was never written.

Here four orders have outbox flags 1, 1, 0, and 1. A 1 means the outbox row was written with the order. A 0 means a gap. `OutboxGap` counts the zeros and prints 1. If the third flag were 1, the gap would be 0. The file keeps the 0, so it prints 1. These flags are lesson inputs, not a measured miss rate.

An event schema is the shape of the payload, the fields the record carries, and it has a version. A consumer that understands versions 1 and 2 must reject version 3 instead of guessing fields. Guessing reads a new field as the wrong meaning. `SchemaFit` sets accepted to 1 only when the event version is at most the known version. Event version 3 against a known 2 fails that test, so accepted is 0, which means not accepted. The print is 0.

:::diagram
title: Order and notice commit together
caption: The order row and the outbox row commit together. Flags 1, 1, 0, and 1 leave a gap of 1.
lane: order row | outbox row | publisher | listener
:::

| | choreography | orchestration |
| --- | --- | --- |
| What it is | Each service reacts to the events it cares about | One service tells the others the next step, in order |
| Who decides the next step | The service that hears the event | The conductor |
| Failure | A missed event is quiet, and the whole flow is hard to read in one place | The conductor can become the bottleneck and a single place that must stay up |
| When to use | Services should stay loose, and a new listener can join without editing the others | The steps must be read in order, in one place |
| Common pitfall | Nobody can point to the full path when a step never runs | Every new step is a change to the conductor |

Which one should I pick? Pick choreography when services should stay independent and the flow is a set of reactions. Pick orchestration when you must read the steps in one place and the order of steps is strict. Either way, write the order row and the outbox row in one transaction. `OutboxGap` prints 1. `SchemaFit` prints 0. Change the third flag to 1 and the gap becomes 0.


## Example

The gap first. Then the version. Guess: 1, then 0.

```java OutboxGap.java run
public class OutboxGap {
    public static void main(String[] args) {
        // 1 means the outbox row was written with the order
        int[] outbox = {1, 1, 0, 1};
        int gap = 0;
        for (int row : outbox) if (row == 0) gap += 1;
        System.out.println(gap);
    }
}
```

**Expected output**

```output
1
```

Line by line, `outbox` holds 1, 1, 0, and 1. `gap` starts at 0. The loop looks at each flag and adds 1 when the flag is 0. Only the third flag is 0, so `gap` becomes 1. `println` prints 1. The comment says 1 means the outbox row was written with the order. The 0 is the order that was saved without its notice.

```java SchemaFit.java run
public class SchemaFit {
    public static void main(String[] args) {
        // consumer understands versions 1 through 2, and this event is 3
        int eventVersion = 3;
        int known = 2;
        int accepted = eventVersion <= known ? 1 : 0;
        System.out.println(accepted);
    }
}
```

**Expected output**

```output
0
```

Line by line, `eventVersion` is 3 and `known` is 2. `accepted` is 1 only when the event version is at most the known version. Three is not at most 2, so the ternary takes 0. `println` prints 0, which means not accepted. The comment says the consumer understands versions 1 through 2. Guessing the fields of version 3 would read them as the wrong meaning.

Try it yourself. If the third flag were 1, what would the gap be?

:::answer
0. Flags 1, 1, 1, and 1 contain no zero, so the count of gaps is 0. The file keeps the third flag at 0, and `OutboxGap` prints 1. The version check is separate: version 3 against a known 2 still prints 0.
:::


## Common mistakes

- Committing the order and sending the event afterward. A crash in between leaves a row with no notice.
- Sending the event and then rolling the order back. Listeners act on an order that is not there.
- Guessing the fields of version 3. The consumer knows versions 1 and 2, and `SchemaFit` prints 0.
- Looking for a conductor in a choreography. There is none, so the full flow is not in one file.
- Calling the gap of 1 a measured miss rate. The flags 1, 1, 0, and 1 are lesson inputs.

## Summary

- **Choreography.** Each service reacts to the events it cares about, and there is no conductor.
- **Orchestration.** One service tells the others the next step, and that conductor can become the bottleneck.
- **Outbox.** The order row and the outbox row are written in the same database transaction.
- **Gap.** Flags 1, 1, 0, and 1 contain one missing row, and `OutboxGap` prints 1.
- **Schema.** A consumer that knows version 2 rejects version 3, and `SchemaFit` prints 0.

The outbox is one event written beside a row. The next chapter is CQRS and event sourcing. It makes the event log the source of truth and builds a separate read model.

## Practice

1. What does `OutboxGap` print, and what is the gap if the third flag is 1?

:::answer
1. The flags are 1, 1, 0, and 1, and only one of them is 0, so the gap count is 1. If the third flag were 1, no flag would be 0 and the gap would be 0. The file keeps the 0, so `OutboxGap` prints 1. A 1 means the outbox row was written with the order.
:::


2. Why does `SchemaFit` print 0?

:::answer
The event version is 3 and the known version is 2. Accepted is 1 only when the event version is at most the known version. Three is greater than 2, so accepted is 0, which means not accepted. The consumer must reject version 3 instead of guessing fields. Guessing would read a new field as the wrong meaning.
:::


## Interview Q&A

:::qa
How does the outbox close the two failure modes?
---
One failure commits the order and then dies before the event is sent, so the order exists and nobody is told. The other sends the event and then rolls the order back, so listeners act on an order that is not there. Write the order row and the outbox row in the same database transaction: both rows save, or neither does. A publisher reads the outbox and sends. Flags 1, 1, 0, and 1 contain one gap, and `OutboxGap` prints 1.
:::


:::qa
How does the gap of 1 come from the flags?
---
A 1 means the outbox row was written with the order. A 0 means that row is missing. The flags are 1, 1, 0, and 1, so one order has a gap. The loop adds 1 for each 0, and `OutboxGap` prints 1. If the third flag were 1, the gap would be 0. The file keeps the 0. These flags are lesson inputs, not a measured rate of missing events.
:::


:::qa
What is the difference between choreography and orchestration?
---
Choreography has no conductor. Each service knows which events it cares about and what it will do. The flow is loose, a new listener can join without editing the others, and a missed event is quiet. Orchestration means one service tells the others the next step, in order. The steps are easy to read in one place, and the conductor can become the bottleneck. Neither choice removes the need for the outbox. The row and the event still commit together.
:::


:::qa
Why does version 3 get a 0?
---
An event schema is the shape of the payload, with a version. The consumer understands versions 1 and 2. `SchemaFit` sets accepted to 1 only when the event version is at most the known version. Version 3 fails that test, so accepted is 0, which means not accepted. Rejecting is safer than guessing fields, because a new field can be read as the wrong meaning. The print is 0, not an error string.
:::
