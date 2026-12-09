---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, a tiny 0/1 knapsack, and Kadane.
tags: [dp, knapsack, stairs]
---

## Why it matters

Dynamic programming stores a smaller answer so you do not compute it again.
A larger answer is built from those smaller answers.
The same smaller answer is asked for many times.
You compute it once and keep it.
The place you keep it can be one variable.
It can also be an array.

The stair code does not build the whole recursion tree.
It slides two numbers forward.
The second program is a small knapsack.
The best value for each capacity sits in an `int` array.
`ways(4)` is `5`.
`ways(2)` is `2`.
The knapsack weights are `2` and `3`, and the values are `3` and `4`.
The capacity is `5`.
The best value is `7`, because both items fit.

Where you'll see this in a real job: when a small total comes back, write it once and read the table next time.

## Definition

Dynamic programming stores a smaller answer so you do not recompute it.
The English term is dynamic programming.
On the stairs, the last step is one stair or two stairs.
That is why `ways(n)` = `ways(n - 1)` + `ways(n - 2)`.
A 0-1 knapsack chooses skip or take for each item.
An item is not taken twice.
Memoization fills a table from a recursive call.
Tabulation fills it with a loop.
Kadane is the one-pass version of the best subarray sum.
A tiny example is `ways(4)`, and the answer is `5`.

## Example

Brute force recursion for stairs adds the same `n` again and again.
The calls become exponential.
The better memo stores each `n` the first time.
Each state is solved once.
The optimal stairs loop keeps only the last two answers.
The time is `O(n)`.
The extra space is `O(1)`.

Knapsack's brute force tries every subset.
The optimal 0-1 loop walks capacity backward, so an item is used once.
The time is `O(items * capacity)`.

#### 2.1 One step or two

`ways(4)` means `ways(3) + ways(2)`.
`3 + 2 = 5`.
The five paths are these.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

No path is listed twice.
`1+1+2` and `2+1+1` differ because the double step is in a different place.
That is why `ways(4)` prints `5`.

#### 2.2 Two variables

`a = 1` and `b = 2` because those are `ways(1)` and `ways(2)`.
The loop starts at `i = 3`.
`ways(2)` never enters the loop.
`n <= 2` is true, and the method returns `2` at once.
`main` prints `ways(4)` first, then `ways(2)`.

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
        // lesson sample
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

#### 3.1 Weight and value

The four choices are these.
Take nothing: weight `0`, value `0`.
Only the first: weight `2`, value `3`. It fits in capacity `5`.
Only the second: weight `3`, value `4`. This fits too.
Both: weight `5`, value `7`. The weight equals the capacity, so it fits.
The best value is `7`.
A number larger than `7` is not possible on this input, because there is no third item.

#### 3.2 Loop capacity from the right

The capacity loop runs from right to left.
`dp[c - weight]` has not yet been updated by this item.
Otherwise the same item gets added twice.

The first item has value `3` and weight `2`.
From `c = 5` down to `c = 2`, those cells become `3`.
The array is now `0, 0, 3, 3, 3, 3`.

The second item has weight `3` and value `4`.
At `c = 5`: `dp[2] + 4 = 7`. `dp[5]` becomes `7`.
At `c = 4`: `dp[1] + 4 = 4`. `dp[4]` becomes `4`.
At `c = 3`: `dp[0] + 4 = 4`. `dp[3]` becomes `4`.
The final array is `0, 0, 3, 4, 4, 7`.
The print of `dp[5]` is `7`.

> Keep this: in a 0-1 knapsack the capacity walks backward. If you walk forward, the same item can be used twice.

