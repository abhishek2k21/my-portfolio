---
title: "CQRS and event sourcing"
slug: cqrs-event-sourcing
section: system-design
description: "Events +100, -30, and +10 fold to a balance of 80, and a log of 10 minus 7 applied leaves a lag of 3."
tags: ["cqrs", "event-sourcing", "projection"]
template: concept
code: java
---

## Why it matters

A fee screen shows one number, and several facts can sit behind that number. An interviewer asks whether the current row is the truth or the event log is the truth. Where you'll see this in a real job: a balance page can live on one updated row, and a history page is built from the facts. Without the log you cannot say when 30 was removed. The lesson assumption is a fold of +100, -30, and +10, which is 80. The log holds 10 events and the projection has applied 7, so the lag is 3. This is not measured traffic from a product.

## Definition

CQRS means command query responsibility segregation. The write model and the read model are not the same shape. A command is a request to change state. The write side checks the rules and appends a fact. The read side is a projection, a table shaped for one screen, built by applying those facts. It can sit a few events behind the log.

Event sourcing means the log of events is the source of truth, not a single current row. Current state is a fold. A fold starts at 0 and applies each event.

Picture a passbook. Each line is a fact, such as +100. The current balance may sit on a separate slip. When the numbers disagree, you add the lines again. You do not treat the slip as the truth.

A tiny example: +100, -30, and +10 make `FoldBalance` print 80. A log of 10 and 7 applied make `ProjectionLag` print 3.

## How it works

### A command is not a fact

A command is a request. "Remove 30 from the fee account" is a command. An event is the fact that already happened, such as -30. The write side checks a rule first. In this lesson's story the balance must not fall below 0. When the rule passes, the fact is appended at the end of the log. An old line does not change. Append exists so you can read the order later. A current row keeps only the latest number. It does not show +100, -30, and +10 as separate facts.

`FoldBalance` holds the array `{100, -30, 10}`. `balance` starts at 0. The first event adds 100, and the balance is 100. The second adds -30, and the balance is 70. The third adds 10, and the balance is 80. The print is 80. That is the fold. Run the same array again and you get the same 80. One updated row cannot rebuild that path if the middle lines were deleted. Change the inputs and the final number changes. The rule does not: start at zero and add every event.

### A projection is for a screen

The read model is not a copy of the write model. A projection is a table built in the shape of one screen's question. The balance screen wants one number. The history screen wants three lines. The two tables can differ, because the two questions differ. The reader does not walk a long log from the start. Reading the whole log on every screen can be expensive. The reader reads the projection.

A projection can lag behind the log. A worker applies events one by one. `ProjectionLag` holds `logged` at 10 and `applied` at 7. The gap is 10 minus 7, and the print is 3. Those three events are in the log and not on the screen yet. The user can still see the old balance. Do not promise "the command was written, so the screen changed at once" while the projection runs apart from the log. A lag of 3 is this lesson's assumption. A log of 12 and 7 applied would leave a gap of 5. Falling behind is the rule. Do not call 3 a measured delay from a product.

### Rebuild, storage, and shape

When a projection is wrong, drop it and fold the log again. Start at 0, apply every event, and the new total is 80. The truth is in the log, not on the screen. A current row has no such path. The old number is gone, and you cannot bring it back.

The cost shows up in two places. First, every event is stored. For a small screen that is extra space, because you only wanted the latest 80 and you kept the whole list. Second, when the event shape changes, the consumers must change. A new field arrives, the old projection does not understand it, and the fold can stop or build the wrong number. Do not quietly edit an old line. Add a new event type, or keep a version, so an old consumer can still read an old line.

Do not use event sourcing on a page where one updated row is enough. A current balance with no history can live in one row. There is no lag, no extra log, and no fear of a shape change. Take the log and a projection when you need history, a rebuild, or a different screen.

:::diagram
title: A command becomes a fact, then a screen
caption: A command is checked and then appended to the event log. The projection applies that fact for one screen, and the reader can sit three events behind.
lane: command | event log | projection | reader
:::

| | one current row | event log plus projection |
| --- | --- | --- |
| What it is | The latest balance in one row | A log of facts, and a separate screen table |
| How you read the screen | Read that row directly | Read the projection, do not walk the log |
| How you fix a bug in the past | The old number does not come back | Fold the log again, from 0 to 80 |
| When to use | Only the current balance | History, a rebuild, separate screens |
| Common pitfall | You cannot tell when 30 was removed | A lag of 3, and consumers break if the shape changes |

Which one should I pick? One updated row when you only need the latest balance. An event log plus a projection when you need history or a second fold. 80 and 3 are the outputs of this lesson. Change the inputs and the prints change.

