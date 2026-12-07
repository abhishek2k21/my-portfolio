---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Why it matters

In the previous chapters you were walking a graph. Greedy is not a walk. Greedy is a local rule. Take the choice that looks best right now by the rule, and do not go back and change it. The rule is useful only when this local choice does not spoil the best answer later. Every problem has a different rule. "Always take the largest" is not the whole meaning of greedy.

This chapter has two problems. The first is activities, already sorted by end time: `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)`. The rule is to take the one that finishes first, then take the next one that starts after that end. Three activities fit. The second problem makes the amount `16` from the coins `10`, `5`, and `1`. The largest coin comes first. Three coins are used, `10 + 5 + 1`, and the leftover is `0`.

This chapter asks three questions. Why do we take the local choice now, and what does it mean for the rule to be safe? How do we sort activities by end time and then choose the next start? Why does the largest coin come first, and why is this rule safe on `10, 5, 1`?

## Definition

A greedy choice takes the best local step and does not take it back. It is correct only when you can argue that the local step never blocks a better global answer. The activity pick sorts by finishing time and takes the next activity that starts at or after the previous finish. The coin pick, for coins 10, 5, and 1, takes as many of the largest coin as it can.

## Example

Brute force tries every subset of activities, or every combination of coins. The better activity sort is by end time, not by start time and not by length. The optimal scan then takes the first activity and every later one that does not overlap, one pass after the sort. For these coins the optimal count is the greedy count, because each larger coin is a multiple of the next. That is not true for every coin set. Greedy is a proof, not a habit.

#### 1.1 One choice now

IRCTC picks the activity that ends first, then look only at what can start after that end. It would not go back and swap the first choice. That is a public greedy idea for a shared slot. It is not a private train number.

#### 1.2 The rule must be safe

> Remember: greedy is a local rule that does not open a choice again. Keep a rule only when it does not spoil the best answer. A meeting that starts early, and an arbitrary coin set, are both unsafe examples. The two rules in this chapter are safe on their own data.

#### 2.1 Sort by end time

The first meeting `(1,3)` is chosen because, after the sort, it finishes earliest. `(2,4)` finishes later. If you pick it first, the room is not free until `4`, and `(3,5)` collides. The choice that finishes early leaves room for the other two.

IRCTC orders slots by the time they free the resource, then take the next slot that starts at or after that free time. The pairs in this file are the chapter's sample. They are not a private timetable.

#### 2.2 Next start

The trace is this. `count = 1`, `end = 3`, and the first meeting `(1,3)` has already been chosen.

The start of `(2,4)` is `2`. `2 >= 3` is false. It starts inside the first meeting. Skip it. `end` stays `3`.

The start of `(3,5)` is `3`. `3 >= 3` is true. Take it. `count` is `2`. `end` is now `5`.

The start of `(5,7)` is `5`. `5 >= 5` is true. Take it. `count` is `3`. `end` is now `7`.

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

The trace: `used = 0`, `amount = 16`.

Coin `10`: `16 / 10 = 1`, `used = 1`, leftover `6`.

Coin `5`: `6 / 5 = 1`, `used = 2`, leftover `1`.

Coin `1`: `1 / 1 = 1`, `used = 3`, leftover `0`.

The print of `used` is `3`. The print of the remaining `amount` is `0`. The three coins are `10 + 5 + 1`. `16` cannot be made with two coins: `10 + 5 = 15`, and `10 + 10 = 20`. There is no combination in this set with fewer than three coins.

Paytm tries the largest coin that fits, then the next coin on whatever amount remains. In this chapter that rule is safe for `10`, `5`, and `1`. Those values are the chapter's sample. They are not a private Paytm denomination list.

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
## Dry run

Activities are {1, 3}, {2, 4}, {3, 5}, and {5, 7}, already in end order. Take {1, 3}. {2, 4} starts before 3, so skip it. {3, 5} starts at the finish, so take it. {5, 7} starts at that finish, so take it. The count is 3. Coins {10, 5, 1} for amount 16 take one 10, one 5, and one 1. The program prints 3, then the leftover 0.

## Common mistakes

- Sorting activities by start time or by duration. The proof uses the earliest finish.
- Using >= versus > without reading the problem. This sample treats a start equal to the previous end as free.
- Applying coin greedy to coins such as 4, 3, and 1 for amount 6. Two 3s beat one 4 plus two 1s, and the greedy largest-first count is worse.
- Calling an algorithm greedy because it looks simple. Name the local rule and the reason it is safe.

## Summary

- **1. A local rule.** In greedy you do not try the whole future at once.
- **2. Activities.** The array in the file is `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`.
- **3. Coins.** `CoinGreedy` makes the amount `16` from the coins `10`, `5`, and `1`.
- greedy is a local rule that does not open a choice again. Keep a rule only when it does not spoil the best answer. A meeting that starts early, and an arbitrary coin set, are both unsafe examples. The two rules in this chapter are safe on their own data.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why is `(2,4)` skipped when `(3,5)` is chosen?

:::answer
**Answer:** `(2,4)` is skipped because start `2` is before end `3`. `(3,5)` is chosen because `3 >= 3`. The first meeting `(1,3)` is already taken, so the end is `3`. `(2,4)` begins during that meeting, and `2 >= 3` is false.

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
**Answer:** `count` starts at `1` because `(1,3)` is chosen before the loop. Its end is `3`. A start of `0` would drop that first meeting, and the final print could become `2` instead of `3`.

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
**Answer:** `(3,5)` falls out. The count drops from `3` to `2`. Under `>`, `(2,4)` is still skipped, because start `2` is smaller than end `3`. `(3,5)` starts at `3`, equal to end `3`, and `3 > 3` is false, so this is the meeting that newly falls.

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
The whole method of greedy is that the choice now is final. In activities, once a meeting is chosen, we do not remove it and try a different first meeting. In coins, once a `10` is taken, we do not break it and try two `5` coins.
:::

:::qa
Why is earliest finish safe, and earliest start not safe?
---
A meeting that finishes early frees the room early. More time remains for the other meetings. If some other first meeting finishes later, the free time moves backward. The count cannot grow. That is why sorting by end, then taking the first one, is safe for activities.
:::

:::qa
Why is (2,4) skipped?
---
The first chosen meeting is `(1,3)`, and `end` is `3`. The start of `(2,4)` is `2`, which is before `3`. The room is still in the first meeting. `2 >= 3` fails, so the count does not grow and `end` does not change. The next check is still against `3`, not against `4`.
:::

:::qa
Why does `>=` allow a back-to-back meeting?
---
`end` is the minute when the room becomes free. If the next start is on that same minute, the two are not inside the room together. One finishes, and the other starts. `(1,3)` and `(3,5)` meet at `3` this way. `(3,5)` and `(5,7)` meet at `5`. The condition `>=` accepts them.
:::

:::qa
Why do three coins get used for 16?
---
`16 / 10` gives one `10`, leftover `6`. `6 / 5` gives one `5`, leftover `1`. `1 / 1` gives one `1`, leftover `0`. `used` is `1 + 1 + 1`. The second line is `0`, which means the amount is finished. `16` cannot be made with two coins. `10 + 5` is `15`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Jump Game](https://leetcode.com/problems/jump-game/) — Medium
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/) — Medium
3. [Gas Station](https://leetcode.com/problems/gas-station/) — Medium
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) — Medium
5. [Partition Labels](https://leetcode.com/problems/partition-labels/) — Medium
6. [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) — Medium
