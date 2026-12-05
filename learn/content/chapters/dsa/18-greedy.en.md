---
title: Greedy
slug: greedy
section: dsa
description: Activity selection by earliest finish, and coin change with 10, 5, and 1.
tags: [greedy, activity, coins]
---

## Introduction

In the previous chapters you were walking a graph. Greedy is not a walk. Greedy is a local rule. Take the choice that looks best right now by the rule, and do not go back and change it. The rule is useful only when this local choice does not spoil the best answer later. Every problem has a different rule. "Always take the largest" is not the whole meaning of greedy.

This chapter has two problems. The first is activities, already sorted by end time: `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)`. The rule is to take the one that finishes first, then take the next one that starts after that end. Three activities fit. The second problem makes the amount `16` from the coins `10`, `5`, and `1`. The largest coin comes first. Three coins are used, `10 + 5 + 1`, and the leftover is `0`.

This chapter asks three questions. Why do we take the local choice now, and what does it mean for the rule to be safe? How do we sort activities by end time and then choose the next start? Why does the largest coin come first, and why is this rule safe on `10, 5, 1`?

There are two complete files. `ActivityPick` prints one number, the count `3`. `CoinGreedy` prints two numbers, the coins `3` and the leftover `0`. Neither file sorts. The data arrives in the order the rule needs. Write the choice on paper first, then match the output.

A system like IRCTC's could pick the activity that ends first and keep that choice. A system like Paytm's could try the largest coin first when the coin set makes that rule safe, as `10`, `5`, and `1` do in this chapter. Those are public greedy ideas. They are not a private IRCTC timetable and not a private Paytm number.

## 1. A local rule

:::company
name: IRCTC
hi: Ek system jaise IRCTC woh activity chun sakta hai jo sabse pehle khatam ho, aur us choice ko wapas na khole. Yeh public greedy idea hai, IRCTC ka private number nahi.
en: A system like IRCTC's could pick the activity that ends first and keep that choice. This is a public greedy idea, not a private IRCTC number.
:::

:::steps
title: One choice, then move on
subtitle: Like IRCTC, the activity that ends first is the one you take
nodes: Choices | Rule | Keep
captions: what is left | ends first | do not undo
pill: ok | greedy
step: 1. Pick now | Take the choice the rule calls best at this moment | focus: 0
step: 2. Do not undo | The next decision happens on the room that choice left behind | focus: 1
step: 3. Keep | This node is Keep. Its role in the picture is do not undo. | focus: 2
:::

### 1.1 One choice now

:::steps
title: One choice now
subtitle: Like a worked trace of One choice now
nodes: One | choice | now
captions: start | check | result
pill: ok | trace
step: 1. One | In greedy you do not try the whole future at once. | focus: 0
step: 2. choice | You write a rule that gives the choice now. | focus: 1
step: 3. now | For activities the rule is: give the room to the meeting that finishes first. | focus: 2
:::

In greedy you do not try the whole future at once. You write a rule that gives the choice now. For activities the rule is: give the room to the meeting that finishes first. For coins the rule is: take as many of the largest coin as fit in the amount. After the choice is made, you do not undo it. The next decision happens on the space that remains after that choice.

This is different from BFS. BFS kept many nodes in the queue at once. Greedy keeps one choice and moves forward. It is also different from Dijkstra. Dijkstra could improve an old distance, by relaxing. Greedy does not open its old choice and say "maybe that was wrong." That is why the rule has to be safe in advance. A wrong rule will be fast, and the answer will be weak.

Picture one meeting room and one cashier. The person with the room does not have to walk the whole calendar every minute. They need to know which of the meetings that remain will free the room soonest. The cashier needs to know how much the largest note covers. Both rules are small. Both give the right count on the data in this chapter. Neither becomes correct by itself on every new set of data.

A system like IRCTC's could pick the activity that ends first, then look only at what can start after that end. It would not go back and swap the first choice. That is a public greedy idea for a shared slot. It is not a private train number.

### 1.2 The rule must be safe

