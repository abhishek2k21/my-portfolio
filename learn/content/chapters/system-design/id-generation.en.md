---
title: ID generation
slug: id-generation
section: system-design
description: Fixed time 1000, node 3, and sequence 7 make this Snowflake-style id 1024055, with no clock call.
tags: [snowflake, uuid, ids]
template: concept
code: java
---

## Why it matters

An auto-increment from one database does not hold on a second writer. Both hand out 1. A random UUID does not collide, but it does not sort by time. An interviewer wants all three, and also why time sits at the top of the id. Where you'll see this in a real job: two boxes hand out ids at the same time, and in this lesson you do not ask the clock on every run. Fixed time 1000, node 3, and sequence 7 print 1024055 after the shifts. A later fixed time sorts after an earlier one, so the print is 1. This is not a measured id from a company.

## Definition

An ID generator hands out a value that does not collide. Auto-increment asks a counter for the next number. A UUID draws a random value. This Snowflake-style id shifts a fixed time, a node, and a sequence into one long.

Think of a ticket window. One roll is auto-increment. A random coat-check number is a UUID. The stamp made from the minute, the window number, and the count inside that minute is this lesson's id.

A tiny example: time 1000, node 3, sequence 7, and the print is 1024055.

## How it works

### The lesson layout

`SnowflakeId` keeps time 1000, node 3, and sequence 7. The id is `(time << 10) | (node << 4) | seq`. Shift 1000 left by 10 and you get 1000 * 1024 = 1024000. Shift node 3 by 4 and you get 3 * 16 = 48. Sequence 7 sits at the bottom. On this small input the bits of 1024000, 48, and 7 do not overlap, so the OR is the same as the sum: 1024000 + 48 + 7 = 1024055. The program prints that.

This is not a claim about the bit width of a public generator. A 41, 10, 12 layout is not written here. Here time is shifted by 10, the node by 4, and the sequence sits at the bottom. That is enough for the number to be checked by hand and for the print to stay stable. Do not call these widths a product format.

There is no clock call. `currentTimeMillis` is not in this file. The time is the fixed 1000. If you asked the wall clock, the id would change every millisecond and the chapter could not show one output. The comment says the same thing: fixed time, node, and sequence, no clock call. Say that in the interview too. Fixed inputs, then the shift.

### Time order

`TimeOrder` builds the earlier id as `(1000 << 10) | 7`, which is 1024000 + 7 = 1024007. The later id is `(1001 << 10) | 1`, which is 1001 * 1024 = 1025024, plus 1, total 1025025. 1024007 < 1025025, so the program prints 1. It would print 0 if the earlier id were larger.

Look at the sequence: the earlier id has 7, the later id has 1. The later id is still larger, because time is in the high bits. A shift of 10 is wide enough that a sequence of 7 cannot beat a time step of 1. That is why time sits on top. Put it at the bottom and the sequence can reverse the order. This lesson shows that with one small compare, and the print is 1.

Node 3 means this generator is node 3. A second node must take a different number, or the same time and the same sequence would build one id twice. The sequence grows inside one time tick on one node. This program uses sequence 7 once. The next id in the same tick would be 8, in the low bits, with the same time. When the tick changes, the time changes, and the high bits change.

### The choice among the three

Auto-increment is ordered and it asks for one writer. Two databases that run their own counters both hand out 1. Gaps are fine, but the counters do not merge. A UUID does not need a coordinator, collisions are rare, and it does not give time order. A random key writes all over an index. The Snowflake-style id in this lesson sorts by time, stays apart by node, and does not call the clock.

Which one should you pick? One database, one writer, a short list: auto-increment is enough. If you only need unique and you do not need order, use a UUID. If many nodes must hand out ids and a later id must sort after an earlier one, use this shifted id, understand it with a fixed time, and keep the clock outside the chapter. Do not memorize 1024055. If the time were 1001, the high bits would change. The lesson result belongs to this input.

| | auto-increment | UUID | Snowflake-style |
| --- | --- | --- | --- |
| Order | Follows one counter | Random, no time order | Time is in the high bits, so later is larger |
| Writer | A counter in one place | No coordinator | Node 3 writes its own part |
| In this lesson | No print here | No print here | 1024055, and the order check is 1 |
| Clock | The database's count | No clock required | No currentTimeMillis call, time is 1000 |
| Common pitfall | Two databases both hand out 1 | A random key scatters the index | Two nodes take the same node number |

