---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Climbing stairs with two previous answers, and a tiny 0/1 knapsack.
tags: [dp, knapsack, stairs]
---

## Introduction

The plain meaning of dynamic programming is this: a larger answer is built from smaller answers, and that same smaller answer is asked for again and again. You compute it once and keep it. The next time you do not run the tree again. The place you keep it can be one variable, or it can be an array.

Abhishek, you have already seen recursion. There a method called itself on a smaller input. The stair question also has a smaller input: the number of ways to reach `n` stairs is the sum of the ways for `n - 1` and the ways for `n - 2`. The difference is that the code in this chapter does not build that tree. It slides two numbers forward. The second program is a small knapsack. The best value for each capacity sits in an `int` array.

Two numbers in this chapter are worth keeping. The value of `ways(4)` is `5`. The value of `ways(2)` is `2`. The knapsack has two items. The first has weight `2` and value `3`. The second has weight `3` and value `4`. The capacity is `5`. The best value is `7`, because both items fit together. The output is below. Add it by hand first, then match it with the print.

The name dynamic programming is long. The work is not long. Write the smaller answer, use it again, and run the loop in the direction that does not spoil the older answer. In the knapsack that direction is right to left. The reason for that direction, with the numbers, is in section 3.

## 1. Reuse a smaller answer

:::company
name: Google
hi: Ek system jaise Google ka search chhota jawab ek baar nikal kar rakh sakta hai, taaki wahi hisaab dobara na chale. Yeh Google ka private code nahi hai.
en: A system like Google's could store a smaller answer and reuse it instead of computing it again. This is an analogy, not Google's source code.
:::

:::steps
title: Reuse the answer
subtitle: Like Google reading a smaller answer again
nodes: Ask | Store | Read
captions: overlap | save | reuse
pill: ok | ready
step: 1. Same question | The smaller answer comes back in several branches
step: 2. Read it | A number written once is not computed again next time
:::

### 1.1 Overlap

Overlap means the same smaller question comes back in many branches. Think about the stairs. The last step that reaches `n` stairs is either one stair or two stairs. Before a one-stair step you were at `n - 1`. Before a two-stair step you were at `n - 2`. The two groups are different, because the last step is different. That is why their counts are added.

`ways(4)` needs `ways(3)` and `ways(2)`. `ways(3)` itself needs `ways(2)` and `ways(1)`. `ways(2)` was asked for in two places. Once directly for `ways(4)`, and once inside `ways(3)`. That is the overlap. With two stairs this repeat looks small. As soon as `n` grows, that same `ways(2)` will come back in a hundred branches if you compute it with recursion every time.

The recursion tree does not give a wrong answer. It does the same addition again and again. The decision in dynamic programming is: do not compute the same addition a second time. Read the number that has already been found once. In the stairs that number lives in two variables. In the knapsack that number lives in `dp[c]`, where `c` is the capacity.

One more picture. You ask for a copy of a bill, and every counter calculates that same copy again. Keep the total from the first time, and show it at the next counter. Overlap is when the bill total is the same at many counters. Storing it is the next step.

### 1.2 Store it

Storing means keeping the smaller answer under some name, so the next call can read it. If there is an array, the index is the name of that smaller question. `dp[5]` can mean the best value for capacity `5`. If there are two variables, their names are the previous two stair counts.

In Java, `new int[cap + 1]` builds an array that holds `0` in every slot. That is the default. The knapsack starts from this zero, because no item has been seen yet and the value is zero. A later loop updates this array. The old zero stays until some item gives a better value at that capacity.

The stair code does not build an array. It needs only the two previous answers, not the whole history. `a` is the older one, and `b` is the newer one. The new sum is `a + b`. Then `a` moves into the place where `b` was, and `b` becomes the new sum. Two boxes slide forward. Memory stays small, and a small case such as `n = 4` can be walked by hand.

While you store, this question matters: the number I am reading, which round does it belong to? In the stairs, `a` and `b` are always the answers of the two steps before the current step. In the knapsack, whether `dp[c - weight]` has already been updated by this item is told by the direction of the loop. The wrong direction adds the same item twice. The right direction reads the answer from the previous items. That is the whole job of section 3.2.

## 2. Stairs

:::company
name: Google
hi: Ek system jaise Google ka chhota planner seedhiyon ke do pichle jawab jod kar agla count nikaal sakta hai. Yeh Google ka private code nahi hai.
en: A system like Google's could add the two previous stair counts to get the next one. This is an analogy, not Google's source code.
:::

:::steps
title: Stair counts
subtitle: Like Google adding the two previous stair counts
nodes: One | Two | Next
captions: earlier | previous | sum
pill: ok | ready
step: 1. Two older counts | The value of ways(1) is 1 and the value of ways(2) is 2
step: 2. Add them | ways(4) is the sum of those two previous counts, and the value is 5
:::