Safe means: after the local choice, the best count still remains. On activities, "take the one that starts first" is unsafe. Picture three meetings, different from this file: `(1,10)`, `(2,4)`, `(4,6)`. The one that starts first is `(1,10)`. If you take it, both `(2,4)` and `(4,6)` collide inside it. The count stays `1`. If you choose by end time, you get `(2,4)` first, then `(4,6)`, because that one starts at `4`. The count is `2`. The first long meeting ate the room. A meeting that finishes early leaves the rest of the day open.

Not every coin set is safe either. Take coins `4`, `3`, `1` and the amount `6`. Largest first: one `4`, leftover `2`, then two `1`. Three coins. Two `3` coins make `6` with two coins. Largest-first spends an extra coin here. That is why the rule in `CoinGreedy` is written for `10, 5, 1`. Do not copy it onto `4, 3, 1`.

> Remember: greedy is a local rule that does not open a choice again. Keep a rule only when it does not spoil the best answer. A meeting that starts early, and an arbitrary coin set, are both unsafe examples. The two rules in this chapter are safe on their own data.

A small way to feel safety is this. In activities, if you choose some other first meeting that finishes later, the room becomes free later. Less time remains for the other meetings, not more. On coins `10, 5, 1`, if you use two `5` coins in place of one `10`, the count grows. If you use five `1` coins in place of one `5`, the count grows. On this set, taking the larger coin reduces the count.

## 2. Activities

:::company
name: IRCTC
hi: Ek system jaise IRCTC activities ko end time se dekh kar agli woh le jo pehli chuni hui ke end ke baad shuru ho. Yeh public idea hai, IRCTC ka private number nahi.
en: A system like IRCTC's could order activities by end time and take the next one that starts after the chosen activity ends. This is a public idea, not a private IRCTC number.
:::

:::steps
title: Pick the early finish
subtitle: Like IRCTC, the activity that finishes earlier is taken first
nodes: End time | Next start | Count
captions: sort order | start >= end | taken
pill: ok | activities
step: 1. Earliest finish | The first activity is the one that ends first | focus: 0
step: 2. Next start | Take it when the start is at the end or after the end | focus: 1
step: 3. Count | This node is Count. Its role in the picture is taken. | focus: 2
:::

### 2.1 Sort by end time

:::steps
title: Sort by end time
subtitle: Like a worked trace of Sort by end time
nodes: a[i][0] | a[i][1] | {1, 3} | {2, 4}
captions: start | check | result | edge
pill: ok | trace
step: 1. a[i][0] | An activity is a pair: start and end. | focus: 0
step: 2. a[i][1] | The array in the file is , , , . | focus: 1
step: 3. {1, 3} | The end times are , , , and . | focus: 2
step: 4. {2, 4} | They are already increasing. | focus: 3
:::

An activity is a pair: start and end. `a[i][0]` is the start. `a[i][1]` is the end. The array in the file is `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`. The end times are `3`, `4`, `5`, and `7`. They are already increasing. `ActivityPick` does not call `sort`. If you drop the pairs in a scrambled order, the loop will pick the wrong first meeting, because it treats index `0` as the one that finishes first.

The rule has two parts. The first part: sort by end time. The second part: walk that order and take the meetings that start after the end of the meeting you already chose. This file does only the second part. The sort has already happened on your paper, through the sample. In the assignment the data will be unsorted. There you will sort first, then think through this same loop.

`count` starts at `1`, not at `0`. The first meeting has been chosen directly, before the loop. `end` is its finish, `a[0][1]`, which means `3`. The loop starts at index `1`, on the remaining meetings. On an empty array `a[0]` will crash. This file has four pairs. An empty list is not the case of this `main`.

The first meeting `(1,3)` is chosen because, after the sort, it finishes earliest. `(2,4)` finishes later. If you pick it first, the room is not free until `4`, and `(3,5)` collides. The choice that finishes early leaves room for the other two.

A system like IRCTC's could order slots by the time they free the resource, then take the next slot that starts at or after that free time. The pairs in this file are the chapter's sample. They are not a private timetable.

