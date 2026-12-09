---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Why it matters

Greedy is a local rule.
You take the best choice right now.
You do not go back and change that choice.
The next step uses the same rule.
The rule works only when this local choice does not spoil the best answer later.
Each problem has its own rule.
"Always take the largest" is not the whole meaning of greedy.

This chapter has two programs.
The first program is meetings.
The meetings are already sorted by end time.
The pairs are `(1,3)`, `(2,4)`, `(3,5)`, and `(5,7)`.
Take the meeting that finishes first.
Then take the next meeting that starts at that end or after it.
Three meetings fit.
The print is `3`.

The second program builds an amount from coins.
The coins are `10`, `5`, and `1`.
The amount is `16`.
The largest coin comes first.
Three coins are used.
They are `10 + 5 + 1`.
The leftover amount is `0`.

Where you'll see this in a real job: take the job that frees a shared slot first, and do not swap that choice later.

## Definition

Greedy picks the best local choice.
It does not go back.
The English term is greedy choice.
Activity selection walks by finishing time.
The next start may equal the previous finish, or come after it.
On this coin set, the coin pick takes as many of the largest coin as it can.
A tiny example is the amount `16`.
One `10`, one `5`, and one `1` are enough.

## Example

Brute force tries every subset.
That means every subset of meetings, or every mix of coins.
A large input blows up.

The better activity sort is by end time.
It is not a sort by start time or by length.
One scan is enough after that sort.

The optimal scan takes the first meeting.
Then it takes each later meeting that does not overlap.
On these coins the optimal count is the greedy count.
Each larger coin is a multiple of the next coin.
`10` is a multiple of `5`, and `5` is a multiple of `1`.
That fact is not true for every coin set.
Greedy needs a proof.
It is not a habit.

#### 1.2 The rule must be safe

> Keep this: greedy is a local rule. The choice does not open again. Keep a rule only when it does not spoil the best answer. A meeting that starts early can be unsafe. An arbitrary coin set can be unsafe too. The two rules in this chapter are safe on their own data.

#### 2.1 Sort by end time

The first meeting is `(1,3)`.
After the sort, it finishes first.
That is why the code takes it first.
`(2,4)` finishes later.
If you take it first, the room stays busy until `4`.
`(3,5)` then collides with it.
The choice that finishes early leaves room for the other two.
Earliest start is not safe here, because a meeting can start early and still run for a long time.

#### 2.2 Next start

The trace is this.
`count = 1`.
`end = 3`.
The first meeting `(1,3)` was chosen before the loop.

The start of `(2,4)` is `2`.
`2 >= 3` is false.
It starts inside the first meeting.
Skip it.
`end` stays `3`.

The start of `(3,5)` is `3`.
`3 >= 3` is true.
Take it.
`count` is now `2`.
`end` is now `5`.

The start of `(5,7)` is `5`.
`5 >= 5` is true.
Take it.
`count` is now `3`.
`end` is now `7`.
`>=` takes the meeting that starts on the previous end.
With `>`, `(3,5)` would fall out.

```java ActivityPick.java run
public class ActivityPick {
    public static void main(String[] args) {
        // lesson sample
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] >= end) {
                count++;
                end = a[i][1];
            }
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
3
```

#### 3.1 Largest coin first

`CoinGreedy` builds the amount `16` from the coins `10`, `5`, and `1`.
The array order is the rule, and the large coin is written first.
If you write `1` first, the loop fills the whole amount with ones.
That uses sixteen coins.
`10` never gets used.
That is why the order is large to small.

The trace is this.
`used = 0`.
`amount = 16`.

On coin `10`, `16 / 10 = 1`.
`used` is now `1`.
The leftover is `6`.

On coin `5`, `6 / 5 = 1`.
`used` is now `2`.
The leftover is `1`.

On coin `1`, `1 / 1 = 1`.
`used` is now `3`.
The leftover is `0`.

The print of `used` is `3`, and the remaining `amount` is `0`.
The three coins are `10 + 5 + 1`.
`16` cannot be made with two coins.
`10 + 5` is `15`.
`10 + 10` is `20`.
This set has no mix with fewer than three coins.

#### 3.2 This coin set is safe

```java CoinGreedy.java run
public class CoinGreedy {
    public static void main(String[] args) {
        // lesson sample
        int[] coins = {10, 5, 1};
        int amount = 16;
        int used = 0;
        for (int coin : coins) {
            used += amount / coin;
            amount %= coin;
        }
        System.out.println(used);
        System.out.println(amount);
    }
}
```

**Expected output**

```output
3
0
```

In activities, the early finish is the first choice.
In coins, the large coin is the first choice.
The problem tells you the direction of the rule.

Look at coins `4`, `3`, and `1` with amount `6`.
Largest-first takes one `4` and two `1` coins.
Two `3` coins are better.
On that set the greedy count is worse.
On `10`, `5`, and `1` this gap does not appear.
Each larger coin is a multiple of the next.
That is why the greedy count is the optimal count here.

## Dry run