### 2.1 One step or two

The stairs stand in one line. One step climbs one stair. The other step climbs two stairs. You must reach `n` from zero. Order matters. `1` then `2` is a different path from `2` then `1`.

`ways(1)` is one. Only a single step. In the code, when `n <= 2` the method returns `n` directly, so the value of `ways(1)` is `1`. `ways(2)` has two ways. Two single steps: `1+1`. Or one double step: `2`. So the return value is `2`. These two numbers are the start of the later loop.

`ways(3)` is the sum of those two. If the last step is single, the paths before it are `ways(2)`. If the last step is double, the path before it is `ways(1)`. `2 + 1 = 3`. The three paths are: `1+1+1`, `1+2`, and `2+1`.

`ways(4)` means `ways(3) + ways(2)`. `3 + 2 = 5`. The five paths are these.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

None of these paths is repeated. `2+2` appears once. `1+1+2` and `2+1+1` are different because the double step is in a different place. The count is five, so `ways(4)` prints `5`.

These numbers are `1, 2, 3, 5`. Each number is the sum of the previous two. You do not have to call this Fibonacci. Here the meaning is the number of ways up the stairs. Before you apply a formula from memory, write this list for `n = 4` yourself. The list and the return value of the code should match.

### 2.2 Two variables

There is no need to keep the whole array, because the new step needs only the two previous numbers. The code starts with `a = 1` and `b = 2`. These are `ways(1)` and `ways(2)`. The loop runs from `i = 3` to `i = n`.

On each turn, `c = a + b`. `c` is the answer for the current `i`. Then `a = b` and `b = c`. The old `a` goes away, because the next stair does not need it. The new pair becomes `n - 2` and `n - 1` for the next stair.

Here is the trace for `ways(4)`. Start with `a = 1`, `b = 2`. At `i = 3`: `c = 3`, then `a = 2`, `b = 3`. At `i = 4`: `c = 5`, then `a = 3`, `b = 5`. The loop ends. The method returns `b`, which is `5`.

`ways(2)` never enters the loop. `n <= 2` is true, and the method returns `2` at once. `main` first prints `ways(4)`, then `ways(2)`. The two lines are `5` and `2`.

```java ClimbStairs.java run
public class ClimbStairs {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // verified sample for this note
        System.out.println(ways(4));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
5
2
```

`int a = 1, b = 2` declares two variables on one line. Both are `int`. `c` is inside the loop, so each turn builds a new local variable. `a` and `b` are outside the loop, so they keep sliding. The return is `b`, not `c`, because `c` lives only inside the loop block. The last sum has already been copied into `b`.

If someone asks for `n = 5`, one more turn runs. From `a = 3` and `b = 5`, `c = 8`, and `b` becomes `8`. There will be eight paths. The code stays the same. The loop simply goes around once more. In the assignment you will get this eight from the variables. Writing the list is optional.

## 3. Knapsack

:::company
name: Flipkart
hi: Ek system jaise Flipkart ka cart budget ke andar items ka best value rakh sakta hai. Item poora lo ya chhodo. Yeh Flipkart ka private cart nahi hai.
en: A system like Flipkart's could fill a cart up to a budget and keep the best value. Take a whole item or leave it. This is an analogy, not Flipkart's source code.
:::

:::steps
title: Cart and budget
subtitle: Like Flipkart filling a cart up to a budget
nodes: Item | Budget | Value
captions: once | capacity | best
pill: ok | ready
step: 1. Both items | Weights 2 and 3 fit inside capacity 5
step: 2. Best value | Values 3 and 4 together make the last slot 7
:::

### 3.1 Weight and value

A knapsack is a bag. The weight of an item takes space in the bag. The value of an item is the benefit you want to keep. In this demo the capacity of the bag is `5`. There are two items. The first has weight `2` and value `3`. The second has weight `3` and value `4`. A fraction of an item is not allowed. Take the whole item, or leave it. This is called 0/1 knapsack. `0` means leave it. `1` means take it once. The same item does not go in twice.

Write the four choices by hand.

Take nothing. Weight `0`, value `0`.

Only the first. Weight `2`, value `3`. It fits in capacity `5`.

Only the second. Weight `3`, value `4`. This fits too.

Both. Weight `2 + 3 = 5`, value `3 + 4 = 7`. The weight equals the capacity, so it fits.

The best value is `7`. The code will keep this in `dp[5]`. A number larger than `7` is not possible on this input, because there is no third item and an item cannot be taken twice.

The length of `dp` is `cap + 1`, which is `6`. The index runs from `0` to `5`. `dp[c]` means: from the items seen so far, what is the best value at capacity `c`? At the start every index is `0`. `dp[0]` always stays `0`. At capacity zero no item fits.