### 2.2 Next start

The loop compares the start of every next meeting with `end`. If `a[i][0] >= end`, take the meeting, increase `count`, and replace `end` with the end of this new meeting. `>=` means the next meeting may start on the minute of the end. If the room is free at `3`, the next group may arrive at `3`. A strict `>` would reject `(3,5)`, because the start `3` is equal to the end `3`. The file uses `>=`. Back to back is allowed.

The trace is this. `count = 1`, `end = 3`, and the first meeting `(1,3)` has already been chosen.

The start of `(2,4)` is `2`. `2 >= 3` is false. It starts inside the first meeting. Skip it. `end` stays `3`.

The start of `(3,5)` is `3`. `3 >= 3` is true. Take it. `count` is `2`. `end` is now `5`.

The start of `(5,7)` is `5`. `5 >= 5` is true. Take it. `count` is `3`. `end` is now `7`.

The three chosen meetings are `(1,3)`, `(3,5)`, and `(5,7)`. The one left out is `(2,4)`. The three do not collide with each other. `(1,3)` and `(3,5)` meet at `3`, and the code treats that as allowed. `(3,5)` and `(5,7)` meet at `5`. There is no place to insert `(2,4)` in the middle, because from `2` to `3` the first meeting is still running.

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

The single line is the count. Names are not printed. Which three were chosen is something you know from the trace. If the output is `4`, the overlap check has been removed. If it is `2`, `>=` has become `>`. `(3,5)` is rejected because its start `3` is equal, `end` stays at `3`, and `(5,7)` is still chosen because `5` is larger than that `3`. The count falls from `3` to `2`. Run `javac ActivityPick.java` and then `java ActivityPick`.

## 3. Coins

:::company
name: Paytm
hi: Ek system jaise Paytm amount banate waqt sabse bada coin pehle le sakta hai, jab yeh chapter wala set 10, 5, aur 1 ho. Yeh public idea hai, Paytm ka private number nahi.
en: A system like Paytm's could make an amount by taking the largest coin first when the set is 10, 5, and 1, as in this chapter. This is a public idea, not a private Paytm number.
:::

:::steps
title: Largest coin that fits
subtitle: Like Paytm, the larger coin is used first
nodes: Amount | Largest | Leftover
captions: what remains | divide | next coin
pill: ok | coins
step: 1. How many fit | Divide the amount by the coin | focus: 0
step: 2. Remainder | The leftover amount moves on to the next coin | focus: 1
step: 3. Leftover | This node is Leftover. Its role in the picture is next coin. | focus: 2
:::

### 3.1 Largest coin first

:::steps
title: Largest coin first
subtitle: Like a worked trace of Largest coin first
nodes: CoinGreedy | 16 | 10 | 5
captions: start | check | result | edge
pill: ok | trace
step: 1. CoinGreedy | makes the amount from the coins , , and . | focus: 0
step: 2. 16 | The order of the array is the rule: largest first. | focus: 1
step: 3. 10 | If you write first, the loop will fill the whole amount with first, sixteen coins, and will never get any work. | focus: 2
step: 4. 5 | The order is written from large to small for that reason. | focus: 3
:::

`CoinGreedy` makes the amount `16` from the coins `10`, `5`, and `1`. The order of the array is the rule: largest first. The loop does not sort. If you write `1` first, the loop will fill the whole amount with `1` first, sixteen coins, and `10` will never get any work. The order is written from large to small for that reason.

Each coin has two integer lines. `amount / coin` says how many such coins fit. Integer division cuts off the fraction. `16 / 10` means `1`, not `1.6`. That count is added into `used`. `amount %= coin` is the leftover. `16 % 10` means `6`. The next coin runs on this `6`, not on the old `16`.

The trace: `used = 0`, `amount = 16`.

Coin `10`: `16 / 10 = 1`, `used = 1`, leftover `6`.

Coin `5`: `6 / 5 = 1`, `used = 2`, leftover `1`.

Coin `1`: `1 / 1 = 1`, `used = 3`, leftover `0`.