Do not call 1024055 and 1 a company's sample ids. Both are the arithmetic of the fixed inputs in this file. Change the node, the sequence, or the time, and the print changes. Do not add a clock call, or the output will leave this chapter.

## Example

The id first. Then the order. The guess is 1024055, then 1.

```java SnowflakeId.java run
public class SnowflakeId {
    public static void main(String[] args) {
        // fixed time, node, and sequence. no clock call
        long time = 1000L;
        long node = 3L;
        long seq = 7L;
        long id = (time << 10) | (node << 4) | seq;
        System.out.println(id);
    }
}
```

**Expected output**

```output
1024055
```

```java TimeOrder.java run
public class TimeOrder {
    public static void main(String[] args) {
        // a later fixed time sorts after an earlier one
        long earlier = (1000L << 10) | 7L;
        long later = (1001L << 10) | 1L;
        System.out.println(earlier < later ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

`SnowflakeId` shifts 1000 by 10 to get 1024000, shifts node 3 by 4 to get 48, and adds sequence 7. 1024000 + 48 + 7 = 1024055. The OR matches the sum here because the bits do not overlap. `TimeOrder` compares time 1000 with time 1001. The later sequence is only 1 and the earlier sequence is 7, and the later id is still larger. The print is 1, which means earlier < later is true. Neither program asks the clock. The time is a written number.

If you memorize 1024055 instead of the formula, the next input will be wrong. Keep the formula: time on top, node in the middle, sequence at the bottom, and no clock call.

## Common mistakes

- Calling `currentTimeMillis`, so the print changes on every run.
- Calling 1024055 a real snowflake sample from a company.
- Calling these shift widths the bit width of a public format.
- Asking a UUID for time order.
- Giving two nodes the same node number, so the ids collide.
- Putting the sequence above the time, so a later id sorts smaller.

## Summary

- **Layout.** Time shifted by 10, node by 4, sequence at the bottom. The print is 1024055.
- **Inputs.** Fixed time 1000, node 3, sequence 7. There is no clock call.
- **Order.** A later time of 1001 is larger even with sequence 1. The print is 1.
- **UUID.** It can be unique, and it does not sort by time. Auto-increment asks for one writer.
- **Assumption.** 1024055 is the arithmetic of this input. Change the time and the id changes.

## Practice

1. What does `SnowflakeId` print, and how is the number built?

:::answer
1024055. Time 1000 shifted by 10 is 1024000, node 3 shifted by 4 is 48, and the sequence is 7. 1024000 + 48 + 7 = 1024055. There is no clock call. This is not a sample id from a product.
:::

2. Why is a later time still larger when its sequence is smaller?

:::answer
Because time is in the high bits. `TimeOrder` builds the earlier id from 1000 and the later id from 1001. The later sequence is 1 and the earlier sequence is 7, and earlier < later is still true, so the print is 1. The sequence cannot beat the time shift.
:::

## Interview Q&A

:::qa
What is the difference between auto-increment, a UUID, and this Snowflake-style id?
---
Auto-increment hands out an ordered number from one counter. If two databases run apart, both hand out 1. A UUID can be unique without a coordinator, but a random value does not give time order and it can scatter an index. This lesson's id keeps time in the high bits, puts node 3 and sequence 7 below that, and prints 1024055. A later fixed time sorts after an earlier one. There is no clock call.
:::

:::qa
How is 1024055 built?
---
Shift time 1000 left by 10 and you get 1024000. Shift node 3 by 4 and you get 48. Sequence 7 sits at the bottom. The bits do not overlap, so the OR is the same as the sum: 1024000 + 48 + 7 = 1024055. `SnowflakeId` prints that. The widths belong to this chapter, not to a claim about a public format. Change the time to 1001 and the high bits change, so the old 1024055 is wrong.
:::

:::qa
Why is there no currentTimeMillis?
---
So the output stays stable. A wall clock changes every millisecond, the id changes, and the chapter cannot show one print. The file writes time as 1000, and the order program writes 1000 and 1001. The comment says no clock call. A real generator will read a clock, but its bit width and its epoch are not claimed here. The lesson shows the shift and the order with fixed numbers.
:::

:::qa
When would a later id sort before an earlier one?
---
When time is not in the high bits, or when two nodes take the same node number and the sequence gets crossed. `TimeOrder` shows that time 1001 with sequence 1 is still larger than time 1000 with sequence 7, and the print is 1. A sequence of 7 does not beat one time step, because the shift of 10 is wide. If the node, the time, and the sequence are all the same, the ids collide. Keep the node different.
:::
