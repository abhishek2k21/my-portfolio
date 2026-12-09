---
title: ID generation
slug: id-generation
section: system-design
description: Fixed time 1000, node 3, and sequence 7 build the id 1024055, with no clock call.
tags: [snowflake, uuid, ids]
template: concept
code: java
---

## Why it matters

An auto-increment from one database does not hold on a second writer. Both hand out 1. A random UUID does not collide, but it does not sort by time. You cannot build an ordered id across many machines without a time, a node, and a sequence. Where you'll see this in a real job, two boxes hand out ids at the same time. An interviewer asks for all three, and also why time sits at the top. In this lesson the fixed time is 1000, the node is 3, the sequence is 7, and the print is 1024055.

## Definition

An id generator hands out a value that does not collide. Auto-increment asks a counter for the next number. A UUID draws a random value. This Snowflake-style id shifts a fixed time, a node, and a sequence into one long.

There is no clock call. The time is a number written in the file. Time sits in the high bits, so a later id reads as larger than an earlier one.

Here is the tiny example. Time 1000, node 3, sequence 7. The program prints 1024055. A later time 1001, even with sequence 1, is still larger. The order check prints 1.

## How it works

### The lesson layout

`SnowflakeId` holds time 1000, node 3, and sequence 7. The id is `(time << 10) | (node << 4) | seq`. Shift 1000 left by 10 and you get 1000 * 1024 = 1024000. Shift node 3 by 4 and you get 3 * 16 = 48. Sequence 7 sits at the bottom. On this small input the bits of 1024000, 48, and 7 do not overlap. So the OR is the same as the sum. 1024000 + 48 + 7 = 1024055. The program prints that.

This is not a claim about the bit width of a public generator. A layout like 41, 10, and 12 is not written here. Here time is shifted by 10, the node by 4, and the sequence sits at the bottom. That is enough for the number to be done by hand and for the print to stay stable. Do not call these widths a product format.

There is no clock call. `currentTimeMillis` is not in this file. The time is fixed at 1000. If you asked the wall clock, the id would change every millisecond. The chapter could not show one output. The comment says: fixed time, node, and sequence, no clock call. Say the same thing in an interview. Fixed inputs, then the shift.

### Time order

`TimeOrder` builds the earlier id as `(1000 << 10) | 7`. That is 1024000 + 7 = 1024007. The later id is `(1001 << 10) | 1`. That is 1001 * 1024 = 1025024, plus 1, total 1025025. 1024007 < 1025025, so the program prints 1. It would print 0 if the earlier id were larger.

Look at the sequence. The earlier one has 7. The later one has 1. The later one is still larger, because time is in the high bits. A shift of 10 is wide enough that a sequence of 7 cannot beat a time step of 1. That is why time sits at the top. Put it at the bottom and the sequence can reverse the order. This lesson shows that with one small compare, and the print is 1.

Node 3 means this generator is node 3. The other node must take another number, or the same time and the same sequence make one id on both. The sequence grows inside one time tick of one node. This program uses sequence 7 once. The next id on this same tick would be 8, bits at the bottom, time the same. When the tick changes, the time changes, and the high bits change.

### The choice among the three

Auto-increment is ordered and it needs one writer. If two databases run their own counters, both hand out 1. Gaps are fine, but they do not merge. A UUID does not need a coordinator. Collisions are rare. It does not give time order. A random key writes all over the index. The Snowflake-style id in this lesson sorts by time, stays apart by node, and does not call the clock.

Which one should you pick? One database, one writer, a short list: auto-increment is enough. If you only need unique and you do not need order, use a UUID. Many nodes, and a later id should look larger than an earlier one: use this shifted id. Understand it from the fixed time, and keep the clock outside this chapter. Do not memorize 1024055. If the time were 1001, the high bits would change. The lesson result belongs to this input.

| | auto-increment | UUID | Snowflake-style |
| --- | --- | --- | --- |
| Order | Follows one counter | Random, no time order | Time is in the high bits, so later is larger |
| Writer | A counter in one place | No coordinator | Node 3 writes its own part |
| In this lesson | No print here | No print here | 1024055, and the order check is 1 |
| Clock | The database's count | No clock required | No currentTimeMillis call, time is 1000 |
| Common pitfall | Two databases both hand out 1 | A random key scatters the index | Two nodes take the same node number |

Do not call 1024055 and 1 a company id sample. Both are the arithmetic of the fixed inputs in this file. Change the node, the sequence, or the time, and the print changes. Do not add a clock call, or the output leaves this chapter.

