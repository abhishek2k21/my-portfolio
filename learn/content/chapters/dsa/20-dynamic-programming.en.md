---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, a tiny 0/1 knapsack, and Kadane.
tags: [dp, knapsack, stairs]
---

## Why it matters

The plain meaning of dynamic programming is this: a larger answer is built from smaller answers, and that same smaller answer is asked for again and again. You compute it once and keep it. The next time you do not run the tree again. The place you keep it can be one variable, or it can be an array.

Abhishek, you have already seen recursion. There a method called itself on a smaller input. The stair question also has a smaller input: the number of ways to reach `n` stairs is the sum of the ways for `n - 1` and the ways for `n - 2`. The difference is that the code in this chapter does not build that tree. It slides two numbers forward. The second program is a small knapsack. The best value for each capacity sits in an `int` array.

## Definition

Dynamic programming saves a smaller answer and reuses it. Climbing stairs to n is the ways to climb n - 1 plus the ways to climb n - 2, because the last step was one stair or two. The 0-1 knapsack decides, for each item, skip or take, and never takes an item twice. Memoization fills a table from a recursive call. Tabulation fills it with a loop. Kadane is the one-pass version of the best subarray sum.

## Example

Brute force recursion for stairs recomputes the same n again and again, exponential calls. The better memo stores each n the first time, so each state is solved once. The optimal stairs loop keeps only the last two answers, O(n) time and O(1) extra space. Knapsack's brute force tries every subset. The optimal 0-1 loop walks capacity backward so an item is used once, O(items * capacity) time.

#### 2.1 One step or two

The stairs stand in one line. One step climbs one stair. The other step climbs two stairs. You must reach `n` from zero. Order matters. `1` then `2` is a different path from `2` then `1`.

`ways(4)` means `ways(3) + ways(2)`. `3 + 2 = 5`. The five paths are these.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

None of these paths is repeated. `2+2` appears once. `1+1+2` and `2+1+1` are different because the double step is in a different place. The count is five, so `ways(4)` prints `5`.

#### 2.2 Two variables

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

Write the four choices by hand.

Take nothing. Weight `0`, value `0`.

Only the first. Weight `2`, value `3`. It fits in capacity `5`.

Only the second. Weight `3`, value `4`. This fits too.

Both. Weight `2 + 3 = 5`, value `3 + 4 = 7`. The weight equals the capacity, so it fits.

The best value is `7`. The code will keep this in `dp[5]`. A number larger than `7` is not possible on this input, because there is no third item and an item cannot be taken twice.

#### 3.2 Loop capacity from the right

The first item has value `3` and weight `2`. At every step `dp[c - 2]` is still `0`.

At `c = 5`: take is `0 + 3 = 3`. `dp[5]` becomes `3`.

At `c = 4`: take is `3`. `dp[4]` becomes `3`.

At `c = 3`: take is `3`. `dp[3]` becomes `3`.

At `c = 2`: take is `3`. `dp[2]` becomes `3`.

The second item has weight `3` and value `4`. The loop runs `c = 5, 4, 3`.

At `c = 3`: `dp[0] + 4 = 4`. `dp[3]` becomes `4`.

`dp[2]` is not updated in this loop, because `c` only goes down to `3`. The `3` from the first item stays there. The final array is: `0, 0, 3, 4, 4, 7`. The print is `dp[5]`, which is `7`.

> Remember this: the capacity loop runs from right to left, so that `dp[c - weight]` has not yet been updated by this item. Otherwise the same item gets added twice.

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

On an empty array, `a[0]` crashes. On one element the loop does not run, and that element is the best.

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

> Keep this: memoization reminds the recursion. Tabulation fills a table from the small index. The stairs give `5` either way. The knapsack memo gives `7`, in `O(nW)`. Kadane gives `6` in one walk, in `O(1)` space, and on an all-negative line it keeps the least bad element.

## Dry run

ways(2) is 2. ways(3) is ways(2) + ways(1) = 2 + 1 = 3. ways(4) is 3 + 2 = 5. The program prints 5, then 2. The knapsack items weigh 2 and 3 and are worth 3 and 4, with capacity 5. Take both: weight 5, value 7. The cell dp[5] prints 7. The memoized stairs calls print the same 5, and bottom-up of 5 prints 8 because ways(5) = ways(4) + ways(3) = 5 + 3. Kadane again prints 6 for the classic row and -1 when every value is negative.

## Common mistakes

- Filling knapsack capacity forward, which lets one item be taken many times. Walk backward for 0-1.
- Using a zero in the memo to mean both empty and a real answer of zero. This stairs memo can do that only because the stored answers start at 1. The knapsack memo uses -1 for empty.
- Forgetting the all-negative subarray. The best sum can be negative. It is not zero.
- Calling it dynamic programming when nothing is reused. A single loop with no overlapping subproblem is just a loop.

## Summary

- **1. Reuse a smaller answer.** Overlap means the same smaller question comes back in many branches.
- **2. Stairs.** `1` then `2` is a different path from `2` then `1`.
- **3. Knapsack.** The weight of an item takes space in the bag.
- **4. Memoization and tabulation.** The stairs code above is already bottom-up, with two variables.
- **5. Kadane, the third classic.** Add this element to the old stretch, or start a new stretch here.

## Practice

1. What are the values of `ways(1)`, `ways(2)`, `ways(3)`, and `ways(4)`? Write the five paths for `ways(4)`.

:::answer
**Answer:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, and `ways(4) = 5`. The five paths for `ways(4)` are `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, and `2+2`. The three paths for `ways(3)` are `1+1+1`, `1+2`, and `2+1`. `3 + 2 = 5`. No path is listed twice.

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
**Answer:** `ways(2)` does not enter the loop because `n <= 2` is true and the method returns `2` at once. The loop would start at `i = 3`. `3 <= 2` is false, so the pass at `i = 3` never runs for `n = 2`.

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
Overlap means the same smaller question comes back in many places. In the stairs, `ways(4)` asks for `ways(2)` and `ways(3)` also asks for it. If you count with recursion every time, that same addition repeats. On a small `n` the answer stays correct and the work still grows. Storing stops that repeat.
:::

:::qa
Why does the last step in climbing stairs make two groups?
---
The last step is either one stair or two stairs. Every path whose last step is one stair comes after the paths that reach `n - 1`. Every path whose last step is two stairs comes after the paths that reach `n - 2`.
:::

:::qa
Why does the loop with two variables use less memory than an array?
---
`ways(i)` needs only `ways(i - 1)` and `ways(i - 2)`. `ways(i - 3)` is not needed directly. It has already been added inside `ways(i - 1)`. Two boxes are enough. `a` is the older one, `b` is the newer one, `c` is their sum, and then the boxes slide one step.
:::

:::qa
Why is an item not taken twice in a 0/1 knapsack?
---
0/1 means leave it, or take one whole item. No fraction, and no duplicate. In this demo the item of weight `2` exists only once. Even when the capacity is `4`, its value is `3`, not `6`. `6` appears when that same weight is added twice.
:::

:::qa
In this knapsack, why is dp[5] seven and why is dp[4] four?
---
At capacity `5` both items fit. The weight is `2 + 3 = 5`. The value is `3 + 4 = 7`. When the loop of the second item looks at `c = 5`, `dp[2]` is the `3` from the first item.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
2. [House Robber](https://leetcode.com/problems/house-robber/) — Medium
3. [Coin Change](https://leetcode.com/problems/coin-change/) — Medium
4. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) — Medium
5. [Unique Paths](https://leetcode.com/problems/unique-paths/) — Medium
6. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) — Medium