```java KnapsackDemo.java run
public class KnapsackDemo {
    public static void main(String[] args) {
        // lesson sample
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

#### 4.2 Bottom-up, and the knapsack memo

`StairsMemo` gives the same `5` in two ways.
`topDown` fills the table from recursion.
`memo[n] != 0` means the answer is already stored.
Stair answers start at `1`, so `0` means an empty slot.
`bottomUp` fills an array from the small index.
`bottomUp(5)` is `8`, because `ways(5) = 5 + 3`.

```java StairsMemo.java run
public class StairsMemo {
    static int topDown(int n, int[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n <= 2) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static int bottomUp(int n) {
        if (n <= 2) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new int[n + 1]));
        System.out.println(bottomUp(n));
        System.out.println(bottomUp(5));
    }
}
```

**Expected output**

```output
5
5
8
```

The knapsack memo starts at `-1`.
`0` can be a real value here, so the empty mark is `-1`.
`go` keeps the larger of skip and take.
Each item is tried once, because the next call moves to `i + 1`.
The print is `7`.

```java KnapsackMemo.java run
import java.util.Arrays;
public class KnapsackMemo {
    static int go(int i, int c, int[] w, int[] v, int[][] memo) {
        if (i == w.length || c == 0) return 0;
        if (memo[i][c] != -1) return memo[i][c];
        int skip = go(i + 1, c, w, v, memo);
        int take = 0;
        if (w[i] <= c) take = v[i] + go(i + 1, c - w[i], w, v, memo);
        memo[i][c] = Math.max(skip, take);
        return memo[i][c];
    }
    public static void main(String[] args) {
        // -1 marks an empty slot because 0 is a real value
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[][] memo = new int[w.length][cap + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(go(0, cap, w, v, memo));
    }
}
```

**Expected output**

```output
7
```

#### 5.2 Why the space is O(1)

Kadane looks at two choices on each index.
Start a new stretch with this element.
Or add this element to the old stretch.
`best` never moves backward.
On the classic row the best sum is `6`.
That stretch is `4 + -1 + 2 + 1`.
On an all-negative line the best sum is negative.
On `{-3, -1, -2}` the print is `-1`, not zero.
On an empty array, `a[0]` crashes.
On one element the loop does not run, and that element is the best.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is the stretch ending here; best never moves backward
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

## Dry run

`ways(2)` is `2`.
`ways(3)` is `ways(2) + ways(1) = 3`.
`ways(4)` is `3 + 2 = 5`.
The program prints `5`, then `2`.
The knapsack items weigh `2` and `3` and are worth `3` and `4`, with capacity `5`.
Take both: weight `5`, value `7`.
The cell `dp[5]` prints `7`.
The memoized stairs print the same `5`.
`bottomUp(5)` prints `8`.
Kadane prints `6` on the classic row, and `-1` when every value is negative.

## Common mistakes

- Filling knapsack capacity forward. That lets one item be taken many times. Walk backward for 0-1.
- Using zero in the memo to mean both empty and a real answer of zero. This stairs memo can do that only because the stored answers start at `1`. The knapsack memo uses `-1` for empty.
- Forgetting the all-negative subarray. The best sum can be negative. It is not zero.
- Calling it dynamic programming when nothing is reused. A single loop with no overlapping subproblem is just a loop.

## Summary

- **Store the small answer.** When the same smaller question comes back, compute it once and keep it.
- **Stairs.** `ways(4)` has five paths, and two variables move forward from `ways(1)` and `ways(2)`.
- **Knapsack.** At capacity `5` both items are worth `7`, and the loop walks backward.
- **Memo and table.** Top-down and bottom-up stairs both give `5`. `bottomUp(5)` is `8`.
- **Kadane.** The current stretch can start here, or it can join the old stretch. On an all-negative line the answer is `-1`.

The next chapter is the trie.
A trie is a tree of prefixes.

## Practice

1. What are the values of `ways(1)`, `ways(2)`, `ways(3)`, and `ways(4)`? Write the five paths for `ways(4)`.

:::answer
**Answer:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, and `ways(4) = 5`. The five paths are `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, and `2+2`. The three paths for `ways(3)` are `1+1+1`, `1+2`, and `2+1`. `3 + 2 = 5`.

```java Dsa20Q1.java run
public class Dsa20Q1 {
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
        // ways(4) is ways(3) + ways(2)
        System.out.println(ways(1));
        System.out.println(ways(2));
        System.out.println(ways(3));
        System.out.println(ways(4));
    }
}
```

**Expected output**

```output
1
2
3
5
```
:::

2. In ClimbStairs, why are `a` and `b` equal to `1` and `2` at the start?

:::answer
**Answer:** `a = 1` and `b = 2` because those are `ways(1)` and `ways(2)`. The loop starts at `i = 3`. The two base answers have to be in hand before the first pass.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(1) and b is ways(2) before i starts at 3
        int a = 1;
        int b = 2;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
2
```
:::

3. Why does `ways(2)` never enter the loop?

:::answer
**Answer:** `ways(2)` does not enter the loop because `n <= 2` is true and the method returns `2` at once. The loop starts at `i = 3`, so that pass never runs for `n = 2`.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    public static void main(String[] args) {
        // n <= 2 returns before i = 3
        int n = 2;
        System.out.println(3 <= n);
        System.out.println(n);
    }
}
```

**Expected output**

```output
false
2
```
:::

## Interview Q&A

:::qa
What do overlap and store mean in dynamic programming?
---
Overlap means the same smaller question comes back in many places. In the stairs, `ways(4)` asks for `ways(2)` and `ways(3)` also asks for it. If you count with recursion every time, that same addition repeats. Storing stops that repeat. The next read comes from the table, not from a new tree.
:::

:::qa
Why does the last step in climbing stairs make two groups?
---
The last step is either one stair or two stairs. Every path whose last step is one stair comes after the paths that reach `n - 1`. Every path whose last step is two stairs comes after the paths that reach `n - 2`. The last step is different, so the two groups do not sit inside each other.
:::

:::qa
Why does the loop with two variables use less memory than an array?
---
`ways(i)` needs only `ways(i - 1)` and `ways(i - 2)`. `ways(i - 3)` is not needed directly. It has already been added inside `ways(i - 1)`. Two boxes are enough. `a` is the older one, `b` is the newer one, `c` is their sum, and then the boxes slide one step.
:::

:::qa
Why is an item not taken twice in a 0/1 knapsack?
---
0/1 means leave it, or take one whole item. There is no fraction, and there is no duplicate. In this demo the item of weight `2` exists only once. Even when the capacity is `4`, its value is `3`, not `6`. `6` appears only when that same weight is added twice.
:::

:::qa
In this knapsack, why is dp[5] seven and why is dp[4] four?
---
At capacity `5` both items fit. The weight is `2 + 3 = 5`. The value is `3 + 4 = 7`. When the loop of the second item looks at `c = 5`, `dp[2]` is the `3` from the first item. `3 + 4 = 7`, which is larger than the first item alone. At `dp[4]` only the item of value `4` fits with what remains, so the cell is `4`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
2. [House Robber](https://leetcode.com/problems/house-robber/) — Medium
3. [Coin Change](https://leetcode.com/problems/coin-change/) — Medium
4. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) — Medium
5. [Unique Paths](https://leetcode.com/problems/unique-paths/) — Medium
6. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) — Medium