The outer loop is over items. `i = 0` is the first item, and `i = 1` is the second. The inner loop is over capacity. That is the topic of the next subsection, because its direction is what protects 0/1. Remember this much here: `take = dp[c - w[i]] + v[i]`. The best value of the smaller capacity, plus the value of this item. If this is larger than `dp[c]`, only then does `dp[c]` change. If it is smaller, the old value stays. The old value is the answer that says "leave this item out."

### 3.2 Loop capacity from the right

The inner loop is this: `for (int c = cap; c >= w[i]; c--)`. Capacity starts at `5` and falls down to the weight. The first item has weight `2`, so the values of `c` are `5, 4, 3, 2`. `c = 1` and `c = 0` never run for this item, because the item does not fit there.

The first item has value `3` and weight `2`. At every step `dp[c - 2]` is still `0`.

At `c = 5`: take is `0 + 3 = 3`. `dp[5]` becomes `3`.

At `c = 4`: take is `3`. `dp[4]` becomes `3`.

At `c = 3`: take is `3`. `dp[3]` becomes `3`.

At `c = 2`: take is `3`. `dp[2]` becomes `3`.

The array is now this: `0` at index `0` and `1`, and `3` from index `2` through `5`. There is one item, and it was taken once. At capacity `4` the value is not `6`. `6` would appear if the same item were added twice. The backward loop did not do that.

The second item has weight `3` and value `4`. The loop runs `c = 5, 4, 3`.

At `c = 5`: `dp[2] + 4 = 3 + 4 = 7`. `7` is larger than the `3` in `dp[5]`, so `dp[5] = 7`. These are both items. `dp[2]` is the value of the first item. Plus `4` is the second item. The weight is `2 + 3 = 5`.

At `c = 4`: `dp[1] + 4 = 4`. `dp[1]` is zero, because the first item does not fit in capacity `1`. `4` is larger than the old `3`, so `dp[4] = 4`. Both items do not fit in capacity `4`, because their weight is `5`. Only the second item is better.

At `c = 3`: `dp[0] + 4 = 4`. `dp[3]` becomes `4`.

`dp[2]` is not updated in this loop, because `c` only goes down to `3`. The `3` from the first item stays there. The final array is: `0, 0, 3, 4, 4, 7`. The print is `dp[5]`, which is `7`.

| cap | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| start | 0 | 0 | 0 | 0 | 0 | 0 |
| after first item | 0 | 0 | 3 | 3 | 3 | 3 |
| after second item | 0 | 0 | 3 | 4 | 4 | 7 |

Now think about that same first item, weight `2` and value `3`, and reverse the loop, left to right, up to capacity `4`. At `c = 2`, `dp[2] = 3`. When `c = 4` arrives, `dp[2]` has already changed in this same round. `take = 3 + 3 = 6`. `6` means the same item twice. That is wrong in a 0/1 knapsack. When you walk from right to left, `c = 4` comes first. At that moment `dp[2]` is still the old `0`. Take is `3`. The item is written once.

Backward is safe because `dp[c - weight]` is a smaller index. The smaller index will be visited later in this round. Until the larger index reads it, the smaller index is still the answer from the previous items. The new number for this item has not been written there yet. When the next item arrives, the array will walk from right to left again, and by then this new number will have become "the previous item."

> Remember this: the capacity loop runs from right to left, so that `dp[c - weight]` has not yet been updated by this item. Otherwise the same item gets added twice.

```java KnapsackDemo.java run
public class KnapsackDemo {
    public static void main(String[] args) {
        // verified sample for this note
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[] dp = new int[cap + 1];
        for (int i = 0; i < w.length; i++) {
            for (int c = cap; c >= w[i]; c--) {
                int take = dp[c - w[i]] + v[i];
                if (take > dp[c]) dp[c] = take;
            }
        }
        System.out.println(dp[5]);
    }
}
```

**Expected output**

```output
7
```

`if (take > dp[c])` writes only when taking is better. If the values are equal, the old number stays. This input has no equal case. Together the two items make `7`, which is larger than `3` from the first item alone and larger than `4` from the second item alone. `main` prints only `dp[5]`. The array in the middle is not printed. Read it from the table above.

If the capacity were `4`, the best would be `4`, only the second item. Both do not fit. You can see that from the table without changing the code. If the capacity changes, the length of `dp` changes, and the right-to-left rule stays the same.

## Practice Questions

1. What are the values of `ways(1)`, `ways(2)`, `ways(3)`, and `ways(4)`? Write the five paths for `ways(4)`.
2. In ClimbStairs, why are `a` and `b` equal to `1` and `2` at the start?
3. Why does `ways(2)` never enter the loop?
4. Two items, weights `2` and `3`, values `3` and `4`, capacity `5`. What is the value of only the first, only the second, and both?
5. After the first item, why is `dp[4]` not `6`?
6. How does the second item use `dp[2]` at `c = 5`, and which two values add up to `7`?
7. How does a left-to-right loop add one item twice? Say the small example of weight `2` and value `3` in your own words.

