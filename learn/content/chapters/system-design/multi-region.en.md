---
title: "Multi-region and active-active"
slug: multi-region
section: system-design
description: "Distances 20, 80, and 150 pick nearest index 0, and writes on both sides mark a conflict of 1."
tags: ["multi-region", "active-active", "conflict"]
template: concept
code: java
---

## Why it matters

Two machine sets in two places let a user pick the near one, and a single truth for the write gets harder. An interviewer asks which value remains when both places write. Where you'll see this in a real job: a fee counter's far user pays the distance to the writer, and a nearer region that is only a standby cannot take the write. The lesson assumption is the distances 20, 80, and 150, so the smallest index is 0. If both regions write the same key, the conflict is 1. This is not a measured map from a product.

## Definition

A region is a separate set of machines in another place. Active-passive means one region takes writes and the other waits as a standby. Failover promotes that standby into the writer. Active-active means both regions take writes. Geo-routing sends the user to the nearest region.

Picture two fee counters in two cities. If only one desk may stamp, the other desk waits. If both desks stamp before the post arrives, the same receipt can be written twice.

A tiny example: among distances 20, 80, and 150, `NearestRegion` prints index 0. When both sides wrote, `WriteConflict` prints 1.

## How it works

### Active-passive

In active-passive the write happens in one region. The other region is the standby. It may keep a copy of the rows, and it does not take a new write. There is no conflict, because the second write does not exist. If the writer dies, failover promotes the standby. Until that promotion, new writes stop. That is the price of having no conflict: one pen, and a wait when the pen breaks.

A user far from the writer pays that distance. This lesson's list is 20, 80, and 150. If the writer sits on the farthest one, the user pays 150 even while a nearer region is standing by. The near one is a standby, so it does not write. Active-passive fits when one write's order must stay clear and a far user can live with the wait.

### Active-active and the nearest index

In active-active both regions write. Geo-routing sends the user to the nearest one, so the user does not pay 150 when 20 is available. `NearestRegion` holds `{20, 80, 150}`. `best` starts at 0, the first distance. The loop runs `i` from 1. 80 is not smaller than 20. 150 is not smaller than 20 either. `best` stays 0, and the print is 0. That is the nearest index. On a tie the earlier index stays, because the check is a strict less-than. This list has no tie.

Cross-region replication is slower than replication inside one room. The room here is a single region, where the machines are close. A copy in the other place arrives later. Do not promise a local read in region A of a write that just happened in region B. A user who wrote in A and read at once in B can still see the old value. Make the promise after replication has carried that key to B.

### Conflict

If the same key is written in both regions before replication arrives, that is a conflict. `WriteConflict` sets `wroteA` to 1 and `wroteB` to 1. When both are 1, the conflict is 1. Otherwise it is 0. The program prints 1. It does not choose a winning value. It is only a flag.

The winning rule has to be written separately. Last write wins means the value with the later timestamp remains. The clocks in two regions can sit a little apart, so "later" can crown the wrong write. The other rule keeps both values and merges them. A merge belongs to a different chapter. The code in this lesson prints 1 only when both sides wrote. If one side is 0, the print is 0, because the second write never arrived.

:::diagram
title: The user goes to the nearest region
caption: The geo router sends the user to the nearest region. Both regions may write, and the copy reaches the other place after replication.
lane: user | geo router | region A | region B
:::

| | active-passive | active-active |
| --- | --- | --- |
| What it is | One region writes, the other waits | Both regions take writes |
| Who may write | Only the writer | Both, and the user goes to the near one |
| Conflict | None, because there is one write | 1 on the same key when both wrote |
| When to use | The order must be clear, and a far user can wait | A near write, and a conflict rule already written |
| Common pitfall | A far user pays the long distance | Promising a local read before the copy arrives |

Which one should I pick? Active-passive when you need one writer and a far wait is acceptable. Active-active when the user should write at a near index such as 0, and the conflict rule is already written down. The prints are 0 and 1. Change the distances or the flags and the prints change.

Say it again. 20 is the smallest, so the index is 0. A standby does not write, so active-passive has no conflict. If both sides wrote, the flag is 1. A fresh write in the other region is not a local read until the copy arrives.

## Example

The nearest index first. Then the conflict. Guess: 0, then 1.