The activities are `{1, 3}`, `{2, 4}`, `{3, 5}`, and `{5, 7}`.
They are already in end order.
Take `{1, 3}`.
`{2, 4}` starts at `2`, which is before `3`, so skip it.
`{3, 5}` starts at the finish, so take it.
`{5, 7}` starts at that new finish, so take it.
The count is `3`.
Coins `{10, 5, 1}` for amount `16` take one `10`, one `5`, and one `1`.
The program prints `3`.
Then it prints the leftover `0`.

## Common mistakes

- Sorting activities by start time. The proof uses the earliest finish. A sort by length is wrong too.
- Picking `>=` or `>` before you read the problem. This sample treats a start equal to the previous end as free.
- Applying coin greedy to coins such as `4`, `3`, and `1` for amount `6`. Two `3` coins beat one `4` plus two `1` coins.
- Calling code greedy because it looks simple. Name the local rule. Say why that rule is safe.

## Summary

- **Local choice.** Greedy picks the best local choice and does not go back on it.
- **Activities.** After the end-time sort, `(1,3)`, `(3,5)`, and `(5,7)` fit, and the print is `3`.
- **Coins.** Amount `16` is built from coins `10`, `5`, and `1` with three coins, and the leftover is `0`.
- **Safe rule.** Earliest finish is safe for activities. The largest coin is not safe on every set.
- **Back to back.** `>=` takes the meeting that starts exactly at the previous end.

The next chapter is backtracking.
There you try a choice, and then you undo it.

## Practice

1. Why is `(2,4)` skipped when `(3,5)` is chosen?

:::answer
**Answer:** `(2,4)` is skipped because start `2` is before end `3`. `(3,5)` is chosen because `3 >= 3`. The first meeting `(1,3)` is already taken, so the end is `3`. `(2,4)` begins during that meeting.

```java Dsa18Q1.java run
public class Dsa18Q1 {
    public static void main(String[] args) {
        // (2,4) starts before end 3; (3,5) starts on that end
        int end = 3;
        int startSkip = 2;
        int startTake = 3;
        System.out.println(startSkip >= end);
        System.out.println(startTake >= end);
    }
}
```

**Expected output**

```output
false
true
```
:::

2. Why does `count` not start at `0`?

:::answer
**Answer:** `count` starts at `1` because `(1,3)` is chosen before the loop. Its end is `3`. A start of `0` would drop that first meeting. The final print could become `2` instead of `3`.

```java Dsa18Q2.java run
public class Dsa18Q2 {
    public static void main(String[] args) {
        // the first meeting is taken before the loop, so count starts at 1
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        System.out.println(count);
        System.out.println(end);
    }
}
```

**Expected output**

```output
1
3
```
:::

3. If you replace `>=` with `>`, which meetings fall out?

:::answer
**Answer:** `(3,5)` falls out. The count drops from `3` to `2`. Under `>`, `(2,4)` is still skipped, because start `2` is smaller than end `3`. The start of `(3,5)` equals the end, and `3 > 3` is false.

```java Dsa18Q3.java run
public class Dsa18Q3 {
    public static void main(String[] args) {
        // strict > rejects the meeting that starts exactly at the end
        int[][] a = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
        int count = 1;
        int end = a[0][1];
        String fell = "";
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] > end) {
                count++;
                end = a[i][1];
            } else if (a[i][0] == end) {
                fell = a[i][0] + "," + a[i][1];
            }
        }
        System.out.println(fell);
        System.out.println(count);
    }
}
```

**Expected output**

```output
3,5
2
```
:::

## Interview Q&A

:::qa
Why does a greedy choice not change again?
---
The method of greedy is that the choice now is final. In activities, once a meeting is chosen, you do not remove it and try a different first meeting. In coins, once a `10` is taken, you do not break it into two `5` coins. Going back is the work of brute force.
:::

:::qa
Why is earliest finish safe, and earliest start not safe?
---
A meeting that finishes early frees the room early. More time remains for the other meetings. If some other first meeting finishes later, the free time moves backward. The count cannot grow. That is why the sort uses end time.
:::

:::qa
Why is (2,4) skipped?
---
The first chosen meeting is `(1,3)`, and `end` is `3`. The start of `(2,4)` is `2`, which is before `3`. The room is still inside the first meeting. `2 >= 3` fails, so the count does not grow. The next check is still against `3`, not against `4`.
:::

:::qa
Why does `>=` allow a back-to-back meeting?
---
`end` is the minute when the room becomes free. If the next start is on that same minute, the two meetings are not inside the room together. One finishes, and the other starts. `(1,3)` and `(3,5)` meet at `3` this way. `(3,5)` and `(5,7)` meet at `5`. The condition `>=` accepts them.
:::

:::qa
Why do three coins get used for 16?
---
`16 / 10` gives one `10`, and the leftover is `6`. `6 / 5` gives one `5`, and the leftover is `1`. `1 / 1` gives one `1`, and the leftover is `0`. `used` is `1 + 1 + 1`. The second line is `0`, which means the amount is finished. Two coins cannot make `16`, because `10 + 5` is `15`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