## Assignment

On paper, compute `ways(5)` from the same two variables. Start `a` and `b` at `1` and `2`. For `i = 3`, `i = 4`, and `i = 5`, write `c`, then the new `a`, then the new `b`. Call the final `b` the value of `ways(5)`. Then, in one sentence, write why `ways(5)` is the sum of the two previous answers.

After that, build the knapsack table again, capacity `5`, with the same two items. For each item, write the values of `c` in the order the loop runs: from the larger capacity to the smaller capacity. At each `c`, write the arithmetic for `take` and say whether `dp[c]` changed. The last line should have `dp[5]` equal to `7`. Separately, write four sentences: if the capacity loop moves from `2` toward `5`, why `dp[4]` can become `6` on the first item, and why that same slot stays `3` when the loop runs from right to left. Do not add a new Java file. The table and those four sentences are the assignment.

## Q&A

:::qa
What do overlap and store mean in dynamic programming?
---
Overlap means the same smaller question comes back in many places. In the stairs, `ways(4)` asks for `ways(2)` and `ways(3)` also asks for it. If you count with recursion every time, that same addition repeats. On a small `n` the answer stays correct and the work still grows.

Storing stops that repeat. Keep the value `2` of `ways(2)` once, and read it the next time. In the knapsack the store is `dp[c]`, the best value for a capacity. In the stairs the store is two variables, because only the two previous answers are needed. In an interview, say this: a smaller answer is repeating, write it down, then build the larger answer from what you wrote.
:::

:::qa
Why does the last step in climbing stairs make two groups?
---
The last step is either one stair or two stairs. Every path whose last step is one stair comes after the paths that reach `n - 1`. Every path whose last step is two stairs comes after the paths that reach `n - 2`. The last step is different, so these two groups do not sit inside each other.

Their counts are added. `ways(4) = ways(3) + ways(2) = 3 + 2 = 5`. The list of five includes `2+2` and also `1+1+1+1`. The code does not write this list. It keeps only the count. Match it with the list so that `5` is understood, not only memorized.
:::

:::qa
Why does the loop with two variables use less memory than an array?
---
`ways(i)` needs only `ways(i - 1)` and `ways(i - 2)`. `ways(i - 3)` is not needed directly. It has already been added inside `ways(i - 1)`. Two boxes are enough. `a` is the older one, `b` is the newer one, `c` is their sum, and then the boxes slide one step.

An array would also be correct: `dp[i] = dp[i - 1] + dp[i - 2]`. In this small question the extra space of an array has no benefit. With two variables the trace of `n = 4` can be written in three lines. The return is `b` because the last sum is copied into `b` and `c` ends inside the loop.
:::

:::qa
Why is an item not taken twice in a 0/1 knapsack?
---
0/1 means leave it, or take one whole item. No fraction, and no duplicate. In this demo the item of weight `2` exists only once. Even when the capacity is `4`, its value is `3`, not `6`. `6` appears when that same weight is added twice.

The code keeps this rule as long as the capacity loop runs from right to left. The new value of `dp[c]` is built from `dp[c - weight]`. The smaller index is still old in this round. The value of this item is not already sitting there. That is why the item appears once in the sum. If the loop runs from left to right, the smaller index can be new from this same round, and the item gets added twice.
:::

:::qa
In this knapsack, why is dp[5] seven and why is dp[4] four?
---
At capacity `5` both items fit. The weight is `2 + 3 = 5`. The value is `3 + 4 = 7`. When the loop of the second item looks at `c = 5`, `dp[2]` is the `3` from the first item. `3 + 4 = 7`, which is larger than the `3` from the first item alone. `dp[5]` becomes `7`.

At capacity `4` the weight `5` of both items does not fit. `dp[1]` is zero, because the first item does not fit in capacity `1`. `0 + 4 = 4`. This is only the second item, and it is larger than the `3` of the first item alone. `dp[4]` becomes `4`. Seven is not possible here. The print is only `dp[5]`, so the screen shows `7`.
:::

:::qa
Why must the capacity loop run from right to left?
---
The loop writes the new value of this item into `dp[c]`, and it reads `dp[c - weight]`. From right to left, the larger index is updated first. The smaller index comes later. When the larger index reads, the smaller index is still the number from the previous items. The effect of this item is not in it yet.

From left to right, the smaller index is updated first. The larger index reads that new number and adds the same item again. Weight `2` and value `3` can be turned into `6` at capacity `4` that way. `6` is two copies. The real loop of the demo runs from right to left, so after the first item `dp[2]` through `dp[5]` are `3`, not `6`, and after both items `dp[5]` is `7`.
:::