```java NearestRegion.java run
public class NearestRegion {
    public static void main(String[] args) {
        // distances in ms, pick the index of the smallest
        int[] distance = {20, 80, 150};
        int best = 0;
        for (int i = 1; i < distance.length; i++) {
            if (distance[i] < distance[best]) best = i;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
0
```

```java WriteConflict.java run
public class WriteConflict {
    public static void main(String[] args) {
        // both regions wrote the same key before replication
        int wroteA = 1;
        int wroteB = 1;
        int conflict = (wroteA == 1 && wroteB == 1) ? 1 : 0;
        System.out.println(conflict);
    }
}
```

**Expected output**

```output
1
```

The comment in `NearestRegion` says the distances are in ms and the code should pick the index of the smallest. The array is `{20, 80, 150}`. `best` starts at 0. The loop runs `i` from 1. At `i` 1 the value is 80, and 80 is not smaller than 20, so `best` stays 0. At `i` 2 the value is 150, and that is not smaller than 20 either. `println` writes 0. These milliseconds are not a measured trip. They are this lesson's list.

The comment in `WriteConflict` says both regions wrote the same key before replication. `wroteA` is 1. `wroteB` is 1. The condition asks for both to be 1. Both are 1, so `conflict` becomes 1. `println` writes 1. If one side were 0, the print would be 0. The file does not choose a winning value.

Try it yourself. If the distances were 90, 40, and 150, which index would you pick? What does the file print?

:::answer
Index 1. 40 is the smallest, and it sits in the second place. The file holds {20, 80, 150}, so it prints 0. 40 is not in that array. The conflict file still prints 1.
:::

## Common mistakes

- Calling the conflict 0 after both regions wrote. `WriteConflict` prints 1.
- Promising a local read of a write that just happened in the other region.
- Calling the distances 20, 80, and 150 a measured map from a product.
- Treating the standby as a writer. In active-passive only one region writes.
- Calling last write wins a sure win without the clocks. The clocks can sit a little apart.

## Summary

- **Nearest.** Among distances 20, 80, and 150, the smallest index is 0.
- **Passive.** One region writes, the standby waits, and no conflict appears.
- **Active.** Both regions write, and geo-routing sends the user to the near one.
- **Conflict.** The same key on both sides, before replication, sets the flag to 1.
- **Copy.** Cross-region replication is slower, so do not promise a local read.

Next is retries and backoff. A cross-region call fails more often, and the next chapter shows why an immediate retry makes the failure worse.

## Practice

1. What does `NearestRegion` print, and why is it 0?

:::answer
0. The array is 20, 80, and 150. `best` starts at 0. Both 80 and 150 are larger than 20, so the index does not change. The print is 0. These are the lesson's distances, not a product's map. Change the list and the index can change.
:::

2. When does `WriteConflict` print 1?

:::answer
When `wroteA` and `wroteB` are both 1. That means both regions wrote the same key before replication. The program does not choose a winning value. If one flag is 0, the print is 0, because the second write never arrived. Last write wins is a separate rule, and it needs a clock.
:::

## Interview Q&A

:::qa
Why is index 0 chosen?
---
`NearestRegion` holds the distances `{20, 80, 150}` and finds the index of the smallest. `best` starts at 0. 80 is not smaller than 20. 150 is not smaller either. The print is 0. Geo-routing sends the user to the region at that index, so the user does not pay the far distance. These milliseconds are inputs for the lesson, not a measured map from a product. Change the array and the index can change.
:::

:::qa
Why is there no conflict in active-passive?
---
Only one region writes. The other is a standby. It may keep a copy, and it does not take a new write. With no second write, the same key does not grow two values. Failover promotes the standby, and until then new writes can stop. A far user pays the distance to the writer even if a nearer standby is standing by. The wait is the price of having no conflict.
:::

:::qa
What does a conflict of 1 mean?
---
`WriteConflict` prints 1 when `wroteA` and `wroteB` are both 1. Both regions wrote the same key, and replication has not arrived. The program does not say which value won. Last write wins keeps the later timestamp, and the two clocks can disagree. Keeping both values and merging them belongs to a different chapter. If one side is 0, the print is 0.
:::

:::qa
Why is a write in the other region not a local read?
---
Cross-region replication is slower than replication inside one room. A write in region A does not appear in region B at the same moment. A user who wrote in A and read at once in B can still see the old value. Make the promise after the copy has carried that key to the other place. Active-active gives a near write. It does not give an instant read in the other place. This is the lesson's rule, not a measured delay from a product.
:::