## Example

First the id. Then the order. The guess is 1024055, then 1.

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

`SnowflakeId` shifts 1000 by 10 and gets 1024000. It shifts node 3 by 4 and gets 48. It adds sequence 7. 1024000 + 48 + 7 = 1024055. The OR is like a sum here because the bits are apart. 3 * 16 = 48, and 1000 * 1024 = 1024000. These widths are not the public layout of 41, 10, and 12.

`TimeOrder` compares time 1000 with time 1001. The earlier id is 1024007. The later id is 1025025. The later sequence is only 1. The earlier sequence is 7. The later id is still larger. The print is 1. That means earlier < later is true. Neither program asks the clock. The time is a written number. The next sequence on this same tick would be 8.

If you memorize 1024055 instead of the formula, the next input will be wrong. Remember the formula. Time on top, node in the middle, sequence at the bottom, no clock call.

## Common mistakes

- Calling `currentTimeMillis`, so the print changes on every run.
- Calling 1024055 a real snowflake sample from a company.
- Calling these shift widths the bit width of a public format. 41, 10, and 12 are not claimed here.
- Asking a UUID for time order.
- Giving two nodes the same node number, so the ids collide. Node 3 is only the input in this file.
- Putting the sequence above the time, so a later id reads as smaller.

## Summary

- **Layout.** Time shifted by 10, node by 4, sequence at the bottom. 1024000 + 48 + 7 = 1024055.
- **Inputs.** Fixed time 1000, node 3, sequence 7. There is no `currentTimeMillis` call.
- **Order.** Later time 1001, even with sequence 1, is larger than 1024007. The print is 1. The next sequence is 8.
- **UUID.** It can be unique, and it does not sort by time. Auto-increment needs one writer, or both hand out 1.
- **Assumption.** 1024055 is the arithmetic of this input. 41, 10, and 12 are not a product format here.

## Practice

1. What does `SnowflakeId` print, and how is the number built?

:::answer
1024055. Time 1000 shifted by 10 is 1024000, because 1000 * 1024 = 1024000. Node 3 shifted by 4 is 48, because 3 * 16 = 48. The sequence is 7. 1024000 + 48 + 7 = 1024055. There is no clock call. This is not a sample id from a product.
:::

2. Why is a later time still larger when its sequence is smaller?

:::answer
Because time is in the high bits. `TimeOrder` builds the earlier id from 1000, which is 1024007. It builds the later id from 1001, which is 1025025. The later sequence is 1 and the earlier sequence is 7, and earlier < later is still true, so the print is 1. The sequence cannot beat a shift of 10.
:::

## Interview Q&A

:::qa
What is the difference between auto-increment, a UUID, and this Snowflake-style id?
---
Auto-increment gives an ordered number from one counter. If two databases run apart, both hand out 1. A UUID can be unique with no coordinator, but a random value gives no time order and can scatter the index. The id in this lesson keeps time in the high bits, puts node 3 and sequence 7 below, and prints 1024055. A later fixed time sorts as larger. There is no clock call. Widths 41, 10, and 12 are not claimed here.
:::

:::qa
How is 1024055 built?
---
Shift time 1000 left by 10, and 1000 * 1024 = 1024000. Shift node 3 by 4, and 3 * 16 = 48. Sequence 7 sits at the bottom. Those bits do not overlap, so the OR is like a sum: 1024000 + 48 + 7 = 1024055. `SnowflakeId` prints that. The widths belong to this chapter. They are not a claim about a public format. If you set the time to 1001, the high bits change and the old 1024055 is wrong.
:::

:::qa
Why is there no currentTimeMillis?
---
So the output stays stable. A wall clock changes every millisecond, so the id changes and the chapter cannot show one print. The file writes time as 1000, and the order program writes 1000 and 1001. The comment says no clock call. A real generator will read a clock, but its bit width and its epoch are not claimed here. The lesson shows the shift and the order from fixed numbers. The next sequence on this same tick would be 8.
:::

:::qa
When would a later id read as smaller than an earlier one?
---
When time is not in the high bits, or when two nodes take the same node number and the sequence flips. `TimeOrder` shows that time 1001 with sequence 1 is id 1025025, and time 1000 with sequence 7 is id 1024007. The print is 1. A sequence of 7 does not beat one time step, because the shift of 10 is wide. If the node, the time, and the sequence are the same, the id collides. Keep node 3 distinct.
:::