The print of `used` is `3`. The print of the remaining `amount` is `0`. The three coins are `10 + 5 + 1`. `16` cannot be made with two coins: `10 + 5 = 15`, and `10 + 10 = 20`. There is no combination in this set with fewer than three coins.

A coin in the middle can also be used zero times. Picture the amount `23`, with the same coins. Two `10` coins make `20`, leftover `3`. `3 / 5 = 0`, `used` does not grow, and the leftover stays `3`. Then three `1` coins. Five coins in total, leftover `0`. The `5` note did not fit in this amount. The loop does not ask for a separate `if` in order to skip it. A division result of `0` is the skip.

A system like Paytm's could try the largest coin that fits, then the next coin on whatever amount remains. In this chapter that rule is safe for `10`, `5`, and `1`. Those values are the chapter's sample. They are not a private Paytm denomination list.

### 3.2 This coin set is safe

:::steps
title: This coin set is safe
subtitle: Like a worked trace of This coin set is safe
nodes: 10 | 5 | 1 | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 10 | On , , and , largest-first gives the best count. | focus: 0
step: 2. 5 | is a multiple of , twice. | focus: 1
step: 3. 1 | is a multiple of five coins. | focus: 2
step: 4. 0 | If you break a larger coin into smaller coins, the coin count grows. | focus: 3
:::

On `10`, `5`, and `1`, largest-first gives the best count. `10` is a multiple of `5`, twice. `5` is a multiple of five `1` coins. If you break a larger coin into smaller coins, the coin count grows. It does not shrink. That is why it is not better to skip a larger coin that fits now and start with smaller coins. `1` is at the end, so no positive leftover gets stuck. On this set the second line will be `0` after every non-negative amount, as long as the amount starts at `0` or above and the coins include `1`.

On `4`, `3`, `1` there is no chain of multiples like that. `4` is not made of two `3` coins. On the amount `6`, if you take one `4`, `2` remains, `3` does not cover that `2`, and two `1` coins are used. Two `3` coins were better. Greedy gets stuck there because the first choice does not open again. The array in this file is not that set.

The leftover line is printed so you can see that the rule was able to finish the amount. `0` means nothing remained. If the coin list had no `1` and the amount were `16`, with only `10` and `5`, then `used` would be `2` and the leftover would be `1`. The program would not crash. It would show an unfinished amount. This file has `1`, so the second line is `0`.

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

The first line is how many coins were used. The second line is how much amount remained. `10 + 5 + 1` is not printed separately. You know it from the division: one `10`, one `5`, one `1`. Run `javac CoinGreedy.java` and then `java CoinGreedy`. The `3` in the activities file is a count of meetings. The `3` in this file is a count of coins. Same number, different question. The second line exists only in the coin file.

Keep both programs in mind together. In activities the small finish is the first choice. In coins the large coin is the first choice. Both are greedy because both move forward by one local rule and do not turn back. The direction of the rule is not the same. The problem tells you the direction.

## Complexity

On activities `(1,3)`, `(2,4)`, `(3,5)`, `(5,7)` the rule is: take the one that finishes first, then the next one that starts after that end. The data is already sorted by end time, so one walk is `O(n)` and three activities fit. A sort is a separate `O(n log n)` when the input is not sorted. Extra space is `O(1)`, only the last end and the count. A wrong rule, such as the longest activity first, can shrink the count. Greedy is correct only when the local choice does not break the later best.