Say it again. The fold starts at 0, applies +100, then -30, then +10, and lands on 80. Seven of the ten events are applied, so the projection is 3 behind.

## Example

The fold first. Then the lag. Guess: 80, then 3.

```java FoldBalance.java run
public class FoldBalance {
    public static void main(String[] args) {
        // fold +100, -30, +10 from a zero balance
        int[] events = {100, -30, 10};
        int balance = 0;
        for (int event : events) balance += event;
        System.out.println(balance);
    }
}
```

**Expected output**

```output
80
```

```java ProjectionLag.java run
public class ProjectionLag {
    public static void main(String[] args) {
        // 10 events are in the log and 7 are applied to the read model
        int logged = 10;
        int applied = 7;
        System.out.println(logged - applied);
    }
}
```

**Expected output**

```output
3
```

The comment in `FoldBalance` says the fold starts from a zero balance. The `events` line holds `{100, -30, 10}`. The next line sets `balance` to 0. The loop adds each event into the balance. First 100. Then 100 plus -30 makes 70. Then 70 plus 10 makes 80. `println` writes 80. This file has no current row. It has only events, and the fold turns them into the latest number.

The comment in `ProjectionLag` says 10 events are in the log and 7 are applied on the read model. `logged` is 10. `applied` is 7. `println` writes 10 minus 7, which is 3. Those 3 have not reached the screen yet. This is not a clock time. It is a count of the remaining events. Both numbers are inputs for this lesson.

Try it yourself. If you fold only +100 and -30, what do you get? What does the file print?

:::answer
70. 100 plus -30 is 70. The file folds {100, -30, 10}, so it prints 80. Drop the third event and the fold is 70. `ProjectionLag` still prints 3, because its inputs stay 10 and 7.
:::

## Common mistakes

- Calling the current row the truth of the history, when that row cannot say when 30 was removed.
- Treating a lag of 3 as zero. A projection can run behind the log.
- Editing an old event line. A new fact is appended at the end of the log.
- Changing the event shape and leaving the old consumers behind.
- Keeping a full event log on a page where one updated row is enough.

## Summary

- **Fold.** +100, -30, and +10 add from zero and make a balance of 80.
- **Lag.** A log of 10 minus 7 applied is 3, so a projection can run behind.
- **Truth.** When you need history, the event log is the source of truth, not one current row.
- **Rebuild.** A wrong screen is fixed by folding the log again, from 0 through to 80.
- **Cost.** Every event is stored, and a shape change forces the consumers to change.

Next is chat. A chat message is an event you can fold into a thread, and the next chapter shows fanout for a small group versus pull for a large one.

## Practice

1. What does `FoldBalance` print, and how does 80 arise?

:::answer
80. The events are 100, -30, and 10. The balance starts at 0. It becomes 100, then 70, then 80. That is the fold. This program has no current row. Run the same three events again and you get the same 80.
:::

2. Why can a projection sit 3 behind?

:::answer
The log holds 10 events and the projection has applied 7. `ProjectionLag` prints 10 minus 7, which is 3. The reader still sees the old screen. Do not promise that the screen changed at the moment of the command while the worker is still applying the rest.
:::

## Interview Q&A

:::qa
Why does the fold print 80?
---
`FoldBalance` sets the balance to 0 and adds each event in `{100, -30, 10}`. 0 plus 100 is 100. 100 plus -30 is 70. 70 plus 10 is 80. `println` writes that 80. A fold starts at zero, applies every fact, and the last number is the current state. This file has no current row. Change the array and the print changes. The rule of adding from zero stays.
:::

:::qa
What does a projection lag of 3 mean?
---
The log holds 10 events and the read model has applied 7. `ProjectionLag` prints 10 minus 7, so the lag is 3. Those three facts are already true and not on the screen yet. A projection can run behind the log because the worker runs apart from the writer. The user can still see the old balance. 3 is an assumption of this lesson, not a measured delay from a product. Change the log and the applied count, and the gap changes.
:::

:::qa
What is the difference between an event log and one current row?
---
A current row keeps only the latest balance. It cannot tell you that +100 happened, then -30, then +10. An event log appends every fact, and an old line is not edited. The screen reads a projection, a table built from those facts. If the bug is in an old projection, you fold the log again from 0 and rebuild 80. With only a row, the old number is gone.
:::

:::qa
When should you skip event sourcing?
---
When one updated row is enough, such as a current balance with no history. The extra log, the lag, and the cost of an event shape are wasted there. If the shape changes, old consumers must change, or the fold can build the wrong number. Keep the log and build a separate projection when you need history, a rebuild, or another screen. The prints in this lesson are 80 and 3. Do not call them a product's traffic.
:::
