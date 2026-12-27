---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, 0/1 knapsack, Kadane, LCS, Coin Change, Edit Distance, and LIS.
tags: [dp, knapsack, stairs]
---

## Why it matters

Dynamic programming stores a smaller answer so you do not compute it again, building larger answers from smaller ones that are requested repeatedly. You compute each subproblem once and keep it in a variable or an array.

The stair code slides two numbers forward instead of building the full recursion tree, while the second program is a small knapsack storing the best value for each capacity in an `int` array. `ways(4)` is `5` and `ways(2)` is `2`; for the knapsack, weights `2` and `3` with values `3` and `4` in capacity `5` give a best value of `7` since both items fit.

Where you'll see this in a real job: when a small total keeps coming back, compute it once and read it from the table next time.

## Definition

Dynamic programming stores smaller answers so you do not recompute them. On the stairs, the last step is either one stair or two, so `ways(n) = ways(n - 1) + ways(n - 2)`. A 0-1 knapsack chooses skip or take for each item without taking an item twice. Memoization fills a table via recursion, tabulation fills it with a loop, and Kadane is the one-pass version of the best subarray sum. For example, `ways(4)` equals `5`.

## Example

Brute-force recursion for stairs recomputes the same `n` repeatedly, making the calls exponential. A better memoization approach stores each `n` the first time so every state is solved once, while the optimal loop keeps only the last two answers in `O(n)` time and `O(1)` extra space.

Knapsack's brute force tries every subset, whereas the optimal 0-1 loop walks capacity backward so each item is used at most once in `O(items * capacity)` time.

#### 1.1 One step or two