Coins `10, 5, 1` make amount `16`: one `10`, one `5`, one `1`, three coins, leftover `0`. When the denominations are sorted, each coin divides the amount once. The time is the number of denominations, here `O(1)` because the three coins are fixed. When the amount is large, a loop that subtracts `1` over and over would be `O(amount)`. Write a division, `O(1)` per coin. This set is canonical, so greedy is optimal. On coins `1, 3, 4` and amount `6`, greedy returns `4+1+1`, three coins, while `3+3` is two. Greedy breaks there. You want DP.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Activity walk, already sorted | `O(n)` | `O(1)` | The end-time order is given. Three activities fit in this sample. |
| Activity sort plus walk | `O(n log n)` | `O(1) extra` | The sort is a separate bill. The walk after it is `O(n)`. |
| Coins 10, 5, 1 | `O(1) here` | `O(1)` | Three fixed coins, division. Amount `16` is three coins. |
| Greedy coins, non-canonical | `wrong answer` | `O(1)` | On `1, 3, 4` and amount `6`, greedy is not optimal. Use DP. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Jump Game](https://leetcode.com/problems/jump-game/). One max reach is `O(n)`. Either the last index is reachable or it is not. A `0` jump can trap you in the middle.
2. [Jump Game II](https://leetcode.com/problems/jump-game-ii/). Like BFS layers, `O(n)` for the jumps. Keep the current end and the farthest.
3. [Gas Station](https://leetcode.com/problems/gas-station/). One walk is `O(n)`. If the total gas is short, return `-1`. Start where the tank fell below zero.
4. [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/). Sort by end in `O(n log n)`, then a walk like the activity rule. Count the removals.
5. [Partition Labels](https://leetcode.com/problems/partition-labels/). The last index of each letter is `O(n)`. Cut when the window reaches that last index.
6. [Hand of Straights](https://leetcode.com/problems/hand-of-straights/). A sort or a map. Group size `k`. A leftover card is false.
7. [Assign Cookies](https://leetcode.com/problems/assign-cookies/). Sort both in `O(n log n)`, then two pointers. The smallest child who is satisfied.
## Summary

- **1. A local rule.** In greedy you do not try the whole future at once.
- **2. Activities.** The array in the file is `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`.
- **3. Coins.** `CoinGreedy` makes the amount `16` from the coins `10`, `5`, and `1`.
- greedy is a local rule that does not open a choice again. Keep a rule only when it does not spoil the best answer. A meeting that starts early, and an arbitrary coin set, are both unsafe examples. The two rules in this chapter are safe on their own data.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why is `(2,4)` skipped when `(3,5)` is chosen?

:::answer
Start from `(2,4)`, `(3,5)`. In the previous chapters you were walking a graph. Take the choice that looks best right now by the rule, and do not go back and change it. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does `count` not start at `0`?

:::answer
Start from `count`, `0`. On `10`, `5`, and `1`, largest-first gives the best count. If you break a larger coin into smaller coins, the coin count grows. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. If you replace `>=` with `>`, which meetings fall out?

:::answer
Start from `>=`, `>`. Picture one meeting room and one cashier. The person with the room does not have to walk the whole calendar every minute. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does the file not sort the activities? What order does it assume the array is in?

:::answer
Start from the sample in the question. The array in the file is `{1, 3}`, `{2, 4}`, `{3, 5}`, `{5, 7}`. The end times are `3`, `4`, `5`, and `7`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. How many times are `10`, `5`, and `1` used on `16`? Write the three division steps.

:::answer
Start from `10`, `5`, `1`, `16`. A coin in the middle can also be used zero times. Picture the amount `23`, with the same coins. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is the `5` coin used zero times on the amount `23`?

:::answer
Start from `5`, `23`. A coin in the middle can also be used zero times. Picture the amount `23`, with the same coins. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. On coins `4`, `3`, `1` and the amount `6`, why does largest-first count three coins, when two `3` coins are enough?

:::answer
Start from `4`, `3`, `1`, `6`. On `10`, `5`, and `1`, largest-first gives the best count. If you break a larger coin into smaller coins, the coin count grows. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

On paper, sort four meetings by end time, then apply the same next-start rule. The pairs are these, unsorted for now: `(6,8)`, `(1,3)`, `(2,5)`, `(5,7)`. After the sort the order should be `(1,3)`, `(2,5)`, `(5,7)`, `(6,8)`. Take the first meeting. Skip the one whose start is before the current end. Take the one whose start is equal to the end or after it, and change the end. Write the count and the chosen pairs.

The count should be `2`. `(1,3)` is chosen, and the end is `3`. `(2,5)` collides at start `2`. `(5,7)` is chosen at start `5`, and the end is `7`. `(6,8)` collides with this new end at start `6`. The chosen pairs are `(1,3)` and `(5,7)`. Along with that, write the account of the amount `23` from coins `10`, `5`, and `1`. Two `10` coins, zero `5` coins, three `1` coins, five coins in total, leftover `0`. Then change the numbers in `ActivityPick` and `CoinGreedy` to these samples and run them. Do not put the meetings into the file without sorting them, because that file does not sort. Leave the coin array in large-to-small order.

## Q&A

:::qa
Why does a greedy choice not change again?
---
The whole method of greedy is that the choice now is final. In activities, once a meeting is chosen, we do not remove it and try a different first meeting. In coins, once a `10` is taken, we do not break it and try two `5` coins. The next decision happens on the space that remains: a new end time, or a new leftover amount.

That is why the rule has to be safe. The code will not repair a wrong first choice. Dijkstra could improve a distance. There is no improvement like that here. If you take `(1,10)` first, the other short meetings collide and fall out, and the program will not search for the second possibility by itself.
:::

:::qa
Why is earliest finish safe, and earliest start not safe?
---
A meeting that finishes early frees the room early. More time remains for the other meetings. If some other first meeting finishes later, the free time moves backward. The count cannot grow. That is why sorting by end, then taking the first one, is safe for activities.

Earliest start does not even look at how long the meeting will hold the room. `(1,10)` starts first and blocks both `(2,4)` and `(4,6)`. The rule that finishes early chooses those two. The file in this chapter runs earliest finish, and the data is already in that order.
:::

:::qa
Why is (2,4) skipped?
---
The first chosen meeting is `(1,3)`, and `end` is `3`. The start of `(2,4)` is `2`, which is before `3`. The room is still in the first meeting. `2 >= 3` fails, so the count does not grow and `end` does not change. The next check is still against `3`, not against `4`.

`(3,5)` matches that same `end`, because the start is `3`. If `(2,4)` had been chosen, `end` would become `4` and `(3,5)` would collide. The count would still sit near two, but the file does not choose that path. It stays with the one that finishes early, which leaves room for both `(3,5)` and `(5,7)`.
:::

:::qa
Why does `>=` allow a back-to-back meeting?
---
`end` is the minute when the room becomes free. If the next start is on that same minute, the two are not inside the room together. One finishes, and the other starts. `(1,3)` and `(3,5)` meet at `3` this way. `(3,5)` and `(5,7)` meet at `5`. The condition `>=` accepts them.

If it were `>`, an equal start would be rejected. `(3,5)` would fall, because the start `3` is equal to the end `3`. `end` would still stay `3`, so `(5,7)` would still be chosen, because `5 > 3`. The count would stay `2`, not `3`. The sample in the file treats back to back as allowed. This code does not require an empty minute between meetings.
:::

:::qa
Why do three coins get used for 16?
---
`16 / 10` gives one `10`, leftover `6`. `6 / 5` gives one `5`, leftover `1`. `1 / 1` gives one `1`, leftover `0`. `used` is `1 + 1 + 1`. The second line is `0`, which means the amount is finished.

`16` cannot be made with two coins. `10 + 5` is `15`. `10 + 1` is `11`. `5 + 5` is `10`. No combination in this set makes `16` with fewer than three coins. That is why the greedy `3` is also the best here. Replacing `10` with smaller coins does not reduce the count.
:::

:::qa
Why can largest-first get stuck on the coin set 4, 3, 1?
---
On the amount `6` the largest coin that fits is `4`. The leftover is `2`. `3` does not fit in that `2`. Two `1` coins are used. The total is three coins. Greedy does not put `4` back, so the path of two `3` coins never opens. Two `3` coins together make `6` with two coins.

On `10, 5, 1` there is no getting stuck like that, because a larger coin is made of the smaller coins and the count grows when you break it. With `1` present, the leftover reaches `0`. That is why the array in `CoinGreedy` is a safe set. Copying this same loop onto every coin list does not turn greedy into magic.
:::