`ways(4)` equals `ways(3) + ways(2)` (`3 + 2 = 5`), giving five distinct paths: `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, and `2+2`. No path is listed twice (`1+1+2` and `2+1+1` differ by where the double step sits), which is why `ways(4)` prints `5`. Base cases return `1` for `n = 0` or `n = 1`, and `0` for negative inputs so the recurrence holds everywhere.

#### 1.2 Two variables and long overflow

`a = 1` and `b = 1` hold `ways(0)` and `ways(1)`, and the loop starts at `i = 2`. At `n = 46`, `ways(46) = 2,971,215,073` overflows 32-bit `int` (`2,147,483,647`), so `ClimbStairs` uses `long`.

```java ClimbStairs.java run
public class ClimbStairs {
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ways(4));
        System.out.println(ways(2));
        System.out.println(ways(0));
    }
}
```

**Expected output**

```output
5
2
1
```

#### 2.1 Weight and value

The four choices are taking nothing (weight `0`, value `0`), taking only the first (weight `2`, value `3`), taking only the second (weight `3`, value `4`), or taking both (weight `5`, value `7`), all of which fit in capacity `5`. The best value is `7`, since no third item exists.

#### 2.2 Loop capacity from the right

The capacity loop runs from right to left so `dp[c - weight]` has not yet been updated by the current item; otherwise the same item could be added twice.

For the first item (value `3`, weight `2`), cells from `c = 5` down to `c = 2` become `3`, giving `0, 0, 3, 3, 3, 3`. For the second item (weight `3`, value `4`), `dp[5]` becomes `dp[2] + 4 = 7`, `dp[4]` becomes `dp[1] + 4 = 4`, and `dp[3]` becomes `dp[0] + 4 = 4`, leaving `0, 0, 3, 4, 4, 7` and printing `7` for `dp[5]`.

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

#### 3.1 Bottom-up, and the knapsack memo

`StairsMemo` computes the same `5` in two ways: `topDown` fills the table recursively (`memo[n] != 0` means already computed, since stair answers start at `1`), while `bottomUp` fills an array from small indices upward, giving `bottomUp(5) = 8` (`5 + 3`). Both return `long` to avoid overflow at `n = 46`.

```java StairsMemo.java run
public class StairsMemo {
    static long topDown(int n, long[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n < 0) return 0;
        if (n <= 1) return 1;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static long bottomUp(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long[] dp = new long[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new long[n + 1]));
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

#### 4.1 Why the space is O(1)

Kadane checks two choices at each index: start a new stretch with the current element, or extend the previous stretch, while `best` only moves forward. On the classic array, the best sum is `6` (`4 + -1 + 2 + 1`). On an all-negative array like `{-3, -1, -2}`, the best sum is `-1` (not zero); on an empty array `a[0]` crashes, and on a single element the loop does not run so that element is returned.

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

#### 5.1 2D DP: LCS, Coin Change, Edit Distance, and LIS

Think of 2D DP like aligning two shopping lists on a grid—each cell `dp[i][j]` holds the Longest Common Subsequence (LCS) of the first `i` characters of `a` and `j` characters of `b`. When the characters match, take `1 + dp[i - 1][j - 1]`; otherwise take `max(dp[i - 1][j], dp[i][j - 1])` in `O(m * n)` time and space.

```java LcsDemo.java run
public class LcsDemo {
    static int lcs(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1];
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        return dp[m][n];
    }
    public static void main(String[] args) {
        // "ace" appears in order inside "abcde"
        System.out.println(lcs("abcde", "ace"));
    }
}
```

**Expected output**

```output
3
```

For Coin Change (minimum coins), initialize `dp[0] = 0` and every other entry to `amount + 1` (a safe sentinel above any valid coin count, avoiding `Integer.MAX_VALUE + 1` overflow). If `dp[amount]` stays `amount + 1`, the amount is unreachable and returns `-1`.

```java CoinChangeDemo.java run
import java.util.Arrays;

public class CoinChangeDemo {
    static int minCoins(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int x = 1; x <= amount; x++) {
            for (int coin : coins) {
                if (coin <= x && dp[x - coin] + 1 < dp[x]) {
                    dp[x] = dp[x - coin] + 1;
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
    public static void main(String[] args) {
        // 11 = 5 + 5 + 1 (3 coins); amount 3 with coin 2 is unreachable (-1)
        System.out.println(minCoins(new int[]{1, 2, 5}, 11));
        System.out.println(minCoins(new int[]{2}, 3));
    }
}
```

**Expected output**

```output
3
-1
```

Edit Distance uses a 2D `dp[m + 1][n + 1]` table where `dp[i][j]` is the minimum edits (insert, delete, replace) to turn the first `i` chars of `a` into the first `j` chars of `b`.

```java EditDistanceDemo.java run
public class EditDistanceDemo {
    static int minDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        return dp[m][n];
    }
    public static void main(String[] args) {
        // "horse" -> "ros" takes 3 edits
        System.out.println(minDistance("horse", "ros"));
    }
}
```

**Expected output**

```output
3
```

Longest Increasing Subsequence (LIS) in `O(n²)` defines `dp[i]` as the length of the longest strictly increasing subsequence ending at index `i` (a separate `O(n log n)` method maintains a `tails` array with binary search, which is not `dp[i]`).

```java LisDemo.java run
import java.util.Arrays;

public class LisDemo {
    static int lis(int[] a) {
        int n = a.length, best = 0;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            if (dp[i] > best) best = dp[i];
        }
        return best;
    }
    public static void main(String[] args) {
        // {2, 3, 7, 101} has length 4
        System.out.println(lis(new int[]{10, 9, 2, 5, 3, 7, 101, 18}));
    }
}
```

**Expected output**

```output
4
```

## Dry run

`ways(0)` is `1`, `ways(1)` is `1`, `ways(2)` is `2`, `ways(3)` is `3`, and `ways(4)` is `5`.
The program prints `5`, then `2`, then `1`.
The knapsack items weigh `2` and `3` and are worth `3` and `4`, with capacity `5`.
Take both: weight `5`, value `7`.
The cell `dp[5]` prints `7`.
The memoized stairs print the same `5`.
`bottomUp(5)` prints `8`.
Kadane prints `6` on the classic row, and `-1` when every value is negative.
For 2D DP, `LcsDemo` fills `dp[i][j]` for `"abcde"` and `"ace"`—matching `a`, `c`, and `e`—and returns `3`, while `EditDistanceDemo` turns `"horse"` into `"ros"` in `3` edits (replace `h` with `r`, delete `r`, delete `e`).

## Common mistakes

- Filling knapsack capacity forward. That lets one item be taken many times. Walk backward for 0-1.
- Using zero in the memo to mean both empty and a real answer of zero. This stairs memo can do that only because the stored answers start at `1`. The knapsack memo uses `-1` for empty.
- Forgetting the all-negative subarray. The best sum can be negative. It is not zero.
- Calling it dynamic programming when nothing is reused. A single loop with no overlapping subproblem is just a loop.

## Summary

- **Store the small answer.** When the same smaller question comes back, compute it once and keep it.
- **Stairs.** `ways(4)` has five paths, `ways(0) = 1` and negative inputs return `0`, and `long` avoids `int` overflow at `n = 46`.
- **Knapsack and 2D DP.** At capacity `5` knapsack gives `7`; LCS (`O(m * n)`), Edit Distance (`"horse"` to `"ros"` = `3`), Coin Change (`dp[0] = 0`, `-1` if unreachable), and `O(n²)` `dp[i]` LIS (`4`) all reuse smaller subproblems.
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
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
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

2. In ClimbStairs, why are `a` and `b` equal to `1` and `1` at the start?

:::answer
**Answer:** `a = 1` and `b = 1` because those are `ways(0)` and `ways(1)`. Starting the loop at `i = 2` matches the recurrence `ways(2) = ways(1) + ways(0) = 2` and keeps `ways(0) = 1`.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(0) and b is ways(1) before i starts at 2
        long a = 1;
        long b = 1;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
1
```
:::

3. On new inputs `n = 6`, `n = 0`, and `n = -1`, what does `ways(n)` return, and why is `long` needed at `n = 46`?

:::answer
**Answer:** `ways(6) = 13`, `ways(0) = 1`, and `ways(-1) = 0`. `ways(46)` is `2,971,215,073`, which exceeds the 32-bit `int` max `2,147,483,647`, so `long` prevents overflow.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // test new inputs and overflow at n = 46
        System.out.println(ways(6));
        System.out.println(ways(0));
        System.out.println(ways(-1));
        System.out.println(ways(46));
    }
}
```

**Expected output**

```output
13
1
0
2971215073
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
